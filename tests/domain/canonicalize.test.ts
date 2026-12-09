import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { canonicalJson, fingerprintDescription } from '../../src/domain/canonicalize';
import { normalizeLot, utc } from '../../src/domain/validation';
import { description, value } from './fixtures';

test('description v1 digest matches independently specified canonical JSON and SHA-256', async () => {
  const doc = description('A');
  const expected =
    '{"content":[{"content":[{"text":"A","type":"text"}],"type":"paragraph"}],"type":"doc","version":1}';
  assert.equal(value(canonicalJson(doc)), expected);
  assert.equal(
    value(await fingerprintDescription(doc)).digest,
    createHash('sha256').update(`lotlatch.description.v1\n${expected}`).digest('hex'),
  );
  const reordered = {
    content: [{ content: [{ text: 'A', type: 'text' }], type: 'paragraph' }],
    type: 'doc',
    version: 1,
  };
  assert.deepEqual(await fingerprintDescription(doc), await fingerprintDescription(reordered));
});
test('text, marks, attributes and array ordering are preserved; issue metadata is not selected', async () => {
  const doc = {
    version: 1,
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'A',
            marks: [
              { type: 'strong' },
              { type: 'link', attrs: { href: 'https://example.invalid/a', title: 'A' } },
            ],
          },
          { type: 'text', text: 'B' },
        ],
      },
    ],
  };
  const base = value(await fingerprintDescription(doc)).digest;
  const edit = structuredClone(doc);
  edit.content.reverse();
  edit.content[0]?.content.reverse();
  assert.notEqual(value(await fingerprintDescription(edit)).digest, base);
  const changedMark = structuredClone(doc);
  changedMark.content[0]?.content[0]?.marks?.reverse();
  assert.notEqual(value(await fingerprintDescription(changedMark)).digest, base);
  const changedText = description(' A ');
  assert.notEqual(
    value(await fingerprintDescription(changedText)).digest,
    value(await fingerprintDescription(description('A'))).digest,
  );
  const issue = { summary: 'A', description: doc, comments: [] };
  const other = { ...issue, summary: 'B', status: 'Done', comments: ['unrelated'] };
  assert.deepEqual(
    await fingerprintDescription(issue.description),
    await fingerprintDescription(other.description),
  );
  assert.equal((await fingerprintDescription(issue)).ok, false);
});
test('malformed, empty, unsupported and pathological ADF is explicit unavailable evidence', async () => {
  const inputs: unknown[] = [
    null,
    {},
    description(' '),
    { ...description(), version: 2 },
    { ...description(), content: [] },
    { ...description(), content: [{ type: 'mention', attrs: { id: 'synthetic' } }] },
    { ...description(), content: [{ type: 'constructor', content: [] }] },
    {
      ...description(),
      content: [
        { type: 'heading', attrs: { level: 'one' }, content: [{ type: 'text', text: 'A' }] },
      ],
    },
    {
      ...description(),
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'A', marks: [{ type: 'invented' }] }],
        },
      ],
    },
    { ...description(), content: [{ type: 'text', text: 'bare root text' }] },
    { ...description(), extra: 'unknown document field' },
    description('x'.repeat(65_537)),
  ];
  const cyclic: Record<string, unknown> = {};
  cyclic.self = cyclic;
  inputs.push(cyclic);
  for (const doc of inputs)
    assert.deepEqual(await fingerprintDescription(doc), {
      ok: false,
      reasons: ['SOURCE_UNAVAILABLE'],
    });
  const sparse = [1, 2, 3];
  Reflect.deleteProperty(sparse, '1');
  for (const v of [NaN, Infinity, undefined, 1n, () => 1, new Date(0), sparse])
    assert.equal(canonicalJson(v).ok, false);
  let invoked = false;
  const array: unknown[] = [];
  Object.defineProperty(array, '0', {
    get() {
      invoked = true;
      return 1;
    },
    enumerable: true,
  });
  assert.equal(canonicalJson(array).ok, false);
  assert.equal(invoked, false);
  const object = {};
  Object.defineProperty(object, 'text', {
    get() {
      invoked = true;
      return 'x';
    },
    enumerable: true,
  });
  assert.equal(canonicalJson(object).ok, false);
  assert.equal(invoked, false);
  let deep: unknown = 'leaf';
  for (let i = 0; i < 40; i++) deep = { child: deep };
  assert.equal(canonicalJson(deep).ok, false);
});
test('lot normalization has exact ASCII, case and length boundaries', () => {
  assert.equal(value(normalizeLot(' lot-17 ')), 'LOT-17');
  assert.equal(value(normalizeLot('A')), 'A');
  assert.equal(value(normalizeLot('A'.repeat(40))), 'A'.repeat(40));
  for (const lot of [
    '',
    '   ',
    '.A',
    '-A',
    'A B',
    'A/'.repeat(2),
    'A'.repeat(41),
    'ß',
    'ＬＯＴ',
    'LОT',
    'A\u0000',
  ])
    assert.equal(normalizeLot(lot).ok, false, lot);
  assert.equal(utc('2026-12-09T05:30:00+05:30'), '2026-12-09T00:00:00.000Z');
  assert.equal(utc('2026-12-09T00:00:00-00:00'), undefined);
});

test('supported rich attributes are preserved while invalid or unknown attributes remain uncertain', async () => {
  const paragraph = {
    type: 'paragraph',
    content: [
      {
        type: 'text',
        text: 'Synthetic limit',
        marks: [{ type: 'textColor', attrs: { color: '#123456' } }],
      },
    ],
  };
  const cell = {
    type: 'tableCell',
    attrs: { colspan: 1, rowspan: 1, colwidth: [100] },
    content: [paragraph],
  };
  const row = { type: 'tableRow', content: [cell] };
  const rich = {
    type: 'doc',
    version: 1,
    content: [
      { type: 'table', attrs: { layout: 'default', localId: 'synthetic-table' }, content: [row] },
    ],
  };
  const first = value(await fingerprintDescription(rich));
  const edited = structuredClone(rich);
  const table = edited.content[0];
  assert.ok(table);
  table.attrs.layout = 'wide';
  assert.notEqual(value(await fingerprintDescription(edited)).digest, first.digest);
  const invalidNode = {
    type: 'doc',
    version: 1,
    content: [
      { type: 'paragraph', attrs: { unrecognized: true }, content: [{ type: 'text', text: 'A' }] },
    ],
  };
  const badText = {
    type: 'text',
    text: 'A',
    marks: [{ type: 'textColor', attrs: { color: 123 } }],
  };
  const invalidMark = {
    type: 'doc',
    version: 1,
    content: [{ type: 'paragraph', content: [badText] }],
  };
  assert.equal((await fingerprintDescription(invalidNode)).ok, false);
  assert.equal((await fingerprintDescription(invalidMark)).ok, false);
});
