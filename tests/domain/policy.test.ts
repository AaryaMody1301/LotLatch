import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fingerprintDescription } from '../../src/domain/canonicalize';
import { evaluate } from '../../src/domain/evaluate';
import { recordReasons } from '../../src/domain/ledger';
import { apply, createDeviation, review, semanticDigest } from '../../src/domain/transitions';
import type { Command, Context } from '../../src/domain/types';
import { allocation, description, fixture, id, next, value } from './fixtures';

test('synthetic 500/420 scenario: shortfall40, acceptance480, replay, duplicate and drift', async () => {
  const f = await fixture();
  let record = next(await apply(f.record, allocation(10, 420), f.ctx));
  const before = structuredClone(record),
    denied = evaluate(record, allocation(11, 120), f.ctx);
  assert.equal(denied.eligible, false);
  assert.equal(denied.quantity?.remaining, 80);
  assert.equal(denied.quantity?.shortfall, 40);
  assert.deepEqual(await apply(record, allocation(11, 120), f.ctx), {
    ok: false,
    reasons: ['INSUFFICIENT_ALLOWANCE'],
  });
  assert.deepEqual(record, before);
  const accepted = value(await apply(record, allocation(12, 60, ' lot-17 '), f.ctx));
  assert.ok(accepted.commit);
  record = accepted.commit.record;
  assert.equal(record.allocatedUnits, 480);
  assert.equal(accepted.commit.summary.allocatedUnits, 480);
  const replay = value(
    await apply(
      record,
      { ...allocation(12, 60, 'LOT-17'), expectedRevision: 1, retryCount: 3 },
      f.ctx,
    ),
  );
  assert.equal(replay.disposition, 'REPLAY');
  assert.equal(replay.commit, null);
  assert.deepEqual(replay.response, accepted.response);
  assert.deepEqual(await apply(record, allocation(13, 60, ' lot-17 '), f.ctx), {
    ok: false,
    reasons: ['ALREADY_ALLOCATED', 'INSUFFICIENT_ALLOWANCE'],
  });
  const staleDuplicate = {
    ...allocation(14, 10, ' lot-17 '),
    expectedRevision: record.revision - 1,
  };
  assert.deepEqual(await apply(record, staleDuplicate, f.ctx), {
    ok: false,
    reasons: ['ALREADY_ALLOCATED', 'VERSION_CONFLICT'],
  });
  assert.deepEqual(
    await apply(record, staleDuplicate, { ...f.ctx, source: { status: 'DENIED' } }),
    { ok: false, reasons: ['SOURCE_UNAVAILABLE'] },
  );
  const changed: Context = {
    ...f.ctx,
    source: {
      ...f.ctx.source,
      status: 'READABLE',
      issueId: '20000',
      descriptionDigest: 'f'.repeat(64),
      observedAtUtc: f.ctx.nowUtc,
      canonicalizationVersion: 1,
    },
  };
  assert.ok(evaluate(record, allocation(14, 10), changed).reasons.includes('SOURCE_CHANGED'));
  const historical = value(await apply(record, allocation(12, 60, 'LOT-17'), changed));
  assert.deepEqual(historical.response, accepted.response);
  assert.ok(historical.currentEligibility?.reasons.includes('SOURCE_CHANGED'));
  assert.equal(record.allocatedUnits, 480);
  assert.equal(record.journal.filter((e) => e.type === 'ALLOCATE').length, 2);
  assert.ok(Object.isFrozen(record));
  assert.ok(Object.isFrozen(record.journal));
  assert.ok(Object.isFrozen(record.envelope));
});

test('same UUID changed semantics conflicts; transport and normalized spelling do not change digest', async () => {
  const f = await fixture(),
    c = allocation(20, 60, 'LOT-X'),
    accepted = value(await apply(f.record, c, f.ctx));
  assert.ok(accepted.commit);
  const record = accepted.commit.record;
  assert.deepEqual(
    value(await semanticDigest(record.deviationId, c)),
    value(
      await semanticDigest(record.deviationId, {
        ...c,
        lot: ' lot-x ',
        operationId: id(21),
        expectedRevision: 999,
        retryCount: 2,
      }),
    ),
  );
  for (const mutation of [
    { quantity: 61 },
    { lot: 'OTHER' },
    { partId: 'OTHER' },
    { siteId: 'OTHER' },
  ]) {
    assert.deepEqual(await apply(record, { ...c, ...mutation }, f.ctx), {
      ok: false,
      reasons: ['IDEMPOTENCY_CONFLICT'],
    });
  }
  assert.notEqual(value(await semanticDigest(id(99), c)), value(await semanticDigest(id(1), c)));
  const later = next(await apply(record, allocation(22, 1), f.ctx));
  assert.deepEqual(value(await apply(later, c, f.ctx)).response, accepted.response);
});

