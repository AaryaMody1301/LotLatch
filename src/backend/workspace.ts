import { randomUUID } from 'node:crypto';
import { authorization, evaluate } from '../domain/evaluate';
import { review } from '../domain/transitions';
import type { Deviation, ProjectPolicy } from '../domain/types';
import { issueId } from '../domain/validation';
import type { ApiResult } from '../shared/contracts';
import type {
  Catalog,
  CatalogEntry,
  Detail,
  ProtectiveDetail,
  SourceObservation,
  Workspace,
} from '../shared/workspace';
import { observe } from './authorization';
import { BackendFault } from './errors';
import type { Jira } from './jira';
import type { Service } from './service';

// UI discovery is bounded and permission checked. It never grants authority to a later mutation.
export class Workbench {
  readonly service: Service;
  readonly jira: Jira;
  constructor(service: Service, jira: Jira) {
    this.service = service;
    this.jira = jira;
  }
  async open(reference: string): Promise<ApiResult<Workspace>> {
    const project = await this.jira.resolveProject(reference);
    const permissions = await this.jira.permissions({ projectId: project.id });
    const administrator =
      permissions.ADMINISTER === 'GRANTED' || permissions.ADMINISTER_PROJECTS === 'GRANTED'
        ? 'GRANTED'
        : permissions.ADMINISTER === 'UNKNOWN' || permissions.ADMINISTER_PROJECTS === 'UNKNOWN'
          ? 'UNKNOWN'
          : 'DENIED';
    const policy = await this.service.repository.policy(project.id);
    const registry = administrator === 'GRANTED' ? await this.service.repository.registry() : null;
    return {
      ok: true,
      value: {
        project,
        actorAccountId: this.service.actor.accountId,
        administrator,
        reviewer: policy?.reviewerAccountIds.includes(this.service.actor.accountId) ?? false,
        configured: policy !== null,
        settings: registry
          ? {
              policy,
              recordsFull: registry.deviationCount >= 10,
              projectsFull: registry.projectPolicyCount >= 10,
            }
          : null,
      },
    };
  }
  async source(reference: string, projectId: string): Promise<ApiResult<SourceObservation>> {
    if (!issueId(projectId)) throw new BackendFault('INVALID_INPUT');
    await this.jira.project(projectId);
    const issue = await this.jira.resolveIssue(reference);
    if (issue.status !== 'READABLE' || issue.evidence.status !== 'READABLE')
      throw new BackendFault('SOURCE_UNAVAILABLE');
    if (issue.projectId !== projectId) throw new BackendFault('SCOPE_MISMATCH');
    return {
      ok: true,
      value: {
        issue: { id: issue.issueId, key: issue.key ?? issue.issueId, projectId: issue.projectId },
        evidence: issue.evidence,
        document: issue.description,
      },
    };
  }
  async parent(reference: string, projectId: string) {
    if (!issueId(projectId)) throw new BackendFault('INVALID_INPUT');
    await this.jira.project(projectId);
    const issue = await this.jira.resolveIssue(reference);
    if (issue.status !== 'READABLE' || issue.projectId !== projectId)
      throw new BackendFault('PARENT_UNAVAILABLE');
    const permission = await this.jira.permissions({ issueId: issue.issueId });
    return {
      ok: true as const,
      value: {
        issue: { id: issue.issueId, key: issue.key ?? issue.issueId, projectId },
        edit: permission.EDIT_ISSUES,
      },
    };
  }
  private async observed(record: Deviation, policy: ProjectPolicy) {
    const close = record.journal.find((e) => e.type === 'CLOSE');
    return observe(
      this.service.actor,
      record,
      policy,
      this.jira,
      this.service.now,
      close?.type === 'CLOSE' ? close.restorationIssueId : undefined,
    );
  }
  async detail(id: string): Promise<ApiResult<Detail | ProtectiveDetail>> {
    const r = await this.service.repository.record(id);
    if (!r) throw new BackendFault('PARENT_UNAVAILABLE');
    const policy = await this.service.repository.policy(r.projectId);
    if (!policy) throw new BackendFault('CONFIGURATION_REQUIRED');
    const ctx = await this.observed(r, policy);
    const reviewer = policy.reviewerAccountIds.includes(this.service.actor.accountId);
    if (ctx.source.status !== 'READABLE') {
      const denied = authorization(r, ctx, true, true);
      if (denied.length || ctx.edit !== 'GRANTED') throw new BackendFault('SOURCE_UNAVAILABLE');
      // No source identity, cached scope, balance, revision, lifecycle or accepted history.
      return {
        ok: true,
        value: {
          deviationId: r.deviationId,
          parentIssueId: r.parentIssueId,
          parentKey: ctx.parentKey,
          sourceStatus: 'UNKNOWN',
          observedAtUtc: ctx.nowUtc,
        },
      };
    }
    const denied = authorization(r, ctx);
    if (denied.length) throw new BackendFault(denied[0] ?? 'PERMISSION_DENIED');
    if (r.journal.some((e) => e.type === 'CLOSE') && ctx.restoration?.status !== 'READABLE')
      throw new BackendFault('RESTORATION_UNAVAILABLE');
    const reviewed = await review(r, ctx);
    return {
      ok: true,
      value: {
        record: r,
        parentKey: ctx.parentKey,
        source: {
          issue: {
            id: r.sourceIssueId,
            key: ctx.sourceKey ?? r.sourceIssueId,
            projectId: r.projectId,
          },
          evidence: ctx.source,
          document: ctx.sourceDocument,
        },
        evaluation: evaluate(
          r,
          { lot: randomUUID(), quantity: 1, partId: r.envelope.partId, siteId: r.envelope.siteId },
          ctx,
        ),
        observedAtUtc: ctx.nowUtc,
        actorAccountId: this.service.actor.accountId,
        edit: ctx.edit,
        reviewer,
        reviewedEnvelopeDigest: reviewed.ok ? reviewed.value : null,
      },
    };
  }
  async catalog(projectId: string, parentIssueId?: string): Promise<ApiResult<Catalog>> {
    if (!issueId(projectId) || (parentIssueId !== undefined && !issueId(parentIssueId)))
      throw new BackendFault('INVALID_INPUT');
    await this.jira.project(projectId);
    if (parentIssueId) {
      const parent = await this.jira.readIssue(parentIssueId);
      if (parent.status !== 'READABLE' || parent.projectId !== projectId)
        throw new BackendFault('PARENT_UNAVAILABLE');
    }
    const policy = await this.service.repository.policy(projectId);
    if (!policy) throw new BackendFault('CONFIGURATION_REQUIRED');
    const registry = await this.service.repository.registry();
    const entries: CatalogEntry[] = [];
    // Source/parent observations are memoized ONLY during this explicit invocation, never across users/requests.
    const reads = new Map<string, ReturnType<Jira['readIssue']>>();
    const permissions = new Map<string, ReturnType<Jira['permissions']>>();
    const memo = {
      readIssue: (id: string) => {
        let p = reads.get(id);
        if (!p) {
          p = this.jira.readIssue(id);
          reads.set(id, p);
        }
        return p;
      },
      permissions: (scope: Parameters<Jira['permissions']>[0]) => {
        const key = 'issueId' in scope ? `issue:${scope.issueId}` : `project:${scope.projectId}`;
        let p = permissions.get(key);
        if (!p) {
          p = this.jira.permissions(scope);
          permissions.set(key, p);
        }
        return p;
      },
      project: this.jira.project.bind(this.jira),
    };
    for (const id of registry.deviationIds) {
      const summary = await this.service.repository.summary(id);
      if (
        !summary ||
        summary.projectId !== projectId ||
        (parentIssueId && summary.parentIssueId !== parentIssueId)
      )
        continue;
      const r = await this.service.repository.record(id);
      if (!r) continue;
      // A close can commit between the two reads. Never combine versions or skip its evidence.
      if (r.revision !== summary.revision) throw new BackendFault('VERSION_CONFLICT');
      const closure = r.journal.find((e) => e.type === 'CLOSE');
      if (
        r.parentIssueId !== summary.parentIssueId ||
        r.sourceIssueId !== summary.sourceIssueId ||
        r.projectId !== summary.projectId ||
        (closure?.restorationIssueId ?? null) !== summary.restorationIssueId
      )
        throw new BackendFault('INVALID_RECORD');
      try {
        const ctx = await observe(
          this.service.actor,
          r,
          policy,
          memo,
          this.service.now,
          summary.restorationIssueId ?? undefined,
        );
        if (ctx.source.status !== 'READABLE') {
          if (!authorization(r, ctx, true, true).length && ctx.edit === 'GRANTED')
            entries.push({
              kind: 'PROTECTIVE',
              deviationId: r.deviationId,
              parentIssueId: r.parentIssueId,
              parentKey: ctx.parentKey,
              sourceStatus: 'UNKNOWN',
            });
          continue;
        }
        if (
          authorization(r, ctx).length ||
          (summary.restorationIssueId && ctx.restoration?.status !== 'READABLE')
        )
          continue;
        const { sourceIssueId: _source, restorationIssueId: _restoration, ...visible } = summary;
        entries.push({
          kind: 'VISIBLE',
          summary: visible,
          parentKey: ctx.parentKey,
          partId: r.envelope.partId,
          siteId: r.envelope.siteId,
        });
      } catch (error) {
        if (
          !(error instanceof BackendFault) ||
          !['PARENT_UNAVAILABLE', 'PERMISSION_DENIED'].includes(error.code)
        )
          throw error;
      }
    }
    return { ok: true, value: { entries, observedAtUtc: this.service.now().toISOString() } };
  }
}
