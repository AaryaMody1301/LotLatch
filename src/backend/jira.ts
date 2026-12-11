import api, { type APIResponse, type RequestProductMethod, route } from '@forge/api';
import { fingerprintDescription } from '../domain/canonicalize';
import type { Evidence, Permission } from '../domain/types';
import { issueId, object } from '../domain/validation';
import { BackendFault } from './errors';

export type IssueObservation =
  | {
      status: 'READABLE';
      issueId: string;
      projectId: string;
      evidence: Evidence;
      description: unknown;
    }
  | { status: 'UNKNOWN' | 'DENIED'; httpStatus?: number };
export type PermissionName = 'EDIT_ISSUES' | 'ADMINISTER_PROJECTS' | 'ADMINISTER' | 'CREATE_ISSUES';
export interface JiraGateway {
  readIssue(id: string): Promise<IssueObservation>;
  project(id: string): Promise<{ id: string; key: string }>;
  permissions(
    scope: { issueId: string } | { projectId: string },
  ): Promise<Record<PermissionName, Permission>>;
}
const permissionNames = [
  'EDIT_ISSUES',
  'ADMINISTER_PROJECTS',
  'ADMINISTER',
  'CREATE_ISSUES',
] as const;
const unknownPermissions = (): Record<PermissionName, Permission> => ({
  EDIT_ISSUES: 'UNKNOWN',
  ADMINISTER_PROJECTS: 'UNKNOWN',
  ADMINISTER: 'UNKNOWN',
  CREATE_ISSUES: 'UNKNOWN',
});

export class Jira implements JiraGateway {
  readonly deadline: number;
  readonly request: RequestProductMethod;
  readonly now: () => number;
  readonly sleep: (ms: number) => Promise<void>;
  readonly random: () => number;
  constructor(
    request: RequestProductMethod = (path, init) => api.asUser().requestJira(path, init),
    now: () => number = Date.now,
    sleep: (ms: number) => Promise<void> = (ms) =>
      new Promise((resolve) => setTimeout(resolve, ms)),
    random: () => number = Math.random,
  ) {
    this.deadline = now() + 12_000;
    this.request = request;
    this.now = now;
    this.sleep = sleep;
    this.random = random;
  }

  async get(path: Parameters<RequestProductMethod>[0]): Promise<APIResponse> {
    for (let attempt = 0; attempt < 3; attempt++) {
      const remaining = this.deadline - this.now();
      if (remaining <= 0) throw new BackendFault('PLATFORM_UNAVAILABLE');
      let response: APIResponse;
      try {
        response = await this.request(path, {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(Math.max(1, Math.min(3000, remaining))),
        });
      } catch {
        if (attempt === 2) throw new BackendFault('PLATFORM_UNAVAILABLE');
        await this.pause(200 * 2 ** attempt);
        continue;
      }
      if (response.status !== 429 && response.status < 500) return response;
      const header = response.headers.get('Retry-After');
      const minimum =
        header === null
          ? 0
          : /^\d+(\.\d+)?$/.test(header)
            ? Number(header) * 1000
            : Math.max(0, Date.parse(header) - this.now());
      const wait =
        Math.max(Number.isFinite(minimum) ? minimum : 0, 250 * 2 ** attempt) +
        Math.floor(this.random() * 100);
      if (attempt === 2 || wait > 2000 || this.now() + wait + 250 >= this.deadline)
        throw new BackendFault(
          response.status === 429 ? 'RATE_LIMITED' : 'PLATFORM_UNAVAILABLE',
          response.status === 429 ? Math.ceil(wait) : undefined,
        );
      await this.pause(wait);
    }
    throw new BackendFault('PLATFORM_UNAVAILABLE');
  }

  private async pause(ms: number) {
    if (this.now() + ms >= this.deadline) throw new BackendFault('PLATFORM_UNAVAILABLE');
    await this.sleep(ms);
  }

  async json(response: APIResponse): Promise<unknown> {
    const length = Number(response.headers.get('Content-Length') ?? 0);
    if (length > 131_072) throw new BackendFault('PLATFORM_UNAVAILABLE');
    try {
      const text = await response.text();
      if (Buffer.byteLength(text, 'utf8') > 131_072) throw new Error('BODY_LIMIT');
      return JSON.parse(text);
    } catch {
      throw new BackendFault('PLATFORM_UNAVAILABLE');
    }
  }

  async readIssue(id: string): Promise<IssueObservation> {
    if (!issueId(id)) throw new BackendFault('INVALID_INPUT');
    let response: APIResponse;
    try {
      response = await this.get(route`/rest/api/3/issue/${id}?fields=project,description`);
    } catch (error) {
      if (error instanceof BackendFault && error.code === 'RATE_LIMITED') throw error;
      return { status: 'UNKNOWN' };
    }
    if (!response.ok)
      return {
        status: response.status === 403 ? 'DENIED' : 'UNKNOWN',
        httpStatus: response.status,
      };
    try {
      const body = await this.json(response);
      if (
        !object(body) ||
        body.id !== id ||
        !object(body.fields) ||
        !object(body.fields.project) ||
        !issueId(body.fields.project.id)
      )
        return { status: 'UNKNOWN' };
      const digest = await fingerprintDescription(body.fields.description);
      return {
        status: 'READABLE',
        issueId: id,
        projectId: body.fields.project.id,
        description: body.fields.description,
        evidence: digest.ok
          ? {
              status: 'READABLE',
              issueId: id,
              descriptionDigest: digest.value.digest,
              observedAtUtc: new Date(this.now()).toISOString(),
              canonicalizationVersion: 1,
            }
          : { status: 'UNKNOWN' },
      };
    } catch {
      return { status: 'UNKNOWN' };
    }
  }

  async permissions(
    scope: { issueId: string } | { projectId: string },
  ): Promise<Record<PermissionName, Permission>> {
    const id = 'issueId' in scope ? scope.issueId : scope.projectId;
    if (!issueId(id)) throw new BackendFault('INVALID_INPUT');
    const names = permissionNames.join(',');
    const path =
      'issueId' in scope
        ? route`/rest/api/3/mypermissions?issueId=${id}&permissions=${names}`
        : route`/rest/api/3/mypermissions?projectId=${id}&permissions=${names}`;
    const response = await this.get(path);
    if (!response.ok) return unknownPermissions();
    const data = await this.json(response);
    const result = unknownPermissions();
    if (object(data) && object(data.permissions)) {
      for (const name of permissionNames) {
        const entry = data.permissions[name];
        if (object(entry) && typeof entry.havePermission === 'boolean')
          result[name] = entry.havePermission ? 'GRANTED' : 'DENIED';
      }
    }
    return result;
  }
  async project(id: string): Promise<{ id: string; key: string }> {
    if (!issueId(id)) throw new BackendFault('INVALID_INPUT');
    const response = await this.get(route`/rest/api/3/project/${id}`);
    if (!response.ok) throw new BackendFault('PERMISSION_DENIED');
    const body = await this.json(response);
    if (
      !object(body) ||
      body.id !== id ||
      typeof body.key !== 'string' ||
      !/^[A-Z][A-Z0-9_]{1,31}$/.test(body.key)
    )
      throw new BackendFault('PLATFORM_UNAVAILABLE');
    return { id, key: body.key };
  }
}
