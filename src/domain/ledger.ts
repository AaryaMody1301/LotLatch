import { canonicalJson } from './canonicalize';
import {
  type ApprovalSnapshot,
  type Context,
  type Deviation,
  type DomainResult,
  LIMITS,
  type ProjectPolicy,
  type Proposal,
  type Reason,
  type Receipt,
  type Summary,
} from './types';
import {
  accountId,
  boundedText,
  bytes,
  digest,
  envelope,
  fail,
  integer,
  keys,
  normalizeLot,
  object,
  success,
  utc,
  uuid,
} from './validation';

function same(a: unknown, b: unknown): boolean {
  const x = canonicalJson(a),
    y = canonicalJson(b);
  return x.ok && y.ok && x.value === y.value;
}
const base = [
  'operationId',
  'semanticDigest',
  'deviationId',
  'actorAccountId',
  'atUtc',
  'priorRevision',
  'revision',
  'policyRevision',
  'type',
];
export function validPolicy(v: unknown): v is ProjectPolicy {
  return (
    object(v) &&
    keys(v, ['schemaVersion', 'revision', 'projectId', 'reviewerAccountIds']) &&
    v.schemaVersion === 1 &&
    integer(v.revision, 1) &&
    typeof v.projectId === 'string' &&
    /^[1-9][0-9]{0,19}$/.test(v.projectId) &&
    Array.isArray(v.reviewerAccountIds) &&
    v.reviewerAccountIds.length > 0 &&
    v.reviewerAccountIds.length <= LIMITS.reviewers &&
    v.reviewerAccountIds.every(accountId) &&
    new Set(v.reviewerAccountIds).size === v.reviewerAccountIds.length
  );
}
function validReceipt(v: unknown): v is Receipt {
  if (!object(v)) return false;
  const extra: Record<string, string[]> = {
    CREATE: [],
    APPROVE: [
      'reviewedEnvelope',
      'canonicalizationVersion',
      'descriptionDigest',
      'sourceObservedAtUtc',
      'reviewedEnvelopeDigest',
    ],
    ALLOCATE: [
      'lot',
      'quantity',
      'partId',
      'siteId',
      'allocatedBefore',
      'allocatedAfter',
      'descriptionDigest',
      'sourceObservedAtUtc',
    ],
    SUSPEND: ['reason'],
    CLOSE: ['restorationIssueId', 'restorationDigest', 'restorationObservedAtUtc', 'assertion'],
  };
  if (
    typeof v.type !== 'string' ||
    !Object.hasOwn(extra, v.type) ||
    !keys(v, [...base, ...(extra[v.type] ?? [])]) ||
    ![...base, ...(extra[v.type] ?? [])].every((k) => Object.hasOwn(v, k))
  )
    return false;
  if (
    !uuid(v.operationId) ||
    v.operationId !== v.operationId.toLowerCase() ||
    !uuid(v.deviationId) ||
    !digest(v.semanticDigest) ||
    !accountId(v.actorAccountId) ||
    !integer(v.revision, 1, 50) ||
    !integer(v.priorRevision, 0, 49) ||
    v.revision !== v.priorRevision + 1 ||
    !integer(v.policyRevision, 1) ||
    !utc(v.atUtc) ||
    utc(v.atUtc) !== v.atUtc
  )
    return false;
  if (v.type === 'CREATE') return true;
  if (v.type === 'SUSPEND') return boundedText(v.reason, 128);
  if (v.type === 'CLOSE')
    return (
      typeof v.restorationIssueId === 'string' &&
      /^[1-9][0-9]{0,19}$/.test(v.restorationIssueId) &&
      digest(v.restorationDigest) &&
      utc(v.restorationObservedAtUtc) === v.restorationObservedAtUtc &&
      String(v.restorationObservedAtUtc) <= String(v.atUtc) &&
      boundedText(v.assertion, 128)
    );
  if (
    !digest(v.descriptionDigest) ||
    utc(v.sourceObservedAtUtc) !== v.sourceObservedAtUtc ||
    String(v.sourceObservedAtUtc) > String(v.atUtc)
  )
    return false;
  if (v.type === 'APPROVE')
    return v.canonicalizationVersion === 1 && digest(v.reviewedEnvelopeDigest);
  const lot = normalizeLot(v.lot),
    part = normalizeLot(v.partId, 64),
    site = normalizeLot(v.siteId, 64);
  return (
    lot.ok &&
    lot.value === v.lot &&
    part.ok &&
    part.value === v.partId &&
    site.ok &&
    site.value === v.siteId &&
    integer(v.quantity, 1, LIMITS.quantity) &&
    integer(v.allocatedBefore, 0, LIMITS.quantity) &&
    integer(v.allocatedAfter, 0, LIMITS.quantity) &&
    v.allocatedAfter === v.allocatedBefore + v.quantity
  );
}
export function recordReasons(record: Deviation): Reason[] {
  if (bytes(record) > LIMITS.bytes) return ['RECORD_TOO_LARGE'];
  if (
    !object(record) ||
    !keys(record, [
      'schemaVersion',
      'revision',
      'deviationId',
      'parentIssueId',
      'projectId',
      'sourceIssueId',
      'lifecycle',
      'envelope',
      'revisionLabel',
      'predecessor',
      'syntheticDemo',
      'approval',
      'allocatedUnits',
      'journal',
    ])
  )
    return ['INVALID_RECORD'];
  const normalized = envelope(record.envelope);
  if (
    record.schemaVersion !== 1 ||
    !uuid(record.deviationId) ||
    record.deviationId !== record.deviationId.toLowerCase() ||
    ![record.parentIssueId, record.projectId, record.sourceIssueId].every(
      (v) => typeof v === 'string' && /^[1-9][0-9]{0,19}$/.test(v),
    ) ||
    !normalized.ok ||
    !same(normalized.value, record.envelope) ||
    !boundedText(record.revisionLabel, 64, true) ||
    typeof record.syntheticDemo !== 'boolean' ||
    !integer(record.allocatedUnits, 0, record.envelope.quantityLimit) ||
    !Array.isArray(record.journal) ||
    !integer(record.revision, 1, 50) ||
    record.revision !== record.journal.length
  )
    return ['INVALID_RECORD'];
  if (
    record.predecessor !== null &&
    (!object(record.predecessor) ||
      !keys(record.predecessor, ['deviationId', 'justification']) ||
      !uuid(record.predecessor.deviationId) ||
      !boundedText(record.predecessor.justification, 128))
  )
    return ['INVALID_RECORD'];
  let lifecycle: Deviation['lifecycle'] = 'DRAFT',
    total = 0,
    last = '',
    approval: Receipt | null = null;
  const ids = new Set<string>(),
    lots = new Set<string>();
  for (const [index, event] of record.journal.entries()) {
    if (
      !validReceipt(event) ||
      event.deviationId !== record.deviationId ||
      ids.has(event.operationId) ||
      event.revision !== index + 1 ||
      event.atUtc < last
    )
      return ['INVALID_RECORD'];
    ids.add(event.operationId);
    last = event.atUtc;
    if (index === 0 ? event.type !== 'CREATE' : event.type === 'CREATE') return ['INVALID_RECORD'];
    if (event.type === 'APPROVE') {
      if (lifecycle !== 'DRAFT' || approval) return ['INVALID_RECORD'];
      if (!same(event.reviewedEnvelope, approvalSnapshot(record, event.descriptionDigest)))
        return ['INVALID_RECORD'];
      lifecycle = 'ACTIVE';
      approval = event;
    } else if (event.type === 'ALLOCATE') {
      if (
        lifecycle !== 'ACTIVE' ||
        approval?.type !== 'APPROVE' ||
        event.descriptionDigest !== approval.descriptionDigest ||
        lots.has(event.lot) ||
        event.allocatedBefore !== total ||
        event.partId !== record.envelope.partId ||
        event.siteId !== record.envelope.siteId
      )
        return ['INVALID_RECORD'];
      total += event.quantity;
      lots.add(event.lot);
    } else if (event.type === 'SUSPEND') {
      if (lifecycle !== 'ACTIVE' && lifecycle !== 'DRAFT') return ['INVALID_RECORD'];
      lifecycle = 'SUSPENDED';
    } else if (event.type === 'CLOSE') {
      if (lifecycle === 'CLOSED') return ['INVALID_RECORD'];
      lifecycle = 'CLOSED';
    }
  }
  const a = canonicalJson(approval),
    b = canonicalJson(record.approval);
  return total === record.allocatedUnits &&
    total <= record.envelope.quantityLimit &&
    lifecycle === record.lifecycle &&
    a.ok &&
    b.ok &&
    a.value === b.value
    ? []
    : ['INVALID_RECORD'];
}
export function limitReasons(
  events: number,
  size: number,
  previousSize: number,
  terminal: boolean,
): Reason[] {
  const reasons: Reason[] = [];
  if (!integer(events, 1, terminal ? LIMITS.events : LIMITS.ordinaryEvents))
    reasons.push('JOURNAL_FULL');
  if (!integer(size, 1, terminal ? LIMITS.bytes : LIMITS.ordinaryBytes))
    reasons.push('RECORD_TOO_LARGE');
  if (terminal && size - previousSize > LIMITS.terminalIncrement)
    reasons.push('TERMINAL_TOO_LARGE');
  return reasons;
}
export function summarize(record: Deviation): DomainResult<Summary> {
  const value: Summary = {
    deviationId: record.deviationId,
    parentIssueId: record.parentIssueId,
    projectId: record.projectId,
    revision: record.revision,
    lifecycle: record.lifecycle,
    quantityLimit: record.envelope.quantityLimit,
    allocatedUnits: record.allocatedUnits,
    startsAtUtc: record.envelope.startsAtUtc,
    expiresAtUtc: record.envelope.expiresAtUtc,
  };
  return bytes(value) <= LIMITS.summaryBytes ? success(value) : fail('SUMMARY_TOO_LARGE');
}

