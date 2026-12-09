import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apply } from '../../src/domain/transitions';
import { allocation, fixture, next, value } from './fixtures';

test('seeded generated sequences agree with independent quantity accounting and replay never adds units', async () => {
  // Reproducible local generator, not live traffic. Oracle uses requested quantities only.
  let seed = 0x10a7c4;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed;
  };
  for (let run = 0; run < 12; run++) {
    const cap = 1 + (random() % 1000),
      f = await fixture(true, { quantityLimit: cap });
    let record = f.record,
      total = 0;
    for (let n = 0; n < 24; n++) {
      const quantity = 1 + (random() % 100),
        c = allocation(5000 + run * 100 + n, quantity);
      const result = await apply(record, c, f.ctx);
      if (quantity <= cap - total) {
        const accepted = value(result);
        assert.ok(accepted.commit);
        total += quantity;
        record = accepted.commit.record;
        assert.equal(record.allocatedUnits, total);
        assert.ok(total <= cap);
        assert.deepEqual(
          value(await apply(record, { ...c, expectedRevision: 0, retryCount: 2 }, f.ctx)).response,
          accepted.response,
        );
      } else {
        assert.deepEqual(result, { ok: false, reasons: ['INSUFFICIENT_ALLOWANCE'] });
      }
      assert.equal(record.allocatedUnits, total);
    }
  }
});
test('exact quantity equality at both supported extremes is accepted once', async () => {
  for (const quantityLimit of [1, 1_000_000]) {
    const f = await fixture(true, { quantityLimit });
    const record = next(await apply(f.record, allocation(9000, quantityLimit), f.ctx));
    assert.equal(record.allocatedUnits, quantityLimit);
    assert.deepEqual(await apply(record, allocation(9001, 1), f.ctx), {
      ok: false,
      reasons: ['INSUFFICIENT_ALLOWANCE'],
    });
  }
});
