import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluate } from '../../src/domain/evaluate';
import { limitReasons, recordReasons } from '../../src/domain/ledger';
import { configurePolicy, emptyRegistry, reserveDeviation } from '../../src/domain/registry';
import { apply, createDeviation } from '../../src/domain/transitions';
import type { Context, InstallationRegistry } from '../../src/domain/types';
import { bytes } from '../../src/domain/validation';
import { allocation, fixture, id, next, value } from './fixtures';

const close = {
  type: 'CLOSE' as const,
  operationId: id(91),
  restorationIssueId: '30000',
  reviewedRestorationDigest: 'a'.repeat(64),
  assertion: 'Synthetic human-recorded restoration only',
};
function restoration(ctx: Context): Context {
  return {
    ...ctx,
    restoration: {
      status: 'READABLE',
      issueId: '30000',
      descriptionDigest: 'a'.repeat(64),
      observedAtUtc: ctx.nowUtc,
      canonicalizationVersion: 1,
    },
  };
}

test('unavailable original source permits authorized stopping with exact redaction, including retry', async () => {
  const f = await fixture();
  const record = next(await apply(f.record, allocation(90, 10), f.ctx));
  const ctx: Context = { ...f.ctx, source: { status: 'UNKNOWN' } };
  const suspend = {
    type: 'SUSPEND' as const,
    operationId: id(92),
    reason: 'Synthetic protective stop',
  };
  const stopped = value(await apply(record, suspend, ctx));
  assert.ok(stopped.commit);
  const receipt = stopped.response;
  assert.deepEqual(
    Object.keys(receipt).sort(),
    [
      'type',
      'operationId',
      'deviationId',
      'parentIssueId',
      'actorAccountId',
      'atUtc',
      'sourceStatus',
    ].sort(),
  );
  assert.equal('sourceStatus' in receipt && receipt.sourceStatus, 'UNKNOWN');
  assert.equal(stopped.currentEligibility, null);
  assert.equal(stopped.commit.record.allocatedUnits, 10);
  assert.equal(
    stopped.commit.record.approval?.descriptionDigest,
    record.approval?.descriptionDigest,
  );
  assert.deepEqual(
    value(await apply(stopped.commit.record, { ...suspend, expectedRevision: 0 }, ctx)).response,
    receipt,
  );
  const finished = value(await apply(stopped.commit.record, close, restoration(ctx)));
  assert.ok(finished.commit);
  assert.equal(finished.commit.record.lifecycle, 'CLOSED');
  assert.equal(finished.commit.record.allocatedUnits, 10);
  assert.equal('restorationDigest' in finished.response, false);
  assert.equal('descriptionDigest' in finished.response, false);
  assert.deepEqual(
    value(await apply(finished.commit.record, close, restoration(ctx))).response,
    finished.response,
  );
  assert.ok(
    evaluate(finished.commit.record, allocation(93), restoration(f.ctx)).reasons.includes('CLOSED'),
  );
  assert.ok(evaluate(stopped.commit.record, allocation(93), f.ctx).reasons.includes('SUSPENDED'));
  for (const denied of [
    { ...ctx, parent: { status: 'DENIED' as const } },
    { ...ctx, edit: 'UNKNOWN' as const },
    { ...ctx, actorAccountId: 'other' },
  ]) {
    const result = await apply(record, suspend, denied);
    assert.equal(result.ok, false);
    assert.equal('response' in result, false);
  }
  assert.deepEqual(await apply(stopped.commit.record, close, ctx), {
    ok: false,
    reasons: ['RESTORATION_UNAVAILABLE'],
  });
  assert.equal(
    (
      await apply(stopped.commit.record, close, {
        ...restoration(ctx),
        restoration: { status: 'DENIED' },
      })
    ).ok,
    false,
  );
  assert.equal(
    (await apply(stopped.commit.record, { ...suspend, operationId: id(94) }, ctx)).ok,
    false,
  );
});

