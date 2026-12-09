import { createHash } from 'node:crypto';
import {
  type AllocationRequest,
  type AllocationResult,
  type Authorization,
  CAP,
  FIXTURE_KEY,
  MAX_BYTES,
  MAX_EVENTS,
  PART,
  type ProofRecord,
  type ProofStore,
  type ProofSummary,
  SITE,
  type Snapshot,
} from './contract';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function parseRequest(value: unknown): AllocationRequest {
  if (typeof value !== 'object' || value === null || Array.isArray(value))
    throw new Error('INVALID_REQUEST');
  const v = value as Record<string, unknown>;
  if (
    Object.keys(v).some((k) => !['operationId', 'lot', 'quantity', 'expectedRevision'].includes(k))
  )
    throw new Error('INVALID_REQUEST');
  if (typeof v.operationId !== 'string' || !uuid.test(v.operationId))
    throw new Error('INVALID_OPERATION_ID');
  if (typeof v.lot !== 'string' || v.lot.length > 120) throw new Error('INVALID_LOT');
  const trimmed = v.lot.trim();
  // biome-ignore lint/suspicious/noControlCharactersInRegex: intentional full ASCII range; reject non-ASCII before case conversion.
  if (/[^\x00-\x7f]/.test(trimmed)) throw new Error('INVALID_LOT');
  const lot = trimmed.toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9._-]{0,39}$/.test(lot)) throw new Error('INVALID_LOT');
  if (
    typeof v.quantity !== 'number' ||
    !Number.isInteger(v.quantity) ||
    v.quantity < 1 ||
    v.quantity > 1_000_000
  )
    throw new Error('INVALID_QUANTITY');
  if (
    v.expectedRevision !== undefined &&
    (!Number.isInteger(v.expectedRevision) ||
      (v.expectedRevision as number) < 0 ||
      (v.expectedRevision as number) > MAX_EVENTS)
  )
    throw new Error('INVALID_REVISION');
  return {
    operationId: v.operationId.toLowerCase(),
    lot,
    quantity: v.quantity,
    ...(v.expectedRevision === undefined ? {} : { expectedRevision: v.expectedRevision as number }),
  };
}

export function semanticDigest(input: AllocationRequest): string {
  // Fixed, versioned tuple; excludes operation UUID, expected revision and retries.
  return createHash('sha256')
    .update(
      JSON.stringify([
        'phase00-v1',
        FIXTURE_KEY,
        'ALLOCATE',
        input.lot,
        input.quantity,
        PART,
        SITE,
      ]),
    )
    .digest('hex');
}

export function summaryOf(state: ProofRecord): ProofSummary {
  return { revision: state.revision, quantityLimit: CAP, allocatedUnits: state.allocatedUnits };
}

export function assertRecord(state: ProofRecord): void {
  if (
    state?.schemaVersion !== 1 ||
    state.quantityLimit !== CAP ||
    !Number.isInteger(state.revision) ||
    state.revision < 0 ||
    !Number.isInteger(state.allocatedUnits) ||
    state.allocatedUnits < 0 ||
    state.allocatedUnits > CAP ||
    !Array.isArray(state.journal) ||
    state.journal.length > MAX_EVENTS ||
    state.revision !== state.journal.length ||
    ![state.ownerAccountId, state.parentIssueId, state.sourceIssueId].every(
      (v) => typeof v === 'string' && v.length > 0 && v.length <= 128,
    )
  )
    throw new Error('CORRUPT_PROOF_STATE');
  let total = 0;
  for (const [index, event] of state.journal.entries()) {
    const input = parseRequest({
      operationId: event.operationId,
      lot: event.lot,
      quantity: event.quantity,
    });
    total += input.quantity;
    if (
      event.lot !== input.lot ||
      event.semanticDigest !== semanticDigest(input) ||
      event.revision !== index + 1 ||
      event.allocatedUnits !== total ||
      event.actorAccountId !== state.ownerAccountId ||
      !Number.isFinite(Date.parse(event.acceptedAtUtc)) ||
      !Number.isFinite(Date.parse(event.sourceObservedAtUtc))
    )
      throw new Error('CORRUPT_PROOF_STATE');
  }
  if (
    total !== state.allocatedUnits ||
    new Set(state.journal.map((e) => e.operationId)).size !== state.journal.length ||
    new Set(state.journal.map((e) => e.lot)).size !== state.journal.length ||
    Buffer.byteLength(JSON.stringify(state), 'utf8') > MAX_BYTES
  )
    throw new Error('CORRUPT_PROOF_STATE');
}

function assertBinding(state: ProofRecord, auth: Authorization): void {
  assertRecord(state);
  if (
    state.ownerAccountId !== auth.actorAccountId ||
    state.parentIssueId !== auth.parentIssueId ||
    state.sourceIssueId !== auth.sourceIssueId
  )
    throw new Error('PROOF_TARGET_MISMATCH');
}

