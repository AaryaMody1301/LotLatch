# LotLatch

**Keep temporary exceptions temporary.** LotLatch is a Jira-native project for allocating authorized temporary manufacturing allowance to proposed lots. It does not measure physical usage or operate production.

**Execution, 10 December 2026 IST:** Phases00/01/02 passed. Phase 03 **PASS**: real asUser evidence/authorization and conditional CES allocation, live workflow/cap/recovery proofs,53 checks and actual clean-install CI. Current development is **3.4.0**. Complete product UX remains Phase 04. See [phase status](docs/PHASE_STATUS.md) and [Phase 03 evidence](docs/evidence/PHASE_03.md).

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
src/frontend/        Native entrypoint and explicit Phase 03 verification driver; full UX is Phase 04
proof/phase00/src/   Retained conditional CES proof, authorization and native test UI
scripts/             Safe Forge launcher, test import hook and local build
tests/domain/       Pure policy, canonicalization, transition, capacity and dependency boundaries
tests/unit/         Foundation tests, compile-time contracts and mocked proof tests
tests/integration/  Controlled SDK/Jira/auth/CAS/failure/seeder checks and module/build wiring
tests/live/         Explicit coordinate smoke, Phase 00 driver, Phase 03 runbook/capture validator
```

The registered module keys/resource/handler remain stable. Ordinary typed resolvers now expose view/list/configure/create/review/preview/approve/allocate/suspend/close. The SDK backend principal and trusted Forge installation identify the actor; Jira asUser reads/permissions and server-owned reviewer policy authorize each operation. Browser identity/role/clock/digest assertions grant no authority.

The pure engine still owns all business decisions. Strict CES reads and conditional transactions update the authoritative record plus <=1KiB summary, check the current policy revision, and reserve registry capacity during creation. Both ten-record and ten-configured-project limits persist; closing retains a record slot. Current-user source checks precede data/receipt returns. Unknown commit outcomes keep the original UUID for retry. See [API contracts](docs/API_INTEGRATIONS.md) and [data mapping](docs/DATA_MODEL.md).

Phase 00 proof remains isolated under proof/phase00/src with its stored entities preserved. Phase 03 adds six product/control entities,16 ACTIVE indexes in total. The normal native view currently provides **development verification**, not the full product workbench or an accessibility/judge journey pass. Its live driver invokes ordinary product resolvers; guarded phase03.* helpers are DEVELOPMENT/operator/project/admin only.

## Forge identity and secure development

- Repository: [AaryaMody1301/LotLatch](https://github.com/AaryaMody1301/LotLatch). Phase 00 PR #1 was merged into main on **5 December IST**; Phase 01 starts from merge `fd741e827a477b2f9daeb2bfb6935b92623b85f5`.
- Registered app: `ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a`.
- Existing development environment: `f0bc6d98-81ad-4fe2-9087-cc6077114f9d`; site `aaryamody0113.atlassian.net`, Jira Free.
- Current development runtime: **3.4.0**, source `8f72bdd7e85525cdb55e756205f79809396f5398`. Historical Phase 00/01 deployments remain in their dated reports.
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
LOTLATCH_LIVE_ENVIRONMENT=development npm run test:live
```

It verifies real CLI metadata, not conditional transactions or browser behavior. The [Phase 00 runbook](proof/phase00/README.md) preserves the focused live proof and historical reproduction instructions. Its fixed fixture is already used (60 units, revision 1, one event); do not reset it to rerun creation.

Deployment remains manual on the established authorized development target, after review/verification and recording the source commit. CI has no deployment credentials. No production deployment or sharing link is delivered by Phase 03.

## Cost, CI and license

The repository is public. The short GitHub Actions workflow uses standard `ubuntu-24.04`, verified SHA-pinned actions, read-only contents permission, no retained artifacts/cache and no secrets/deployment. GitHub documents standard public-repository runners as independently free. Actual run results belong in the Phase 01 report; queued or missing CI is not a pass.

Maintain **₹0 additional spending**. No card, paid plan, AI API, external host/database or new integration is required. The app table on 10 December (Dec 1–10) shows $0 charges/forecast,30.4253/200,000 GB-seconds,0.0002/0.1GB reads and0.0001/0.1GB writes; it may lag one hour and is not a final invoice. Meter lag and January billing-continuity warning remain in [COST_BUDGET.md](docs/COST_BUDGET.md).

The existing [MIT license](LICENSE) and decision D18 cover original LotLatch code. Preserve [third-party terms/notices](THIRD_PARTY_NOTICES.md), including Atlassian SDK terms; dependencies are not relicensed as MIT.

Read [AGENTS.md](AGENTS.md), [requirements](docs/PRODUCT_REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [data model](docs/DATA_MODEL.md), [tooling](docs/TOOLING_AND_SKILLS.md), [decisions](docs/DECISIONS.md) and [roadmap](docs/IMPLEMENTATION_ROADMAP.md) before changes. Research is context, not evidence of built features. Work one phase at a time from the complete prompt in `prompts/`.

Phase 03 [live runbook](tests/live/PHASE_03.md) explains explicit execution and evidence levels. The seeder retained four actual synthetic Tasks (KAN-2 throughKAN-5), used real CREATE/APPROVE/allocation commands, and recorded assigned IDs/UUIDs. A controlled adapter acknowledgement drop after an actual Forge commit proved480-before-retry and original-receipt replay; it is not a browser network-loss claim. Free-site permission limits and the isolated synthetic-project CES cap control are explicit in the report.

**The development installation is full:** ten lifetime slots, including closed records. Seven unapproved500-unit drafts remain for later review/allocation UX. Additional creation requires a fresh authorized installation/target; do not delete/reset history. The optional label/reviewer setup does not certify engineering approval, physical restoration or separation of duties. The complete [Phase 04 prompt](prompts/PHASE_04.md) is ready for handoff; that phase is not started.

`node tests/live/phase03-evidence.mjs docs/evidence/phase03-live-2026-12-10.json` validates the explicitly selected **saved** capture; it performs no fresh live mutation and fails on absent/incomplete evidence. CI/verify never silently skip or report live results. Domain commit plans/registry reservations stay internal; only authorized DTOs reach the browser.
