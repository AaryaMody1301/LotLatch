# Phase 00 proof preparation

This directory is **not a registered or deployed Forge app**. It contains a disposable, type-checked development fixture and an installed-Jira test driver. Its tests use an in-memory CAS model. They cannot establish Forge transaction behavior, Jira access, installation or billing state. Phase 1 has not started.

The authenticated official `forge create` flow must produce the real app ID and scaffold before integration. Do not rename `manifest.fragment.yml` into a deployable manifest or invent an ID. No upstream deployment wrapper or connector scaffold was executed.

## Local verification

Requirements: the already available Node 24.22.3 and npm 11.19.1. Exact package versions and integrity hashes are in `package-lock.json`.

```sh
cd proof/phase00
npm ci --ignore-scripts --cache /workspace/work/npm-cache
npm run verify
```

`npm run verify` checks TypeScript, including the installed SDK signatures and native UI source, and runs nine meaningful local tests. `skipLibCheck` skips checking third-party declaration internals; our calls still must match their exported types. Native Jira rendering and Forge bundling have not run.

## Secure authentication on this Cloud environment

Forge CLI 16.0.0 was installed once at `/workspace/work/tooling/forge-cli`; it was absent from the new workspace. Reuse it. From `/workspace/work/LotLatch` in the **user-controlled terminal**:

```sh
export PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/bin:"$PATH"
export LOTLATCH_FORGE_CLI=/workspace/work/tooling/forge-cli/node_modules/.bin/forge
export LOTLATCH_FORGE_STATE=/workspace/work/forge-state
node scripts/forge.mjs login
```

Complete the official interactive login yourself. Enter the scoped Forge token only in its hidden CLI prompt. Never put it in chat, source, arguments, a report or a screenshot. The current CLI uses an Atlassian **scoped Forge token**, separately from the app's Jira scopes. Follow [current official token/login instructions](https://developer.atlassian.com/platform/forge/getting-started/#log-in-with-an-atlassian-api-scoped-token). Do not create an unnecessarily broad token.

The shared desktop terminal initially lacked the command runner's Node path. The PATH line above reuses the verified installation and lets the Forge executable's Node shebang resolve. Hidden-prompt attempts initially produced a generic credentials error. Inspection of CLI 16 showed that its user lookup also converts connection failures to that message; those initial results did not prove either token invalid.

Node 24's default direct fetch to Atlassian failed with ECONNREFUSED. Opting into the existing configured environment proxy reached the same GraphQL endpoint, including through the CLI's GraphQL library, with HTTP 200. The launcher now sets `NODE_USE_ENV_PROXY=1` for its child only when a proxy is configured and that flag is unset. It preserves explicit choices, inherited proxy/CA bindings and TLS verification. A desktop terminal must receive the host's approved proxy and CA configuration as well; do not paste proxy secrets or invent alternate routes.

Using that working transport, the latest user-authorized token was submitted with the official `--read-token --non-interactive` flow from hidden stdin. A temporary diagnostic passed requests unchanged and emitted only HTTP status/fixed categories; the old account email produced HTTP 401. **After the user supplied the correct token-owner email, official login and whoami both passed as Aarya Mody.** No token/email value is included in this runbook. Never use verbose auth logs or disable TLS to diagnose authentication.

The launcher uses argument arrays with `shell: false`. It places Forge's supported XDG directories outside the repository and never changes `HOME`. The CLI protects its credential directory/file with modes 0700/0600. An alternative is binding `FORGE_EMAIL` and `FORGE_API_TOKEN` through the environment's approved secret settings; secret values must be entered there, not supplied in chat. A login on a different computer does not authenticate this Cloud CLI.

Current verified state: `whoami` exits 0 as Aarya Mody; `developer-spaces list --json` exits 0 with `[]`. CLI 16.0.0's developer-spaces help exposes only list, while its site commands provision temporary demo sites. Explicit browser authorization and secure user sign-in are complete; the console account matches CLI. The LotLatch Space form is ready but its applicable-usage-charge responsibility notice awaits specific consent. User reported no existing Jira site: the official Free signup supplied a target hostname and reached synthetic workspace onboarding, but final redirect/site access returns HTTP 503. Preserve that attempt; verify the real site, ownership and **Free** plan after recovery rather than repeating signup or enabling a trial. Do not add payment details or a paid plan.

## Continue Phase 00 after access is available

