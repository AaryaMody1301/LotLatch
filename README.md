# LotLatch

**Keep temporary exceptions temporary.** LotLatch is a Jira-native project for allocating authorized temporary manufacturing allowance to proposed lots. It does not measure physical usage or operate production.

**Execution, 11 December 2026 IST:** Phases00/01/02/03 passed. Phase04 is **IN PROGRESS**: native product workflow and67 local checks pass; deployed2.1.0 has successful source CI; real setup, creation/review, shortfall, source-UNKNOWN terminal actions and both native surfaces have passed recorded browser checks. A final stale-catalog display correction is locally verified and awaits deployment after the active browser handoff. The canonical60-unit network recovery and subsequent source-drift check are still pending. [Phase status](docs/PHASE_STATUS.md) · [Phase04 report](docs/evidence/PHASE_04.md).


## Setup

Use Node **24.22.3** (`.nvmrc`), npm **11.19.1** and the committed lockfile. The existing Forge CLI **16.0.0** is a separate development tool; reuse a verified installation. Do not create a second Forge app or install a second CLI merely to run local checks.

```sh
npm ci
npm run verify
```

This requires no Atlassian credentials. In this Cloud workspace, use `--cache /workspace/work/npm-cache` with npm if the default cache is not writable. All direct packages are exact-pinned; no broad upgrade is part of Phase 01. Upstream React 16 peer-range warnings remain with the verified React 18 UI Kit tree; they are documented, not suppressed with legacy-peer-deps.

| Command | Actual scope |
|---|---|
| `npm run typecheck` | Strict TypeScript, including negative request/result type checks and archived proof |
| `npm run lint` | Biome lint/format/import checks, warnings treated as failures |
| `npm run format` | Apply safe Biome fixes and formatting |
| `npm run test:domain` | Pure-domain dependency boundary smoke; deterministic policy, canonicalization, transition, capacity and generated cases |
| `npm run test:unit` | Foundation input/identity checks plus nine retained, explicitly mocked Phase 00 cases |
| `npm run build` | Compile backend and native UI source bundles with pinned esbuild; outputs ignored `dist/` |
| `npm run test:integration` | Non-live manifest/entrypoint, actual resolver SDK principal and compiled-import checks; run build first |
| `npm run verify` | Typecheck, lint, domain/unit tests, build and non-live integration checks |
| `npm run test:live` | Explicit read-only CLI deployment/installation smoke; fails if targets, login or connectivity are absent |

UI Kit is bundled by the Forge CLI during deploy/tunnel. The local build checks source compilation and import boundaries; it does not replace Forge packaging or claim an installed UI. Base tsconfig permits Forge emission; `typecheck` supplies `--noEmit`. Node's built-in test runner uses a small owned-relative-import hook, without a third-party TypeScript loader.

## Layout and boundaries

```text
src/domain/          Pure policy/validation/canonicalization/transitions; no Forge/UI/adapter imports
src/shared/          Typed browser/resolver requests and results
src/backend/         Jira/authorization/CES adapters, domain service, explicit resolvers and DEV seeder
src/frontend/        Native issue context/workbench, forms, evidence/receipts and pending-submission handling
proof/phase00/src/   Retained conditional CES proof, authorization and native test UI
scripts/             Safe Forge launcher, test import hook and local build
tests/domain/       Pure policy, canonicalization, transition, capacity and dependency boundaries
tests/unit/         Foundation/proof tests and controlled native React/form/submission contracts
tests/integration/  Controlled SDK/Jira/auth/CAS/failure/seeder checks and module/build wiring
tests/live/         Explicit coordinate smoke, archived Phase00/03 drivers and phase browser runbooks
```

The registered module keys/resource/handler remain stable. Ordinary typed resolvers now expose view/list/configure/create/review/preview/approve/allocate/suspend/close. The SDK backend principal and trusted Forge installation identify the actor; Jira asUser reads/permissions and server-owned reviewer policy authorize each operation. Browser identity/role/clock/digest assertions grant no authority.

The pure engine still owns all business decisions. Strict CES reads and conditional transactions update the authoritative record plus <=1KiB summary, check the current policy revision, and reserve registry capacity during creation. Both ten-record and ten-configured-project limits persist; closing retains a record slot. Current-user source checks precede data/receipt returns. Unknown commit outcomes keep the original UUID for retry. See [API contracts](docs/API_INTEGRATIONS.md) and [data mapping](docs/DATA_MODEL.md).

