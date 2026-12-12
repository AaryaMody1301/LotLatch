# ₹0 additional-cost plan

Checked 2 December 2026. This is an engineering budget and operating assumption, not a hard platform guarantee or an observed invoice.

## Phase 01 observation — 8 December 2026

Actual app usage page for Dec 1–8 shows **$0 extra charges/$0 forecast**, functions **7.717 GB-seconds of 200,000 included**, and rounded 0 GB KVS reads/writes/logs. The one-hour meter-delay notice remains; estimator-link parameters are projections and were not reported as actual usage. This observation includes no final invoice or measured incremental cost for the just-completed native smoke.

Local tools and saved authentication were reused; exact free Biome/esbuild/yaml development tools added. Foundation verification ran locally and on a standard GitHub-hosted ubuntu-24.04 runner in the verified **public** repository. [Current GitHub policy](https://docs.github.com/en/billing/concepts/product-billing/github-actions) makes this public standard-runner usage independently free; private included compute allowance is not needed for this choice. No larger runner, CI artifact/cache storage, deployment credential or paid feature was added. Actual CI completed successfully.

One manual authorized development deploy 2.2.0 and bounded native/metadata reads; no load, fixture reset, product mutation, recurring work or additional integration. **Additional purchases ₹0**. No card/plan/AI credit purchase. Payment-method/invoice screens were not re-audited here; the Phase 00 January billing warning and no-hard-cap limits remain. Recheck continuity before January/judge readiness.

## Phase 00 observation — 4 December 2026

Real development deployment/installation and live checks passed. Jira administration verifies **Free, one user**. Forge Space/app dashboards show **$0 extra usage charges and $0 forecast** for Dec 1–4. The app grid displays:

| Capability | Included monthly | Displayed used | Extra charge |
|---|---:|---:|---:|
| Functions | 200,000 GB-seconds | 7.717 GB-seconds | $0 |
| KVS reads | 0.1 GB | 0 GB, rounded | $0 |
| KVS writes | 0.1 GB | 0 GB, rounded | $0 |
| Logs | 1 GB | 0 GB, rounded | $0 |

Actual writes occurred; rounded zeros do not mean zero operations. Data may lag by one hour and new-app forecasts may be incomplete. Cost-estimator links contain projections and are not raw usage evidence. These are observations, not a final invoice or remaining-balance guarantee.

The linked Forge billing account lists **Forge App Hosting LotLatch, Standard, monthly, USD 0.00 next estimate on 1 January 2027**. This is the hosting consumption plan created through the expressly approved registration terms. Jira remains Free. Payment methods explicitly says none; invoice history says **No tax invoices yet**. No global balance is inferred from that empty tax-invoice view. No card, credit purchase, paid Jira upgrade, paid AI, external host/database, demo/Rovo site or subscription purchase was added.

**Continuity watch:** the billing account warns payment details are needed before 1 January or the subscription may be deactivated. The specific official Developer Space policy permits within-free usage without a payment method or enforcement when no balance is owed. Retain both observations; do not dismiss the account notice or add a card automatically. Recheck before January and judge readiness. Absence of a card is not a hard ₹0 cap, and future overage liability was disclosed in the user's explicit Space/app-registration approvals.

The development fixture remains one authority (four events/4 KiB) and one summary. Tests/retries are bounded, with no polling, scheduled trigger, reset loop or anonymous endpoint. The recovery timer runs in the client, not a sleeping Forge function. Node/npm/CLI/login/installed SDKs were reused; no Actions workflow was added in Phase 00. **Current additional purchases: ₹0; observed hosting charges/forecast: $0.** Future product forecasts below remain assumptions. [Evidence](evidence/PHASE_00.md), [cost capture](evidence/phase00-cost-2026-12-04.json).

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
| GitHub / CI | Repository and repeatable checks | Verified public repository; standard GitHub-hosted runners independently free | Small repository and focused runs | Source/readme access, no running service | Private Actions or storage allowances | Verify account; run local checks if CI allowance is unavailable | [GitHub billing](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions) |
| Existing ChatGPT/tool connections | AI-assisted development | Existing access, no new purchase budget | Available session allowance | No app runtime dependency | Plan limits can interrupt orchestration | Save work, resume in an authorized compatible environment | Actual tool inventory in TOOLING_AND_SKILLS.md; no price claim |
| Node, Forge CLI, test tools, FFmpeg | Build/test/media tooling | Open-source tools; versions/licenses verified as selected | Local execution | No hosted runtime charge from these binaries | Tool install is distinct from paid connected services | Do not enable a paid service through a helper | [Forge setup](https://developer.atlassian.com/platform/forge/getting-started/), project lockfile/license review gate |
| YouTube and Devpost | Public demo/submission | No entry payment; normal account upload workflow | One short original video | Public playback and review | Account/visibility restrictions, not budgeted paid promotion | Use original media and ordinary upload; verify actual public link | [Event requirements](https://codegeist2026.devpost.com/), [rules](https://codegeist2026.devpost.com/rules) |

Private GitHub included-compute allowance and video account remain account-specific checks; the selected public standard-runner CI does not depend on private allowance. Jira Free was actually verified in Phase 00. None is represented as purchased or fully configured. Policy/registry transaction bytes and platform overhead must be included when measuring: the forecast has headroom and an initialization allowance but is not an exact billing emulator.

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

Phase 00 current-plan, usage and payment observations are LIVE VERIFIED within the limits above. Product forecasts are not measured invoices. Phase 06 must measure representative product deltas; Phase 07 must recheck remaining allowances, invoice state and the January billing notice before judge access. If the workflow cannot stay within budget, remove optional features or pause with the concrete reason.


## Phase 03 observation —10 December 2026

Current Dec 1–10 **table**, [capture](evidence/phase03-cost-2026-12-10.json): **$0 extra charges/$0 forecast**, functions **30.4253 of 200,000 GB-seconds**, KVS reads **0.0002 of0.1GB**, writes **0.0001 of0.1GB**, logs **0GB rounded of1GB**. The pre-run9 Dec table showed8.0005 GB-seconds. Estimator-link projections (including a different compute figure) are not reported as actual usage. One-hour meter lag prevents an exact incremental charge for the latest proof; this is not a final invoice/hard₹0 cap.

Five bounded reviewed development deployments/one installation scope upgrade, four synthetic Tasks and finite race/recovery/cap controls; no load/polling/scheduler/delete/reset. Node/npm/CLI/SDK/login and free public standard CI reused, zero new dependency/service/card/plan/model/credit purchases: **₹0 additional purchases**. Accepted state and lifetime slots remain. Real KVS writes occurred even where meter rounding is small. All app environments/installations aggregate toward allowances.

January billing-continuity warning versus the within-free/no-balance policy remains a Phase 07 watch item; payment/invoice screens were not re-audited and no card was added. Future new installations/traffic need continued meter checks. Current usage is far below the selected allowances, not a platform-enforced spending ceiling.

## Phase04 observed table —11 December 2026

Actual Dec1–11 app table: **$0 extra/$0 forecast**, functions **51.7268/200,000 GB-seconds**, KVS reads **0.0003/0.1GB**, writes **0.0001/0.1GB**, logs **0GB rounded/1GB**; LLM/Containers/SQL/object-store requests zero. [Selected-field capture](evidence/phase04-cost-2026-12-11.json). Estimator-link145.775386… compute is a projection and is excluded. The one-hour lag/rounding and aggregate across environments prevent an exact incremental bill for the latest actions. No invoice/hard₹0-cap claim.

User approved one fresh custom DEVELOPMENT environment/install on the same app/site to test real creation without erasing the original ten lifetime slots. Two reviewed development deployments2.0/2.1, four synthetic Tasks, ordinary commands and finite browser checks; no polling/load/reset or production change. The new environment shares the app's overall usage allowance. Exact-pinned free test renderer tooling and public standard CI; no paid service/model/card/plan/new integration or credential request. **Additional purchases₹0**. January billing continuity remains unresolved before judge readiness; payment screens were not re-audited.

Native catalog reads at most ten summaries plus bounded records for permitted scope display. Repeated parent/source/permission reads are memoized only within that one current-user invocation. A worst-case ten-record list can read about330KiB plus policy/registry, rather than the original summary-only10KiB forecast. Live data is small and observed reads remain far below allowance; Phase06 must include this actual projection path in its measured budget and avoid claiming the old summary-only forecast as measured consumption.

## Phase 05 actual usage — 12 December 2026

The Forge console's app table for **1–12 December** displayed **$0 extra and $0 forecast**. Additional purchases were **₹0**. This snapshot covers all environments and preceded the last few browser checks. Values may be rounded or up to one hour behind. Charges exclude taxes and discounts. It provides neither a final invoice nor a hard cap.

| Meter | Used | Included |
|---|---:|---:|
| Functions | 62.122 GB-seconds | 200,000 GB-seconds |
| Key-value reads | 0.0005 GB | 0.1 GB |
| Key-value writes | 0.0001 GB | 0.1 GB |
| Logs | 0 GB displayed | 1 GB |

The table showed zero Forge LLM input/output, containers, object requests and SQL. No paid plan, runner, new service or card. January billing continuity remains open for the judge-readiness review.

Jira Free showed one user. The organization allowed Rovo features, but the usage page listed only automation steps. It provided no verified remaining Rovo credits, applicable demo expiry or agent invocation permission. [Rovo credits](https://www.atlassian.com/licensing/rovo) are pooled and reset monthly under the applicable plan. [Atlassian's clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666) attributes agent usage to the installing site. No trial or 90-day site was provisioned. Rovo was omitted and no agent bonus is claimed.
