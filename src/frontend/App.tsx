import { Button, CodeBlock, Heading, Text } from '@forge/react';
import { useState } from 'react';
import type { DemoState } from '../shared/demo';
import { DEMO_CONFIRMATION } from '../shared/demo';
import {
  allocation,
  drift,
  invoke,
  policyCapacity,
  preview120,
  race,
  recordCapacity,
  replay,
  seed,
  terminal,
  value,
} from './verification';

export function App() {
  const [state, setState] = useState<DemoState>();
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState<unknown>({ status: 'NOT_RUN' });
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(false);
  async function run(name: string, work: () => Promise<unknown>) {
    setBusy(true);
    setResult({ status: 'RUNNING', name });
    try {
      setResult({ status: 'OBSERVED', name, result: await work() });
    } catch (error) {
      setResult({
        status: 'FAILED_OR_UNCERTAIN',
        name,
        message: error instanceof Error ? error.message : 'Bridge unavailable',
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Heading as="h2">LotLatch</Heading>
      <Text>Keep temporary exceptions temporary.</Text>
      <Text>
        LotLatch records proposed lot allocations. It does not measure physical usage or operate
        production.
      </Text>
      <Heading as="h3">Phase 03 development verification</Heading>
      <Text>
        Bounded synthetic checks for the configured development operator. Product workflows are
        Phase 04. The same person authors and reviews these fixtures.
      </Text>
      <Button
        isDisabled={busy}
        onClick={() =>
          run('Preview', async () => {
            const p = value(await invoke('phase03.preview', {}));
            setPreview(p.plan);
            if (p.state) setState(p.state);
            return p;
          })
        }
      >
        Preview chosen owned project
      </Button>
      <Text>{preview || 'Inspect the exact project and creation plan before seeding.'}</Text>
      {preview && (
        <Button isDisabled={busy} onClick={() => run(DEMO_CONFIRMATION, () => seed(setState))}>
          Create or resume synthetic fixtures
        </Button>
      )}
      {state && state.body.progress === 7 && (
        <>
          <Text>
            Seed complete. Accepted fixture entry: 420 of 500. Fixture IDs and UUIDs are retained in
            Forge. Each check below changes only its named synthetic data; accepted allocations and
            lifetime slots remain occupied.
          </Text>
          <Button isDisabled={busy} onClick={() => run('Canonical 120', () => preview120(state))}>
            Check 120-unit shortfall
          </Button>
          <Button isDisabled={busy} onClick={() => run('Concurrent 60 + 60', () => race(state))}>
            Run two simultaneous 60 requests
          </Button>
          <Button
            isDisabled={busy}
            onClick={() =>
              run('Controlled adapter acknowledgement drop after real CES commit', async () => {
                setPending(true);
                const r = value(await invoke('phase03.ackLoss', {}));
                setPending(false);
                return r;
              })
            }
          >
            Run controlled post-commit acknowledgement drop
          </Button>
          {pending && (
            <Button
              isDisabled={busy}
              onClick={() =>
                run('Retry pending original UUID', async () => {
                  const r = value(
                    await invoke(
                      'deviation.allocate',
                      allocation(state, 0, state.body.allocation60Id, 'DEMO-NEW-60', 60),
                    ),
                  );
                  setPending(false);
                  return r;
                })
              }
            >
              Retry pending original UUID
            </Button>
          )}
          <Button
            isDisabled={busy}
            onClick={() =>
              run('Persisted canonical state', () =>
                invoke('phase03.consistency', {
                  deviationId: state.body.commands[0]?.deviationId ?? '',
                }),
              )
            }
          >
            Inspect persisted canonical state
          </Button>
          <Button
            isDisabled={busy}
            onClick={() => run('Historical replay and duplicate lot', () => replay(state))}
          >
            Verify replay, conflict and duplicate lot
          </Button>
          <Button isDisabled={busy} onClick={() => run('Actual source edit', () => drift(state))}>
            Change synthetic source and check refusal
          </Button>
          <Button
            isDisabled={busy}
            onClick={() =>
              run('Predicates', async () => ({
                stale: value(await invoke('phase03.predicate', { action: 'STALE_POLICY' })),
                creation: value(await invoke('phase03.predicate', { action: 'NOT_EXISTS' })),
              }))
            }
          >
            Check stale policy and notExists rollback
          </Button>
          <Button
            isDisabled={busy}
            onClick={() => run('Terminal UNKNOWN redaction', () => terminal(state))}
          >
            Make synthetic evidence unavailable and close
          </Button>
          <Button
            isDisabled={busy}
            onClick={() => run('Ten lifetime deviation slots', () => recordCapacity(state))}
          >
            Fill lifetime slots and race final creation
          </Button>
          <Button
            isDisabled={busy}
            onClick={() =>
              run('Isolated synthetic policy storage controls', () => policyCapacity())
            }
          >
            Prove synthetic policy registry cap in CES
          </Button>
          <Button
            isDisabled={busy}
            onClick={() => run('Known-missing issue asUser', () => invoke('phase03.negative', {}))}
          >
            Check known-missing issue
          </Button>
        </>
      )}
      <CodeBlock language="json" text={JSON.stringify(result, null, 2)} />
    </>
  );
}
