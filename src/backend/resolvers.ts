import { makeResolver } from '@forge/resolver';
import { summarize } from '../domain/ledger';
import type { Command } from '../domain/types';
import { issueId, keys, object, uuid } from '../domain/validation';
import type { Definitions } from '../shared/contracts';
import { trustedActor } from './authorization';
import { Demo } from './demo';
import { BackendFault } from './errors';
import { foundationStatus } from './foundation';
import { Jira } from './jira';
import { policyControl, predicateControl } from './live-controls';
import { Repository } from './repository';
import { Service, safe } from './service';
import { Workbench } from './workspace';

function service(context: Parameters<typeof trustedActor>[0]) {
  return new Service(trustedActor(context), new Jira(), new Repository());
}
function demo(context: Parameters<typeof trustedActor>[0]) {
  const s = service(context);
  return new Demo(s, s.jira as Jira, s.repository as Repository);
}
function id(input: unknown): string {
  if (!object(input) || !keys(input, ['deviationId']) || !uuid(input.deviationId))
    throw new BackendFault('INVALID_INPUT');
  return input.deviationId;
}
function operation(
  input: unknown,
  type: Command['type'],
): { deviationId: string; command: Command } {
  if (
    !object(input) ||
    !keys(input, ['deviationId', 'command']) ||
    !uuid(input.deviationId) ||
    !object(input.command) ||
    input.command.type !== type
  )
    throw new BackendFault('INVALID_INPUT');
  return input as unknown as { deviationId: string; command: Command };
}