export class ProofService {
  private store: ProofStore;
  private authorize: () => Promise<Authorization>;
  private now: () => string;
  constructor(
    store: ProofStore,
    authorize: () => Promise<Authorization>,
    now = () => new Date().toISOString(),
  ) {
    this.store = store;
    this.authorize = authorize;
    this.now = now;
  }

  async initialize(): Promise<{ code: 'CREATED' | 'EXISTS' }> {
    const auth = await this.authorize();
    const current = await this.store.readState();
    if (current) {
      assertBinding(current, auth);
      return { code: 'EXISTS' };
    }
    const state: ProofRecord = {
      schemaVersion: 1,
      revision: 0,
      quantityLimit: CAP,
      allocatedUnits: 0,
      ownerAccountId: auth.actorAccountId,
      parentIssueId: auth.parentIssueId,
      sourceIssueId: auth.sourceIssueId,
      journal: [],
    };
    assertRecord(state);
    try {
      await this.store.commit(undefined, state);
      return { code: 'CREATED' };
    } catch {
      // No assumed SDK error code. A fresh authorized read must prove a concurrent creation.
      const refreshedAuth = await this.authorize();
      const actual = await this.store.readState();
      if (!actual) throw new Error('STORAGE_UNAVAILABLE');
      assertBinding(actual, refreshedAuth);
      return { code: 'EXISTS' };
    }
  }

  async snapshot(): Promise<Snapshot> {
    // Separate entity gets can straddle a commit. Retry until the revision is stable.
    for (let attempt = 0; attempt <= 2; attempt++) {
      const auth = await this.authorize();
      const state = await this.store.readState();
      if (!state) throw new Error('PROOF_NOT_INITIALIZED');
      assertBinding(state, auth);
      const summary = await this.store.readSummary();
      const after = await this.store.readState();
      if (!after || after.revision !== state.revision) continue;
      const expected = summaryOf(state);
      if (
        !summary ||
        summary.revision !== expected.revision ||
        summary.quantityLimit !== expected.quantityLimit ||
        summary.allocatedUnits !== expected.allocatedUnits
      )
        throw new Error('PROJECTION_MISMATCH');
      return { state, summary };
    }
    throw new Error('SNAPSHOT_BUSY');
  }

  async allocate(value: unknown): Promise<AllocationResult> {
    const input = parseRequest(value);
    const digest = semanticDigest(input);
    for (let attempt = 0; attempt <= 2; attempt++) {
      const auth = await this.authorize();
      const state = await this.store.readState();
      if (!state) throw new Error('PROOF_NOT_INITIALIZED');
      assertBinding(state, auth);
      const existing = state.journal.find((e) => e.operationId === input.operationId);
      if (existing) {
        if (existing.semanticDigest !== digest)
          return { code: 'IDEMPOTENCY_CONFLICT', attempts: attempt + 1 };
        return {
          code: 'REPLAY',
          receipt: existing,
          currentSourceObservedAtUtc: auth.sourceObservedAtUtc,
          attempts: attempt + 1,
        };
      }
      if (state.journal.some((e) => e.lot === input.lot))
        return { code: 'ALREADY_ALLOCATED', attempts: attempt + 1 };
      if (state.allocatedUnits + input.quantity > CAP)
        return { code: 'CAPACITY_EXCEEDED', attempts: attempt + 1 };
      if (state.journal.length >= MAX_EVENTS)
        return { code: 'JOURNAL_FULL', attempts: attempt + 1 };
      const receipt = {
        operationId: input.operationId,
        semanticDigest: digest,
        lot: input.lot,
        quantity: input.quantity,
        actorAccountId: auth.actorAccountId,
        sourceObservedAtUtc: auth.sourceObservedAtUtc,
        acceptedAtUtc: this.now(),
        revision: state.revision + 1,
        allocatedUnits: state.allocatedUnits + input.quantity,
      };
      const next: ProofRecord = {
        ...state,
        revision: receipt.revision,
        allocatedUnits: receipt.allocatedUnits,
        journal: [...state.journal, receipt],
      };
      assertRecord(next);
      try {
        await this.store.commit(state.revision, next);
        return {
          code: 'ACCEPTED',
          receipt,
          currentSourceObservedAtUtc: auth.sourceObservedAtUtc,
          attempts: attempt + 1,
        };
      } catch {
        // Handles conflicts and a lost acknowledgement without treating every error as CAS failure.
        // Permission is checked again before examining or returning any committed receipt.
        const refreshedAuth = await this.authorize();
        const actual = await this.store.readState();
        if (!actual) throw new Error('STORAGE_UNAVAILABLE');
        assertBinding(actual, refreshedAuth);
        if (actual.revision <= state.revision) throw new Error('STORAGE_UNAVAILABLE');
      }
    }
    throw new Error('RETRY_LIMIT');
  }
}
