# Phase 00 development proof — preserved harness

**Historical PASS, 4 December 2026 IST.** Official registration is integrated at the repository root. The isolated package moved to root `src/`, `tests/`, package/lockfile and tsconfig. `manifest.fragment.yml` remains historical preparation; preserve the real root app ID and do not register another app.

App **400d2e6b-d33d-46a2-8864-6c7850abfd2a**, Space **0d072640-c92c-4258-9851-c5083d276046**, DEVELOPMENT **f0bc6d98-81ad-4fe2-9087-cc6077114f9d**, installed on **aaryamody0113.atlassian.net**, Jira Free/one user. Latest runtime **2.1.0**, deployed/tested source **0d83111083a3bace218144fa92d1495137975879**.

[Full report](../../docs/evidence/PHASE_00.md), [scaffold](../../docs/evidence/PHASE_00_SCAFFOLD.md), [initial live result](../../docs/evidence/phase00-live-2.0.0.json), [conditions/recovery](../../docs/evidence/phase00-recovery-2.1.0.json).

## Phase 01 relocation — 8 December 2026

Normal runtime entrypoints now use the foundation only. The proof source is preserved in `proof/phase00/src/`; the bridge driver remains `tests/live/phase00-proof.ts` and the nine mocked checks remain in `tests/unit/service.test.ts`. Formatting, one equivalent optional-chain check and explicit missing-receipt guards support stricter tooling; no proof allocation/reset behavior was added. The original deployed proof source and its evidence remain authoritative for the historical live results.

To reproduce the deployed proof source for a genuinely necessary diagnostic, create a separate local worktree at `0d83111083a3bace218144fa92d1495137975879`, reuse the official CLI/login, and review its root manifest before an explicitly targeted development redeploy. This is a rollback that replaces the foundation on development; do not deploy it as an ordinary test command. Preserve both existing entities and records. Never manufacture another creation race by resetting the used fixture. The current `npm run test:live` is a read-only coordinate smoke, not this transaction suite.

The controls and paths in the remainder describe the historical **2.1.0** proof deployment. They are not exposed by the Phase 01 manifest.

## Reuse tooling and login

From `/workspace/work/LotLatch`:

```sh
export LOTLATCH_FORGE_CLI=/workspace/work/tooling/forge-cli/node_modules/.bin/forge
export LOTLATCH_FORGE_STATE=/workspace/work/forge-state
node scripts/forge.mjs whoami
npm run verify
node scripts/forge.mjs lint
```

Existing Node 24.22.3, npm 11.19.1, Forge 16.0.0 and root node_modules were reused. Exact dependencies/integrities are in the root lockfile; use the existing task npm cache for necessary installs. Tests use Node type stripping and a relative-import resolver scoped to owned source/tests. Type check explicitly uses --noEmit; the base config permits Forge's loader to emit. Do not restore the global noEmit setting that broke the first bundle.

Saved official CLI authentication is verified. Never request or put a password/token in chat, source, arguments or evidence. Credentials remain in the protected supported XDG store outside the project. The argument-array launcher preserves HOME, inherited proxy/CA bindings and TLS verification, opting Node into a configured proxy only if the explicit flag is unset. Earlier generic login errors included transport failure and a mismatched email; current identity passed after correction. No new token or repeat consent is presently needed.

Browser setup, Space usage responsibility and exact app-registration terms were approved. Official create succeeded on 4 December after connectivity recovered. Do not create another app/Space, accept genuinely new terms silently, provision a demo site or add payment details.

## Existing fixture and controls

Open KAN-1 → Apps → LotLatch Phase 0 DEV, or the project's LotLatch Phase 0 Dev tab. Both native modules render. Parent/source is synthetic KAN-1; negative key KAN-999999 is missing. Server guards require DEVELOPMENT, enabled flag, the configured trusted operator, fresh asUser parent/source reads and Edit Issues before returning stored evidence.

- **Inspect stored proof:** expects total **60**, revision **1**, cap **100**, one RACE-B receipt/event and matching summary.
- **Run Phase 0 development checks:** initial creation/concurrent-allocation driver, already completed. Reuse reports an already-used fixture rather than resetting or manufacturing another creation race.
- **Check stored conditions and recovery:** current/stale/notExists operations propose the identical saved value; then replay the original UUID. Invalid predicates must produce real provider failures with unchanged state. No additional allocation/record is requested.

Recovery preflight reads current authorization, metadata, conditions and receipt, then waits 15 seconds before replay. For an explicitly requested real network check, use Chromium's tab-scoped Offline control during that window. On actual bridge failure, restore No throttling; one retry runs after 15 seconds with the exact original UUID/lot/quantity. No bridge failure produces a distinct NOT OBSERVED result. Always restore the connection. The verified run observed one failure/replay and unchanged persistence; it did not drop the original commit acknowledgement.

Fixed keys: `phase00-state-v1` and `phase00-summary-v1`. Authority is bounded at four events/4 KiB. No reset/delete endpoint, ordinary get-then-set, eventual query, TTL lock, public endpoint, polling or Jira asApp fallback exists. Preserve the records. A genuinely necessary reset requires exact preview and required explicit confirmation; do not erase history to rerun tests.

## Deployment and coverage

Development deployment/install passed. Scopes are only `storage:app` and `read:jira-work`, runtime Node 24/256 MiB/arm64. Changes require relevant checks and a committed source identity. No CI, production release or Phase 01 work started.

Nine local tests use a model. The linked live captures contain real concurrency, replay/conflict/duplicate checks, strict persisted reads, provider HTTP 400 / CONDITIONAL_CHECK_FAILED and browser recovery. Known-missing 404 proves unavailability, not revocation; one-account Jira Free limits are recorded. Product digest/policies/registries/approval/restoration and full bounds remain later work.

Observed charges/forecast/next estimate were $0, payment methods absent, no tax invoices listed. Meters lag/round. The January deactivation warning and official no-card-within-free policy are both retained in [COST_BUDGET.md](../../docs/COST_BUDGET.md); resolve continuity before January/judge readiness without automatically adding a card. No paid AI, Rovo or 90-day demo entitlement is required.
