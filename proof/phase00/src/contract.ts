// Disposable development proof contracts. These are not the product domain model.
export const FIXTURE_KEY = 'phase00-state-v1';
export const SUMMARY_KEY = 'phase00-summary-v1';
export const PART = 'PHASE00-PART';
export const SITE = 'PHASE00-SITE';
export const CAP = 100;
export const MAX_EVENTS = 4;
export const MAX_BYTES = 4096;

export interface AllocationRequest {
  operationId: string;
  lot: string;
  quantity: number;
  expectedRevision?: number;
}

export interface Authorization {
  actorAccountId: string;
  parentIssueId: string;
  sourceIssueId: string;
  sourceObservedAtUtc: string;
}

export interface Receipt {
  operationId: string;
  semanticDigest: string;
  lot: string;
  quantity: number;
  actorAccountId: string;
  sourceObservedAtUtc: string;
  acceptedAtUtc: string;
  revision: number;
  allocatedUnits: number;
}

export interface ProofRecord {
  schemaVersion: 1;
  revision: number;
  quantityLimit: 100;
  allocatedUnits: number;
  ownerAccountId: string;
  parentIssueId: string;
  sourceIssueId: string;
  journal: Receipt[];
}

export interface ProofSummary {
  revision: number;
  quantityLimit: 100;
  allocatedUnits: number;
}

export interface Snapshot {
  state: ProofRecord;
  summary: ProofSummary;
}

export type AllocationResult =
  | {
      code: 'ACCEPTED' | 'REPLAY';
      receipt: Receipt;
      currentSourceObservedAtUtc: string;
      attempts: number;
    }
  | {
      code: 'IDEMPOTENCY_CONFLICT' | 'ALREADY_ALLOCATED' | 'CAPACITY_EXCEEDED' | 'JOURNAL_FULL';
      attempts: number;
    };

export interface ProofStore {
  readState(): Promise<ProofRecord | undefined>;
  readSummary(): Promise<ProofSummary | undefined>;
  // Implementations must write the state and summary in ONE conditional transaction.
  commit(expectedRevision: number | undefined, next: ProofRecord): Promise<void>;
}

export interface ConditionProof {
  status: 'LIVE_CONDITIONS_OBSERVED_REVIEW_REQUIRED';
  currentRevision: number;
  currentRevisionWriteAccepted: true;
  rejected: {
    predicate: 'NOT_EXISTS' | 'STALE_INTEGER_REVISION';
    code: string;
    httpStatus: number;
  }[];
  persistedUnchanged: true;
}

export type ProofApi = {
  'phase00.metadata': () => Promise<{
    appId: string;
    appVersion: string;
    environmentId: string;
    environmentType: string;
  }>;
  'phase00.initialize': () => Promise<{ code: 'CREATED' | 'EXISTS' }>;
  'phase00.snapshot': () => Promise<Snapshot>;
  'phase00.allocate': (input: AllocationRequest) => Promise<AllocationResult>;
  'phase00.deniedSource': () => Promise<{
    status: number;
    source: 'UNKNOWN';
    test: 'UNAVAILABLE_SOURCE_ONLY';
  }>;
  'phase00.conditions': () => Promise<ConditionProof>;
};
