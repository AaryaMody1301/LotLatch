# Architecture — selected LotLatch design

This is a design specification, not a deployment record. Checked against official Forge documentation on 2 December 2026.

Execution note, 4 December: the registered root app is deployed/installed as development 2.1.0. Both native modules, real asUser reads, conditional CES writes and replay/recovery passed on Jira Free. The bounded Phase 00 fixture passed in the original flat layout; the product components below remain planned. See [live evidence](evidence/PHASE_00.md).

## Chosen components

| Layer | Decision | Reason |
|---|---|---|
| UI | React/TypeScript with Forge UI Kit | Native Jira surfaces and smaller solo-build burden |
| Entry points | jira:issueContext and jira:projectPage | Contextual summary plus full workbench, including a reader path |
| Runtime | Forge Node.js 24, exact supported runtime verified at scaffolding | Current documented runtime; no external host |
| Domain | Pure TypeScript evaluator and state transitions | Deterministic logic, testable without an AI API |
| API adapters | Forge asUser Jira REST calls | Current caller access enforced at each action |
| Persistence | @forge/kvs Custom Entity Store | Conditional revisions, bounded data and queryable summaries |
| Optional explanation | Native rovo:agent with read-only action | Reuses deterministic response and site's entitlement |
| Delivery | Unlicensed production Forge app with sharing link | Independent judge installation |

Official references: [issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/), [project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/), [runtime](https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/), [storage transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/).

No SQL, object storage, queues, cron, web trigger, external API, external database or external domain is selected. Confluence, JSM, Bitbucket, Teamwork Graph and MCP app exposure are researched alternatives, not selected dependencies.

## Component relationships

```mermaid
flowchart TD
    J["Jira issue context"] --> R["Permission-checked resolver"]
    P["Jira project page"] --> R
    A["Optional Rovo explanation"] --> R
    R --> S["Jira reads as current user"]
    R --> D["Deterministic evaluator"]
    S --> D
    D --> T["Conditional state update"]
    T --> C["Forge Custom Entity Store"]
    C --> R
```

Rovo calls only the read evaluator. A natural-language response never becomes an authorization decision.

## Phase 01 foundation mapping — 8 December 2026

Normal native modules retain their module keys and registered app ID, with resource `src/frontend/index.tsx` and function `backend/resolvers.handler`. Shared types live in `src/shared/contracts.ts`, pure Result/error types in `src/domain/`, and narrow clock/current-user Jira ports in `src/backend/ports.ts`. Only static foundation readiness is exposed. The tested SDK derives actor identity from backend principal; this grants no privilege to later data operations.

The Phase 00 implementation is isolated under `proof/phase00/src/`, its real bridge driver remains `tests/live/phase00-proof.ts`, and both deployed entity declarations are retained. Domain/unit/integration/live test directories are distinct. Local esbuild compilation/import checks supplement strict TS; Forge CLI still owns native UI deployment bundling. Product evaluator, lifecycle and persistence adapters below remain planned.

## Suggested product source layout

```text
src/
  domain/
    types.ts
    identifiers.ts
    canonicalize.ts
    evaluate.ts
    transitions.ts
    errors.ts
  backend/
    resolvers.ts
    authorization.ts
    jira.ts
    repository.ts
    clock.ts
    demo.ts
  frontend/
    index.tsx
    IssueContext.tsx
    ProjectWorkbench.tsx
    EnvelopeForm.tsx
    AllocationPreview.tsx
    ReceiptView.tsx
    HistoryView.tsx
    ClosureForm.tsx
  rovo/
    explain.ts
    instructions.md
tests/
  unit/
  contracts/
  integration/
  live/
manifest.yml
package.json
package-lock.json
tsconfig.json
```

The detailed feature paths above are proposed product targets; the smaller current foundation mapping is documented above. Preserve the real generated app ID `400d2e6b-d33d-46a2-8864-6c7850abfd2a`; do not register another app or manufacture an identity.

## Trust boundaries and request path

