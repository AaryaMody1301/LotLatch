#!/usr/bin/env node
// Tool launcher only: no shell interpolation, credential arguments, or automatic consent.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
if (
  !args.length ||
  args.some((argument) => argument === '--token' || argument.startsWith('--token=')) ||
  (args.includes('-t') && args[0] === 'login')
) {
  console.error(
    'Supply a Forge command. Use interactive login; never put a token in command arguments.',
  );
  process.exit(2);
}
const state = process.env.LOTLATCH_FORGE_STATE || join(tmpdir(), 'lotlatch-forge');
mkdirSync(state, { recursive: true, mode: 0o700 });
const environment = {
  ...process.env,
  ATL_FORGE_ATTRIBUTION_SKILL_NAME:
    args[0] === 'login' || args[0] === 'tunnel' ? '' : 'forge-app-builder',
  XDG_DATA_HOME: join(state, 'data'),
  XDG_CONFIG_HOME: join(state, 'config'),
  XDG_CACHE_HOME: join(state, 'cache'),
};
// Node 24 fetch must opt in to the host's configured proxy. Preserve explicit choices,
// proxy/CA bindings and TLS verification; never embed a proxy address or credential here.
if (
  environment.NODE_USE_ENV_PROXY === undefined &&
  (environment.HTTPS_PROXY ||
    environment.HTTP_PROXY ||
    environment.https_proxy ||
    environment.http_proxy)
) {
  environment.NODE_USE_ENV_PROXY = '1';
}
const result = spawnSync(process.env.LOTLATCH_FORGE_CLI || 'forge', args, {
  shell: false,
  stdio: 'inherit',
  env: environment,
});
if (result.error)
  console.error(
    'Forge executable unavailable. Set LOTLATCH_FORGE_CLI to the verified installed executable.',
  );
process.exit(result.status ?? 1);
