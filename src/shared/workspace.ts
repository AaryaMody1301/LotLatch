import type {
  Deviation,
  Evaluation,
  Evidence,
  Permission,
  ProjectPolicy,
  Summary,
} from '../domain/types';

export interface ProjectRef {
  readonly id: string;
  readonly key: string;
}
export interface IssueRef {
  readonly id: string;
  readonly key: string;
  readonly projectId: string;
}
export interface SourceObservation {
  readonly issue: IssueRef;
  readonly evidence: Extract<Evidence, { status: 'READABLE' }>;
  readonly document: unknown;
}
export interface Workspace {
  readonly project: ProjectRef;
  readonly actorAccountId: string;
  readonly administrator: Permission;
  readonly reviewer: boolean;
  readonly configured: boolean;
  // Reviewer identities and installation capacity are returned only to verified administrators.
  readonly settings: {
    readonly policy: ProjectPolicy | null;
    readonly recordsFull: boolean;
    readonly projectsFull: boolean;
  } | null;
}
export type CatalogEntry =
  | {
      readonly kind: 'VISIBLE';
      readonly summary: Summary;
      readonly parentKey: string;
      readonly partId: string;
      readonly siteId: string;
    }
  | {
      readonly kind: 'PROTECTIVE';
      readonly deviationId: string;
      readonly parentIssueId: string;
      readonly parentKey: string;
      readonly sourceStatus: 'UNKNOWN';
    };
export interface Catalog {
  readonly entries: readonly CatalogEntry[];
  readonly observedAtUtc: string;
}
export interface Detail {
  readonly record: Deviation;
  readonly parentKey: string;
  readonly source: SourceObservation;
  readonly evaluation: Evaluation;
  readonly observedAtUtc: string;
  readonly actorAccountId: string;
  readonly edit: Permission;
  readonly reviewer: boolean;
  readonly reviewedEnvelopeDigest: string | null;
}
export interface ProtectiveDetail {
  readonly deviationId: string;
  readonly parentIssueId: string;
  readonly parentKey: string;
  readonly sourceStatus: 'UNKNOWN';
  readonly observedAtUtc: string;
}
