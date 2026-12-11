import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

// Explicit read-only live smoke. No fake client, fixture creation or reset.
const appId = process.env.LOTLATCH_LIVE_APP_ID;
const site = process.env.LOTLATCH_LIVE_SITE;
const environment = process.env.LOTLATCH_LIVE_ENVIRONMENT;
if (!appId || !site || !environment) {
  console.error(
    'LIVE_TEST_BLOCKED: supply LOTLATCH_LIVE_APP_ID, LOTLATCH_LIVE_SITE and LOTLATCH_LIVE_ENVIRONMENT. Use the protected Forge login; never supply a token in chat or arguments.',
  );
  process.exit(1);
}

try {
  const manifest = parse(readFileSync('manifest.yml', 'utf8'));
  assert.equal(manifest.app.id, `ari:cloud:ecosystem::app/${appId}`);
  assert.equal(appId, '400d2e6b-d33d-46a2-8864-6c7850abfd2a', 'Unexpected registered app');
  assert.equal(site, 'aaryamody0113.atlassian.net', 'Unapproved live site');
  assert.ok(
    ['development', 'phase04-ux'].includes(environment),
    'Only the recorded authorized development targets are supported',
  );
  function forgeJson(args) {
    const command = spawnSync(process.execPath, ['scripts/forge.mjs', ...args], {
      shell: false,
      env: process.env,
      encoding: 'utf8',
      timeout: 30_000,
    });
    // No raw CLI diagnostics or credential details enter test output/artifacts.
    assert.equal(command.status, 0, 'Forge read failed: verify secure CLI login and connectivity');
    return JSON.parse(command.stdout);
  }
  const installations = forgeJson(['install', 'list', '--json']);
  const installation = installations.find(
    (entry) => entry.site === site && entry.environment === environment && entry.product === 'Jira',
  );
  assert.ok(installation, 'Recorded development installation is missing');
  assert.equal(installation.status, 'Up-to-date');
  const deployments = forgeJson(['deploy', 'list', '--json']);
  const deploymentKey = environment === 'development' ? 'default' : environment;
  const latest = deployments.find((entry) => entry.environmentKey === deploymentKey);
  assert.equal(latest?.status, 'Success', 'Latest development deployment is not successful');
  console.log(
    JSON.stringify({
      status: 'PASS',
      kind: 'LIVE_COORDINATE_SMOKE_ONLY',
      observedAtUtc: new Date().toISOString(),
      appId,
      site,
      environment,
      installationId: installation.id,
      majorVersion: latest.majorVersion,
      deployedAtUtc: latest.createdAt,
      limitation: 'Does not invoke product APIs or rerun the used Phase 00 conditional fixture.',
    }),
  );
} catch {
  console.error(
    'LIVE_TEST_FAILED: expected registration/deployment/installation not verified. Check targets, protected CLI login and network. No live suite was skipped or marked passed.',
  );
  process.exit(1);
}
