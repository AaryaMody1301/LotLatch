// Controlled bridge for native React projections only. Never included in runtime builds.
type Reader = (name: string, payload: unknown) => Promise<unknown>;
let reader: Reader = async () => {
  throw new Error('Unexpected bridge call in component test');
};
export function setReader(next: Reader) {
  reader = next;
}
export const makeInvoke = () => (name: string, payload: unknown) => reader(name, payload);
export const router = { open: async () => {}, navigate: async () => {} };
