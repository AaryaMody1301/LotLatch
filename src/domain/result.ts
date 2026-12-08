// Transport-safe failures. Keep this module independent of Forge, React and adapters.
// These codes reserve failure states; they do not implement eligibility policy.
export type AppError =
  | { readonly code: 'EVIDENCE_UNAVAILABLE' }
  | { readonly code: 'PERMISSION_DENIED' }
  | { readonly code: 'VERSION_CONFLICT' }
  | { readonly code: 'INVALID_INPUT' }
  | { readonly code: 'CAPACITY_EXCEEDED' }
  | { readonly code: 'RATE_LIMITED'; readonly retryAfterSeconds: number }
  | { readonly code: 'SERVICE_UNAVAILABLE' };

export type Result<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: AppError };
