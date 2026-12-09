import { Filter, FilterConditions, kvs } from '@forge/kvs';
import {
  FIXTURE_KEY,
  type ProofRecord,
  type ProofStore,
  type ProofSummary,
  SUMMARY_KEY,
} from './contract';
import { assertRecord, summaryOf } from './service';

export class ForgeProofStore implements ProofStore {
  async readState(): Promise<ProofRecord | undefined> {
    return kvs.entity<ProofRecord>('phase00-proof').get(FIXTURE_KEY);
  }
  async readSummary(): Promise<ProofSummary | undefined> {
    return kvs.entity<ProofSummary>('phase00-summary').get(SUMMARY_KEY);
  }
  async commit(expectedRevision: number | undefined, next: ProofRecord): Promise<void> {
    assertRecord(next);
    const condition = new Filter<ProofRecord>().and(
      'revision',
      expectedRevision === undefined
        ? FilterConditions.notExists()
        : FilterConditions.equalTo(expectedRevision),
    );
    const tx = kvs
      .transact()
      .set(FIXTURE_KEY, next, { entityName: 'phase00-proof', conditions: condition });
    // Distinct keys meet the transaction's unique-key restriction.
    if (expectedRevision === undefined) {
      tx.set(SUMMARY_KEY, summaryOf(next), {
        entityName: 'phase00-summary',
        conditions: new Filter<ProofSummary>().and('revision', FilterConditions.notExists()),
      });
    } else {
      tx.set(SUMMARY_KEY, summaryOf(next), { entityName: 'phase00-summary' });
    }
    await tx.execute();
  }
}
