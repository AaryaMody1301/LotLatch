import { makeInvoke } from '@forge/bridge';
import ForgeReconciler, { Button, CodeBlock, Heading, Text } from '@forge/react';
import { useState } from 'react';
import {
  type LiveClient,
  redactSnapshot,
  runConditionsAndRecoveryProof,
  runPhase00Proof,
} from '../../../tests/live/phase00-proof';
import type { ProofApi } from './contract';

const invoke = makeInvoke<ProofApi>();
const client: LiveClient = {
  metadata: () => invoke('phase00.metadata'),
  initialize: () => invoke('phase00.initialize'),
  snapshot: () => invoke('phase00.snapshot'),
  allocate: (input) => invoke('phase00.allocate', input),
  deniedSource: () => invoke('phase00.deniedSource'),
  conditions: () => invoke('phase00.conditions'),
};

function Phase00Proof() {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState('Not run. This is a synthetic development fixture.');
  const run = async () => {
    setRunning(true);
    setResult('Running installed Forge checks. Preserve this result before leaving the page.');
    try {
      setResult(JSON.stringify(await runPhase00Proof(client), null, 2));
    } catch {
      setResult(
        'Proof incomplete. Inspect the authorized persisted fixture and platform evidence before retrying. No reset was performed.',
      );
    } finally {
      setRunning(false);
    }
  };
  const inspect = async () => {
    setRunning(true);
    try {
      setResult(JSON.stringify(redactSnapshot(await client.snapshot()), null, 2));
    } catch {
      setResult(
        'Stored proof unavailable. Current operator, parent and source authorization are required.',
      );
    } finally {
      setRunning(false);
    }
  };
  const checkRecovery = async () => {
    setRunning(true);
    setResult(
      'Checking current authorization and stored conditions before the connection-recovery check.',
    );
    try {
      setResult(JSON.stringify(await runConditionsAndRecoveryProof(client, setResult), null, 2));
    } catch {
      setResult(
        'Condition/recovery proof incomplete. Preserve the browser evidence and inspect the stored fixture. No reset was performed.',
      );
    } finally {
      setRunning(false);
    }
  };
  return (
    <>
      <Heading as="h2">LotLatch — Phase 0 proof</Heading>
      <Text>
        Creates one fixed synthetic record, attempts two concurrent allocations of 60 against 100,
        and checks stored results and retries. This does not measure or stop production.
      </Text>
      <Button onClick={run} isDisabled={running}>
        Run Phase 0 development checks
      </Button>
      <Button onClick={inspect} isDisabled={running}>
        Inspect stored proof
      </Button>
      <Button onClick={checkRecovery} isDisabled={running}>
        Check stored conditions and recovery
      </Button>
      <CodeBlock text={result} language="json" />
    </>
  );
}

ForgeReconciler.render(<Phase00Proof />);
