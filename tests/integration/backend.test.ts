import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BackendFault } from '../../src/backend/errors';
import { Service, safe } from '../../src/backend/service';
import { allocation, id } from '../domain/fixtures';
import { backendFixture } from './backend-fixture';

test('MOCKED SDK: atomic record/summary and policy revision check, including concurrent allocation conflict', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now);
  const results = await Promise.all([
    s.mutate(f.record.deviationId, allocation(10, 60)),
    s.mutate(f.record.deviationId, allocation(11, 60)),
  ]);
  assert.equal(results.filter((r) => r.ok).length, 1);
  const record = await f.repository.record(f.record.deviationId),
    summary = await f.repository.summary(f.record.deviationId);
  assert.equal(record?.allocatedUnits, 60);
  assert.equal(summary?.allocatedUnits, 60);
  assert.equal(record?.revision, summary?.revision);
  const request = f.requests[0];
  assert.equal(request?.set?.length, 2);
  assert.equal(request?.check?.length, 1);
  assert.deepEqual(request?.check?.[0]?.conditions, {
    and: [{ property: 'revision', condition: 'EQUAL_TO', values: [1] }],
  });
});
test('MOCKED SDK: lost acknowledgement is uncertain, same UUID recovers once; changed semantics and duplicate lot refuse', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now),
    command = allocation(12, 60, ' lot-a ');
  f.fail('ACK_LOSS');
  assert.deepEqual(await safe(() => s.mutate(f.record.deviationId, command)), {
    ok: false,
    reasons: ['OUTCOME_UNKNOWN'],
  });
  const retry = await s.mutate(f.record.deviationId, {
    ...command,
    expectedRevision: 1,
    retryCount: 1,
  });
  assert.ok(retry.ok);
  assert.equal(retry.value.disposition, 'REPLAY');
  assert.deepEqual(await s.mutate(f.record.deviationId, { ...command, quantity: 61 }), {
    ok: false,
    reasons: ['IDEMPOTENCY_CONFLICT'],
  });
  const duplicate = await s.mutate(f.record.deviationId, {
    ...command,
    operationId: id(13),
    lot: 'LOT-A',
  });
  assert.ok(!duplicate.ok && duplicate.reasons.includes('ALREADY_ALLOCATED'));
  assert.equal((await f.repository.record(f.record.deviationId))?.allocatedUnits, 60);
});
test('MOCKED SDK: partial failure rolls back, retries refresh evidence/policy and are bounded', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now);
  f.fail('SUMMARY');
  assert.deepEqual(await safe(() => s.mutate(f.record.deviationId, allocation(14, 60))), {
    ok: false,
    reasons: ['OUTCOME_UNKNOWN'],
  });
  assert.equal((await f.repository.record(f.record.deviationId))?.allocatedUnits, 0);
  assert.equal((await f.repository.summary(f.record.deviationId))?.allocatedUnits, 0);
  const commit = f.repository.commit.bind(f.repository);
  let attempts = 0;
  f.repository.commit = async (plan) => {
    attempts++;
    f.driftSource();
    return attempts === 1 ? 'CONFLICT' : commit(plan);
  };
  const result = await s.mutate(f.record.deviationId, allocation(15, 60));
  assert.ok(!result.ok && result.reasons.includes('SOURCE_CHANGED'));
  assert.equal(attempts, 1);
  assert.ok(f.reads() >= 6);
  f.repository.commit = async () => {
    attempts++;
    return 'CONFLICT';
  };
  // A fresh fixture avoids the previous deliberate drift.
  const g = await backendFixture(),
    t = new Service(g.actor, g.jira, g.repository, g.now);
  let conflicts = 0;
  g.repository.commit = async () => {
    conflicts++;
    return 'CONFLICT';
  };
  assert.deepEqual(await t.mutate(g.record.deviationId, allocation(16, 60)), {
    ok: false,
    reasons: ['VERSION_CONFLICT'],
  });
  assert.equal(conflicts, 3);
  assert.equal(g.reads(), 6);
});
test('MOCKED authorization: source loss withholds views, previews, list and historical receipts; terminal exception is minimal', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now),
    c = allocation(17, 60);
  assert.ok((await s.mutate(f.record.deviationId, c)).ok);
  f.denySource();
  assert.deepEqual(await safe(() => s.view(f.record.deviationId)), {
    ok: false,
    reasons: ['SOURCE_UNAVAILABLE'],
  });
  assert.deepEqual(
    await safe(() =>
      s.preview(f.record.deviationId, {
        lot: c.lot,
        quantity: c.quantity,
        partId: c.partId,
        siteId: c.siteId,
      }),
    ),
    { ok: false, reasons: ['SOURCE_UNAVAILABLE'] },
  );
  assert.deepEqual(await s.mutate(f.record.deviationId, c), {
    ok: false,
    reasons: ['SOURCE_UNAVAILABLE'],
  });
  const listed = await s.list('100');
  assert.ok(listed.ok);
  assert.deepEqual(listed.value.visible, []);
  assert.ok(!JSON.stringify(listed).includes('hidden'));
  const suspended = await s.mutate(f.record.deviationId, {
    type: 'SUSPEND',
    operationId: id(18),
    reason: 'Stop synthetic record',
  });
  assert.ok(suspended.ok);
  assert.deepEqual(
    Object.keys(suspended.value.receipt).sort(),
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
  f.permissions.EDIT_ISSUES = 'DENIED';
  assert.deepEqual(
    await s.mutate(f.record.deviationId, {
      type: 'SUSPEND',
      operationId: id(18),
      reason: 'Stop synthetic record',
    }),
    { ok: false, reasons: ['EDIT_REQUIRED'] },
  );
  f.hideParent();
  assert.deepEqual(await safe(() => s.view(f.record.deviationId)), {
    ok: false,
    reasons: ['PARENT_UNAVAILABLE'],
  });
});
test('MOCKED authorization: actual admin/project required for configuration and current reviewer required for terminal action', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now);
  f.permissions.ADMINISTER_PROJECTS = 'DENIED';
  assert.deepEqual(
    await safe(() =>
      s.configure({ projectId: '100', reviewerAccountIds: ['reviewer'], expectedRevision: 1 }),
    ),
    { ok: false, reasons: ['PERMISSION_DENIED'] },
  );
  const editor = new Service({ ...f.actor, accountId: 'editor' }, f.jira, f.repository, f.now);
  assert.deepEqual(
    await editor.mutate(f.record.deviationId, {
      type: 'SUSPEND',
      operationId: id(19),
      reason: 'Not reviewer',
    }),
    { ok: false, reasons: ['REVIEWER_REQUIRED'] },
  );
  assert.deepEqual(
    await safe(async () => {
      throw new BackendFault('RATE_LIMITED', 30000);
    }),
    { ok: false, reasons: ['RATE_LIMITED'], retryAfterMs: 30000 },
  );
});

