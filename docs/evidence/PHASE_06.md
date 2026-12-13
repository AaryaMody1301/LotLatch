# Phase 06 · Quality, security and cost review

**PASS · 13 December 2026 IST**, ahead of 16–17 December. No known blocker for the reviewed development build. Independent installation, production and sharing remain Phase 07 gates. The app allocates allowance to proposed lots. No physical usage, factory control or certification claim.

## Revision and checks

- Fetched `origin/main` after [PR #6](https://github.com/AaryaMody1301/LotLatch/pull/6) merged. Reviewed `2e092e972322f631d8e3db450882f96e506cd426`, same tree as `3a41a6987740a9a55f33c3ad19a0a378bb2cfb42`. [Head CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/48932031354) and [main CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/48980051188) succeeded.
- `git switch -c phase/06-quality origin/main`. [Draft PR #7](https://github.com/AaryaMody1301/LotLatch/pull/7). Normal deployment source `c1281abb279d4f4d4f42e54451f63323baa46cc9` passed [CI 49078233124](https://github.com/AaryaMody1301/LotLatch/actions/runs/49078233124).
- Final test commit `730144f2d82a79d30eeb7163a9011facacc12d12` adds one controlled policy race, with identical runtime. [CI 49078967139](https://github.com/AaryaMody1301/LotLatch/actions/runs/49078967139) passed clean install and verify. Subsequent documentation does not change application code. Actions uses pinned actions, standard public Ubuntu, read-only contents and no deployment credentials.
- Node 24.22.3, npm 11.19.1, Forge CLI 16.0.0, locked @forge/api 8.5.1, @forge/kvs 2.1.3 and @forge/react 12.6.0. Manifest, scopes, lock, entity definitions and transaction adapter unchanged.

| Local command or check | Observed result |
|---|---|
| `npm ci --cache ../npm-cache` | PASS, 436 packages. Existing react-scrolllock peer range vs React 18.3.1, deprecated whatwg-encoding and install-script notices. |
| `npm run format`, `npm run typecheck`, `npm run lint` | PASS |
| `npm run test:domain`, `npm run test:unit`, `npm run test:integration`, `npm run build` | PASS, 31 + 21 + 23 on deployed source. |
| `npm run verify` | PASS on both revisions, final 31 + 21 + 24 = 76 passed, zero skipped or failed. Includes strict types, lint, build and tests. |
| `node scripts/forge.mjs lint` | Official Forge lint passed. Both development deploys also linted. |
| `npm audit --json`, `npm ls css-what glob minimatch --all` | Audit **exit 1**, 11 moderate package entries, zero high/critical. Dependency tree and reachability reviewed below. |
| `node tests/live/phase03-evidence.mjs docs/evidence/phase03-live-2026-12-10.json` | SAVED_CAPTURE_CHECKED, freshLiveRun=false. Dated prior slot/closure and race evidence only. |
| `git diff --check` and review against main | Clean. Reviewed resolver through return, test changes, ignored scanner outputs and documentation. |

## Findings and fixes

References use deployed source lines. Prioritize permission and accounting errors above convenience and cost. All listed corrections are in the deployed source.

| Priority / source | Code after correction | Risk and verification |
|---|---|---|
| High · manual data flow | `src/backend/authorization.ts:45` `item.projectId !== projectId`, `src/backend/service.ts:102` | Direct reads could bypass same-project discovery after an issue moved. Treat moved evidence as UNKNOWN, suppress normal list entries, refuse moved restoration. Controlled workbench tests. |
| High · transaction read review | `src/backend/workspace.ts:200` `if (r.revision !== summary.revision) throw new BackendFault('VERSION_CONFLICT');` | A close between two reads could omit the new restoration check. Reject mixed revisions and mismatched project, parent, source or restoration IDs. Controlled mismatches. |
| High · fault tests | `src/domain/validation.ts:59` `return age >= 0 && age < LIMITS.observationMs;` and `src/backend/jira.ts:80,105` `this.now() >= this.deadline` | Late transport or body could still supply favorable evidence. Enforce 12 s at decision including replay and restoration. Tests exercise exact expiry, delayed responses and ignored aborts. |
| High · UI inspection | `src/frontend/App.tsx:108,111,117` `setCatalog(null);` and `src/frontend/Settings.tsx` | A previously visible list or demo preview could survive failed reauthorization. Clear on failure or downgrade. Multi-row UI regression and controlled access tests. |
| Medium · recovery | `src/backend/demo.ts:100,280` `retryAtMs: this.service.now().getTime() + retry` | A definite 429 could strand a create or allow premature resume. Persist earliest resume in existing demo body and require another explicit action. Tested rejection, early resume, ambiguous POST reconciliation and interrupted setup. |
| Medium · read budget | `src/frontend/App.tsx:223` `await refresh(false);` | A mutation incurred another full catalog. Refresh workspace and detail, reauthorize when returning to the list. Native create, approve, allocate and follow-up reads passed. |

## Authorization and accounting trace

`src/backend/resolvers.ts` checks operation and payload shape. The SDK supplies the principal. `trustedActor` validates Jira installation context, runtime installation and app identity. Forge storage is scoped to the installation. The client supplies neither authority nor reviewer identity. Configuration requires a current administrator. Legacy proof controls require the named development operator. Product demo steps require an administrator with Create Issues and recheck references before showing progress.

The Jira adapter uses `api.asUser().requestJira`, routed identifiers, selected fields and final direct reads. No asApp fallback. Check parent first, project membership, readable canonical source and current permissions. Approval requires the configured reviewer. An allocation requires Edit Issues. No historical receipt bypasses access checks. Only a parent-readable reviewer with Edit Issues can act protectively when the original is unavailable. Closure additionally needs readable reviewed restoration evidence. Return a minimal UNKNOWN receipt. Catalog memoization lives within one request. A denied result cannot reuse previous detail.

Quantities and caps are integers 1–1,000,000, exact normalized part/site, start inclusive and expiry exclusive. Canonical description order and edit tests passed. Lot input trims, rejects non-ASCII including ß before uppercase and enforces `[A-Z0-9][A-Z0-9._-]{0,39}`. Same UUID and semantic digest recover the original receipt after authorization. A changed payload conflicts. A second UUID cannot reuse the lot. No split, cancel, refund, amendment, extension, reapproval or automatic transfer.

`src/backend/repository.ts:159–196` uses distinct transaction keys for record and ≤1 KiB summary at the same expected revision plus a policy revision check. New records also reserve a registry slot under CAS. First configuration commits new policy and registry together. Separate ten-slot totals include closed records. No TTL, pruning or unconditional fallback. Up to three service attempts refresh evidence, policy and limits after conflict. Tests cover rollback, changed policy, lost acknowledgement, races for each tenth slot and 48 ordinary / 50 total events with 30 KiB ordinary, 1 KiB per terminal addition and 32 KiB overall.

Controlled adapters covered 401/403/404, 429, unavailable evidence, revocation, timeout, store failure and uncertain commit. GET uses at most three attempts, ≤3 s requested timeout per call, a shared 12 s deadline and bounded backoff with jitter. Honor seconds and HTTP dates. Surface long waits above 2 s or insufficient remaining budget. An ambiguous Jira create retains intent and reconciles a unique marker by direct read before progress. No blind POST retry.

## Live Jira Free evidence

[Sanitized observations and samples](phase06-live-2026-12-13.json) · [deployment coordinates](../PHASE_STATUS.md). Signed-in Chrome on `aaryamody0113.atlassian.net`, KAN 10000, `phase04-ux` DEVELOPMENT. One demo account acted as author and reviewer on synthetic KAN-6 and KAN-7. All times below UTC on 13 December.

1. `npm run test:live` verified existing 2.3.0, then 2.4.0 and 2.5.0 at 06:39:19, 06:48:00 and 06:53:13. This checks coordinates only. `node scripts/forge.mjs deploy -e phase04-ux --non-interactive` succeeded at 06:45:12 and 06:48:19. Major 2 installation unchanged.
2. Verification 2.4.0 used a separate archive of the runtime commit. A labeled UI-only change shortened the first 25 s wait to 300 ms for P6-RACE-A/B at 60 each. Typecheck and lint passed. No simulated response or server override. Two tabs previewed against revision 2, 0/100, then dispatched confirmations together within 1,045 ms. Both clients reported uncertain outcomes. A third tab **before retry** at 06:47:41 found B only, accepted 06:47:18, 60/100, 3 events, 3,556 bytes. Retrying B at 06:47:44 recovered the original UUID/time, unchanged totals. A retried with VERSION_CONFLICT. A normal-build read still showed B alone. This demonstrates competing submissions and lost client acknowledgement. Server overlap and physical network loss were not instrumented.
3. Normal 2.5.0 restored the original deadline and exact runtime commit. Created and approved P6-CANON, cap 500. The accepted 420 entry left 80. Previewing 120 failed 40 short. A different 60 succeeded to 480. A case/space variant with quantity 10 returned ALREADY_ALLOCATED. Another 10 preview fit. Appending synthetic revision C to the Jira source changed its digest. Both pending confirmation and a fresh 10 preview returned SOURCE_CHANGED. Detail stayed at revision 4, 480/500, four events, 4,176 bytes. No cleanup. Both new records now need source review, with four lifetime slots occupied overall.
4. [Cost and latency](../COST_BUDGET.md#phase-06-measurements) include 15 normal UI samples, observed GB-seconds and bytes, corrected full-list assumptions and the reporting delay. Additional purchases ₹0. No production activity or recurring work.

## Static and dependency coverage

Used the installed Forge app review, security, debugger and cost guidance. Official documentation over HTTPS substituted for unavailable Forge docs MCP. Reviewed global rules, authorization, injection, tenant isolation, secrets/storage, manifest, logging and miscellaneous rules. No remote, webtrigger or agent entry points to route. The indexed storage-key-scoping rule file was absent. Inspected installation isolation and key construction manually.

Ran `bash scripts/run_static_analysis.sh /workspace/work/LotLatch` from the installed security skill with isolated tool home and intact pinned SHA-256 checks. No scanner fixture or premium service. OpenGrep 1.16.2 initially partially parsed `src/shared/contracts.ts:67`. Changed to named type imports. Rescan covered 43 files including all 32 tracked source files, zero findings or file errors. FSRT v0.1.1 completed **with warnings**, zero findings. Control flow and secret, auth header and handler checks could not fully resolve `src/backend/resolvers.ts:43` `makeResolver<Definitions>`. Manual tracing and actual SDK wiring tests supplement that gap. Gitleaks 8.30.1, archive SHA-256 `551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb`, `gitleaks git . --redact=100 --log-opts="--all"` found zero leaks in baseline history. Raw scanner artifacts excluded. Snyk and paid tools not run.

Seven underlying moderate advisories propagate through @forge/manifest 13.9.1. Cheerio selects through css-select to css-what 6.2.2 (selector serialization and depth, fixed ≥8.1.0). glob 13.0.7 (ignore patterns, affected through 14.0.5) uses minimatch 10.2.6 (pattern expansion/escaping, affected through 11.0.7). No reviewed user or Jira input reaches selector or filesystem pattern processing. Parent constraints ^6.1.0, ^13.0.0 and ^10.2.2 exclude the respective full fixes. No forced major override. Recheck upstream before distribution and block on reachable exposure.

## Ranked residual risks

| Rank | Remaining limitation | Control / next decision |
|---|---|---|
| 1 | Jira may change after observation and before a Forge commit. An open screen has no push revocation. | Fresh checks on actions, 12 s age bound and CAS. Treat a receipt as history only. No cross-service atomicity. |
| 2 | Free site used one identity. Actual second-user denial and revocation remain unverified. | Negative adapter and UI tests, earlier missing-description live proof. Repeat with independently scoped users when available. Independent install is a separate Phase 07 gate. |
| 3 | Moderate transitive advisories and incomplete FSRT coverage. | Review upstream SDK releases and repeat audit, manual trace and tests before sharing. |
| 4 | Meter lag, worst-case read pressure and January billing-continuity warning. | Check actual usage and billing before distribution. Stop optional traffic at budget thresholds. No automatic card or plan change. |
| 5 | An uncertain loser can remain pending after a conflict. Four successful write journeys took over 3 s. | Check a freshly authorized journal before any new operation. Preserve the original UUID for recovery. No background retries. |

## Official references checked

[Entity transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/) · [Shared responsibility](https://developer.atlassian.com/platform/forge/shared-responsibility-model/) · [Platform limits](https://developer.atlassian.com/platform/forge/platform-quotas-and-limits/) · [Jira rate limits](https://developer.atlassian.com/cloud/jira/platform/build-an-app-that-respects-rate-limits/) · [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) · [Rovo licensing](https://www.atlassian.com/licensing/rovo). Rovo omitted. No agent entitlement assumed.
