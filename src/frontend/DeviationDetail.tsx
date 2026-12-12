import { Box, Heading, Inline, Stack, Text, User } from '@forge/react';
import { useState } from 'react';
import { bytes } from '../domain/validation';
import type { Detail, ProtectiveDetail } from '../shared/workspace';
import { AllocationForm } from './AllocationForm';
import type { MutationCall } from './client';
import { Action, EvaluationView, Instant, Notice, Problems } from './Elements';
import { Confirm, EvidenceView, Fingerprint } from './Evidence';
import { TerminalForm } from './TerminalForm';

export function DeviationDetail({
  detail,
  projectId,
  locked,
  mutate,
  successor,
  openReceipt,
  unavailable,
}: {
  openReceipt: (id: string) => void;
  unavailable: (error: Parameters<typeof Problems>[0]) => void;
  detail: Detail | ProtectiveDetail;
  projectId: string;
  locked: boolean;
  mutate: (c: MutationCall) => Promise<void>;
  successor: (id: string) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  if ('sourceStatus' in detail)
    return (
      <Stack space="space.200">
        <Heading as="h2">Protective workflow · {detail.parentKey}</Heading>
        <Notice title="Source UNKNOWN" warning>
          Current source evidence cannot be established. Approval, allocation, source identity and
          stored detail/history remain unavailable.
        </Notice>
        <Instant label="Last observation" value={detail.observedAtUtc} />
        <TerminalForm detail={detail} projectId={projectId} locked={locked} mutate={mutate} />
      </Stack>
    );
  const r = detail.record;
  return (
    <Stack space="space.200">
      <Heading as="h2">
        {detail.parentKey} · {r.envelope.partId} / {r.envelope.siteId}
      </Heading>
      <Text>
        {r.syntheticDemo ? 'SYNTHETIC demonstration · ' : ''}
        {r.lifecycle} · Whole-unit allowance · Recorded revision {r.revision}
      </Text>
      <Text size="small">Deviation ID: {r.deviationId}</Text>
      <EvaluationView value={detail.evaluation} />
      <Instant label="Evaluated on server" value={detail.observedAtUtc} />
      {r.approval && (
        <Box padding="space.150" backgroundColor="color.background.neutral">
          <Stack space="space.100">
            <Heading as="h3">Description evidence · {detail.source.issue.key}</Heading>
            <Fingerprint label="Approved" digest={r.approval.descriptionDigest} />
            <Instant label="Approved source observed" value={r.approval.sourceObservedAtUtc} />
            <Fingerprint
              label="Current observation"
              digest={detail.source.evidence.descriptionDigest}
            />
            <Text>Human revision label · {r.revisionLabel || 'None supplied'}</Text>
            {r.lifecycle === 'ACTIVE' && detail.evaluation.reasons.includes('SOURCE_CHANGED') && (
              <Text>
                A reviewer can suspend this allowance below. To replace it, link a new draft,
                justify fresh limits and review the changed description. No balance transfers.
              </Text>
            )}
          </Stack>
        </Box>
      )}
      {r.predecessor && (
        <Box padding="space.150" backgroundColor="color.background.neutral">
          <Stack space="space.100">
            <Heading as="h3">Separate replacement request</Heading>
            <Text>Stopped predecessor · {r.predecessor.deviationId}</Text>
            <Text>Reason for the new limits · {r.predecessor.justification}</Text>
            <Text>
              This allowance has its own cap, validity window and review. No units transfer from the
              predecessor.
            </Text>
          </Stack>
        </Box>
      )}
      <Instant label="Start (inclusive)" value={r.envelope.startsAtUtc} />
      <Instant label="Expiry (exclusive)" value={r.envelope.expiresAtUtc} />
      <Text>
        Jira evidence reads and the Forge commit are separate systems. Each action rechecks the
        source as observed; this is not an instantaneous production interlock.
      </Text>
      <Inline space="space.100" shouldWrap>
        <Text>Recorded author:</Text>
        <User accountId={r.journal[0]?.actorAccountId ?? detail.actorAccountId} />
        <Text>Recorded reviewer:</Text>
        {r.approval ? (
          <User accountId={r.approval.actorAccountId} />
        ) : (
          <Text>Awaiting human review</Text>
        )}
      </Inline>
      {r.journal[0]?.actorAccountId === detail.actorAccountId && detail.reviewer && (
        <Notice title="Solo author/reviewer">
          The signed-in person is both the author and a configured reviewer. These remain distinct
          recorded actions; no enterprise separation of duties is claimed.
        </Notice>
      )}
      {r.lifecycle === 'ACTIVE' && (
        <AllocationForm detail={detail} locked={locked} mutate={mutate} unavailable={unavailable} />
      )}
      <EvidenceView source={detail.source} label="Description at last detail check" />
      {!r.approval && <Text>Human revision label · {r.revisionLabel || 'None supplied'}</Text>}
      {r.lifecycle === 'DRAFT' && (
        <>
          <Heading as="h3">Human review and approval</Heading>
          <Text>
            Review the displayed exact part/site, cap, start, expiry and current source description.
            Recording review freezes this envelope; it does not certify engineering safety.
          </Text>
          {!detail.reviewer || detail.edit !== 'GRANTED' ? (
            <Problems reasons={['REVIEWER_REQUIRED']} />
          ) : (
            <Action
              primary
              disabled={locked || !detail.reviewedEnvelopeDigest}
              onClick={() => setConfirm(true)}
            >
              Record reviewed allowance
            </Action>
          )}
        </>
      )}
      <Heading as="h3">Accepted evidence journal</Heading>
      <Text>
        {r.journal.length} of 50 accepted events · {bytes(r)} serialized bytes of 32 KiB. Rejected
        attempts do not consume events. Ordinary actions preserve the last two events and 2 KiB for
        terminal actions.
      </Text>
      {r.journal.map((e) => (
        <Box key={e.operationId} padding="space.100" backgroundColor="color.background.neutral">
          <Stack space="space.050">
            <Text>
              Revision {e.revision} · {e.type}
              {e.type === 'ALLOCATE' ? ` · ${e.lot} · ${e.quantity} units` : ''}
            </Text>
            <Instant label="Accepted" value={e.atUtc} />
            <Action disabled={locked} onClick={() => openReceipt(e.operationId)}>
              View receipt {e.revision}
            </Action>
          </Stack>
        </Box>
      ))}
      {r.lifecycle !== 'CLOSED' && (
        <TerminalForm detail={detail} projectId={projectId} locked={locked} mutate={mutate} />
      )}
      {['SUSPENDED', 'CLOSED'].includes(r.lifecycle) && (
        <>
          <Notice title="Corrections require another reviewed request">
            Link a new draft to this stopped record using the same parent and source. Enter a fresh
            cap and window, explain the limits and request a separate review. No units transfer. The
            new record occupies another lifetime slot.
          </Notice>
          <Action disabled={locked} onClick={() => successor(r.deviationId)}>
            Create linked successor request
          </Action>
        </>
      )}
      {confirm && detail.reviewedEnvelopeDigest && (
        <Confirm
          title="Confirm reviewed allowance"
          onCancel={() => setConfirm(false)}
          onConfirm={async () => {
            setConfirm(false);
            await mutate({
              method: 'deviation.approve',
              payload: {
                deviationId: r.deviationId,
                command: {
                  type: 'APPROVE',
                  operationId: crypto.randomUUID(),
                  expectedRevision: r.revision,
                  reviewedEnvelopeDigest: detail.reviewedEnvelopeDigest ?? '',
                },
              },
            });
          }}
        >
          <Text>
            Record human review for {r.envelope.partId} / {r.envelope.siteId}, cap{' '}
            {r.envelope.quantityLimit} units?
          </Text>
          {r.predecessor && (
            <Text>New limits justified by the author · {r.predecessor.justification}</Text>
          )}
          <Instant label="Start" value={r.envelope.startsAtUtc} />
          <Instant label="Expiry" value={r.envelope.expiresAtUtc} />
          <Text>
            The server verifies reviewer identity and rechecks the exact reviewed source and
            envelope. Any intervening change refuses approval.
          </Text>
        </Confirm>
      )}
    </Stack>
  );
}
