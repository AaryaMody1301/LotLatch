# Phase 05 · Why the next ten units need review

**PASS · 12 December 2026 IST · Development only.** The signed-in Jira workbench showed 20 units remaining and refused a new 10-unit proposal because the selected description changed. The reviewer then suspended and closed the allowance. The original 60-unit receipt stayed intact. Rovo was omitted. No bonus is claimed.

[Draft PR #6](https://github.com/AaryaMody1301/LotLatch/pull/6) · [Deployed source](https://github.com/AaryaMody1301/LotLatch/commit/4e7646f24564c0730ae19507c622401b2c270add) · [Source CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/48931221264) · [Observation index and screenshot hashes](phase05-live-2026-12-12.json) · [Demo script](../DEMO_SCRIPT.md)

![A new lot of ten fits the quantity limit but requires review. The current and approved SHA-256 values differ.](phase05-screenshots/decision.jpg)

## Starting evidence and target

[PR #5](https://github.com/AaryaMody1301/LotLatch/pull/5) head `325c46546539c02e35829b423103d0e7af3e7df5` and main merge `eab9125b11912e4920346197dc241f0fd72daeb6` had matching trees. [Head CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/48774929523) and [main CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/48786208145) succeeded. The [11 December report](PHASE_04.md) still had unresolved browser checks. The earlier reported pending page was unavailable. A fresh read at 04:17:09.554 UTC on 12 December showed **420 at revision 3**. No success was inferred from the prior handoff. The recovery and drift checks below closed the remaining Phase 04 gates before the subsequent UI and restoration changes.

- App `400d2e6b-d33d-46a2-8864-6c7850abfd2a` on `aaryamody0113.atlassian.net`, Jira Free, KAN (10000). Environment `phase04-ux`, DEVELOPMENT `7e9ef94e-ab79-4303-8466-08448802359a`. Existing major 2 installation `f805bb49-9b0f-4f3c-a12f-20ecab931403`. Original `development` 3.4.0 and its ten records were untouched.
- One signed-in account performed both demo roles. Only synthetic Jira work items were used. The existing [seed](phase04-live-2026-12-11.json) had already recorded `DEMO-INITIAL-420` at 07:02:43.973 UTC on 11 December. No reseeding, new project, hidden reset or manufactured totals.
- Allowance `14f0195b-b39f-4954-9253-84571f99e44f`, parent KAN-6, selected description KAN-7, scope DEMO-PART / DEMO-SITE. Approved source observed at 07:02:41.781 UTC on 11 December. Human restoration evidence KAN-9.

## Native browser results

All times in this table are UTC on 12 December. These are real browser observations with a controlled client deadline in the first deployment. The linked JSON is a transcription of observed facts. It contains full UUIDs and digests. Rejections were captured when displayed and never added to accepted history.

| Step | Observed result | Evidence |
|---|---|---|
| 04:21:49.463 · 120 proposed | Cap 500, allocated 420, remaining 80. `INSUFFICIENT_ALLOWANCE`, 40 short. Preview reserved nothing. | [Shortfall](phase05-screenshots/shortfall.jpg) |
| 04:22:17–19 · Two tabs | An independent 10-unit proposal with padded lowercase lot text and a 60-unit `PH04-NEW-60` proposal both fit against revision 3. Neither preview reserved units. | [Competing result](phase05-screenshots/duplicate.jpg) |
| First 60-unit confirmation | The first browser wait ended in `OUTCOME_UNKNOWN`. The pending operation was `d753b18e-62eb-47a7-9287-d0b2730e7b51`. The page retained its inputs. | [Pending](phase05-screenshots/pending.jpg) |
| 04:22:52.408 · Before retry | A separate tab read the committed receipt at 04:22:35.114, revision 4, 420 → 480, 20 remaining. Four events, 4,228 bytes. | [Independent read](phase05-screenshots/before-retry.jpg) |
| 04:23:13.543 · Same UUID | The pending tab retried the same command. `REPLAY` returned that revision, timestamp and ID. Still 480, four events and 4,228 bytes. | [Recovered receipt](phase05-screenshots/replay.jpg) |
| Competing UUID | Second tab confirmed the same normalized lot with a different UUID, ending `2003a`. Both `ALREADY_ALLOCATED` and `VERSION_CONFLICT` appeared. No extra units. | [Refusal](phase05-screenshots/duplicate.jpg) |
| 04:23:48.827 · Source edit | `PH05-REVIEW-10` fit before a synthetic revision B sentence was appended to KAN-7 in Jira. Confirming the previously eligible request now failed with `SOURCE_CHANGED`. A fresh 10-unit preview at 04:24:35.858 also required review. | [Before edit](phase05-screenshots/before-edit.jpg) · [After edit](phase05-screenshots/stale-confirmation.jpg) |
| 04:32:47.441 · Normal build | `PH05-FINAL-10` fit within the remaining 20 but required review. Only `SOURCE_CHANGED` applied. Approved SHA-256 began `ec18ef30`, current `210cb0fe`. No change to revision 4. | [Decision and times](phase05-screenshots/decision.jpg) |
| 04:33:07.154 · Suspension | Explicit reviewer confirmation produced revision 5 and 4,661 bytes, an increase of 433. The new allocation form disappeared. | [Suspension](phase05-screenshots/suspend.jpg) |
| 04:33:19.083–43.092 · Restoration | Reviewer read KAN-9, entered a synthetic statement, checked the acknowledgment and confirmed. The server reobserved the matching `49e5f60b…` description. Revision 6 was CLOSED, 5,273 bytes, an increase of 612. | [Confirmation](phase05-screenshots/confirm-close.jpg) · [Closure](phase05-screenshots/closure.jpg) |
| Successor and capacity | A linked request fixed the predecessor and required a blank cap to be filled, a justified limit and separate review. Left unsaved. Both existing rows remained in the catalog. | [Form](phase05-screenshots/successor.jpg) |
| 04:34:18.747 · UNKNOWN | The separate protective record exposed parent KAN-6 and the protective workflow. No source identity, digest, balance, lifecycle or history appeared. Phase 04 recorded the real redacted suspension and closure on this missing-description case. | [Protective view](phase05-screenshots/unknown.jpg) · [Redacted closure](phase04-screenshots/unknown-closure.jpg) |
| 04:34:41.530 · After closure | Opening receipt 4 reauthorized detail. The same 60, UUID, timestamp, approved digest and 420 → 480 arithmetic remained. Current state CLOSED, 6/50 events. No new allocation rights. | [Original receipt](phase05-screenshots/history.jpg) |

## Source, commands and checks

The work ran ahead of the planned 14–15 December IST window. Node 24.22.3, npm 11.19.1 and Forge CLI 16.0.0 were already installed. The CLI used protected authentication and the existing structured launcher. No new credentials or dependencies were needed.

| Command or check | Result |
|---|---|
| `git fetch origin main`, `git switch -c phase/05-differentiator origin/main`, `npm run verify` | Baseline PASS, 67 checks. The existing installation smoke passed at 04:17:24.081. |
| `npm run verify` and `node scripts/forge.mjs lint` on [19c47e7](https://github.com/AaryaMody1301/LotLatch/commit/19c47e7b7ad8b60c676341b0599f93fd2753aa3f) | 67 passed, Forge lint clean. Added a reason for competing stale lot confirmations and a labeled verification deadline. |
| `node scripts/forge.mjs deploy -e phase04-ux --non-interactive` | Verification version 2.2.0 deployed at 04:20:40.974. The first wait for this specific 60-unit proposal was 300 ms. Real bridge call, server permission checks and Forge transaction. No simulated acceptance, forced physical disconnection or replay button for successful operations. |
| `npm run format`, `npm run typecheck` and `npm run verify` on `4e7646f24564c0730ae19507c622401b2c270add` | PASS. Strict typecheck, Biome lint, 30 domain, 21 unit, build and 20 integration tests passed. 71 total, zero failures or skips. Integration ran as `npm run test:integration` within verify. |
| `node scripts/forge.mjs lint` and the same authorized deployment command | No issues. Normal version **2.3.0** deployed at 04:31:37.056. The normal 25-second deadline returned. No fixture-specific code remains in the current client. |
| `npm run test:live` with the recorded app, site and environment | `LIVE_COORDINATE_SMOKE_ONLY` passed at 04:32:23.222. This verifies installation and deployment metadata. The browser observations above establish product behavior. |
| `git diff --check` and `git diff --exit-code origin/main -- src/frontend/client.ts manifest.yml package.json package-lock.json src/backend/repository.ts` | Clean. No scope, schema, runtime dependency, repository transaction or client deadline changes in the final diff. |
| `git push -u origin phase/05-differentiator` and GitHub [Validate 48931221264](https://github.com/AaryaMody1301/LotLatch/actions/runs/48931221264) | Deployed source `4e7646f` passed. Subsequent documentation-only head checks are tracked on [PR #6](https://github.com/AaryaMody1301/LotLatch/pull/6). |

## Focused review

| Risk | Code and resolution | Verification |
|---|---|---|
| Stale or unauthorized evidence | `src/backend/service.ts` returns `evaluatedAtUtc: ctx.nowUtc` alongside observed digest and revision only after read authorization. `App.tsx` clears old detail and refetches history. `AllocationForm.tsx` requires a compatible preview. | Controlled adapter and native component cases plus live drift and UNKNOWN checks. |
| Duplicate acceptance | `src/domain/transitions.ts` checks authority before replay and explains both stale revision and duplicate lot. The existing transaction retains its policy and record conditions. | Two real UUIDs, before/after journal comparison, controlled denial and replay tests. |
| Restoration changed after review | `TerminalForm.tsx` clears confirmation after observation changes. `apply` compares `reviewedRestorationDigest` to the authorized restoration digest for every new close. | Controlled cases cover absent or changed digests, semantic conflict and exact replay after a later edit. Live closure used a matching observation. |
| A successor silently replenishes allowance | `DeviationDetail.tsx` and `NewRequest.tsx` show the predecessor, fresh cap, new window, required justification and separate approval. | Native form inspection only. No replacement saved. |
| Untrusted Jira text | Domain tests fingerprint instructions to approve, extend and allocate as ordinary ADF data. No command or authority is derived from that text. | Controlled tests. No agent exists to invoke. |

The shared types, evidence renderer, error text, tests in `tests/domain`, `tests/unit` and `tests/integration` and the archived live driver were updated. No new Forge modules or permissions. Existing `read:jira-work`, `write:jira-work` and `storage:app` remain. No asApp fallback.

## Optional Rovo, cost and limitations

The site showed Jira Free with one user. The organization allowed Rovo features, but the usage meters listed only automation steps. No confirmed credit balance, applicable demo expiry, permission-safe agent principal or actual invocation. **Rovo omitted and untested.** No trial, new AI integration, model spend or evidence for an Agents bonus. The complete core ran without it. See official [agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/), [action](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-action/), [credit policy](https://www.atlassian.com/licensing/rovo) and [site billing discussion](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666).

Additional purchases **₹0**. The [December usage check](../COST_BUDGET.md) showed $0 extra and $0 forecast across environments, with up to one hour of lag. This leaves the January billing watch open. A missing description is different from a live revoked-user 403. Genuine second-user revocation, physical outage and 200% zoom remain unverified. Current access is rechecked on requests. Jira reads and Forge commits are separate, so the app can establish only what it observed. The reviewer statement makes no physical-restoration, production-control or compliance guarantee.

No remaining core Phase 05 blocker. The [full Phase 06 prompt](../../prompts/PHASE_06.md) is ready for handoff. No Phase 06 review, production deployment, distribution, video or submission was undertaken.
