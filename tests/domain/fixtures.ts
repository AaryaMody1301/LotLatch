// Synthetic local observations only. No Jira API, live identity or storage fixture.
import assert from 'node:assert/strict';
import { fingerprintDescription } from '../../src/domain/canonicalize';
import { configurePolicy, emptyRegistry } from '../../src/domain/registry';
import { apply, createDeviation, review } from '../../src/domain/transitions';
import type {
  Context,
  CreateCommand,
  Deviation,
  DomainResult,
  Envelope,
  Transition,
} from '../../src/domain/types';
export const id = (n: number) => `00000000-0000-4000-8000-${n.toString(16).padStart(12, '0')}`;
export const description = (text = 'Synthetic drawing revision A') => ({
  version: 1,
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
});
export function value<T>(result: DomainResult<T>): T {
  assert.ok(result.ok, JSON.stringify(result));
  return result.value;
}
export function next(result: DomainResult<Transition>): Deviation {
  const r = value(result);
  assert.ok(r.commit);
  return r.commit.record;
}
export const env: Envelope = {
  partId: 'PART-1',
  siteId: 'PLANT-1',
  unit: 'UNIT',
  quantityLimit: 500,
  startsAtUtc: '2026-12-09T00:00:00.000Z',
  expiresAtUtc: '2026-12-10T00:00:00.000Z',
};
export async function fixture(
  active = true,
  overrides: Partial<Envelope> = {},
  nowUtc = '2026-12-09T06:00:00.000Z',
) {
  const configured = value(
    configurePolicy(emptyRegistry(), '100', ['reviewer'], {
      projectId: '100',
      permission: 'GRANTED',
    }),
  );
  const source = value(await fingerprintDescription(description()));
  const ctx: Context = {
    actorAccountId: 'reviewer',
    nowUtc,
    policy: configured.policy,
    parent: { status: 'READABLE', projectId: '100', issueId: '10000' },
    edit: 'GRANTED',
    source: {
      status: 'READABLE',
      issueId: '20000',
      descriptionDigest: source.digest,
      observedAtUtc: nowUtc,
      canonicalizationVersion: 1,
    },
  };
  const command: CreateCommand = {
    type: 'CREATE',
    operationId: id(2),
    deviationId: id(1),
    parentIssueId: '10000',
    projectId: '100',
    sourceIssueId: '20000',
    envelope: { ...env, ...overrides },
    revisionLabel: 'Synthetic A',
    predecessor: null,
    syntheticDemo: true,
  };
  const created = value(await createDeviation(configured.registry, command, ctx));
  assert.ok(created.commit?.registry);
  let record = created.commit.record;
  if (active)
    record = next(
      await apply(
        record,
        {
          type: 'APPROVE',
          operationId: id(3),
          reviewedEnvelopeDigest: value(await review(record, ctx)),
        },
        ctx,
      ),
    );
  return { record, ctx, command, registry: created.commit.registry };
}
export function allocation(n: number, quantity = 1, lot = `LOT-${n}`) {
  return {
    type: 'ALLOCATE' as const,
    operationId: id(n),
    lot,
    quantity,
    partId: 'PART-1',
    siteId: 'PLANT-1',
  };
}
