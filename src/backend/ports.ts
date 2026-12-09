import type { Result } from '../domain/result';

// Narrow boundaries for later adapters, without implementing product policy now.
export interface ServerClock {
  now(): Date;
}

export interface DescriptionObservation {
  readonly issueId: string;
  readonly projectId: string;
  readonly description: unknown;
  readonly observedAtUtc: string;
}

export interface CurrentUserJiraGateway {
  readDescriptionAsCurrentUser(issueId: string): Promise<Result<DescriptionObservation>>;
  canEditIssueAsCurrentUser(issueId: string): Promise<Result<boolean>>;
}

// The verified CES adapter/ProofStore remains in proof/phase00/src. Product ledger,
// policy and registry contracts follow their domain model in Phases 02/03; do not
// introduce a generic persistence framework or unconditional write interface here.
