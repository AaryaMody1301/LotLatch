import { Button, Form, Heading, Stack, Text } from '@forge/react';
import { useState } from 'react';
import type { AllocationPreview } from '../shared/contracts';
import type { Detail } from '../shared/workspace';
import type { MutationCall } from './client';
import { invoke } from './client';
import { Action, EvaluationView, Field, Instant, Notice, Problems } from './Elements';
import { Confirm, Fingerprint } from './Evidence';
import { normalized, proposal, whole } from './model';

export function AllocationForm({
  detail,
  locked,
  mutate,
  unavailable,
}: {
  unavailable?: (error: Parameters<typeof Problems>[0]) => void;
  detail: Detail;
  locked: boolean;
  mutate: (c: MutationCall) => Promise<void>;
}) {
  const [fields, setFields] = useState({
    lot: '',
    quantity: '',
    partId: detail.record.envelope.partId,
    siteId: detail.record.envelope.siteId,
  });
  const [checked, setChecked] = useState(false),
    [busy, setBusy] = useState(false),
    [preview, setPreview] = useState<AllocationPreview | null>(null),
    [failure, setFailure] = useState<Parameters<typeof Problems>[0] | null>(null),
    [confirm, setConfirm] = useState(false);
  const input = proposal(fields);
  const disabled = locked || busy;
  function update(key: keyof typeof fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setPreview(null);
    setFailure(null);
    setChecked(false);
  }
  async function inspect() {
    setChecked(true);
    setPreview(null);
    setFailure(null);
    if (!input || disabled) return;
    setBusy(true);
    try {
      const r = await invoke('deviation.preview', {
        deviationId: detail.record.deviationId,
        proposal: input,
      });
      if (r.ok) setPreview(r.value);
      else (unavailable ?? setFailure)(r);
    } catch {
      (unavailable ?? setFailure)({ reasons: ['PLATFORM_UNAVAILABLE'] });
    } finally {
      setBusy(false);
    }
  }
  return (
    <Stack space="space.150">
      <Heading as="h3">Allocate to a proposed lot</Heading>
      <Text>
        One normalized lot has one allocation per deviation. Lot references are trimmed, checked for
        ASCII, then uppercased.
      </Text>
      <Form onSubmit={inspect}>
        <Stack space="space.150">
          <Field
            id="lot"
            label="Lot reference"
            value={fields.lot}
            onChange={(v) => update('lot', v)}
            disabled={disabled}
            hint="1–40 ASCII characters. Begin with a letter or digit; then letters, digits, dot, underscore or hyphen."
            error={
              checked && !normalized(fields.lot)
                ? 'Use the stated ASCII format; Unicode lookalikes and ß are rejected.'
                : undefined
            }
          />
          <Field
            id="quantity"
            label="Requested whole units"
            value={fields.quantity}
            onChange={(v) => update('quantity', v)}
            disabled={disabled}
            error={
              checked && !whole(fields.quantity)
                ? 'Enter a whole number from 1 to 1,000,000.'
                : undefined
            }
          />
          <Field
            id="allocation-part"
            label="Proposed part"
            value={fields.partId}
            onChange={(v) => update('partId', v)}
            disabled={disabled}
            error={
              checked && !normalized(fields.partId, 64)
                ? 'Use an ASCII identifier, maximum 64 characters.'
                : undefined
            }
          />
          <Field
            id="allocation-site"
            label="Proposed site"
            value={fields.siteId}
            onChange={(v) => update('siteId', v)}
            disabled={disabled}
            error={
              checked && !normalized(fields.siteId, 64)
                ? 'Use an ASCII identifier, maximum 64 characters.'
                : undefined
            }
          />
          <Button type="submit" appearance="primary" isDisabled={disabled}>
            {busy ? 'Checking lot…' : 'Preview lot'}
          </Button>
        </Stack>
      </Form>
      {failure && <Problems {...failure} />}
      {preview && input && (
        <>
          <Heading as="h4">
            Lot {input.lot} · {input.partId} / {input.siteId}
          </Heading>
          <EvaluationView value={preview} preview />
          <Instant label="Evaluated on server" value={preview.evaluatedAtUtc} />
          <Fingerprint label="Source at preview" digest={preview.descriptionDigest} />
          {detail.record.approval && (
            <>
              <Fingerprint
                label="Source at approval"
                digest={detail.record.approval.descriptionDigest}
              />
              <Instant
                label="Approved source observed"
                value={detail.record.approval.sourceObservedAtUtc}
              />
            </>
          )}
          {(preview.revision !== detail.record.revision ||
            preview.descriptionDigest !== detail.source.evidence.descriptionDigest) && (
            <Notice title="This preview is newer than the open detail" warning>
              Recheck the selected allowance to update the description, revision and journal before
              proceeding.
            </Notice>
          )}
        </>
      )}
      {preview?.eligible &&
        input &&
        preview.revision === detail.record.revision &&
        preview.descriptionDigest === detail.source.evidence.descriptionDigest && (
          <Action
            primary
            disabled={disabled || detail.edit !== 'GRANTED'}
            onClick={() => setConfirm(true)}
          >
            Record allocation
          </Action>
        )}
      {detail.edit !== 'GRANTED' && <Problems reasons={['EDIT_REQUIRED']} />}
      {confirm && input && (
        <Confirm
          title="Confirm allocation"
          onCancel={() => setConfirm(false)}
          onConfirm={async () => {
            setConfirm(false);
            setPreview(null);
            await mutate({
              method: 'deviation.allocate',
              payload: {
                deviationId: detail.record.deviationId,
                command: {
                  type: 'ALLOCATE',
                  operationId: crypto.randomUUID(),
                  expectedRevision: detail.record.revision,
                  ...input,
                },
              },
            });
          }}
        >
          <Text>
            Record {input.quantity} units for {input.lot}, part {input.partId}, site {input.siteId}?
          </Text>
          <Text>
            This is an immutable allocation of recorded allowance to a proposed lot. It is not
            physical consumption. Server checks run again at confirmation.
          </Text>
        </Confirm>
      )}
    </Stack>
  );
}
