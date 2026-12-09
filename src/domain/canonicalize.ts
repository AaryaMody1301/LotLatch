import type { DomainResult } from './types';
import { fail, object, success } from './validation';
// Version1: strict JSON, sorted object keys, unchanged array order/text/marks/attrs.
export function canonicalJson(value: unknown): DomainResult<string> {
  const seen = new Set<object>();
  let nodes = 0;
  let encodedBytes = 0;
  function primitive(v: unknown): string {
    const s = JSON.stringify(v);
    encodedBytes += new TextEncoder().encode(s).length;
    if (encodedBytes > 65_536) throw new Error('BOUNDED_JSON_REQUIRED');
    return s;
  }
  function encode(v: unknown, depth: number): string {
    if (++nodes > 20_000 || depth > 32) throw new Error('BOUNDED_JSON_REQUIRED');
    if (typeof v === 'string' && v.length > 65_536) throw new Error('BOUNDED_STRING_REQUIRED');
    if (v === null || typeof v === 'string' || typeof v === 'boolean') return primitive(v);
    if (typeof v === 'number' && Number.isFinite(v) && !Object.is(v, -0)) return primitive(v);
    if (typeof v !== 'object' || v === null || seen.has(v)) throw new Error('STRICT_JSON_REQUIRED');
    seen.add(v);
    let result: string;
    if (Array.isArray(v)) {
      if (
        Object.getPrototypeOf(v) !== Array.prototype ||
        Reflect.ownKeys(v).length !== v.length + 1 ||
        Object.keys(v).length !== v.length ||
        Object.keys(v).some(
          (k) =>
            Object.getOwnPropertyDescriptor(v, k)?.get ||
            Object.getOwnPropertyDescriptor(v, k)?.set,
        )
      )
        throw new Error('DENSE_ARRAY_REQUIRED');
      result = `[${v.map((x) => encode(x, depth + 1)).join(',')}]`;
    } else if (object(v)) {
      const fields = Reflect.ownKeys(v);
      if (
        fields.some(
          (k) =>
            typeof k !== 'string' ||
            !Object.getOwnPropertyDescriptor(v, k)?.enumerable ||
            Object.getOwnPropertyDescriptor(v, k)?.get ||
            Object.getOwnPropertyDescriptor(v, k)?.set,
        )
      )
        throw new Error('PLAIN_JSON_REQUIRED');
      result = `{${Object.keys(v)
        .sort()
        .map((k) => `${primitive(k)}:${encode(v[k], depth + 1)}`)
        .join(',')}}`;
    } else throw new Error('PLAIN_JSON_REQUIRED');
    seen.delete(v);
    return result;
  }
  try {
    const result = encode(value, 0);
    return new TextEncoder().encode(result).length <= 65_536
      ? success(result)
      : fail('SOURCE_UNAVAILABLE');
  } catch {
    return fail('SOURCE_UNAVAILABLE');
  }
}
export async function hashJson(value: unknown, namespace: string): Promise<DomainResult<string>> {
  const canonical = canonicalJson(value);
  if (!canonical.ok) return canonical;
  const hash = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${namespace}\n${canonical.value}`),
  );
  return success(Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join(''));
}
const children: Record<string, readonly string[]> = {
  doc: [
    'paragraph',
    'heading',
    'bulletList',
    'orderedList',
    'blockquote',
    'codeBlock',
    'rule',
    'table',
  ],
  paragraph: ['text', 'hardBreak'],
  heading: ['text', 'hardBreak'],
  codeBlock: ['text'],
  bulletList: ['listItem'],
  orderedList: ['listItem'],
  listItem: ['paragraph', 'bulletList', 'orderedList', 'codeBlock', 'blockquote'],
  blockquote: ['paragraph', 'heading', 'bulletList', 'orderedList', 'codeBlock'],
  table: ['tableRow'],
  tableRow: ['tableCell', 'tableHeader'],
  tableCell: ['paragraph', 'heading', 'bulletList', 'orderedList', 'codeBlock', 'blockquote'],
  tableHeader: ['paragraph', 'heading', 'bulletList', 'orderedList', 'codeBlock', 'blockquote'],
};
const marks = [
  'strong',
  'em',
  'strike',
  'code',
  'underline',
  'link',
  'subsup',
  'textColor',
  'backgroundColor',
];
// Conservative subset of the official ADF57.7.83 schema. Unsupported attributes fail closed.
function nodeAttributes(type: string, attrs: unknown): boolean {
  if (attrs === undefined) return type !== 'heading';
  if (!object(attrs) || ['doc', 'text'].includes(type)) return false;
  const specific: Record<string, readonly string[]> = {
    heading: ['level'],
    orderedList: ['order'],
    codeBlock: ['language', 'uniqueId', 'wrap', 'hideLineNumbers'],
    table: ['displayMode', 'isNumberColumnEnabled', 'layout', 'width'],
    tableCell: ['colspan', 'rowspan', 'colwidth', 'background', 'valign'],
    tableHeader: ['colspan', 'rowspan', 'colwidth', 'background', 'valign'],
    hardBreak: ['text'],
  };
  if (
    Object.keys(attrs).some(
      (k) =>
        !['localId', ...(Object.hasOwn(specific, type) ? (specific[type] ?? []) : [])].includes(k),
    )
  )
    return false;
  for (const key of ['localId', 'language', 'uniqueId', 'background'])
    if (attrs[key] !== undefined && typeof attrs[key] !== 'string') return false;
  for (const key of ['wrap', 'hideLineNumbers', 'isNumberColumnEnabled'])
    if (attrs[key] !== undefined && typeof attrs[key] !== 'boolean') return false;
  if (
    type === 'heading' &&
    (!Number.isInteger(attrs.level) || Number(attrs.level) < 1 || Number(attrs.level) > 6)
  )
    return false;
  if (attrs.order !== undefined && (!Number.isSafeInteger(attrs.order) || Number(attrs.order) < 0))
    return false;
  for (const key of ['colspan', 'rowspan'])
    if (attrs[key] !== undefined && (!Number.isSafeInteger(attrs[key]) || Number(attrs[key]) < 1))
      return false;
  if (
    attrs.colwidth !== undefined &&
    (!Array.isArray(attrs.colwidth) ||
      !attrs.colwidth.every((n) => Number.isSafeInteger(n) && n >= 0))
  )
    return false;
  if (attrs.width !== undefined && typeof attrs.width !== 'number') return false;
  if (
    attrs.layout !== undefined &&
    !['default', 'wide', 'full-width', 'center', 'align-end', 'align-start'].includes(
      String(attrs.layout),
    )
  )
    return false;
  if (attrs.displayMode !== undefined && !['default', 'fixed'].includes(String(attrs.displayMode)))
    return false;
  if (attrs.valign !== undefined && !['top', 'middle', 'bottom'].includes(String(attrs.valign)))
    return false;
  if (type === 'table' && attrs.localId === '') return false;
  return type !== 'hardBreak' || attrs.text === undefined || attrs.text === '\n';
}
function validMark(m: unknown): boolean {
  if (
    !object(m) ||
    !marks.includes(String(m.type)) ||
    Object.keys(m).some((k) => !['type', 'attrs'].includes(k))
  )
    return false;
  if (m.type === 'link')
    return (
      object(m.attrs) &&
      Object.keys(m.attrs).every((k) =>
        ['href', 'title', 'id', 'collection', 'occurrenceKey'].includes(k),
      ) &&
      typeof m.attrs.href === 'string' &&
      Object.values(m.attrs).every((v) => typeof v === 'string')
    );
  if (m.type === 'subsup')
    return (
      object(m.attrs) &&
      Object.keys(m.attrs).length === 1 &&
      ['sub', 'sup'].includes(String(m.attrs.type))
    );
  if (m.type === 'textColor' || m.type === 'backgroundColor')
    return (
      object(m.attrs) &&
      Object.keys(m.attrs).length === 1 &&
      typeof m.attrs.color === 'string' &&
      /^#[0-9a-fA-F]{6}$/.test(m.attrs.color)
    );
  return m.attrs === undefined;
}
export async function fingerprintDescription(
  description: unknown,
): Promise<DomainResult<{ digest: string; canonicalizationVersion: 1 }>> {
  const canonical = canonicalJson(description);
  if (
    !canonical.ok ||
    !object(description) ||
    description.type !== 'doc' ||
    description.version !== 1
  )
    return fail('SOURCE_UNAVAILABLE');
  let meaningfulText = false;
  function valid(node: unknown, root = false): boolean {
    if (
      !object(node) ||
      typeof node.type !== 'string' ||
      Object.keys(node).some(
        (k) => !['type', 'version', 'content', 'attrs', 'marks', 'text'].includes(k),
      )
    )
      return false;
    if (!root && node.version !== undefined) return false;
    if (!nodeAttributes(node.type, node.attrs)) return false;
    if (node.type === 'text') {
      if (
        node.attrs !== undefined ||
        typeof node.text !== 'string' ||
        !node.text.length ||
        node.content !== undefined
      )
        return false;
      if (node.text.trim()) meaningfulText = true;
    } else if (node.text !== undefined) return false;
    if (
      node.marks !== undefined &&
      (node.type !== 'text' || !Array.isArray(node.marks) || !node.marks.every(validMark))
    )
      return false;
    if (node.type === 'text' || node.type === 'hardBreak' || node.type === 'rule')
      return node.content === undefined;
    const allowed = Object.hasOwn(children, node.type) ? children[node.type] : undefined;
    if (!allowed || !Array.isArray(node.content)) return false;
    if (!['doc', 'paragraph', 'heading', 'codeBlock'].includes(node.type) && !node.content.length)
      return false;
    return node.content.every((c) => object(c) && allowed.includes(String(c.type)) && valid(c));
  }
  if (!valid(description, true) || !meaningfulText) return fail('SOURCE_UNAVAILABLE');
  const result = await hashJson(description, 'lotlatch.description.v1');
  return result.ok ? success({ digest: result.value, canonicalizationVersion: 1 }) : result;
}
