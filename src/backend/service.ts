import { authorization, evaluate } from '../domain/evaluate';
import { configurePolicy } from '../domain/registry';
import { apply, createDeviation, review } from '../domain/transitions';
import type {
  Command,
  CreateCommand,
  Deviation,
  ProjectPolicy,
  Proposal,
  Summary,
  Transition,
} from '../domain/types';
import { bytes, integer, issueId, keys, object, uuid } from '../domain/validation';
import type { ApiResult, ConfigureRequest, Mutation, View } from '../shared/contracts';
import { type Actor, administrator, observe } from './authorization';
import { BackendFault } from './errors';
import type { JiraGateway } from './jira';
import type { RepositoryPort } from './repository';

export async function safe<T>(action: () => Promise<ApiResult<T>>): Promise<ApiResult<T>> {
  try {
    return await action();
  } catch (error) {
    return error instanceof BackendFault
      ? {
          ok: false,
          reasons: [error.code],
          ...(error.retryAfterMs === undefined ? {} : { retryAfterMs: error.retryAfterMs }),
        }
      : { ok: false, reasons: ['PLATFORM_UNAVAILABLE'] };
  }
}
const transport = (t: Transition): Mutation => ({
  disposition: t.disposition,
  receipt: t.response,
  currentEligibility: t.currentEligibility,
});

export class Service {
  readonly actor: Actor;
  readonly jira: JiraGateway;
  readonly repository: RepositoryPort;
  readonly now: () => Date;
  constructor(
    actor: Actor,
    jira: JiraGateway,
    repository: RepositoryPort,
    now: () => Date = () => new Date(),
  ) {
    this.actor = actor;
    this.jira = jira;
    this.repository = repository;
    this.now = now;
  }