test('48 ordinary events retain slots49/50 and byte room for suspend and close', async () => {
  const f = await fixture(true, { quantityLimit: 100_000 });
  let record = f.record;
  for (let n = 100; n < 146; n++) record = next(await apply(record, allocation(n), f.ctx));
  assert.equal(record.journal.length, 48);
  assert.ok(bytes(record) <= 30 * 1024);
  assert.ok(evaluate(record, allocation(146), f.ctx).reasons.includes('JOURNAL_FULL'));
  assert.equal((await apply(record, allocation(146), f.ctx)).ok, false);
  const original = structuredClone(record);
  const suspended = next(
    await apply(record, { type: 'SUSPEND', operationId: id(147), reason: 'Synthetic stop' }, f.ctx),
  );
  assert.equal(suspended.journal.length, 49);
  assert.ok(bytes(suspended) - bytes(record) <= 1024);
  const closed = next(await apply(suspended, close, restoration(f.ctx)));
  assert.equal(closed.journal.length, 50);
  assert.ok(bytes(closed) - bytes(suspended) <= 1024);
  assert.ok(bytes(closed) <= 32 * 1024);
  assert.equal(closed.allocatedUnits, 46);
  assert.deepEqual(record, original);
  assert.deepEqual(recordReasons(closed), []);
});

test('UTF8 byte ceilings bind before event count and preview refuses the oversized candidate', async () => {
  const f = await fixture(true, {
    quantityLimit: 100_000,
    partId: 'P'.repeat(64),
    siteId: 'S'.repeat(64),
  });
  const ctx = {
    ...f.ctx,
    actorAccountId: 'A'.repeat(96),
    policy: { ...f.ctx.policy, revision: 2, reviewerAccountIds: ['A'.repeat(96)] },
  };
  let record = f.record,
    denied = false;
  for (let n = 200; n < 248; n++) {
    const c = {
      ...allocation(n, 1, 'L'.repeat(36) + String(n)),
      partId: f.record.envelope.partId,
      siteId: f.record.envelope.siteId,
    };
    const r = await apply(record, c, ctx);
    if (!r.ok) {
      assert.ok(r.reasons.includes('RECORD_TOO_LARGE'));
      assert.ok(record.journal.length < 48);
      assert.ok(evaluate(record, c, ctx).reasons.includes('RECORD_TOO_LARGE'));
      denied = true;
      break;
    }
    assert.ok(r.value.commit);
    record = r.value.commit.record;
  }
  assert.ok(denied);
  assert.ok(bytes(record) <= 30 * 1024);
  const suspended = next(
    await apply(record, { type: 'SUSPEND', operationId: id(250), reason: 'é'.repeat(64) }, ctx),
  );
  const closed = next(
    await apply(suspended, { ...close, assertion: 'é'.repeat(64) }, restoration(ctx)),
  );
  assert.ok(bytes(closed) <= 32 * 1024);
  assert.deepEqual(limitReasons(48, 30 * 1024, 29 * 1024, false), []);
  assert.ok(limitReasons(48, 30 * 1024 + 1, 29 * 1024, false).includes('RECORD_TOO_LARGE'));
  assert.deepEqual(limitReasons(50, 32 * 1024, 31 * 1024, true), []);
  assert.ok(limitReasons(50, 32 * 1024 + 1, 31 * 1024, true).includes('RECORD_TOO_LARGE'));
  assert.ok(limitReasons(49, 31 * 1024 + 1, 30 * 1024, true).includes('TERMINAL_TOO_LARGE'));
  assert.ok(limitReasons(51, 32 * 1024, 31 * 1024, true).includes('JOURNAL_FULL'));
});

