import assert from 'node:assert/strict';
import { test } from 'node:test';
import type {
  Authorization,
  ProofRecord,
  ProofStore,
  ProofSummary,
} from '../../proof/phase00/src/contract';
import {
  ProofService,
  parseRequest,
  semanticDigest,
  summaryOf,
} from '../../proof/phase00/src/service';

// This is an in-memory CAS MODEL. It does not test or emulate Forge's implementation.
class ModelStore implements ProofStore {
  state: ProofRecord | undefined;
  summary: ProofSummary | undefined;
  reads = 0;
  writes = 0;
  loseNextAcknowledgement = false;
  afterCommit: (() => void) | undefined;
  private barrier: { remaining: number; wait: Promise<void>; release: () => void } | undefined;
  holdNextReads(count: number) {
    let release = () => {};
    const wait = new Promise<void>((resolve) => {
      release = resolve;
    });
    this.barrier = { remaining: count, wait, release };
  }
  async readState() {
    this.reads++;
    const value = structuredClone(this.state);
    const barrier = this.barrier;
    if (barrier) {
      if (--barrier.remaining === 0) {
        this.barrier = undefined;
        barrier.release();
      }
      await barrier.wait;
    }
    return value;
  }
  async readSummary() {
    return structuredClone(this.summary);
  }
  async commit(expected: number | undefined, state: ProofRecord) {
    if (this.state?.revision !== expected || (expected === undefined && this.summary))
      throw new Error('MODEL_CONFLICT');
    this.state = structuredClone(state);
    this.summary = summaryOf(state);
    this.writes++;
    this.afterCommit?.();
    if (this.loseNextAcknowledgement) {
      this.loseNextAcknowledgement = false;
      throw new Error('MODEL_LOST_ACK');
    }
  }
}

const auth: Authorization = {
  actorAccountId: 'synthetic-operator',
  parentIssueId: '10001',
  sourceIssueId: '10002',
  sourceObservedAtUtc: '2026-12-03T08:00:00.000Z',
};
const first = { operationId: '0d37578b-3257-477b-b710-b7046cfb304a', lot: 'RACE-A', quantity: 60 };
const second = { operationId: 'e88f0bd1-6949-4639-8843-568965bdf739', lot: 'RACE-B', quantity: 60 };
const third = 'd3f64b97-b9f0-4422-bfa3-f3ab899dd9dc';
const setup = () => {
  const store = new ModelStore();
  const service = new ProofService(
    store,
    async () => auth,
    () => '2026-12-03T08:01:00.000Z',
  );
  return { store, service };
};

test('MOCKED: concurrent creation cannot replace the existing fixture', async () => {
  const { store, service } = setup();
  store.holdNextReads(2);
  const results = await Promise.all([service.initialize(), service.initialize()]);
  assert.deepEqual(results.map((r) => r.code).sort(), ['CREATED', 'EXISTS']);
  assert.equal(store.writes, 1);
  assert.equal((await service.snapshot()).state.allocatedUnits, 0);
});

test('MOCKED: two proposals read revision zero; exactly one 60 fits the 100 cap', async () => {
  const { store, service } = setup();
  await service.initialize();
  store.holdNextReads(2);
  const results = await Promise.all([service.allocate(first), service.allocate(second)]);
  assert.deepEqual(results.map((r) => r.code).sort(), ['ACCEPTED', 'CAPACITY_EXCEEDED']);
  const snapshot = await service.snapshot();
  assert.equal(snapshot.state.allocatedUnits, 60);
  assert.equal(snapshot.state.journal.length, 1);
  assert.equal(snapshot.state.revision, 1);
  assert.deepEqual(snapshot.summary, summaryOf(snapshot.state));
  assert.equal(store.writes, 2); // initialization + one allocation
});

