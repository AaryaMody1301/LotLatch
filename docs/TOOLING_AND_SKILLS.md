# Tools, skills and environment readiness

## Current foundation audit — 8 December 2026

Reused the existing Cloud workspace, Node 24.22.3/npm 11.19.1/Forge 16.0.0, protected login and browser SSO. Inspected clean saved source, fetched actual merged Phase 00 history, and created phase/01-foundation from main fd741e8. Existing registered app/module identity and stored proof entities remain unchanged. No duplicate CLI, app, Space or plugin/integration.

Current official runtime/module/UI Kit/resolver/deploy/pricing pages and installed SDK declarations were inspected; Node 24 remains supported. No callable Forge/ADS docs MCP or additional applicable coding/diagnosis skill was attached. Existing upstream builder source/Cloud runtime guidance supplied the workflow; unsafe deployment helper not executed.

Exact new development tools: Biome 2.6.10, esbuild 0.28.2, direct yaml 2.9.1. No pre-existing package version changed. Clean local npm ci, strict check, lint, build, 15 non-live tests and Forge lint pass. Independent standard Ubuntu CI actually ran npm ci/verify successfully (run 48021204949). GitHub public standard runners are independently free; the permissions metadata endpoint's integration HTTP 403 did not prevent actual CI. No deployment secrets/artifacts/cache.

Manual development 2.2.0 deploy from a1ba712 passes packaging/platform validation; both real native surfaces return readiness. The explicit CLI live smoke fails without targets and passes with existing approved targets/login; it does not rerun the used transaction fixture. Proof source is retained outside normal runtime imports. Production/staging untouched; product evaluator/workflows remain future phases.

Current production audit: 0 high/critical, two moderate glob/minimatch findings with fixAvailable=true, installed versions latest within selected major lines; no forced/broad SDK change. React peer/deprecation/install-script-policy warnings remain; the independent clean build succeeds. Limited project secret scan and credential-store permissions passed without reading secrets. CLI-tree audit/Gitleaks/Semgrep not run.

Current Dec 1–8 app meter shows $0 charges/forecast and displayed 7.717 GB-seconds, with one-hour delay/rounding. No new purchase/payment method/paid service; January continuity watch remains. [Complete Phase 01 evidence](evidence/PHASE_01.md).

## Historical Phase 00 audit — 4 December 2026

The actual workspace/repository were inspected before edits. The sole matching connected repository was initially empty, cloned without replacing unrelated work and initialized with the research baseline. Phase 00 now has a real registered/deployed/installed development proof; source lives at the root. Phase 01 has not started.

| Capability | Verified observation |
|---|---|
| Terminal/files/network | Existing Cloud workspace reused after startup. Prior direct Node transport needed the host's configured proxy; launcher preserves proxy/CA/TLS bindings. The 3 December cross-service HTTP 503 failure cleared on 4 December; root cause is not asserted |
| Node/npm | Existing 24.22.3 / 11.19.1 reused. New npm-version notices were not treated as a reason to install duplicates |
| Git/GitHub | git 2.56.1 / gh 2.46.0, authenticated AaryaMody1301, matching owned repository and draft PR #1; normal non-forced publication |
| Other installed tools | Python 3.12.14, FFmpeg 7.1.5, Chromium 156.0.8078.79 inventoried during execution; no media recording claimed |
| Forge CLI | Missing initially; exact 16.0.0 installed once under /workspace/work/tooling/forge-cli. Reused version/help/analytics settings; no deployment wrapper |
| Secure authentication | Official hidden input/stdin login and whoami pass as Aarya Mody, reverified on 4 December. Saved protected XDG credential store stays outside source; no secret arguments/raw headers/verbose auth logs |
| Developer Space | Real LotLatch creation confirmed admin/billing-admin role. Current authenticated CLI list verifies ID 0d072640-c92c-4258-9851-c5083d276046 |
| Forge builder source | Official source at d3dfd7c428d85c4f899d5262ccec739a8e13a86e, relevant setup/create/UI/backend/storage/release references read. Source is not proof of enabled plugin/skill |
| Active Forge skill/MCP | No Forge skill in active catalog; saved private package activation unverified; no callable Forge/ADS docs MCP or Context7. Current official web docs/installed SDK declarations used |
| Atlassian connector | Available uninstalled plugin was inspected; it does not replace Forge registration/deployment. No unnecessary installation |
| Browser/native tools | Explicit Atlassian browser authorization and matching secure sign-in reused. Both native modules render in real Jira. Actual Chromium Offline/online bridge recovery observed; normal network setting restored |
| Owned Jira target | Existing signup resumed, not repeated. Jira administration confirms Free/one user; synthetic KAN-1 created on sole test project; no invitations/trial/card |
| Official app/scaffold | create exits 0; real app ID preserved, template/runtime inspected. Generated prerelease package/lock mismatch documented; reused exact stable proof dependencies |
| TypeScript/build tooling | Root strict check, native Node model tests and Forge lint pass. Fixed noEmit bundling defect; standard extensionless imports plus scoped Node test resolver, no new dependency |
| Real platform proof | Development 2.0.0/2.1.0 deployed; installation Up-to-date; indexes ACTIVE; live asUser/concurrency/conditional/replay/recovery captures saved |
| Cost/payment | $0 displayed charges/forecast/next estimate, 7.717 displayed GB-seconds, no method/tax invoices. Lag/rounding and January warning versus free-threshold policy are documented |

