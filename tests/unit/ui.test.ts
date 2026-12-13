import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { build } from 'esbuild';
import { createElement } from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { summarize } from '../../src/domain/ledger';
import { apply } from '../../src/domain/transitions';
import { draft, ist, proposal, whole } from '../../src/frontend/model';
import type { Mutation } from '../../src/shared/contracts';
import type { Catalog, Detail, Workspace } from '../../src/shared/workspace';
import { allocation, description, fixture } from '../domain/fixtures';

// Use the installed SDK's actual native component tags, without initializing a host bridge.
// This is a controlled React projection, not a DOM/accessibility or live Jira test.
await mkdir('work', { recursive: true });
await build({
  entryPoints: ['tests/unit/ui-entry.tsx'],
  outfile: 'work/ui-tests.mjs',
  bundle: true,
  platform: 'node',
  format: 'esm',
  banner: {
    js: "import {createRequire} from 'node:module'; const require = createRequire(import.meta.url);",
  },
  external: ['react', 'react/jsx-runtime'],
  alias: {
    '@forge/react': './tests/unit/ui-native.mjs',
    '@forge/bridge': './tests/unit/ui-bridge.ts',
  },
});
const ui: typeof import('./ui-entry') = await import(resolve('work/ui-tests.mjs'));
const all = (r: ReactTestRenderer, type: string) => r.root.findAll((n) => n.type === type);
const text = (r: ReactTestRenderer) => JSON.stringify(r.toJSON());
const button = (r: ReactTestRenderer, name: string) =>
  all(r, 'Button').find((n) => n.props.children === name);
async function detail(): Promise<Detail> {
  const f = await fixture(true);
  assert.equal(f.ctx.source.status, 'READABLE');
  if (f.ctx.source.status !== 'READABLE') throw new Error('fixture');
  return {
    record: f.record,
    parentKey: 'SYN-1',
    source: {
      issue: { id: f.record.sourceIssueId, key: 'SYN-2', projectId: f.record.projectId },
      evidence: f.ctx.source,
      document: description(),
    },
    evaluation: {
      eligible: true,
      reasons: [],
      quantity: { limit: 500, allocated: 0, remaining: 500, requested: 1, shortfall: 0 },
      observedAtUtc: f.ctx.nowUtc,
    },
    observedAtUtc: f.ctx.nowUtc,
    actorAccountId: f.ctx.actorAccountId,
    edit: 'GRANTED',
    reviewer: true,
    reviewedEnvelopeDigest: null,
  };
}

test('UI validation delegates exact lot/envelope rules and rejects ambiguous numbers/timezones', () => {
  for (const v of ['-1', '1.5', 'NaN', '1e3', '1000001', '']) assert.equal(whole(v), undefined);
  assert.equal(whole('1000000'), 1_000_000);
  assert.deepEqual(proposal({ lot: ' lot-a ', quantity: '60', partId: ' part ', siteId: 'site' }), {
    lot: 'LOT-A',
    quantity: 60,
    partId: 'PART',
    siteId: 'SITE',
  });
  assert.equal(proposal({ lot: 'ß', quantity: '60', partId: 'PART', siteId: 'SITE' }), null);
  const fields = {
    partId: 'PART',
    siteId: 'SITE',
    cap: '500',
    start: '2026-12-11T10:00:00+05:30',
    expiry: '2026-12-12T10:00:00+05:30',
    revisionLabel: 'Synthetic',
    predecessorId: '',
    justification: '',
  };
  const d = draft(fields);
  assert.ok(d);
  assert.equal(d.envelope.startsAtUtc, '2026-12-11T04:30:00.000Z');
  assert.equal(draft({ ...fields, start: '2026-12-11T10:00:00' }), null);
  assert.match(ist(d.envelope.startsAtUtc), /10:00.*IST/);
});

test('CONTROLLED native form: keyboard-equivalent submit validates named fields and never calls the bridge for invalid input', async () => {
  let calls = 0;
  ui.setReader(async () => {
    calls++;
    return { ok: false, reasons: ['INVALID_INPUT'] };
  });
  const r = create(
    createElement(ui.AllocationForm, {
      detail: await detail(),
      locked: false,
      mutate: async () => {},
    }),
  );
  await act(async () => {
    all(r, 'Textfield')
      .find((n) => n.props.id === 'lot')
      ?.props.onChange({ target: { value: 'ß' } });
    all(r, 'Textfield')
      .find((n) => n.props.id === 'quantity')
      ?.props.onChange({ target: { value: '1.5' } });
  });
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
  });
  assert.equal(calls, 0);
  assert.match(text(r), /whole number/);
  assert.match(text(r), /Unicode lookalikes/);
  for (const f of all(r, 'Textfield')) {
    const label = all(r, 'Label').find((n) => n.props.labelFor === f.props.id);
    assert.ok(label);
    assert.equal(f.props['aria-labelledby'], label.props.id);
  }
  assert.equal(
    all(r, 'Textfield').find((n) => n.props.id === 'quantity')?.props['aria-invalid'],
    true,
  );
  assert.equal(button(r, 'Record allocation'), undefined);
  r.unmount();
});

