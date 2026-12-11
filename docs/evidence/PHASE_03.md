# Phase 03 — real Jira evidence and atomic allocations

Implementation and live gates completed **9–10 December 2026 IST**, within the requested8–10 December window and ahead of the roadmap's11–13 forecast. **Exit PASS. Phase 04 remains NOT STARTED.**

## Identity and evidence

| Item | Actual result |
|---|---|
| Repository / branch | AaryaMody1301/LotLatch, `phase/03-live-integration`; [draft PR #4](https://github.com/AaryaMody1301/LotLatch/pull/4) |
| Base | User merged Phase 02 PR #3; main `088c884f10764e853a3407f3bbf28779d491485c`, tree-identical to verified1cb3031 |
| Final runtime / tested implementation | **[8f72bdd7e85525cdb55e756205f79809396f5398](https://github.com/AaryaMody1301/LotLatch/commit/8f72bdd7e85525cdb55e756205f79809396f5398)**; no later backend/frontend/domain/manifest/lock change in the reporting work |
| Actual implementation CI | **SUCCESS**, [run 48259087708](https://github.com/AaryaMody1301/LotLatch/actions/runs/48259087708),9 Dec08:15:07–08:15:39 UTC /13:45:07–13:45:39 IST; clean npm ci and verify both succeeded |
| App / Space | Existing400d2e6b-d33d-46a2-8864-6c7850abfd2a / LotLatch Space 0d072640-c92c-4258-9851-c5083d276046; registration preserved |
| Runtime target | **DEVELOPMENT 3.4.0**, environment f0bc6d98-81ad-4fe2-9087-cc6077114f9d; deployed9 Dec08:14:05.996Z |
| Installation | Existingdd2cf62c-3216-4429-9a64-c98c585aad80 on **aaryamody0113.atlassian.net**, Jira, major 3 / Latest/Up-to-date |
| Owned project | **KAN /10000**; same real account is operator and configured reviewer; no separation-of-duties claim |
| Live data | [Sanitized selected-field capture](phase03-live-2026-12-10.json); initial9 Dec observations transcribed from actual tool results, subsequent10 Dec rendered responses recorded, account IDs pseudonymized |
| Final support/test validation | **[dd7c67cdd33cc879a4898154f89fef2b9593832b](https://github.com/AaryaMody1301/LotLatch/commit/dd7c67cdd33cc879a4898154f89fef2b9593832b)**, actual [CI 48498059699 SUCCESS](https://github.com/AaryaMody1301/LotLatch/actions/runs/48498059699),10 Dec07:43:15–07:43:49 UTC /13:13:15–13:13:49 IST; clean npm ci and53-check verify succeeded |
| Costs | [Actual table observation](phase03-cost-2026-12-10.json): $0 extra/$0 forecast; additional purchases₹0; one-hour meter lag |

The final report/test support commit and actual current-head CI are checked in the PR before handoff. Source8f72bdd's independent CI is already successful. Reporting adds an HTTP-date Retry-After assertion, live runbook and saved-capture validator; it does not change the deployed runtime. The final phase-decision commit changes documentation/evidence status only, with current-head CI verified in the PR before handoff. No staging/production release, sharing link, Marketplace or new app/site/account.

## Prerequisite and inspection

Read the requested architecture/data/API/security/test/cost/status documents, AGENTS/README/requirements/rules/decisions/roadmap and complete Phase 03 prompt. Inspected actual clean branch/remote/history/manifest/lock/source, Phase 02 tests and real CI. Re-read Phase 00 asUser/conditional/idempotency evidence and its limitations. Baseline42 checks passed before edits; the used Phase 00 fixture was preserved, never reset or rerun as a fresh race. Actual PR #3 merge and source-tree equality resolved stale status wording.

Reused Node24.22.3, npm11.19.1, ForgeCLI16.0.0, pinned SDKs/KVS2.1.3, protected CLI login and browser SSO. Credential file permissions600 were checked without reading contents. No duplicate installation, new dependency, broad upgrade or callable Forge documentation MCP. Saved official Forge builder/debugger guidance, current official documentation and installed typings supplied the implementation. The upstream unsafe deployment helper was not executed; CLI arguments use the owned shell:false launcher.

## Delivered implementation

- `src/backend/jira.ts`: direct **api.asUser().requestJira(route...)**, strict issue/project IDs, selected project/description fields, bounded JSON size, canonical digest and observation time. GET retries at most twice, honor numeric/HTTP-date Retry-After within a12-second work budget; long429 returns RATE_LIMITED. No denied-asUser promotion to asApp or cached favorable evidence. Non-idempotent synthetic POST is single-attempt.
- `authorization.ts`: trusted SDK backend principal and Forge app/installation, current direct parent/project binding, actual Jira Edit/admin/Create Issues and server policy. Decision time is captured after evidence reads. Terminal exceptions retain parent/Edit/reviewer checks and live restoration read. Ordinary closed-history reads also verify restoration access.
- `repository.ts`: strict CES get; typed revision conditions; one atomic record+summary+policy-check transaction, with registry reservation for create. Separate first-policy registry reservation enforces ten configured projects. Distinct physical keys, no get-then-set authority/query-based mutation/issue properties/TTL. Closing retains its slot.
- `service.ts` / `resolvers.ts` / shared contracts: explicit view/list/configure/create/review/preview/approve/allocate/suspend/close, one pure engine. At most two CAS retries reread policy/state and reauthorize/reobserve/re-evaluate. Unknown commit returns OUTCOME_UNKNOWN with UUID retained. Same accepted semantics replay the original receipt; current eligibility stays separate. No refunds, splits, amendments, extensions or automatic reapproval.
- `demo.ts`, shared demo and native verification driver: four real labeled synthetic Tasks, durable creation intent, bounded marker discovery followed by direct read, recorded assigned IDs/UUIDs and partial progress. Initialization verifies admin; an existing reviewer policy is preserved. CREATE/APPROVE/420 use accepted normal commands. No generic delete/reset. The development operator is visibly also reviewer.
- Manifest: six new entities, preserved two Phase 00 declarations, typed revisions and16 ACTIVE indexes. Only **write:jira-work** added, justified by POST synthetic issue/PUT synthetic description. Existing read:jira-work and storage:app retained. No user/configuration scope, egress, SQL, trigger or scheduler.
-14 adapter/integration tests plus existing28 domain/11 unit tests; focused browser driver, [live runbook](../../tests/live/PHASE_03.md) and explicit saved-capture validator. Native screen is a development verification surface; complete product UX is Phase 04.

## Live results and their exact limits

| Executed result | Observation |
|---|---|
| Real asUser/admin/configuration | Direct KAN identity10000, current admin/Create Issues checks and first policy creation succeeded. Parent Edit/source/reviewer checks enabled actual approval/allocation. Client identity is never authority. |
| Real synthetic seed | KAN-2 parent10001; KAN-3 source10002; KAN-4 secondary source10003; KAN-5 restoration10004. Cap500 with an accepted420 event; revision3/three events; summary matched. Same Tasks reused after recovery. |
|120 refusal | Preview80 remaining/40 short and actual confirmation INSUFFICIENT_ALLOWANCE; no accepted event. Rechecked10 Dec before canonical60. |
| Parallel60+60 vs100 | Separate record11cb6423…: one ACCEPTED RACE-A/cba65bb6…, one INSUFFICIENT_ALLOWANCE; direct state/summary60, revision3/three events. Consumed9 Dec race is preserved, not replayed and called a new race. |
| Post-commit acknowledgement loss | Guarded adapter deliberately dropped acknowledgement **after real CES commit** for d43b359b…. UI received OUTCOME_UNKNOWN; independent persisted read showed480/revision4/four events before retry. Same UUID replay returned original60 receipt; subsequent replay retained identical receipt and unchanged totals/summary. This is controlled fault injection, not a browser network outage. |
| Duplicate/conflicting semantics | New UUID/normalized `DEMO-NEW-60` refused ALREADY_ALLOCATED; original UUID/quantity61 refused IDEMPOTENCY_CONFLICT. Balance stayed480. |
| Actual source edit | Supported Jira PUT changed KAN-3 description; fresh10 preview and confirmation returned SOURCE_CHANGED; state480/revision4/four events unchanged. |
| Conditional controls | Stale policy revision and notExists against existing values both returned actual conditional CONFLICT with full record and summary unchanged. |
| Unavailable source / safe terminal path | Cleared only KAN-4's synthetic description. Ordinary detail and an accepted allocation replay returned SOURCE_UNAVAILABLE. Reviewer suspension, closure with readable KAN-5 and closure replay succeeded with exactly seven minimal UNKNOWN receipt fields; no source identity/hash, quantities, history or revision returned. Closed-slot retained=true. This is unavailable description on a readable issue, **not genuine permission revocation**. |
| Lifetime deviation cap | Three initial records, including the closed one; six unapproved500-unit drafts; two final creates in parallel admitted only b6075772… and refused the other with DEVIATION_CAPACITY. Duplicate original CREATE replayed. Exactly ten slots consumed by this run; no deletion or reset. Seven useful drafts remain. |
| Configured-project cap control | Real CES control entity: nine admissions, then two concurrent candidates admitted only policy10; the other PROJECT_CAPACITY; persisted synthetic count/revision10. **Synthetic project/admin observations**, not ten actual Jira projects. No control policy has product authority. Actual KAN admin configuration is independently live. |
| Missing issue | Real asUser GET returned404/UNKNOWN. No second-user403 or issue-security revocation claim. |
| Both native surfaces | Real project page ran proofs; KAN-2 issue context rendered native content and returned the current-user KAN preview/progress7. This is not complete product UX or an accessibility/judge-install pass. |

The suite is bounded and synthetic. A local mock, a successful deployment, and a live storage transaction are distinct evidence levels. Permission-negative tests use controlled adapters where the one-account Free site cannot represent a second user/revocation; none is relabeled live. Jira Free/one user was last directly verified4 Dec; this phase added no plan/card/trial/purchase.

## Platform mismatch corrected

Initial3.0.0 created all four Tasks and saved intent/progress, but the first flat deviation transaction failed.3.1.0 logged only bounded provider code/status: **UNPROCESSABLE_ENTITY/422**, never payload/description. Official entity restrictions exclude top-level null and empty typed strings.3.2.0 omits optional approval/predecessor/blank label/restoration attributes physically and reconstructs explicit null/blank domain values on strict reads. Domain byte counts include omitted fields, conservatively bounding physical state. Summary equality ignores harmless provider key order. Stricter mocked CES type checks and a blank-label round-trip test cover the fix; real resumed seeding passed without duplicate Tasks or a balance reset.

Development deployments:3.0.0/25b0578 (scope upgrade),3.1.0/bc3db42 (bounded diagnostic),3.2.0/be7d097 (supported mapping),3.3.0/d60ade0 (guarded recovery/denial driver),3.4.0/8f72bdd (useful unapproved cap fixtures). One installation scope upgrade, no production. Removing the five-second response hold avoided implying an observed network failure; the final test explicitly injects acknowledgement loss after real persistence.

## Commands and outcomes

| Command/action | Actual outcome |
|---|---|
| git inspection/fetch/CI/base verify | Clean saved branch, user's merge verified; baseline42 checks exit0 |
| npm run verify | **Exit0**,28 domain+11 unit+14 integration=**53**,0 failed/skipped; strict types/lint/build included; final10 Dec rerun also passes |
| npm run typecheck / lint / test:domain / test:unit / build / test:integration | Executed through verify, all exit0; actual runner output retained locally; additional HTTP-date retry assertion passes |
| forge lint | Final standalone **exit0, No issues found**; initial new-scope lint had zero errors/warnings and one MAJOR_VERSION_RULE approval |
| forge deploy -e development --non-interactive --approve MAJOR_VERSION_RULE | Initial approved scope change packaged/deployed3.0.0; four bounded reviewed fixes used ordinary verified deploy, final3.4.0 success |
| forge install --upgrade --site aaryamody0113.atlassian.net --product jira -e development --confirm-scopes --non-interactive | Exit0; only write:jira-work added; existing installation major 3 / Latest/Up-to-date |
| forge variables set (PHASE03_ENABLED / PHASE03_PROJECT_ID / PHASE03_OPERATOR_ACCOUNT_ID), development only | Exit0 for the three guard variables; no production variable or secret value committed |
| forge storage entities indexes list -e development | Exit0; all16 indexes ACTIVE, including preserved Phase 00 |
| npm run test:live, explicit app/site/development/protected CLI state | Exit0, LIVE_COORDINATE_SMOKE_ONLY;10 Dec07:18:35.815Z verified installation and last deployment9 Dec08:14:05.996Z; does not claim mutation coverage |
| Native bridge live driver | Results above; actual asUser Jira/CES operations, not local fakes |
| node tests/live/phase03-evidence.mjs docs/evidence/phase03-live-2026-12-10.json | Exit0, SAVED_CAPTURE_CHECKED, freshLiveRun=false; validates recorded invariants, not a new run |
| Saved-capture validator without a path | Expected exit1 with explicit missing-capture assertion; no skipped success |
| Project-only secret pattern scan / diff review | No credential values or issue bodies in artifacts; final scan covered 121 project files with zero matches. Limited patterns, not a security audit. |
| Commit/non-forced push/draft PR | Implementation published; [PR #4](https://github.com/AaryaMody1301/LotLatch/pull/4) stays draft; actual CI linked above and final current head checked before handoff |

## Cost, security and remaining limits

Observed Dec 1–10 table: **$0 extra/$0 forecast**, functions30.4253/200,000 GB-seconds; KVS reads0.0002/0.1GB, writes0.0001/0.1GB; logs0GB rounded. Pre-run9 Dec table showed8.0005 GB-seconds. Estimator URL values are projections and excluded. One-hour lag means this is not an exact incremental bill for the latest proof, invoice, or hard₹0 cap. Additional purchases₹0; no paid model, external host/database, new integration, card or paid plan. Standard public GitHub runners remain free, least-privilege, SHA-pinned, without deployment credentials/artifacts/cache. January billing-continuity warning remains a Phase 07 watch item.

No secrets, email or raw private logs in Git; public captures pseudonymize actor IDs. Full-desktop screenshot capture was automatically rejected for unrelated-window privacy; browser-only rendered evidence completed the task, and no such screenshot is delivered. No protection was weakened. Saved debugger suggestions to dump payloads/force broad upgrades were not followed because the user's security/reuse constraints control. Dated moderate dependency findings and unrun Gitleaks/Semgrep/CLI-tree audit remain coverage gaps, not newly passed scans.

Jira reads/permissions and Forge commits are **not one cross-service transaction**. Receipts truthfully record the observed description/time; source/permission changes can race the subsequent Forge commit. All new actions/replays recheck current authority; this is an observed allowance workflow, never factory consumption, machine control or compliance certification.

The development installation's ten lifetime slots are full, closed included. Seven unapproved500-unit drafts allow later review/allocation UX checks, but additional creation requires a genuinely fresh authorized installation/target; no reset/refund/delete route exists. Rich unsupported ADF remains unavailable. One-account tests do not certify separation of duties or every Jira permission scheme. No production sharing, fresh judge installation, full UX/accessibility, optional Rovo or submission result is claimed.

**Phase 03 PASS**, with the explicit permission/fault-injection/storage-control limitations above. The actual validation commit/CI is successful; no access blocker remains for this phase. Phase 04 remains unstarted. The complete handoff is the actual prompts/PHASE_04.md, not an instruction to execute it now.
