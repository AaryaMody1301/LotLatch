import type { Result } from '../domain/result';

// No actor, role, tenant, permission or evidence assertion comes from the browser.
export type FoundationStatusRequest = Record<string, never>;

export interface FoundationStatus {
  readonly stage: 'FOUNDATION';
  readonly allocationAvailable: false;
}

// Shared by the official makeResolver / makeInvoke pair. Validate input at runtime too.
export type Definitions = {
  'foundation.status': (request: FoundationStatusRequest) => Promise<Result<FoundationStatus>>;
};
