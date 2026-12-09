import { isDeepStrictEqual } from 'node:util';
import type { Authorization, ConditionProof, ProofStore } from './contract';
import { ProofService } from './service';

// Positive and negative controls use the identical, already-authorized value.
// In this isolated fixture every attempt proposes the same snapshot value,
// adding no allocation, event, revision or new record. No reset is requested.
export async function verifyStoredConditions(
  store: ProofStore,
  authorize: () => Promise<Authorization>,
): Promise<ConditionProof> {
  const service = new ProofService(store, authorize);
  const before = await service.snapshot();
  if (before.state.revision < 1) throw new Error('CONDITION_PROOF_REQUIRES_COMMITTED_FIXTURE');

  await store.commit(before.state.revision, before.state);
  const rejected: ConditionProof['rejected'] = [];
  const predicates = [
    { predicate: 'NOT_EXISTS' as const, expected: undefined },
    { predicate: 'STALE_INTEGER_REVISION' as const, expected: before.state.revision - 1 },
  ];
  for (const { predicate, expected } of predicates) {
    // Each snapshot rechecks operator/target/source authorization and binding.
    const current = await service.snapshot();
    if (!isDeepStrictEqual(current, before)) throw new Error('CONDITION_PROOF_STORAGE_CHANGED');
    let rejection: { code: string; httpStatus: number } | undefined;
    try {
      await store.commit(expected, current.state);
    } catch (error) {
      const failure = error as { code?: unknown; responseDetails?: { status?: unknown } };
      const code = failure?.code;
      const httpStatus = failure?.responseDetails?.status;
      if (
        typeof code !== 'string' ||
        !/^[A-Za-z0-9_.-]{1,80}$/.test(code) ||
        (httpStatus !== 400 && httpStatus !== 409)
      ) {
        const safeCode =
          typeof code === 'string' && /^[A-Za-z0-9_.-]{1,80}$/.test(code) ? code : 'UNCLASSIFIED';
        const safeStatus =
          typeof httpStatus === 'number' && Number.isInteger(httpStatus) ? httpStatus : 0;
        throw new Error(`CONDITIONAL_REJECTION_UNCLASSIFIED:${safeStatus}:${safeCode}`);
      }
      // Report the actual SDK/provider code; never manufacture a conflict code
      // or expose raw context, request bodies, headers or error messages.
      rejection = { code, httpStatus };
    }
    if (!rejection) throw new Error('CONDITION_DID_NOT_REJECT');
    rejected.push({ predicate, ...rejection });
  }
  const after = await service.snapshot();
  if (!isDeepStrictEqual(after, before)) throw new Error('CONDITION_PROOF_STORAGE_CHANGED');
  return {
    status: 'LIVE_CONDITIONS_OBSERVED_REVIEW_REQUIRED',
    currentRevision: before.state.revision,
    currentRevisionWriteAccepted: true,
    rejected,
    persistedUnchanged: true,
  };
}