// Construction only; authorization and policy decisions remain in evaluate/apply.
export function allocationReceipt(
  record: Deviation,
  proposal: Proposal,
  ctx: Context,
  operationId: string,
  semanticDigest: string,
): Extract<Receipt, { type: 'ALLOCATE' }> | null {
  if (ctx.source.status !== 'READABLE') return null;
  return {
    operationId,
    semanticDigest,
    deviationId: record.deviationId,
    actorAccountId: ctx.actorAccountId,
    atUtc: utc(ctx.nowUtc) ?? '',
    priorRevision: record.revision,
    revision: record.revision + 1,
    policyRevision: ctx.policy.revision,
    type: 'ALLOCATE',
    lot: proposal.lot,
    quantity: proposal.quantity,
    partId: proposal.partId,
    siteId: proposal.siteId,
    allocatedBefore: record.allocatedUnits,
    allocatedAfter: record.allocatedUnits + proposal.quantity,
    descriptionDigest: ctx.source.descriptionDigest,
    sourceObservedAtUtc: utc(ctx.source.observedAtUtc) ?? '',
  };
}

export function approvalSnapshot(record: Deviation, descriptionDigest: string): ApprovalSnapshot {
  return {
    deviationId: record.deviationId,
    parentIssueId: record.parentIssueId,
    projectId: record.projectId,
    sourceIssueId: record.sourceIssueId,
    envelope: { ...record.envelope },
    revisionLabel: record.revisionLabel,
    predecessor: record.predecessor ? { ...record.predecessor } : null,
    descriptionDigest,
    canonicalizationVersion: 1,
  };
}