test('CONTROLLED native form: previews reserve nothing, changed fields invalidate confirmation and confirmation submits normalized semantics once', async () => {
  let previews = 0,
    writes = 0;
  const d = await detail();
  ui.setReader(async (name, payload) => {
    assert.equal(name, 'deviation.preview');
    assert.ok(payload);
    previews++;
    return {
      ok: true,
      value: {
        ...d.evaluation,
        evaluatedAtUtc: d.observedAtUtc,
        revision: d.record.revision,
        descriptionDigest: d.source.evidence.descriptionDigest,
      },
    };
  });
  const received: unknown[] = [];
  const r = create(
    createElement(ui.AllocationForm, {
      detail: d,
      locked: false,
      mutate: async (c) => {
        writes++;
        received.push(c);
      },
    }),
  );
  async function fill(id: string, value: string) {
    await act(async () => {
      all(r, 'Textfield')
        .find((n) => n.props.id === id)
        ?.props.onChange({ target: { value } });
    });
  }
  await fill('lot', ' lot-a ');
  await fill('quantity', '60');
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
  });
  assert.equal(previews, 1);
  assert.equal(writes, 0);
  assert.ok(button(r, 'Record allocation'));
  await fill('quantity', '61');
  assert.equal(button(r, 'Record allocation'), undefined);
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
    button(r, 'Record allocation')?.props.onClick();
  });
  assert.equal(writes, 0);
  assert.ok(all(r, 'Modal').length);
  await act(async () => {
    await button(r, 'Confirm allocation')?.props.onClick();
  });
  assert.equal(writes, 1);
  assert.match(JSON.stringify(received), /LOT-A/);
  assert.match(JSON.stringify(received), /"quantity":61/);
  assert.equal(all(r, 'Modal').length, 0);
  r.unmount();
});

test('CONTROLLED native form: distinct rate-limit errors remove favorable preview and carry retry guidance', async () => {
  ui.setReader(async () => ({ ok: false, reasons: ['RATE_LIMITED'], retryAfterMs: 3500 }));
  const r = create(
    createElement(ui.AllocationForm, {
      detail: await detail(),
      locked: false,
      mutate: async () => {},
    }),
  );
  await act(async () => {
    for (const [id, value] of [
      ['lot', 'LOT-X'],
      ['quantity', '10'],
    ])
      all(r, 'Textfield')
        .find((n) => n.props.id === id)
        ?.props.onChange({ target: { value } });
  });
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
  });
  assert.match(text(r), /RATE_LIMITED/);
  assert.match(text(r), /at least /);
  assert.equal(button(r, 'Record allocation'), undefined);
  r.unmount();
});

test('CONTROLLED submission: double submits share one flight; post-commit acknowledgement loss retries the exact frozen request and original receipt', async () => {
  const f = await fixture(true),
    command = allocation(71, 60, 'LOT-71');
  const accepted = await apply(f.record, command, f.ctx);
  assert.ok(accepted.ok);
  const receipt: Mutation = {
    disposition: 'REPLAY',
    receipt: accepted.value.response,
    currentEligibility: null,
  };
  let calls = 0;
  const requests: unknown[] = [];
  let release: (() => void) | undefined;
  const gate = new Promise<void>((resolveGate) => {
    release = resolveGate;
  });
  const session = new ui.Submission(async (call) => {
    requests.push(structuredClone(call));
    calls++;
    if (calls === 1) {
      await gate;
      throw new Error('CONTROLLED acknowledgement lost after accepted fixture');
    }
    if (calls === 2) return { ok: false, reasons: ['SOURCE_UNAVAILABLE'] };
    return { ok: true, value: receipt };
  });
  const request = {
    method: 'deviation.allocate' as const,
    payload: { deviationId: f.record.deviationId, command },
  };
  const a = session.run(request),
    b = session.run(request);
  assert.equal(a, b);
  await Promise.resolve();
  assert.equal(calls, 1);
  release?.();
  assert.deepEqual(await a, { ok: false, reasons: ['OUTCOME_UNKNOWN'] });
  assert.ok(session.pending);
  assert.throws(() => session.run(request), /pending/);
  const inaccessible = await session.run();
  assert.deepEqual(inaccessible, { ok: false, reasons: ['SOURCE_UNAVAILABLE'] });
  assert.ok(session.pending, 'Loss of source access cannot resolve an earlier uncertain commit');
  const retry = await session.run();
  assert.ok(retry.ok);
  assert.deepEqual(requests[0], requests[1]);
  assert.deepEqual(requests[0], requests[2]);
  assert.deepEqual(retry.value.receipt, accepted.value.response);
  assert.equal(session.pending, null);
  assert.equal(calls, 3);
});