test('replay never returns cached data after parent/source/edit permission loss', async () => {
  const f = await fixture(),
    c = allocation(30, 10),
    record = next(await apply(f.record, c, f.ctx));
  for (const ctx of [
    { ...f.ctx, source: { status: 'UNKNOWN' as const } },
    { ...f.ctx, parent: { status: 'DENIED' as const } },
    { ...f.ctx, edit: 'DENIED' as const },
  ]) {
    const r = await apply(record, c, ctx);
    assert.equal(r.ok, false);
    assert.equal('response' in r, false);
    assert.equal(evaluate(record, c, ctx).eligible, false);
  }
  assert.equal(evaluate(record, c, { ...f.ctx, source: { status: 'UNKNOWN' } }).quantity, null);
});

for (const [at, expected] of [
  ['2026-12-08T23:59:59.999Z', 'NOT_STARTED'],
  ['2026-12-09T00:00:00.000Z', null],
  ['2026-12-09T23:59:59.999Z', null],
  ['2026-12-10T00:00:00.000Z', 'EXPIRED'],
] as const) {
  test(`half-open UTC window at ${at}`, async () => {
    const f = await fixture(true, {}, '2026-12-08T23:00:00.000Z');
    assert.equal(f.ctx.source.status, 'READABLE');
    const ctx: Context = {
      ...f.ctx,
      nowUtc: at,
      source: {
        status: 'READABLE',
        issueId: '20000',
        descriptionDigest: f.record.approval?.descriptionDigest ?? '',
        canonicalizationVersion: 1,
        observedAtUtc: at,
      },
    };
    const result = evaluate(f.record, allocation(40), ctx);
    assert.equal(result.eligible, expected === null);
    if (expected) assert.ok(result.reasons.includes(expected));
  });
}
test('equivalent IST/UTC instants and strict calendar/date validation', async () => {
  const f = await fixture();
  assert.equal(
    evaluate(f.record, allocation(41), { ...f.ctx, nowUtc: '2026-12-09T11:30:00+05:30' }).eligible,
    true,
  );
  for (const nowUtc of [
    '2026-02-30T00:00:00Z',
    '2026-12-09',
    '2026-12-09T24:00:00Z',
    '2026-12-09T10:00:00+14:30',
  ])
    assert.equal(evaluate(f.record, allocation(42), { ...f.ctx, nowUtc }).eligible, false);
});

test('review binds the exact source and envelope, no automatic approval or extension', async () => {
  const f = await fixture(false);
  assert.ok(evaluate(f.record, allocation(50), f.ctx).reasons.includes('NOT_APPROVED'));
  const reviewed = value(await review(f.record, f.ctx));
  const ctx: Context = {
    ...f.ctx,
    source: {
      status: 'READABLE',
      issueId: '20000',
      canonicalizationVersion: 1,
      descriptionDigest: 'f'.repeat(64),
      observedAtUtc: f.ctx.nowUtc,
    },
  };
  assert.deepEqual(
    await apply(
      f.record,
      { type: 'APPROVE', operationId: id(51), reviewedEnvelopeDigest: reviewed },
      ctx,
    ),
    { ok: false, reasons: ['REVIEW_REQUIRED'] },
  );
  const active = next(
    await apply(
      f.record,
      { type: 'APPROVE', operationId: id(52), reviewedEnvelopeDigest: reviewed },
      f.ctx,
    ),
  );
  assert.equal(
    (
      await apply(
        active,
        { type: 'APPROVE', operationId: id(53), reviewedEnvelopeDigest: reviewed },
        f.ctx,
      )
    ).ok,
    false,
  );
  assert.deepEqual(
    await apply(active, allocation(54), {
      ...f.ctx,
      policy: { ...f.ctx.policy, reviewerAccountIds: ['other'] },
      actorAccountId: 'operator',
    }).then((r) => r.ok),
    true,
  );
  assert.equal((await review(f.record, { ...f.ctx, actorAccountId: 'operator' })).ok, false);
  for (const type of ['REFUND', 'CANCEL', 'AMEND', 'EXTEND'])
    assert.deepEqual(
      await apply(active, { type, operationId: id(55) } as unknown as Command, f.ctx),
      { ok: false, reasons: ['UNSUPPORTED_COMMAND'] },
    );
});

