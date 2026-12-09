# Phase 01 foundation — PASS

Completed **8 December 2026 IST**. The elapsed 4 December target was replanned from the real start. **Phase 02 is NOT STARTED.** LotLatch still has no product evaluator or allocation workflow; this phase establishes the reproducible native Forge foundation only.

## Verified outcome and source

| Item | Actual result |
|---|---|
| Source and base | Branch `phase/01-foundation`, based on main merge `fd741e827a477b2f9daeb2bfb6935b92623b85f5` |
| Tested implementation | **[a1ba712b3880d2b6fe861483b82454ab5101aac5](https://github.com/AaryaMody1301/LotLatch/commit/a1ba712b3880d2b6fe861483b82454ab5101aac5)**; clean install/local checks, real development deployment and native UI smoke |
| CI | **SUCCESS**, [Validate run 48021204949](https://github.com/AaryaMody1301/LotLatch/actions/runs/48021204949), PR head a1ba712; 08:36:33–08:37:09 UTC / 14:06:33–14:07:09 IST. The foundation job and both npm ci/verify steps actually completed successfully |
| Review | **[Draft PR #2](https://github.com/AaryaMody1301/LotLatch/pull/2)** against main; no merge or force push |
| Registered app | `ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a`, preserved |
| Developer Space | LotLatch, `0d072640-c92c-4258-9851-c5083d276046`, existing approved target |
| Development | **2.2.0**, environment `f0bc6d98-81ad-4fe2-9087-cc6077114f9d`; deployment timestamp 2026-12-08T08:36:53.899Z |
| Installation | `dd2cf62c-3216-4429-9a64-c98c585aad80`, `aaryamody0113.atlassian.net`, Jira, development, major 2, **Up-to-date** |
| Native smoke | Actual project page and KAN-1 issue context display the readiness response after the real resolver invocation |
| Cost | No additional purchases; live app dashboard shows $0 charges / $0 forecast for Dec 1–8, with lag/rounding limits below |
| Exit | **PASS** for Phase 01; no sign-in/target/action blocker remains |

The final phase-report revision changes documentation/evidence only. This exact implementation remains the deployed source; subsequent head CI is checked separately in the PR before handoff. GitHub pull-request workflows validate the merge ref against the recorded base; the run's head SHA above identifies the branch implementation. No pending run is represented as success.

## Inspection and Phase 00 preconditions

Read AGENTS, README, requirements, architecture, data model, tooling, cost, status, roadmap, decisions, security, rules and the complete Phase 01 prompt before edits. Actual initial worktree was clean on `phase/00-foundation` at `55d2b2b`. Fetch/PR inspection showed PR #1 already merged into main on **5 December IST**, correcting stale “unmerged” wording without rewriting historical evidence. No unrelated work was replaced.

Inspected actual manifest, lockfile, SDK declarations/implementation, CLI, open PRs and [Phase 00 report/captures](PHASE_00.md). Its real asUser/conditional/replay/recovery evidence is distinct from mocks. Concise authenticated CLI reads on 8 December confirmed successful development deployments, existing Up-to-date installation and all four proof indexes ACTIVE. No contradictory deployment evidence appeared. The used creation/race fixture was **not rerun or reset**; its existing 60/revision 1/one-event records were preserved, with unchanged entity declarations.

Node 24.22.3, npm 11.19.1, Forge CLI 16.0.0, Git/GitHub and protected login were reused. Source guidance from the existing official Forge builder checkout and Cloud runtime skill was applied. No callable Forge/ADS docs MCP or relevant additional coding/diagnosis skill was attached; official public pages and installed declarations supplied current evidence. No unsafe upstream deployment helper, duplicate CLI/app/Space, new plugin or integration was installed.

## Completed changes

- `manifest.yml`: stable app ID and both module keys; native resource now `src/frontend/index.tsx`, function `backend/resolvers.handler`. Titles reflect LotLatch. Only existing `storage:app`/`read:jira-work`; no new scopes/egress/runtime service. Proof entities remain declared to preserve stored data. Node 24/256 MiB/arm64 unchanged.
- `src/domain/`, `src/shared/`, `src/backend/`, `src/frontend/`: safe Result/error union, typed empty readiness request/result and official makeResolver/makeInvoke wiring; narrow server-clock/current-user Jira interfaces. Explicit unavailable evidence, permission denial, version conflict, invalid input, capacity, rate limiting/retry guidance and service failure states. No generic repository framework, event bus or product policy.
- `proof/phase00/src/`: retained proof/authorization/CES adapter/UI, outside normal runtime imports. `tests/live/phase00-proof.ts` preserves the real bridge driver. Formatting, an equivalent optional-chain check and explicit missing-receipt guards support stricter tooling; no reset or new allocation behavior. Historical deployed source remains reproducible by a separate worktree, as documented in its runbook.
- Strict TypeScript, Biome formatting/lint/import policy, Node built-in tests and pinned esbuild compilation. Pure domain forbids Forge/UI/adapter imports, including type-only imports; the test also verifies the runtime module graph. Local build artifacts are ignored; Forge CLI still performs actual deployment bundling.
- Exact development additions: **Biome 2.6.10**, **esbuild 0.28.2**, **yaml 2.9.1**. Lockfile includes integrity hashes. Comparing old/new lockfiles confirms **zero pre-existing package-version changes**. No broad SDK upgrade.
- Explicit scripts and separated domain/unit/non-live integration/live directories. Build precedes integration in verify. Live target absence produces nonzero BLOCKED, never a skipped/pass result. The CLI live smoke is truthfully limited to real deployment/install coordinates; it does not pretend to rerun conditional storage or browser tests.
- Free public-repository CI: standard ubuntu-24.04, 10-minute bound, verified checkout/setup-node commit SHAs, contents read, no persisted checkout credentials/cache/artifacts/deployment secrets. Actual run/steps passed. The permissions metadata endpoint returned integration HTTP 403; it was not treated as an Actions failure or worked around. Successful execution supplies the required CI evidence.
- README real setup/commands/layout, local environment/secret/log/build ignores, `.env.example` with non-secret targets only. Existing MIT license retained under D18; third-party terms/notices are documented separately, including Atlassian SDK terms. No upstream notices removed or dependencies relicensed.
- Status, decisions D45–D53, changelog, architecture mapping, tooling/cost observations and schedule updated. AGENTS factual status only updated; its invariants remain intact. Full later-phase feature paths are plans.

## Commands and actual results

| Command/check | Actual outcome |
|---|---|
| git status/remote/log/fetch/PR inspection | Clean initial tree; actual merged base verified; phase branch created without replacing user work |
| node --version / npm --version; installed CLI/help/SDK inspection | 24.22.3 / 11.19.1 / existing Forge 16.0.0; supported signatures/flags verified |
| Current official docs HTTP reads | 200 for runtime, issueContext, projectPage, UI Kit, resolver, deploy, pricing and GitHub Actions billing |
| npm install --ignore-scripts (exact new development tools) | Exit 0; lockfile updated; existing package versions unchanged |
| **npm ci --cache /workspace/work/npm-cache** | **Exit 0**, 435 packages installed from the lockfile. Root dependency tree replaced; existing external CLI/login reused. Upstream React16 peer ranges, whatwg-encoding deprecation and npm install-script policy warnings recorded |
| **npm run typecheck** | **Exit 0**, strict check including three negative compile-time contract cases |
| npm run format | Exit 0, safe formatting/import fixes; no unsafe bulk fix |
| **npm run lint** | **Exit 0**, 27 owned code/config files, no diagnostics; warnings fail |
| **npm run test:domain** | **Exit 0**, 1 dependency-boundary test; no product evaluator claim |
| **npm run test:unit** | **Exit 0**, 11 tests: 2 foundation + 9 retained mocked proof cases |
| **npm run build** | **Exit 0**, backend/native-UI local bundles and import metadata; no undeclared package dependency |
| **npm run test:integration** | **Exit 0**, 3 non-live tests: both module/resource/handler paths; actual installed SDK principal boundary/absent proof method; compiled import boundaries |
| **npm run verify** | **Exit 0**, strict/lint/domain/unit/build/integration; 15 runtime tests total, 0 failed/skipped. No live targets, Forge login or Cloud-only tool is required |
| Domain import-policy probes | External/adapter type imports rejected; local domain import accepted. Temporary probe removed |
| **forge lint**, via existing argument-array launcher | **Exit 0**, No issues found; also passed during real deployment |
| npm run test:live with targets removed | **Expected exit 1**, explicit LIVE_TEST_BLOCKED; credentials/targets are never silently skipped |
| npm run test:live with recorded app/site/development + protected login | **Exit 0**, live coordinate smoke before and after deploy; post-deploy observation 2026-12-08T08:38:32.799Z |
| **forge deploy -e development --non-interactive** | **Exit 0**, actual lint/package/upload/manifest validation/deployment, **2.2.0** from committed a1ba712; no install/scopes upgrade needed |
| Real browser/native UI | Existing SSO reused; project page and KAN-1 Apps → LotLatch both show “LotLatch is being prepared. Allocation workflows are not available yet.” after the real backend response. No proof controls, issue writes or new allocation |
| GitHub Actions Validate / foundation | **SUCCESS**, actual npm ci + npm run verify on independent standard Ubuntu runner, no skipped validation step |
| npm audit --omit=dev --json | **Exit 1**, **0 high/critical, 2 moderate** (glob/minimatch); [sanitized audit](phase01-audit-2026-12-08.json) |
| Project-only high-signal secret scan | 89 candidate files at implementation review and 90 at final report review; no Atlassian/GitHub token/private-key pattern matches. No secret values printed |
| Protected credential-store metadata | Directory 0700 / file 0600, contents not read |
| git diff --check / staged review / commit / push / draft PR | Passed; normal non-forced publication and explicit draft PR, no merge |

Early local checks caught TypeScript7's removed stable JS AST API; the boundary test uses pinned esbuild instead of an unstable API or compiler downgrade. New indexed-access checking required explicit receipt guards. Biome's new config preset was adopted, and the intentional ASCII-range regex received a narrowly explained annotation. Formatting moved a negative-test diagnostic onto its property; the expectation comment was moved to that actual error location. These issues were resolved before the clean-install checks, deployed commit and successful CI; no failing assertion was removed to hide a defect.

## Security, cost and limits

Only static readiness is exposed. Trusted identity comes from the SDK's backend principal; tests show forged browser account context cannot authenticate a request. No Jira/stored payload is returned. Future actions still need current parent/source asUser visibility, applicable Jira permissions and reviewer policy before any stored evidence/receipt. UI visibility is not authorization. The reserved error codes do not implement those future policies.

There are no credential values in source/evidence/CI, token command arguments, verbose auth logs, source descriptions, new scopes, external backend, scheduler, public endpoint or paid model. The launcher preserves inherited HOME/proxy/CA/TLS state and also rejects --token=value. Credentials remain outside Git; no new token or sign-in was requested. The limited pattern scan is not a full secret/security audit; CLI-tree audit, Gitleaks and Semgrep remain not run.

The production audit now reports **2 moderate** findings, rather than the historical 7 propagated package findings; no runtime dependency version changed. It advertises fixAvailable=true, but npm registry inspection finds installed glob 13.0.7/minimatch 10.2.6 are the latest published versions in their selected major lines. No unreviewed major override, forced SDK downgrade or broad audit fix was applied. The foundation accepts no untrusted glob pattern. Retain these findings for the later security gate, along with upstream React peer-range warnings. The existing ProseMirror patch remains.

Current official free allowances still include functions **200,000 GB-seconds**, KVS reads/writes **0.1 GB each**, logs **1 GB** monthly. Live app usage page on 8 December (Dec 1–8) shows **$0 charges / $0 forecast**, **7.717 GB-seconds displayed**, and rounded 0 GB KVS/logs. Data may lag one hour; the estimator-link parameters are projections, not measured usage. This is not a final invoice or proof that new invocations consumed zero resources. No card, paid plan, credits, AI service or external host was added; **additional purchases ₹0**. Public standard-runner CI is independently free under GitHub's current rule; private plan/minute allowance is not relied on, and no artifact/cache storage was enabled.

The **January billing continuity watch remains**: the 4 December account notice and specific within-free/no-balance policy conflict; payment methods/invoices were not re-audited in Phase 01. Recheck before January/judge readiness. No hard ₹0 cap or permanent availability claim is made.

Product evaluator/source canonicalization, project/installation registries, full ledger/approval/restoration/permissions, genuine revocation and original post-commit acknowledgement loss remain later gates. No production/staging release, independent judge install, submission or Phase 02 implementation occurred. [Replanned roadmap](../IMPLEMENTATION_ROADMAP.md) forecasts Phase 02 on 9–10 December, with the 20 December internal target still conditional. The saved Phase 02 prompt retains its original elapsed target dates; supply it as handoff, not authorization to advance automatically.

## References checked live on 8 December

- [Runtime](https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/): supports Node 22/24/26, updated Dec4; retain explicitly selected Node 24.
- [Issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/), [project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/): resource, native render, hosted resolver still supported.
- [UI Kit](https://developer.atlassian.com/platform/forge/ui-kit/): native React, no DOM; normal CLI bundling, no worker EAP selected.
- [Typed resolvers](https://developer.atlassian.com/platform/forge/runtime-reference/forge-resolver/), installed resolver/bridge/KVS declarations and resolver principal implementation.
- [Deploy](https://developer.atlassian.com/platform/forge/cli-reference/deploy/), updated Dec7; current CLI help checked before same-target deployment.
- [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) and [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions).
- [Applied Forge builder guidance](https://github.com/atlassian/forge-skills/blob/d3dfd7c428d85c4f899d5262ccec739a8e13a86e/skills/forge-app-builder/SKILL.md); source guidance, not an enabled MCP/plugin claim.
