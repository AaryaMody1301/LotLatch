import api, { type APIResponse, type RequestProductMethod, route } from '@forge/api';
import { fingerprintDescription } from '../domain/canonicalize';
import { type Evidence, LIMITS, type Permission } from '../domain/types';
import { issueId, object } from '../domain/validation';
import { BackendFault } from './errors';

export type IssueObservation =
  | {
      status: 'READABLE';
      issueId: string;
      key?: string;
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
    this.deadline = now() + LIMITS.observationMs;
    this.request = request;
    this.now = now;
    this.sleep = sleep;
    this.random = random;
  }

  retryAfter(response: APIResponse): number {
    const h = response.headers.get('Retry-After')?.trim();
    if (!h) return 0;
    const ms = /^\d+(\.\d+)?$/.test(h) ? Number(h) * 1000 : Date.parse(h) - this.now();
    return Number.isNaN(ms) ? 0 : Math.min(Number.MAX_SAFE_INTEGER / 2, Math.max(0, Math.ceil(ms)));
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
      if (this.now() >= this.deadline) throw new BackendFault('PLATFORM_UNAVAILABLE');
      if (response.status !== 429 && response.status < 500) return response;
      const minimum = this.retryAfter(response);
      const wait = Math.max(minimum, 250 * 2 ** attempt) + Math.floor(this.random() * 100);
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
      if (this.now() >= this.deadline) throw new BackendFault('PLATFORM_UNAVAILABLE');
      return JSON.parse(text);
    } catch {
      throw new BackendFault('PLATFORM_UNAVAILABLE');
    }
  }

  async readIssue(id: string): Promise<IssueObservation> {
    if (!issueId(id)) throw new BackendFault('INVALID_INPUT');
    return this.fetchIssue(id, id);
  }

  async resolveIssue(reference: string): Promise<IssueObservation> {
    if (
      typeof reference !== 'string' ||
      !/^(?:[1-9][0-9]{0,19}|[A-Z][A-Z0-9_]{0,31}-[1-9][0-9]{0,19})$/.test(reference)
    )
      throw new BackendFault('INVALID_INPUT');
    const selected = await this.fetchIssue(reference);
    if (selected.status !== 'READABLE') return selected;
    // Search/key resolution is discovery; the final observation is a direct numeric-ID read.
    return this.readIssue(selected.issueId);
  }

  private async fetchIssue(reference: string, expectedId?: string): Promise<IssueObservation> {
    let response: APIResponse;
    try {
      response = await this.get(route`/rest/api/3/issue/${reference}?fields=project,description`);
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
        !issueId(body.id) ||
        (expectedId !== undefined && body.id !== expectedId) ||
        !object(body.fields) ||
        !object(body.fields.project) ||
        !issueId(body.fields.project.id)
      )
        return { status: 'UNKNOWN' };
      const digest = await fingerprintDescription(body.fields.description);
      return {
        status: 'READABLE',
        issueId: body.id,
        ...(typeof body.key === 'string' && /^[A-Z][A-Z0-9_]{0,31}-[1-9][0-9]*$/.test(body.key)
          ? { key: body.key }
          : {}),
        projectId: body.fields.project.id,
        description: body.fields.description,
        evidence: digest.ok
          ? {
              status: 'READABLE',
              issueId: body.id,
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
    return this.resolveProject(id);
  }
  async resolveProject(reference: string): Promise<{ id: string; key: string }> {
    if (
      typeof reference !== 'string' ||
      !/^(?:[1-9][0-9]{0,19}|[A-Z][A-Z0-9_]{0,31})$/.test(reference)
    )
      throw new BackendFault('INVALID_INPUT');
    const response = await this.get(route`/rest/api/3/project/${reference}`);
    if (!response.ok) throw new BackendFault('PERMISSION_DENIED');
    const body = await this.json(response);
    if (
      !object(body) ||
      !issueId(body.id) ||
      (issueId(reference) && body.id !== reference) ||
      (!issueId(reference) && body.key !== reference) ||
      typeof body.key !== 'string' ||
      !/^[A-Z][A-Z0-9_]{1,31}$/.test(body.key)
    )
      throw new BackendFault('PLATFORM_UNAVAILABLE');
    return { id: body.id, key: body.key };
  }
  async projects(): Promise<readonly { id: string; key: string }[]> {
    const response = await this.get(route`/rest/api/3/project/search?maxResults=10&orderBy=key`);
    if (!response.ok) throw new BackendFault('PERMISSION_DENIED');
    const body = await this.json(response);
    if (!object(body) || !Array.isArray(body.values) || body.values.length > 10)
      throw new BackendFault('PLATFORM_UNAVAILABLE');
    return body.values.map((p: unknown) => {
      if (
        !object(p) ||
        !issueId(p.id) ||
        typeof p.key !== 'string' ||
        !/^[A-Z][A-Z0-9_]{0,31}$/.test(p.key)
      )
        throw new BackendFault('PLATFORM_UNAVAILABLE');
      return { id: p.id, key: p.key };
    });
  }
}
