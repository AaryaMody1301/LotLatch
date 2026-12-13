import { Checkbox, Heading, Inline, Stack, Text, User, UserPicker } from '@forge/react';
import { useRef, useState } from 'react';
import { object } from '../domain/validation';
import type { DemoState } from '../shared/demo';
import { DEMO_CONFIRMATION } from '../shared/demo';
import type { Workspace } from '../shared/workspace';
import { invoke } from './client';
import { Action, Notice, Problems } from './Elements';

export function Settings({
  workspace,
  locked,
  refresh,
}: {
  workspace: Workspace;
  locked: boolean;
  refresh: () => Promise<void>;
}) {
  const [reviewers, setReviewers] = useState<readonly string[]>(
      workspace.settings?.policy?.reviewerAccountIds ?? [],
    ),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<Parameters<typeof Problems>[0] | null>(null),
    [saved, setSaved] = useState(false);
  const flight = useRef(false);
  async function save() {
    if (flight.current || locked) return;
    flight.current = true;
    setBusy(true);
    setSaved(false);
    setError(null);
    try {
      const r = await invoke('project.configure', {
        projectId: workspace.project.id,
        reviewerAccountIds: reviewers,
        expectedRevision: workspace.settings?.policy?.revision ?? null,
      });
      if (r.ok) {
        setSaved(true);
        await refresh();
      } else setError(r);
    } catch {
      setError({ reasons: ['OUTCOME_UNKNOWN'] });
    } finally {
      setBusy(false);
      flight.current = false;
    }
  }
  return (
    <Stack space="space.150">
      <Heading as="h2">Project setup and reviewers</Heading>
      <Text>
        Selected owned project: {workspace.project.key}. Current administrator observation:{' '}
        {workspace.administrator}. Configuration requires a verified project or site administrator;
        Edit Issues alone does not grant reviewer authority.
      </Text>
      {workspace.administrator !== 'GRANTED' ? (
        <Problems reasons={['PERMISSION_DENIED']} />
      ) : (
        <>
          <Notice title="Author and reviewer are separate recorded roles">
            The same person may perform both in a solo demo. This is not enterprise separation of
            duties or an electronic signature. Each action verifies current Jira access and server
            reviewer policy.
          </Notice>
          <Text>
            Current reviewer policy revision:{' '}
            {workspace.settings?.policy?.revision ?? 'not configured'}
          </Text>
          {reviewers.map((id, index) => (
            <Inline key={id} space="space.100" shouldWrap>
              <User accountId={id} />
              <Action
                disabled={locked || busy}
                onClick={() => setReviewers((r) => r.filter((v) => v !== id))}
              >
                Remove reviewer {index + 1}
              </Action>
            </Inline>
          ))}
          <UserPicker
            label="Select reviewers from Jira"
            name="reviewers"
            isMulti
            onChange={(value) => {
              const values: unknown[] = Array.isArray(value) ? value : [value];
              setReviewers(
                values.flatMap((v) => (object(v) && typeof v.id === 'string' ? [v.id] : [])),
              );
              setSaved(false);
            }}
          />
          <Checkbox
            label="Include my verified signed-in identity as a reviewer (solo demonstration)"
            isChecked={reviewers.includes(workspace.actorAccountId)}
            isDisabled={locked || busy}
            onChange={() =>
              setReviewers((r) =>
                r.includes(workspace.actorAccountId)
                  ? r.filter((id) => id !== workspace.actorAccountId)
                  : [...r, workspace.actorAccountId],
              )
            }
          />
          <Action
            primary
            disabled={locked || busy || reviewers.length < 1 || reviewers.length > 10}
            onClick={save}
          >
            {busy ? 'Verifying and saving…' : 'Save reviewer policy'}
          </Action>
          <Text>
            Maximum ten reviewer identities per policy, ten configured projects per installation and
            ten total stored deviations. Closing a deviation does not free its slot.
          </Text>
          {saved && (
            <Notice title="Reviewer policy saved">
              Current server checks accepted this configuration. Later operations check its revision
              atomically.
            </Notice>
          )}
        </>
      )}
      {error && <Problems {...error} />}
    </Stack>
  );
}

