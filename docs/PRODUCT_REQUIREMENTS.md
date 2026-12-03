# Product requirements — LotLatch

Version 1.0 research baseline, 2 December 2026. Everything in this document is a proposed product contract until tested.

## Problem and audience

A quality engineer or manufacturing coordinator has a temporary exception recorded in Jira. The exception was approved for a specific part/site, source specification, time window and limited quantity. A green issue status alone does not answer whether another lot still fits the remaining allowance.

Historical supplier manuals support the importance of expiry, applicable quantities and affected-site scope: [PHINIA, 3 July 2023, §11.2](https://www.phinia.com/docs/phinialibraries/central-document-hub/phinia-supplier-manual.pdf). A real [Jira community question](https://community.atlassian.com/forums/discussion/3044297/how-do-you-implement-change-management-document-approval-system-using-jira) describes cross-functional manufacturing sign-off via Excel. This evidence establishes a plausible problem and setting, not market size, customer demand or willingness to pay.

Dedicated eQMS tools already cover deviation management; see COMPETITIVE_ANALYSIS.md. Our hypothesis is that a small Jira-native allocation check makes this specific coordination task easier for teams already using Jira.

## Product outcome

Given a proposed lot reference, quantity, part and plant/site, return one reproducible decision with explicit reasons, remaining recorded allowance, evidence observations and a clear next action. If an authorized human confirms an eligible allocation, persist it exactly once under concurrent requests.

### User roles

| Role | Existing permission plus application policy | Can do |
|---|---|---|
| Reader | Current Jira access to the parent and required source issues | Read authorized records, inspect history, preview a lot |
| Author/operator | Reader plus Edit Issues on the parent | Draft a deviation; propose and confirm allocations on an active record |
| Reviewer | Edit Issues plus current project-level reviewer allowlist | Activate an envelope, suspend it, record closure with evidence |
| Configurator | Verified Jira project administrator or site administrator for the relevant project | Initialize/change reviewer list and demo settings |

App policy is an additional restriction, never a way around Jira permissions. A self-contained demo may use the same person as author and reviewer, visibly disclosed. This is not an electronic-signature product or a separation-of-duties certification.

## Core workflow

1. Open an existing Jira issue and its LotLatch context, or the project app page.
2. Configure the project once with a permitted reviewer. No custom issue types, workflows or paid JSM features.
3. Draft one deviation envelope: exact part/site, allowed whole-unit quantity, UTC start/end, evidence issue and a human-readable revision label.
4. The reviewer sees the exact current source description, pins its canonical digest and records activation. The app does not decide engineering safety.
5. An operator enters one new lot and quantity. Preview calculates every relevant predicate.
6. The operator explicitly confirms. The server rechecks identity, policy, source and time, then performs the conditional transaction.
7. Show a receipt containing the accepted quantity, before/after balance, actor, operation ID, record revision, source observation and timestamp.
8. Expiry, suspension, missing source or source-description changes deny further allocation. Expiry does not close the record.
9. The reviewer records restoration evidence from a Jira issue and a bounded assertion of what was restored. Closing preserves history and disables allocations.

### Canonical controlled demo

Synthetic deviation: cap 500 units; 420 already allocated via accepted synthetic journal operations. Proposed 120-unit lot fails with 80 remaining and a 40-unit shortfall. A different 60-unit lot can be recorded, leaving 20. A network retry using the same operation ID returns the same receipt and remains at 480 allocated. Changing the referenced description requires review on a subsequent 10-unit proposal.

Use a separate isolated record to prove two simultaneous 60-unit proposals against a 100-unit cap result in exactly one acceptance. These are planned tests, not recorded results.

## Functional requirements

| ID | Requirement | Acceptance |
|---|---|---|
| F01 | Context inside Jira plus project workbench | Both surfaces read the same backend contract; no separate website required |
| F02 | One part, one declared plant/site, whole units | Positive integer quantities at most 1,000,000; no implicit unit conversion |
| F03 | Half-open validity interval | start <= server time < expiry; equality at expiry rejects |
| F04 | Pinned source observation | Canonical description digest differs -> review required; inaccessible/missing/empty source -> unknown |
| F05 | Honest preview | No mutation; list all safely observable failed predicates; label observed time |
| F06 | Atomic allocation | Authoritative state, journal and summary commit together under revision condition |
| F07 | Idempotent retry | Same UUID and semantic request returns original receipt; conflicting payload rejects |
| F08 | No duplicate lot in one record | New UUID with the same normalized lot reference rejects without changing balance |
| F09 | Authorization | Every resolver checks current parent/source visibility; every mutation checks required role; unavailable-source terminal exception is narrow and redacted |
| F10 | Activation and suspension | Only configured reviewer; active envelope is frozen; no silent limit/time increase |
| F11 | Closure | Reviewer supplies restoration source and assertion; closure never follows automatically from expiry |
| F12 | Seeded judge experience | Small synthetic dataset preview, authorized creation, resumable known IDs and clear demo labels |
| F13 | Bounded operation | Ten stored deviations and ten configured projects/installation; fifty accepted events/record, 32 KiB; ordinary ceiling 48 events/30 KiB preserves terminal headroom |
| F14 | Optional Rovo explanation | Returns existing deterministic reasons; cannot activate, allocate, extend or close |
| F15 | Read-only receipt/export view | Shows current-user-authorized evidence and original observations; no claim of tamper-proof certification |

Lot references normalize by trimming, rejecting non-ASCII characters before case conversion, and uppercasing ASCII. They then must match A–Z, 0–9, period, underscore or hyphen, with length 1–40 and an initial alphanumeric character. One allocation per normalized lot per deviation. Part/site identifiers follow explicitly documented bounded normalization; their approved values are frozen.

If the original source becomes unavailable, ordinary detail/history, activation and allocation remain unavailable. A reviewer with current parent access, Edit Issues and current policy authority can still suspend, or close with readable restoration evidence. The app returns a redacted terminal receipt marked source UNKNOWN and never cached source content. This is a stopping action, not an override for further allocation.

The semantic idempotency digest includes deviation ID, operation type, normalized lot, quantity, part and site. It excludes transport retries and expected revision. The server derives actor identity; actors cannot replay someone else's request to obtain its details without current access.

## Scope tiers

**Must-have:** F01–F13, deterministic reasons, receipt/history, real deployment and independent installation.

**Competition differentiator:** quantity plus temporal/scope/source predicates in one task; genuine concurrent-write and retry demonstration; clear restoration outcome.

**Optional:** native read-only Rovo; locally generated evidence export if it can be safely rendered with the chosen UI toolkit.

**Post-hackathon:** ERP/MES connectors, multiple sites/parts, mixed units, refunds/cancellations, amendments, multi-level approvals, import migration, external audits, signatures, time notifications, advanced analytics.

**Excluded:** physical release interlock, machinery commands, auto-approval, risk scores, full QMS/CAPA suite, real employer data, external paid AI, real-time monitoring claims, Marketplace submission in this build.

## Non-functional acceptance targets

- A first-time judge reaches a seeded useful result in under five minutes after platform installation, subject to platform latency. Measure it; do not preclaim it.
- Typical small-record evaluation targets under three seconds; hard server work budget under fifteen seconds with bounded retries. Record actual distribution and failures.
- Every displayed state includes text, not just color; keyboard labels/focus/errors meet the selected platform components' accessible usage.
- No secrets or full issue descriptions in logs, browser bundles or public test artifacts.
- No source details from an inaccessible issue, including cached titles, counts or AI explanations.
- No false successful receipt after a failed or uncertain transaction.
- Production availability through judging, with a verified rollback procedure and usage checks.

## Success measurements

Use a controlled baseline: manually inspect the issue, source, date and allocation list, then perform the same task through LotLatch. Measure number of lookups, elapsed time and decision correctness on the same synthetic cases. Report sample size, operator and conditions. Do not extrapolate to customer savings.

Primary correctness metrics: accepted units never exceed a record's cap; each operation is recorded at most once; duplicate lot attempts add zero; expiry/source-denial tests return the right outcome. “100% correct” is only valid for a named executed test set.

## Fallback and unresolved validation

If the deployed conditional transaction or honest quota model cannot be proven by the Phase 0/2 gate, use Restoration Receipt: retain reference observations, original-state record and human restoration evidence, remove quantity enforcement and any concurrency claim. This has weaker novelty and must be renamed/repositioned honestly.

The remaining high-value unknown is actual customer usability. Research did not include interviews. Aarya can supply generic professional intuition without confidential employer material. Installation, role behavior, cost and Rovo access all remain runtime gates.