test('CONTROLLED receipt/state: a historical allocation receipt is distinct from present drift refusal; UNKNOWN detail has only terminal actions', async () => {
  const f = await fixture(true),
    accepted = await apply(f.record, allocation(72, 60), f.ctx);
  assert.ok(accepted.ok);
  const receipt = create(
    createElement(ui.ReceiptView, { receipt: accepted.value.response, mode: 'REPLAY' }),
  );
  assert.match(text(receipt), /no new allocation/);
  assert.match(text(receipt), /historical/);
  receipt.unmount();
  const d = await detail();
  const current = create(
    createElement(ui.DeviationDetail, {
      detail: {
        ...d,
        evaluation: { ...d.evaluation, eligible: false, reasons: ['SOURCE_CHANGED'] },
      },
      projectId: d.record.projectId,
      locked: false,
      mutate: async () => {},
      successor: () => {},
      openReceipt: () => {},
      unavailable: () => {},
    }),
  );
  assert.match(text(current), /SOURCE_CHANGED/);
  assert.match(text(current), /Review required/);
  current.unmount();
  const unknown = create(
    createElement(ui.DeviationDetail, {
      detail: {
        deviationId: d.record.deviationId,
        parentIssueId: d.record.parentIssueId,
        parentKey: 'SYN-1',
        sourceStatus: 'UNKNOWN',
        observedAtUtc: d.observedAtUtc,
      },
      projectId: d.record.projectId,
      locked: false,
      mutate: async () => {},
      successor: () => {},
      openReceipt: () => {},
      unavailable: () => {},
    }),
  );
  assert.equal(all(unknown, 'AdfRenderer').length, 0);
  assert.equal(button(unknown, 'Preview lot'), undefined);
  assert.equal(button(unknown, 'Record reviewed allowance'), undefined);
  assert.ok(button(unknown, 'Suspend allowance'));
  assert.equal(button(unknown, 'Record restoration and close')?.props.isDisabled, true);
  unknown.unmount();
});

test('CONTROLLED submission: real timeout and synchronous transport failure retain the original request for retry', async () => {
  const f = await fixture(true);
  const call = {
    method: 'deviation.allocate' as const,
    payload: { deviationId: f.record.deviationId, command: allocation(81, 10) },
  };
  let calls = 0;
  const session = new ui.Submission(() => {
    calls++;
    if (calls === 1) return new Promise(() => {});
    throw new Error('Synchronous transport failure');
  }, 5);
  assert.deepEqual(await session.run(call), { ok: false, reasons: ['OUTCOME_UNKNOWN'] });
  assert.ok(session.pending);
  assert.deepEqual(await session.run(), { ok: false, reasons: ['OUTCOME_UNKNOWN'] });
  assert.deepEqual(await session.run(), { ok: false, reasons: ['OUTCOME_UNKNOWN'] });
  assert.equal(calls, 3);
  assert.deepEqual(session.pending, call);
});

test('CONTROLLED submission: Retry-After prevents early sends without polling or changing the operation', async () => {
  const f = await fixture(true);
  let now = 0,
    calls = 0;
  const session = new ui.Submission(
    async () => {
      calls++;
      return { ok: false, reasons: ['RATE_LIMITED'], retryAfterMs: 10_000 };
    },
    100,
    () => now,
  );
  const request = {
    method: 'deviation.allocate' as const,
    payload: { deviationId: f.record.deviationId, command: allocation(82, 10) },
  };
  await session.run(request);
  now = 5000;
  const early = await session.run();
  assert.deepEqual(early, { ok: false, reasons: ['RATE_LIMITED'], retryAfterMs: 5000 });
  assert.equal(calls, 1);
  now = 10000;
  await session.run();
  assert.equal(calls, 2);
  assert.deepEqual(session.pending, request);
});

