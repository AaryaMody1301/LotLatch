import { mkdir, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

// Local compilation smoke, not a replacement for Forge packaging/validation.
// SDKs remain external: Forge deploy bundles native UI Kit using its own toolchain.
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
const backend = await build({
  entryPoints: ['src/backend/resolvers.ts'],
  outfile: 'dist/backend/resolvers.js',
  bundle: true,
  platform: 'node',
  target: 'node24',
  format: 'esm',
  external: ['@forge/resolver', '@forge/api', '@forge/kvs'],
  metafile: true,
});
const frontend = await build({
  entryPoints: ['src/frontend/index.tsx'],
  outfile: 'dist/frontend/index.js',
  bundle: true,
  platform: 'browser',
  target: 'es2023',
  format: 'esm',
  jsx: 'automatic',
  external: ['react', 'react/jsx-runtime', '@forge/react', '@forge/bridge'],
  metafile: true,
});
await writeFile('dist/build-meta.json', JSON.stringify({ backend, frontend }, null, 2));
console.log('Built local backend and native UI source bundles; Forge deployment remains manual.');