1. Confirm the repository/branch, actual Forge identity, developer space, owned Jira Free hostname and `development` environment. Obtain explicit authorization for any browser origins that automatic review blocked. No new purchase, payment details, paid AI, demo-site provisioning or production release is authorized.
2. Run direct official CLI creation with the current documented `jira-issue-panel-ui-kit` template in a **new empty sibling directory**. Use the verified developer-space ID. Let the user handle any new terms/account consent shown by the interactive CLI; do not silently add `--accept-terms`. Record the generated ID and scaffold provenance. The template's issue panel is replaced by the required two modules; do not retain an unnecessary third module.
3. Reconcile the generated package with this fixture's verified dependencies and copy `src/` plus `tests/live/` into that registered app. Merge `manifest.fragment.yml` into its actual manifest, preserving the generated `app.id`. The function handler `resolver.handler` resolves `src/resolver.ts`. The native resource includes the live driver imported by the proof UI. Never overwrite the research files or unrelated changes. Keep a single registered identity when bringing the resulting scaffold into the repository.
4. Select existing synthetic parent/source work items on the approved site; create them manually only through the authorized owned-site flow if needed. The app has **no Jira write scope** and cannot seed Jira issues. Configure these non-secret, server-side development variables with the current `forge variables set -e development` command: `PHASE00_ENABLED=true`, `PHASE00_OPERATOR_ACCOUNT_ID` (trusted user's actual account ID), `PHASE00_PARENT_ISSUE_KEY`, `PHASE00_SOURCE_ISSUE_KEY`, `PHASE00_DENIED_ISSUE_KEY`. Source and parent keys can be the same synthetic readable issue for this narrow proof. Record whether the negative key is known missing or known inaccessible. Redeploy after variable changes.
5. Run `forge lint` on the **registered root manifest**, then `forge deploy -e development` and `forge install --site <verified-host> --product jira -e development`. Pass targets as distinct arguments. Review the exact scopes: `storage:app` and `read:jira-work`; no write, external egress, offline impersonation or paid capability.
6. Open both native modules in real Jira. The backend denies execution outside DEVELOPMENT, when disabled, for another actor, or when current parent/source or Edit Issues access fails. It never falls back to `asApp`. No browser actor, permission or source authority is accepted. Each response/retry rechecks current access.
7. On a fresh fixture, run the development checks once. The driver invokes two independent creation requests and two independent 60-unit allocation requests in parallel. It then fetches stored authority **and** projection, retries the winning UUID, sends a changed payload using that UUID, sends a duplicate lot with a new UUID, and fetches persistence again. Expected: one initial creation, one accepted allocation, one capacity denial, total 60, revision 1, one journal entry, equal summary; identical receipts on replay, no additional writes after rejected/replayed requests. No response alone establishes success.
8. Preserve the redacted output and exact deployed commit/app/version/site. The driver also records app identity/version from trusted `getAppContext()`. Its one bridge-failure retry preserves the request UUID; a retry count of zero is **not** evidence of real transport-loss recovery. Exercise and record one actual interrupted-response/recovery case without creating a new UUID. Do not substitute a fake success button or a server-injected exception for a real network observation.
9. The fixed proof record and summary are each bounded; authority is at most 4 KiB/four accepted events, cap 100. `notExists(revision)` creation and `equalTo(integer revision)` update are type-checked but must pass on deployed CES. Rejected writes must leave both records unchanged. No query, TTL lock, ordinary get-then-set write, deletion/reset or unbounded fixture generation exists. If a prior run is already stored, inspect it and preserve evidence. A new/reset fixture needs an exact preview and required explicit confirmation; do not erase history to rerun a test.
10. Verify known source denial, including receipt replay after current source access is lost where the site's plan permits it. A 403/404 result from a missing issue proves only unavailable-source handling; it does **not** establish a permission revoke. Jira Free limits issue-security/permission customization. Record this limitation and any genuine negative account test separately. The local tests simulate the denial; no live permission result is claimed.
11. Inspect the developer-space billing/payment state, app's observed usage and the actual Jira plan. Capture sanitized observations and timestamps, not invoices containing payment details. The current official allowance is not a hard ₹0 cap. No demo/Rovo site was provisioned; there is no verified expiry to record.
12. Update phase status, decisions, costs and evidence. Phase 00 remains BLOCKED until deployment, installation, real `asUser` read and live atomic/deduplication behavior pass and the required access/cost observations are recorded. Do not begin Phase 01 or provide its handoff prompt before PASS.

## Evidence limits

This fixture does not implement the product evaluator, approval/restoration workflow, pinned description digest, policy registry or product caps. It reads only small issue/project metadata as the current user and stores no issue description. The eventual product must implement the complete domain/security contract in its later authorized phases. Strict entity gets, rather than eventually consistent queries, inspect proof persistence. Snapshot reads retry if their two entities straddle a transaction.

The source inspection used the official Apache-2.0 [Forge builder skill](https://github.com/atlassian/forge-skills/blob/d3dfd7c428d85c4f899d5262ccec739a8e13a86e/skills/forge-app-builder/SKILL.md). Instructions are locally available; the previously saved ChatGPT plugin and Forge documentation MCP are not verified as enabled/callable in this conversation. Official web/SDK references were used as the supported fallback.
