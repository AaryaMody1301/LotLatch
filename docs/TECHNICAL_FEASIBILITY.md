# Technical feasibility — LotLatch

Researched against official sources on **2 December 2026**; execution updated **4 December 2026 IST**. The small Phase 00 fixture is now genuinely deployed/installed and live-verified. The full product remains a design. Read with architecture, data model, integrations, costs and current phase status.

## Decision and immediate gates

Build the Jira-only core with native UI Kit, Forge functions and conditional Custom Entity Store transactions. Phase 00 now proves real authentication, registration, Jira Free deployment/installation, current-user reads, concurrent quantity safety, provider-enforced predicates and actual browser retry. [Raw results and limits](evidence/PHASE_00.md) separate this from the unbuilt product evaluator. Current charges are $0 within observed allowances; future costs and January billing continuity remain conditional and documented in COST_BUDGET.md.

LotLatch records **allocation of an approved allowance to proposed lots**. It does not measure physical consumption, block factory production, inspect engineering drawings, certify restoration or prove regulatory compliance. These are product boundaries, not features promised for a later phase of this entry.

## Product surfaces and alternatives researched

| Capability | Documentation finding | Decision for this entry |
|---|---|---|
| Jira issue context | `jira:issueContext` provides a collapsible issue-side surface. [Reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/) | Selected for status, reasons and a workbench entry point |
| Jira project page | `jira:projectPage` provides a project-level surface. Native UI Kit is supported; Custom UI subpage/history behavior is a separate option. [Reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/) | Selected for the bounded register and forms; simple in-app navigation |
| Jira issue panel | `jira:issuePanel` is available, but its issue-view button depends on Edit Issues permission. [Reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-panel/) | Not the sole reader surface; not selected |
| Jira Service Management | Dedicated request APIs cover service requests, approvals, SLA and portal operations. [Request API](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-request/) | No service desk, agent subscription, Assets or JSM approval dependency |
| Confluence | REST v2 page access includes page/space visibility checks and documented scopes such as `read:page:confluence`. [Page API](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/) | No cross-product source. Jira description evidence keeps installation and permissions smaller |
| Bitbucket | Forge includes a pull-request overview panel and other repository modules. [Panel reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/bitbucket-repository-pull-request-overview-panel/) | Technically available, unrelated to the selected manufacturing workflow |

