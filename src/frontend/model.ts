import type { CreateCommand, Proposal } from '../domain/types';
import { envelope, integer, normalizeLot, utc } from '../domain/validation';
import type { BackendCode } from '../shared/contracts';

export const reasonText: Record<BackendCode, string> = {
  INVALID_INPUT: 'Check the named fields and their limits.',
  INVALID_TIME: 'The timestamp is invalid or is earlier than accepted history.',
  INVALID_RECORD: 'Stored record validation failed. No allocation can be recorded.',
  UNSUPPORTED_COMMAND: 'This action is not supported.',
  PARENT_UNAVAILABLE: 'The parent work item cannot be read. Open it in Jira and check access.',
  SOURCE_UNAVAILABLE:
    'Source UNKNOWN: its description is missing, denied, unsupported or unreadable. New approval/allocation is unavailable.',
  PERMISSION_DENIED: 'Jira denied the required permission. A visible button never grants access.',
  EDIT_REQUIRED: 'Current Edit Issues permission on the parent is required.',
  REVIEWER_REQUIRED: 'A configured reviewer with Edit Issues must perform this action.',
  POLICY_UNAVAILABLE: 'The current reviewer policy cannot be verified.',
  SCOPE_MISMATCH: 'Part, site or selected project does not match the recorded scope.',
  NOT_APPROVED: 'Human review is required before new allocations.',
  NOT_STARTED: 'Not yet valid: the recorded start is in the future.',
  EXPIRED: 'Expired: new allocations are unavailable. Expiry does not record restoration.',
  SOURCE_CHANGED:
    'Review required. The source description differs from the approved version. Existing allocations keep their original evidence.',
  SUSPENDED: 'Suspended: no new allocation is permitted.',
  CLOSED: 'Closed: restoration was recorded; no new allocation is permitted.',
  INSUFFICIENT_ALLOWANCE: 'The request exceeds the remaining allocated allowance.',
  ALREADY_ALLOCATED:
    'This lot already has an allocation. Check the original receipt in the journal. A new request ID cannot allocate it again.',
  IDEMPOTENCY_CONFLICT:
    'This operation ID was used with different semantics. Its accepted receipt cannot be changed.',
  VERSION_CONFLICT:
    'Version conflict: another change intervened. Recheck before a new confirmation.',
  JOURNAL_FULL:
    'Ordinary journal capacity reached (48 events). The final two events are reserved for suspension and closure.',
  RECORD_TOO_LARGE:
    'Ordinary record size would exceed 30 KiB. Two KiB remain reserved for terminal actions; the overall ceiling is 32 KiB.',
  TERMINAL_TOO_LARGE:
    'This terminal change exceeds its 1 KiB increment. Shorten the factual assertion or reason.',
  SUMMARY_TOO_LARGE: 'The summary would exceed 1 KiB; the transaction was refused.',
  RESTORATION_CHANGED:
    'Review restoration again. The current description differs from the one you reviewed, or the review is missing. Reopen the allowance and read the evidence before confirming.',
  RESTORATION_UNAVAILABLE:
    'Readable, supported restoration evidence is required for closure and closed-history access.',
  REVIEW_REQUIRED:
    'The reviewed source or envelope changed. Fetch the current description and review again.',
  INVALID_TRANSITION: 'This action is unavailable in the current lifecycle.',
  DEVIATION_CAPACITY:
    'Ten total stored deviations is the installation limit. Closing does not free a slot. History cannot be reset or deleted here.',
  PROJECT_CAPACITY:
    'Ten configured projects is the installation limit. No project policy was added.',
  ALREADY_EXISTS: 'This deviation identity is already stored.',
  PLATFORM_UNAVAILABLE:
    'The platform response is unavailable. No current favorable result is asserted.',
  RATE_LIMITED:
    'Atlassian rate limited this request. Wait for the shown retry interval; no automatic polling.',
  OUTCOME_UNKNOWN:
    'Result not yet confirmed — retry safely with the same operation. Do not start another request for this action.',
  CONFIGURATION_REQUIRED:
    'Project setup is required. A verified project or site administrator must configure reviewers.',
};
export const ist = (value: string) =>
  `${new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))} IST`;
export const normalized = (text: string, max = 40) => {
  const r = normalizeLot(text, max);
  return r.ok ? r.value : undefined;
};
export function whole(text: string): number | undefined {
  const n = /^\d+$/.test(text) ? Number(text) : NaN;
  return integer(n, 1, 1_000_000) ? n : undefined;
}
export function proposal(fields: {
  lot: string;
  quantity: string;
  partId: string;
  siteId: string;
}): Proposal | null {
  const lot = normalized(fields.lot),
    quantity = whole(fields.quantity),
    partId = normalized(fields.partId, 64),
    siteId = normalized(fields.siteId, 64);
  return lot && quantity && partId && siteId ? { lot, quantity, partId, siteId } : null;
}
export interface DraftFields {
  readonly partId: string;
  readonly siteId: string;
  readonly cap: string;
  readonly start: string;
  readonly expiry: string;
  readonly revisionLabel: string;
  readonly predecessorId: string;
  readonly justification: string;
}
export function draft(
  fields: DraftFields,
): Pick<CreateCommand, 'envelope' | 'revisionLabel' | 'predecessor'> | null {
  const quantityLimit = whole(fields.cap);
  const e = envelope({
    partId: fields.partId,
    siteId: fields.siteId,
    unit: 'UNIT',
    quantityLimit,
    startsAtUtc: utc(fields.start),
    expiresAtUtc: utc(fields.expiry),
  });
  if (!e.ok) return null;
  return {
    envelope: e.value,
    revisionLabel: fields.revisionLabel,
    predecessor: fields.predecessorId.trim()
      ? { deviationId: fields.predecessorId.trim(), justification: fields.justification }
      : null,
  };
}
