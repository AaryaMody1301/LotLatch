import { Button, Checkbox, Form, Heading, Stack, Text } from '@forge/react';
import { useState } from 'react';
import { boundedText, utc, uuid } from '../domain/validation';
import type { Definitions } from '../shared/contracts';
import type { SourceObservation, Workspace } from '../shared/workspace';
import { invoke, type MutationCall } from './client';
import { Action, Field, Instant, Notice, Problems } from './Elements';
import { Confirm, EvidenceView } from './Evidence';
import { type DraftFields, draft, normalized, whole } from './model';

type Parent = Awaited<ReturnType<Definitions['workspace.parent']>> & { ok: true };
export function NewRequest({
  workspace,
  locked,
  mutate,
  predecessorId = '',
}: {
  workspace: Workspace;
  locked: boolean;
  mutate: (c: MutationCall) => Promise<void>;
  predecessorId?: string;
}) {
  const [fields, setFields] = useState<DraftFields>(() => ({
    partId: '',
    siteId: '',
    cap: '',
    start: new Date(Date.now() - 300_000).toISOString(),
    expiry: new Date(Date.now() + 7 * 86_400_000).toISOString(),
    revisionLabel: '',
    predecessorId,
    justification: '',
  }));
  const [parentReference, setParentReference] = useState(''),
    [sourceReference, setSourceReference] = useState(''),
    [parent, setParent] = useState<Parent['value'] | null>(null),
    [source, setSource] = useState<SourceObservation | null>(null),
    [synthetic, setSynthetic] = useState(true),
    [checked, setChecked] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState<Parameters<typeof Problems>[0] | null>(null),
    [confirm, setConfirm] = useState(false);
  const envelope = draft(fields);
  const extraValid =
    boundedText(fields.revisionLabel, 64, true) &&
    (!fields.predecessorId ||
      (uuid(fields.predecessorId) && boundedText(fields.justification, 128)));
  function update(key: keyof DraftFields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setChecked(false);
  }
  async function observe(role: 'parent' | 'source') {
    setBusy(true);
    setError(null);
    try {
      const reference = (role === 'parent' ? parentReference : sourceReference)
        .trim()
        .toUpperCase();
      if (role === 'parent') {
        setParent(null);
        const r = await invoke('workspace.parent', { reference, projectId: workspace.project.id });
        if (r.ok) setParent(r.value);
        else setError(r);
      } else {
        setSource(null);
        const r = await invoke('workspace.source', { reference, projectId: workspace.project.id });
        if (r.ok) setSource(r.value);
        else setError(r);
      }
    } catch {
      setError({ reasons: ['PLATFORM_UNAVAILABLE'] });
    } finally {
      setBusy(false);
    }
  }
  function submit() {
    setChecked(true);
    if (
      envelope &&
      extraValid &&
      parent?.edit === 'GRANTED' &&
      source &&
      !locked &&
      !workspace.settings?.recordsFull
    )
      setConfirm(true);
  }
  return (
    <Stack space="space.200">
      <Heading as="h2">New temporary allowance request</Heading>
      <Notice title="One fixed scope; explicit human review">
        Saving creates a draft, with zero allocated units. Approval freezes the reviewed part/site,
        time, cap and source description. Correct an approved record through suspension and a
        separately reviewed linked successor.
      </Notice>
      {predecessorId && (
        <Notice title="Replacement with independent limits">
          Use the stopped allowance’s parent and source. Observe the description again. Choose a cap
          and time window based on the new review, with a written rationale. No units carry over.
        </Notice>
      )}
      {workspace.settings?.recordsFull && <Problems reasons={['DEVIATION_CAPACITY']} />}
      <Field
        id="parent-reference"
        label="Parent work item key"
        value={parentReference}
        onChange={(v) => {
          setParentReference(v);
          setParent(null);
        }}
        disabled={locked || busy}
        hint={`Choose a readable work item in ${workspace.project.key}; Edit Issues is required.`}
      />
      <Action
        disabled={locked || busy || !parentReference.trim()}
        onClick={() => observe('parent')}
      >
        Check parent access
      </Action>
      {parent && (
        <Text>
          {parent.issue.key}: parent readable · Edit Issues {parent.edit}
        </Text>
      )}
      <Field
        id="source-reference"
        label="Source description work item key"
        value={sourceReference}
        onChange={(v) => {
          setSourceReference(v);
          setSource(null);
        }}
        disabled={locked || busy}
        hint="The selected description is fingerprinted. Title, comments and status are not the approved source."
      />
      <Action
        disabled={locked || busy || !sourceReference.trim()}
        onClick={() => observe('source')}
      >
        Observe source description
      </Action>
      {source && <EvidenceView source={source} />}
      <Form onSubmit={submit}>
        <Stack space="space.150">
          <Field
            id="part"
            label="Fixed part"
            value={fields.partId}
            onChange={(v) => update('partId', v)}
            disabled={locked}
            hint="ASCII identifier, maximum 64 characters."
            error={
              checked && !normalized(fields.partId, 64)
                ? 'Enter a valid ASCII part identifier.'
                : undefined
            }
          />
          <Field
            id="site"
            label="Fixed site"
            value={fields.siteId}
            onChange={(v) => update('siteId', v)}
            disabled={locked}
            hint="One declared plant/site; no implicit scope matching."
            error={
              checked && !normalized(fields.siteId, 64)
                ? 'Enter a valid ASCII site identifier.'
                : undefined
            }
          />
          <Field
            id="cap"
            label="Whole-unit cap"
            value={fields.cap}
            onChange={(v) => update('cap', v)}
            disabled={locked}
            error={
              checked && !whole(fields.cap) ? 'Enter an integer from 1 to 1,000,000.' : undefined
            }
          />
          <Field
            id="start"
            label="Start with timezone"
            value={fields.start}
            onChange={(v) => update('start', v)}
            disabled={locked}
            hint="ISO instant: YYYY-MM-DDTHH:mm:ssZ or explicit +05:30 offset. Start is inclusive."
            error={
              checked && !utc(fields.start)
                ? 'Enter a valid calendar instant with Z or an explicit timezone offset.'
                : undefined
            }
          />
          <Field
            id="expiry"
            label="Expiry with timezone"
            value={fields.expiry}
            onChange={(v) => update('expiry', v)}
            disabled={locked}
            hint="ISO instant with Z or explicit offset; later than start. Exact expiry is ineligible."
            error={
              checked &&
              (!utc(fields.expiry) || (utc(fields.expiry) ?? '') <= (utc(fields.start) ?? ''))
                ? 'Enter a valid timezone-qualified expiry later than start.'
                : undefined
            }
          />
          <Field
            id="revision-label"
            label="Human revision label (optional)"
            value={fields.revisionLabel}
            onChange={(v) => update('revisionLabel', v)}
            disabled={locked}
            required={false}
            hint="Up to 64 UTF-8 bytes. A declared label is not a verified drawing revision."
            error={
              checked && !boundedText(fields.revisionLabel, 64, true)
                ? 'Keep the label within 64 UTF-8 bytes.'
                : undefined
            }
          />
          <Field
            id="predecessor"
            label={predecessorId ? 'Stopped predecessor ID' : 'Stopped predecessor ID (optional)'}
            value={fields.predecessorId}
            onChange={(v) => update('predecessorId', v)}
            disabled={locked || !!predecessorId}
            required={false}
            hint="For corrections only: a suspended/closed record with the same parent and source. A successor uses another lifetime slot."
            error={
              checked && fields.predecessorId && !uuid(fields.predecessorId)
                ? 'Enter the stopped predecessor’s full deviation UUID.'
                : undefined
            }
          />
          {fields.predecessorId && (
            <Field
              id="justification"
              label="Justification for new limits"
              value={fields.justification}
              onChange={(v) => update('justification', v)}
              disabled={locked}
              hint="Up to 128 UTF-8 bytes; no automatic transfer of unused allowance."
              error={
                checked && !boundedText(fields.justification, 128)
                  ? 'Provide a factual justification within 128 UTF-8 bytes.'
                  : undefined
              }
            />
          )}
          <Checkbox
            label="This is a synthetic demonstration, not actual factory data."
            isChecked={synthetic}
            isDisabled={locked}
            onChange={() => setSynthetic((v) => !v)}
          />
          {checked && (!envelope || !extraValid || !parent || !source) && (
            <Notice title="Complete the request" warning>
              Check part/site, whole units, ordered explicit-zone dates, text limits and both work
              item observations. A linked predecessor needs its UUID and a factual limits
              justification.
            </Notice>
          )}
          {parent?.edit !== 'GRANTED' && parent && <Problems reasons={['EDIT_REQUIRED']} />}
          <Button
            type="submit"
            appearance="primary"
            isDisabled={locked || busy || workspace.settings?.recordsFull}
          >
            Save request
          </Button>
        </Stack>
      </Form>
      {error && <Problems {...error} />}
      {confirm && envelope && parent && source && (
        <Confirm
          title="Confirm new draft"
          onCancel={() => setConfirm(false)}
          onConfirm={async () => {
            setConfirm(false);
            await mutate({
              method: 'deviation.create',
              payload: {
                type: 'CREATE',
                operationId: crypto.randomUUID(),
                deviationId: crypto.randomUUID(),
                projectId: workspace.project.id,
                parentIssueId: parent.issue.id,
                sourceIssueId: source.issue.id,
                ...envelope,
                syntheticDemo: synthetic,
              },
            });
          }}
        >
          <Text>
            {parent.issue.key} · {envelope.envelope.partId} / {envelope.envelope.siteId} ·{' '}
            {envelope.envelope.quantityLimit} whole units
          </Text>
          {envelope.predecessor && (
            <>
              <Text>Stopped predecessor · {envelope.predecessor.deviationId}</Text>
              <Text>Reason for the new limits · {envelope.predecessor.justification}</Text>
            </>
          )}
          <Instant label="Start (inclusive)" value={envelope.envelope.startsAtUtc} />
          <Instant label="Expiry (exclusive)" value={envelope.envelope.expiresAtUtc} />
          <Text>
            Source {source.issue.key}; save a draft for human review. This uses one of ten total
            stored deviation slots, retained after closure.
          </Text>
        </Confirm>
      )}
    </Stack>
  );
}
