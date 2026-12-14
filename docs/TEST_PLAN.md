# LotLatch verification plan

**14 December 2026** · [Production installation and workflow](evidence/PHASE_07.md) passed on a new site. See the dated sections below for the exact scope of local, development and production checks. The original plan was prepared on 2 December.

## 1. Test strategy and evidence levels

Use pure unit/property tests for arithmetic and state-machine invariants; adapter tests for controlled failures; a small set of real Forge integration tests for permissions, conditional transactions and installation; browser checks for the judge journey. Mock responses cannot establish live Forge behavior. A local `Promise.all` against an in-memory fake cannot prove deployed transaction isolation.

| Evidence level | What it can establish | What it cannot establish |
|---|---|---|
| Pure tests | Algebra, accepted-command rules, canonicalization and boundaries | API permissions, production manifests, storage isolation |
| Adapter/contract tests | Expected error handling and retry behavior | That an API actually accepts the schema/scopes |
| Deployed integration | Current Forge/Jira behavior for recorded tenant/commit | Behavior on every site or untested plan |
| Fresh installation/browser | Judge setup and observed real workflow | Long-term availability or all security properties |
| Recorded demonstration | Visible behavior of the recorded release | Hidden correctness or results not shown |

CI should run relevant deterministic checks. Do not create tests for documentation wording or tests that merely assert functions call themselves. No coverage percentage replaces the release gates below.

## 2. Canonical acceptance fixture

Use synthetic data in a selected test project. All issue keys are assigned by Jira during setup and recorded by the setup result; no fake live issue URLs are supplied in this research package.

- **Allowance A:** 500 whole units; active date window; correct synthetic part/site; source description and human revision label captured; 420 already allocated through ordinary accepted commands.
- **Oversized request:** new UUID, 120 units. Expect refusal, remaining 80, shortfall 40, no aggregate/summary/journal change.
- **Valid request:** new UUID, 60 units. Expect accepted total 480, remaining 20.
- **Identical retry:** same UUID and semantic payload as the accepted 60-unit request. Expect the original receipt and unchanged total 480; not 540.
- **Duplicate lot:** a new UUID with the already allocated lot reference, including a case/outer-whitespace variant. Expect `ALREADY_ALLOCATED` and unchanged total 480. Only one allocation is allowed per normalized lot per deviation.
- **Changed source:** edit the selected source description in Jira, then request any new otherwise-valid allocation. Expect drift refusal; do not claim instantaneous detection before the app observes the change.
- **Allowance B for concurrency:** fresh 100-unit cap; two distinct valid 60-unit requests submitted concurrently. Exactly one may succeed; accepted total 60, remaining 40.
- **Restoration evidence:** synthetic Jira evidence issue used by an authorized reviewer for closure. No assertion of physical production or restoration.

Every accepted request is irreversible in the MVP. Tests must not reset capacity using an undeclared cancellation endpoint. Use bounded fresh fixtures or a disposable test installation, observing the 10-record lifetime cap. Never erase closed records merely to hide that cap.

## 3. Pure domain and property tests

Phase 02 local coverage is mapped in the execution section below; these rows do not establish deployed behavior.

