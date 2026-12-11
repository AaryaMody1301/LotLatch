// Actual installed UI Kit component exports, without its host-only reconciler/hooks.

export { AdfRenderer } from '../../node_modules/@forge/react/out/components/adf-renderer.js';
export * from '../../node_modules/@forge/react/out/components/ui-kit-components.js';

// Product receives explicit test context; the outer host hook is never executed.
export const useProductContext = () => undefined;