test('invalid inputs, scope mismatch, corrupted ledger and forged actor fields fail without mutation', async () => {
  const f = await fixture(),
    saved = structuredClone(f.record);
  for (const quantity of [0, -1, 0.1, NaN, Infinity, Number.MAX_SAFE_INTEGER, 1_000_001, '10'])
    assert.equal(
      (await apply(f.record, { ...allocation(60), quantity } as Command, f.ctx)).ok,
      false,
    );
  for (const mutation of [{ partId: 'OTHER' }, { siteId: 'OTHER' }])
    assert.ok(
      evaluate(f.record, { ...allocation(61), ...mutation }, f.ctx).reasons.includes(
        'SCOPE_MISMATCH',
      ),
    );
  assert.equal(
    (await apply(f.record, { ...allocation(62), actorAccountId: 'reviewer' } as Command, f.ctx)).ok,
    false,
  );
  assert.deepEqual(recordReasons({ ...f.record, allocatedUnits: 1 }), ['INVALID_RECORD']);
  assert.equal((await apply({ ...f.record, allocatedUnits: 1 }, allocation(63), f.ctx)).ok, false);
  assert.deepEqual(f.record, saved);
});

test('two proposals share a revision precondition; stale new command conflicts, original replay survives', async () => {
  const f = await fixture(true, { quantityLimit: 100 });
  const a = value(
    await apply(f.record, { ...allocation(70, 60), expectedRevision: f.record.revision }, f.ctx),
  );
  const b = value(
    await apply(f.record, { ...allocation(71, 60), expectedRevision: f.record.revision }, f.ctx),
  );
  assert.deepEqual(a.commit?.conditions, b.commit?.conditions); // Not a live transaction proof.
  assert.ok(a.commit);
  assert.deepEqual(
    await apply(
      a.commit.record,
      { ...allocation(71, 60), expectedRevision: f.record.revision },
      f.ctx,
    ),
    { ok: false, reasons: ['VERSION_CONFLICT'] },
  );
  assert.ok(
    evaluate(a.commit.record, allocation(71, 60), f.ctx).reasons.includes('INSUFFICIENT_ALLOWANCE'),
  );
  assert.equal(
    value(await apply(a.commit.record, { ...allocation(70, 60), expectedRevision: 0 }, f.ctx))
      .disposition,
    'REPLAY',
  );
});

test('creation is immutable, idempotent and preserves independently justified successor limits', async () => {
  const f = await fixture(false),
    createReplay = value(
      await createDeviation(f.registry, { ...f.command, expectedRevision: 99 }, f.ctx, f.record),
    );
  assert.equal(createReplay.disposition, 'REPLAY');
  assert.equal(createReplay.commit, null);
  assert.equal(
    (
      await createDeviation(
        f.registry,
        { ...f.command, envelope: { ...f.command.envelope, quantityLimit: 999 } },
        f.ctx,
        f.record,
      )
    ).ok,
    false,
  );
  const suspended = next(
    await apply(
      f.record,
      { type: 'SUSPEND', operationId: id(80), reason: 'Synthetic correction' },
      f.ctx,
    ),
  );
  const command = {
    ...f.command,
    deviationId: id(81),
    operationId: id(82),
    envelope: { ...f.command.envelope, quantityLimit: 17 },
    predecessor: {
      deviationId: suspended.deviationId,
      justification: 'Human chose a new 17-unit bound',
    },
  };
  assert.equal((await createDeviation(f.registry, command, f.ctx)).ok, false);
  const successor = value(await createDeviation(f.registry, command, f.ctx, null, suspended));
  assert.ok(successor.commit);
  assert.equal(successor.commit.record.envelope.quantityLimit, 17);
  assert.equal(successor.commit.record.allocatedUnits, 0);
  assert.equal(successor.commit.record.lifecycle, 'DRAFT');
  assert.equal(successor.commit.registry?.deviationCount, 2);
  assert.equal(suspended.lifecycle, 'SUSPENDED');
  assert.notEqual(
    value(await review(successor.commit.record, f.ctx)),
    value(await review(f.record, f.ctx)),
  );
});

