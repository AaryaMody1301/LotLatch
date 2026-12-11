// Controlled adapter only: real SDK serialization, in-memory atomic predicate evaluator.

import type { TransactionRequest } from '@forge/kvs/out/interfaces/kvs-api.js';
import { KvsImpl } from '@forge/kvs/out/kvs.js';
import { StorageApi } from '@forge/kvs/out/storage-api.js';
import type { IssueObservation, JiraGateway, PermissionName } from '../../src/backend/jira';
import {
  ENTITIES,
  policyKey,
  Repository,
  recordKey,
  registryKey,
  summaryKey,
} from '../../src/backend/repository';
import type { Permission } from '../../src/domain/types';
import { description, fixture } from '../domain/fixtures';

export async function backendFixture() {
  const f = await fixture(true, { quantityLimit: 100 });
  const state = new Map<string, unknown>();
  const key = (entity: string, k: string) => `${entity}/${k}`;
  const requests: TransactionRequest<unknown>[] = [];
  let failNext: 'CONFLICT' | 'ACK_LOSS' | 'SUMMARY' | null = null;
  const api = new StorageApi(async () => {
    throw new Error('No network in mock');
  });
  api.getEntity = async <T>(body: { entityName: string; key: string }) =>
    structuredClone(state.get(key(body.entityName, body.key))) as T | undefined;
  api.transact = async (r) => {
    requests.push(structuredClone(r));
    if (failNext === 'CONFLICT') {
      failNext = null;
      throw { code: 'CONDITIONAL_CHECK_FAILED', responseDetails: { status: 400 } };
    }
    if (failNext === 'SUMMARY') {
      failNext = null;
      throw new Error('Summary validation rejected');
    }
    const all = [...(r.set ?? []), ...(r.check ?? [])];
    for (const op of r.set ?? []) {
      if (
        Object.values(op.value as Record<string, unknown>).some(
          (value) => value === null || value === '',
        )
      )
        throw { code: 'INVALID_ENTITY_VALUE', responseDetails: { status: 400 } };
    }
    if (new Set(all.map((o) => o.key)).size !== all.length)
      throw new Error('Duplicate physical transaction keys');
    for (const op of all) {
      const old = state.get(key(op.entityName ?? '', op.key)) as { revision?: number } | undefined;
      const condition = op.conditions as unknown as {
        and: { field: string; condition: string; value?: number }[];
      };
      for (const c of condition?.and ?? []) {
        // SDK uses named operator keys; inspect via assertions in tests below.
        const entry = c as unknown as Record<string, unknown>;
        if (
          entry.property !== 'revision' ||
          !['EQUAL_TO', 'NOT_EXISTS'].includes(String(entry.condition))
        )
          throw new Error('Unexpected predicate');
        const matching = JSON.stringify(entry).includes('NOT_EXISTS')
          ? old === undefined
          : old?.revision === (entry.values as number[])[0];
        if (!matching) throw { code: 'CONDITIONAL_CHECK_FAILED', responseDetails: { status: 400 } };
      }
    }
    for (const op of r.set ?? [])
      state.set(key(op.entityName ?? '', op.key), structuredClone(op.value));
    if (failNext === 'ACK_LOSS') {
      failNext = null;
      throw new Error('Acknowledgement lost after committed state');
    }
    return undefined;
  };
  const repository = new Repository(new KvsImpl(api));
  state.set(key(ENTITIES.registry, registryKey), f.registry);
  state.set(key(ENTITIES.policy, policyKey('100')), f.ctx.policy);
  state.set(key(ENTITIES.record, recordKey(f.record.deviationId)), f.record);
  const { summarize } = await import('../../src/domain/ledger');
  const summary = summarize(f.record);
  if (!summary.ok) throw new Error('fixture invalid');
  state.set(key(ENTITIES.summary, summaryKey(f.record.deviationId)), {
    ...summary.value,
    sourceIssueId: f.record.sourceIssueId,
    restorationIssueId: null,
  });
  const permissions: Record<PermissionName, Permission> = {
    EDIT_ISSUES: 'GRANTED',
    ADMINISTER_PROJECTS: 'GRANTED',
    ADMINISTER: 'DENIED',
    CREATE_ISSUES: 'GRANTED',
  };
  let source: IssueObservation = {
    status: 'READABLE',
    issueId: '20000',
    projectId: '100',
    evidence: f.ctx.source,
    description: description(),
  };
  let parentVisible = true;
  let reads = 0;
  const jira: JiraGateway = {
    async project(id) {
      if (id !== '100') throw new Error('not actual project');
      return { id, key: 'SYN' };
    },
    async readIssue(id) {
      reads++;
      if (id === '10000')
        return parentVisible
          ? {
              status: 'READABLE',
              issueId: id,
              projectId: '100',
              evidence: f.ctx.source,
              description: description(),
            }
          : { status: 'DENIED' };
      return id === '20000' ? structuredClone(source) : { status: 'UNKNOWN' };
    },
    async permissions() {
      return { ...permissions };
    },
  };
  return {
    ...f,
    repository,
    state,
    requests,
    jira,
    permissions,
    actor: {
      accountId: 'reviewer',
      installationId: 'synthetic-installation',
      environmentType: 'DEVELOPMENT',
    },
    now: () => new Date(f.ctx.nowUtc),
    fail: (mode: typeof failNext) => {
      failNext = mode;
    },
    denySource: () => {
      source = { status: 'DENIED' };
    },
    driftSource: () => {
      source = {
        status: 'READABLE',
        issueId: '20000',
        projectId: '100',
        description: description('changed'),
        evidence: {
          status: 'READABLE',
          issueId: '20000',
          descriptionDigest: 'f'.repeat(64),
          observedAtUtc: f.ctx.nowUtc,
          canonicalizationVersion: 1,
        },
      };
    },
    hideParent: () => {
      parentVisible = false;
    },
    reads: () => reads,
  };
}