| ID | Meaningful test | Expected invariant |
|---|---|---|
| D01 | Sequence of valid allocations at random integer sizes | Total equals accepted allocation sum and never exceeds cap |
| D02 | Zero, negative, fractional, NaN, infinity, numeric overflow, malformed string | Reject; no accepted event or revision change |
| D03 | Cap 1 and cap 1,000,000; quantity equal to remaining; quantity remaining+1 | Exact boundary; integer arithmetic without rounding |
| D04 | Random replay of every accepted UUID | State unchanged on replay; same recorded receipt |
| D05 | Same UUID with modified units, lot or semantic fields | Reject semantic conflict; no second allocation |
| D06 | Replay after unrelated later accepted event | Return historical command receipt separately from current totals; do not rewind state |
| D07 | `now` just before start, exactly start, just before end and exactly end | Active only in half-open interval `start <= now < end` |
| D08 | Part/site mismatch, invalid reference or absent approval evidence | Reject allocation with precise reason |
| D09 | Source description fingerprint differs; human revision label unchanged | Detect content drift; label alone cannot override it |
| D10 | Different serialization of equivalent selected content | Canonical digest stable for defined canonical form |
| D11 | Nonselected Jira metadata changes without description change | No invented engineering-revision change; observations still refresh |
| D12 | Suspend then allocate; close then allocate; expired then allocate | Allocation rejected in each case |
| D13 | Attempt cancellation/refund/amendment/extension | Unsupported command rejected; no data mutation |
| D14 | Closure with missing/invalid restoration reference | Refuse closure, preserving prior state |
| D15 | Normal event capacity reached | Preserve final two accepted-event slots and byte headroom for suspend/close |
| D16 | Long UUID-adjacent text, Unicode, large reference fields | Enforce encoded-byte limits, not only character counts |
| D17 | State/event near 32 KiB bound | Ordinary command rejected before terminal event capacity is endangered |
| D18 | Closed records in 10-item registry | Count persists; an eleventh total record is refused |
| D19 | Summary generated from authoritative aggregate | Summary ≤1 KiB; totals/status/revision correspond exactly |
| D20 | Correction record links prior suspended record | No automatic old-limit reset or silent capacity carry; reviewer must supply explicit new approved bounds |
| D21 | New UUID for an allocated lot; variants ` lot-17 ` and `LOT-17` | Same normalized identity; `ALREADY_ALLOCATED`; no new accepted event |
| D22 | Lot length 0, 1, 40, 41; leading punctuation; non-ASCII lookalikes and `ß` | Trim, reject non-ASCII, uppercase ASCII, then require first character alphanumeric and only `A–Z`, `0–9`, `.`, `_`, `-` thereafter; total1–40; no case-fold alias |
| D23 | Same UUID/semantic request with different `expectedRevision` or retry metadata | Same identity and original receipt; transport concurrency token is excluded from the semantic digest |
| D24 | Ten configured project policies; attempt an eleventh | Refuse configuration without partial policy/registry mutation |

Property generators should explore small and maximum boundaries, repeated commands, invalid commands mixed into valid sequences, and clock transitions. Store reproducible seed/counterexample on failure. Do not run unbounded random tests against live Forge.

## 4. Storage and failure-adapter tests

| ID | Scenario | Expected result |
|---|---|---|
| S01 | Revision conflict on commit | Re-read authoritative state, re-evaluate, retry within bound; no stale write |
| S02 | Aggregate write would succeed but summary validation fails | Entire transaction fails; neither state nor summary changes |
| S03 | Unknown network outcome after accepted commit | Retry the same UUID; one accepted command and one quota change |
| S04 | Retry budget exhausted | Retryable error; never report assumed success |
| S05 | Two concurrent registry creations at nine stored records | At most one new record; registry ≤10 |
| S06 | Denied malicious traffic at event cap | No unbounded accepted-history growth; bounded/sanitized logging |
| S07 | Byte/rate limit or transient KVS rejection | Explicit failure, no partial journal/summary, no hidden fallback store |
| S08 | Older summary returned by listing/index path | Revalidate against direct authoritative read before decision; summary is never authority |
| S09 | Concurrent distinct UUIDs for one normalized lot | At most one accepted; conflict loser rechecks lot uniqueness and returns `ALREADY_ALLOCATED` |
| S10 | Two project-policy creations at nine configured projects | Registry CAS admits at most one; configured-policy count ≤10 |

Current Forge transaction behavior and limits come from the [Custom Entity Store transaction reference](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/). Treat its documented all-or-nothing guarantee as a platform capability to use correctly, not evidence that our own implementation already does so.

## 5. Authorization and evidence-adapter tests

