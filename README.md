# LotLatch

**Keep temporary exceptions temporary.** LotLatch is a Jira-native project for allocating authorized temporary manufacturing allowance to proposed lots. It does not measure physical usage or operate production.

**Execution, 9 December 2026 IST:** Phase 00 passed with real development deployment, installation, asUser reads and conditional storage/idempotency evidence. Phase 01 foundation **PASS**: clean install/checks, actual CI and native development **2.2.0** verified. Phase 02 pure policy engine **PASS**:28 domain tests/42 total non-live tests, strict/lint/build and actual CI. Live product adapters/workflows remain planned. See [phase status](docs/PHASE_STATUS.md), [Phase 00 evidence](docs/evidence/PHASE_00.md) and [Phase 01 evidence](docs/evidence/PHASE_01.md).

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
src/backend/         Typed resolver, runtime input checks and narrow clock/Jira ports
src/frontend/        Native UI Kit entrypoint and foundation status view
proof/phase00/src/   Retained conditional CES proof, authorization and native test UI
scripts/             Safe Forge launcher, test import hook and local build
tests/domain/       Dependency boundary check
tests/unit/         Foundation tests, compile-time contracts and mocked proof tests
tests/integration/  Non-live SDK/module/build checks
tests/live/         Explicit coordinate smoke and focused Phase 00 bridge driver
```

The two existing module keys remain stable. Normal modules use `src/frontend/index.tsx` and `backend/resolvers.handler`; they expose only `foundation.status`, validate an empty request and require the backend principal. That endpoint returns static readiness, no Jira data or write authority. Future data operations still require current asUser access and independent server authorization; UI visibility grants no privilege.

Phase 00 proof code has moved out of normal runtime imports. Its store/interface and live driver remain reviewable, with no reset/delete path. Existing `phase00-proof`/`phase00-summary` manifest declarations are retained to preserve the stored fixture. Product domain records, policy/registry transactions and adapters follow Phases 02/03; there is no speculative persistence framework.

## Forge identity and secure development

- Repository: [AaryaMody1301/LotLatch](https://github.com/AaryaMody1301/LotLatch). Phase 00 PR #1 was merged into main on **5 December IST**; Phase 01 starts from merge `fd741e827a477b2f9daeb2bfb6935b92623b85f5`.
- Registered app: `ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a`.
- Existing development environment: `f0bc6d98-81ad-4fe2-9087-cc6077114f9d`; site `aaryamody0113.atlassian.net`, Jira Free.
- Phase 00 deployed runtime: **2.1.0**, source `0d83111083a3bace218144fa92d1495137975879`. Current Phase 01 deployment state is in its report.
- Node `nodejs24.x`, 256 MiB, arm64; only `read:jira-work` and `storage:app`, preserving the proven asUser/CES slice. No external egress, SQL, web trigger, scheduler or paid runtime service.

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

Deployment remains manual on the established authorized development target, after review/verification and recording the source commit. CI has no deployment credentials. No production deployment or sharing link is delivered in Phase 01.

## Cost, CI and license

The repository is public. The short GitHub Actions workflow uses standard `ubuntu-24.04`, verified SHA-pinned actions, read-only contents permission, no retained artifacts/cache and no secrets/deployment. GitHub documents standard public-repository runners as independently free. Actual run results belong in the Phase 01 report; queued or missing CI is not a pass.

Maintain **₹0 additional spending**. No card, paid plan, AI API, external host/database or new integration is required. The app usage page shows $0 charges/forecast on 8 December (Dec 1–8); this is a delayed meter observation, not a final invoice. Meter lag and January billing-continuity warning remain in [COST_BUDGET.md](docs/COST_BUDGET.md).

The existing [MIT license](LICENSE) and decision D18 cover original LotLatch code. Preserve [third-party terms/notices](THIRD_PARTY_NOTICES.md), including Atlassian SDK terms; dependencies are not relicensed as MIT.

Read [AGENTS.md](AGENTS.md), [requirements](docs/PRODUCT_REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [data model](docs/DATA_MODEL.md), [tooling](docs/TOOLING_AND_SKILLS.md), [decisions](docs/DECISIONS.md) and [roadmap](docs/IMPLEMENTATION_ROADMAP.md) before changes. Research is context, not evidence of built features. Work one phase at a time from the complete prompt in `prompts/`.

Phase 02 API details and explicit Phase 03 obligations are in [DATA_MODEL.md](docs/DATA_MODEL.md) and [current evidence](docs/evidence/PHASE_02.md). Domain commit plans are internal storage proposals; only their separate response is transport-safe.
