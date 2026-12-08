import api, { getAppContext, route } from '@forge/api';
import type { Authorization } from './contract';

const issueKey = /^[A-Z][A-Z0-9_]{1,31}-[1-9][0-9]{0,9}$/;

function configuredKey(name: string): string {
  const key = process.env[name];
  if (!key || !issueKey.test(key)) throw new Error('PROOF_CONFIGURATION_REQUIRED');
  return key;
}

export function authorizeOperator(context: Record<string, unknown>): string {
  if (getAppContext().environmentType !== 'DEVELOPMENT' || process.env.PHASE00_ENABLED !== 'true')
    throw new Error('PROOF_DISABLED');
  const actor = context.accountId;
  if (typeof actor !== 'string' || !actor || actor !== process.env.PHASE00_OPERATOR_ACCOUNT_ID)
    throw new Error('PROOF_OPERATOR_REQUIRED');
  return actor;
}

async function readIssue(key: string): Promise<{ id: string; projectId: string }> {
  const response = await api.asUser().requestJira(route`/rest/api/3/issue/${key}?fields=project`, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error('JIRA_SOURCE_UNAVAILABLE');
  const body: unknown = await response.json();
  const issue = body as { id?: unknown; fields?: { project?: { id?: unknown } } };
  if (
    typeof issue?.id !== 'string' ||
    !/^[0-9]{1,20}$/.test(issue.id) ||
    typeof issue.fields?.project?.id !== 'string' ||
    !/^[0-9]{1,20}$/.test(issue.fields.project.id)
  )
    throw new Error('JIRA_RESPONSE_INVALID');
  return { id: issue.id, projectId: issue.fields.project.id };
}

export async function authorize(context: Record<string, unknown>): Promise<Authorization> {
  const actorAccountId = authorizeOperator(context);
  const parent = await readIssue(configuredKey('PHASE00_PARENT_ISSUE_KEY'));
  const permissions = await api
    .asUser()
    .requestJira(route`/rest/api/3/mypermissions?issueId=${parent.id}&permissions=EDIT_ISSUES`, {
      headers: { Accept: 'application/json' },
    });
  if (!permissions.ok) throw new Error('JIRA_PERMISSION_UNAVAILABLE');
  const data = await permissions.json();
  if (data?.permissions?.EDIT_ISSUES?.havePermission !== true)
    throw new Error('JIRA_EDIT_REQUIRED');
  const source = await readIssue(configuredKey('PHASE00_SOURCE_ISSUE_KEY'));
  return {
    actorAccountId,
    parentIssueId: parent.id,
    sourceIssueId: source.id,
    sourceObservedAtUtc: new Date().toISOString(),
  };
}

export async function deniedSource(context: Record<string, unknown>) {
  // No storage or cached evidence is read, even when the configured negative source is inaccessible.
  await authorize(context);
  const key = configuredKey('PHASE00_DENIED_ISSUE_KEY');
  const response = await api.asUser().requestJira(route`/rest/api/3/issue/${key}?fields=project`, {
    headers: { Accept: 'application/json' },
  });
  if (response.status !== 403 && response.status !== 404)
    throw new Error('NEGATIVE_SOURCE_NOT_ESTABLISHED');
  // Jira may mask inaccessible objects as 404. This cannot prove a permission revoke by itself.
  return {
    status: response.status,
    source: 'UNKNOWN' as const,
    test: 'UNAVAILABLE_SOURCE_ONLY' as const,
  };
}
