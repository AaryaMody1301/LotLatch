// Validate an explicitly selected saved capture; never report a fresh live run.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const path = process.argv[2];
assert.ok(path, 'Supply the sanitized live capture path. No suite was skipped.');
const raw = await readFile(path, 'utf8');
assert.ok(Buffer.byteLength(raw) <= 65536, 'Capture is bounded');
const evidence = JSON.parse(raw);
assert.equal(evidence.appId, '400d2e6b-d33d-46a2-8864-6c7850abfd2a');
assert.equal(evidence.environment, 'development');
assert.equal(evidence.site, 'aaryamody0113.atlassian.net');
const c = evidence.captured;
for (const name of [
  'seed',
  'shortfall',
  'race',
  'ackDrop',
  'persistedBeforeRetry',
  'retry',
  'replay',
  'drift',
  'predicates',
  'terminal',
  'recordCapacity',
  'policyCapacity',
  'negative',
]) {
  assert.ok(c[name], `Missing actual capture ${name}`);
  assert.equal(c[name].status, name === 'ackDrop' ? 'FAILED_OR_UNCERTAIN' : 'OBSERVED', name);
}
assert.equal(c.seed.result.consistency.allocated, 420);
assert.equal(c.seed.result.consistency.summaryMatches, true);
assert.equal(c.shortfall.result.preview.quantity.shortfall, 40);
assert.equal(c.shortfall.result.preview.quantity.remaining, 80);
assert.ok(c.shortfall.result.denied.reasons.includes('INSUFFICIENT_ALLOWANCE'));
assert.equal(c.race.result.results.filter((r) => r.ok).length, 1);
assert.equal(c.race.result.persisted.allocated, 60);
assert.equal(c.race.result.persisted.summaryMatches, true);
assert.ok(c.ackDrop.message.includes('OUTCOME_UNKNOWN'));
assert.equal(c.persistedBeforeRetry.result.value.allocated, 480);
assert.equal(c.retry.result.disposition, 'REPLAY');
assert.equal(c.retry.result.receipt.allocatedAfter, 480);
assert.equal(c.replay.result.persistedAfter.allocated, 480);
assert.equal(c.replay.result.persistedAfter.summaryMatches, true);
assert.deepEqual(c.retry.result.receipt, c.replay.result.result.receipt);
assert.deepEqual(c.replay.result.persistedBefore, c.replay.result.persistedAfter);
assert.ok(c.replay.result.duplicate.reasons.includes('ALREADY_ALLOCATED'));
assert.ok(c.replay.result.conflict.reasons.includes('IDEMPOTENCY_CONFLICT'));
assert.ok(c.drift.result.result.reasons.includes('SOURCE_CHANGED'));
for (const r of Object.values(c.predicates.result)) {
  assert.equal(r.result, 'CONFLICT');
  assert.equal(r.unchanged, true);
}
assert.ok(c.terminal.result.hidden.reasons.includes('SOURCE_UNAVAILABLE'));
assert.ok(c.terminal.result.replayDenied.reasons.includes('SOURCE_UNAVAILABLE'));
for (const name of ['suspended', 'closed', 'replayed']) {
  const receipt = c.terminal.result[name].receipt;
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
  assert.equal(receipt.sourceStatus, 'UNKNOWN');
}
assert.equal(c.terminal.result.slot.retained, true);
assert.equal(c.recordCapacity.result.fillAccepted, 6);
assert.equal(c.recordCapacity.result.results.filter((r) => r.ok).length, 1);
assert.ok(
  c.recordCapacity.result.results.some((r) => !r.ok && r.reasons.includes('DEVIATION_CAPACITY')),
);
assert.equal(c.recordCapacity.result.duplicate.disposition, 'REPLAY');
assert.equal(c.policyCapacity.result.persisted.configured, 10);
assert.equal(
  c.policyCapacity.result.persisted.evidenceLevel,
  'LIVE_CES_SYNTHETIC_PROJECT_OBSERVATIONS',
);
assert.equal(
  c.policyCapacity.result.results.filter((r) => r.ok && r.value.result === 'ACCEPTED').length,
  1,
);
assert.equal(
  c.policyCapacity.result.results.filter((r) => r.ok && r.value.result === 'PROJECT_CAPACITY')
    .length,
  1,
);
assert.equal(c.negative.result.value.httpStatus, 404);
console.log(
  JSON.stringify({
    status: 'SAVED_CAPTURE_CHECKED',
    freshLiveRun: false,
    testedImplementation: evidence.testedImplementation,
  }),
);
