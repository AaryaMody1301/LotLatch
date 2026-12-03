# LotLatch — judging evidence plan

**Status: proposed evidence, all execution pending. Observed rules: 2 December 2026.** The official event assigns 20% each to implementation, design, potential impact, innovation and presentation. [Official criteria](https://codegeist2026.devpost.com/), [rules](https://codegeist2026.devpost.com/rules). The tables below are our original plan for showing relevant proof; they are not extra organizer requirements.

## 1. What must be convincing

The entry should demonstrate one complete decision: a reviewer-approved temporary allowance can allocate only its remaining permitted units to proposed lots, under its recorded scope and observed evidence. A judge should understand the outcome before seeing architecture. The most memorable result is **500 permitted, 420 allocated, 120 requested, 40 over the remainder**.

The strongest technical evidence is a real deployed race and replay. The strongest credibility signal is accurate scope: this records declared prospective allocation, not measured production. The weakest current area is originality and customer validation. We should improve those honestly through a precise workflow and feedback, rather than describing familiar deviation-management features as a new category.

## 2. Evidence by judging dimension

| Dimension | Internal concept score /20 | What we intend to demonstrate | Artifact and acceptance standard | Current evidence |
|---|---:|---|---|---|
| Technological Implementation | 16 | Deterministic rules, current permissions, CAS integrity, idempotency and observed source drift | Deployed 100-cap / 2×60 test; same-UUID replay; meaningful negative tests; tagged release | Planned only |
| Design | 16 | Coherent setup→activation→allocation→suspension/closure journey | Fresh installation; readable reason text; keyboard/error/empty states; clear self-review and UNKNOWN | Planned only |
| Potential Impact | 15 | A concrete coordination problem for small quality/engineering teams already using Jira | Persona, realistic synthetic task, direct feedback if obtained; no fabricated ROI | Category-level vendor evidence; no interviews |
| Innovation/Idea | 12 | Small Jira-native composition of quota integrity, evidence observation and closure | Explicit competitor comparison; explain narrow contribution without claiming competitors lack untested features | Competitive overlap documented |
| Presentation | 17 | An end-to-end real demonstration with one memorable refusal and visible proof | 4:15 public video, English captions, independent judge guide, actual install link | Storyboard and guide templates |
| **Total** | **76/100** | Conditional proceed | Score assumes competent implementation and can fall | Not earned; not winning odds |

Do not raise scores simply because more integrations or bonus labels are added. A hardcoded happy path, inaccessible installation or false source guarantee can overwhelm an otherwise attractive narrative.

## 3. Proof scenes and what each establishes

| Evidence ID | Intended observation | What it supports | What it does not establish |
|---|---|---|---|
| E01 | Main fixture limit 500, allocated 420, request 120 refused, 40 short | Correct remaining-allowance arithmetic and clear error UX | Actual factory quantities or customer savings |
| E02 | Valid 60 accepted; same UUID/digest replay leaves 480 | Idempotent accepted command and unchanged quantity on real retry | That clicking a fresh Submit is a network retry |
| E03 | New UUID with same normalized lot refused | One allocation per lot rule independently enforced | General duplicate identity across ERP/MES systems |
| E04 | Separate 100 cap; simultaneous different 60 requests; one accepted | Real deployed quota concurrency behavior for tested build | Global isolation across Jira and Forge |
| E05 | Edited source description causes next allocation refusal | Observed digest drift detection | Instant detection, semantic engineering analysis, or atomic latest-source enforcement |
| E06 | Nonreviewer mutation and unreadable-source ordinary read denied | Server-side authority and current evidence checks | Formal segregation of duties in a self-reviewed demo |
| E07 | Source unavailable; authorized reviewer suspends; closes only with readable restoration evidence | Protective terminal actions remain possible; UNKNOWN receipt is redacted | A missing source has passed verification |
| E08 | Independent admin installs and completes synthetic setup on ordinary Jira Free | Core does not require paid product/agent entitlement | Long-term universal zero cost or every tenant configuration |
| E09 | Bounded policies, records and journal demonstrated in targeted tests | Known prototype bounds and controlled resource use | Production-scale suitability |
| E10 | Optional read-only Rovo explains current CLOSED state, plus observed drift/remainder only when authorized and available | Useful current-state explanation on tested entitled site | Historical rejected-attempt retrieval, approval authority or free entitlement on all sites |

For E07, the terminal exception requires current parent visibility, EditIssues and reviewer membership. It exposes no cached source identity/title/body/digest, old history or totals. Closure still requires current readable restoration evidence. Ordinary activation/allocation/detail paths retain full source-access requirements.

The deployed evidence must call the real resolver and storage implementation. A labelled test harness is acceptable as a way to observe real requests. Fake payloads, a mocked race animation or a static result card are not evidence of concurrency or permissions.

Capture E01 when the actual 120-unit request is refused. Rejected attempts are not added to the accepted journal. A later `explainDeviation` call cannot retrieve that historical denial after allocation, drift or closure changes the state. The later Rovo question is **“Why can this record no longer allocate another lot?”**, answered from the current CLOSED state. The recorded remainder of 20 is visible only with current authorization; source drift is reported only if the current observation supports it.

## 4. Evidence packet to build

Create sanitized evidence during implementation, tied to the same source commit/version as the submitted release. The following files are proposed future artifacts, not existing outputs:

- `docs/evidence/RELEASE_VERIFICATION.md`: exact build/deploy/test commands, site plan, actor roles, UTC/IST timestamps, actual results and unresolved limits.
- `docs/evidence/CONCURRENCY.md`: two distinct UUIDs/lots, request timing, responses and final authoritative/summary state for E04.
- `docs/evidence/REPLAY.md`: one accepted UUID/digest, uncertain response or faithful retry, original receipt and unchanged 480 total.
- `docs/evidence/AUTHORIZATION.md`: reviewer/nonreviewer cases, source revocation, redacted terminal exception, no hidden title/count leakage.
- `docs/evidence/INSTALLATION.md`: fresh-site route, actual scopes, configured reviewer, fixture preview and observed core behavior.
- `docs/evidence/USAGE.md`: measured record sizes and console deltas including repeated tests, retries, seeding and recording.
- `docs/evidence/USER_FEEDBACK.md`: only actual consented feedback, with date/method and limitations; otherwise clearly “not conducted.”

Use short screenshots and structured results, not dumps of private Jira text or tokens. Avoid publishing account IDs unless necessary and authorized. Store no employer production data. Tests count toward resource usage and must remain bounded.

## 5. Differentiation and impact statement

**Credible contribution to test:** a small, inspectable Jira workflow that makes prospective allocations under one temporary allowance explicit, refuses oversubscription/replay/known source drift, and preserves human-reviewed terminal evidence.

**Established features:** temporary deviations, quantity scope, approvals, document references and closure already appear in [Trackmedium's product description](https://www.trackmedium.com/modules/deviation/). Its public material does not establish whether its quota operations are concurrency-safe. We may demonstrate our own result; we may not claim the competitor lacks it.

[RecallDrill](https://devpost.com/software/recalldrill), [Eight-D](https://devpost.com/software/eight-d), [VeriGate Ledger](https://devpost.com/software/verigate-ledger) and [CloseProof](https://devpost.com/software/closeproof-for-jira) show nearby competition around manufacturing arithmetic, quality workflows, drift and evidence-based closure. These are author-reported project descriptions, observed 2 December 2026, not independently tested applications.

Useful validation, if time permits within existing authorization, would ask a small number of relevant users to perform the synthetic task and explain the result. Measure task completion, misunderstanding of allocation versus production, setup failures and confidence in the explanation. Do not treat a small convenience sample as market demand. No messages to potential participants are authorized merely by this document.

The restrictive ten-record installation cap, ten configured-project cap, one allocation per lot and irreversible allocations are real prototype tradeoffs. Explain them. Do not present the hackathon build as a production QMS replacement.

## 6. Presentation and claim discipline

Use `DEMO_SCRIPT.md` for the exact 4:15 timeline. Start with the decision, then its controls, then the deployed technical proof. Show the actual `jira:issueContext` and project page, not a separate mock website. Present optional Rovo only after the core works and has been verified on its entitled site.

| Avoid | Accurate alternative |
|---|---|
| “Stops unsafe production” | “Refuses an invalid LotLatch allocation” |
| “Tracks consumption” | “Records prospective declared allocations to proposed lots” |
| “Always verifies the latest specification” | “Checks the selected description snapshot observed at the displayed time” |
| “Immutable compliance ledger” | “Bounded app-controlled history with attributable accepted events” |
| “AI approves deviations” | “A configured human reviewer acts; optional AI explains authorized results” |
| “Forever free” | “Core targets₹0 within current allowances, with usage monitoring” |
| “Original first-ever system” | “A narrow Jira implementation with a demonstrated integrity workflow” |
| “76% chance of winning” | “76/100 internal concept comparison, conditional on implementation” |

## 7. Fallback and final review

If real quota concurrency cannot be proven, **Restoration Receipt** removes allocation and focuses on human-reviewed restoration evidence tied to an observed baseline. Its novelty is weaker because evidence-bound closure overlaps with CloseProof and VeriGate. Re-score and rewrite the demonstration; do not retain a quota-enforcement claim under a new name. If only Rovo fails, keep the working deterministic LotLatch core and omit that bonus.

All five judging dimensions remain pending execution review. Final review should compare the actual installed release against the claim table, not reward the completeness of this research package as if it were the application.
