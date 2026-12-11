// Finite DEVELOPMENT-only storage controls. Never product policy or a reset API.

import { summarize } from '../domain/ledger';
import { configurePolicy, emptyRegistry, validRegistry } from '../domain/registry';
import type { InstallationRegistry, ProjectPolicy } from '../domain/types';
import type { Demo } from './demo';
import { BackendFault } from './errors';
import { ENTITIES, revision } from './repository';

interface ControlRegistry {
  revision: number;
  kind: 'SYNTHETIC_REGISTRY';
  body: InstallationRegistry;
}
interface ControlPolicy {
  revision: number;
  kind: 'SYNTHETIC_POLICY';
  body: ProjectPolicy;
}
const key = 'control:project-registry-v1';
export async function policyControl(demo: Demo, action: 'STEP' | 'RACE_A' | 'RACE_B' | 'OBSERVE') {
  await demo.authorize();
  for (let attempt = 0; attempt < 3; attempt++) {
    const stored = await demo.repository.store.entity<ControlRegistry>(ENTITIES.control).get(key);
    const registry = stored?.body ?? emptyRegistry();
    if (
      !validRegistry(registry) ||
      (stored && (stored.kind !== 'SYNTHETIC_REGISTRY' || stored.revision !== registry.revision))
    )
      throw new BackendFault('INVALID_RECORD');
    const count = registry.projectPolicyCount;
    const observation = {
      evidenceLevel: 'LIVE_CES_SYNTHETIC_PROJECT_OBSERVATIONS' as const,
      configured: count,
      registryRevision: registry.revision,
    };
    if (action === 'OBSERVE' || (action === 'STEP' && count >= 9))
      return { ok: true as const, value: { ...observation, result: 'OBSERVED' } };
    if (action !== 'STEP' && count < 9) throw new BackendFault('CONFIGURATION_REQUIRED');
    const projectId =
      action === 'STEP' ? String(900001 + count) : action === 'RACE_A' ? '900010' : '900011';
    if (registry.projectIds.includes(projectId))
      return { ok: true as const, value: { ...observation, result: 'REPLAY' } };
    const next = configurePolicy(registry, projectId, ['synthetic-reviewer'], {
      projectId,
      permission: 'GRANTED',
    });
    if (!next.ok)
      return {
        ok: true as const,
        value: { ...observation, result: next.reasons[0] ?? 'PROJECT_CAPACITY' },
      };
    const p = next.value,
      policy: ControlPolicy = {
        revision: p.policy.revision,
        kind: 'SYNTHETIC_POLICY',
        body: p.policy,
      };
    const tx = demo.repository.store
      .transact()
      .set(
        key,
        { revision: p.registry.revision, kind: 'SYNTHETIC_REGISTRY', body: p.registry },
        { entityName: ENTITIES.control, conditions: revision(stored?.revision ?? null) },
      )
      .set(`control-policy:${projectId}`, policy, {
        entityName: ENTITIES.control,
        conditions: revision(null),
      });
    if ((await demo.repository.execute(tx)) === 'COMMITTED')
      return {
        ok: true as const,
        value: {
          ...observation,
          configured: p.registry.projectPolicyCount,
          registryRevision: p.registry.revision,
          result: 'ACCEPTED',
        },
      };
  }
  throw new BackendFault('VERSION_CONFLICT');
}
export async function predicateControl(demo: Demo, action: 'STALE_POLICY' | 'NOT_EXISTS') {
  await demo.authorize();
  const s = await demo.state(),
    id = s?.body.commands[0]?.deviationId;
  if (!id) throw new BackendFault('CONFIGURATION_REQUIRED');
  const visible = await demo.service.view(id);
  if (!visible.ok) throw new BackendFault(visible.reasons[0] ?? 'PERMISSION_DENIED');
  const record = visible.value.record,
    summary = summarize(record),
    policy = await demo.repository.policy(record.projectId);
  if (!summary.ok || !policy) throw new BackendFault('INVALID_RECORD');
  const before = JSON.stringify(record),
    oldSummary = JSON.stringify(await demo.repository.summary(id));
  const result = await demo.repository.commit({
    record,
    summary: summary.value,
    registry: null,
    conditions: {
      recordRevision: action === 'NOT_EXISTS' ? null : record.revision,
      policyRevision: action === 'STALE_POLICY' ? policy.revision - 1 : policy.revision,
      registryRevision: null,
    },
  });
  const unchanged =
    before === JSON.stringify(await demo.repository.record(id)) &&
    oldSummary === JSON.stringify(await demo.repository.summary(id));
  return { ok: true as const, value: { predicate: action, result, unchanged } };
}
