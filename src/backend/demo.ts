import { randomUUID } from 'node:crypto';
import { type APIResponse, route } from '@forge/api';
import { issueId, object } from '../domain/validation';
import type { ApiResult } from '../shared/contracts';
import {
  DEMO_CONFIRMATION,
  type DemoRole,
  type DemoState,
  demoCommand,
  demoRoles,
} from '../shared/demo';
import { administrator, developmentOperator } from './authorization';
import { BackendFault } from './errors';
import type { Jira } from './jira';
import { ENTITIES, type Repository, revision } from './repository';
import type { Service } from './service';

const adf = (text: string) => ({
  version: 1,
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
});
export class Demo {
  readonly service: Service;
  readonly jira: Jira;
  readonly repository: Repository;
  readonly projectId: string;
  readonly product: boolean;
  readonly key: string;
  constructor(service: Service, jira: Jira, repository: Repository, selectedProject?: string) {
    this.service = service;
    this.jira = jira;
    this.repository = repository;
    const project = selectedProject ?? process.env.PHASE03_PROJECT_ID;
    if (!issueId(project)) throw new BackendFault('CONFIGURATION_REQUIRED');
    this.projectId = project;
    this.product = selectedProject !== undefined;
    this.key = this.product ? `demo:product-v1:${project}` : 'demo:phase03-v1';
    if (!this.product) developmentOperator(service.actor, project);
  }
  async authorize() {
    await administrator(this.jira, this.projectId);
    const p = await this.jira.permissions({ projectId: this.projectId });
    if (p.CREATE_ISSUES !== 'GRANTED') throw new BackendFault('PERMISSION_DENIED');
  }
  async state(): Promise<DemoState | null> {
    const s = await this.repository.store.entity<DemoState>(ENTITIES.demo).get(this.key);
    if (
      s &&
      (s.projectId !== this.projectId ||
        !object(s.body) ||
        !Array.isArray(s.body.commands) ||
        s.body.commands.length !== 11)
    )
      throw new BackendFault('INVALID_RECORD');
    return s ?? null;
  }
  async preview() {
    await this.authorize();
    const project = await this.jira.project(this.projectId);
    const state = await this.state();
    if (state) await this.checkReferences(state);
    return {
      ok: true as const,
      value: {
        project,
        plan: this.product
          ? 'Four synthetic Jira Tasks (parent, source, second source, restoration); one 500-unit deviation and a real accepted 420-unit allocation. The initiating administrator must also be a configured reviewer. Synthetic review is recorded as that person, not an independent reviewer. Jira may send its normal notifications. No reset/delete; accepted history and lifetime slots remain.'
          : 'Four synthetic Jira Tasks; three initial deviations; accepted 420 entry under cap 500. Operator is also reviewer. Optional cap proof consumes the ten lifetime slots; no reset/delete. Jira may send its normal notifications.',
        confirmation: DEMO_CONFIRMATION,
        state,
      },
    };
  }
  private async checkReferences(state: DemoState) {
    for (const item of Object.values(state.body.issues)) {
      const current = await this.jira.readIssue(item.id);
      if (current.status !== 'READABLE' || current.projectId !== this.projectId)
        throw new BackendFault('PERMISSION_DENIED');
    }
  }
  private async present(state: DemoState): Promise<ApiResult<DemoState>> {
    await this.checkReferences(state);
    return { ok: true, value: state };
  }
  async save(next: DemoState, expected: number | null) {
    if (
      (await this.repository.execute(
        this.repository.store
          .transact()
          .set(this.key, next, { entityName: ENTITIES.demo, conditions: revision(expected) }),
      )) !== 'COMMITTED'
    )
      throw new BackendFault('VERSION_CONFLICT');
  }
  async step(confirmation: string): Promise<ApiResult<DemoState>> {
    if (confirmation !== DEMO_CONFIRMATION) throw new BackendFault('INVALID_INPUT');
    await this.authorize();
    let s = await this.state();
    const wait = (s?.body.retryAtMs ?? 0) - this.service.now().getTime();
    if (wait > 0) throw new BackendFault('RATE_LIMITED', wait);
    const policy = await this.repository.policy(this.projectId);
    if (!policy) {
      if (this.product) throw new BackendFault('CONFIGURATION_REQUIRED');
      const configured = await this.service.configure({
        projectId: this.projectId,
        reviewerAccountIds: [this.service.actor.accountId],
        expectedRevision: null,
      });
      if (!configured.ok) return configured;
    } else if (!policy.reviewerAccountIds.includes(this.service.actor.accountId))
      throw new BackendFault('REVIEWER_REQUIRED');
    if (!s) {
      if ((await this.repository.registry()).deviationCount >= 10)
        throw new BackendFault('DEVIATION_CAPACITY');
      const now = this.service.now().getTime();
      s = {
        revision: 1,
        projectId: this.projectId,
        body: {
          runId: randomUUID(),
          startsAtUtc: new Date(now - 86400000).toISOString(),
          expiresAtUtc: new Date(now + 30 * 86400000).toISOString(),
          issues: {},
          pendingIssue: null,
          commands: Array.from({ length: 11 }, () => ({
            deviationId: randomUUID(),
            createId: randomUUID(),
            approveId: randomUUID(),
          })),
          allocation420Id: randomUUID(),
          allocation60Id: randomUUID(),
          raceIds: [randomUUID(), randomUUID()],
          suspendId: randomUUID(),
          closeId: randomUUID(),
          progress: 0,
        },
      };
      await this.save(s, null);
      return this.present(s);
    }
    const role = demoRoles.find((r) => !s.body.issues[r]);
    if (role) return this.createIssue(s, role);
    const allocationStep = this.product ? 2 : 6;
    const index = Math.floor(s.body.progress / 2);
    if (s.body.progress < allocationStep) {
      let outcome: ApiResult<unknown>;
      if (s.body.progress % 2 === 0) outcome = await this.service.create(demoCommand(s, index));
      else {
        const spec = s.body.commands[index];
        if (!spec) throw new BackendFault('INVALID_RECORD');
        const visible = await this.service.view(spec.deviationId);
        if (!visible.ok) return visible;
        const prior = visible.value.record.journal.find((e) => e.operationId === spec.approveId);
        const reviewed =
          prior?.type === 'APPROVE'
            ? { ok: true as const, value: { reviewedEnvelopeDigest: prior.reviewedEnvelopeDigest } }
            : await this.service.review(spec.deviationId);
        if (!reviewed.ok) return reviewed;
        outcome = await this.service.mutate(spec.deviationId, {
          type: 'APPROVE',
          operationId: spec.approveId,
          reviewedEnvelopeDigest: reviewed.value.reviewedEnvelopeDigest,
        });
      }
      if (!outcome.ok) return outcome;
    } else if (s.body.progress === allocationStep) {
      const spec = s.body.commands[0];
      if (!spec) throw new BackendFault('INVALID_RECORD');
      const outcome = await this.service.mutate(spec.deviationId, {
        type: 'ALLOCATE',
        operationId: s.body.allocation420Id,
        lot: 'DEMO-INITIAL-420',
        quantity: 420,
        partId: 'DEMO-PART',
        siteId: 'DEMO-SITE',
      });
      if (!outcome.ok) return outcome;
    } else return this.present(s);
    const next = {
      ...s,
      revision: s.revision + 1,
      body: { ...s.body, progress: s.body.progress + 1 },
    };
    await this.save(next, s.revision);
    return this.present(next);
  }
  private async createIssue(s: DemoState, role: DemoRole): Promise<ApiResult<DemoState>> {
    const marker = `lotlatch-${s.body.runId}-${role.toLowerCase()}`;
    if (s.body.pendingIssue) {
      // A pending POST may have committed. Search is discovery only; never blindly POST again.
      const jql = `project = ${this.projectId} AND labels = "${marker}"`;
      const response = await this.jira.get(
        route`/rest/api/3/search/jql?jql=${jql}&fields=id,key&maxResults=2`,
      );
      if (!response.ok) throw new BackendFault('OUTCOME_UNKNOWN');
      const body = await this.jira.json(response);
      if (!object(body) || !Array.isArray(body.issues) || body.issues.length !== 1)
        throw new BackendFault('OUTCOME_UNKNOWN');
      const match = body.issues[0];
      if (!object(match) || !issueId(match.id) || typeof match.key !== 'string')
        throw new BackendFault('OUTCOME_UNKNOWN');
      const direct = await this.jira.readIssue(match.id);
      if (
        direct.status !== 'READABLE' ||
        direct.projectId !== this.projectId ||
        direct.evidence.status !== 'READABLE'
      )
        throw new BackendFault('OUTCOME_UNKNOWN');
      const next = {
        ...s,
        revision: s.revision + 1,
        body: {
          ...s.body,
          pendingIssue: null,
          issues: { ...s.body.issues, [role]: { id: match.id, key: match.key } },
        },
      };
      await this.save(next, s.revision);
      return this.present(next);
    }
    const meta = await this.jira.get(
      route`/rest/api/3/issue/createmeta/${this.projectId}/issuetypes?maxResults=20`,
    );
    if (!meta.ok) throw new BackendFault('CONFIGURATION_REQUIRED');
    const body = await this.jira.json(meta);
    if (!object(body) || !Array.isArray(body.issueTypes))
      throw new BackendFault('CONFIGURATION_REQUIRED');
    const task = body.issueTypes.find((t) => object(t) && t.name === 'Task' && t.subtask === false);
    if (!object(task) || !issueId(task.id)) throw new BackendFault('CONFIGURATION_REQUIRED');
    const fieldsResponse = await this.jira.get(
      route`/rest/api/3/issue/createmeta/${this.projectId}/issuetypes/${task.id}?maxResults=50`,
    );
    const fields = fieldsResponse.ok ? await this.jira.json(fieldsResponse) : null;
    if (
      !object(fields) ||
      !Array.isArray(fields.fields) ||
      fields.fields.some(
        (f) =>
          object(f) &&
          f.required === true &&
          !['project', 'issuetype', 'summary'].includes(String(f.fieldId)) &&
          f.hasDefaultValue !== true,
      )
    )
      throw new BackendFault('CONFIGURATION_REQUIRED');
    const intent = { ...s, revision: s.revision + 1, body: { ...s.body, pendingIssue: role } };
    await this.save(intent, s.revision);
    // Non-idempotent POST gets exactly one attempt. Any unknown outcome leaves the intent durable.
    let response: APIResponse;
    try {
      response = await this.jira.request(route`/rest/api/3/issue`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(4000),
        body: JSON.stringify({
          fields: {
            project: { id: this.projectId },
            issuetype: { id: task.id },
            summary: `[LotLatch SYNTHETIC] ${role} ${s.body.runId.slice(0, 8)}`,
            description: adf(
              `Synthetic LotLatch ${role} revision A. Proposed allowances only; no factory usage or production control.`,
            ),
            labels: [marker, 'lotlatch-synthetic'],
          },
        }),
      });
    } catch {
      throw new BackendFault('OUTCOME_UNKNOWN');
    }
    if ([400, 401, 403, 429].includes(response.status)) {
      const retry = response.status === 429 ? Math.max(1000, this.jira.retryAfter(response)) : 0;
      // Definite rejection created no issue. Clear transport intent, never accepted app history.
      const rejected = {
        ...intent,
        revision: intent.revision + 1,
        body: {
          ...intent.body,
          pendingIssue: null,
          ...(retry ? { retryAtMs: this.service.now().getTime() + retry } : {}),
        },
      };
      await this.save(rejected, intent.revision);
      if (retry) throw new BackendFault('RATE_LIMITED', retry);
      console.warn('DEMO_CREATE_REJECTED', response.status);
      throw new BackendFault(
        response.status === 400 ? 'CONFIGURATION_REQUIRED' : 'PERMISSION_DENIED',
      );
    }
    if (response.status !== 201) throw new BackendFault('OUTCOME_UNKNOWN');
    const created = await this.jira.json(response);
    if (
      !object(created) ||
      !issueId(created.id) ||
      typeof created.key !== 'string' ||
      !/^[A-Z][A-Z0-9_]{0,31}-[1-9][0-9]*$/.test(created.key)
    )
      throw new BackendFault('OUTCOME_UNKNOWN');
    const next = {
      ...intent,
      revision: intent.revision + 1,
      body: {
        ...intent.body,
        pendingIssue: null,
        issues: { ...intent.body.issues, [role]: { id: created.id, key: created.key } },
      },
    };
    await this.save(next, intent.revision);
    return this.present(next);
  }
  async change(role: 'source' | 'otherSource', mode: 'CHANGED' | 'UNAVAILABLE') {
    await this.authorize();
    const s = await this.state();
    const id = s?.body.issues[role]?.id;
    if (!id) throw new BackendFault('CONFIGURATION_REQUIRED');
    const current = await this.jira.readIssue(id),
      permissions = await this.jira.permissions({ issueId: id });
    if (
      current.status !== 'READABLE' ||
      current.projectId !== this.projectId ||
      permissions.EDIT_ISSUES !== 'GRANTED'
    )
      throw new BackendFault('PERMISSION_DENIED');
    const response = await this.jira.request(route`/rest/api/3/issue/${id}`, {
      method: 'PUT',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        fields: {
          description:
            mode === 'UNAVAILABLE'
              ? null
              : adf(
                  'Synthetic LotLatch source revision B. Changed selected description requires human review.',
                ),
        },
      }),
    });
    if (response.status !== 204) throw new BackendFault('OUTCOME_UNKNOWN');
    const observed = await this.jira.readIssue(id);
    return {
      ok: true as const,
      value: {
        mode,
        observedEvidence:
          observed.status === 'READABLE' ? observed.evidence : { status: 'UNKNOWN' as const },
      },
    };
  }
}
