// Explicit development verification, not the Phase04 product workbench.
import { makeInvoke } from '@forge/bridge';
import type { Command } from '../../src/domain/types';
import type { ApiResult, Definitions } from '../../src/shared/contracts';
import { DEMO_CONFIRMATION, type DemoState, demoCommand } from '../../src/shared/demo';
export const invoke = makeInvoke<Definitions>();
export function value<T>(r: ApiResult<T>): T {
  if (!r.ok) throw new Error(JSON.stringify(r));
  return r.value;
}
function check(condition: unknown, explanation: string): asserts condition {
  if (!condition) throw new Error(explanation);
}
export function allocation(
  s: DemoState,
  index: number,
  operationId: string,
  lot: string,
  quantity: number,
) {
  const spec = s.body.commands[index];
  if (!spec) throw new Error('Missing fixture');
  return {
    deviationId: spec.deviationId,
    command: {
      type: 'ALLOCATE' as const,
      operationId,
      lot,
      quantity,
      partId: 'DEMO-PART',
      siteId: 'DEMO-SITE',
    },
  };
}
const id = (s: DemoState, index: number) => {
  const spec = s.body.commands[index];
  if (!spec) throw new Error('Missing fixture');
  return { deviationId: spec.deviationId };
};
export async function seed(onState: (state: DemoState) => void) {
  let current: DemoState | undefined;
  for (let i = 0; i < 13; i++) {
    current = value(await invoke('phase03.seed', { confirmation: DEMO_CONFIRMATION }));
    onState(current);
    if (current.body.progress === 7) {
      const consistency = value(await invoke('phase03.consistency', id(current, 0)));
      check(
        consistency.allocated === 420 && consistency.summaryMatches,
        'Seed must have an accepted 420 entry and matching summary',
      );
      return { status: 'SEEDED_WITH_ACCEPTED_420', consistency, issues: current.body.issues };
    }
  }
  throw new Error('Bounded seed incomplete; inspect/resume recorded progress');
}
export async function preview120(s: DemoState) {
  const result = value(
    await invoke('deviation.preview', {
      ...id(s, 0),
      proposal: { lot: 'DEMO-OVER-120', quantity: 120, partId: 'DEMO-PART', siteId: 'DEMO-SITE' },
    }),
  );
  check(
    !result.eligible &&
      result.reasons.includes('INSUFFICIENT_ALLOWANCE') &&
      result.quantity?.remaining === 80 &&
      result.quantity.shortfall === 40,
    'Expected 80 remaining /40 short',
  );
  const denied = await invoke(
    'deviation.allocate',
    allocation(s, 0, crypto.randomUUID(), 'DEMO-OVER-120', 120),
  );
  check(
    !denied.ok && denied.reasons.includes('INSUFFICIENT_ALLOWANCE'),
    'Server confirmation of120 must also refuse',
  );
  return { preview: result, denied };
}
export async function race(s: DemoState) {
  const results = await Promise.all([
    invoke('deviation.allocate', allocation(s, 1, s.body.raceIds[0], 'RACE-A', 60)),
    invoke('deviation.allocate', allocation(s, 1, s.body.raceIds[1], 'RACE-B', 60)),
  ]);
  check(results.filter((r) => r.ok).length === 1, 'Exactly one distinct race request must succeed');
  const loser = results.find((r) => !r.ok);
  check(
    loser && !loser.ok && loser.reasons.includes('INSUFFICIENT_ALLOWANCE'),
    'Race loser must re-evaluate capacity',
  );
  const persisted = value(await invoke('phase03.consistency', id(s, 1)));
  check(
    persisted.allocated === 60 && persisted.summaryMatches && persisted.journalEvents === 3,
    'Race state/summary/journal must agree',
  );
  return { results, persisted };
}
export async function replay(s: DemoState) {
  const original = allocation(s, 0, s.body.allocation60Id, 'DEMO-NEW-60', 60);
  const persistedBefore = value(await invoke('phase03.consistency', id(s, 0)));
  const result = value(
    await invoke('deviation.allocate', {
      ...original,
      command: { ...original.command, expectedRevision: 1, retryCount: 1 },
    }),
  );
  const duplicate = await invoke(
    'deviation.allocate',
    allocation(s, 0, crypto.randomUUID(), ' demo-new-60 ', 60),
  );
  const conflict = await invoke('deviation.allocate', {
    ...original,
    command: { ...original.command, quantity: 61 },
  });
  const persistedAfter = value(await invoke('phase03.consistency', id(s, 0)));
  check(
    result.disposition === 'REPLAY' &&
      result.receipt.type === 'ALLOCATE' &&
      result.receipt.allocatedAfter === 480,
    'Historical receipt must be original 480 acceptance',
  );
  check(
    !duplicate.ok && duplicate.reasons.includes('ALREADY_ALLOCATED'),
    'Duplicate normalized lot must deny',
  );
  check(
    !conflict.ok && conflict.reasons.includes('IDEMPOTENCY_CONFLICT'),
    'UUID semantic conflict must deny',
  );
  check(
    persistedAfter.allocated === 480 &&
      persistedAfter.summaryMatches &&
      JSON.stringify(persistedBefore) === JSON.stringify(persistedAfter),
    'Replay must preserve aggregate/summary/journal',
  );
  return { persistedBefore, result, duplicate, conflict, persistedAfter };
}
export async function drift(s: DemoState) {
  const edit = value(await invoke('phase03.change', { role: 'source', mode: 'CHANGED' }));
  const request = allocation(s, 0, crypto.randomUUID(), 'DEMO-DRIFT-10', 10);
  const preview = value(
    await invoke('deviation.preview', {
      ...id(s, 0),
      proposal: {
        lot: request.command.lot,
        quantity: 10,
        partId: 'DEMO-PART',
        siteId: 'DEMO-SITE',
      },
    }),
  );
  const result = await invoke('deviation.allocate', request);
  check(
    !preview.eligible &&
      preview.reasons.includes('SOURCE_CHANGED') &&
      !result.ok &&
      result.reasons.includes('SOURCE_CHANGED'),
    'Changed description must refuse new allocation',
  );
  return { edit, preview, result, persisted: value(await invoke('phase03.consistency', id(s, 0))) };
}
export async function terminal(s: DemoState) {
  const edit = value(await invoke('phase03.change', { role: 'otherSource', mode: 'UNAVAILABLE' }));
  const hidden = await invoke('deviation.view', id(s, 2));
  check(
    !hidden.ok && hidden.reasons.includes('SOURCE_UNAVAILABLE'),
    'Unavailable description must withhold ordinary record',
  );
  const replayDenied = await invoke(
    'deviation.allocate',
    allocation(s, 1, s.body.raceIds[0], 'RACE-A', 60),
  );
  check(
    !replayDenied.ok && replayDenied.reasons.includes('SOURCE_UNAVAILABLE'),
    'Current source loss must withhold accepted historical allocation',
  );
  const suspended = value(
    await invoke('deviation.suspend', {
      ...id(s, 2),
      command: {
        type: 'SUSPEND',
        operationId: s.body.suspendId,
        reason: 'Synthetic source unavailable; stop allowance',
      },
    }),
  );
  const restoration = s.body.issues.restoration;
  if (!restoration) throw new Error('Missing restoration');
  const close: Extract<Command, { type: 'CLOSE' }> = {
    type: 'CLOSE',
    operationId: s.body.closeId,
    restorationIssueId: restoration.id,
    reviewedRestorationDigest: value(
      await invoke('workspace.source', {
        reference: restoration.id,
        projectId: s.projectId,
      }),
    ).evidence.descriptionDigest,
    assertion: 'Synthetic human-recorded restoration evidence; no physical verification claim',
  };
  const closed = value(await invoke('deviation.close', { ...id(s, 2), command: close }));
  const replayed = value(await invoke('deviation.close', { ...id(s, 2), command: close }));
  const fields = [
    'type',
    'operationId',
    'deviationId',
    'parentIssueId',
    'actorAccountId',
    'atUtc',
    'sourceStatus',
  ]
    .sort()
    .join(',');
  for (const r of [suspended, closed, replayed])
    check(
      Object.keys(r.receipt).sort().join(',') === fields &&
        'sourceStatus' in r.receipt &&
        r.receipt.sourceStatus === 'UNKNOWN',
      'Terminal receipt must have exactly minimal UNKNOWN fields',
    );
  const slot = value(await invoke('phase03.closedSlot', { ...id(s, 2), command: close }));
  check(slot.retained, 'Closed record must retain lifetime slot');
  return {
    evidenceLevel: 'LIVE_READABLE_ISSUE_WITH_UNAVAILABLE_DESCRIPTION_NOT_PERMISSION_REVOCATION',
    edit,
    hidden,
    replayDenied,
    suspended,
    closed,
    replayed,
    slot,
  };
}
export async function recordCapacity(s: DemoState) {
  const fill = [];
  for (let index = 3; index < 9; index++)
    fill.push(value(await invoke('deviation.create', demoCommand(s, index))));
  const results = await Promise.all([
    invoke('deviation.create', demoCommand(s, 9)),
    invoke('deviation.create', demoCommand(s, 10)),
  ]);
  check(results.filter((r) => r.ok).length === 1, 'Only one final lifetime slot may be admitted');
  const loser = results.find((r) => !r.ok);
  check(
    loser && !loser.ok && loser.reasons.includes('DEVIATION_CAPACITY'),
    'Losing creation must reach capacity',
  );
  const duplicate = value(await invoke('deviation.create', demoCommand(s, 0)));
  check(duplicate.disposition === 'REPLAY', 'Duplicate creation must retain one record');
  return { fillAccepted: fill.length, results, duplicate };
}
export async function policyCapacity() {
  for (let i = 0; i < 9; i++) value(await invoke('phase03.control', { action: 'STEP' }));
  const results = await Promise.all([
    invoke('phase03.control', { action: 'RACE_A' }),
    invoke('phase03.control', { action: 'RACE_B' }),
  ]);
  const values = results.map(value);
  check(
    values.filter((r) => r.result === 'ACCEPTED').length === 1 &&
      values.some((r) => r.result === 'PROJECT_CAPACITY'),
    'One synthetic policy capacity contender must be denied',
  );
  const persisted = value(await invoke('phase03.control', { action: 'OBSERVE' }));
  check(persisted.configured === 10, 'Synthetic policy registry must stay at ten');
  return { results, persisted };
}
