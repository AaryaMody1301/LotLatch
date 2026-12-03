# Decision register

Research baseline, 2 December 2026. These are selected design decisions; runtime verification is separate.

| ID | Decision | Reason / rejected alternative | Revisit condition |
|---|---|---|---|
| D01 | LotLatch is the primary idea; Restoration Receipt is fallback | Specific manufacturing coordination problem; generic evidence gates crowded | Early quantity/concurrency proof fails |
| D02 | Jira-only core | Lower installation, scope and entitlement friction | Real user demand for Confluence is validated after competition |
| D03 | UI Kit + issueContext/projectPage | Smaller native implementation and reader path | A required interaction is unsupported |
| D04 | Exact integer UNIT quantities | Avoid conversion/decimal ambiguity | Post-hackathon domain validation |
| D05 | Allocation ledger, not actual usage | No ERP/MES connection; avoid rejecting reports of real overruns | Separate actual-production reconciliation is designed |
| D06 | One part/site and one allocation per normalized lot | Coherent bounded prototype | Tested user demand for splits/multiple sites |
| D07 | Conditional Custom Entity Store updates | Prevent lost updates and double allocation | Live supported API cannot prove behavior |
| D08 | Journal in authoritative state; light summary atomically updated | Small auditable model plus low-cost list reads | Storage scale exceeds prototype |
| D09 | Ten total deviations and ten configured projects; fifty events/32 KiB; ordinary ceiling 48 events/30 KiB | Bound usage and preserve two terminal slots/2 KiB | Measured budget supports explicit revised limits |
| D10 | Source description digest with observed time | Detect source edits without paid semantic AI | Later stronger reference model required |
| D11 | No refunds/cancellation/extensions in MVP | Avoid ambiguous production semantics and limit-reset bugs | Post-hackathon compensating event design |
| D12 | Reviewer allowlist plus real Jira permissions | Free plan lacks enterprise scheme customization | A production tenant needs formal segregation |
| D13 | Native Rovo read-only optional | Useful explanation; no developer-paid LLM and no authority transfer | Entitlement absent or implementation exceeds two days |
| D14 | Skip MCP, graph and Marketplace bonuses | Preview/permission/distribution complexity; one bonus can be won | All mandatory work complete with spare buffer and proven eligibility |
| D15 | No background schedulers or triggers | Bounded on-demand use; honest freshness | Explicit notification feature is requested and budgeted |
| D16 | Core ₹0 target, no guaranteed cap claim | Usage can exceed Forge allowances | Metered pilot indicates overage risk |
| D17 | Direct CLI argv commands, no unsafe deployment helper | Reviewed helper interpolates shell inputs | Upstream fix independently reviewed |
| D18 | MIT for original app code; preserve upstream notices | Simple portfolio reuse | Ownership/licensing evidence requires a different choice |
| D19 | Reject non-ASCII lot input before uppercase conversion | Prevent Unicode case folding from creating accidental lot aliases | A fully specified international identifier policy is designed |
| D20 | Narrow terminal exception for missing original source | Permit authorized stopping/closure with current parent authority and readable restoration evidence; return redacted UNKNOWN receipt | Security test reveals leakage or an unsupported permission path |
| D21 | Both record and first project-policy creation use registry CAS | Prevent concurrent creation from exceeding independent installation bounds | A proven alternative atomic capacity mechanism replaces it |

## How to amend a decision

### Phase 00 execution decisions — 3 December 2026

