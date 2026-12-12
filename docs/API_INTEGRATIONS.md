# API and resolver contracts

Research/design, 2 December 2026. Exact scopes and SDK signatures must be confirmed from current documentation and installed types before coding.

## Selected product APIs

| Purpose | Official reference and endpoint family | Auth/scopes plan | Failure behavior |
|---|---|---|---|
| Resolve parent/source/restoration issue | [Issues v3](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/) — GET /rest/api/3/issue/{issueIdOrKey} with selected fields | Forge asUser; read:jira-work | 403/404 -> inaccessible/unknown without revealing cached content |
| Check current permissions | [Permissions](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-permissions/) — current-user permission endpoint | asUser; validate exact chosen endpoint scopes | Missing admin/edit blocks relevant action |
| Select existing issue by bounded query | [Issue search](https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issue-search/) — enhanced search/jql | asUser; project-constrained, paginated, small result set | Rate-limit/backoff; no unbounded whole-site scan |
| Create synthetic demo issue | Same Issues reference — POST /rest/api/3/issue | asUser; write:jira-work and real Create Issues privilege | Explicit seed plan; remember created IDs; uncertain result not blindly retried |
| Persist state | [Custom entities](https://developer.atlassian.com/platform/forge/storage-reference/entities-api/) and [transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/) | storage:app; no browser storage access | Conditional failure -> refresh/retry; no partial receipt |
| Call backend from UI | [Forge bridge invoke](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/invoke/) | Forge resolver context | Reject user-supplied identity; validate payloads |
| Optional explanation | [Rovo agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) | Current user's access plus site's Rovo entitlement | UI path works without agent |

The exact Jira scopes may differ with granular versus classic scope selection. Start with documented classic read:jira-work and storage:app. Add write:jira-work only for the explicit demo issue creation path. Do not add read:jira-user, manage:jira-configuration, Confluence, offline impersonation or graph access merely to suppress a failure.

Issue properties may hold a harmless discovery pointer only if necessary; they are not the authoritative approval, quantity or permission store. No secret is stored in an issue property.

## Application resolver contract

These are design names, not existing callable tools.

| Resolver | Inputs | Successful output | Mutation/privilege |
|---|---|---|---|
| getContext | parentIssueId derived/verified | readable summary, observed time, capabilities | Read |
| listDeviations | verified project ID, bounded cursor | <=10 authorized summaries; no hidden-record counts | Read |
| saveDraft | parent ID, envelope draft, expected revision, UUID | draft revision | Edit parent |
| activateDeviation | deviation ID, expected revision, UUID, reviewed-envelope digest | activation receipt | Reviewer + Edit parent |
| previewAllocation | deviation ID, normalized lot, quantity, part/site | decision, reasons, balance, source observation, record revision | Read + accessible sources |
| allocateLot | same semantic inputs, expected revision, UUID | durable receipt / typed failure | Edit parent |
| suspendDeviation | deviation ID, bounded reason, expected revision, UUID | terminal receipt; redacted if original source unavailable | Reviewer + Edit parent; check policy revision |
| closeDeviation | deviation ID, restoration issue ID, assertion, expected revision, UUID | terminal receipt; redacted if original source unavailable | Reviewer + Edit parent; live restoration read; check policy revision |
| configureProject | project ID, reviewer IDs, expected revision | new policy revision | Verified project/site admin; first policy reserves registry slot, maximum ten projects |
| previewDemo / seedDemo | chosen project and seed run ID | exact issue/state plan or created-ID map | Admin/operator with actual creation rights |
| explainDeviation | deviation ID, optional proposal | authorized read-only deterministic explanation data | Optional Rovo; no mutation |

Opaque cursors, UUIDs, IDs, lengths and integers are validated. Include a version on response schemas. Do not expose any resolver as an anonymous web trigger.

## Evaluation response

Return decision=ELIGIBLE, INELIGIBLE or UNKNOWN; reasonCodes with human text; requestedUnits; remainingUnits when authorized; revision; observedAtUtc; sourceStatus; and allowedActions. ELIGIBLE means a proposed operation fits the recorded constraints at observation time; it is not a durable reservation. A successful allocation requires its own server re-evaluation.

Suggested codes: NOT_ACTIVE, NOT_STARTED, EXPIRED, SUSPENDED, CLOSED, WRONG_PART, WRONG_SITE, QUANTITY_EXCEEDED, SOURCE_CHANGED, SOURCE_UNAVAILABLE, INSUFFICIENT_PERMISSION, ALREADY_ALLOCATED, OPERATION_CONFLICT, REVISION_CONFLICT, RECORD_CAPACITY, INSTALLATION_CAPACITY and PLATFORM_UNAVAILABLE.

For inaccessible evidence, do not return source title/digest, detailed prior contents or a hidden-record count. UNKNOWN takes precedence over any claim of full eligibility. It is acceptable to show a general access-required explanation and non-sensitive checks the caller can legitimately see. The only mutation exception is suspension/closure with current parent access, Edit Issues and reviewer authority; closure also needs readable restoration evidence. Return a redacted terminal receipt marked source UNKNOWN; this does not grant detail/history access or an allocation override.

## Error and retry rules

- Invalid input: reject before platform writes.
- 401/auth setup: explain the exact required account step; do not request a chat token.
- 403/404: do not bypass with asApp.
- 429: respect Retry-After if within the request budget; otherwise return a retry time.
- Timeout on read: unknown; no guessed cached “pass.”
- Conflict: at most two rereads/re-evaluations; then show refresh.
- Timeout after commit: retain the UUID; retry retrieves the original receipt.
- Uncertain demo issue creation: inspect known run markers/created IDs before any retry; no duplicate bulk seeding.
- Unexpected schema/API result: fail closed with sanitized diagnostic ID.

No recurring notification, email, Slack post, website publication or real Jira transition is part of the selected API contract.


## Implemented Phase 03 API —10 December 2026

The executable contract is src/shared/contracts.ts and explicit resolver wiring, not the earlier design names. Implemented: deviation.view, deviation.list, project.configure, deviation.create, deviation.review, deviation.preview, deviation.approve, deviation.allocate, deviation.suspend and deviation.close. No arbitrary command dispatcher, save/amend/refund/extend/delete endpoint, external fetch target or asApp escalation.

Actor comes from the resolver SDK's overwritten backend principal and trusted Forge app/installation. All identifiers are server validated; parent/project/source/restoration are direct asUser reads. Configuration verifies actual project identity and current project/site administration before policy/registry reads are returned. Reviewer membership is server policy, not browser input. Ordinary closed-history/detail requires restoration visibility too. Lists return only currently verified visible summaries, with no hidden-record counts. Capacity failures disclose no private registry contents.

Issue GET selects only project,description; canonicalization bounds and fingerprints that selected ADF. Permission GET /mypermissions is issue-bound for Edit and project-bound for administration/Create Issues. Project GET verifies target identity; current create-metadata endpoints select the supported Task and required fields. Enhanced /search/jql is bounded marker discovery only; direct GET remains evidence. read:jira-work covers these reads; write:jira-work covers explicit synthetic POST issue and PUT description only. No read:jira-user/manage scope/egress was added.

GET has at most two retries,12-second work deadline, bounded per-call timeout, numeric/HTTP-date Retry-After minimum and explicit RATE_LIMITED when waiting would exceed budget. Synthetic POST has one attempt and durable pending intent; uncertain outcomes are never blindly repeated. Forge conflict permits up to two fresh state/policy/Jira/time evaluations. Other uncertain commit outcomes return OUTCOME_UNKNOWN and require the original UUID. Historical receipt success and current eligibility are separate response fields; internal commit plans/registries never go to normal callers.

phase03.* helper names are finite DEVELOPMENT/operator/project/admin verification controls. They create/resume only recorded synthetic IDs, modify only recorded source descriptions, inspect authorized consistency, or exercise isolated synthetic-policy storage. The acknowledgement-drop helper injects a controlled adapter fault after real CES commit, not fake network success/failure. Production/other actors fail closed. [Runbook](../tests/live/PHASE_03.md) and [actual limits/results](evidence/PHASE_03.md).

## Phase04 native product discovery —11 December 2026

Added workspace.projects/open/catalog/parent/source/detail and explicit demo.preview/step. A bounded first-ten GET /project/search and strict project/key resolution use existing read:jira-work. Issue-key discovery is followed by a final numeric-ID direct asUser read. URLs/arbitrary fetch targets and client identity/privilege fields are rejected. Source and restoration selections are limited to the selected readable project in this UI. No scope or entity schema changed.

Workspace settings/reviewer-ID list and installation-full flags are returned only after current selected-project/site administration. Ordinary detail requires current parent/source (and closed restoration) access. DRAFT review token and displayed description share one Context; approval still rechecks on mutation. Protective discovery independently checks current parent/Edit/reviewer and returns only parent/deviation reference, UNKNOWN and observation time, never cached scope, source ID, revision, history or quantities. Catalog memoization lasts one invocation only; no cross-user or cross-request favorable cache.

Product demo setup needs current selected-project admin/Create Issues and an existing configured reviewer; it does not silently initialize policy. Separate demo:product-v1:<projectId> progress creates four labeled Tasks and one500/420 ledger fixture through the ordinary engine, preserving durable one-attempt POST reconciliation. Legacy phase03 controls retain their development/operator guard. No deletion/reset/public anonymous endpoint or new integration.

## Phase 05 contract changes

- `deviation.preview` returns `AllocationPreview` with `revision`, `descriptionDigest`, `observedAtUtc` and `evaluatedAtUtc` alongside deterministic arithmetic and reasons. A denied or unavailable read returns a failure without that payload. A stale allocation confirmation for a lot already accepted can report both `ALREADY_ALLOCATED` and `VERSION_CONFLICT`.
- Receipt selection refetches `workspace.detail` and matches the accepted UUID only on a currently authorized record. A protective response omits the original source and journal.
- Observe the selected restoration description with `workspace.source`. Submit its SHA-256 as `reviewedRestorationDigest` in `deviation.close`. An unreadable restoration fails with `RESTORATION_UNAVAILABLE`. A changed description or absent review digest on a fresh close fails with `RESTORATION_CHANGED`. Reobserve and deliberately confirm again. An exact historical retry retains its accepted semantics after current access checks.
- Existing Jira issue GET and permission calls and Forge transactions suffice. No added scope, REST endpoint, background scan, model or agent call. [Official bridge invoke](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/invoke/)
