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
export function Fingerprint({ label, digest }: { label: string; digest: string }) {
  // Keep long fingerprints readable even in a narrow Jira panel.
  return (
    <Text size="small">
      {label} · SHA-256 · {digest.match(/.{1,8}/g)?.join(' ')}
    </Text>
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
        <Fingerprint label="Observed description v1" digest={source.evidence.descriptionDigest} />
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
              Accepted revision {receipt.revision} · Reviewer policy revision{' '}
              {receipt.policyRevision}.
            </Text>
            {receipt.type === 'ALLOCATE' && (
              <>
                <Text>
                  Lot {receipt.lot} · {receipt.quantity} units · {receipt.partId} / {receipt.siteId}
                </Text>
                <Text>
                  Allocated {receipt.allocatedBefore} → {receipt.allocatedAfter} units.
                  {limit !== undefined
                    ? ` Remaining after this receipt ${limit - receipt.allocatedAfter} units.`
                    : ''}
                </Text>
                <Fingerprint label="Source at acceptance" digest={receipt.descriptionDigest} />
                <Instant
                  label="Source observed for this receipt"
                  value={receipt.sourceObservedAtUtc}
                />
              </>
            )}
            {receipt.type === 'CLOSE' && (
              <>
                <Heading as="h4">Human restoration statement</Heading>
                <Text>{receipt.assertion}</Text>
                <Text>
                  LotLatch checked the Jira evidence at closure. Physical restoration remains a
                  human declaration.
                </Text>
                <Fingerprint
                  label="Restoration description at closure"
                  digest={receipt.restorationDigest}
                />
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
            {receipt.type === 'SUSPEND' && <Text>Suspension reason · {receipt.reason}</Text>}
            {receipt.type === 'APPROVE' && (
              <>
                <Fingerprint label="Approved description" digest={receipt.descriptionDigest} />
                <Instant label="Reviewed source observed" value={receipt.sourceObservedAtUtc} />
              </>
            )}
          </>
        )}
        <Inline space="space.100" shouldWrap>
          <Text>Recorded actor:</Text>
          <User accountId={receipt.actorAccountId} />
        </Inline>
        <Instant label="Accepted at" value={receipt.atUtc} />
        <Text size="small">Operation ID · {receipt.operationId}</Text>
        <Text>
          Accepted receipts are historical. They do not authorize another allocation. No refund,
          cancel, split, edit or extension is available.
        </Text>
      </Stack>
    </Box>
  );
}
