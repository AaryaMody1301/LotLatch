import { getAppContext } from '@forge/api';
import Resolver from '@forge/resolver';
import { authorize, deniedSource } from './authorization';
import { verifyStoredConditions } from './conditional-proof';
import { ForgeProofStore } from './forge-store';
import { ProofService } from './service';

const resolver = new Resolver();
const store = new ForgeProofStore();
resolver.define('phase00.metadata', async ({ context }) => {
  await authorize(context);
  const { appAri, appVersion, environmentAri, environmentType } = getAppContext();
  return {
    appId: appAri.appId,
    appVersion,
    environmentId: environmentAri.environmentId,
    environmentType,
  };
});
resolver.define('phase00.initialize', ({ context }) =>
  new ProofService(store, () => authorize(context)).initialize(),
);
resolver.define('phase00.snapshot', ({ context }) =>
  new ProofService(store, () => authorize(context)).snapshot(),
);
resolver.define('phase00.allocate', ({ context, payload }) =>
  new ProofService(store, () => authorize(context)).allocate(payload),
);
resolver.define('phase00.deniedSource', ({ context }) => deniedSource(context));
resolver.define('phase00.conditions', ({ context }) =>
  verifyStoredConditions(store, () => authorize(context)),
);
export const handler = resolver.getDefinitions();