export const handler = makeResolver<Definitions>({
  async 'workspace.projects'({ payload, context }) {
    return safe(async () => {
      if (!object(payload) || !keys(payload, [])) throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return { ok: true, value: await (s.jira as Jira).projects() };
    });
  },
  async 'workspace.open'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['project'])) throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Workbench(s, s.jira as Jira).open(payload.project);
    });
  },
  async 'workspace.catalog'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['projectId', 'parentIssueId']))
        throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Workbench(s, s.jira as Jira).catalog(payload.projectId, payload.parentIssueId);
    });
  },
  async 'workspace.detail'({ payload, context }) {
    return safe(() => {
      const s = service(context);
      return new Workbench(s, s.jira as Jira).detail(id(payload));
    });
  },
  async 'workspace.source'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['reference', 'projectId']))
        throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Workbench(s, s.jira as Jira).source(payload.reference, payload.projectId);
    });
  },
  async 'workspace.parent'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['reference', 'projectId']))
        throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Workbench(s, s.jira as Jira).parent(payload.reference, payload.projectId);
    });
  },
  async 'demo.preview'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['projectId']) || !issueId(payload.projectId))
        throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Demo(s, s.jira as Jira, s.repository as Repository, payload.projectId).preview();
    });
  },
  async 'demo.step'({ payload, context }) {
    return safe(() => {
      if (
        !object(payload) ||
        !keys(payload, ['projectId', 'confirmation']) ||
        !issueId(payload.projectId)
      )
        throw new BackendFault('INVALID_INPUT');
      const s = service(context);
      return new Demo(s, s.jira as Jira, s.repository as Repository, payload.projectId).step(
        payload.confirmation,
      );
    });
  },
  async 'phase03.negative'({ payload, context }) {
    return safe(async () => {
      if (!object(payload) || !keys(payload, [])) throw new BackendFault('INVALID_INPUT');
      const d = demo(context);
      await d.authorize();
      const source = await d.jira.readIssue('999999999999999999');
      if (source.status === 'READABLE' || ![403, 404].includes(source.httpStatus ?? 0))
        throw new BackendFault('PLATFORM_UNAVAILABLE');
      return {
        ok: true,
        value: { sourceStatus: source.status, httpStatus: source.httpStatus ?? 0 },
      };
    });
  },
  async 'phase03.ackLoss'({ payload, context }) {
    return safe(async () => {
      if (!object(payload) || !keys(payload, [])) throw new BackendFault('INVALID_INPUT');
      const d = demo(context);
      await d.authorize();
      const s = await d.state(),
        spec = s?.body.commands[0];
      if (!s || !spec) throw new BackendFault('CONFIGURATION_REQUIRED');
      const commit = d.repository.commit.bind(d.repository);
      d.repository.commit = async (plan) => {
        const outcome = await commit(plan);
        if (outcome === 'COMMITTED') {
          // Explicit controlled adapter fault AFTER a real CES commit. Never a network-loss claim.
          console.info('PHASE03_CONTROLLED_ACK_DROP', s.body.allocation60Id);
          throw new BackendFault('OUTCOME_UNKNOWN');
        }
        return outcome;
      };
      const result = await d.service.mutate(spec.deviationId, {
        type: 'ALLOCATE',
        operationId: s.body.allocation60Id,
        lot: 'DEMO-NEW-60',
        quantity: 60,
        partId: 'DEMO-PART',
        siteId: 'DEMO-SITE',
      });
      return result;
    });
  },
  async 'phase03.preview'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, [])) throw new BackendFault('INVALID_INPUT');
      return demo(context).preview();
    });
  },
  async 'phase03.seed'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['confirmation']))
        throw new BackendFault('INVALID_INPUT');
      return demo(context).step(payload.confirmation);
    });
  },
  async 'phase03.change'({ payload, context }) {
    return safe(() => {
      if (
        !object(payload) ||
        !keys(payload, ['role', 'mode']) ||
        !['source', 'otherSource'].includes(payload.role) ||
        !['CHANGED', 'UNAVAILABLE'].includes(payload.mode)
      )
        throw new BackendFault('INVALID_INPUT');
      return demo(context).change(payload.role, payload.mode);
    });
  },
  async 'phase03.control'({ payload, context }) {
    return safe(() => {
      if (
        !object(payload) ||
        !keys(payload, ['action']) ||
        !['STEP', 'RACE_A', 'RACE_B', 'OBSERVE'].includes(payload.action)
      )
        throw new BackendFault('INVALID_INPUT');
      return policyControl(demo(context), payload.action);
    });
  },
  async 'phase03.predicate'({ payload, context }) {
    return safe(() => {
      if (
        !object(payload) ||
        !keys(payload, ['action']) ||
        !['STALE_POLICY', 'NOT_EXISTS'].includes(payload.action)
      )
        throw new BackendFault('INVALID_INPUT');
      return predicateControl(demo(context), payload.action);
    });
  },
  async 'phase03.consistency'({ payload, context }) {
    return safe(async () => {
      const d = demo(context);
      await d.authorize();
      const visible = await d.service.view(id(payload));
      if (!visible.ok) throw new BackendFault(visible.reasons[0] ?? 'PERMISSION_DENIED');
      const record = visible.value.record,
        expected = summarize(record),
        stored = await d.repository.summary(record.deviationId);
      if (!expected.ok || !stored) throw new BackendFault('INVALID_RECORD');
      const { sourceIssueId: _s, restorationIssueId: _r, ...summary } = stored;
      return {
        ok: true,
        value: {
          summaryMatches: Object.entries(expected.value).every(
            ([key, value]) => summary[key as keyof typeof summary] === value,
          ),
          allocated: record.allocatedUnits,
          revision: record.revision,
          journalEvents: record.journal.length,
        },
      };
    });
  },
  async 'phase03.closedSlot'({ payload, context }) {
    return safe(async () => {
      const d = demo(context);
      await d.authorize();
      const p = operation(payload, 'CLOSE');
      const result = await d.service.mutate(p.deviationId, p.command);
      if (!result.ok) throw new BackendFault(result.reasons[0] ?? 'PERMISSION_DENIED');
      const r = await d.repository.registry();
      return {
        ok: true,
        value: { retained: r.deviationIds.includes(p.deviationId.toLowerCase()) },
      };
    });
  },
  async 'foundation.status'({ payload, context }) {
    return foundationStatus(payload, context);
  },
  async 'deviation.view'({ payload, context }) {
    return safe(() => service(context).view(id(payload)));
  },
  async 'deviation.list'({ payload, context }) {
    return safe(() => {
      if (!object(payload) || !keys(payload, ['projectId']))
        throw new BackendFault('INVALID_INPUT');
      return service(context).list(payload.projectId);
    });
  },
  async 'project.configure'({ payload, context }) {
    return safe(() => service(context).configure(payload));
  },
  async 'deviation.create'({ payload, context }) {
    return safe(() => service(context).create(payload));
  },
  async 'deviation.review'({ payload, context }) {
    return safe(() => service(context).review(id(payload)));
  },
  async 'deviation.preview'({ payload, context }) {
    return safe(() => {
      if (
        !object(payload) ||
        !keys(payload, ['deviationId', 'proposal']) ||
        !uuid(payload.deviationId)
      )
        throw new BackendFault('INVALID_INPUT');
      return service(context).preview(payload.deviationId, payload.proposal);
    });
  },
  async 'deviation.approve'({ payload, context }) {
    return safe(() => {
      const p = operation(payload, 'APPROVE');
      return service(context).mutate(p.deviationId, p.command);
    });
  },
  async 'deviation.allocate'({ payload, context }) {
    return safe(() => {
      const p = operation(payload, 'ALLOCATE');
      return service(context).mutate(p.deviationId, p.command);
    });
  },
  async 'deviation.suspend'({ payload, context }) {
    return safe(() => {
      const p = operation(payload, 'SUSPEND');
      return service(context).mutate(p.deviationId, p.command);
    });
  },
  async 'deviation.close'({ payload, context }) {
    return safe(() => {
      const p = operation(payload, 'CLOSE');
      return service(context).mutate(p.deviationId, p.command);
    });
  },
});