test('MOCKED SDK: concurrent creation reserves the final lifetime slot, closed records remain and identical create replays', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now);
  const read = f.jira.readIssue.bind(f.jira);
  f.jira.readIssue = async (issueId) =>
    issueId === '30000'
      ? {
          status: 'READABLE',
          issueId,
          projectId: '100',
          description: {},
          evidence: {
            status: 'READABLE',
            issueId,
            descriptionDigest: 'a'.repeat(64),
            observedAtUtc: f.ctx.nowUtc,
            canonicalizationVersion: 1,
          },
        }
      : read(issueId);
  assert.ok(
    (
      await s.mutate(f.record.deviationId, {
        type: 'CLOSE',
        operationId: id(200),
        restorationIssueId: '30000',
        reviewedRestorationDigest: 'a'.repeat(64),
        assertion: 'Synthetic restoration',
      })
    ).ok,
  );
  assert.equal((await f.repository.registry()).deviationCount, 1);
  const command = (n: number) => ({
    ...f.command,
    deviationId: id(200 + n),
    operationId: id(400 + n),
  });
  for (let n = 1; n <= 8; n++) assert.ok((await s.create(command(n))).ok);
  assert.equal((await f.repository.registry()).deviationCount, 9);
  const results = await Promise.all([s.create(command(9)), s.create(command(10))]);
  assert.equal(results.filter((r) => r.ok).length, 1);
  assert.ok(results.some((r) => !r.ok && r.reasons.includes('DEVIATION_CAPACITY')));
  const registry = await f.repository.registry();
  assert.equal(registry.deviationCount, 10);
  assert.ok(registry.deviationIds.includes(f.record.deviationId));
  const retry = await s.create(command(1));
  assert.ok(retry.ok && retry.value.disposition === 'REPLAY');
  assert.equal((await f.repository.registry()).deviationCount, 10);
});