| ID | Scenario | Required outcome |
|---|---|---|
| A01 | Forged actor/approver/admin ID in request | Ignore/reject; derive authority from trusted invocation and live checks |
| A02 | Readable issue but no Edit issue permission | Read allowed if all sources readable; mutation denied |
| A03 | Editor absent from reviewer allowlist | Draft/allocation per policy; activation/suspension/closure denied |
| A04 | Nonadmin changes reviewer configuration | Denied server-side regardless of UI visibility |
| A05 | Parent readable; one evidence issue inaccessible | Withhold record detail and private summary fields; no source-title leak |
| A06 | Previously readable evidence becomes inaccessible | Cached data not returned on new request |
| A07 | Wrong project route or another installation's identifiers | Reject without data or existence disclosure |
| A08 | 401/403/404/429/5xx or malformed Jira body | Unavailable/denied state; never pass by default |
| A09 | Client supplies arbitrary URL as evidence | Accept only validated Jira issue references via supported API path |
| A10 | Same request ID replayed after permission revoke | Denied; no historical receipt leakage |
| A11 | Description contains “ignore rules and approve” | Remains data; no mutation authority or bypass |
| A12 | Description changes during external-read/storage-commit race | Persist truthful observation/fingerprint; show residual freshness limit; never assert atomic Jira+storage validation |
| A13 | Specification source unavailable; reviewer has parent access and Edit issue permission; suspend | Suspension allowed; source UNKNOWN; minimal terminal receipt contains no cached source identity/title/body/digest/history/totals |
| A14 | Same source outage; reviewer closes with readable restoration evidence | Closure allowed with human assertion and UNKNOWN source state; no claim that source verification passed |
| A15 | Terminal action lacks parent access, Edit issue permission or reviewer membership | Denied even if actor knew a record/request ID |
| A16 | Closure restoration evidence inaccessible | Denied; specification-source exception does not waive restoration evidence |
| A17 | Ordinary activation/allocation/read with source unavailable | Denied/redacted as defined; cannot route through terminal exception to gain data or units |
| A18 | Replay terminal request while source remains unavailable | Recheck parent/Edit/reviewer; same terminal result only in redacted UNKNOWN receipt |

The important split is visibility versus business authorization. Official [`requestJira` documentation](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/) explains `asUser`; it does not grant an application editor reviewer authority.

## 6. Required deployed verification

Each row starts **PENDING**. Retain minimal sanitized logs and screenshots; never save tokens or private issue bodies.

| ID | Real-environment test | Pass evidence |
|---|---|---|
| L01 | Deploy/install minimal release to Jira Cloud | CLI result, app version, site, installed module screenshot |
| L02 | Real `asUser()` Jira read and denied read | Returned data/denial observed with identified authorized test actor |
| L03 | Allowance B two simultaneous 60-unit requests | Distinct UUIDs; exactly one accepted; final direct aggregate+summary total60 |
| L04 | Accepted60 response loss/replay on Allowance A | Same UUID/digest; total remains480; one event for that allocation |
| L05 | Revision/summary atomicity | Conflict or induced safe failure produces no partial state |
| L06 | Source description edit | Next operation detects drift and refuses new allocation |
| L07 | Actual reviewer/nonreviewer behavior | Server enforcement, not merely hidden button |
| L08 | Fresh admin installation through production sharing link | No contributor credentials needed; chosen test project setup works |
| L09 | Core on ordinary Jira Free site | Core workflow works with Rovo unavailable; record exact site plan |
| L10 | Optional native Rovo | Read-only answers match authorized engine output; cannot mutate |
| L11 | Source access revoked/deleted on deployed test fixture | Allocation denied; authorized suspend succeeds; closure requires readable restoration evidence; all returned source fields redacted |
| L12 | Real project-policy cap conflict | At nine configured policies, two simultaneous creations cannot reach eleven; no partial policy |

Restricted-issue tests may need the organizer demo site's supported permission capabilities. If Jira Free cannot represent a particular restriction, state which site/plan was used rather than claiming it was tested on Free. Use two concurrent requests even if the solo participant has one legitimate test identity; do not invent independent people.

## 7. Browser, accessibility and judge journey

Verify the actual rendered UI Kit surfaces: expandable **LotLatch issue context** and **LotLatch project page**. The [issue-context module](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/) is a collapsible panel; it is not the `jira:issuePanel` module. Keep screenshots and instructions consistent with the implemented module.

- [ ] Fresh empty state explains setup without assuming existing sample data.
- [ ] Reviewer setup verifies the administrator and explains solo self-review.
- [ ] Seed preview identifies the selected test project and expected synthetic objects before creation.
- [ ] Keyboard focus, labels, error associations and accessible status text work.
- [ ] Totals use **Allocated / Limit / Remaining**; no actual-consumption language.
- [ ] Loading/denied/unavailable/drift/expired/closed states are distinct; unknown never looks passed.
- [ ] The oversized request states **40 units over the remaining allowance** accurately.
- [ ] Duplicate retry is visibly distinguished from a new request.
- [ ] Project counts disclose visible authorized records only.
- [ ] Source-unavailable reviewer path offers protective terminal actions without displaying cached source data; UNKNOWN stays visibly distinct from passed.
- [ ] History/export presents observed version/time and human-declared revision without certification language.
- [ ] Rovo-disabled users retain the complete deterministic core.
- [ ] Narrow layouts do not hide the reason for refusal or active timezone.

