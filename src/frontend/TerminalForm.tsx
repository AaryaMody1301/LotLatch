import { Checkbox, Heading, Stack, Text } from '@forge/react';
import { useState } from 'react';
import type { Command } from '../domain/types';
import { boundedText } from '../domain/validation';
import type { Detail, ProtectiveDetail, SourceObservation } from '../shared/workspace';
import type { MutationCall } from './client';
import { invoke } from './client';
import { Action, Field, Notice, Problems } from './Elements';
import { Confirm, EvidenceView } from './Evidence';

export function TerminalForm({
  detail,
  projectId,
  locked,
  mutate,
}: {
  detail: Detail | ProtectiveDetail;
  projectId: string;
  locked: boolean;
  mutate: (c: MutationCall) => Promise<void>;
}) {
  const [reason, setReason] = useState(''),
    [reference, setReference] = useState(''),
    [assertion, setAssertion] = useState(''),
    [confirmed, setConfirmed] = useState(false),
    [source, setSource] = useState<SourceObservation | null>(null),
    [modal, setModal] = useState<'SUSPEND' | 'CLOSE' | null>(null),
    [error, setError] = useState<Parameters<typeof Problems>[0] | null>(null),
    [busy, setBusy] = useState(false);
  const protectedOnly = 'sourceStatus' in detail;
  const id = protectedOnly ? detail.deviationId : detail.record.deviationId;
  const expectedRevision = protectedOnly ? undefined : detail.record.revision;
  const reviewer = protectedOnly || (detail.reviewer && detail.edit === 'GRANTED');
  async function observeRestoration() {
    setBusy(true);
    setSource(null);
    setConfirmed(false);
    setError(null);
    try {
      const r = await invoke('workspace.source', {
        reference: reference.trim().toUpperCase(),
        projectId,
      });
      if (r.ok) setSource(r.value);
      else setError(r);
    } catch {
      setError({ reasons: ['PLATFORM_UNAVAILABLE'] });
    } finally {
      setBusy(false);
    }
  }
  return (
    <Stack space="space.150">
      <Heading as="h3">Suspension and restoration</Heading>
      <Text>
        Ordinary actions stop at 48 events / 30 KiB. Two events and 2 KiB are reserved for
        suspension and closure, with at most 1 KiB per terminal increment and 50 events / 32 KiB
        overall. Closing does not free a stored-deviation slot.
      </Text>
      {!reviewer ? (
        <Problems reasons={['REVIEWER_REQUIRED']} />
      ) : (
        <>
          {!protectedOnly && detail.record.lifecycle === 'SUSPENDED' ? (
            <Notice title="Suspension recorded">
              New allocations are unavailable. Only a reviewer can record restoration and close the
              allowance. Expiry alone cannot establish restoration.
            </Notice>
          ) : (
            <>
              <Field
                id="suspend-reason"
                label="Factual suspension reason"
                value={reason}
                onChange={setReason}
                disabled={locked}
                hint="At most 128 UTF-8 bytes. Suspension cannot be undone through this app."
                error={
                  reason.length > 0 && !boundedText(reason, 128)
                    ? 'Use a nonblank reason within 128 UTF-8 bytes.'
                    : undefined
                }
              />
              <Action
                disabled={locked || !boundedText(reason, 128)}
                onClick={() => setModal('SUSPEND')}
              >
                Suspend allowance
              </Action>
            </>
          )}
          <Field
            id="restoration-reference"
            label="Restoration evidence work item"
            value={reference}
            onChange={(v) => {
              setReference(v);
              setSource(null);
              setConfirmed(false);
            }}
            disabled={locked || busy}
            hint="Enter a work item key in this project. Its current description must be readable and supported."
          />
          <Action disabled={locked || busy || !reference.trim()} onClick={observeRestoration}>
            {busy ? 'Reading restoration evidence…' : 'Observe restoration evidence'}
          </Action>
          {source && <EvidenceView source={source} label="Current restoration evidence" />}
          <Field
            id="restoration-assertion"
            label="Human restoration assertion"
            value={assertion}
            onChange={(v) => {
              setAssertion(v);
              setConfirmed(false);
            }}
            disabled={locked}
            hint="At most 128 UTF-8 bytes. Record what the evidence establishes; this app does not independently verify physical restoration."
            error={
              assertion.length > 0 && !boundedText(assertion, 128)
                ? 'Use a nonblank factual assertion within 128 UTF-8 bytes.'
                : undefined
            }
          />
          <Checkbox
            label="I reviewed this restoration evidence and deliberately confirm closure."
            isChecked={confirmed}
            isDisabled={locked || !source}
            onChange={() => setConfirmed((c) => !c)}
          />
          <Action
            primary
            disabled={locked || !confirmed || !source || !boundedText(assertion, 128)}
            onClick={() => setModal('CLOSE')}
          >
            Record restoration and close
          </Action>
        </>
      )}
      {error && <Problems {...error} />}
      {protectedOnly && (
        <Notice title="Source UNKNOWN — protective actions only" warning>
          No original source, balance, lifecycle or history is exposed. Current parent access,
          reviewer membership and Edit Issues are checked again; closure also rechecks restoration
          evidence.
        </Notice>
      )}
      {modal && (
        <Confirm
          title={modal === 'CLOSE' ? 'Confirm restoration and close' : 'Confirm suspension'}
          onCancel={() => setModal(null)}
          onConfirm={async () => {
            const action = modal;
            setModal(null);
            const command: Command =
              action === 'CLOSE'
                ? {
                    type: 'CLOSE',
                    operationId: crypto.randomUUID(),
                    ...(expectedRevision === undefined ? {} : { expectedRevision }),
                    restorationIssueId: source?.issue.id ?? '',
                    reviewedRestorationDigest: source?.evidence.descriptionDigest ?? '',
                    assertion,
                  }
                : {
                    type: 'SUSPEND',
                    operationId: crypto.randomUUID(),
                    ...(expectedRevision === undefined ? {} : { expectedRevision }),
                    reason,
                  };
            if (command.type === 'CLOSE')
              await mutate({ method: 'deviation.close', payload: { deviationId: id, command } });
            else
              await mutate({ method: 'deviation.suspend', payload: { deviationId: id, command } });
          }}
        >
          <Text>
            {modal === 'CLOSE'
              ? `Record restoration based on ${source?.issue.key ?? 'unavailable evidence'} and close this allowance?`
              : `Suspend this allowance for: ${reason}`}
          </Text>
          {modal === 'CLOSE' && (
            <>
              <Text>Your restoration statement</Text>
              <Text>{assertion}</Text>
              <Text>
                LotLatch checks the description again. If it changed, review it again before
                closing.
              </Text>
            </>
          )}
          <Text>
            Accepted history is retained. This action does not operate production or restore any
            units.
          </Text>
        </Confirm>
      )}
    </Stack>
  );
}
