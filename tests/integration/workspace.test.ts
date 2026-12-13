import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Jira } from '../../src/backend/jira';
import { ENTITIES, recordKey } from '../../src/backend/repository';
import { Service, safe } from '../../src/backend/service';
import { Workbench } from '../../src/backend/workspace';
import { description, fixture, id } from '../domain/fixtures';
import { backendFixture } from './backend-fixture';

function workbench(f: Awaited<ReturnType<typeof backendFixture>>) {
  const jira = { ...f.jira, resolveProject: f.jira.project.bind(f.jira) } as unknown as Jira;
  return new Workbench(new Service(f.actor, jira, f.repository, f.now), jira);
}
test('CONTROLLED workbench: selected project administration is verified; nonadmins never receive settings or capacity/identity lists', async () => {
  const f = await backendFixture(),
    w = workbench(f);
  const admin = await w.open('100');
  assert.ok(admin.ok);
  assert.equal(admin.value.administrator, 'GRANTED');
  assert.ok(admin.value.settings?.policy);
  f.permissions.ADMINISTER_PROJECTS = 'DENIED';
  const reader = await w.open('100');
  assert.ok(reader.ok);
  assert.equal(reader.value.settings, null);
  assert.equal(reader.value.configured, true);
  await assert.rejects(w.open('999'), /not actual project/);
});
test('CONTROLLED workbench: current source loss gives exact minimal protective discovery only to parent-readable reviewer/editors; no cross-request cache', async () => {
  const f = await backendFixture(),
    w = workbench(f);
  const before = await w.detail(f.record.deviationId);
  assert.ok(before.ok && 'record' in before.value);
  f.denySource();
  const protective = await w.detail(f.record.deviationId);
  assert.ok(protective.ok);
  assert.deepEqual(
    Object.keys(protective.value).sort(),
    ['deviationId', 'parentIssueId', 'parentKey', 'sourceStatus', 'observedAtUtc'].sort(),
  );
  const list = await w.catalog('100');
  assert.ok(list.ok);
  assert.equal(list.value.entries.length, 1);
  assert.deepEqual(
    Object.keys(list.value.entries[0] ?? {}).sort(),
    ['kind', 'deviationId', 'parentIssueId', 'parentKey', 'sourceStatus'].sort(),
  );
  const encoded = JSON.stringify({ protective, list });
  for (const forbidden of [
    'descriptionDigest',
    'allocatedUnits',
    'quantityLimit',
    'sourceIssueId',
    'journal',
    'revisionLabel',
    'lifecycle',
  ])
    assert.ok(!encoded.includes(forbidden));
  f.permissions.EDIT_ISSUES = 'DENIED';
  assert.deepEqual(await safe(() => w.detail(f.record.deviationId)), {
    ok: false,
    reasons: ['SOURCE_UNAVAILABLE'],
  });
  const hidden = await w.catalog('100');
  assert.ok(hidden.ok);
  assert.deepEqual(hidden.value.entries, []);
  f.permissions.EDIT_ISSUES = 'GRANTED';
  f.actor.accountId = 'not-reviewer';
  const nonreviewer = await w.catalog('100');
  assert.ok(nonreviewer.ok);
  assert.deepEqual(nonreviewer.value.entries, []);
  f.actor.accountId = 'reviewer';
  f.hideParent();
  assert.deepEqual(await safe(() => w.detail(f.record.deviationId)), {
    ok: false,
    reasons: ['PARENT_UNAVAILABLE'],
  });
  const noParent = await w.catalog('100');
  assert.ok(noParent.ok);
  assert.deepEqual(noParent.value.entries, []);
});
test('CONTROLLED review UI contract: displayed current description and approval token share one observation; intervening source edits refuse approval', async () => {
  const f = await backendFixture(),
    draft = await fixture(false);
  f.state.set(`${ENTITIES.record}/${recordKey(draft.record.deviationId)}`, draft.record);
  const w = workbench(f),
    observed = await w.detail(draft.record.deviationId);
  assert.ok(observed.ok && 'record' in observed.value);
  assert.equal(observed.value.record.lifecycle, 'DRAFT');
  assert.ok(observed.value.reviewedEnvelopeDigest);
  assert.deepEqual(observed.value.source.document, description());
  f.driftSource();
  const result = await w.service.mutate(draft.record.deviationId, {
    type: 'APPROVE',
    operationId: id(80),
    expectedRevision: draft.record.revision,
    reviewedEnvelopeDigest: observed.value.reviewedEnvelopeDigest,
  });
  assert.ok(!result.ok && result.reasons.includes('REVIEW_REQUIRED'));
  assert.equal((await f.repository.record(draft.record.deviationId))?.lifecycle, 'DRAFT');
});