| ID | Decision and evidence | Impact / remaining gate |
|---|---|---|
| D22 | Use the sole matching connected owned repository, AaryaMody1301/LotLatch. Connector access and empty remote refs were verified; no existing checkout/history or work was replaced. Import research as the initial main baseline, then use phase/00-foundation and a draft PR. | Establishes source location, not an app deployment. No CI/paid service or merge is enabled. |
| D23 | Preserve official registration as a hard boundary. Since whoami and space discovery return Not logged in, prepare only an isolated proof package and manifest fragment; do not fabricate app.id or claim an unregistered scaffold is deployable. | Registered manifest, native bundle/lint and live proof stay BLOCKED. Use direct structured-argument official CLI creation after secure login and target verification. Do not silently accept new terms. |
| D24 | Match installed @forge/kvs 2.1.3 typings: transact().set with FilterConditions.equalTo(integer revision), notExists(revision) on initial creation, and one atomic summary write using a distinct key. Read with strict entity get, not eventually consistent query. | Type checking passes; conditional creation/update semantics still require a real deployed race. No invented conflict code: after an error, reauthorize and reread committed state, with at most two conflict retries. Unproven outcomes remain unavailable. |
| D25 | Keep the feasibility fixture small and guarded: DEVELOPMENT only, server-configured single operator and synthetic parent/source, current asUser reads plus Edit Issues, one fixed record, four events/4 KiB, no deletion, polling, public endpoint or Jira write scope. | No product evaluator, source-digest workflow, registry or restoration is implemented ahead of its phase. Phase 00 fixture is not production policy authority. |
| D26 | Pin a patched prosemirror-view 1.42.3 within the existing major rather than downgrade Forge React/Bridge as a major audit remedy. | Audit drops from 8 high/2 moderate to 0 high/2 moderate. Remaining glob/minimatch findings and upstream peer warnings are recorded; no claim of full security or live UI compatibility. Revisit with upstream fixes and registered-app validation. |
| D27 | Automatic approval review denied the developer-console browser origin. Preserve the denial; complete CLI/local/GitHub work and request explicit website authorization only for the blocked live step. | No alternative browser surface or indirect console request was attempted. Account/site/billing UI facts remain unknown. |
| D28 | After a paste problem, the user explicitly authorized one token submission through the official CLI's verified hidden prompt. The CLI rejected it and post-attempt whoami remains unauthenticated. | Record no token/email value or assumed root cause. Confirm the matching account and valid Forge-scoped token through the supported secure mechanism; do not use verbose auth logs or repeated guesses. Keep every live Phase 00 gate blocked. |
| D29 | Subsequent diagnosis corrected the initial login interpretation: CLI 16 collapses user-lookup transport errors into its generic credentials error. Default Node fetch failed ECONNREFUSED; opting into the host's configured proxy reached Atlassian. Preserve explicit NODE_USE_ENV_PROXY choices, existing proxy/CA bindings and TLS verification. | Launcher repair c6b8437 is verified with real CLI calls. A fixed-category diagnostic recorded HTTP 401 for the mismatched account; after the user's email correction, login/whoami pass. No raw auth headers, token values or verbose auth logs were recorded. |
| D30 | Authenticated Developer Space discovery returns []; installed CLI 16 exposes only list despite general docs describing CLI space creation. Keep official Developer Space onboarding as the next gate rather than select an undocumented/personal fallback. | Console access/consent and an owned Jira Free hostname are required. Do not add payment details, paid enrollment or a temporary demo site to make the gate pass. No Phase 01 work starts. |
| D31 | User explicitly authorized Atlassian browser setup, reported no existing Jira site and completed secure browser sign-in. Console identity matches CLI. Prepare LotLatch in the supported Space form, but stop at its actual applicable-usage-charge responsibility notice for specific consent. | Earlier browser-origin denial is resolved, not a current blocker. Existing authorization/sign-in persist; no new token or repeat login is needed. Space creation is still unsubmitted. |
| D32 | Use the official Jira pricing page's $0 Free flow, not Standard/Premium trials or a 90-day demo entitlement. Signed-in signup reached onboarding with a synthetic LotLatch Phase 0 name and no invitations. | The final identity redirect and generated site root return HTTP 503, also observed by terminal. Record the connection failure without claiming a bot block, completed usable site, verified plan or ownership. Preserve this attempt rather than create duplicate sites. |


Record date, evidence, impact on cost/permissions/scope, affected documents and tests. Do not silently alter a completed phase's contract. Routine corrections within authorized work do not need repeated permission; paid changes, new targets or final external submissions follow the user's authorization.

## Document authority

Official rules and platform evidence control factual requirements. PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md and DATA_MODEL.md define the selected design. Research appendices contain exploratory options. PHASE_STATUS.md records verified execution; a plan is not proof of completion.

