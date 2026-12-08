import { makeInvoke } from '@forge/bridge';
import { Heading, Text } from '@forge/react';
import { useEffect, useState } from 'react';
import type { Result } from '../domain/result';
import type { Definitions, FoundationStatus } from '../shared/contracts';

const invoke = makeInvoke<Definitions>();

export function App() {
  const [status, setStatus] = useState<Result<FoundationStatus>>();

  useEffect(() => {
    let mounted = true;
    invoke('foundation.status', {})
      .then((result) => {
        if (mounted) setStatus(result);
      })
      .catch(() => {
        if (mounted) setStatus({ ok: false, error: { code: 'SERVICE_UNAVAILABLE' } });
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <Heading as="h2">LotLatch</Heading>
      <Text>Keep temporary exceptions temporary.</Text>
      <Text>
        {!status
          ? 'Connecting to LotLatch…'
          : status.ok
            ? 'LotLatch is being prepared. Allocation workflows are not available yet.'
            : status.error.code === 'PERMISSION_DENIED'
              ? 'Sign in to Jira to access LotLatch.'
              : 'LotLatch is unavailable. Reopen this panel to try again.'}
      </Text>
      <Text>
        LotLatch records proposed lot allocations. It does not measure physical usage or operate
        production.
      </Text>
    </>
  );
}
