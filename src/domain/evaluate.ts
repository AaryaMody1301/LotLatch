import { allocationReceipt, limitReasons, recordReasons, validPolicy } from './ledger';
import {
  type Context,
  type Deviation,
  type Evaluation,
  LIMITS,
  type Proposal,
  type Reason,
} from './types';
import {
  accountId,
  bytes,
  digest,
  integer,
  issueId,
  normalizeLot,
  object,
  utc,
} from './validation';
export function authorization(
  record: Pick<Deviation, 'parentIssueId' | 'projectId' | 'sourceIssueId'>,
  ctx: Context,
  terminal = false,
  reviewer = false,
): Reason[] {
  if (
    !object(record) ||
    ![record.parentIssueId, record.projectId, record.sourceIssueId].every(issueId)
  )
    return ['INVALID_RECORD'];
  if (!object(ctx) || !accountId(ctx.actorAccountId) || !utc(ctx.nowUtc))
    return ['PERMISSION_DENIED'];
  if (!validPolicy(ctx.policy) || ctx.policy.projectId !== record.projectId)
    return ['POLICY_UNAVAILABLE'];
  if (!object(ctx.parent) || ctx.parent.status !== 'READABLE') return ['PARENT_UNAVAILABLE'];
  if (ctx.parent.issueId !== record.parentIssueId || ctx.parent.projectId !== record.projectId)
    return ['PERMISSION_DENIED'];
  if (!object(ctx.source)) return ['SOURCE_UNAVAILABLE'];
  if (ctx.source.status === 'READABLE') {
    if (
      ctx.source.issueId !== record.sourceIssueId ||
      !digest(ctx.source.descriptionDigest) ||
      ctx.source.canonicalizationVersion !== 1 ||
      !utc(ctx.source.observedAtUtc) ||
      (utc(ctx.source.observedAtUtc) ?? '') > (utc(ctx.nowUtc) ?? '')
    )
      return ['SOURCE_UNAVAILABLE'];
  } else if (!terminal || !['UNKNOWN', 'DENIED'].includes(ctx.source.status))
    return ['SOURCE_UNAVAILABLE'];
  if (reviewer && !ctx.policy.reviewerAccountIds.includes(ctx.actorAccountId))
    return ['REVIEWER_REQUIRED'];
  return [];
}
export function evaluate(record: Deviation, proposal: Proposal, ctx: Context): Evaluation {
  const deny = (reasons: readonly Reason[]): Evaluation => ({
    eligible: false,
    reasons,
    quantity: null,
    observedAtUtc: null,
  });
  const access = authorization(record, ctx);
  if (access.length) return deny(access);
  const invalid = recordReasons(record);
  if (invalid.length) return deny(invalid);
  const lot = normalizeLot(proposal?.lot),
    part = normalizeLot(proposal?.partId, 64),
    site = normalizeLot(proposal?.siteId, 64);
  if (!lot.ok || !part.ok || !site.ok || !integer(proposal.quantity, 1, LIMITS.quantity))
    return deny(['INVALID_INPUT']);
  const reasons: Reason[] = [];
  const now = utc(ctx.nowUtc) ?? '';
  if (now < (record.journal.at(-1)?.atUtc ?? '')) reasons.push('INVALID_TIME');
  if (ctx.edit !== 'GRANTED') reasons.push('EDIT_REQUIRED');
  if (!record.approval) reasons.push('NOT_APPROVED');
  if (record.lifecycle === 'SUSPENDED') reasons.push('SUSPENDED');
  if (record.lifecycle === 'CLOSED') reasons.push('CLOSED');
  if (now < record.envelope.startsAtUtc) reasons.push('NOT_STARTED');
  if (now >= record.envelope.expiresAtUtc) reasons.push('EXPIRED');
  if (part.value !== record.envelope.partId || site.value !== record.envelope.siteId)
    reasons.push('SCOPE_MISMATCH');
  if (
    ctx.source.status === 'READABLE' &&
    record.approval &&
    ctx.source.descriptionDigest !== record.approval.descriptionDigest
  )
    reasons.push('SOURCE_CHANGED');
  if (
    ctx.source.status === 'READABLE' &&
    record.approval &&
    (utc(ctx.source.observedAtUtc) ?? '') < record.approval.sourceObservedAtUtc
  )
    reasons.push('SOURCE_UNAVAILABLE');
  if (record.journal.some((e) => e.type === 'ALLOCATE' && e.lot === lot.value))
    reasons.push('ALREADY_ALLOCATED');
  const remaining = record.envelope.quantityLimit - record.allocatedUnits;
  if (proposal.quantity > remaining) reasons.push('INSUFFICIENT_ALLOWANCE');
  if (record.journal.length >= LIMITS.ordinaryEvents) reasons.push('JOURNAL_FULL');
  const event = allocationReceipt(
    record,
    { ...proposal, lot: lot.value, partId: part.value, siteId: site.value },
    ctx,
    '00000000-0000-4000-8000-000000000000',
    '0'.repeat(64),
  );
  if (event) {
    const next = {
      ...record,
      revision: record.revision + 1,
      allocatedUnits: record.allocatedUnits + proposal.quantity,
      journal: [...record.journal, event],
    };
    reasons.push(...limitReasons(next.journal.length, bytes(next), bytes(record), false));
  }
  return {
    eligible: reasons.length === 0,
    reasons: [...new Set(reasons)],
    quantity: {
      limit: record.envelope.quantityLimit,
      allocated: record.allocatedUnits,
      remaining,
      requested: proposal.quantity,
      shortfall: Math.max(0, proposal.quantity - remaining),
    },
    observedAtUtc:
      ctx.source.status === 'READABLE' ? (utc(ctx.source.observedAtUtc) ?? null) : null,
  };
}