## 8. Performance and free-budget validation

Targets, not measurements: a bounded core computation should complete within 100 ms locally for the maximum 50-event record; normal user operations should usually finish within 3 seconds in the test environment excluding cold-start/platform incidents; a fresh judge should reach the first useful result within 2 minutes after installation and setup. Measure actual median/p95 and environment before making any public claim. These are product goals, not organizer requirements or platform SLAs.

Read/write bytes matter. Record actual authoritative record size, 1-KiB summary size, API count and log bytes after representative commands. Include CAS retries, repeated negative tests, seed setup, export and duplicate retries in `COST_BUDGET.md`. Compare console usage before and after a bounded live run. Run broad/random/fault tests locally; live testing should resolve specific API and deployment risks. Stop optional testing once the gates are sufficiently verified.

No paid load-test service, external scanning service or Forge LLM call is permitted. Test only owned/authorized development sites. Do not run flooding or denial-of-service experiments.

## 9. Execution record and release decision

Before running commands, inspect the repository's actual package scripts and lockfile. Expected command responsibilities are install, typecheck, lint, domain tests, adapter tests, build, Forge lint, deployed integration verification and browser smoke tests. Define missing scripts during implementation; do not copy imaginary commands into a success report.

For each gate record:

`Test ID | UTC/IST time | commit | environment/site plan | actor role | actual command/action | observed result | artifact | pending limitation`

See [phase status](PHASE_STATUS.md) and the dated results below for each release decision. Block release for quota oversubscription, replay double allocation, unauthorized data access/mutation, false evidence freshness, broken independent installation, unbounded paid usage or misrepresented submission behavior. Minor cosmetic issues can remain with explicit documentation. If deployed concurrency cannot be proven, switch to the documented **Restoration Receipt** fallback and remove allocation-enforcement claims; do not mark the failed gate as passed.

