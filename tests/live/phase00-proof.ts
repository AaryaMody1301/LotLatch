// Run through real @forge/bridge invocations in installed Jira. Never run with mocks and call it live.
import type {
  AllocationRequest,
  AllocationResult,
  ProofApi,
  Snapshot,
} from '../../proof/phase00/src/contract';

export interface LiveClient {
  metadata: ProofApi['phase00.metadata'];
  initialize: ProofApi['phase00.initialize'];
  snapshot: ProofApi['phase00.snapshot'];
  allocate: ProofApi['phase00.allocate'];
  deniedSource: ProofApi['phase00.deniedSource'];
  conditions: ProofApi['phase00.conditions'];
}

// An actual browser disconnection must cause the first replay to fail. A normal
// online replay returns a distinct NOT OBSERVED result, never simulated success.
export async function runConditionsAndRecoveryProof(
  client: LiveClient,
  progress: (text: string) => void,
) {
  const deployment = await client.metadata();
  requireProof(deployment.environmentType === 'DEVELOPMENT', 'DEVELOPMENT_ONLY');
  const conditions = await client.conditions();
  const before = await client.snapshot();
  const receipt = before.state.journal[0];
  requireProof(receipt !== undefined, 'ORIGINAL_PROOF_RECEIPT_REQUIRED');
  requireProof(
    before.state.revision === 1 &&
      before.state.allocatedUnits === 60 &&
      before.state.journal.length === 1 &&
      receipt.quantity === 60 &&
      ['0d37578b-3257-477b-b710-b7046cfb304a', 'e88f0bd1-6949-4639-8843-568965bdf739'].includes(
        receipt.operationId,
      ),
    'ORIGINAL_PROOF_RECEIPT_REQUIRED',
  );
  const saved = JSON.stringify(redactSnapshot(before));
  const proposal: AllocationRequest = {
    operationId: receipt.operationId,
    lot: receipt.lot,
    quantity: receipt.quantity,
    expectedRevision: before.state.revision,
  };
  progress(
    'Conditions checked. The stored operation will be replayed in 15 seconds. Disconnect this browser tab now to test a real bridge failure; restore it when the retry notice appears. No new quantity or fixture is created.',
  );
  await new Promise((resolve) => setTimeout(resolve, 15_000));
  let observedBridgeRetries = 0;
  let replay: AllocationResult;
  try {
    replay = await client.allocate(proposal);
  } catch {
    observedBridgeRetries = 1;
    progress(
      'A real bridge invocation failed. Restore the browser connection now. One retry will run in 15 seconds with the exact original UUID, lot and quantity.',
    );
    await new Promise((resolve) => setTimeout(resolve, 15_000));
    replay = await client.allocate(proposal);
  }
  requireProof(
    replay.code === 'REPLAY' &&
      replay.receipt.operationId === receipt.operationId &&
      replay.receipt.semanticDigest === receipt.semanticDigest &&
      replay.receipt.acceptedAtUtc === receipt.acceptedAtUtc &&
      replay.receipt.quantity === receipt.quantity &&
      replay.receipt.allocatedUnits === receipt.allocatedUnits &&
      replay.receipt.revision === receipt.revision,
    'RECOVERY_RECEIPT_CHANGED',
  );
  const after = await client.snapshot();
  requireProof(JSON.stringify(redactSnapshot(after)) === saved, 'RECOVERY_CHANGED_STORAGE');
  return {
    status:
      observedBridgeRetries === 1
        ? 'BRIDGE_RECOVERY_OBSERVED_REVIEW_REQUIRED'
        : 'REPLAY_ONLY_TRANSPORT_LOSS_NOT_OBSERVED',
    observedAtUtc: new Date().toISOString(),
    deployment,
    conditions,
    observedBridgeRetries,
    operationId: proposal.operationId,
    replay: replay.code,
    persistedBefore: redactSnapshot(before),
    persistedAfter: redactSnapshot(after),
    limits: [
      'Confirm the failure cause from independent browser evidence',
      'This replays a previously acknowledged operation; loss of the original commit acknowledgement is not established',
    ],
  };
}

function requireProof(value: boolean, message: string): asserts value {
  if (!value) throw new Error(message);
}
export function redactSnapshot(snapshot: Snapshot) {
  return {
    revision: snapshot.state.revision,
    allocatedUnits: snapshot.state.allocatedUnits,
    quantityLimit: snapshot.state.quantityLimit,
    summary: {
      revision: snapshot.summary.revision,
      allocatedUnits: snapshot.summary.allocatedUnits,
      quantityLimit: snapshot.summary.quantityLimit,
    },
    journal: snapshot.state.journal.map(
      ({ operationId, semanticDigest, lot, quantity, revision, allocatedUnits }) => ({
        operationId,
        semanticDigest,
        lot,
        quantity,
        revision,
        allocatedUnits,
      }),
    ),
  };
}
function accepted(
  result: AllocationResult,
): result is Extract<AllocationResult, { receipt: unknown }> {
  return result.code === 'ACCEPTED' || result.code === 'REPLAY';
}

