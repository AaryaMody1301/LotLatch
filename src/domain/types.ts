// Domain observations are supplied by trusted server adapters, never browser authority.
export const LIMITS = {
  quantity: 1_000_000,
  events: 50,
  ordinaryEvents: 48,
  bytes: 32 * 1024,
  ordinaryBytes: 30 * 1024,
  terminalIncrement: 1024,
  summaryBytes: 1024,
  deviations: 10,
  projects: 10,
  reviewers: 10,
  observationMs: 12_000,
} as const;
export type Reason =
  | 'INVALID_INPUT'
  | 'INVALID_TIME'
  | 'INVALID_RECORD'
  | 'UNSUPPORTED_COMMAND'
  | 'PARENT_UNAVAILABLE'
  | 'SOURCE_UNAVAILABLE'
  | 'PERMISSION_DENIED'
  | 'EDIT_REQUIRED'
  | 'REVIEWER_REQUIRED'
  | 'POLICY_UNAVAILABLE'
  | 'SCOPE_MISMATCH'
  | 'NOT_APPROVED'
  | 'NOT_STARTED'
  | 'EXPIRED'
  | 'SOURCE_CHANGED'
  | 'SUSPENDED'
  | 'CLOSED'
  | 'INSUFFICIENT_ALLOWANCE'
  | 'ALREADY_ALLOCATED'
  | 'IDEMPOTENCY_CONFLICT'
  | 'VERSION_CONFLICT'
  | 'JOURNAL_FULL'
  | 'RECORD_TOO_LARGE'
  | 'TERMINAL_TOO_LARGE'
  | 'SUMMARY_TOO_LARGE'
  | 'RESTORATION_UNAVAILABLE'
  | 'RESTORATION_CHANGED'
  | 'REVIEW_REQUIRED'
  | 'INVALID_TRANSITION'
  | 'DEVIATION_CAPACITY'
  | 'PROJECT_CAPACITY'
  | 'ALREADY_EXISTS';
export type DomainResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly reasons: readonly Reason[] };
export type Permission = 'GRANTED' | 'DENIED' | 'UNKNOWN';
export type Evidence =
  | {
      readonly status: 'READABLE';
      readonly issueId: string;
      readonly descriptionDigest: string;
      readonly observedAtUtc: string;
      readonly canonicalizationVersion: 1;
    }
  | { readonly status: 'UNKNOWN' | 'DENIED' };
export interface ProjectPolicy {
  readonly schemaVersion: 1;
  readonly revision: number;
  readonly projectId: string;
  readonly reviewerAccountIds: readonly string[];
}
export interface Context {
  readonly actorAccountId: string;
  readonly nowUtc: string;
  readonly policy: ProjectPolicy;
  readonly parent:
    | { readonly status: 'READABLE'; readonly issueId: string; readonly projectId: string }
    | { readonly status: 'UNKNOWN' | 'DENIED' };
  readonly edit: Permission;
  readonly source: Evidence;
  readonly restoration?: Evidence;
}
export interface Envelope {
  readonly partId: string;
  readonly siteId: string;
  readonly unit: 'UNIT';
  readonly quantityLimit: number;
  readonly startsAtUtc: string;
  readonly expiresAtUtc: string;
}
export interface Transport {
  readonly operationId: string;
  readonly expectedRevision?: number;
  readonly retryCount?: number;
}
export interface Proposal {
  readonly lot: string;
  readonly quantity: number;
  readonly partId: string;
  readonly siteId: string;
}
export type Command = Transport &
  (
    | { readonly type: 'APPROVE'; readonly reviewedEnvelopeDigest: string }
    | ({ readonly type: 'ALLOCATE' } & Proposal)
    | { readonly type: 'SUSPEND'; readonly reason: string }
    | {
        readonly type: 'CLOSE';
        readonly restorationIssueId: string;
        readonly assertion: string;
        // Legacy accepted commands predate this field. Required for every new closure.
        readonly reviewedRestorationDigest?: string;
      }
  );