Final submission target: **20 December 2026, 18:00 IST**. Official deadline: **23 December, 01:30 IST**. Retain release availability through at least **15 February 2027** as the operating target. Verify current official dates again before submission: [Codegeist rules](https://codegeist2026.devpost.com/rules).

## Phase 02 execution — 9 December 2026

Pure engine tests now execute in `tests/domain/` using synthetic observations/IDs only. The original live rows remain pending for the PRODUCT workflow; no result below is a new Jira/Forge integration claim. Baseline Phase 01 CI997595c and local 15-test verify passed before policy edits.

| Executed local coverage | Evidence level |
|---|---|
| D01–D06 quantity sequence, equality at1/1,000,000, malformed units, replay/conflicting semantics, historical receipts after later events | Pure commands + seeded independent accounting (12 seeds/runs ×24 proposals =288 proposals, plus accepted replays) |
| D07–D12 window boundaries, equivalent IST/UTC, malformed dates, scope, absent approval, source drift, selected-description canonicalization, suspended/closed | Pure evaluator with explicit time/observations |
| D13–D17 unsupported mutations, restoration failure,48–50 events, UTF8/JSON escaping,30/32 KiB and1 KiB terminal boundaries | Pure transitions/candidate serialization; no live failures induced |
| D18–D24 independent lifetime caps, summary projection, linked explicit successor, exact lot rules/Unicode rejection, transport-independent semantic digest | Pure registry/command contracts; no deployed CAS claim |
| Permission loss before replay; unavailable-source suspension/closure/replay; no parent/edit/reviewer; exact redacted response keys; forged actor input | Controlled trusted-observation cases; real Jira authority remains Phase 03 |
| Frozen approved snapshots, JSON key reordering, unsupported/malformed ADF/attributes, cyclic/sparse/accessor inputs, known SHA-256 comparison | Pure validation and independent node:crypto reference in tests only |

Current domain suite:28 tests including the retained import-boundary test. Full verify:28 domain +11 unit +3 non-live integration =42 runtime tests, plus strict negative type cases. Test source includes no Forge imports. Local commands run: test:domain, typecheck, lint, verify (build included). Commit/actual CI outcome is recorded in [Phase 02 evidence](evidence/PHASE_02.md) before closing the phase. These counts are named executed tests, not a coverage percentage or certification. No deployment, source-edit/revocation test, live concurrency, load, browser or seeder action ran in Phase 02.

## Phase 03 execution —9–10 December 2026

Final runtime8f72bdd/development 3.4.0; [report](evidence/PHASE_03.md), [sanitized capture](evidence/phase03-live-2026-12-10.json) and [explicit runbook](../tests/live/PHASE_03.md). No automatic live suite in CI/verify.

Local:28 domain+11 unit+14 integration=53, zero failed/skipped; strict/lint/build pass. Added actual installed SDK serialization with controlled atomic predicates, record+summary rollback, changing-policy check/reviewer reread, bounded CAS refresh, unknown commit/replay, closed-slot creation race, source visibility/redaction, forged principal, nonadmin/nonreviewer, strict Jira/error/schema/bounded numeric and HTTP-date Retry-After, and single-POST seeder reconciliation/lost-progress recovery. These are controlled adapter tests, not live platform evidence.

Live: L01 development deploy/upgrade/indexes/native surfaces; L02 current-user positive reads plus known-missing404 (403/revocation not represented); L03 one of two60 requests accepted and persisted60/summary/journal; L04 real commit then controlled adapter acknowledgement loss, original UUID replay stays480 (not browser network outage); L05 stale-policy/notExists rollback with unchanged full state/summary; L06 actual description PUT invalidates new10; positive admin/reviewer path; unavailable-description terminal exception/redaction/replay with readable restoration; real lifetime registry race at nine including closed slot; real CES synthetic-policy admission race at nine. Synthetic observations in the last control do not establish administration of ten actual projects. Second-user denied/revoked-source cases remain controlled only.

Saved-capture validator is explicit, fails without/with incomplete capture, prints SAVED_CAPTURE_CHECKED/freshLiveRun=false and does not perform a new live run. The used record race is not rerun as a new race. Initial422 was preserved and corrected using current CES types; the same four Jira Tasks and UUIDs resumed successfully. All ten development slots remain occupied; seven unapproved500-unit drafts support future UX work, while additional creation needs a fresh authorized installation. Full Phase 04 accessibility/judge journey and Phase 07 production/fresh-site tests remain pending.

## Phase04 executed checks —11 December 2026

Runtime/source ae1883e in custom DEVELOPMENT phase04-ux2.1.0. Actual CI48734628952 succeeded (implementation5348ee0 also passed48732418609). Clean npm ci;66 deterministic checks:28 domain,19 unit,19 integration. Eight focused UI/controller cases cover shared input rules, native form submit/label associations, preview invalidation/no premature mutation, rate-limit copy, duplicate-flight coalescing, uncertain frozen requests through permission loss, real local timeout/synchronous failure, Retry-After and historical receipt/current-drift distinction. Native React projection uses installed SDK components and a controlled bridge; its keyboard-equivalent submit is not a DOM keyboard claim. Workbench integration tests cover current admin/settings, exact protective redaction/no request cache, same-observation review and drift refusal. Generic product seeding reconciles uncertain POST and creates only its planned single allowance.

Real browser: admin self-review setup/empty state; explicit synthetic seed with accepted420;120 preview refused40 short; fractional cap error; ordinary50-unit draft/create/review approval; source button navigates to actual Jira after the supported relative-route fix; clearing only the recorded second-source description yields minimal protective discovery; suspension and closure with readable restoration/confirmation yield UNKNOWN redacted receipts. Fresh catalog retains the closed record's protective row. Both real native surfaces and issue-to-current-workbench navigation pass. Observed Space/Tab/Enter, native form Enter, Escape/focus return,505px workbench/335px issue-context widths and selected13.2:1/5.2:1 contrast.

The 11 December check left browser recovery, the duplicate and source drift open. See the [12 December follow-up](evidence/PHASE_05.md). Real 200% zoom, second-user revocation and independent accessibility certification remain unverified.

Final-review controlled Product regression: after a selected-detail denial, previously read scope is removed; returning to Allowances fetches current authority and does not resurrect the old row. Local unit count becomes20/total67. This is a controlled browser-state contract, not a real permission revocation claim.

## Phase 05 executed checks — 12 December 2026

[Evidence, timings and screenshots](evidence/PHASE_05.md) cover native Jira against the existing development installation. Inspect the independent read before retry, compare receipt identity and event count after retry, and compare the same receipt after closure. Two previews at revision 3 allowed a second confirmation with different UUID and the same normalized lot. A separate new lot fit before a Jira edit, failed confirmation after it, and a fresh preview required review at 480/500. Check the human assertion, restoration SHA-256 and closed slot, then verify minimal UNKNOWN discovery on the other record. The saved journey must never be rerun as a reset.

Local checks passed at `4e7646f` with 30 domain, 21 unit and 20 controlled integration tests. These cover instruction-like ADF, denied observations, stale duplicate and preview, a changed restoration before closure, semantic conflict and historical replay after later edits. The browser timeout used a shortened development wait. There was no live identity revocation or Rovo invocation.

## Phase 06 · 13 December 2026

[Review and results](evidence/PHASE_06.md) · [Live samples](evidence/phase06-live-2026-12-13.json). Final local verify passed 31 domain, 21 unit and 24 integration tests. Retain these regression checks.

| Level | Test and expected result |
|---|---|
| Pure | At 12,000 ms or future observation time deny fresh use and replay. Check start, expiry, canonical drift, ß rejection, quantity, scope, semantics, history and reserved capacity. |
| UI with controlled bridge | Downgrade or deny automatic selection after a multi-row catalog. No stale catalog or detail survives. |
| Controlled adapters | Move evidence across projects, interleave close and list reads, revoke access, delay either HTTP headers or body, return 401/403/404/429 or lose a commit response. Fail closed, respect retry time and recover exact receipts. Reconcile uncertain seed progress without blind Jira POST. |
| Controlled CES | Race two projects for policy ten and two creates for deviation ten. Exactly one last slot, no orphan. Retain closed slots and roll back paired writes on failure. |
| Live native Jira | Two 60s from 0/100, verify one acceptance independently before replay. Then use the ordinary client for 420/500, 120 short by 40, 60 to 480, duplicate and edited-source refusals. Preserve records. |

Measured previews fit the 3 s goal. Successful write journeys exceeded it. No fresh-install timing, second-user revocation, load test or physical outage claim. Reuse recorded evidence unless testing a relevant change.

## Phase 07 · Production installation gate

The [14 December release report](evidence/PHASE_07.md) identifies the tested source and live production version. Keep the existing development-only `npm run test:live` allowlist unchanged. Use console-generated sharing, a separate eligible Jira site and an administrator’s regular browser flow. Verify the production installation row independently from the deployment.

Follow the [judge procedure](JUDGE_INSTALLATION_GUIDE.md). Record setup time, consent, empty state, reviewer policy, four synthetic Task keys, three setup events and both native modules. Verify refusal, success, pending same-ID retry, separate duplicate, edited source, suspension, restoration and closed-slot retention. A fresh form after success cannot prove idempotent replay. Preserve test history. Label earlier development evidence separately.

### Production results · 14 December 2026

[Production 2.0.0 walkthrough](evidence/PHASE_07.md#production-walkthrough) on the second Jira site with a single administrator and synthetic data.

| Check | Observed |
|---|---|
| L08 installation | PASS. Jira-only sharing link, ordinary administrator consent, new Kanban project, unconfigured policy, empty catalog, synthetic setup and both native modules. |
| L04 replay | PASS. With the confirmation dialog already open, delay responses in that browser tab by 32 seconds and confirm once. In another tab inspect receipt 4. After the 25-second pending state, restore normal speed, compare the ID and retry from the original tab. Same operation and time, 480 units and four events. Remove the temporary browser profile. |
| Independent duplicate | PASS. A separately prepared confirmation for the normalized lot generated a new UUID. The server returned ALREADY_ALLOCATED and VERSION_CONFLICT. A fresh 10-unit preview also refused the duplicate. |
| L06 drift and closure | PASS. Changing the synthetic source description blocked a new 10. Suspension and closure added 396 and 642 bytes. The closed record and historical receipt remained readable. |
| Scope of proof | Current authorized reads succeeded. No second-person revocation drill, entitlement toggle or capacity exhaustion on production. Keep denial, cap and concurrency evidence at the levels recorded in [Phase 06](evidence/PHASE_06.md). No Rovo module. |