Adding a second Atlassian product is not merely a URL change: installation, data access, scopes and distribution compatibility must be rechecked. The selected app avoids that dependency. [App compatibility](https://developer.atlassian.com/platform/forge/app-compatibility/)

## UI and runtime

Use React/TypeScript with modern [UI Kit](https://developer.atlassian.com/platform/forge/ui-kit/) and the documented `nodejs24.x` runtime. Node.js 24 and 22 are supported in the current runtime reference; Node 24 is the selected baseline. Verify the exact scaffold, manifest and package versions during Phase 00. [Runtime](https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/)

UI Kit offers native components and a smaller solo implementation burden. [Custom UI](https://developer.atlassian.com/platform/forge/extend-ui-with-custom-options/) is also Forge-hosted and does not inherently require an outside web host, but adds a separate static frontend bundle and more UI work. LotLatch does not need bespoke canvas rendering or a Vite application. Resolver functions contain trusted orchestration; a pure TypeScript evaluator receives explicit source observations, permissions, state and server time.

User-interface invocations have a documented execution limit; the current reference lists 25 seconds. Keep the normal request well below it, bound retry work and return an actionable retry state when a platform response will not fit. Long-running async capabilities are not a reason to complicate this small workflow. [Invocation limits](https://developer.atlassian.com/platform/forge/limits-invocation/)

## Persistence and concurrency feasibility

Custom Entity Store transactions support conditional operations committed atomically. This is the required primitive for typed integer revision checks, record/summary consistency and bounded installation registries. The installed `@forge/kvs` types and a live fixture must establish the exact create/check/set syntax; example prose is not an implementation proof. [Conditional transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/)

Ordinary [KVS writes](https://developer.atlassian.com/platform/forge/storage-reference/kvs-api/) are not a safe get-then-set quantity lock. Jira issue properties are shared issue metadata and offer neither a private journal nor a cross-record transaction with Forge storage. [Issue properties](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-properties/)

The selected application limits are deliberately stricter than the [platform storage limits](https://developer.atlassian.com/platform/forge/limits-kvs-ce/):

- Ten total stored deviation records per installation; closing retains the record and slot.
- Ten configured project policies per installation. The installation registry holds their project IDs; first creation atomically reserves its slot and creates the policy.
- Fifty accepted journal events and 32 KiB serialized bytes per authoritative deviation. Ordinary mutations stop at 48 events and 30 KiB; reserve two slots and 2 KiB for suspension/closure, each terminal increment at most 1 KiB.
- One summary of at most 1 KiB per deviation, updated in the same transaction. Lists read summaries rather than full journals.
- Record, relevant policy and creation-registry revisions checked in the transaction. A changed reviewer policy must cause conflict/re-evaluation.

The invariant is that accepted units never exceed the approved cap. A real test must issue two simultaneous requests of 60 against a cap of 100 and observe one accepted allocation. Repeated UUID plus identical semantic digest returns the stored receipt; the same UUID with different semantics conflicts. A new UUID for an already allocated normalized lot returns `ALREADY_ALLOCATED`. Transport retries never silently become new allocations.

Normalize lot input by trimming, rejecting remaining non-ASCII characters, uppercasing ASCII, then validating 1–40 characters with an initial alphanumeric and remaining `A-Z0-9._-`. Reject `ß` before uppercase conversion. Semantic identity excludes revision/retry transport metadata. No refunds, splitting, cancellation, extensions, journal pruning or automatic carryover exists in this MVP.

[Forge SQL](https://developer.atlassian.com/platform/forge/storage-reference/sql/) offers a database per installation and requires its own schema/migration handling. It is not necessary for these small conditional records. It is not selected as an unreviewed fallback if a storage proof fails: preserve the concurrency invariant and revisit architecture/costs explicitly. No external database, object store, queues or scheduled jobs are selected.

## Jira access, scopes and freshness

Use backend `api.asUser().requestJira` with safe `route` construction for user-directed reads. An app token can have access beyond an individual viewer; do not retry a denied user request as `asApp`. Forge installation isolation is not authorization between users at the same site. [requestJira](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/) · [Shared responsibility](https://developer.atlassian.com/platform/forge/shared-responsibility-model/)

Start with the endpoint-documented Jira read scope and `storage:app`; validate current permission endpoint requirements. Add `write:jira-work` only for the explicitly approved synthetic demo issue creation path. The app's internal Edit Issues requirement does not itself require changing Jira issues. Do not add broad configuration, offline impersonation, Confluence or graph scopes speculatively. [Issues API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/) · [Permissions API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permissions/)

Bounded issue selection may use enhanced `/rest/api/3/search/jql` with pagination, project constraints and minimal fields. A search result is not the final source observation: fetch the selected issue directly before evaluation. [Search API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/)

Pin a deterministic digest of selected Jira description content, preserving ADF order, text, marks and meaningful attributes while sorting object keys. Record observation time. A description change invalidates the next allocation; unrelated comments or assignee changes do not. Jira reads and Forge commits are separate operations, so a source or permission can change between them. Describe the decision as **as observed**, never an atomic external-system interlock.

Ordinary activation/allocation require readable parent and source issues. If the original source disappears, suspension/closure may proceed only with current parent read access, reviewer membership and Edit Issues; closure also requires currently readable restoration evidence. Check policy revision and return a redacted terminal receipt with source `UNKNOWN`. Never disclose cached inaccessible source content, title, ID, digest or history. This exception records a safe terminal action without granting favorable allocation authority.

Compute `startUTC <= serverNow < expiryUTC` on every preview/mutation. KVS TTL deletion is eventual, so it cannot enforce this boundary. Respect Jira `Retry-After`; bound retries and never blindly repeat uncertain non-idempotent issue creation. [TTL behavior](https://developer.atlassian.com/platform/forge/storage-reference/kvs-api/) · [Rate-limit guidance](https://developer.atlassian.com/cloud/jira/platform/build-an-app-that-respects-rate-limits/)

## Rovo, MCP and Teamwork Graph

| Capability | Current documented position | LotLatch treatment |
|---|---|---|
| `rovo:agent` and read action | Native agent/action modules, subject to site access and applicable Rovo policies. [Agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) · [Action](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-action/) | Optional explanation of permission-filtered deterministic reasons; no mutation authority |
| Native Rovo usage | Installing site's Rovo credits are distinct from Forge function/storage usage and from developer-billed Forge LLM. [Atlassian staff clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666) | No assumption of unlimited or permanently free inference |
| App tools through `rovo:mcp` | Preview; external exposure requires per-installation admin enablement and OAuth 2.1 consent. `app.rovo` metadata becomes required for such apps on 5 January 2027. [Reference](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-mcp/) | Excluded; avoids an extra integration/maintenance path during judging |
| Teamwork Graph API | Current tutorial labels Preview and directs new apps to curated or persisted queries; raw Cypher is unavailable to new apps. [Current guide](https://developer.atlassian.com/platform/teamwork-graph/call-the-teamwork-graph-api/) | Excluded; no graph or connector needed for one Jira source |

Keep directions distinct. Publishing the app's actions through MCP means external clients invoke LotLatch tools. Consuming a third-party MCP server would make the app/client call an outside service, with separate authentication, data and cost obligations. Neither is required here. Using Atlassian's public **documentation MCP** while coding is a development aid; it does not expose this app, authenticate its CLI or implement an MCP contest feature. [Forge documentation MCP](https://developer.atlassian.com/platform/forge/ai-development-toolkit/forge-mcp/)

## Accounts, cost and delivery

An owned Jira Free site is the sustainable core target. Jira Free supports up to ten users and limits permission/role/issue-security configuration; record which negative permission tests can actually be performed. The app's reviewer allowlist adds workflow restrictions, not a claim of enterprise segregation of duties. [Plans](https://support.atlassian.com/jira-cloud-administration/docs/explore-jira-cloud-plans/) · [Free-plan permissions](https://support.atlassian.com/jira-cloud-administration/docs/permissions-and-issue-level-security-in-free-plans/)

The optional developer demo site provides temporary product/Rovo access for 90 days. It is a test entitlement, not permanent-free hosting or a prerequisite for the core. Record its actual expiry if provisioned. [Demo-site provisioning](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/)

Forge has usage allowances and metered excess. No payment card is not a hard zero-dollar cap. Follow the measured budget in `COST_BUDGET.md`; omit Forge LLM, Containers, paid subscriptions and external AI APIs. [Pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) · [Billing policy](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/)

Judge access uses a production deployment of an unlicensed Forge app with Sharing enabled and a verified independent installation. Marketplace publication is outside scope. Prepare/review the exact targets and artifacts before the relevant authorized release/submission step. [Distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/)

## Observed tooling and outstanding proof

The research run verified Node.js 24.22.3, npm 11.19.1 and Forge CLI 16.0.0. Usage analytics were disabled successfully. `forge whoami` exited 1 with `Not logged in`. No app identity, authenticated deploy, site installation or live CAS proof is claimed.

The official Apache-2.0 [Forge skills toolkit](https://github.com/atlassian/forge-skills), version 0.1.0 at commit `d3dfd7c428d85c4f899d5262ccec739a8e13a86e`, was saved as a workspace plugin. Skills/MCP activation remains unverified because the attempted host activation path was blocked. Supported user activation may be necessary. This is separate from the CLI's authentication. Official [skills-install documentation](https://developer.atlassian.com/platform/forge/cli-reference/skills-install/) describes compatible coding-client installation; it does not prove this chat already exposes the tools.

Focused source review found no automatic startup execution in the portable plugin configuration. Its Python deployment helper uses shell interpolation and must not be run; use the official CLI with structured arguments and verified targets. Optional scanner helpers download/execute tools, so passive plugin installation does not authorize running every helper. Do not execute irrelevant connector scaffolds or paid scanners.

Phase 00 must prove secure identity, owned site, actual deployment/install, real asUser fetch, conditional entity creation/update, concurrent quantity safety and deduplicated retries. Later gates verify project-policy/record caps, source-redaction behavior, usage meters and a fresh judge installation. If any required proof fails, report BLOCKED with evidence; no mock test, saved plugin or researched API counts as a live pass.
