import { router } from '@forge/bridge';
import {
  Box,
  Heading,
  Inline,
  Select,
  Spinner,
  Stack,
  Text,
  useProductContext,
} from '@forge/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Receipt } from '../domain/types';
import type { Mutation } from '../shared/contracts';
import type {
  Catalog,
  CatalogEntry,
  Detail,
  ProjectRef,
  ProtectiveDetail,
  Workspace,
} from '../shared/workspace';
import { invoke, type MutationCall, Submission, sendMutation } from './client';
import { DeviationDetail } from './DeviationDetail';
import { Action, EvaluationView, Field, Instant, Notice, Problems } from './Elements';
import { ReceiptView } from './Evidence';
import { NewRequest } from './NewRequest';
import { DemoSetup, Settings } from './Settings';

const entryId = (e: CatalogEntry) => (e.kind === 'VISIBLE' ? e.summary.deviationId : e.deviationId);
type Failure = Parameters<typeof Problems>[0];
type Panel = 'list' | 'detail' | 'new' | 'settings' | 'demo';

export function App() {
  const context = useProductContext();
  if (!context) return <Spinner label="Loading Jira context" />;
  const initialProject = String(
    context.extension.project?.id ?? context.extension.project?.key ?? '',
  );
  const parent =
    context.moduleKey === 'lotlatch-phase00-context'
      ? String(context.extension.issue?.id ?? '')
      : '';
  return <Product key={context.localId} initialProject={initialProject} parent={parent} />;
}

