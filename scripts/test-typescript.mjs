// Forge bundles extensionless TypeScript imports. Resolve those same imports for
// Node's built-in test runner without changing production module resolution.
import { registerHooks } from 'node:module';
import { extname } from 'node:path';

const sourceRoots = ['../src/', '../tests/', '../proof/phase00/src/'].map(
  (path) => new URL(path, import.meta.url).href,
);

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      sourceRoots.some((root) => context.parentURL?.startsWith(root)) &&
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      !extname(specifier)
    ) {
      return nextResolve(`${specifier}.ts`, context);
    }
    return nextResolve(specifier, context);
  },
});
