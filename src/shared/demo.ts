import type { CreateCommand } from '../domain/types';

export const DEMO_CONFIRMATION = 'CREATE SYNTHETIC LOTLATCH DATA';
export const demoRoles = ['parent', 'source', 'otherSource', 'restoration'] as const;
export type DemoRole = (typeof demoRoles)[number];
export interface DemoState {
  readonly revision: number;
  readonly projectId: string;
  readonly body: {
    readonly runId: string;
    readonly startsAtUtc: string;
    readonly expiresAtUtc: string;
    readonly issues: Partial<Record<DemoRole, { readonly id: string; readonly key: string }>>;
    readonly retryAtMs?: number;
    readonly pendingIssue: DemoRole | null;
    readonly commands: readonly {
      readonly deviationId: string;
      readonly createId: string;
      readonly approveId: string;
    }[];
    readonly allocation420Id: string;
    readonly allocation60Id: string;
    readonly raceIds: readonly [string, string];
    readonly suspendId: string;
    readonly closeId: string;
    readonly progress: number;
  };
}
export function demoCommand(state: DemoState, index: number): CreateCommand {
  const spec = state.body.commands[index],
    parent = state.body.issues.parent;
  const source =
    index === 1 || index === 2 ? state.body.issues.otherSource : state.body.issues.source;
  if (!spec || !parent || !source) throw new Error('DEMO_NOT_READY');
  return {
    type: 'CREATE',
    operationId: spec.createId,
    deviationId: spec.deviationId,
    parentIssueId: parent.id,
    projectId: state.projectId,
    sourceIssueId: source.id,
    envelope: {
      partId: 'DEMO-PART',
      siteId: 'DEMO-SITE',
      unit: 'UNIT',
      quantityLimit: index === 0 || index >= 3 ? 500 : 100,
      startsAtUtc: state.body.startsAtUtc,
      expiresAtUtc: state.body.expiresAtUtc,
    },
    revisionLabel: index >= 3 ? 'SYNTHETIC; review current Jira' : 'SYNTHETIC A',
    predecessor: null,
    syntheticDemo: true,
  };
}