The initial audit's high ProseMirror XSS finding was addressed by pinning 1.42.3. The registered-root production audit on 4 December exits 1 with **0 high/critical and 7 moderate package findings**, propagated from glob/minimatch and three advisories; no fix is advertised. Do not force an SDK downgrade. No untrusted glob patterns are accepted by this fixture. Upstream React peer warnings remain; actual rendering of both native modules is now verified, rather than inferred from types. CLI-tree audit, Semgrep and Gitleaks were not run. The limited project token/private-key pattern scan is not a full security audit.

See [Phase 00 evidence](evidence/PHASE_00.md), [scaffold provenance](evidence/PHASE_00_SCAFFOLD.md), [audit](evidence/phase00-audit-2026-12-04.json) and [current runbook](../proof/phase00/README.md). Historical observations below are not current claims of tool availability or deployment.

## Archived research observations

Observed 2 December 2026. The remainder records the earlier research session, not the currently verified tool inventory. A callable tool, a downloaded package, an enabled plugin and an authenticated service are different states.

## What can be done from ChatGPT

This session has web research, a working command runner, multi-file editing, connected GitHub tools, Context7 and a connected browser. Consequently, the AI can research, write the application, run supported local commands and orchestrate a later deployment from this conversation. These observations do not establish that every ordinary ChatGPT conversation has the same capabilities or that the runtime is permanent.

The participant should not need to manually write application code. They still need to complete account sign-ins, secure credential entry, relevant permissions and the final competition submission authorization. Forge hosts a deployed app; the participant's computer does not need to remain running after deployment. A browser connection may be needed during setup, UI testing and recording.

## Actual readiness matrix

| Capability | Available now / verification | Additional setup | Environment / cost | Phases |
|---|---|---|---|---|
| Web research | Successful official-source searches and reads | None for research | Existing ChatGPT tools; plan limits apply | All |
| Three research subagents | Used for rules/cost, competition/problems, technical feasibility; independent challenge returned | Recheck availability in next session | Current orchestration environment | Research, review |
| GitHub connector | Read-only profile call confirmed AaryaMody1301 | Repository-specific write scope and chosen repository not yet exercised | Connected GitHub; intended Free use | 0–9 |
| Node / npm | node24.22.3; npm 11.19.1 verified | Pin supported project packages at scaffold | Current execution environment | 0–9 |
| git / gh | git2.56.1; gh2.46.0 binaries verified | CLI authentication is separate from connector authentication | Current execution environment | 0–9 |
| Python | Python3.12.16 verified | No app runtime dependency | Documentation/inspection helpers | Research, 8 |
| FFmpeg | FFmpeg7.1.5 verified | Actual recording capture, audio input and video source remain untested | Local editing; no paid assets required | 8 |
| Forge CLI | @forge/cli16.0.0 installed; version command passed; analytics disabled | Secure account login remains required | Isolated local tool prefix, not persistent ChatGPT plugin | 0–9 |
| Forge authentication | whoami completed with Not logged in | Supported secure login/secret interface; no token in chat | Atlassian account + developer permissions | 0 |
| Network to required services | Read-only probes to npm, Atlassian API and GitHub succeeded | Real authenticated deployment path still untested | Runtime may have different restrictions later | 0 |
| Context7 | Forge library resolution and conditional-transaction documentation query succeeded | None observed | Existing connector; official docs remain source of truth | 0–6 |
| Connected Browser | Extension browser discovered and initialized | Atlassian live UI not yet tested | Connected session; sign-ins may need participant | 0, 3–9 |
| Forge Skills private package | Saved through supported plugin creation API; metadata/files confirmed seven skills | Activation and callable MCP verification pending | Private workspace package; upstream Apache-2.0 | 0–9 |
| Forge documentation MCP | Endpoint configured in saved package | Tool attachment/read-only call unverified | Public Forge documentation service | 0–6 |
| ADS MCP | Endpoint configured in saved package | Tool attachment/read-only call unverified | Primarily useful for Custom UI; not core UI Kit requirement | 4 if needed |
| Atlassian product connector | Directory entry found; not installed/connected | Optional; not required for CLI deployment | Account permission needed if later useful | Optional |
| Graphify | Skill advertised in current catalog | Read/apply only when code graph inspection helps | Advertised, no functional run in this task | 1, 6 |
| Karpathy Guidelines / Diagnosing Bugs | Skills advertised | Read applicable skill before use | Advertised, not app-tested | 1–7 |
| GitHub CI troubleshooting | gh-fix-ci skill advertised | Need actual repository/CI failure | Advertised, no CI run yet | 1–9 |
| Playwright UI testing | Skill advertised; browser automation capability present | Actual app and authorized test target required | No app UI test yet | 4, 6, 7 |
| Security best practices / threat model / application testing | Skills advertised | Apply to actual code/owned environment; optional scanners require review | No deployed security scan performed | 1, 6, 7 |
| Video editing / FFmpeg workflows | Skills advertised; FFmpeg binary verified | Actual screen recording still required | No video generated in research | 8 |
| Documentation tools | Multi-file Markdown creation verified; document/PDF skills advertised | No PDF dependency for this package | Current tools; no extra subscription | All |