test('MOCKED SDK: changed policy rolls back both writes and conflict retry rechecks reviewer membership', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now),
    commit = f.repository.commit.bind(f.repository);
  let attempts = 0;
  f.repository.commit = async (plan) => {
    attempts++;
    if (attempts === 1)
      assert.equal(
        await f.repository.configure(
          { ...f.ctx.policy, revision: 2, reviewerAccountIds: ['another-reviewer'] },
          f.registry,
          1,
          f.registry.revision,
        ),
        'COMMITTED',
      );
    return commit(plan);
  };
  assert.deepEqual(
    await s.mutate(f.record.deviationId, {
      type: 'SUSPEND',
      operationId: id(700),
      reason: 'Synthetic suspension',
    }),
    { ok: false, reasons: ['REVIEWER_REQUIRED'] },
  );
  assert.equal(attempts, 1);
  assert.equal((await f.repository.record(f.record.deviationId))?.revision, 2);
  assert.equal((await f.repository.summary(f.record.deviationId))?.revision, 2);
});

test('MOCKED CES type restrictions: absent approval/predecessor and optional blank label round-trip without top-level null/empty attributes', async () => {
  const f = await backendFixture(),
    s = new Service(f.actor, f.jira, f.repository, f.now);
  const command = { ...f.command, deviationId: id(801), operationId: id(802), revisionLabel: '' };
  const created = await s.create(command);
  assert.ok(created.ok);
  const stored = await f.repository.record(command.deviationId);
  assert.ok(stored);
  assert.equal(stored.approval, null);
  assert.equal(stored.predecessor, null);
  assert.equal(stored.revisionLabel, '');
  const summary = await f.repository.summary(command.deviationId);
  assert.equal(summary?.restorationIssueId, null);
  assert.equal(stored.journal.length, 1);
  assert.equal(stored.allocatedUnits, 0);
});

test('MOCKED SDK: two first-time policy requests race for slot ten without an orphan policy', async () => {
  const f = await backendFixture();
  const s = new Service(
    f.actor,
    { ...f.jira, project: async (projectId) => ({ id: projectId, key: 'SYN' }) },
    f.repository,
    f.now,
  );
  const configure = (projectId: string) =>
    s.configure({ projectId, expectedRevision: null, reviewerAccountIds: ['reviewer'] });
  for (let n = 101; n <= 108; n++) assert.ok((await configure(String(n))).ok);
  assert.equal((await f.repository.registry()).projectPolicyCount, 9);
  const projects = ['109', '110'];
  const results = await Promise.all(projects.map(configure));
  assert.equal(results.filter((r) => r.ok).length, 1);
  assert.deepEqual(
    results.find((r) => !r.ok),
    { ok: false, reasons: ['PROJECT_CAPACITY'] },
  );
  const registry = await f.repository.registry();
  assert.equal(registry.projectPolicyCount, 10);
  for (const project of projects) {
    const policy = await f.repository.policy(project);
    assert.equal(Boolean(policy), registry.projectIds.includes(project));
  }
});