Phase00 proof remains isolated under proof/phase00/src; Phase03 verification UI driver is archived in tests/live/phase03-driver.ts. Guarded phase03.* controls remain DEVELOPMENT/operator/project/admin only and are disabled in the new UX environment, which has no such operator variables. Normal user workflows use permission-checked workspace discovery, ordinary product resolvers and explicit demo.preview/demo.step; no developer console, technical harness or pasted record ID is needed for setup, creation, review, allocation or protective closure.

## Use the native workflow

Open [LotLatch – phase04-ux in the owned KAN project](https://aaryamody0113.atlassian.net/jira/software/projects/KAN/apps/400d2e6b-d33d-46a2-8864-6c7850abfd2a/7e9ef94e-ab79-4303-8466-08448802359a), or expand **LotLatch - phase04-ux DEV** in a work item's Apps section. This is an authorized development test target, not production sharing.

1. **Settings:** a verified project/site administrator chooses known Jira reviewers or explicitly includes their verified signed-in identity for a solo demonstration. The server checks current administration; an existing policy is not reset by opening the page. Author and recorded reviewer remain separate actions even if performed by the same person.
2. **New request:** select the owned project, enter parent/source work item keys, check parent access and observe the selected source description. Enter one ASCII part/site, integer cap1–1,000,000, and ISO start/expiry with Z or an explicit offset such as +05:30. The UI shows IST and UTC; source/reference/part/site/bounds are rechecked on the server. Purpose remains in the linked Jira work item. The optional human revision label is not an authoritative drawing revision.
3. **Review:** inspect the exact current description/fingerprint and fixed envelope, then deliberately record the reviewed allowance. The approval token is bound to that same observed envelope/source; intervening changes refuse approval. No active envelope edit/extension is offered.
4. **Allocate:** enter the proposed lot, quantity and scope, preview its exact reasons/arithmetic, then confirm. A preview reserves nothing. A UUID is generated for the confirmed semantic request and retained for a safe retry after an uncertain outcome. A successful receipt is historical; current eligibility is shown separately. No refund, cancellation, split, edit or reallocation control exists.
5. **Suspend/close:** a reviewer with current parent access and Edit Issues records a bounded reason, or observes readable restoration evidence and deliberately confirms closure with a factual assertion. Missing original source allows only the minimal UNKNOWN protective workflow; cached source identity, scope, balance, revision and history are withheld. Closure preserves its lifetime slot.

**Synthetic demo** is explicit: preview the exact selected-project writes, confirm synthetic self-review, then create/resume four labeled Jira Tasks and one cap500 record with a real accepted420 ledger entry. The server requires current administration/Create Issues/configured reviewer. Pending Jira POST intent and assigned IDs are retained; unknown outcomes reconcile known markers rather than blindly posting again. It adds no generic cleanup/reset. The original development installation is full; the separate approved phase04-ux target retains its own real records and shares the app's overall platform usage allowance.

Lists use wrapping native cards and local filtering over at most ten authorized records. Rechecks are explicit; there is no background polling. Ordinary actions stop at48 events/30KiB, reserving two events/2KiB for terminal changes of at most1KiB each, with50 events/32KiB absolute and1KiB summaries. Maximum ten configured projects and ten total stored deviations per installation; closing does not free a slot.

**Recovery limitation:** pending browser state is retained while the page remains open. Do not reload an uncertain submission or generate another UUID for it. After a reload, inspect accepted history before starting another action. Backend operation receipts and duplicate-lot protection remain durable; no timeout invents success. Permission/evidence failures clear sensitive views. Jira reads and the Forge commit remain separate systems, so all eligibility is as observed.


## Forge identity and secure development

- Repository: [AaryaMody1301/LotLatch](https://github.com/AaryaMody1301/LotLatch). Phase 00 PR #1 was merged into main on **5 December IST**; Phase 01 starts from merge `fd741e827a477b2f9daeb2bfb6935b92623b85f5`.
- Registered app: `ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a`.
- Existing development environment: `f0bc6d98-81ad-4fe2-9087-cc6077114f9d`; site `aaryamody0113.atlassian.net`, Jira Free.
- Product UI: custom DEVELOPMENT **phase04-ux /2.1.0**, environment `7e9ef94e-ab79-4303-8466-08448802359a`, source `ae1883ec87c35d520daa35ab8c23ef78db9cdb63`, installation `f805bb49-9b0f-4f3c-a12f-20ecab931403`.
- Original development remains **3.4.0**, source `8f72bdd7e85525cdb55e756205f79809396f5398`, with all ten accepted lifetime records preserved. Historical deployments remain in their dated reports.
- Node `nodejs24.x`, 256 MiB, arm64; `read:jira-work`, `storage:app` and endpoint-justified `write:jira-work` for explicit synthetic Jira creation/edits. No external egress, SQL, web trigger, scheduler or paid runtime service.

Authenticate only through official Forge login/secure input. Never place tokens/passwords/cookies in chat, arguments, `.env` or Git. Credentials belong in the supported protected store outside the repository. The launcher preserves inherited HOME/proxy/CA settings and TLS verification; it opts into the host proxy only when no explicit Node proxy choice exists.

For the already verified Cloud installation:

```sh
export LOTLATCH_FORGE_CLI=/workspace/work/tooling/forge-cli/node_modules/.bin/forge
export LOTLATCH_FORGE_STATE=/workspace/work/forge-state
node scripts/forge.mjs whoami
node scripts/forge.mjs lint
```

These paths are workspace-specific, not app dependencies. Elsewhere point to your verified executable/state and complete official secure login if needed. `.env.example` contains non-secret target names only; files are never loaded automatically. `.env*`, credentials, private keys, logs/HARs, build/cache and browser-auth artifacts are ignored.

The explicit live coordinate smoke requires all targets and the protected login:

```sh
LOTLATCH_LIVE_APP_ID=400d2e6b-d33d-46a2-8864-6c7850abfd2a \
LOTLATCH_LIVE_SITE=aaryamody0113.atlassian.net \
LOTLATCH_LIVE_ENVIRONMENT=phase04-ux npm run test:live
```

It accepts only the recorded development/phase04-ux targets and verifies real CLI metadata, not conditional transactions or browser behavior. The [Phase 00 runbook](proof/phase00/README.md) preserves the focused live proof and historical reproduction instructions. Its fixed fixture is already used (60 units, revision 1, one event); do not reset it to rerun creation.

Deployment remains manual on the established authorized development target, after review/verification and recording the source commit. CI has no deployment credentials. No production deployment or sharing link is delivered by Phase 03.

## Cost, CI and license

The repository is public. The short GitHub Actions workflow uses standard `ubuntu-24.04`, verified SHA-pinned actions, read-only contents permission, no retained artifacts/cache and no secrets/deployment. GitHub documents standard public-repository runners as independently free. Actual run results belong in the Phase 01 report; queued or missing CI is not a pass.

Maintain **₹0 additional spending**. No card, paid plan, AI API, external host/database or new integration is required. The app table on11 December (Dec1–11) shows $0 extra/forecast,51.7268/200,000 GB-seconds,0.0003/0.1GB reads and0.0001/0.1GB writes; it aggregates environments, may lag one hour and is not a final invoice. Meter lag and January billing-continuity warning remain in [COST_BUDGET.md](docs/COST_BUDGET.md).

The existing [MIT license](LICENSE) and decision D18 cover original LotLatch code. Preserve [third-party terms/notices](THIRD_PARTY_NOTICES.md), including Atlassian SDK terms; dependencies are not relicensed as MIT.

Read [AGENTS.md](AGENTS.md), [requirements](docs/PRODUCT_REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [data model](docs/DATA_MODEL.md), [tooling](docs/TOOLING_AND_SKILLS.md), [decisions](docs/DECISIONS.md) and [roadmap](docs/IMPLEMENTATION_ROADMAP.md) before changes. Research is context, not evidence of built features. Work one phase at a time from the complete prompt in `prompts/`.

Phase 03 [live runbook](tests/live/PHASE_03.md) explains explicit execution and evidence levels. The seeder retained four actual synthetic Tasks (KAN-2 throughKAN-5), used real CREATE/APPROVE/allocation commands, and recorded assigned IDs/UUIDs. A controlled adapter acknowledgement drop after an actual Forge commit proved480-before-retry and original-receipt replay; it is not a browser network-loss claim. Free-site permission limits and the isolated synthetic-project CES cap control are explicit in the report.

**The development installation is full:** ten lifetime slots, including closed records. Seven unapproved500-unit drafts remain for later review/allocation UX. Additional creation requires a fresh authorized installation/target; do not delete/reset history. The optional label/reviewer setup does not certify engineering approval, physical restoration or separation of duties. The [Phase04 report](docs/evidence/PHASE_04.md) records current live UX evidence and remaining gates; Phase05 is not started.

`node tests/live/phase03-evidence.mjs docs/evidence/phase03-live-2026-12-10.json` validates the explicitly selected **saved** capture; it performs no fresh live mutation and fails on absent/incomplete evidence. CI/verify never silently skip or report live results. Domain commit plans/registry reservations stay internal; only authorized DTOs reach the browser.