test('CONTROLLED preview ties the current digest and arithmetic to one authorized observation, with a separate decision instant', async () => {
  const f = await backendFixture();
  const later = new Date(Date.parse(f.ctx.nowUtc) + 5000);
  const s = new Service(f.actor, f.jira, f.repository, () => later);
  const proposal = {
    lot: 'pilot-1',
    partId: f.record.envelope.partId,
    siteId: f.record.envelope.siteId,
    quantity: 10,
  };
  f.driftSource();
  const r = await s.preview(f.record.deviationId, proposal);
  assert.equal(r.value.eligible, false);
  assert.deepEqual(r.value.reasons, ['SOURCE_CHANGED']);
  assert.equal(r.value.descriptionDigest, 'f'.repeat(64));
  assert.equal(r.value.observedAtUtc, f.ctx.nowUtc);
  assert.equal(r.value.evaluatedAtUtc, later.toISOString());
  assert.equal(r.value.quantity?.shortfall, 0);
  assert.equal(r.value.revision, f.record.revision);
  assert.equal(f.reads(), 2);
  f.denySource();
  assert.deepEqual(await safe(() => s.preview(f.record.deviationId, proposal)), {
    ok: false,
    reasons: ['SOURCE_UNAVAILABLE'],
  });
  assert.deepEqual(await f.repository.record(f.record.deviationId), f.record);
});

test('Scoped observations: a moved source cannot authorize reads or writes and a moved restoration cannot close', async () => {
  const f = await backendFixture(),
    key = f.record.deviationId;
  const read = f.jira.readIssue.bind(f.jira);
  f.jira.readIssue = async (id) => {
    const result = await read(id);
    return id === '20000' && result.status === 'READABLE'
      ? { ...result, projectId: '200' }
      : result;
  };
  // Use the same gateway for the workbench and service.
  const s = new Service(f.actor, f.jira, f.repository, f.now);
  const original = await safe(() => s.view(key));
  assert.deepEqual(original, { ok: false, reasons: ['SOURCE_UNAVAILABLE'] });
  const list = await s.list('100');
  assert.ok(list.ok && list.value.visible.length === 0);
  const current = await workbench(f).detail(key);
  assert.ok(current.ok && 'sourceStatus' in current.value && !('record' in current.value));
  assert.deepEqual(
    await s.mutate(key, {
      operationId: id(820),
      type: 'ALLOCATE',
      partId: 'PART-1',
      siteId: 'PLANT-1',
      quantity: 1,
      lot: 'SYN',
    }),
    { ok: false, reasons: ['SOURCE_UNAVAILABLE'] },
  );
  assert.deepEqual(
    await s.mutate(key, {
      operationId: id(821),
      type: 'CLOSE',
      assertion: 'Test',
      restorationIssueId: '20000',
      reviewedRestorationDigest: 'a'.repeat(64),
    }),
    { ok: false, reasons: ['RESTORATION_UNAVAILABLE'] },
  );
  assert.equal(f.requests.length, 0);
});

test('Catalog refuses to combine a stale summary with a later record or a different evidence identity', async () => {
  const f = await backendFixture(),
    w = workbench(f);
  const first = await f.repository.summary(f.record.deviationId);
  assert.ok(first);
  f.repository.summary = async () => ({ ...first, revision: first.revision - 1 });
  assert.deepEqual(await safe(() => w.catalog('100')), {
    ok: false,
    reasons: ['VERSION_CONFLICT'],
  });
  f.repository.summary = async () => ({ ...first, sourceIssueId: '777' });
  assert.deepEqual(await safe(() => w.catalog('100')), { ok: false, reasons: ['INVALID_RECORD'] });
});
