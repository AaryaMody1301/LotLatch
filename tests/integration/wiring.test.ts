import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { handler } from '../../src/backend/resolvers';

const manifest = parse(readFileSync('manifest.yml', 'utf8'));

test('both native modules resolve to the registered foundation entrypoints', () => {
  assert.equal(manifest.app.id, 'ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a');
  assert.equal(manifest.app.runtime.name, 'nodejs24.x');
  assert.deepEqual(manifest.permissions.scopes.toSorted(), [
    'read:jira-work',
    'storage:app',
    'write:jira-work',
  ]);
  const functions = manifest.modules.function;
  assert.equal(functions.length, 1);
  for (const kind of ['jira:issueContext', 'jira:projectPage']) {
    const [module] = manifest.modules[kind];
    assert.equal(module.render, 'native');
    assert.equal(module.resolver.function, functions[0].key);
    assert.equal(functions[0].handler, 'backend/resolvers.handler');
    const resource = manifest.resources.find(
      (item: { key: string }) => item.key === module.resource,
    );
    assert.equal(resource?.path, 'src/frontend/index.tsx');
    assert.ok(existsSync(resource.path));
  }
  // Preserve proof data declarations; normal runtime never exposes its write handlers.
  assert.deepEqual(
    manifest.app.storage.entities.map((entity: { name: string }) => entity.name),
    [
      'phase00-proof',
      'phase00-summary',
      'lotlatch-registry',
      'lotlatch-policy',
      'lotlatch-deviation',
      'lotlatch-summary',
      'lotlatch-demo',
      'lotlatch-control',
    ],
  );
});

test('the installed resolver SDK ignores browser identity and accepts only the backend principal', async () => {
  const invocation = {
    call: { functionKey: 'foundation.status', payload: {} },
    context: { accountId: 'browser-forgery' },
  };
  assert.deepEqual(await handler(invocation), {
    ok: false,
    error: { code: 'PERMISSION_DENIED' },
  });
  assert.deepEqual(await handler(invocation, { principal: { accountId: 'synthetic-principal' } }), {
    ok: true,
    value: { stage: 'FOUNDATION', allocationAvailable: false },
  });
  await assert.rejects(
    handler({ call: { functionKey: 'phase00.allocate', payload: {} }, context: {} }),
    /no definition/,
  );
  assert.deepEqual(
    await handler({
      call: {
        functionKey: 'deviation.view',
        payload: { deviationId: '00000000-0000-4000-8000-000000000001' },
      },
      context: { accountId: 'forged', installContext: 'ari:cloud:jira::site/forged' },
    }),
    { ok: false, reasons: ['PERMISSION_DENIED'] },
  );
});

test('compiled entrypoints contain no proof controls or backend dependencies in native UI', () => {
  assert.ok(existsSync('dist/build-meta.json'), 'Run npm run build before integration checks');
  const { backend, frontend } = JSON.parse(readFileSync('dist/build-meta.json', 'utf8'));
  for (const bundle of [backend, frontend]) {
    assert.deepEqual(bundle.errors, []);
    assert.deepEqual(bundle.warnings, []);
    for (const input of Object.keys(bundle.metafile.inputs)) {
      assert.ok(input.startsWith('src/'), `Unexpected runtime input ${input}`);
    }
  }
  const allowed = ['react', 'react/jsx-runtime', '@forge/react', '@forge/bridge'];
  for (const input of Object.keys(frontend.metafile.inputs)) {
    assert.ok(!input.startsWith('src/backend/'), `Backend code reached native UI: ${input}`);
  }
  for (const output of Object.values(frontend.metafile.outputs) as {
    imports: { path: string }[];
  }[]) {
    for (const dependency of output.imports) assert.ok(allowed.includes(dependency.path));
  }
  const code = readFileSync('dist/backend/resolvers.js', 'utf8');
  assert.ok(!code.includes('phase00.'));
});
