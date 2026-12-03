# Phase 01 — Establish LotLatch's reproducible foundation

Implement **Phase 01 only** for LotLatch, “Keep temporary exceptions temporary.” It allocates authorized temporary manufacturing allowance to proposed lots inside Jira. It does not measure physical usage or operate production. Read `AGENTS.md`, `README.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/TOOLING_AND_SKILLS.md`, `docs/COST_BUDGET.md`, `docs/PHASE_STATUS.md` and the roadmap. Inspect repository state, branch/remote, manifest, lockfile, Phase 00 evidence and actual deployment coordinates.

## Preconditions and scope

Phase 00 must have real deployment, installation, asUser issue read and conditional storage/idempotency proof. Rerun only a concise relevant smoke check or resolve contradictory evidence. Do not infer a pass from conversation. Target 4 December 2026 IST; recalculate when necessary. Core: TypeScript, Node.js 24, native UI Kit, `jira:issueContext`, `jira:projectPage`, Forge resolvers and `@forge/kvs` Custom Entity Store. No Vite app, external server, SQL, paid tooling or new integration.

This prompt authorizes local foundation work, a phase branch, commits and a draft PR in the recorded repository. Reuse prior development-site authorization; production release is outside this phase.

## Specific work

1. Use installed Forge builder/docs tools, GitHub and relevant coding/diagnosis skills. Check current official runtime, module, resource and package requirements. Inspect installed SDK typings. Preserve the registered app ID and correct module entry points rather than rebuilding a second app.
2. Establish a small layout: `src/domain/`, `src/backend/`, `src/frontend/`, `tests/domain/`, `tests/unit/`, `tests/integration/` and `tests/live/`. Use equivalent existing scaffold paths if already coherent and document the mapping. Keep pure domain imports independent of Forge and UI libraries.
3. Configure TypeScript strict checking, formatting/linting appropriate to the scaffold and a free test runner. Pin supported dependencies in a committed lockfile. Do not run broad upgrades without a concrete compatibility reason. Remove the temporary Phase 00 proof from normal runtime entry points while preserving its focused live verification harness.
4. Define npm scripts `typecheck`, `lint`, `test:domain`, `test:unit`, `test:integration`, `build` and `verify`. `verify` runs reproducible non-live checks. Put real-site tests behind an explicit separate invocation that fails clearly when credentials/targets are absent; never silently pass a skipped live suite.
5. Establish shared typed request/result/error contracts and adapter interfaces without implementing future features. Reserve explicit error states for unavailable evidence, permission denial, version conflict, invalid input, capacity and rate limiting. Avoid a generic abstraction framework or unnecessary event bus.
6. Configure minimum manifest scopes, safe local environment handling, ignored secrets/logs/build artifacts, and documented setup. Copy the documented MIT license only if the user-authorized original-code license decision is recorded; preserve upstream third-party notices. Update README's real commands and layout.
7. Add a concise free GitHub Actions validation workflow if repository plan and runtime allowance permit. Use least-privilege workflow permissions, no deployment credentials, no paid runners, and pinned actions according to repository policy. Keep deployment manual for now.

## Verification

Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run build`, `npm run verify` and `forge lint`, adapting only to the scripts you actually created. Add meaningful smoke tests for module/resolver wiring and contracts; do not create trivial tests just to raise counts. Confirm a clean install can reproduce the build without undeclared packages.

Consult https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/, the official `jira-issue-context` and `jira-project-page` manifest pages, and https://developer.atlassian.com/platform/forge/ui-kit/. Check live docs for uncertain syntax. No secret may appear in stdout, artifacts or commits; no backend privilege comes from UI visibility.

## Deliver and hand off

Expected changes: `manifest.yml`, package/lockfile, TypeScript/lint/test configs, planned folders/contracts, CI workflow, README and `docs/evidence/PHASE_01.md`. Use branch `phase/01-foundation`, review diff, commit and open/update its draft PR. Report actual CI status; pending CI is not a pass.

Exit PASS means reproducible dependencies, lint/type/build checks, meaningful foundation tests and valid registered Forge wiring. Report all commands and actual results, tested commit, cost/security observations, remaining limitations and blockers. Update `PHASE_STATUS.md`, `DECISIONS.md` and `CHANGELOG.md`. If passed, provide the complete Phase 02 prompt; otherwise preserve independent completed work and identify the exact failed gate.