export function DemoSetup({
  workspace,
  locked,
  done,
}: {
  workspace: Workspace;
  locked: boolean;
  done: (id?: string) => Promise<void>;
}) {
  const [preview, setPreview] = useState(''),
    [state, setState] = useState<DemoState | null>(null),
    [consent, setConsent] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<Parameters<typeof Problems>[0] | null>(null);
  const flight = useRef(false);
  async function inspect() {
    setPreview('');
    setState(null);
    setConsent(false);
    setBusy(true);
    setError(null);
    try {
      const r = await invoke('demo.preview', { projectId: workspace.project.id });
      if (r.ok) {
        setPreview(r.value.plan);
        setState(r.value.state);
      } else setError(r);
    } catch {
      setError({ reasons: ['PLATFORM_UNAVAILABLE'] });
    } finally {
      setBusy(false);
    }
  }
  async function seed() {
    if (flight.current || locked || !consent) return;
    flight.current = true;
    setBusy(true);
    setError(null);
    try {
      for (let i = 0; i < 10; i++) {
        setState(null);
        const r = await invoke('demo.step', {
          projectId: workspace.project.id,
          confirmation: DEMO_CONFIRMATION,
        });
        if (!r.ok) {
          setError(r);
          return;
        }
        setState(r.value);
        if (r.value.body.progress === 3) {
          await done(r.value.body.commands[0]?.deviationId);
          return;
        }
      }
      setError({ reasons: ['OUTCOME_UNKNOWN'] });
    } catch {
      setError({ reasons: ['OUTCOME_UNKNOWN'] });
    } finally {
      setBusy(false);
      flight.current = false;
    }
  }
  return (
    <Stack space="space.150">
      <Heading as="h2">Prepare a synthetic demo</Heading>
      <Text>
        Demo setup is explicit and resumable. It does not run when the page opens. Known issue IDs
        and pending creation intent are retained; no generic cleanup/reset is provided.
      </Text>
      {workspace.administrator !== 'GRANTED' ? (
        <Problems reasons={['PERMISSION_DENIED']} />
      ) : (
        <>
          <Action disabled={locked || busy} onClick={inspect}>
            Preview synthetic setup
          </Action>
          {preview && (
            <>
              <Notice title={`Proposed writes in ${workspace.project.key}`}>{preview}</Notice>
              <Checkbox
                label="I reviewed the synthetic setup and authorize these demo records and self-review."
                isChecked={consent}
                isDisabled={busy || locked}
                onChange={() => setConsent((c) => !c)}
              />
              <Action
                primary
                disabled={
                  locked ||
                  busy ||
                  !consent ||
                  !workspace.configured ||
                  !workspace.reviewer ||
                  state?.body.progress === 3
                }
                onClick={seed}
              >
                {busy
                  ? 'Creating or reconciling recorded demo steps…'
                  : state
                    ? 'Resume synthetic setup'
                    : 'Create synthetic demo'}
              </Action>
            </>
          )}
          {!workspace.configured && <Problems reasons={['CONFIGURATION_REQUIRED']} />}
          {workspace.configured && !workspace.reviewer && (
            <Problems reasons={['REVIEWER_REQUIRED']} />
          )}
        </>
      )}
      {state && (
        <>
          <Text>
            Known Jira issues:{' '}
            {Object.values(state.body.issues)
              .map((i) => i.key)
              .join(', ') || 'none created yet'}
            . Accepted setup steps: {state.body.progress} of 3.
          </Text>
          <Text>
            {state.body.pendingIssue
              ? 'A Jira creation outcome is uncertain. Resume reconciles its recorded marker; it never blindly repeats POST.'
              : 'No pending Jira issue creation.'}
          </Text>
          {state.body.progress === 3 && (
            <Notice title="Synthetic ledger ready">
              Setup recorded an initial 420 units under a cap of 500. Open the allowance to check
              its current balance, evidence and status.
            </Notice>
          )}
        </>
      )}
      {error && <Problems {...error} />}
    </Stack>
  );
}
