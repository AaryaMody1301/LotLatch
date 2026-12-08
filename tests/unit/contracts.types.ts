// Compile-time negative checks: these must continue to be errors under strict TS.
import type { Result } from '../../src/domain/result';
import type { FoundationStatusRequest } from '../../src/shared/contracts';

// @ts-expect-error Actor authority is not part of a browser request.
const forged: FoundationStatusRequest = { accountId: 'forged' };
const leaked: Result<string> = {
  ok: false,
  error: { code: 'PERMISSION_DENIED' },
  // @ts-expect-error A failed result cannot carry successful data.
  value: 'private',
};
// @ts-expect-error A rate limit carries explicit retry guidance.
const missingRetry: Result<string> = { ok: false, error: { code: 'RATE_LIMITED' } };
void [forged, leaked, missingRetry];
