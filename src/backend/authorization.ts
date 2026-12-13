import { getAppContext } from '@forge/api';
import type { Context, Deviation, ProjectPolicy } from '../domain/types';
import { accountId, uuid } from '../domain/validation';
import { BackendFault } from './errors';
import type { IssueObservation, JiraGateway } from './jira';

export interface Actor {
  readonly accountId: string;
  readonly installationId: string;
  readonly environmentType: string;
}
export interface ObservedContext extends Context {
  readonly parentKey: string;
  readonly sourceKey: string | null;
  readonly sourceDocument: unknown;
}
// Runtime app/installation come from Forge, accountId is overwritten by resolver SDK principal.
export function trustedActor(
  context: Readonly<{ accountId?: unknown; installContext?: unknown }>,
): Actor {
  if (
    !accountId(context.accountId) ||
    typeof context.installContext !== 'string' ||
    !context.installContext.startsWith('ari:cloud:jira::site/')
  )
    throw new BackendFault('PERMISSION_DENIED');
  const runtime = getAppContext();
  if (
    !accountId(context.accountId) ||
    typeof context.installContext !== 'string' ||
    !context.installContext.startsWith('ari:cloud:jira::site/') ||
    !uuid(runtime.installationAri.installationId) ||
    runtime.appAri.appId !== '400d2e6b-d33d-46a2-8864-6c7850abfd2a'
  )
    throw new BackendFault('PERMISSION_DENIED');
  return {
    accountId: context.accountId,
    installationId: runtime.installationAri.installationId,
    environmentType: runtime.environmentType,
  };
}

// Match direct observations to the chosen project, even for callers bypassing discovery.
function inProject(item: IssueObservation, projectId: string): IssueObservation {
  return item.status === 'READABLE' && item.projectId !== projectId ? { status: 'UNKNOWN' } : item;
}

export async function observe(
  actor: Actor,
  record: Pick<Deviation, 'parentIssueId' | 'projectId' | 'sourceIssueId'>,
  policy: ProjectPolicy,
  jira: JiraGateway,
  now: () => Date,
  restorationId?: string,
): Promise<ObservedContext> {
  // Parent first. Never fetch/return a cached source through an unreadable parent.
  const parent = await jira.readIssue(record.parentIssueId);
  if (parent.status !== 'READABLE' || parent.projectId !== record.projectId)
    throw new BackendFault('PARENT_UNAVAILABLE');
  const permission = await jira.permissions({ issueId: parent.issueId });
  const source =
    record.sourceIssueId === parent.issueId
      ? parent
      : inProject(await jira.readIssue(record.sourceIssueId), record.projectId);
  const restoration = restorationId
    ? inProject(await jira.readIssue(restorationId), record.projectId)
    : null;
  return {
    actorAccountId: actor.accountId,
    nowUtc: now().toISOString(),
    policy,
    parent: { status: 'READABLE', issueId: parent.issueId, projectId: parent.projectId },
    edit: permission.EDIT_ISSUES,
    source: source.status === 'READABLE' ? source.evidence : { status: source.status },
    parentKey: parent.key ?? parent.issueId,
    sourceKey: source.status === 'READABLE' ? (source.key ?? source.issueId) : null,
    sourceDocument:
      source.status === 'READABLE' && source.evidence.status === 'READABLE'
        ? source.description
        : null,
    ...(restoration
      ? {
          restoration:
            restoration.status === 'READABLE'
              ? restoration.evidence
              : { status: restoration.status },
        }
      : {}),
  };
}

export async function administrator(jira: JiraGateway, projectId: string): Promise<void> {
  await jira.project(projectId);
  const p = await jira.permissions({ projectId });
  if (p.ADMINISTER_PROJECTS !== 'GRANTED' && p.ADMINISTER !== 'GRANTED')
    throw new BackendFault('PERMISSION_DENIED');
}

export function developmentOperator(actor: Actor, projectId: string): void {
  if (
    actor.environmentType !== 'DEVELOPMENT' ||
    process.env.PHASE03_ENABLED !== 'true' ||
    actor.accountId !== process.env.PHASE03_OPERATOR_ACCOUNT_ID ||
    projectId !== process.env.PHASE03_PROJECT_ID
  )
    throw new BackendFault('PERMISSION_DENIED');
}