export interface CreateCommand extends Transport {
  readonly type: 'CREATE';
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly projectId: string;
  readonly sourceIssueId: string;
  readonly envelope: Envelope;
  readonly revisionLabel: string;
  readonly predecessor: { readonly deviationId: string; readonly justification: string } | null;
  readonly syntheticDemo: boolean;
}
export interface ApprovalSnapshot {
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly projectId: string;
  readonly sourceIssueId: string;
  readonly envelope: Envelope;
  readonly revisionLabel: string;
  readonly predecessor: CreateCommand['predecessor'];
  readonly descriptionDigest: string;
  readonly canonicalizationVersion: 1;
}
interface ReceiptBase {
  readonly operationId: string;
  readonly semanticDigest: string;
  readonly deviationId: string;
  readonly actorAccountId: string;
  readonly atUtc: string;
  readonly priorRevision: number;
  readonly revision: number;
  readonly policyRevision: number;
}
export type Receipt = ReceiptBase &
  (
    | { readonly type: 'CREATE' }
    | {
        readonly type: 'APPROVE';
        readonly reviewedEnvelope: ApprovalSnapshot;
        readonly canonicalizationVersion: 1;
        readonly descriptionDigest: string;
        readonly sourceObservedAtUtc: string;
        readonly reviewedEnvelopeDigest: string;
      }
    | {
        readonly type: 'ALLOCATE';
        readonly lot: string;
        readonly quantity: number;
        readonly partId: string;
        readonly siteId: string;
        readonly allocatedBefore: number;
        readonly allocatedAfter: number;
        readonly descriptionDigest: string;
        readonly sourceObservedAtUtc: string;
      }
    | { readonly type: 'SUSPEND'; readonly reason: string }
    | {
        readonly type: 'CLOSE';
        readonly restorationIssueId: string;
        readonly restorationDigest: string;
        readonly restorationObservedAtUtc: string;
        readonly assertion: string;
      }
  );
export interface Deviation {
  readonly schemaVersion: 1;
  readonly revision: number;
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly projectId: string;
  readonly sourceIssueId: string;
  readonly lifecycle: 'DRAFT' | 'ACTIVE' | 'SUSPENDED' | 'CLOSED';
  readonly envelope: Envelope;
  readonly revisionLabel: string;
  readonly predecessor: CreateCommand['predecessor'];
  readonly syntheticDemo: boolean;
  readonly approval: Extract<Receipt, { type: 'APPROVE' }> | null;
  readonly allocatedUnits: number;
  readonly journal: readonly Receipt[];
}
export interface Summary {
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly projectId: string;
  readonly revision: number;
  readonly lifecycle: Deviation['lifecycle'];
  readonly quantityLimit: number;
  readonly allocatedUnits: number;
  readonly startsAtUtc: string;
  readonly expiresAtUtc: string;
}
export interface InstallationRegistry {
  readonly schemaVersion: 1;
  readonly revision: number;
  readonly deviationCount: number;
  readonly projectPolicyCount: number;
  readonly deviationIds: readonly string[];
  readonly projectIds: readonly string[];
}
export interface Evaluation {
  readonly eligible: boolean;
  readonly reasons: readonly Reason[];
  readonly quantity: {
    readonly limit: number;
    readonly allocated: number;
    readonly remaining: number;
    readonly requested: number;
    readonly shortfall: number;
  } | null;
  readonly observedAtUtc: string | null;
}
export interface RedactedTerminalReceipt {
  readonly type: 'SUSPEND' | 'CLOSE';
  readonly operationId: string;
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly actorAccountId: string;
  readonly atUtc: string;
  readonly sourceStatus: 'UNKNOWN';
}
// INTERNAL plan, never an API response: Phase03 must commit all writes/conditions atomically.
export interface CommitPlan {
  readonly record: Deviation;
  readonly summary: Summary;
  readonly registry: InstallationRegistry | null;
  readonly conditions: {
    readonly recordRevision: number | null;
    readonly policyRevision: number;
    readonly registryRevision: number | null;
  };
}
export interface Transition {
  readonly disposition: 'ACCEPTED' | 'REPLAY';
  readonly commit: CommitPlan | null;
  readonly response: Receipt | RedactedTerminalReceipt;
  readonly currentEligibility: Evaluation | null;
}