Do not install every available plugin. The selected app needs Jira, Forge and the current development tools. Supabase, Vercel, cloud databases, paid AI gateways and external hosting add no required capability.

## Forge toolkit action completed and blocker

Official source: [atlassian/forge-skills](https://github.com/atlassian/forge-skills), reviewed commit `d3dfd7c428d85c4f899d5262ccec739a8e13a86e`. The package contains onboarding, app builder, app review, debugger, cost optimizer, connector and security review instructions. The selected project does not need the connector workflow.

A private compatible package was saved successfully and its contents were read back. It is available at [Forge Skills package](https://chatgpt.com/plugins/Plugin_cbfecf29b67081919fccd36e5252717a). The research attempted to open that page in the connected browser, but the browser security policy denied access to the ChatGPT host. No alternative route was attempted. Activation, attached skills and callable Forge/ADS MCP tools therefore remain **unverified**.

The participant can review that package in ChatGPT's plugin interface. If enabled, the next agent must verify the actual skill list and make a successful read-only documentation request. A saved package receipt alone does not satisfy that test. Existing web search and Context7 can support the build if activation remains unavailable; the package is useful, not a condition for building a Forge application.

This is a private packaging of the official upstream material, not an Atlassian-certified ChatGPT plugin or a deployment authorization. The upstream source and Apache license remain attributed.

## Supported alternative installation, only if the chosen build host needs it

Atlassian's [skills install reference](https://developer.atlassian.com/platform/forge/cli-reference/skills-install/) documents an agent-specific, project-scoped flow. In a supported Codex project, inspect a dry run first:

```bash
forge skills install --agent codex --scope project --dry-run --json --non-interactive
forge skills install --agent codex --scope project --non-interactive
forge skills status
```

Run only the required route and verify the resulting host configuration; do not duplicate the saved ChatGPT package with multiple installations. `--no-mcp` is available when only instructions are appropriate. The upstream README also documents a native Codex plugin marketplace flow. That is a Codex-host capability, not a ChatGPT chat command.

Official services configured by the package:

- Forge documentation: https://mcp.atlassian.com/v1/forge/mcp
- Atlassian Design System: https://mcp.atlassian.com/v1/ads/public/mcp

The documentation MCP helps the coding agent. It does not expose LotLatch as an MCP app and does not establish hackathon MCP-bonus eligibility. [Official toolkit installation](https://developer.atlassian.com/platform/forge/ai-development-toolkit/forge-ai-plugin/)

## Local Forge CLI installation record

The tool prefix is `/workspace/scratch/6a5c9aae5d6b/tooling/forge-cli`. The verified executable is `node_modules/.bin/forge` under that prefix. This path is specific to this session and can disappear; never make application code depend on it.

The install used the exact package @forge/cli16.0.0. The following checks were executed:

```text
forge --version                        -> 16.0.0
forge settings set usage-analytics false -> succeeded
forge whoami                           -> exit 1, Not logged in
```

No app registration, developer site provisioning, deployment or installation command was executed. Deprecation warnings from transitive npm packages were observed; installation success does not mean a full dependency audit passed.

Before the build, inspect the existing installation instead of reinstalling blindly. If missing, consult current Forge CLI prerequisites, install the supported version through the selected execution host, and verify it. No global installation on the participant's computer is required if the supported hosted runtime can complete the authenticated workflow.

## Secure authentication and human actions

1. Verify the participant's Atlassian account, developer-space access and eligible Jira site through a supported secure interface.
2. Authenticate Forge using its documented login mechanism or the host's approved secret facility. The current session has no verified secure credential-entry path; establish one before asking for credentials.
3. Never request API tokens, passwords or recovery codes in ordinary chat. A browser sign-in alone does not authenticate the Forge CLI.
4. Verify whoami without printing secrets, then perform the authorized Phase 0 scaffold/deployment proof.
5. Have the participant accept any account-level terms/permissions that require their action. Record exact blockers rather than claiming authentication succeeded.

Reference: [Forge getting started](https://developer.atlassian.com/platform/forge/getting-started/). This is the only essential setup gate currently preventing the actual deployment proof; if a supported execution/secret path cannot be established, report it and use a compatible Work/Codex environment rather than pretending ordinary chat deployed anything.

## Focused upstream helper review

The review inspected executable helper paths, package manifests, MCP endpoints and credential handling. It did not execute scanners or certify the complete upstream dependency tree. Findings are in FORGE_TOOLKIT_REVIEW.md.

The deployment helper at the reviewed commit builds shell commands from interpolated arguments. Do not call that helper. Use official Forge CLI operations with structured arguments and validated targets. The generic connector scaffold stores configuration that can contain an API key; it is unnecessary for our Jira-only core. Scanner helpers download pinned binaries with checksums, so a later authorized scan must verify the binaries and record what actually ran.

## Capability proof checklist for Phase 0

Repository creation is supported by the connected GitHub surface but remains unexecuted. Multi-file editing and Node commands are proven. CLI installation is proven; authentication, registration, real API calls from an app, deployment, installation and browser UI behavior remain pending. Production sharing, an independent judge site, screen capture and Devpost submission remain later phase gates.

Check each capability in sequence with real evidence. Do not treat code generation, a plugin save, a simulated UI or a mock test as proof of live deployment.

## Phase 03 actual inventory —9–10 December 2026

Reused ready Cloud workspace, Node24.22.3/npm11.19.1, Forge16, protected official login/browser SSO, exact pinned SDKs and public GitHub standard CI. No duplicate tools/new integration/dependency upgrade. Callable Forge/ADS documentation MCP and additional coding/diagnosis plugin were unavailable; saved official Forge builder/debugger guidance, current official REST/storage/context/rate-limit/CLI/pricing pages and installed declarations were used. Upstream unsafe shell deployment helper, raw-payload debugging and automatic broad upgrades were not used.

Direct argv launcher with shell:false preserved proxy/CA/TLS. Actual development3.0.0–3.4.0 package/deploy, scope upgrade,16 ACTIVE indexes, current asUser/CES/native tests and actual CI succeeded within the report's limits. After the10 Dec restart, saved source/CI/deployment/login/state were checked before continuing. No credentials were read or re-requested. Current meter $0 charges/forecast with lag; January watch remains. [Phase 03 report](evidence/PHASE_03.md).

## Phase 05 inventory — 12 December 2026

Reused Node 24.22.3, npm 11.19.1, Forge CLI 16.0.0 and the locked SDKs. Used installed Forge builder and review guidance, GitHub for PR and workflow checks, and shared Chrome with Playwright for the signed-in development workflow. A Forge documentation MCP was unavailable. Official [native components](https://developer.atlassian.com/platform/forge/ui-kit/components/), [invoke](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/invoke/), [deploy](https://developer.atlassian.com/platform/forge/cli-reference/deploy/), [agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) and [action](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-action/) pages and installed declarations informed review.

The existing `node scripts/forge.mjs` launcher executes the official CLI with structured arguments and protected authentication. Browser controls provided no network emulation. An explicitly labeled development build used an actual client timer against a real invoke. The normal build removed that change. [Phase 05 report](evidence/PHASE_05.md) covers versions, limits and results.
