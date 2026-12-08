import { makeResolver } from '@forge/resolver';
import type { Definitions } from '../shared/contracts';
import { foundationStatus } from './foundation';

export const handler = makeResolver<Definitions>({
  async 'foundation.status'({ payload, context }) {
    return foundationStatus(payload, context);
  },
});