  private async policy(projectId: string): Promise<ProjectPolicy> {
    const p = await this.repository.policy(projectId);
    if (!p) throw new BackendFault('CONFIGURATION_REQUIRED');
    return p;
  }
  private async record(id: string): Promise<Deviation> {
    const r = await this.repository.record(id);
    if (!r) throw new BackendFault('PARENT_UNAVAILABLE');
    return r;
  }
  private async context(r: Deviation | CreateCommand, restorationId?: string) {
    const p = await this.policy(r.projectId);
    return observe(this.actor, r, p, this.jira, this.now, restorationId);
  }
  private async readable(r: Deviation) {
    const close = r.journal.find((e) => e.type === 'CLOSE');
    const ctx = await this.context(
      r,
      close?.type === 'CLOSE' ? close.restorationIssueId : undefined,
    );
    const denied = authorization(r, ctx);
    if (denied.length) throw new BackendFault(denied[0] ?? 'PERMISSION_DENIED');
    if (close && ctx.restoration?.status !== 'READABLE')
      throw new BackendFault('RESTORATION_UNAVAILABLE');
    return ctx;
  }
  async view(id: string): Promise<ApiResult<View>> {
    const r = await this.record(id),
      ctx = await this.readable(r);
    return { ok: true, value: { record: r, source: ctx.source, observedAtUtc: ctx.nowUtc } };
  }
  async list(
    projectId: string,
  ): Promise<ApiResult<{ visible: readonly Summary[]; observedAtUtc: string }>> {
    if (!issueId(projectId)) throw new BackendFault('INVALID_INPUT');
    const registry = await this.repository.registry(),
      visible: Summary[] = [];
    for (const id of registry.deviationIds) {
      const s = await this.repository.summary(id);
      if (!s || s.projectId !== projectId) continue;
      const parent = await this.jira.readIssue(s.parentIssueId);
      if (parent.status !== 'READABLE' || parent.projectId !== projectId) continue;
      const source =
        s.sourceIssueId === parent.issueId ? parent : await this.jira.readIssue(s.sourceIssueId);
      if (
        source.status !== 'READABLE' ||
        source.projectId !== projectId ||
        source.evidence.status !== 'READABLE'
      )
        continue;
      if (s.restorationIssueId) {
        const restoration = await this.jira.readIssue(s.restorationIssueId);
        if (
          restoration.status !== 'READABLE' ||
          restoration.projectId !== projectId ||
          restoration.evidence.status !== 'READABLE'
        )
          continue;
      }
      const { sourceIssueId: _source, restorationIssueId: _restoration, ...summary } = s;
      visible.push(summary);
    }
    return { ok: true, value: { visible, observedAtUtc: this.now().toISOString() } };
  }
  async review(id: string) {
    const r = await this.record(id),
      ctx = await this.readable(r);
    const result = await review(r, ctx);
    return result.ok
      ? { ok: true as const, value: { reviewedEnvelopeDigest: result.value, source: ctx.source } }
      : result;
  }
  async preview(id: string, proposal: Proposal) {
    if (!object(proposal) || !keys(proposal, ['lot', 'quantity', 'partId', 'siteId']))
      throw new BackendFault('INVALID_INPUT');
    const r = await this.record(id),
      ctx = await this.readable(r);
    if (ctx.source.status !== 'READABLE') throw new BackendFault('SOURCE_UNAVAILABLE');
    return {
      ok: true as const,
      value: {
        ...evaluate(r, proposal, ctx),
        evaluatedAtUtc: ctx.nowUtc,
        revision: r.revision,
        descriptionDigest: ctx.source.descriptionDigest,
      },
    };
  }
  async configure(input: ConfigureRequest): Promise<ApiResult<ProjectPolicy>> {
    if (
      !object(input) ||
      !keys(input, ['projectId', 'reviewerAccountIds', 'expectedRevision']) ||
      !issueId(input.projectId) ||
      (input.expectedRevision !== null && !integer(input.expectedRevision, 1))
    )
      throw new BackendFault('INVALID_INPUT');
    for (let attempt = 0; attempt < 3; attempt++) {
      await administrator(this.jira, input.projectId);
      const registry = await this.repository.registry(),
        existing = await this.repository.policy(input.projectId);
      if ((existing?.revision ?? null) !== input.expectedRevision)
        return { ok: false, reasons: ['VERSION_CONFLICT'] };
      const next = configurePolicy(
        registry,
        input.projectId,
        input.reviewerAccountIds,
        { projectId: input.projectId, permission: 'GRANTED' },
        existing,
      );
      if (!next.ok) return next;
      const p = next.value;
      if (
        (await this.repository.configure(
          p.policy,
          p.registry,
          p.conditions.policyRevision,
          p.conditions.registryRevision,
        )) === 'COMMITTED'
      )
        return { ok: true, value: p.policy };
    }
    return { ok: false, reasons: ['VERSION_CONFLICT'] };
  }
  async create(c: CreateCommand): Promise<ApiResult<Mutation>> {
    if (
      !object(c) ||
      bytes(c) > 8192 ||
      !uuid(c.deviationId) ||
      !uuid(c.operationId) ||
      ![c.parentIssueId, c.sourceIssueId, c.projectId].every(issueId)
    )
      throw new BackendFault('INVALID_INPUT');
    for (let attempt = 0; attempt < 3; attempt++) {
      const ctx = await this.context(c);
      const predecessor =
        c.predecessor && object(c.predecessor) && uuid(c.predecessor.deviationId)
          ? await this.repository.record(c.predecessor.deviationId)
          : null;
      const result = await createDeviation(
        await this.repository.registry(),
        c,
        ctx,
        await this.repository.record(c.deviationId),
        predecessor,
      );
      if (!result.ok) return result;
      const t = result.value;
      if (!t.commit || (await this.repository.commit(t.commit)) === 'COMMITTED')
        return { ok: true, value: transport(t) };
    }
    return { ok: false, reasons: ['VERSION_CONFLICT'] };
  }
  async mutate(id: string, c: Command): Promise<ApiResult<Mutation>> {
    if (!uuid(id) || !object(c) || bytes(c) > 2048) throw new BackendFault('INVALID_INPUT');
    for (let attempt = 0; attempt < 3; attempt++) {
      const r = await this.record(id);
      const closed = r.journal.find((e) => e.type === 'CLOSE');
      const restorationId =
        c.type === 'CLOSE' && issueId(c.restorationIssueId)
          ? c.restorationIssueId
          : closed?.type === 'CLOSE'
            ? closed.restorationIssueId
            : undefined;
      const ctx = await this.context(r, restorationId);
      if (closed && c.type !== 'CLOSE' && ctx.restoration?.status !== 'READABLE')
        throw new BackendFault('RESTORATION_UNAVAILABLE');
      // Only a proven CAS conflict permits rebasing the original concurrency token.
      const result = await apply(
        r,
        attempt === 0 ? c : { ...c, expectedRevision: r.revision },
        ctx,
      );
      if (!result.ok) return result;
      const t = result.value;
      if (!t.commit || (await this.repository.commit(t.commit)) === 'COMMITTED')
        return { ok: true, value: transport(t) };
    }
    return { ok: false, reasons: ['VERSION_CONFLICT'] };
  }
}
