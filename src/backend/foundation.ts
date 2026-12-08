import type { Result } from '../domain/result';
import type { FoundationStatus } from '../shared/contracts';

export function foundationStatus(
  payload: unknown,
  context: Readonly<{ accountId?: unknown }>,
): Result<FoundationStatus> {
  // @forge/resolver supplies this from the backend principal, not browser payload.
  // This endpoint returns static readiness only. It grants no Jira/storage authority.
  if (typeof context.accountId !== 'string' || !context.accountId.trim()) {
    return { ok: false, error: { code: 'PERMISSION_DENIED' } };
  }
  if (
    typeof payload !== 'object' ||
    payload === null ||
    Array.isArray(payload) ||
    Object.keys(payload).length !== 0
  ) {
    return { ok: false, error: { code: 'INVALID_INPUT' } };
  }
  return { ok: true, value: { stage: 'FOUNDATION', allocationAvailable: false } };
}
