import { hashJson } from './canonicalize';
import { authorization, evaluate } from './evaluate';
import {
  allocationReceipt,
  approvalSnapshot,
  limitReasons,
  recordReasons,
  summarize,
} from './ledger';
import { reserveDeviation, validRegistry } from './registry';
import {
  type Command,
  type Context,
  type CreateCommand,
  type Deviation,
  type DomainResult,
  type InstallationRegistry,
  LIMITS,
  type Receipt,
  type Transition,
} from './types';
import {
  boundedText,
  bytes,
  digest,
  envelope,
  fail,
  immutable,
  integer,
  issueId,
  keys,
  normalizeLot,
  object,
  success,
  utc,
  uuid,
} from './validation';

const transport = ['operationId', 'expectedRevision', 'retryCount'];
function validTransport(c: {
  operationId?: unknown;
  expectedRevision?: unknown;
  retryCount?: unknown;
}): boolean {
  return (
    uuid(c.operationId) &&
    (c.expectedRevision === undefined || integer(c.expectedRevision)) &&
    (c.retryCount === undefined || integer(c.retryCount))
  );
}
function normalizeCommand(c: Command): DomainResult<Command> {
  if (!object(c) || !validTransport(c)) return fail('INVALID_INPUT');
  const extras: Record<string, string[]> = {
    APPROVE: ['reviewedEnvelopeDigest'],
    ALLOCATE: ['lot', 'quantity', 'partId', 'siteId'],
    SUSPEND: ['reason'],
    CLOSE: ['restorationIssueId', 'assertion', 'reviewedRestorationDigest'],
  };
  if (!Object.hasOwn(extras, c.type)) return fail('UNSUPPORTED_COMMAND');
  if (!keys(c, [...transport, 'type', ...(extras[c.type] ?? [])])) return fail('INVALID_INPUT');
  if (c.type === 'APPROVE' && !digest(c.reviewedEnvelopeDigest)) return fail('INVALID_INPUT');
  if (c.type === 'SUSPEND' && !boundedText(c.reason, 128)) return fail('INVALID_INPUT');
  if (
    c.type === 'CLOSE' &&
    (!boundedText(c.assertion, 128) ||
      !issueId(c.restorationIssueId) ||
      (c.reviewedRestorationDigest !== undefined && !digest(c.reviewedRestorationDigest)))
  )
    return fail('INVALID_INPUT');
  if (c.type === 'ALLOCATE') {
    const lot = normalizeLot(c.lot),
      part = normalizeLot(c.partId, 64),
      site = normalizeLot(c.siteId, 64);
    if (!lot.ok || !part.ok || !site.ok || !integer(c.quantity, 1, LIMITS.quantity))
      return fail('INVALID_INPUT');
    return success({
      ...c,
      operationId: c.operationId.toLowerCase(),
      lot: lot.value,
      partId: part.value,
      siteId: site.value,
    });
  }
  return success({ ...c, operationId: c.operationId.toLowerCase() });
}
export async function semanticDigest(
  deviationId: string,
  command: Command | CreateCommand,
): Promise<DomainResult<string>> {
  // Operation ID, actor, expected revision, policy revision and transport count are deliberately excluded.
  if (command.type === 'CREATE') {
    const e = envelope(command.envelope);
    if (!e.ok) return e;
    return hashJson(
      {
        deviationId: deviationId.toLowerCase(),
        type: 'CREATE',
        parentIssueId: command.parentIssueId,
        projectId: command.projectId,
        sourceIssueId: command.sourceIssueId,
        envelope: e.value,
        revisionLabel: command.revisionLabel,
        predecessor: command.predecessor
          ? { ...command.predecessor, deviationId: command.predecessor.deviationId.toLowerCase() }
          : null,
        syntheticDemo: command.syntheticDemo,
      },
      'lotlatch.operation.v1',
    );
  }
  const normalized = normalizeCommand(command);
  if (!normalized.ok) return normalized;
  const {
    operationId: _operationId,
    expectedRevision: _expectedRevision,
    retryCount: _retryCount,
    ...semantic
  } = normalized.value;
  return hashJson({ deviationId: deviationId.toLowerCase(), ...semantic }, 'lotlatch.operation.v1');
}
export async function review(record: Deviation, ctx: Context): Promise<DomainResult<string>> {
  const reasons = authorization(record, ctx, false, true);
  if (reasons.length) return fail(...reasons);
  if (ctx.edit !== 'GRANTED') return fail('EDIT_REQUIRED');
  const invalid = recordReasons(record);
  if (invalid.length) return fail(...invalid);
  if (record.lifecycle !== 'DRAFT' || ctx.source.status !== 'READABLE')
    return fail('INVALID_TRANSITION');
  return hashJson(approvalSnapshot(record, ctx.source.descriptionDigest), 'lotlatch.approval.v1');
}
function response(record: Deviation, receipt: Receipt, ctx: Context): Transition['response'] {
  if (
    (receipt.type === 'SUSPEND' || receipt.type === 'CLOSE') &&
    ctx.source.status !== 'READABLE'
  ) {
    return {
      type: receipt.type,
      operationId: receipt.operationId,
      deviationId: record.deviationId,
      parentIssueId: record.parentIssueId,
      actorAccountId: receipt.actorAccountId,
      atUtc: receipt.atUtc,
      sourceStatus: 'UNKNOWN',
    };
  }
  return receipt;
}
function finish(
  record: Deviation,
  next: Deviation,
  receipt: Receipt,
  ctx: Context,
  terminal: boolean,
): DomainResult<Transition> {
  const reasons = limitReasons(next.journal.length, bytes(next), bytes(record), terminal);
  if (reasons.length) return fail(...reasons);
  const invalid = recordReasons(next);
  if (invalid.length) return fail(...invalid);
  const summary = summarize(next);
  if (!summary.ok) return summary;
  return success(
    immutable({
      disposition: 'ACCEPTED',
      commit: {
        record: next,
        summary: summary.value,
        registry: null,
        conditions: {
          recordRevision: record.revision,
          policyRevision: ctx.policy.revision,
          registryRevision: null,
        },
      },
      response: response(next, receipt, ctx),
      currentEligibility: null,
    }),
  );
}
export async function apply(
  record: Deviation,
  command: Command,
  ctx: Context,
): Promise<DomainResult<Transition>> {
  const normalized = normalizeCommand(command);
  if (!normalized.ok) return normalized;
  const c = normalized.value,
    terminal = c.type === 'SUSPEND' || c.type === 'CLOSE';
  const access = authorization(record, ctx, terminal, c.type !== 'ALLOCATE');
  if (access.length) return fail(...access);
  if (ctx.edit !== 'GRANTED') return fail('EDIT_REQUIRED');
  const invalid = recordReasons(record);
  if (invalid.length) return fail(...invalid);
  const now = utc(ctx.nowUtc) ?? '';
  if (now < (record.journal.at(-1)?.atUtc ?? '')) return fail('INVALID_TIME');
  if (c.type === 'CLOSE') {
    const r = ctx.restoration;
    if (
      r?.status !== 'READABLE' ||
      r.issueId !== c.restorationIssueId ||
      !digest(r.descriptionDigest) ||
      r.canonicalizationVersion !== 1 ||
      !utc(r.observedAtUtc) ||
      (utc(r.observedAtUtc) ?? '') > now
    )
      return fail('RESTORATION_UNAVAILABLE');
  }
  const semantic = await semanticDigest(record.deviationId, c);
  if (!semantic.ok) return semantic;
  const old = record.journal.find((e) => e.operationId === c.operationId);
  if (old) {
    if (old.semanticDigest !== semantic.value) return fail('IDEMPOTENCY_CONFLICT');
    return success(
      immutable({
        disposition: 'REPLAY',
        commit: null,
        response: response(record, old, ctx),
        currentEligibility: c.type === 'ALLOCATE' ? evaluate(record, c, ctx) : null,
      }),
    );
  }
  if (c.expectedRevision !== undefined && c.expectedRevision !== record.revision) {
    // A second confirmed preview can lose its race to the same normalized lot.
    // Keep the conflict and explain why submitting again cannot help.
    if (c.type === 'ALLOCATE' && evaluate(record, c, ctx).reasons.includes('ALREADY_ALLOCATED'))
      return fail('ALREADY_ALLOCATED', 'VERSION_CONFLICT');
    return fail('VERSION_CONFLICT');
  }
  const common = {
    operationId: c.operationId,
    semanticDigest: semantic.value,
    deviationId: record.deviationId,
    actorAccountId: ctx.actorAccountId,
    atUtc: now,
    priorRevision: record.revision,
    revision: record.revision + 1,
    policyRevision: ctx.policy.revision,
  };
  let receipt: Receipt,
    lifecycle = record.lifecycle,
    allocatedUnits = record.allocatedUnits,
    approval = record.approval;
  if (c.type === 'ALLOCATE') {
    const decision = evaluate(record, c, ctx);
    if (!decision.eligible) return fail(...decision.reasons);
    if (ctx.source.status !== 'READABLE') return fail('SOURCE_UNAVAILABLE');
    allocatedUnits += c.quantity;
    const event = allocationReceipt(record, c, ctx, c.operationId, semantic.value);
    if (!event) return fail('SOURCE_UNAVAILABLE');
    receipt = event;
  } else if (c.type === 'APPROVE') {
    if (now >= record.envelope.expiresAtUtc) return fail('EXPIRED');
    const reviewed = await review(record, ctx);
    if (!reviewed.ok) return reviewed;
    if (reviewed.value !== c.reviewedEnvelopeDigest) return fail('REVIEW_REQUIRED');
    if (ctx.source.status !== 'READABLE') return fail('SOURCE_UNAVAILABLE');
    lifecycle = 'ACTIVE';
    receipt = {
      ...common,
      type: 'APPROVE',
      reviewedEnvelope: approvalSnapshot(record, ctx.source.descriptionDigest),
      canonicalizationVersion: 1,
      descriptionDigest: ctx.source.descriptionDigest,
      sourceObservedAtUtc: utc(ctx.source.observedAtUtc) ?? '',
      reviewedEnvelopeDigest: reviewed.value,
    };
    approval = receipt;
  } else if (c.type === 'SUSPEND') {
    if (record.lifecycle !== 'ACTIVE' && record.lifecycle !== 'DRAFT')
      return fail('INVALID_TRANSITION');
    lifecycle = 'SUSPENDED';
    receipt = { ...common, type: 'SUSPEND', reason: c.reason };
  } else {
    if (record.lifecycle === 'CLOSED' || ctx.restoration?.status !== 'READABLE')
      return fail('INVALID_TRANSITION');
    // Legacy UUIDs can replay above. A new closure must match the evidence the reviewer saw.
    if (c.reviewedRestorationDigest !== ctx.restoration.descriptionDigest)
      return fail('RESTORATION_CHANGED');
    lifecycle = 'CLOSED';
    receipt = {
      ...common,
      type: 'CLOSE',
      restorationIssueId: c.restorationIssueId,
      restorationDigest: ctx.restoration.descriptionDigest,
      restorationObservedAtUtc: utc(ctx.restoration.observedAtUtc) ?? '',
      assertion: c.assertion,
    };
  }
  return finish(
    record,
    {
      ...record,
      revision: record.revision + 1,
      lifecycle,
      allocatedUnits,
      approval,
      journal: [...record.journal, receipt],
    },
    receipt,
    ctx,
    terminal,
  );
}
export async function createDeviation(
  registry: InstallationRegistry,
  command: CreateCommand,
  ctx: Context,
  existing: Deviation | null = null,
  predecessor: Deviation | null = null,
): Promise<DomainResult<Transition>> {
  const c = command;
  if (
    !object(c) ||
    !keys(c, [
      ...transport,
      'type',
      'deviationId',
      'parentIssueId',
      'projectId',
      'sourceIssueId',
      'envelope',
      'revisionLabel',
      'predecessor',
      'syntheticDemo',
    ]) ||
    !validTransport(c) ||
    c.type !== 'CREATE' ||
    !uuid(c.deviationId) ||
    ![c.parentIssueId, c.projectId, c.sourceIssueId].every(issueId) ||
    !boundedText(c.revisionLabel, 64, true) ||
    typeof c.syntheticDemo !== 'boolean'
  )
    return fail('INVALID_INPUT');
  const e = envelope(c.envelope);
  if (!e.ok) return e;
  const access = authorization(c, ctx);
  if (access.length) return fail(...access);
  if (ctx.edit !== 'GRANTED') return fail('EDIT_REQUIRED');
  if (!validRegistry(registry) || !registry.projectIds.includes(c.projectId))
    return fail('POLICY_UNAVAILABLE');
  if (c.predecessor !== null) {
    if (
      !object(c.predecessor) ||
      !keys(c.predecessor, ['deviationId', 'justification']) ||
      !uuid(c.predecessor.deviationId) ||
      !boundedText(c.predecessor.justification, 128) ||
      !predecessor ||
      recordReasons(predecessor).length ||
      predecessor.deviationId !== c.predecessor.deviationId.toLowerCase() ||
      predecessor.deviationId === c.deviationId.toLowerCase() ||
      !['SUSPENDED', 'CLOSED'].includes(predecessor.lifecycle) ||
      authorization(predecessor, ctx).length
    )
      return fail('INVALID_TRANSITION');
  } else if (predecessor !== null) return fail('INVALID_INPUT');
  const semantic = await semanticDigest(c.deviationId, c);
  if (!semantic.ok) return semantic;
  if (existing) {
    const invalid = recordReasons(existing);
    if (invalid.length) return fail(...invalid);
    if (existing.deviationId !== c.deviationId.toLowerCase() || authorization(existing, ctx).length)
      return fail('PERMISSION_DENIED');
    const receipt = existing.journal.find((r) => r.operationId === c.operationId.toLowerCase());
    return receipt?.semanticDigest === semantic.value
      ? success(
          immutable({
            disposition: 'REPLAY',
            commit: null,
            response: receipt,
            currentEligibility: null,
          }),
        )
      : fail('IDEMPOTENCY_CONFLICT');
  }
  const reserved = reserveDeviation(registry, c.deviationId);
  if (!reserved.ok) return reserved;
  if (c.expectedRevision !== undefined && c.expectedRevision !== 0) return fail('VERSION_CONFLICT');
  const receipt: Receipt = {
    type: 'CREATE',
    operationId: c.operationId.toLowerCase(),
    semanticDigest: semantic.value,
    deviationId: c.deviationId.toLowerCase(),
    actorAccountId: ctx.actorAccountId,
    atUtc: utc(ctx.nowUtc) ?? '',
    priorRevision: 0,
    revision: 1,
    policyRevision: ctx.policy.revision,
  };
  const record: Deviation = {
    schemaVersion: 1,
    revision: 1,
    deviationId: c.deviationId.toLowerCase(),
    parentIssueId: c.parentIssueId,
    projectId: c.projectId,
    sourceIssueId: c.sourceIssueId,
    lifecycle: 'DRAFT',
    envelope: e.value,
    revisionLabel: c.revisionLabel,
    predecessor: c.predecessor
      ? { ...c.predecessor, deviationId: c.predecessor.deviationId.toLowerCase() }
      : null,
    syntheticDemo: c.syntheticDemo,
    approval: null,
    allocatedUnits: 0,
    journal: [receipt],
  };
  const invalid = recordReasons(record);
  if (invalid.length) return fail(...invalid);
  const limits = limitReasons(1, bytes(record), 0, false);
  if (limits.length) return fail(...limits);
  const summary = summarize(record);
  if (!summary.ok) return summary;
  return success(
    immutable({
      disposition: 'ACCEPTED',
      commit: {
        record,
        summary: summary.value,
        registry: reserved.value,
        conditions: {
          recordRevision: null,
          policyRevision: ctx.policy.revision,
          registryRevision: registry.revision,
        },
      },
      response: receipt,
      currentEligibility: null,
    }),
  );
}
