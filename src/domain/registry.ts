import { validPolicy } from './ledger';
import {
  type DomainResult,
  type InstallationRegistry,
  LIMITS,
  type Permission,
  type ProjectPolicy,
} from './types';
import {
  accountId,
  fail,
  immutable,
  integer,
  issueId,
  keys,
  object,
  success,
  uuid,
} from './validation';
export const emptyRegistry = (): InstallationRegistry =>
  immutable({
    schemaVersion: 1,
    revision: 0,
    deviationCount: 0,
    projectPolicyCount: 0,
    deviationIds: [],
    projectIds: [],
  });
export function validRegistry(r: InstallationRegistry): boolean {
  return (
    object(r) &&
    keys(r, [
      'schemaVersion',
      'revision',
      'deviationCount',
      'projectPolicyCount',
      'deviationIds',
      'projectIds',
    ]) &&
    r.schemaVersion === 1 &&
    integer(r.revision) &&
    Array.isArray(r.deviationIds) &&
    r.deviationIds.every((v) => uuid(v) && v === v.toLowerCase()) &&
    Array.isArray(r.projectIds) &&
    r.projectIds.every(issueId) &&
    integer(r.deviationCount, 0, LIMITS.deviations) &&
    integer(r.projectPolicyCount, 0, LIMITS.projects) &&
    r.deviationCount === r.deviationIds.length &&
    r.projectPolicyCount === r.projectIds.length &&
    new Set(r.deviationIds).size === r.deviationCount &&
    new Set(r.projectIds).size === r.projectPolicyCount
  );
}
export function reserveDeviation(
  r: InstallationRegistry,
  id: string,
): DomainResult<InstallationRegistry> {
  if (!validRegistry(r) || !uuid(id)) return fail('INVALID_INPUT');
  id = id.toLowerCase();
  if (r.deviationIds.includes(id)) return fail('ALREADY_EXISTS');
  if (r.deviationCount >= LIMITS.deviations) return fail('DEVIATION_CAPACITY');
  if (!integer(r.revision + 1)) return fail('VERSION_CONFLICT');
  return success(
    immutable({
      ...r,
      revision: r.revision + 1,
      deviationCount: r.deviationCount + 1,
      deviationIds: [...r.deviationIds, id],
    }),
  );
}
export function configurePolicy(
  r: InstallationRegistry,
  projectId: string,
  reviewers: readonly string[],
  administration: { readonly projectId: string; readonly permission: Permission },
  existing: ProjectPolicy | null = null,
): DomainResult<{
  registry: InstallationRegistry;
  policy: ProjectPolicy;
  conditions: { registryRevision: number; policyRevision: number | null };
}> {
  if (
    !object(administration) ||
    administration.projectId !== projectId ||
    administration.permission !== 'GRANTED'
  )
    return fail('PERMISSION_DENIED');
  if (
    !validRegistry(r) ||
    !issueId(projectId) ||
    !Array.isArray(reviewers) ||
    !reviewers.length ||
    reviewers.length > LIMITS.reviewers ||
    !reviewers.every(accountId) ||
    new Set(reviewers).size !== reviewers.length
  )
    return fail('INVALID_INPUT');
  const listed = r.projectIds.includes(projectId);
  if (
    listed !== (existing !== null) ||
    (existing && (!validPolicy(existing) || existing.projectId !== projectId))
  )
    return fail('POLICY_UNAVAILABLE');
  if (!listed && r.projectPolicyCount >= LIMITS.projects) return fail('PROJECT_CAPACITY');
  const registry = listed
    ? r
    : {
        ...r,
        revision: r.revision + 1,
        projectPolicyCount: r.projectPolicyCount + 1,
        projectIds: [...r.projectIds, projectId],
      };
  if (!integer(registry.revision) || !integer((existing?.revision ?? 0) + 1))
    return fail('VERSION_CONFLICT');
  return success(
    immutable({
      registry,
      policy: {
        schemaVersion: 1,
        revision: (existing?.revision ?? 0) + 1,
        projectId,
        reviewerAccountIds: [...reviewers],
      },
      conditions: { registryRevision: r.revision, policyRevision: existing?.revision ?? null },
    }),
  );
}