test('CONTROLLED product: a denied detail clears earlier rows; returning to the list reauthorizes instead of redisplaying stored scope', async () => {
  const d = await detail();
  const workspace: Workspace = {
    project: { id: d.record.projectId, key: 'SYN' },
    actorAccountId: d.actorAccountId,
    administrator: 'DENIED',
    reviewer: true,
    configured: true,
    settings: null,
  };
  const projection = summarize(d.record);
  assert.ok(projection.ok);
  const catalog: Catalog = {
    observedAtUtc: d.observedAtUtc,
    entries: [
      {
        kind: 'VISIBLE',
        summary: projection.value,
        parentKey: 'SYN-1',
        partId: 'PREVIOUSLY-READ-SCOPE',
        siteId: 'SITE',
      },
    ],
  };
  let reads = 0;
  ui.setReader(async (name) => {
    if (name === 'workspace.open') return { ok: true, value: workspace };
    if (name === 'workspace.catalog') {
      reads++;
      return {
        ok: true,
        value: reads === 1 ? catalog : { entries: [], observedAtUtc: d.observedAtUtc },
      };
    }
    if (name === 'workspace.detail') return { ok: false, reasons: ['SOURCE_UNAVAILABLE'] };
    throw new Error('Unexpected test call');
  });
  const mounted: { root?: ReactTestRenderer } = {};
  await act(async () => {
    mounted.root = create(createElement(ui.Product, { initialProject: d.record.projectId }));
  });
  const r = mounted.root;
  assert.ok(r);
  assert.match(text(r), /PREVIOUSLY-READ-SCOPE/);
  const open = all(r, 'Button').find((n) =>
    JSON.stringify(n.props.children).includes('Open allowance'),
  );
  assert.ok(open);
  await act(async () => {
    await open.props.onClick();
  });
  assert.doesNotMatch(text(r), /PREVIOUSLY-READ-SCOPE/);
  assert.match(text(r), /source/i);
  await act(async () => {
    button(r, 'Allowances')?.props.onClick();
  });
  assert.equal(reads, 2);
  assert.doesNotMatch(text(r), /PREVIOUSLY-READ-SCOPE/);
  assert.match(text(r), /No currently readable allowances/);
  r.unmount();
  // A denied auto-selection on a multi-record issue must also discard earlier scope buttons.
  const entry = catalog.entries[0];
  assert.ok(entry?.kind === 'VISIBLE');
  ui.setReader(async (name) => {
    if (name === 'workspace.open') return { ok: true, value: workspace };
    if (name === 'workspace.catalog')
      return {
        ok: true,
        value: {
          ...catalog,
          entries: [
            entry,
            {
              ...entry,
              summary: { ...entry.summary, deviationId: '00000000-0000-4000-8000-000000000098' },
            },
          ],
        },
      };
    if (name === 'workspace.detail') return { ok: false, reasons: ['SOURCE_UNAVAILABLE'] };
    throw new Error('Unexpected test call');
  });
  await act(async () => {
    mounted.root = create(
      createElement(ui.Product, {
        initialProject: d.record.projectId,
        parent: d.record.parentIssueId,
      }),
    );
  });
  assert.ok(mounted.root);
  assert.doesNotMatch(text(mounted.root), /PREVIOUSLY-READ-SCOPE/);
  assert.match(text(mounted.root), /source/i);
  mounted.root.unmount();
});

test('CONTROLLED native preview explains evidence drift even with enough units, and removes an old confirmation after a changed revision', async () => {
  const d = await detail();
  let drift = true;
  ui.setReader(async () => ({
    ok: true,
    value: {
      ...d.evaluation,
      eligible: !drift,
      reasons: drift ? ['SOURCE_CHANGED'] : [],
      descriptionDigest: drift ? 'e'.repeat(64) : d.source.evidence.descriptionDigest,
      evaluatedAtUtc: '2026-12-09T06:00:03.000Z',
      revision: drift ? d.record.revision : d.record.revision + 1,
      quantity: { limit: 500, allocated: 480, remaining: 20, requested: 10, shortfall: 0 },
    },
  }));
  const r = create(
    createElement(ui.AllocationForm, {
      detail: d,
      locked: false,
      mutate: async () => {
        throw new Error('invalid confirmation');
      },
    }),
  );
  await act(async () => {
    for (const [id, value] of [
      ['lot', 'trial-4'],
      ['quantity', '10'],
    ])
      all(r, 'Textfield')
        .find((n) => n.props.id === id)
        ?.props.onChange({ target: { value } });
  });
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
  });
  const view = text(r);
  assert.match(view, /TRIAL-4/);
  assert.match(view, /within the quantity limit/);
  assert.match(view, /Review required before allocation/);
  assert.match(view, /eeeeeeee eeeeeeee/);
  assert.ok(view.includes(d.source.evidence.descriptionDigest.slice(0, 8)));
  assert.match(view, /2026-12-09T06:00:03.000Z/);
  assert.equal(button(r, 'Record allocation'), undefined);
  drift = false;
  await act(async () => {
    await all(r, 'Form')[0]?.props.onSubmit();
  });
  assert.match(text(r), /newer than the open detail/);
  assert.equal(button(r, 'Record allocation'), undefined);
  r.unmount();
});