test('independent ten-project/ten-deviation lifetime caps retain typed CAS preconditions', async () => {
  let registry = emptyRegistry();
  for (let i = 1; i <= 9; i++)
    registry = value(
      configurePolicy(registry, String(i), ['reviewer'], {
        projectId: String(i),
        permission: 'GRANTED',
      }),
    ).registry;
  const left = value(
    configurePolicy(registry, '10', ['reviewer'], { projectId: '10', permission: 'GRANTED' }),
  );
  const right = value(
    configurePolicy(registry, '11', ['reviewer'], { projectId: '11', permission: 'GRANTED' }),
  );
  assert.deepEqual(left.conditions, right.conditions);
  assert.equal(left.registry.projectPolicyCount, 10);
  assert.deepEqual(
    configurePolicy(left.registry, '11', ['reviewer'], { projectId: '11', permission: 'GRANTED' }),
    {
      ok: false,
      reasons: ['PROJECT_CAPACITY'],
    },
  );
  assert.equal(
    configurePolicy(registry, '10', ['reviewer'], { projectId: '10', permission: 'UNKNOWN' }).ok,
    false,
  );
  for (let i = 1; i <= 10; i++) registry = value(reserveDeviation(registry, id(1000 + i)));
  assert.equal(registry.deviationCount, 10);
  assert.equal(registry.projectPolicyCount, 9);
  assert.deepEqual(reserveDeviation(registry, id(2000)), {
    ok: false,
    reasons: ['DEVIATION_CAPACITY'],
  });
  assert.deepEqual(reserveDeviation(registry, id(1001)), {
    ok: false,
    reasons: ['ALREADY_EXISTS'],
  });
  assert.equal(
    configurePolicy(registry, '1', ['new-reviewer'], { projectId: '1', permission: 'GRANTED' }).ok,
    false,
  ); // Existing policy required; no silent overwrite.
  const edited = value(
    configurePolicy(
      left.registry,
      '10',
      ['new-reviewer'],
      { projectId: '10', permission: 'GRANTED' },
      left.policy,
    ),
  );
  assert.deepEqual(edited.registry, left.registry);
  assert.equal(edited.policy.revision, 2);
});

test('closing occupies the original registry slot; creation at ten cannot admit an eleventh', async () => {
  const f = await fixture();
  const closed = next(await apply(f.record, close, restoration(f.ctx)));
  let registry: InstallationRegistry = f.registry;
  for (let n = 2; n <= 10; n++) registry = value(reserveDeviation(registry, id(3000 + n)));
  assert.equal(closed.lifecycle, 'CLOSED');
  assert.equal(registry.deviationCount, 10);
  assert.deepEqual(
    await createDeviation(
      registry,
      { ...f.command, deviationId: id(4000), operationId: id(4001) },
      f.ctx,
    ),
    { ok: false, reasons: ['DEVIATION_CAPACITY'] },
  );
});

test('terminal input escaping cannot consume more than its reserved1024 bytes; admin observation is project bound', async () => {
  const f = await fixture();
  assert.deepEqual(
    await apply(
      f.record,
      { type: 'SUSPEND', operationId: id(9991), reason: '\u0001'.repeat(128) },
      f.ctx,
    ),
    { ok: false, reasons: ['TERMINAL_TOO_LARGE'] },
  );
  assert.equal(
    configurePolicy(f.registry, '200', ['reviewer'], { projectId: '100', permission: 'GRANTED' })
      .ok,
    false,
  );
  assert.equal(f.record.lifecycle, 'ACTIVE');
  assert.equal(f.record.journal.length, 2);
});

test('closure binds the observed restoration version and preserves an accepted receipt after later edits', async () => {
  const f = await fixture();
  const initial = restoration(f.ctx);
  const changed: Context = {
    ...initial,
    restoration: {
      status: 'READABLE',
      issueId: '30000',
      descriptionDigest: 'b'.repeat(64),
      observedAtUtc: f.ctx.nowUtc,
      canonicalizationVersion: 1,
    },
  };
  const { reviewedRestorationDigest: _omitted, ...legacy } = close;
  for (const command of [legacy, close]) {
    assert.deepEqual(await apply(f.record, command, changed), {
      ok: false,
      reasons: ['RESTORATION_CHANGED'],
    });
  }
  const accepted = value(await apply(f.record, close, initial));
  assert.ok(accepted.commit);
  const retry = value(await apply(accepted.commit.record, close, changed));
  assert.equal(retry.disposition, 'REPLAY');
  assert.equal(retry.commit, null);
  assert.deepEqual(retry.response, accepted.response);
  assert.deepEqual(
    await apply(
      accepted.commit.record,
      { ...close, reviewedRestorationDigest: 'b'.repeat(64) },
      changed,
    ),
    { ok: false, reasons: ['IDEMPOTENCY_CONFLICT'] },
  );
});
