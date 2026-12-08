# Phase 01 foundation — verification in progress

Execution began **8 December 2026 IST**, replacing the elapsed 4 December target. This is Phase 01 only; no product evaluator, ledger workflow or production release is implemented.

Actual inspection found a clean saved `phase/00-foundation` worktree at `55d2b2b`. Fetch shows PR #1 already merged into main, merge `fd741e827a477b2f9daeb2bfb6935b92623b85f5` (5 December IST). Branch `phase/01-foundation` starts from that merge. No unrelated work was replaced or merge performed here.

Read AGENTS, README, requirements, architecture, data model, tooling, cost, status, roadmap, decisions, security, rules and the complete Phase 01 prompt. Current deployment/install/index CLI reads agree with [Phase 00 evidence](PHASE_00.md): registered app unchanged, successful development deployments, existing Up-to-date Jira installation and all four indexes ACTIVE. Saved real asUser/conditional/replay/recovery evidence was inspected; the already-used race fixture was not rerun/reset. Historical reports remain dated observations.

Current official runtime documentation (updated 4 December) supports Node 22/24/26. Keep the explicitly selected and tested Node 24, not an unsolicited runtime upgrade. Issue context/project page still use resource + render native + hosted resolver. UI Kit is React/native, without DOM; Forge CLI owns deployment bundling. Current resolver documentation and installed `@forge/resolver` 2.0.2 / bridge 7.4.0 typings support shared makeResolver/makeInvoke definitions. The installed resolver derives accountId from the backend principal, overwriting supplied browser context; integration tests verify that boundary. No callable Forge/ADS docs MCP or relevant additional coding/diagnosis skill was attached. Existing upstream Forge builder source and Cloud runtime guidance were applied; no unsafe deployment helper or new plugin/integration was installed.

Implemented the small domain/shared/backend/frontend layout, safe typed Result/error/transport contracts, narrow clock/Jira ports, native readiness-only UI and validated resolver. Proof source/controls moved outside normal runtime imports; live driver/model tests and stored entity declarations remain. Added pinned Biome, esbuild and direct yaml dev dependencies, strict TS/import policies, explicit scripts, local compilation and actual SDK/manifest/import tests. No SDK/runtime broad upgrade. Exact lockfile, MIT decision D18 and third-party license terms preserved. CI uses public-repository standard Linux, verified pinned actions, contents read, no secrets/deploy/artifact/cache. GitHub's public-runner free rule applies independently of private minute allowance. Its permissions endpoint returned integration HTTP 403; actual workflow execution remains the gate, not an assumed setting.

Initial local type/lint/build/domain/unit/integration and Forge lint pass after resolving TypeScript 7's changed JS API (use existing esbuild graph instead of unstable compiler AST API), intentional ASCII-range lint annotation and explicit proof receipt guards. Final clean-install verification, committed source, development wiring and actual CI results will be recorded before closing the gate.

Current state: **IN PROGRESS**, no Phase 01 PASS claimed yet.

## Official references checked live on 8 December

- https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/
- https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/
- https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/
- https://developer.atlassian.com/platform/forge/ui-kit/
- https://developer.atlassian.com/platform/forge/runtime-reference/forge-resolver/
- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- [Applied builder guidance](https://github.com/atlassian/forge-skills/blob/d3dfd7c428d85c4f899d5262ccec739a8e13a86e/skills/forge-app-builder/SKILL.md)
