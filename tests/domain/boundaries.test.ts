import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { build } from 'esbuild';

test('pure domain compiles without runtime dependencies on Forge, UI, adapters or platform builtins', async () => {
  const files = readdirSync('src/domain', { recursive: true })
    .map(String)
    .filter((file) => file.endsWith('.ts'));
  assert.ok(files.length > 0, 'Expected actual domain contracts');
  for (const file of files) {
    const result = await build({
      entryPoints: [`src/domain/${file}`],
      bundle: true,
      packages: 'external',
      platform: 'neutral',
      format: 'esm',
      metafile: true,
      write: false,
    });
    for (const input of Object.keys(result.metafile.inputs)) {
      assert.ok(input.startsWith('src/domain/'), `Dependency escapes pure domain: ${input}`);
    }
    for (const output of Object.values(result.metafile.outputs)) {
      assert.deepEqual(output.imports, [], 'Domain must not import platform/runtime packages');
    }
  }
});
