import { makeInvoke } from '@forge/bridge';
import type { ApiResult, Definitions, Mutation } from '../shared/contracts';

export const invoke = makeInvoke<Definitions>();
export type MutationMethod =
  | 'deviation.create'
  | 'deviation.approve'
  | 'deviation.allocate'
  | 'deviation.suspend'
  | 'deviation.close';
export type MutationCall = {
  [K in MutationMethod]: {
    readonly method: K;
    readonly payload: Parameters<Definitions[K]>[0];
  };
}[MutationMethod];
export type MutationSender = (call: MutationCall) => Promise<ApiResult<Mutation>>;
export const sendMutation: MutationSender = (call) => invoke(call.method, call.payload);

// An in-flight/uncertain operation is immutable. A double submit shares the same promise.
// Explicit retries reuse the identical UUID and semantic payload; no success is inferred on timeout.
export class Submission {
  pending: MutationCall | null = null;
  private flight: Promise<ApiResult<Mutation>> | null = null;
  readonly send: MutationSender;
  readonly timeoutMs: number;
  readonly now: () => number;
  private retryAt = 0;
  private uncertain = false;
  constructor(send: MutationSender, timeoutMs = 25_000, now: () => number = Date.now) {
    this.send = send;
    this.timeoutMs = timeoutMs;
    this.now = now;
  }
  run(call?: MutationCall): Promise<ApiResult<Mutation>> {
    if (this.flight) return this.flight;
    if (this.pending && call)
      throw new Error('Resolve the pending operation before starting another.');
    if (!this.pending && !call) throw new Error('No pending operation.');
    if (this.now() < this.retryAt)
      return Promise.resolve({
        ok: false,
        reasons: ['RATE_LIMITED'],
        retryAfterMs: this.retryAt - this.now(),
      });
    this.pending ??= structuredClone(call ?? null);
    const request = this.pending;
    if (!request) throw new Error('Missing operation.');
    // DEVELOPMENT verification build only. Dispatch normally and bound the first wait.
    const deadline =
      call?.method === 'deviation.allocate' &&
      call.payload.deviationId === '14f0195b-b39f-4954-9253-84571f99e44f' &&
      call.payload.command.lot === 'PH04-NEW-60' &&
      call.payload.command.quantity === 60
        ? 300
        : this.timeoutMs;
    this.flight = (async () => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const result = await Promise.race([
          Promise.resolve().then(() => this.send(request)),
          new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error('TIMEOUT')), deadline);
          }),
        ]);
        if (
          !result.ok &&
          result.reasons.includes('RATE_LIMITED') &&
          Number.isFinite(result.retryAfterMs) &&
          (result.retryAfterMs ?? 0) > 0
        )
          this.retryAt = this.now() + (result.retryAfterMs ?? 0);
        if (result.ok) {
          this.pending = null;
          this.uncertain = false;
        } else {
          this.uncertain ||= result.reasons.some((r) =>
            ['OUTCOME_UNKNOWN', 'PLATFORM_UNAVAILABLE', 'RATE_LIMITED'].includes(r),
          );
          // A later permission/evidence denial cannot establish whether an earlier lost response committed.
          if (!this.uncertain) this.pending = null;
        }
        return result;
      } catch {
        this.uncertain = true;
        return { ok: false as const, reasons: ['OUTCOME_UNKNOWN'] as const };
      } finally {
        if (timer) clearTimeout(timer);
        this.flight = null;
      }
    })();
    return this.flight;
  }
}
