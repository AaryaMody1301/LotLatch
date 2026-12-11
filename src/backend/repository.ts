import { Filter, FilterConditions, kvs } from '@forge/kvs';
import { recordReasons, summarize, validPolicy } from '../domain/ledger';
import { emptyRegistry, validRegistry } from '../domain/registry';
import type {
  CommitPlan,
  Deviation,
  InstallationRegistry,
  ProjectPolicy,
  Summary,
} from '../domain/types';
import { bytes, integer, issueId, uuid } from '../domain/validation';
import { BackendFault } from './errors';

export const ENTITIES = {
  registry: 'lotlatch-registry',
  policy: 'lotlatch-policy',
  record: 'lotlatch-deviation',
  summary: 'lotlatch-summary',
  demo: 'lotlatch-demo',
  control: 'lotlatch-control',
} as const;
export const registryKey = 'registry:installation-v1';
export const recordKey = (id: string) => `deviation:${id.toLowerCase()}`;
export const summaryKey = (id: string) => `summary:${id.toLowerCase()}`;
export const policyKey = (id: string) => `policy:${id}`;
export const revision = (expected: number | null) =>
  new Filter<{ revision: number }>().and(
    'revision',
    expected === null ? FilterConditions.notExists() : FilterConditions.equalTo(expected),
  );
export type CesClient = Pick<typeof kvs, 'entity' | 'transact'>;
export type SummaryEntity = Summary & {
  readonly sourceIssueId: string;
  readonly restorationIssueId: string | null;
};
type StoredDeviation = Omit<Deviation, 'approval' | 'predecessor' | 'revisionLabel'> & {
  readonly approval?: NonNullable<Deviation['approval']>;
  readonly predecessor?: NonNullable<Deviation['predecessor']>;
  readonly revisionLabel?: string;
};
type StoredSummary = Omit<SummaryEntity, 'restorationIssueId'> & {
  readonly restorationIssueId?: string;
};
export interface RepositoryPort {
  registry(): Promise<InstallationRegistry>;
  policy(projectId: string): Promise<ProjectPolicy | null>;
  record(id: string): Promise<Deviation | null>;
  summary(id: string): Promise<SummaryEntity | null>;
  commit(plan: CommitPlan): Promise<'COMMITTED' | 'CONFLICT'>;
  configure(
    policy: ProjectPolicy,
    registry: InstallationRegistry,
    expectedPolicy: number | null,
    expectedRegistry: number,
  ): Promise<'COMMITTED' | 'CONFLICT'>;
}

export class Repository implements RepositoryPort {
  readonly store: CesClient;
  constructor(store: CesClient = kvs) {
    this.store = store;
  }