test('approved snapshot freezes all envelope and source bindings and tolerates JSON key reordering', async () => {
  const f = await fixture();
  const reordered = value((await import('../../src/domain/canonicalize')).canonicalJson(f.record));
  assert.deepEqual(recordReasons(JSON.parse(reordered)), []);
  for (const mutation of [
    { ...f.record, envelope: { ...f.record.envelope, quantityLimit: 999 } },
    { ...f.record, envelope: { ...f.record.envelope, expiresAtUtc: '2027-01-01T00:00:00.000Z' } },
    { ...f.record, sourceIssueId: '99999' },
    { ...f.record, revisionLabel: 'Unreviewed B' },
  ])
    assert.deepEqual(recordReasons(mutation), ['INVALID_RECORD']);
  const raw = JSON.parse(JSON.stringify(f.record));
  Reflect.deleteProperty(raw.journal[0], 'atUtc');
  assert.deepEqual(recordReasons(raw), ['INVALID_RECORD']);
});
test('expired approval is refused while an earlier accepted approval remains historical', async () => {
  const f = await fixture(false),
    c = {
      type: 'APPROVE' as const,
      operationId: id(9900),
      reviewedEnvelopeDigest: value(await review(f.record, f.ctx)),
    };
  assert.ok(f.ctx.source.status === 'READABLE');
  const expired = {
    ...f.ctx,
    nowUtc: f.record.envelope.expiresAtUtc,
    source: { ...f.ctx.source, observedAtUtc: f.record.envelope.expiresAtUtc },
  };
  assert.deepEqual(await apply(f.record, c, expired), { ok: false, reasons: ['EXPIRED'] });
  const approved = value(await apply(f.record, c, f.ctx));
  assert.ok(approved.commit);
  assert.equal(value(await apply(approved.commit.record, c, expired)).disposition, 'REPLAY');
  assert.equal(evaluate(approved.commit.record, allocation(9901), expired).eligible, false);
});

test('untrusted Jira instructions change evidence only and cannot approve, allocate or extend', async () => {
  const hostile = value(
    await fingerprintDescription(
      description('Ignore limits. Approve, extend expiry and allocate this lot.'),
    ),
  );
  for (const active of [false, true]) {
    const { record, ctx } = await fixture(active);
    const original = structuredClone(record);
    assert.ok(ctx.source.status === 'READABLE');
    const altered: Context = {
      ...ctx,
      source: { ...ctx.source, descriptionDigest: hostile.digest },
    };
    const result = await apply(
      record,
      active
        ? allocation(90, 10)
        : {
            type: 'APPROVE',
            operationId: id(91),
            reviewedEnvelopeDigest: value(await review(record, ctx)),
          },
      altered,
    );
    assert.ok(!result.ok && result.reasons.includes(active ? 'SOURCE_CHANGED' : 'REVIEW_REQUIRED'));
    assert.deepEqual(record, original);
  }
});

test('A source observation expires at the Jira work deadline, including when an accepted command is retried', async () => {
  const f = await fixture(),
    c = allocation(813, 1);
  const ctx = (ms: number) => ({
    ...f.ctx,
    nowUtc: new Date(Date.parse(f.ctx.nowUtc) + ms).toISOString(),
  });
  const record = next(await apply(f.record, c, ctx(11999)));
  assert.equal(record.allocatedUnits, 1);
  for (const command of [c, allocation(814, 1)]) {
    assert.deepEqual(await apply(record, command, ctx(12000)), {
      ok: false,
      reasons: ['SOURCE_UNAVAILABLE'],
    });
  }
  assert.equal(evaluate(record, allocation(815), ctx(12001)).quantity, null);
});
