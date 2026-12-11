import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Demo } from '../../src/backend/demo';
import { Jira } from '../../src/backend/jira';
import { Service, safe } from '../../src/backend/service';
import { DEMO_CONFIRMATION } from '../../src/shared/demo';
import { description } from '../domain/fixtures';
import { backendFixture } from './backend-fixture';

for (const product of [false, true]) {
  test(`MOCKED ${product ? 'product' : 'legacy'} seeder: uncertain Jira creation reconciles without repeating POST; only planned ledger records are created`, async () => {
    const f = await backendFixture();
    process.env.PHASE03_ENABLED = 'true';
    process.env.PHASE03_OPERATOR_ACCOUNT_ID = 'reviewer';
    process.env.PHASE03_PROJECT_ID = '100';
    let posts = 0,
      loseAck = true;
    const issues = new Map<
      string,
      {
        id: string;
        key: string;
        fields: { project: { id: string }; description: unknown };
        label: string;
      }
    >();
    const jira = new Jira(
      async (path, init) => {
        const p = path.value;
        const reply = (status: number, body: unknown) =>
          new Response(status === 204 ? null : JSON.stringify(body), { status });
        if (p.includes('/mypermissions'))
          return reply(200, {
            permissions: Object.fromEntries(
              ['EDIT_ISSUES', 'ADMINISTER_PROJECTS', 'ADMINISTER', 'CREATE_ISSUES'].map((k) => [
                k,
                { havePermission: true },
              ]),
            ),
          });
        if (p === '/rest/api/3/project/100')
          return reply(200, { id: '100', key: product ? 'UX' : 'KAN' });
        if (p.includes('/createmeta/100/issuetypes/10003'))
          return reply(200, { fields: [{ fieldId: 'summary', required: true }] });
        if (p.includes('/createmeta/100/issuetypes'))
          return reply(200, { issueTypes: [{ id: '10003', name: 'Task', subtask: false }] });
        if (p === '/rest/api/3/issue' && init?.method === 'POST') {
          posts++;
          const data = JSON.parse(String(init.body));
          const id = String(30000 + posts),
            item = {
              id,
              key: `${product ? 'UX' : 'KAN'}-${posts + 10}`,
              fields: { project: { id: '100' }, description: data.fields.description },
              label: data.fields.labels[0],
            };
          issues.set(id, item);
          if (loseAck) {
            loseAck = false;
            throw new Error('Response lost after Jira created issue');
          }
          return reply(201, { id, key: item.key });
        }
        if (p.startsWith('/rest/api/3/search/jql'))
          return reply(200, {
            issues: [...issues.values()].slice(-1).map(({ id, key }) => ({ id, key })),
          });
        const issue = p.match(/^\/rest\/api\/3\/issue\/(\d+)\?fields=project,description$/)?.[1];
        if (issue && issues.has(issue)) return reply(200, issues.get(issue));
        if (issue === '10000' || issue === '20000')
          return reply(200, {
            id: issue,
            fields: { project: { id: '100' }, description: description() },
          });
        return reply(404, {});
      },
      () => f.now().getTime(),
      async () => {},
      () => 0,
    );
    const service = new Service(f.actor, jira, f.repository, f.now),
      demo = new Demo(service, jira, f.repository, product ? '100' : undefined);
    assert.ok((await demo.step(DEMO_CONFIRMATION)).ok);
    assert.deepEqual(await safe(() => demo.step(DEMO_CONFIRMATION)), {
      ok: false,
      reasons: ['OUTCOME_UNKNOWN'],
    });
    assert.equal(posts, 1);
    assert.equal((await demo.state())?.body.pendingIssue, 'parent');
    const recovered = await demo.step(DEMO_CONFIRMATION);
    assert.ok(recovered.ok);
    assert.equal(recovered.value.body.issues.parent?.id, '30001');
    assert.equal(posts, 1);
    let last: Awaited<ReturnType<Demo['step']>> = recovered;
    for (let i = 0; i < 11 && last.ok && last.value.body.progress < (product ? 3 : 7); i++)
      last = await demo.step(DEMO_CONFIRMATION);
    assert.ok(last.ok && last.value.body.progress === (product ? 3 : 7));
    assert.equal(posts, 4);
    assert.equal((await f.repository.registry()).deviationCount, product ? 2 : 4);
    const first = last.value.body.commands[0];
    assert.ok(first);
    const record = await f.repository.record(first.deviationId);
    assert.equal(record?.allocatedUnits, 420);
    assert.equal(record?.journal.filter((e) => e.type === 'ALLOCATE').length, 1);
    // Simulate losing progress acknowledgement after an accepted APPROVE. Resume must replay its original digest.
    const s = await demo.state();
    assert.ok(s);
    await demo.save(
      { ...s, revision: s.revision + 1, body: { ...s.body, progress: 1 } },
      s.revision,
    );
    const resumed = await demo.step(DEMO_CONFIRMATION);
    assert.ok(resumed.ok);
    assert.equal(resumed.value.body.progress, 2);
    assert.equal((await f.repository.record(first.deviationId))?.allocatedUnits, 420);
    delete process.env.PHASE03_ENABLED;
    delete process.env.PHASE03_OPERATOR_ACCOUNT_ID;
    delete process.env.PHASE03_PROJECT_ID;
  });
}
