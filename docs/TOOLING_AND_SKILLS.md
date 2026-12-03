# Tools, skills and environment readiness

## Current execution audit — 3 December 2026

The selected Cloud workspace was inspected before edits. It contained attachments and no checkout; `/workspace` was not a Git repository. The sole connected matching repository, `AaryaMody1301/LotLatch`, was verified empty (no refs/commits/PRs/manifest/lockfile/CI), cloned without overwriting user work, and initialized with the attached research baseline. Work uses `phase/00-foundation`.

| Capability | Actual observation in this task |
|---|---|
| Terminal/files/network | Command runner works. Default Node fetch to Atlassian failed ECONNREFUSED; the configured environment proxy reaches its GraphQL endpoint through Node and the CLI's GraphQL library. Launcher opts Node 24 into existing proxy settings without changing CA/TLS policy |
| Node/npm | Existing Node 24.22.3 and npm 11.19.1 reused; current CLI engine requirements satisfied |
| Git/GitHub | git 2.56.1, gh 2.46.0; authenticated CLI/connector identity AaryaMody1301; repository reports push/admin access; actual push/PR result recorded in phase evidence |
| Python/media/browser binaries | Python 3.12.14, FFmpeg 7.1.5, Chromium 156.0.8078.79 installed; no media recording tested |
| Forge CLI | Missing initially, including the old research prefix. Installed exact @forge/cli 16.0.0 once into `/workspace/work/tooling/forge-cli`; version/help passed, analytics disabled |
| Forge authentication | VERIFIED: official login and whoami exit 0 as Aarya Mody after repairing Node proxy use and applying the user-confirmed account email. A prior HTTP 401 with the other email is historical, not a claim that the current token is invalid |
| Secure CLI route | Hidden input and official --read-token --non-interactive flow verified. Credentials remain in the official protected CLI store outside the project; no token values in shell arguments, project files or public evidence. Existing proxy/CA/TLS settings preserved; no unrelated credential stores inspected |
| Developer Space | Authenticated list returns []; CLI exposes only list. Signed-in console form prepared as LotLatch; Create assigns responsibility for applicable usage charges and awaits specific consent. No space created |
| Forge skills source | Retrieved official upstream commit d3dfd7c428d85c4f899d5262ccec739a8e13a86e into `/workspace/work/forge-skills`; builder/setup references read. Unsafe deployment helper and tutorial/connector apps not run |
| Enabled Forge plugin/skills | No Forge skill in the active cloud catalog. Previously saved private package's enablement unverified; local instruction source is a separate fact |
| Forge/ADS documentation MCP and Context7 | No callable tools attached in the current inventory. Official web pages and installed SDK typings used; no MCP success claimed |
| Atlassian connector | Directory search found an available, uninstalled plugin; it does not replace Forge registration/deployment. No duplicate/plugin installation requested |
| Browser automation | An earlier origin-review denial was resolved by explicit user authorization for Atlassian browser setup. User completed secure sign-in; Developer Console account matches CLI. Free Jira signup reached onboarding, but final redirect/site access returns HTTP 503 after one reload; no bot block inferred |
| Jira target | User has no existing site. Official Free pricing flow supplied a target hostname and synthetic LotLatch Phase 0 space name. No invitations/card/trial selected. Site access, ownership and actual plan remain unverified because of the connection failure; no repeat signup attempted |
| Local proof | Locked SDKs installed; TypeScript and nine local CAS-model/security tests pass. Native UI code is type-checked, not rendered in Jira |
| Forge app/manifest/lint | No registered identity or root manifest. `forge lint` exits 1 with manifest-file-required. A clearly labeled non-deployable fragment is preparation only |
| Deployment, installation, live asUser/CES proof | Not run; Developer Space/app registration and owned Jira Free target missing. CLI authentication is now passed |

The initial app-package audit reported eight high and two moderate findings. A pinned `prosemirror-view` 1.42.3 override removes the high XSS advisory and its propagated package findings; the resulting audit has zero high/critical and two moderate findings (`glob`, `minimatch`). A non-force `npm audit fix` did not resolve the remaining findings. Do not downgrade current Forge packages to older major versions just to clear an audit. The affected pattern-matching packages are SDK tooling dependencies; no untrusted glob patterns are accepted by the fixture. Native UI/runtime verification remains pending, including the editor override. Upstream React 16 peer-range warnings remain alongside Forge's React 18 dependency; installation/type checking pass but this is not browser compatibility proof. Optional postinstall scripts were skipped on clean reinstall. The CLI dependency tree was not audited; Semgrep/Gitleaks and live security scans were not run. A limited project-only credential-pattern scan found no matches and is not a security certification.

See [Phase 00 evidence](evidence/PHASE_00.md) and [secure recovery instructions](../proof/phase00/README.md). No Phase 01 work has begun.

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
| Node / npm | node24.22.3; npm11.19.1 verified | Pin supported project packages at scaffold | Current execution environment | 0–9 |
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