export async function runPhase00Proof(client: LiveClient) {
  const deployment = await client.metadata();
  requireProof(deployment.environmentType === 'DEVELOPMENT', 'DEVELOPMENT_ONLY');
  const initialization = await Promise.all([client.initialize(), client.initialize()]);
  const before = await client.snapshot();
  if (before.state.revision !== 0 || before.state.allocatedUnits !== 0) {
    return {
      status: 'BLOCKED_ALREADY_USED_FIXTURE',
      deployment,
      persisted: redactSnapshot(before),
      recovery:
        'Preserve prior results and inspect the existing run. No automatic reset or new fixture.',
    };
  }
  requireProof(
    initialization.filter((r) => r.code === 'CREATED').length === 1,
    'CREATION_RACE_NOT_PROVEN: existing fixtures require evidence review; do not reset automatically',
  );
  const proposals: AllocationRequest[] = [
    {
      operationId: '0d37578b-3257-477b-b710-b7046cfb304a',
      lot: 'RACE-A',
      quantity: 60,
      expectedRevision: 0,
    },
    {
      operationId: 'e88f0bd1-6949-4639-8843-568965bdf739',
      lot: 'RACE-B',
      quantity: 60,
      expectedRevision: 0,
    },
  ];
  // Two separate resolver invocations, in parallel. The authority is a later persisted read.
  let observedBridgeRetries = 0;
  const allocateWithRecovery = async (proposal: AllocationRequest) => {
    try {
      return await client.allocate(proposal);
    } catch {
      // At most ONE transport recovery; preserve the exact operation UUID and semantic inputs.
      observedBridgeRetries++;
      return client.allocate(proposal);
    }
  };
  const race = await Promise.all(proposals.map(allocateWithRecovery));
  requireProof(
    race.filter(accepted).length === 1 &&
      race.filter((r) => r.code === 'CAPACITY_EXCEEDED').length === 1,
    'RACE_FAILED',
  );
  const winner = race.findIndex(accepted);
  const committed = await client.snapshot();
  requireProof(
    committed.state.allocatedUnits === 60 &&
      committed.state.revision === 1 &&
      committed.state.journal.length === 1 &&
      committed.summary.allocatedUnits === 60 &&
      committed.summary.revision === 1,
    'PERSISTED_STATE_FAILED',
  );
  const saved = JSON.stringify(redactSnapshot(committed));
  const winningProposal = proposals[winner];
  requireProof(winningProposal !== undefined, 'WINNING_PROPOSAL_REQUIRED');
  // This is an explicit idempotency TEST, not a product demonstration button.
  const replays = await Promise.all([
    client.allocate(winningProposal),
    client.allocate({ ...winningProposal, expectedRevision: 1 }),
  ]);
  requireProof(
    replays.every((r) => r.code === 'REPLAY'),
    'REPLAY_FAILED',
  );
  const winningReceipt = committed.state.journal[0];
  requireProof(winningReceipt !== undefined, 'WINNING_RECEIPT_REQUIRED');
  requireProof(
    replays.every(
      (r) =>
        accepted(r) &&
        r.receipt.operationId === winningReceipt.operationId &&
        r.receipt.semanticDigest === winningReceipt.semanticDigest &&
        r.receipt.quantity === winningReceipt.quantity &&
        r.receipt.allocatedUnits === winningReceipt.allocatedUnits &&
        r.receipt.revision === winningReceipt.revision &&
        r.receipt.acceptedAtUtc === winningReceipt.acceptedAtUtc,
    ),
    'RECEIPT_CHANGED',
  );
  const conflict = await client.allocate({ ...winningProposal, quantity: 61 });
  requireProof(conflict.code === 'IDEMPOTENCY_CONFLICT', 'CONFLICTING_UUID_FAILED');
  const duplicate = await client.allocate({
    ...winningProposal,
    operationId: 'd3f64b97-b9f0-4422-bfa3-f3ab899dd9dc',
  });
  requireProof(duplicate.code === 'ALREADY_ALLOCATED', 'DUPLICATE_LOT_FAILED');
  const after = await client.snapshot();
  requireProof(
    JSON.stringify(redactSnapshot(after)) === saved,
    'RETRY_OR_REJECTION_CHANGED_STORAGE',
  );
  const denial = await client.deniedSource();
  return {
    status: 'LIVE_ASSERTIONS_PASSED_REVIEW_REQUIRED',
    observedAtUtc: new Date().toISOString(),
    deployment,
    observedBridgeRetries,
    creation: initialization.map((r) => r.code),
    race: race.map((r) => ({ code: r.code, attempts: r.attempts })),
    replay: replays.map((r) => r.code),
    conflict: conflict.code,
    duplicate: duplicate.code,
    persisted: redactSnapshot(after),
    negativeSource: denial,
    remainingGates: [
      'Record exact deployed commit/app/version/site',
      'Review Jira Free permission-test limitations',
      'Record a real transport-loss/recovery observation',
      'Inspect actual usage, entitlement and billing state',
    ],
  };
}