export function Product({
  initialProject,
  parent = '',
}: {
  initialProject: string;
  parent?: string;
}) {
  const [workspace, setWorkspace] = useState<Workspace | null>(null),
    [projects, setProjects] = useState<readonly ProjectRef[]>([]),
    [reference, setReference] = useState(initialProject),
    [catalog, setCatalog] = useState<Catalog | null>(null),
    [detail, setDetail] = useState<Detail | ProtectiveDetail | null>(null),
    [selected, setSelected] = useState(''),
    [panel, setPanel] = useState<Panel>('list'),
    [busy, setBusy] = useState(false),
    [failure, setFailure] = useState<Failure | null>(null),
    [receipt, setReceipt] = useState<
      Mutation | { disposition: 'HISTORY'; receipt: Receipt } | null
    >(null),
    [declined, setDeclined] = useState<string | null>(null),
    [pending, setPending] = useState(false),
    [query, setQuery] = useState(''),
    [predecessor, setPredecessor] = useState('');
  const [submission] = useState(() => new Submission(sendMutation));
  const writing = useRef(false);
  const locked = busy || pending;
  const open = useCallback(
    async (ref: string) => {
      setBusy(true);
      setFailure(null);
      setDeclined(null);
      setWorkspace(null);
      setCatalog(null);
      setDetail(null);
      setReceipt(null);
      setSelected('');
      try {
        const r = await invoke('workspace.open', { project: ref.trim().toUpperCase() });
        if (!r.ok) {
          setFailure(r);
          return;
        }
        setWorkspace(r.value);
        setReference(r.value.project.key);
        setPanel(r.value.configured ? 'list' : 'settings');
        if (r.value.configured) {
          const list = await invoke('workspace.catalog', {
            projectId: r.value.project.id,
            ...(parent ? { parentIssueId: parent } : {}),
          });
          if (!list.ok) {
            setFailure(list);
            return;
          }
          setCatalog(list.value);
          const first = list.value.entries[0];
          if (parent && first) {
            const id = entryId(first);
            setSelected(id);
            const d = await invoke('workspace.detail', { deviationId: id });
            if (d.ok) {
              if (first.kind === 'VISIBLE' && !('record' in d.value)) setCatalog(null);
              setDetail(d.value);
            } else {
              setCatalog(null);
              setFailure(d);
            }
          }
        }
      } catch {
        setCatalog(null);
        setFailure({ reasons: ['PLATFORM_UNAVAILABLE'] });
      } finally {
        setBusy(false);
      }
    },
    [parent],
  );
  useEffect(() => {
    let alive = true;
    void (async () => {
      if (initialProject) {
        await open(initialProject);
        return;
      }
      try {
        const r = await invoke('workspace.projects', {});
        if (alive && r.ok) setProjects(r.value);
        else if (alive && !r.ok) setFailure(r);
      } catch {
        if (alive) setFailure({ reasons: ['PLATFORM_UNAVAILABLE'] });
      }
    })();
    return () => {
      alive = false;
    };
  }, [initialProject, open]);
  async function choose(id: string, receiptId?: string) {
    if (locked) return;
    setSelected(id);
    setCatalog(null);
    setDetail(null);
    setReceipt(null);
    setFailure(null);
    setDeclined(null);
    setBusy(true);
    setPanel('detail');
    try {
      const r = await invoke('workspace.detail', { deviationId: id });
      if (!r.ok) setFailure(r);
      else {
        setDetail(r.value);
        if (receiptId && 'record' in r.value) {
          const event = r.value.record.journal.find((e) => e.operationId === receiptId);
          if (event) setReceipt({ disposition: 'HISTORY', receipt: event });
          else setFailure({ reasons: ['VERSION_CONFLICT'] });
        }
      }
    } catch {
      setFailure({ reasons: ['PLATFORM_UNAVAILABLE'] });
    } finally {
      setBusy(false);
    }
  }
  async function refresh(includeCatalog = true) {
    if (!workspace) return;
    setCatalog(null);
    setDetail(null);
    setReceipt(null);
    const w = await invoke('workspace.open', { project: workspace.project.id });
    if (!w.ok) {
      setWorkspace(null);
      setCatalog(null);
      setDetail(null);
      setReceipt(null);
      setFailure(w);
      return;
    }
    setWorkspace(w.value);
    if (includeCatalog && w.value.configured) {
      const r = await invoke('workspace.catalog', {
        projectId: w.value.project.id,
        ...(parent ? { parentIssueId: parent } : {}),
      });
      if (r.ok) setCatalog(r.value);
      else {
        setCatalog(null);
        setDetail(null);
        setReceipt(null);
        setFailure(r);
      }
    }
  }
  async function mutate(call?: MutationCall) {
    if (writing.current) return;
    writing.current = true;
    let acknowledged = false;
    setBusy(true);
    setFailure(null);
    setDeclined(null);
    setCatalog(null);
    setDetail(null);
    setReceipt(null);
    try {
      const r = await submission.run(call);
      setPending(submission.pending !== null);
      if (!r.ok) {
        if (!submission.pending && call?.method === 'deviation.allocate')
          setDeclined(call.payload.command.operationId);
        setFailure(r);
        return;
      }
      const id = r.value.receipt.deviationId;
      acknowledged = true;
      setSelected(id);
      setPanel('detail');
      await refresh(false);
      const d = await invoke('workspace.detail', { deviationId: id });
      if (d.ok) {
        setDetail(d.value);
        if ('record' in d.value || 'sourceStatus' in r.value.receipt) setReceipt(r.value);
      } else setFailure(d);
    } catch {
      setPending(submission.pending !== null);
      setFailure({ reasons: [acknowledged ? 'PLATFORM_UNAVAILABLE' : 'OUTCOME_UNKNOWN'] });
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }
  async function demoDone(id?: string) {
    await refresh(!id);
    if (id) {
      setSelected(id);
      const d = await invoke('workspace.detail', { deviationId: id });
      if (d.ok) setDetail(d.value);
      else setFailure(d);
      setPanel('detail');
    }
  }
  function navigate(next: Panel) {
    if (locked) return;
    if (next === 'list' && workspace) {
      void open(workspace.project.id);
      return;
    }
    setPanel(next);
    setFailure(null);
    setDeclined(null);
    setReceipt(null);
    if (next !== 'detail') setDetail(null);
  }
  const filtered =
    catalog?.entries.filter((e) =>
      `${e.parentKey} ${e.kind === 'VISIBLE' ? `${e.partId} ${e.siteId} ${e.summary.lifecycle}` : 'UNKNOWN'}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    ) ?? [];
  return (
    <Stack space="space.200">
      <Heading as="h2">LotLatch</Heading>
      <Text>Keep temporary exceptions temporary.</Text>
      {!parent && (
        <Text>
          Allocate authorized temporary allowance to proposed lots in Jira. LotLatch does not
          measure physical usage or operate production.
        </Text>
      )}
      {busy && <Spinner label="Checking current Jira evidence and recorded state" />}
      {failure && <Problems {...failure} />}
      {failure && declined && <Text size="small">Declined allocation request · {declined}</Text>}
      {pending && (
        <>
          <Notice title="Submission pending verification" warning>
            The server may already have recorded this request. Keep this page open. When connected,
            retry with the same ID and inputs. An accepted request returns its original receipt.
            After a reload, check the journal before starting another request.
          </Notice>
          <Text size="small">
            Pending operation:{' '}
            {submission.pending?.payload &&
              ('command' in submission.pending.payload
                ? submission.pending.payload.command.operationId
                : submission.pending.payload.operationId)}
          </Text>
          <Action primary disabled={busy} onClick={() => mutate()}>
            Retry pending operation safely
          </Action>
        </>
      )}
      {!workspace && !busy && (
        <>
          <Heading as="h3">Choose your Jira project</Heading>
          <Text>
            Choose a project you can read. Setup requires verified administration of the selected
            owned project.
          </Text>
          {projects.length > 0 && (
            <>
              <Text>
                First ten accessible projects; a project key can also be entered directly.
              </Text>
              <Select
                id="project-selection"
                options={projects.map((p) => ({ label: p.key, value: p.id }))}
                onChange={(v) => {
                  if (v && !Array.isArray(v)) setReference(v.value);
                }}
              />
            </>
          )}
          <Field
            id="project-key"
            label="Owned project key"
            value={reference}
            onChange={setReference}
            disabled={locked}
          />
          <Action primary disabled={locked || !reference.trim()} onClick={() => open(reference)}>
            Open selected project
          </Action>
        </>
      )}
      {workspace && (
        <>
          <Text>
            Project {workspace.project.key}
            {parent ? ' · Issue context' : ' · Project workbench'}
          </Text>
          {parent ? (
            <>
              <Action
                primary
                disabled={locked}
                onClick={() =>
                  router.navigate({
                    target: 'module',
                    moduleKey: 'lotlatch-phase00-project',
                    projectKey: workspace.project.key,
                  })
                }
              >
                Open full allowance workflow
              </Action>
              <Action disabled={locked} onClick={() => open(workspace.project.id)}>
                Recheck issue allowances
              </Action>
              {!workspace.configured && <Problems reasons={['CONFIGURATION_REQUIRED']} />}
              {catalog?.entries.length === 0 && (
                <Notice title="No currently readable allowance recorded for this issue">
                  Open the project workbench to inspect setup or create a request with current Edit
                  Issues permission. Inaccessible record details are withheld.
                </Notice>
              )}
              {catalog &&
                catalog.entries.length > 1 &&
                catalog.entries.map((e) => (
                  <Action key={entryId(e)} disabled={locked} onClick={() => choose(entryId(e))}>
                    {e.parentKey} ·{' '}
                    {e.kind === 'VISIBLE'
                      ? `${e.partId} / ${e.siteId} · ${e.summary.lifecycle}`
                      : 'Source UNKNOWN · protective workflow'}
                  </Action>
                ))}
              {detail &&
                ('record' in detail ? (
                  <>
                    <Text>
                      {detail.record.envelope.partId} / {detail.record.envelope.siteId} ·{' '}
                      {detail.record.lifecycle}
                    </Text>
                    <EvaluationView value={detail.evaluation} />
                    <Instant label="Expiry" value={detail.record.envelope.expiresAtUtc} />
                    <Instant label="Latest observation" value={detail.observedAtUtc} />
                  </>
                ) : (
                  <Notice title="Source UNKNOWN" warning>
                    Only authorized protective actions are available in the full workflow. No stored
                    source detail or balance is shown.
                  </Notice>
                ))}
            </>
          ) : (
            <>
              <Inline space="space.100" shouldWrap>
                <Action
                  primary
                  disabled={locked || !workspace.configured}
                  onClick={() => {
                    setPredecessor('');
                    navigate('new');
                  }}
                >
                  New request
                </Action>
                <Action disabled={locked} onClick={() => navigate('list')}>
                  Allowances
                </Action>
                <Action disabled={locked} onClick={() => navigate('demo')}>
                  Synthetic demo
                </Action>
                <Action disabled={locked} onClick={() => navigate('settings')}>
                  Settings
                </Action>
                <Action
                  disabled={locked}
                  onClick={async () => {
                    setWorkspace(null);
                    setCatalog(null);
                    setDetail(null);
                    setReceipt(null);
                    try {
                      const r = await invoke('workspace.projects', {});
                      if (r.ok) setProjects(r.value);
                      else setFailure(r);
                    } catch {
                      setFailure({ reasons: ['PLATFORM_UNAVAILABLE'] });
                    }
                  }}
                >
                  Choose project
                </Action>
                <Action
                  disabled={locked}
                  onClick={async () => {
                    setDetail(null);
                    setReceipt(null);
                    setCatalog(null);
                    setBusy(true);
                    try {
                      await refresh();
                    } catch {
                      setWorkspace(null);
                      setFailure({ reasons: ['PLATFORM_UNAVAILABLE'] });
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Recheck project
                </Action>
              </Inline>
              {!workspace.configured && panel !== 'settings' && (
                <Problems reasons={['CONFIGURATION_REQUIRED']} />
              )}
              {panel === 'list' && (
                <>
                  <Heading as="h3">Currently authorized allowances</Heading>
                  <Text>
                    Ten total stored deviations per installation; closing does not free a slot. Ten
                    configured projects maximum. Only currently authorized records appear below.
                  </Text>
                  {workspace.settings?.recordsFull && <Problems reasons={['DEVIATION_CAPACITY']} />}
                  <Field
                    id="list-filter"
                    label="Filter visible allowances"
                    value={query}
                    onChange={setQuery}
                    required={false}
                    hint="Local search of this bounded authorized set: parent, part, site or lifecycle."
                  />
                  {!catalog && !busy && workspace.configured && (
                    <Notice title="Allowance list not currently verified" warning>
                      Recheck the project to fetch currently authorized allowances. Previously
                      observed rows have been cleared.
                    </Notice>
                  )}
                  {catalog?.entries.length === 0 && (
                    <Notice title="No currently readable allowances">
                      Use existing work items to create a request, or explicitly prepare a synthetic
                      demo. Inaccessible details are withheld.
                    </Notice>
                  )}
                  {filtered.map((e) => (
                    <Box
                      key={entryId(e)}
                      padding="space.150"
                      backgroundColor="color.background.neutral"
                    >
                      <Stack space="space.100">
                        <Heading as="h3">
                          {e.parentKey} ·{' '}
                          {e.kind === 'VISIBLE' ? `${e.partId} / ${e.siteId}` : 'Source UNKNOWN'}
                        </Heading>
                        {e.kind === 'VISIBLE' ? (
                          <>
                            <Text>
                              {e.summary.lifecycle} · Allocated {e.summary.allocatedUnits} / Limit{' '}
                              {e.summary.quantityLimit} units · Remaining{' '}
                              {e.summary.quantityLimit - e.summary.allocatedUnits} units
                            </Text>
                            <Instant label="Expiry" value={e.summary.expiresAtUtc} />
                            <Text>
                              Sources readable as observed. Open to evaluate current eligibility.
                            </Text>
                          </>
                        ) : (
                          <Text>
                            Authorized protective actions only. No cached source, lifecycle,
                            quantity, revision or history is shown.
                          </Text>
                        )}
                        <Action disabled={locked} onClick={() => choose(entryId(e))}>
                          {e.kind === 'VISIBLE'
                            ? `Open allowance ${e.partId} ${entryId(e).slice(0, 8)}`
                            : `Open protective workflow ${entryId(e).slice(0, 8)}`}
                        </Action>
                      </Stack>
                    </Box>
                  ))}
                  {catalog && <Instant label="Catalog observed" value={catalog.observedAtUtc} />}
                </>
              )}
              {panel === 'new' && (
                <NewRequest
                  key={predecessor || 'new'}
                  workspace={workspace}
                  locked={locked}
                  mutate={mutate}
                  predecessorId={predecessor}
                />
              )}
              {panel === 'settings' && (
                <Settings
                  key={`${workspace.project.id}:${workspace.settings?.policy?.revision ?? 0}`}
                  workspace={workspace}
                  locked={locked}
                  refresh={async () => {
                    await refresh();
                    setPanel('list');
                  }}
                />
              )}
              {panel === 'demo' && (
                <DemoSetup workspace={workspace} locked={locked} done={demoDone} />
              )}
              {panel === 'detail' && (
                <>
                  <Action disabled={locked || !selected} onClick={() => choose(selected)}>
                    Recheck selected allowance
                  </Action>
                  {receipt && (
                    <ReceiptView
                      receipt={receipt.receipt}
                      mode={receipt.disposition}
                      limit={
                        detail && 'record' in detail
                          ? detail.record.envelope.quantityLimit
                          : undefined
                      }
                    />
                  )}
                  {detail && (
                    <DeviationDetail
                      key={selected}
                      openReceipt={(operationId) => choose(selected, operationId)}
                      unavailable={(problem) => {
                        setReceipt(null);
                        setCatalog(null);
                        setDetail(null);
                        setFailure(problem);
                      }}
                      detail={detail}
                      projectId={workspace.project.id}
                      locked={locked}
                      mutate={mutate}
                      successor={(id) => {
                        setPredecessor(id);
                        navigate('new');
                      }}
                    />
                  )}
                </>
              )}
            </>
          )}
        </>
      )}
    </Stack>
  );
}
