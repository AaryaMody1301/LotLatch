import assert from 'node:assert/strict';
import { test } from 'node:test';
import { foundationStatus } from '../../src/backend/foundation';

test('static readiness requires a backend actor and never returns identity or evidence', () => {
  assert.deepEqual(foundationStatus({}, {}), {
    ok: false,
    error: { code: 'PERMISSION_DENIED' },
  });
  assert.deepEqual(foundationStatus({}, { accountId: '   ' }), {
    ok: false,
    error: { code: 'PERMISSION_DENIED' },
  });
  assert.deepEqual(foundationStatus({}, { accountId: 'synthetic-principal' }), {
    ok: true,
    value: { stage: 'FOUNDATION', allocationAvailable: false },
  });
});

test('the runtime contract rejects malformed and authority-bearing browser payloads', () => {
  for (const payload of [null, [], 'status', 1, { actor: 'reviewer' }, { accountId: 'forged' }]) {
    assert.deepEqual(foundationStatus(payload, { accountId: 'synthetic-principal' }), {
      ok: false,
      error: { code: 'INVALID_INPUT' },
    });
  }
});
