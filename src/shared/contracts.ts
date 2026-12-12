import type { Result } from '../domain/result';
import type {
  Command,
  CreateCommand,
  Deviation,
  Evaluation,
  Evidence,
  ProjectPolicy,
  Reason,
  Summary,
  Transition,
} from '../domain/types';

export type BackendCode =
  | Reason
  | 'PLATFORM_UNAVAILABLE'
  | 'RATE_LIMITED'
  | 'OUTCOME_UNKNOWN'
  | 'CONFIGURATION_REQUIRED';
export type ApiResult<T> =
  | { readonly ok: true; readonly value: T }
  | {
      readonly ok: false;
      readonly reasons: readonly BackendCode[];
      readonly retryAfterMs?: number;
    };
// Produced together from one authorized record and one server observation.
export interface AllocationPreview extends Evaluation {
  readonly evaluatedAtUtc: string;
  readonly revision: number;
  readonly descriptionDigest: string;
}
export interface View {
  readonly record: Deviation;
  readonly source: Evidence;
  readonly observedAtUtc: string;
}
export interface Mutation {
  readonly disposition: Transition['disposition'];
  readonly receipt: Transition['response'];
  readonly currentEligibility: Evaluation | null;
}
export interface IdRequest {
  readonly deviationId: string;
}
export interface ConfigureRequest {
  readonly projectId: string;
  readonly reviewerAccountIds: readonly string[];
  readonly expectedRevision: number | null;
}
export interface OperationRequest<T extends Command['type']> extends IdRequest {
  readonly command: Extract<Command, { type: T }>;
}

// No actor, role, tenant, permission or evidence assertion comes from the browser.
export type FoundationStatusRequest = Record<string, never>;

export interface FoundationStatus {
  readonly stage: 'FOUNDATION';
  readonly allocationAvailable: false;
}

// Shared by the official makeResolver / makeInvoke pair. Validate input at runtime too.
export type Definitions = {
  'workspace.projects': (
    request: Record<string, never>,
  ) => Promise<ApiResult<readonly import('./workspace').ProjectRef[]>>;
  'workspace.open': (request: {
    readonly project: string;
  }) => Promise<ApiResult<import('./workspace').Workspace>>;
  'workspace.catalog': (request: {
    readonly projectId: string;
    readonly parentIssueId?: string;
  }) => Promise<ApiResult<import('./workspace').Catalog>>;
  'workspace.detail': (
    request: IdRequest,
  ) => Promise<ApiResult<import('./workspace').Detail | import('./workspace').ProtectiveDetail>>;
  'workspace.source': (request: {
    readonly reference: string;
    readonly projectId: string;
  }) => Promise<ApiResult<import('./workspace').SourceObservation>>;
  'workspace.parent': (request: {
    readonly reference: string;
    readonly projectId: string;
  }) => Promise<
    ApiResult<{
      readonly issue: import('./workspace').IssueRef;
      readonly edit: import('../domain/types').Permission;
    }>
  >;
  'demo.preview': (request: { readonly projectId: string }) => Promise<
    ApiResult<{
      readonly project: import('./workspace').ProjectRef;
      readonly plan: string;
      readonly confirmation: string;
      readonly state: import('./demo').DemoState | null;
    }>
  >;
  'demo.step': (request: {
    readonly projectId: string;
    readonly confirmation: string;
  }) => Promise<ApiResult<import('./demo').DemoState>>;
  'phase03.ackLoss': (request: Record<string, never>) => Promise<ApiResult<Mutation>>;
  'phase03.negative': (
    request: Record<string, never>,
  ) => Promise<
    ApiResult<{ readonly sourceStatus: 'UNKNOWN' | 'DENIED'; readonly httpStatus: number }>
  >;
  'phase03.preview': (request: Record<string, never>) => Promise<
    ApiResult<{
      readonly project: { id: string; key: string };
      readonly plan: string;
      readonly confirmation: string;
      readonly state: import('./demo').DemoState | null;
    }>
  >;
  'phase03.seed': (request: {
    readonly confirmation: string;
  }) => Promise<ApiResult<import('./demo').DemoState>>;
  'phase03.change': (request: {
    readonly role: 'source' | 'otherSource';
    readonly mode: 'CHANGED' | 'UNAVAILABLE';
  }) => Promise<ApiResult<{ readonly mode: string; readonly observedEvidence: Evidence }>>;
  'phase03.control': (request: {
    readonly action: 'STEP' | 'RACE_A' | 'RACE_B' | 'OBSERVE';
  }) => Promise<
    ApiResult<{
      readonly evidenceLevel: 'LIVE_CES_SYNTHETIC_PROJECT_OBSERVATIONS';
      readonly configured: number;
      readonly registryRevision: number;
      readonly result: string;
    }>
  >;
  'phase03.predicate': (request: {
    readonly action: 'STALE_POLICY' | 'NOT_EXISTS';
  }) => Promise<
    ApiResult<{ readonly predicate: string; readonly result: string; readonly unchanged: boolean }>
  >;
  'phase03.consistency': (request: IdRequest) => Promise<
    ApiResult<{
      readonly summaryMatches: boolean;
      readonly allocated: number;
      readonly revision: number;
      readonly journalEvents: number;
    }>
  >;
  'phase03.closedSlot': (
    request: OperationRequest<'CLOSE'>,
  ) => Promise<ApiResult<{ readonly retained: boolean }>>;
  'foundation.status': (request: FoundationStatusRequest) => Promise<Result<FoundationStatus>>;
  'deviation.view': (request: IdRequest) => Promise<ApiResult<View>>;
  'deviation.list': (request: {
    readonly projectId: string;
  }) => Promise<
    ApiResult<{ readonly visible: readonly Summary[]; readonly observedAtUtc: string }>
  >;
  'project.configure': (request: ConfigureRequest) => Promise<ApiResult<ProjectPolicy>>;
  'deviation.create': (request: CreateCommand) => Promise<ApiResult<Mutation>>;
  'deviation.review': (
    request: IdRequest,
  ) => Promise<ApiResult<{ readonly reviewedEnvelopeDigest: string; readonly source: Evidence }>>;
  'deviation.preview': (
    request: IdRequest & { readonly proposal: import('../domain/types').Proposal },
  ) => Promise<ApiResult<AllocationPreview>>;
  'deviation.approve': (request: OperationRequest<'APPROVE'>) => Promise<ApiResult<Mutation>>;
  'deviation.allocate': (request: OperationRequest<'ALLOCATE'>) => Promise<ApiResult<Mutation>>;
  'deviation.suspend': (request: OperationRequest<'SUSPEND'>) => Promise<ApiResult<Mutation>>;
  'deviation.close': (request: OperationRequest<'CLOSE'>) => Promise<ApiResult<Mutation>>;
};