test('MOCKED: replay, conflicting UUID and a duplicate lot never add quantity', async () => {
  const { service } = setup();
  await service.initialize();
  const accepted = await service.allocate(first);
  const before = await service.snapshot();
  const replay = await service.allocate({ ...first, lot: ' race-a ', expectedRevision: 1 });
  assert.equal(replay.code, 'REPLAY');
  if ('receipt' in accepted && 'receipt' in replay)
    assert.deepEqual(replay.receipt, accepted.receipt);
  assert.equal((await service.allocate({ ...first, quantity: 61 })).code, 'IDEMPOTENCY_CONFLICT');
  assert.equal(
    (await service.allocate({ ...first, operationId: third })).code,
    'ALREADY_ALLOCATED',
  );
  assert.deepEqual(await service.snapshot(), before);
});

test('MOCKED: committed write followed by lost acknowledgement returns historical receipt once', async () => {
  const { store, service } = setup();
  await service.initialize();
  store.loseNextAcknowledgement = true;
  const result = await service.allocate(first);
  assert.equal(result.code, 'REPLAY');
  assert.equal(store.state?.allocatedUnits, 60);
  assert.equal(store.state?.journal.length, 1);
  assert.equal(store.writes, 2);
});

test('MOCKED: a revoked source prevents historical receipt return before any storage read', async () => {
  const { store, service } = setup();
  await service.initialize();
  await service.allocate(first);
  const reads = store.reads;
  const denied = new ProofService(store, async () => {
    throw new Error('JIRA_SOURCE_UNAVAILABLE');
  });
  await assert.rejects(denied.allocate(first), /JIRA_SOURCE_UNAVAILABLE/);
  await assert.rejects(denied.snapshot(), /JIRA_SOURCE_UNAVAILABLE/);
  assert.equal(store.reads, reads);
  assert.equal(store.state?.allocatedUnits, 60);
});

test('MOCKED: permission loss during an uncertain commit does not disclose its receipt', async () => {
  const { store } = setup();
  let allowed = true;
  const service = new ProofService(store, async () => {
    if (!allowed) throw new Error('JIRA_SOURCE_UNAVAILABLE');
    return auth;
  });
  await service.initialize();
  store.afterCommit = () => {
    allowed = false;
  };
  store.loseNextAcknowledgement = true;
  await assert.rejects(service.allocate(first), /JIRA_SOURCE_UNAVAILABLE/);
  assert.equal(store.state?.allocatedUnits, 60);
  assert.equal(store.state?.journal.length, 1);
});

test('MOCKED: storage failure without a proven commit stays unavailable', async () => {
  const { store, service } = setup();
  await service.initialize();
  store.commit = async () => {
    throw new Error('MODEL_NETWORK_FAILURE');
  };
  await assert.rejects(service.allocate(first), /STORAGE_UNAVAILABLE/);
  assert.equal(store.state?.allocatedUnits, 0);
});

test('MOCKED: target rebinding and corrupt totals are rejected', async () => {
  const { store, service } = setup();
  await service.initialize();
  const rebound = new ProofService(store, async () => ({ ...auth, sourceIssueId: '99999' }));
  await assert.rejects(rebound.snapshot(), /PROOF_TARGET_MISMATCH/);
  assert.ok(store.state);
  store.state.allocatedUnits = 1;
  await assert.rejects(service.allocate(first), /CORRUPT_PROOF_STATE/);
});

test('validation: Unicode case folding, fractional units and forged actor data are rejected', () => {
  for (const lot of ['ß', 'ＲACE-A', 'A/B', '-A', 'A'.repeat(41)])
    assert.throws(() => parseRequest({ ...first, lot }));
  for (const quantity of [0, -1, 1.5, NaN, Infinity, 1_000_001])
    assert.throws(() => parseRequest({ ...first, quantity }));
  assert.throws(() => parseRequest({ ...first, actorAccountId: 'administrator' }));
  assert.equal(
    semanticDigest(parseRequest({ ...first, expectedRevision: 0 })),
    semanticDigest(parseRequest({ ...first, expectedRevision: 1 })),
  );
});