The browser supplies a request, never a trusted actor, tenant, permission, remaining balance or source digest. The backend derives identity and installation context from Forge, validates schema and identifiers, and independently resolves the parent issue and project.

1. Authenticate current caller and establish readable parent issue.
2. Verify applicable Jira privilege and app reviewer policy.
3. Fetch source description as the caller; validate response shape, size and availability. Ordinary reads/activation/allocation require it. A narrowly authorized terminal action may proceed with UNKNOWN original-source status, using the exception below.
4. Read current envelope, policy revision and existing operation history.
5. Evaluate source observation, time, lifecycle, scope and quantity.
6. For a requested mutation, construct a complete next state and lightweight summary.
7. Commit with typed revision conditions on state and policy. Creation also reserves a registry slot conditionally.
8. Return an authorized receipt; on a lost response, a retry discovers the committed operation.

Permission checks precede any response from stored data. Platform tenant isolation does not solve authorization between two users of the same site. [Forge shared responsibility](https://developer.atlassian.com/platform/forge/shared-responsibility-model/)

## Concurrency contract

The authoritative deviation contains its journal and operation IDs. Update its typed integer revision through a Custom Entity transaction condition. Update its summary in the same transaction. Check the project policy revision so a concurrently changed reviewer configuration cannot be silently ignored inside the store.

Deviation creation must atomically reserve an installation registry slot and create the deviation/summary, checking the existing project policy revision; a check-then-insert outside a transaction is insufficient. First-time project-policy creation separately reserves one of ten configured-project slots with registry CAS. Keep deviationCount and projectPolicyCount distinct. Validate SDK conditional-creation syntax in Phase 0, using installed typings and real concurrent requests. Never invent a compare-and-swap API.

Use at most two conflict retries. Reread and rerun all relevant checks. A stale revision is a normal conflict, not a justification for unconditional replacement. Duplicate semantic requests and duplicate normalized lot identifiers are different cases (DATA_MODEL.md).

The storage transaction covers app records only. Jira data and permissions can change after a read. The receipt records the source observation time/digest and the actual commit result; subsequent operations recheck. The application provides an as-observed coordination decision, not a globally locked source specification.

## Freshness and event design

Expiry is evaluated from the server clock on every preview and allocation. Do not use eventual storage TTL deletion as business authorization: [KVS TTL semantics](https://developer.atlassian.com/platform/forge/storage-reference/kvs-api/).

Source digest is calculated from canonical JSON of the selected description field, preserving array order and content. Sorting object keys is permitted; discarding text, marks or meaningful attributes is not. A comment/assignee/label change should not invalidate a pinned description. Any description change initially invalidates it; semantic equivalence analysis is out of scope.

Do not add event listeners or a periodic poll just to refresh a badge. The context shows its last observation; the user can explicitly recheck. If a future event feature is added, it requires a new usage budget and failure semantics.

## Data lifecycle and operational failure

Store one compact authoritative record (32 KiB cap), one <=1 KiB summary and bounded installation/project configuration. Maximum ten stored deviation records and ten configured project policies per installation; closed deviations retain their slots. No automatic deletion, journal truncation or deduplication eviction.

Ordinary mutations stop at 48 journal events and 30 KiB; reserve the final two slots and 2 KiB for suspension/closure, each terminal event bounded to 1 KiB. The absolute maximum remains 50 accepted events and 32 KiB. Validate UTF-8 serialized bytes before a commit, not just event count.

If the original source disappears, an authorized reviewer with current parent access and Edit Issues may still suspend the record, or close it with currently readable restoration evidence. Check the current policy revision in either transaction. Return only a redacted terminal receipt with source UNKNOWN; do not disclose cached source text, title, digest or inaccessible history. This permits safe stopping without making a favorable allocation decision on unavailable evidence.

A network/403/404/schema error returns unknown or unavailable, never a favorable decision. A timeout after commit returns an uncertain UI state with the same operation ID retained for retry. Rate-limit responses respect Retry-After within the work budget; otherwise return a user-visible retry time.

Do not implement an app-side counter and call it a platform billing cap. Use COST_BUDGET.md, actual console meters and small bounded data.

## Deployment and rollback

Development and production are distinct environments under one registered app. Keep the production manifest unlicensed and enable cross-organization Sharing for judges. Test the same exact release through an independent eligible site. [Distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/)

Record tested commit, manifest scopes, Forge version, deployment environment, app version and live smoke-test evidence. Rollback is an explicit redeploy of a reviewed prior commit after checking backward data compatibility; it is not deletion of records. Closed/accepted history stays readable.

## Design trade-offs

UI Kit constrains bespoke layout but reduces custom bundle and accessibility work. Bounded journals constrain scale but make atomic accounting understandable. Jira-only source evidence reduces integration scope at the cost of excluding external engineering drawings. Read-only Rovo adds convenience without letting a model grant authority. The main cost of these choices is a deliberately small coordination product rather than a comprehensive quality system.


## Phase 02 pure engine — 9 December 2026

The domain modules now implement typed observations, validation, canonicalization/SHA-256, one evaluator, immutable lifecycle/receipt plans and bounded registries. Normal runtime remains the foundation readiness-only wiring. Context is a trusted adapter input, not proof of Jira authority; only safe response DTOs may reach callers. Internal commit plans must be mapped to a real atomic record/summary/registry/policy transaction in Phase 03. [Contracts](DATA_MODEL.md), [local/CI evidence](evidence/PHASE_02.md). No deployment/integration occurred in this phase.

## Phase 03 implementation —10 December 2026

The actual backend now comprises Jira/asUser and permission adapters, trusted runtime authorization, strict CES repository, service orchestration and explicit typed resolvers. Native module keys/registered identity remain unchanged; both real surfaces rendered3.4.0 and the project page executed the live workflow. Full native UX is still Phase 04.

`observe` resolves parent/project, issue-level Edit permission and selected source (and restoration where needed), then captures server decision time. Policy/state are reread on each of at most two conditional-conflict retries. The pure engine alone constructs plans; repository commits record+summary with policy check and optional registry reservation. Unknown responses remain OUTCOME_UNKNOWN, retaining UUID. Queries, issue properties, TTL, UI visibility and cached source data never become authority.

A finite development-only operator harness invokes the same product resolvers. Four synthetic Jira Tasks and all operation IDs/progress are persisted; POST intent is saved before one creation attempt, then uncertain outcomes require bounded marker discovery/direct read. Real accepted420/60, race/replay/drift/closure/cap results are in [Phase 03 evidence](evidence/PHASE_03.md). Isolated CES policy-cap controls use synthetic project/admin observations, not product policy or extra Jira projects. No generic reset/deletion exists. The ten development slots remain full, including the closed fixture.

Flat physical CES attributes omit absent top-level null/blank optional values and reconstruct domain null/blank on strict reads; no accepted journal is rewritten or evicted. Actual source reads and Forge commits still have the documented freshness gap. No external service, SQL, production deployment or scheduler was added.

## Phase 05 observation and recovery flow

The native workbench reads through the existing asUser resolvers. A preview returns the domain evaluation plus record revision, current description digest and server evaluation time from the same authorized context. The UI compares this result to the last detail read, labels each observation and requires a refresh when they disagree. Only the server decides eligibility. Every mutation rechecks its own evidence before the existing revision-conditioned record and summary transaction. A Jira edit can still occur between observation and commit.

The browser freezes a command and UUID while its outcome is unknown. Retry reuses both. Opening a historical receipt requests authorized detail again. Source loss restricts return to the minimal protective view for eligible reviewers. A new closure binds the reviewed restoration description to the command. The stored assertion is a human declaration. Neither expiry nor a matching digest proves restoration.

The normal deadline is 25 seconds. The development deadline experiment ended with version 2.2.0. Version 2.3.0 has no scenario-specific behavior. The native modules, storage schema and Jira scopes are unchanged. No Rovo module, action, remote or model is present. [Live evidence](evidence/PHASE_05.md)
