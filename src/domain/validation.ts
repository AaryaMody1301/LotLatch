import { type DomainResult, type Envelope, LIMITS, type Reason } from './types';
export const fail = (...reasons: Reason[]): DomainResult<never> => ({
  ok: false,
  reasons: [...new Set(reasons)],
});
export const success = <T>(value: T): DomainResult<T> => ({ ok: true, value });
export const integer = (v: unknown, min = 0, max = 2_147_483_647): v is number =>
  typeof v === 'number' && Number.isSafeInteger(v) && v >= min && v <= max;
export const issueId = (v: unknown): v is string =>
  typeof v === 'string' && /^[1-9][0-9]{0,19}$/.test(v);
export const accountId = (v: unknown): v is string =>
  typeof v === 'string' && /^[A-Za-z0-9:_-]{1,96}$/.test(v);
export const digest = (v: unknown): v is string =>
  typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
export const uuid = (v: unknown): v is string =>
  typeof v === 'string' &&
  /^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(v);
export function object(v: unknown): v is Record<string, unknown> {
  return (
    typeof v === 'object' &&
    v !== null &&
    !Array.isArray(v) &&
    (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null)
  );
}
export function keys(v: Record<string, unknown>, allowed: readonly string[]): boolean {
  return Reflect.ownKeys(v).every(
    (k) =>
      typeof k === 'string' &&
      allowed.includes(k) &&
      Object.getOwnPropertyDescriptor(v, k)?.get === undefined &&
      Object.getOwnPropertyDescriptor(v, k)?.set === undefined,
  );
}
export function bytes(v: unknown): number {
  try {
    return new TextEncoder().encode(JSON.stringify(v)).byteLength;
  } catch {
    return Infinity;
  }
}
export const boundedText = (v: unknown, limit: number, allowEmpty = false): v is string =>
  typeof v === 'string' &&
  (allowEmpty || v.trim().length > 0) &&
  new TextEncoder().encode(v).byteLength <= limit;
export function normalizeLot(v: unknown, length = 40): DomainResult<string> {
  if (typeof v !== 'string' || v.length > 256) return fail('INVALID_INPUT');
  const trimmed = v.trim();
  // biome-ignore lint/suspicious/noControlCharactersInRegex: reject non-ASCII before any case folding.
  if (/[^\x00-\x7f]/.test(trimmed)) return fail('INVALID_INPUT');
  const value = trimmed.toUpperCase();
  return value.length <= length && /^[A-Z0-9][A-Z0-9._-]*$/.test(value)
    ? success(value)
    : fail('INVALID_INPUT');
}
// Match the Jira adapter's bounded read window. Do not extend it across attempts.
export function currentObservation(observed: string, now: string): boolean {
  const age = Date.parse(utc(now) ?? '') - Date.parse(utc(observed) ?? '');
  return age >= 0 && age < LIMITS.observationMs;
}
export function utc(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const m =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?(Z|[+-]\d{2}:\d{2})$/.exec(v);
  if (!m) return undefined;
  const y = Number(m[1]),
    month = Number(m[2]),
    day = Number(m[3]);
  const days = [
    31,
    y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  const offset = m[8];
  if (offset === '-00:00') return undefined;
  if (
    y < 1970 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > (days[month - 1] ?? 0) ||
    Number(m[4]) > 23 ||
    Number(m[5]) > 59 ||
    Number(m[6]) > 59 ||
    !offset
  )
    return undefined;
  if (offset !== 'Z') {
    const h = Number(offset.slice(1, 3)),
      minutes = Number(offset.slice(4));
    if (h > 14 || minutes > 59 || (h === 14 && minutes !== 0)) return undefined;
  }
  const time = Date.parse(v);
  const result = Number.isFinite(time) && time >= 0 ? new Date(time).toISOString() : undefined;
  return result?.length === 24 ? result : undefined;
}
export function envelope(v: unknown): DomainResult<Envelope> {
  if (
    !object(v) ||
    !keys(v, ['partId', 'siteId', 'unit', 'quantityLimit', 'startsAtUtc', 'expiresAtUtc'])
  )
    return fail('INVALID_INPUT');
  const part = normalizeLot(v.partId, 64),
    site = normalizeLot(v.siteId, 64);
  const start = utc(v.startsAtUtc),
    expiry = utc(v.expiresAtUtc);
  if (!part.ok || !site.ok || v.unit !== 'UNIT' || !integer(v.quantityLimit, 1, LIMITS.quantity))
    return fail('INVALID_INPUT');
  if (!start || !expiry || start >= expiry) return fail('INVALID_TIME');
  return success({
    partId: part.value,
    siteId: site.value,
    unit: 'UNIT',
    quantityLimit: v.quantityLimit,
    startsAtUtc: start,
    expiresAtUtc: expiry,
  });
}
export function immutable<T>(value: T): T {
  const copy = structuredClone(value);
  function freeze(v: unknown): void {
    if (v && typeof v === 'object') {
      for (const x of Object.values(v)) freeze(x);
      Object.freeze(v);
    }
  }
  freeze(copy);
  return copy;
}
