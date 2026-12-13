import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { APIResponse, RequestProductMethod } from '@forge/api';
import { Jira } from '../../src/backend/jira';
import { description } from '../domain/fixtures';

function response(status: number, body: unknown, retryAfter?: string): APIResponse {
  return {
    status,
    ok: status >= 200 && status < 300,
    statusText: 'synthetic',
    headers: new Headers(retryAfter ? { 'Retry-After': retryAfter } : {}),
    text: async () => (typeof body === 'string' ? body : JSON.stringify(body)),
    json: async () => body,
    arrayBuffer: async () => new ArrayBuffer(0),
  };
}
test('MOCKED Jira: strict identifiers, selected direct fields, fresh description digest, malformed/denied fail closed', async () => {
  const paths: string[] = [];
  let status = 200,
    body: unknown = { id: '10000', fields: { project: { id: '100' }, description: description() } };
  const request: RequestProductMethod = async (path) => {
    paths.push(path.value);
    return response(status, body);
  };
  let now = Date.parse('2026-12-09T06:00:00.000Z');
  const j = new Jira(request, () => now);
  const first = await j.readIssue('10000');
  assert.equal(first.status, 'READABLE');
  assert.deepEqual(paths, ['/rest/api/3/issue/10000?fields=project,description']);
  if (first.status !== 'READABLE') throw new Error('expected readable');
  assert.equal(first.evidence.status, 'READABLE');
  now += 1000;
  const next = await j.readIssue('10000');
  assert.ok(next.status === 'READABLE' && next.evidence.status === 'READABLE');
  assert.equal(next.evidence.observedAtUtc, new Date(now).toISOString());
  await assert.rejects(j.readIssue('https://evil.example'), /INVALID_INPUT/);
  assert.equal(paths.length, 2);
  body = { id: '10000', fields: { project: { id: '100' }, description: null } };
  const unavailable = await j.readIssue('10000');
  assert.ok(unavailable.status === 'READABLE');
  assert.deepEqual(unavailable.evidence, { status: 'UNKNOWN' });
  for (status of [401, 403, 404]) {
    const r = await j.readIssue('10000');
    assert.notEqual(r.status, 'READABLE');
    assert.ok(!JSON.stringify(r).includes('digest'));
  }
  status = 200;
  body = 'not json';
  assert.deepEqual(await j.readIssue('10000'), { status: 'UNKNOWN' });
  body = { id: '999', fields: { project: { id: '100' }, description: description() } };
  assert.deepEqual(await j.readIssue('10000'), { status: 'UNKNOWN' });
});
test('MOCKED Jira: bounded Retry-After including dates, no early retry and no unbounded waits', async () => {
  let now = Date.parse('2026-12-09T06:00:00Z'),
    calls = 0;
  const waits: number[] = [];
  const j = new Jira(
    async () =>
      response(
        ++calls === 1 ? 429 : 200,
        { id: '10000', fields: { project: { id: '100' }, description: description() } },
        '1',
      ),
    () => now,
    async (ms) => {
      waits.push(ms);
      now += ms;
    },
    () => 0,
  );
  assert.equal((await j.readIssue('10000')).status, 'READABLE');
  assert.deepEqual(waits, [1000]);
  assert.equal(calls, 2);
  let dateCalls = 0;
  const dateWaits: number[] = [];
  const dateHeader = new Date(now + 2000).toUTCString();
  const dated = new Jira(
    async () =>
      response(
        ++dateCalls === 1 ? 429 : 200,
        { id: '10000', fields: { project: { id: '100' }, description: description() } },
        dateHeader,
      ),
    () => now,
    async (ms) => {
      dateWaits.push(ms);
      now += ms;
    },
    () => 0,
  );
  assert.equal((await dated.readIssue('10000')).status, 'READABLE');
  assert.deepEqual(dateWaits, [2000]);
  assert.equal(dateCalls, 2);
  let longCalls = 0;
  const long = new Jira(
    async () => {
      longCalls++;
      return response(429, {}, '30');
    },
    () => now,
    async () => {
      throw new Error('Must not sleep');
    },
  );
  await assert.rejects(
    long.readIssue('10000'),
    (e: unknown) => e instanceof Error && e.message === 'RATE_LIMITED',
  );
  assert.equal(longCalls, 1);
  let failures = 0;
  const failure = new Jira(
    async () => {
      failures++;
      throw new Error('network');
    },
    () => now,
    async (ms) => {
      now += ms;
    },
    () => 0,
  );
  assert.deepEqual(await failure.readIssue('10000'), { status: 'UNKNOWN' });
  assert.equal(failures, 3);
});

test('CONTROLLED Jira selection: keys resolve to a final direct ID read; a denied final observation never returns discovered content', async () => {
  const paths: string[] = [];
  const jira = new Jira(async (path) => {
    paths.push(path.value);
    const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
    if (path.value.includes('/project/search'))
      return reply(200, {
        values: [{ id: '100', key: 'SYN' }],
        isLast: false,
        nextPage: 'https://untrusted.invalid/',
      });
    if (path.value === '/rest/api/3/project/SYN') return reply(200, { id: '100', key: 'SYN' });
    if (path.value.includes('/issue/SYN-7?'))
      return reply(200, {
        id: '20000',
        key: 'SYN-7',
        fields: {
          project: { id: '100' },
          description: {
            version: 1,
            type: 'doc',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Synthetic discovered description' }],
              },
            ],
          },
        },
      });
    return reply(403, {});
  });
  assert.deepEqual(await jira.projects(), [{ id: '100', key: 'SYN' }]);
  assert.deepEqual(await jira.resolveProject('SYN'), { id: '100', key: 'SYN' });
  assert.deepEqual(await jira.resolveIssue('SYN-7'), { status: 'DENIED', httpStatus: 403 });
  assert.match(paths.at(-1) ?? '', /\/issue\/20000\?fields=project,description$/);
  const count = paths.length;
  await assert.rejects(jira.resolveIssue('https://untrusted.invalid/SYN-7'), /INVALID_INPUT/);
  await assert.rejects(jira.resolveProject('../100'), /INVALID_INPUT/);
  assert.equal(paths.length, count);
  assert.ok(!paths.some((p) => p.includes('untrusted.invalid')));
});

test('Timed-out Jira responses cannot turn into favorable evidence even when the transport ignores abort', async () => {
  for (const delayedBody of [false, true]) {
    let now = 0,
      calls = 0;
    const j = new Jira(
      async () => {
        calls++;
        const r = response(200, {
          id: '10000',
          fields: { project: { id: '100' }, description: description() },
        });
        if (!delayedBody) now = 12001;
        return {
          ...r,
          text: async () => {
            now = 12001;
            return r.text();
          },
        };
      },
      () => now,
    );
    assert.deepEqual(await j.readIssue('10000'), { status: 'UNKNOWN' });
    assert.equal(calls, 1);
  }
});
