import { router } from '@forge/bridge';
import {
  AdfRenderer,
  Box,
  Heading,
  Inline,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTransition,
  Stack,
  Text,
  User,
} from '@forge/react';
import type { ComponentProps, ReactNode } from 'react';
import type { Receipt, RedactedTerminalReceipt } from '../domain/types';
import type { SourceObservation } from '../shared/workspace';
import { Action, Instant, Notice } from './Elements';

export function Confirm({
  title,
  children,
  onCancel,
  onConfirm,
}: {
  title: string;
  children: ReactNode;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
}) {
  return (
    <ModalTransition>
      <Modal onClose={onCancel} width="medium">
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <Stack space="space.150">{children}</Stack>
        </ModalBody>
        <ModalFooter>
          <Action onClick={onCancel}>Back to form</Action>
          <Action primary onClick={onConfirm}>
            {title}
          </Action>
        </ModalFooter>
      </Modal>
    </ModalTransition>
  );
}
export function EvidenceView({
  source,
  label = 'Current source description',
}: {
  source: SourceObservation;
  label?: string;
}) {
  return (
    <Box padding="space.150" backgroundColor="color.background.neutral">
      <Stack space="space.150">
        <Heading as="h3">{label}</Heading>
        <Action onClick={() => router.navigate(`/browse/${encodeURIComponent(source.issue.key)}`)}>
          Open {source.issue.key} in Jira
        </Action>
        <AdfRenderer document={source.document as ComponentProps<typeof AdfRenderer>['document']} />
        <Text size="small">
          Canonical description v1 SHA-256: {source.evidence.descriptionDigest}
        </Text>
        <Instant label="Description observed" value={source.evidence.observedAtUtc} />
        <Text>
          This is the selected Jira description, not an authoritative drawing revision or an
          engineering safety decision.
        </Text>
      </Stack>
    </Box>
  );
}
export function ReceiptView({
  receipt,
  mode,
  limit,
}: {
  receipt: Receipt | RedactedTerminalReceipt;
  mode: 'ACCEPTED' | 'REPLAY' | 'HISTORY';
  limit?: number;
}) {
  const redacted = 'sourceStatus' in receipt;
  return (
    <Box padding="space.150" backgroundColor="color.background.neutral">
      <Stack space="space.100">
        <Heading as="h3">
          {mode === 'ACCEPTED'
            ? 'Recorded receipt'
            : mode === 'REPLAY'
              ? 'Original receipt recovered — no new allocation'
              : 'Historical accepted receipt'}
        </Heading>
        <Text>
          {receipt.type} · {receipt.deviationId}
        </Text>
        {redacted ? (
          <Notice title="Source UNKNOWN — redacted terminal receipt" warning>
            Only the authorized parent, operation, actor and time are returned. Source identity,
            fingerprint, balance, lifecycle and inaccessible history are withheld.
          </Notice>
        ) : (
          <>
            <Text>
              Accepted revision {receipt.revision}; reviewer-policy revision{' '}
              {receipt.policyRevision}.
            </Text>
            {receipt.type === 'ALLOCATE' && (
              <>
                <Text>
                  Lot {receipt.lot}: {receipt.quantity} units · {receipt.partId} / {receipt.siteId}
                </Text>
                <Text>
                  Allocated before {receipt.allocatedBefore}; after {receipt.allocatedAfter}.
                  {limit !== undefined
                    ? ` Remaining after this receipt ${limit - receipt.allocatedAfter} units.`
                    : ''}
                </Text>
                <Instant
                  label="Source observed for this receipt"
                  value={receipt.sourceObservedAtUtc}
                />
              </>
            )}
            {receipt.type === 'CLOSE' && (
              <>
                <Text>Human restoration assertion: {receipt.assertion}</Text>
                <Action
                  onClick={() =>
                    router.navigate(`/browse/${encodeURIComponent(receipt.restorationIssueId)}`)
                  }
                >
                  Open recorded restoration evidence
                </Action>
                <Instant
                  label="Restoration evidence observed"
                  value={receipt.restorationObservedAtUtc}
                />
              </>
            )}
            {receipt.type === 'SUSPEND' && <Text>Reason: {receipt.reason}</Text>}
          </>
        )}
        <Inline space="space.100" shouldWrap>
          <Text>Recorded actor:</Text>
          <User accountId={receipt.actorAccountId} />
        </Inline>
        <Instant label="Accepted at" value={receipt.atUtc} />
        <Text size="small">Operation ID: {receipt.operationId}</Text>
        <Text>
          Accepted receipts are historical. They do not authorize another allocation. No refund,
          cancel, split, edit or extension is available.
        </Text>
      </Stack>
    </Box>
  );
}
