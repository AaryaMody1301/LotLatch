# ₹0 additional-cost plan

Checked 2 December 2026. This is an engineering budget and operating assumption, not a hard platform guarantee or an observed invoice.

## Phase 00 observation — 3 December 2026

Official pricing and billing pages were reopened. The relevant monthly allowances remain 200,000 GB-seconds Functions, 0.1 GB KVS reads, 0.1 GB KVS writes and 1 GB logs. No payment method is a hard spending cap. These are published allowances, not observed remaining balances.

No paid plan, payment details, credit purchase, paid AI, demo/Rovo site, external host or database was enabled. Node/npm and GitHub access were reused; the missing free Forge CLI was installed into a local task-owned prefix. No deploy/install or application runtime invocation occurred. CLI authentication is now verified, but its Developer Space list is empty. Account-wide consumption, invoice/payment state, any Developer Space debts and the intended Jira site's actual plan remain **UNVERIFIED** pending space/site setup. Current space-onboarding documentation warns that billing consent/payment setup may appear; none was accepted or added. Do not replace those checks with a zero-usage claim.

Browser follow-up: the prepared Developer Space form explicitly makes its administrator responsible for applicable usage charges. Create has not been clicked; specific consent is pending. Jira pricing showed Free forever for ten users at $0 and the signup said no credit card was needed. Its Free flow reached signed-in onboarding without a separate new agreement control being shown or clicked, but the generated site's actual plan cannot be inspected because access returns HTTP 503. Signup intent is not account-specific entitlement or invoice evidence. No card, paid tier or free trial was selected.

The prepared proof has one fixed authoritative record (at most 4 KiB/four events) plus one small atomic summary; it has no polling, triggers, reset loop or anonymous endpoint. Its live driver is bounded. Published repository/PR use does not enable Actions; no CI workflow was added during Phase 00. The ₹0 additional-purchase objective is preserved, while actual hosting affordability remains a blocked account gate. See [Phase 00 evidence](evidence/PHASE_00.md).

## Current basis