  async registry(): Promise<InstallationRegistry> {
    const r = await this.store.entity<InstallationRegistry>(ENTITIES.registry).get(registryKey);
    if (r === undefined) return emptyRegistry();
    if (!validRegistry(r)) throw new BackendFault('INVALID_RECORD');
    return r;
  }
  async policy(projectId: string): Promise<ProjectPolicy | null> {
    if (!issueId(projectId)) throw new BackendFault('INVALID_INPUT');
    const p = await this.store.entity<ProjectPolicy>(ENTITIES.policy).get(policyKey(projectId));
    if (p === undefined) return null;
    if (!validPolicy(p) || p.projectId !== projectId) throw new BackendFault('INVALID_RECORD');
    return p;
  }
  async record(id: string): Promise<Deviation | null> {
    if (!uuid(id)) throw new BackendFault('INVALID_INPUT');
    const stored = await this.store.entity<StoredDeviation>(ENTITIES.record).get(recordKey(id));
    if (stored === undefined) return null;
    const r: Deviation = {
      ...stored,
      approval: stored.approval ?? null,
      predecessor: stored.predecessor ?? null,
      revisionLabel: stored.revisionLabel ?? '',
    };
    if (r.deviationId !== id.toLowerCase() || recordReasons(r).length || bytes(r) > 32768)
      throw new BackendFault('INVALID_RECORD');
    return r;
  }
  async summary(id: string): Promise<SummaryEntity | null> {
    if (!uuid(id)) throw new BackendFault('INVALID_INPUT');
    const stored = await this.store.entity<StoredSummary>(ENTITIES.summary).get(summaryKey(id));
    if (stored === undefined) return null;
    const s: SummaryEntity = { ...stored, restorationIssueId: stored.restorationIssueId ?? null };
    if (
      s.deviationId !== id.toLowerCase() ||
      !integer(s.revision, 1) ||
      !issueId(s.parentIssueId) ||
      !issueId(s.projectId) ||
      !issueId(s.sourceIssueId) ||
      (s.restorationIssueId !== null && !issueId(s.restorationIssueId)) ||
      bytes(s) > 1024
    )
      throw new BackendFault('INVALID_RECORD');
    return s;
  }
  async execute(transaction: ReturnType<CesClient['transact']>): Promise<'COMMITTED' | 'CONFLICT'> {
    try {
      await transaction.execute();
      return 'COMMITTED';
    } catch (error) {
      const e = error as { code?: unknown; responseDetails?: { status?: unknown } };
      if (e?.code === 'CONDITIONAL_CHECK_FAILED' && e.responseDetails?.status === 400)
        return 'CONFLICT';
      console.warn('CES_COMMIT_UNCERTAIN', {
        code:
          typeof e?.code === 'string' && /^[A-Z0-9_]{1,64}$/.test(e.code) ? e.code : 'UNCLASSIFIED',
        status: typeof e?.responseDetails?.status === 'number' ? e.responseDetails.status : 0,
      });
      // A transport/server error can follow a real commit. Caller must retain UUID.
      throw new BackendFault('OUTCOME_UNKNOWN');
    }
  }
  async commit(plan: CommitPlan): Promise<'COMMITTED' | 'CONFLICT'> {
    const { record: r, conditions: c } = plan;
    const calculated = summarize(r);
    if (
      !calculated.ok ||
      recordReasons(r).length ||
      JSON.stringify(calculated.value) !== JSON.stringify(plan.summary) ||
      bytes(r) > 32768
    )
      throw new BackendFault('INVALID_RECORD');
    const closed = r.journal.find((e) => e.type === 'CLOSE');
    const s: SummaryEntity = {
      ...plan.summary,
      sourceIssueId: r.sourceIssueId,
      restorationIssueId: closed?.type === 'CLOSE' ? closed.restorationIssueId : null,
    };
    if (bytes(s) > 1024) throw new BackendFault('SUMMARY_TOO_LARGE');
    // CES any accepts scalar/object/array values, not a top-level null; typed strings cannot be empty.
    // Omit absent optional attributes physically and restore their domain values on strict reads.
    // Domain byte bounds include the omitted fields and are therefore conservative for physical bytes.
    const { approval, predecessor, revisionLabel, ...base } = r;
    const storedRecord: StoredDeviation = {
      ...base,
      ...(approval ? { approval } : {}),
      ...(predecessor ? { predecessor } : {}),
      ...(revisionLabel ? { revisionLabel } : {}),
    };
    const { restorationIssueId, ...summaryBase } = s;
    const storedSummary: StoredSummary = {
      ...summaryBase,
      ...(restorationIssueId ? { restorationIssueId } : {}),
    };
    const tx = this.store
      .transact()
      .set(recordKey(r.deviationId), storedRecord, {
        entityName: ENTITIES.record,
        conditions: revision(c.recordRevision),
      })
      .set(summaryKey(r.deviationId), storedSummary, {
        entityName: ENTITIES.summary,
        conditions: revision(c.recordRevision),
      })
      .check(policyKey(r.projectId), {
        entityName: ENTITIES.policy,
        conditions: revision(c.policyRevision),
      });
    if (plan.registry) {
      if (!validRegistry(plan.registry) || c.registryRevision === null)
        throw new BackendFault('INVALID_RECORD');
      tx.set(registryKey, plan.registry, {
        entityName: ENTITIES.registry,
        conditions: revision(c.registryRevision === 0 ? null : c.registryRevision),
      });
    }
    return this.execute(tx);
  }
  async configure(
    p: ProjectPolicy,
    r: InstallationRegistry,
    expectedPolicy: number | null,
    expectedRegistry: number,
  ) {
    if (!validPolicy(p) || !validRegistry(r)) throw new BackendFault('INVALID_RECORD');
    const tx = this.store.transact().set(policyKey(p.projectId), p, {
      entityName: ENTITIES.policy,
      conditions: revision(expectedPolicy),
    });
    if (expectedPolicy === null)
      tx.set(registryKey, r, {
        entityName: ENTITIES.registry,
        conditions: revision(expectedRegistry === 0 ? null : expectedRegistry),
      });
    return this.execute(tx);
  }
}