Forge pricing supplies monthly allowances per app, with usage across development/staging/production and installations relevant to the total. The relevant limits are 200,000 GB-seconds function duration, 0.1 GB KVS reads, 0.1 GB KVS writes and 1 GB log writes. Forge LLM and Containers have no free allowance. [Official pricing, updated 17 November 2026](https://developer.atlassian.com/platform/forge/forge-platform-pricing/)

A missing payment card does not impose a zero-dollar ceiling. The detailed billing policy permits free-threshold usage without a payment method, but excess usage can create an unpaid amount and eventually affect all apps in the same Developer Space. [Billing policy](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/)

Native Rovo uses the installing site's credits; Forge action functions/storage still contribute to Forge usage. Optional development/demo access is temporary. [Atlassian staff clarification, 3 November](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666)

## Dependency budget

| Dependency | Selected use | Additional cost target | Constraint / safeguard |
|---|---|---:|---|
| Existing ChatGPT subscription | Research and assisted development | ₹0 incremental | Existing plan limits still apply; no unlimited app inference entitlement |
| Node.js / TypeScript / React / test runner | Local execution and development | ₹0 | Open-source licenses and supported versions checked |
| Forge CLI | Registration/deploy/install after secure auth | ₹0 tool purchase | Hosted app usage is separately metered |
| Forge Functions | Bounded synchronous evaluation | Within allowance | Default 256 MiB assumption; measure actual runtime/memory |
| Custom Entity Store | Compact state and summaries | Within allowance | Bytes read/written, including retries and test data, matter |
| Forge logs | Sanitized event codes only | Within allowance | No entire issue payloads or verbose hot-path dumps |
| Jira | Ordinary Free-site core | ₹0 at intended size | Ten-user plan and Free permission limitations; no JSM Premium assumptions |
| Rovo | Optional read-only bonus | ₹0 incremental during eligible demo usage | Installing-site entitlement; no pay-as-you-go or credit purchase |
| GitHub | Source/PRs and small CI | ₹0 intended | Verify account allowance; if private Actions minutes constrain, run local tests and honest evidence |
| Forge/ADS documentation MCP | Development reference | No separate paid dependency identified | Connection availability must be tested; ordinary web/docs fallback |
| Browser testing / FFmpeg | App validation and video editing | ₹0 tools | Real app access and recording capture still need proof |
| YouTube / Devpost | Submission artifacts | ₹0 intended | User account, public video and final authorization required |

Not selected: SQL, object store, Forge LLM, Containers, external model APIs, cloud hosting, external databases, paid domains, paid stock/music or premium scanners.

## Auditable dependency cost matrix

The development column includes local tests, bounded real integration tests and demo preparation. Judging totals below cover January plus February; allowances reset monthly, so compare the month-by-month table as well. Values are forecasts with the 2× margin, not measured consumption.

| Service | Purpose | Free allowance / basis | Development usage forecast | Judging usage forecast | Overage risk | Mitigation | Official source |
|---|---|---|---|---|---|---|---|
| Forge Functions | Evaluation/resolvers | 200,000 GB-seconds/month | 1,200 GB-seconds in December | 1,300 GB-seconds across January/February | Execution time, memory or traffic can grow | No scheduled work; bounded requests/retries; inspect meters | [Pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) |
| KVS / Custom Entity Store reads | State, summaries, policy | 0.1 GB/month | 49.36 MB | 53.04 MB across two months | Full-journal listing, retries, unexpected reads | Small summaries, on-demand refresh, measured transaction sizes | [Pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) |
| KVS / Custom Entity Store writes | Atomic accepted state | 0.1 GB/month | 14.14 MB | 18.14 MB across two months | Large journals, configuration writes, reseeding | 32-KiB cap, ten records/projects, no hot-loop writes | [Pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) |
| Forge log writes | Sanitized diagnostics | 1 GB/month | 2.46 MB | 2.66 MB across two months | Logging entire source payloads or loops | <=1 KiB assumed per invocation; no issue bodies | [Pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) |
| Jira Free | Host application/user context | Free-plan limits for the selected site | One small developer project | Judge's eligible Jira environment | Trial expiry/user growth/feature upgrade | Verify actual plan; no paid workflow/permission dependency | [Jira plans](https://www.atlassian.com/software/jira/pricing), [Free permissions](https://support.atlassian.com/jira-cloud-administration/docs/permissions-and-issue-level-security-in-free-plans/) |
| Native Rovo, optional | Explain existing evaluation | Installing-site credits/entitlement; demo access temporary | Small controlled optional action checks | Unknown judge action count; core works with zero | Credit exhaustion or absent entitlement | No Forge LLM; remove optional feature if access/cost uncertain | [Billing clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666), [resources](https://codegeist2026.devpost.com/resources) |
| GitHub / CI | Repository and repeatable checks | Existing account's actual allowance; not checked numerically | Small repository and focused runs | Source/readme access, no running service | Private Actions or storage allowances | Verify account; run local checks if CI allowance is unavailable | [GitHub billing](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions) |
| Existing ChatGPT/tool connections | AI-assisted development | Existing access, no new purchase budget | Available session allowance | No app runtime dependency | Plan limits can interrupt orchestration | Save work, resume in an authorized compatible environment | Actual tool inventory in TOOLING_AND_SKILLS.md; no price claim |
| Node, Forge CLI, test tools, FFmpeg | Build/test/media tooling | Open-source tools; versions/licenses verified as selected | Local execution | No hosted runtime charge from these binaries | Tool install is distinct from paid connected services | Do not enable a paid service through a helper | [Forge setup](https://developer.atlassian.com/platform/forge/getting-started/), project lockfile/license review gate |
| YouTube and Devpost | Public demo/submission | No entry payment; normal account upload workflow | One short original video | Public playback and review | Account/visibility restrictions, not budgeted paid promotion | Use original media and ordinary upload; verify actual public link | [Event requirements](https://codegeist2026.devpost.com/), [rules](https://codegeist2026.devpost.com/rules) |

The GitHub account allowance, video account and actual Jira plan remain account-specific checks. None is represented as purchased or fully configured. Policy/registry transaction bytes and platform overhead must be included when measuring: the forecast has headroom and an initialization allowance but is not an exact billing emulator.

## Product-specific forecast

Use conservative decimal MB in this table (1 MB = 1,000,000 bytes). Budget maximum record sizes rather than only an empty demo record. The developer usage meter is the authority; these are planning inputs across ALL installations and environments for this app.

Assumptions per operation:

- Detail/evaluation read: up to 32 KiB authoritative record.
- Project list: up to ten 1 KiB summaries, not ten full journals.
- Policy/registry/missing-read allowance: budget 2 KiB per invocation.
- Accepted mutation writes: up to 32 KiB state + 1 KiB summary.
- Additional initialization/migration/demo allowance: 2 MB writes monthly.
- Logs: at most 1 KiB per invocation.
- Function average: 2 seconds at 0.25 GiB memory. Latency and billed duration require measurement.
- A 2× traffic/retry/size margin is applied to resource estimates.

| Month / activity | Detail/evaluation reads | List reads | Accepted mutations | Total invocation budget |
|---|---:|---:|---:|---:|
| December: development, demo, fresh-site verification | 600 | 250 | 150 | 1,200 |
| January: judge traffic, bounded maintenance checks | 400 | 150 | 100 | 800 |
| February: remaining judging and announcement buffer | 250 | 100 | 50 | 500 |

Detail count includes the authoritative read of mutations; do not add it again. Invocation count is larger than visible actions to allow setup and auxiliary calls. These totals are assumptions, not per-user quotas or a guarantee about the number of judges.

| Month | Reads with 2× margin | Writes with 2× margin | Logs with 2× margin | Function duration with 2× margin |
|---|---:|---:|---:|---:|
| December | 49.36 MB | 14.14 MB | 2.46 MB | 1,200 GB-seconds |
| January | 32.56 MB | 10.76 MB | 1.64 MB | 800 GB-seconds |
| February | 20.48 MB | 7.38 MB | 1.02 MB | 500 GB-seconds |

Formula: reads = 2 × (detail × 32,768 + list × 10 × 1,024 + invocations × 2,048). Writes = 2 × (mutations × 33,792 + 2,000,000). Logs = 2 × invocations × 1,024. Function duration = 2 × invocations × 2 × 0.25.

The assumptions yield a ₹0 projected platform invoice for the selected capabilities. Recalculate if measured transaction metering counts additional bytes, records approach the cap, a listing performs full-state scans, extra installs increase traffic, or memory/execution time changes. A 0.5 GiB function doubles compute but not read/write estimates.

At-rest state is bounded at roughly 330 KiB plus policy/registry per installation before platform overhead. Ten illustrative installations would hold approximately 3.3 MiB plus overhead. Current selected KVS billing is read/write consumption; do not infer a paid SQL storage obligation because SQL is not selected. Recheck future billing changes and retention limits.

## Usage management

1. Keep ordinary mutations below 30 KiB, reserving 2 KiB for two terminal events and an overall 32 KiB state cap.
2. Use small summaries for lists, no background scans, no recurring triggers and no auto-refresh loops.
3. Reuse one deliberate read response for a UI view. Invalidate after action; do not poll every second.
4. Bound API retries, per-invocation work and fixture count. Run algebra/unit tests locally; use only meaningful limited live concurrency proofs.
5. Inspect console meters after the first live slice and before each release; investigate at 25% of the smallest allowance. At 50%, stop optional load and reforecast.
6. Platform usage alerts are notifications, not a circuit breaker. [Usage alerts](https://developer.atlassian.com/platform/forge/usage-alerts/)
7. Review other apps' outstanding bills in the same Developer Space; do not create spaces to evade billing.
8. Do not enable pay-as-you-go, add a payment card, purchase credits or use a paid feature without new authorization.
9. Do not leave a public anonymous function to consume allowance. Judge sharing remains available as required, so maximum future usage cannot be absolutely bounded.
10. Preserve availability through judging without scheduled activity unless the user separately requests an automation.

## Gate

Cost feasibility is DOCUMENTED/FORECAST, not LIVE VERIFIED. Phase 0 must inspect actual account entitlements; Phase 6 must record meter deltas from representative operations; Phase 7 must confirm the invoice state and remaining allowance. If the workflow cannot stay within the budget, remove optional features or pause deployment with the concrete reason.

