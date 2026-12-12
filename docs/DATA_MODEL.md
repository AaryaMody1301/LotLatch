# Data model and invariants

Proposed schema. Implementers must verify actual manifest entity syntax, SDK typings and live behavior before setting a gate to passed.

Execution note, 4 December: deployed `phase00-proof`/`phase00-summary` entities use typed integer revision/quantities, four events/4 KiB and one fixed authority/summary. Real creation, concurrent requests, current/stale/notExists controls, immutable replay and strict persisted reads passed; actual rejected predicates return CONDITIONAL_CHECK_FAILED/400. Stored total is 60, revision 1, one event with matching summary. The product registry/policy/deviation schema below remains unimplemented. See [evidence](evidence/PHASE_00.md).

## Store entities

| Entity | Key | Indexed/typed fields | Payload and bound |
|---|---|---|---|
| installation_registry | constant within Forge installation partition | revision: integer, deviationCount: integer, projectPolicyCount: integer | Up to ten deviation IDs and ten configured project IDs; no user-supplied tenant key |
| project_policy | actual Jira project ID | revision: integer, projectId: string | <=10 reviewer account IDs, demo flag, schemaVersion; at most ten project policies per installation |
| deviation | generated ID tied to parent issue ID | revision: integer, projectId: string, parentIssueId: string, lifecycle: string | Frozen envelope, allocation total, bounded journal, source observation; <=32 KiB |
| deviation_summary | same deviation ID | projectId: string, lifecycle: string, revision: integer | Minimal parent ID, dates, totals; <=1 KiB; no cached source title/body |

If schema limits make a proposed field unsuitable, update the design explicitly using current docs. Store time as canonical UTC strings rather than 32-bit epoch milliseconds. Quantity and revision are bounded integers. [Entity reference](https://developer.atlassian.com/platform/forge/storage-reference/entities-api/), [limits](https://developer.atlassian.com/platform/forge/limits-kvs-ce/).

## Authoritative deviation contract

- Identity: deviationId, parentIssueId, projectId, schemaVersion, revision.
- Lifecycle: DRAFT, ACTIVE, SUSPENDED or CLOSED. Expired/exhausted/source-changed are derived evaluation states.
- Envelope: partId, siteId, unit="UNIT", quantityLimit, startsAtUtc, expiresAtUtc.
- Evidence: sourceIssueId, descriptionDigest, optional human revisionLabel, observedAtUtc, canonicalizationVersion.
- Activation: actorAccountId, timestamp, policyRevision and explicit reviewed-envelope digest.
- Allocation balance: allocatedUnits (starts at zero).
- Journal: chronological accepted mutation records; maximum fifty, with space reserved for terminal actions.
- Closure: restorationIssueId, current-user observation digest/time, bounded human assertion and reviewer identity, when actually closed.
- Provenance: syntheticDemo boolean and seeding run ID for known fixtures.

Use IDs/short assertions and digests rather than copying full descriptions. Display current issue information only after an authorized current-user fetch.

## Journal record

Each accepted event records eventId, operationId, semanticRequestDigest, actor ID, timestamp, event type, prior/next revision and a compact result. ALLOCATED also records normalized lot, integer quantity, exact scope and observed source digest/time. ACTIVATED records the pinned envelope digest; SUSPENDED records reason; CLOSED records restoration reference. No secrets or arbitrary HTML.

Draft saves may be coalesced before activation if no accepted history is lost; the first activation fixes the approval snapshot. Every accepted state transition after activation is preserved. Avoid counting rejected attempts in the authoritative journal, which could fill it maliciously; use bounded sanitized operational logging.

Ordinary mutations stop at 48 accepted events and 30 KiB of serialized authoritative state. Reserve the final two event slots and 2 KiB within the overall 50-event/32-KiB limit for suspension and closure. Each terminal event, including its bounded assertion and receipt data, must fit in 1 KiB; verify UTF-8 byte size, not JavaScript character count. Reject overlong text before writing.

## Core algebra

For a record with cap C and accepted allocations q1..qn:

- C is an integer in [1, 1,000,000].
- Every qi is a positive integer.
- allocatedUnits = sum(qi).
- 0 <= allocatedUnits <= C.
- remaining = C - allocatedUnits.
- A proposal q fits quantity if q <= remaining.
- At exact exhaustion, the last fitting allocation may succeed; further positive allocations fail.
- Eligibility also requires active lifecycle, start <= now < expiry, matching part/site, current source digest and sufficient access.
- No amount of unused quantity extends the validity date.
- No elapsed date automatically proves restoration.

Test these as properties and named boundary examples, not only as duplicated implementation branches.

## Idempotency versus duplicate lots

A client UUID is created when the human confirms a particular semantic action; retain it across transport retries. Semantic digest excludes expectedRevision and client retry count. Same UUID + same semantic inputs returns the stored receipt; same UUID + different inputs is conflict.

Independently, trim the lot reference, reject every non-ASCII code point before case conversion, uppercase ASCII, then require an initial alphanumeric followed only by A–Z/0–9/period/underscore/hyphen, total length 1–40 characters. This prevents Unicode case conversion such as ß to SS from creating an unintended alias. A new UUID for an already allocated normalized lot returns ALREADY_ALLOCATED. The prototype allows one allocation per lot per deviation, with no splits/refunds.

Never evict operation IDs while the record is usable. Every retry checks the caller's current authorization before returning a stored receipt.

## Transaction patterns

**Configure first project policy:** verify current project/site administration; conditionally reserve a project ID in the installation registry while creating its policy. At most ten configured projects per installation. Existing-policy edits check the current policy revision and cannot silently reset its reviewer list. Deviation creation is a separate operation requiring an existing configured policy.

**Create deviation:** validate issue access and project policy; conditionally update registry deviationCount/revision below ten, create a new deviation and its summary, and check the policy revision. Exactly-once creation and collision behavior must be proven. A closed record does not free a slot.

**Activate:** reviewer/current policy check; fresh source read; atomically write frozen state, event and summary against previous revision and policy revision.

**Allocate:** fresh current-user checks; dedupe; duplicate-lot check; evaluate; atomically write increased total, journal and summary with revision condition. A concurrency conflict forces a reread, not reuse of a stale approved preview.

**Suspend/close:** current parent access, Edit Issues and current reviewer policy; preserve all allocation records, use reserved event/byte capacity and update state plus summary with policy revision checked. Close requires currently readable restoration evidence and a human assertion; it does not claim independent physical verification. If the original source is missing or inaccessible, these terminal actions may still stop further allocation. Their response is a redacted terminal receipt marked source UNKNOWN: no cached source title, body, digest or hidden history. Ordinary detail/history, activation and allocation still require readable applicable sources.

Use current [Custom Entity Store conditional transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/). No plain read-modify-write last-write-wins shortcut.

## State changes and corrections

MVP active envelopes cannot be edited or extended. There is no cancellation/refund operation. A mistaken allocation must be made visible, the record suspended, and a separately reviewed successor record created if appropriate. Any successor's allowance must be justified by a human with a predecessor link; the system never copies the original cap as unused authority.

Do not “fix” a demo by rewriting an accepted balance. Synthetic seeding uses real supported operations and records exactly which artifacts it created.

## Retention and migration

Closed history remains until an authorized deletion policy is implemented. Prototype cap is intentional, not a production retention solution. Demo reset affects only confirmed app-created synthetic IDs, with a preview and user authorization; it does not delete arbitrary source issues.

schemaVersion supports explicit additive migration. Test old record readability before a production deployment. Journals are application-preserved history, not cryptographically certified or administrator-proof immutable records.


## Phase 02 executable model — 9 December 2026

The pure TypeScript model is now implemented in `src/domain/`; product Custom Entity Store schemas/adapters remain Phase 03 work. No new entity, deployment or live data mutation occurred. The foundation manifest/lockfile are unchanged.

`types.ts` defines immutable deviation/envelope, evidence/permission observations, reviewer policy, journal/receipts, registry, summaries and INTERNAL commit plans. Runtime validation recomputes accepted totals, checks unique UUIDs/lots, event order/revisions/lifecycle and the frozen approval snapshot. `schemaVersion=1`; every accepted event increments revision once, including CREATE/APPROVE. There is no journal pruning, refund, extension, cancellation or automatic reapproval. Operation UUID also serves as event identity. Quantities stay within 1–1,000,000; revisions use the positive signed32-bit range, and actual deviation revisions are bounded by 50 events.

Part/site normalization uses the lot algorithm with a 64-character ceiling; lot ceiling remains40. UUIDs normalize to lowercase. Jira/project IDs are positive decimal strings of at most20 digits, actor IDs bounded to96 ASCII identifier characters, labels64 UTF8 bytes and terminal assertions/reasons/successor justification128 UTF8 bytes. Serialized size is checked independently, so escaping can still make a terminal event too large. These are prototype input bounds, not a permission mechanism.

All persisted times normalize to millisecond UTC ISO strings. Inputs accept explicit Z/offset instants (including IST); invalid calendar dates, unspecified zones, negative-zero unknown offsets and precision beyond milliseconds fail closed. Server time is an explicit Context input; adapters must capture decision time after evidence reads. Approval may precede start, but a new approval at/after expiry is rejected. Accepted historical replay does not reactivate an expired/suspended/closed record.

### Description canonicalization v1

Only the selected description is fingerprinted. Sorted object keys; unchanged array order, text, whitespace, marks and attributes; no semantic interpretation, Unicode normalization or metadata hashing. The namespace is `lotlatch.description.v1` plus newline and canonical JSON, hashed with SHA-256 using native WebCrypto. `lotlatch.operation.v1` and `lotlatch.approval.v1` separately identify requests and reviewed snapshots. No additional dependency or external hash service.

The conservative supported ADFv1 subset covers doc, paragraph, heading, text, lists/list items, blockquote, code block, hard break, rule and tables/rows/cells/headers. Text marks: strong, em, strike, code, underline, link, subsup, textColor and backgroundColor. Known attribute shapes follow the [official schema](https://go.atlassian.com/adf-json-schema), observed redirect to @atlaskit/adf-schema 57.7.83. Numeric list/table geometry is conservatively restricted to whole valid bounds. Unknown nodes/marks/attributes, malformed structures, empty/whitespace-only sources, non-JSON values, sparse/accessor arrays, cycles, depth>32, >20,000 visited JSON values or >64 KiB canonical data produce SOURCE_UNAVAILABLE. Valid ADF outside this subset remains unavailable; it is never silently stripped or approved.

An APPROVE event stores the exact reviewed envelope/source/parent/project/predecessor snapshot and its digest, actor, policy revision, canonicalization version and fresh observation time. Validation rejects an altered cap, dates, scope, source binding or label against this snapshot. Hashes/application history are not administrator-proof certification.

### Command and response boundaries

`review` is read-only. `createDeviation`/`apply` return a proposed immutable state/summary/registry and required record/policy/registry revision conditions; **no commit is performed**. `evaluate` returns safely observable reasons and limit/allocated/remaining/requested/shortfall arithmetic. Its candidate-allocation byte calculation uses the same receipt constructor as confirmation, so preview refuses a write that cannot fit. Missing parent/source visibility withholds arithmetic.

`Transition.commit` is INTERNAL adapter data. **Never serialize an entire Transition/CommitPlan to a browser.** Only `response` is a receipt transport value. Registry reservation/configuration outputs are also internal; a configuration API must return a separately authorized policy DTO, not the registry/conditions. A terminal action with original source unknown/denied returns only authorized parent/deviation ID, operation, actor/time and sourceStatus UNKNOWN. It omits source identity/digest, totals, history and restoration payload. New allocation/activation cannot use this exception. Closure and closure replay require readable restoration evidence; all retries recheck current parent/edit/reviewer or ordinary source authority.

Identical accepted UUID/semantics yields disposition REPLAY and `commit:null`, with the original receipt unchanged. For allocations, `currentEligibility` separately reports present reasons (including drift/expiry/duplicate). Changed semantic inputs conflict; expectedRevision/retryCount/actor/policy revision are not semantic request inputs. New stale commands conflict. Rejected proposals are not journal events.

Successors require an actually stopped predecessor, current ordinary visibility, an explicit new envelope and human justification bound into the reviewed snapshot. Version1 links only records under the same readable parent/project/source; no automatic old-limit or unused-balance carry. The new record is DRAFT with zero allocations and occupies a new lifetime slot.

### Capacity and future transaction mapping

Ordinary resulting state <=48 events/30 KiB. Each terminal change grows serialized state by <=1 KiB; absolute <=50 events/32 KiB. Both source observation and structural integrity are checked before planning. Actual UTF8 JSON byte counts, including escaping and duplicated approval snapshot, control admission. Summary <=1 KiB. A full record cannot be silently reset.

Policy configuration takes a trusted project-bound administrator observation, not a browser role flag. First policy creation reserves a project ID; deviation creation separately reserves a deviation ID in the same lifetime registry. Both caps are ten, closed records included. Two plans derived from one registry retain the same expected revision; only a real conditional store can choose the winner.

[Current transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/) require all-or-nothing operations, unique keys, <=25 operations and <=4 MB. Use distinct PHYSICAL keys such as `deviation:<id>` and `summary:<id>` although both share a logical deviation ID. Creation plans require record-notExists plus registry/policy conditions; mutations require record/policy conditions. The Phase 03 adapter must map nested payload/journal to declared `any` data and typed integer revision/header attributes. [Query/type restrictions](https://developer.atlassian.com/platform/forge/storage-reference/entities-api-query/) prohibit filtering `any`; do not use JSON payload/summary/query results as revision authority. These are supported platform rules and local command contracts, not a new live atomicity proof.

## Phase 03 physical schema and live mapping —10 December 2026

The selected model is implemented in the registered app. These physical names supersede the earlier proposed snake_case examples:

| Entity | Physical key / mapping |
|---|---|
| lotlatch-registry | registry:installation-v1; typed schemaVersion/revision/separate counts, any arrays of up to10 IDs each |
| lotlatch-policy | policy:<actual project ID>; typed revision/projectId/schemaVersion, bounded reviewer-ID array |
| lotlatch-deviation | deviation:<normalized UUID>; flat domain fields, typed integer revision/allocatedUnits and string headers; envelope, approval, predecessor and journal use any |
| lotlatch-summary | summary:<normalized UUID>; <=1KiB including internal source/restoration IDs for permission-filtered discovery, no cached source title/body |
| lotlatch-demo | demo:phase03-v1; typed revision/projectId and bounded body of assigned synthetic Jira IDs, operation UUIDs, window and progress |
| lotlatch-control | Fixed development-only synthetic registry/policy control keys, typed revision/kind plus body; never read as product policy/allowance authority |

All eight entities (including preserved phase00-proof/summary) have revision and default by-key indexes:16 ACTIVE. Strict direct gets, not eventually consistent queries, supply mutation authority. Physical record/summary/policy keys are distinct across each transaction. A record mutation sets record+summary conditionally at the old integer revision and check(key,{entityName,conditions}) verifies current policy revision. Creation also writes the new registry against its observed revision; initial policy configuration reserves its separate project slot with the new policy. The SDK's detailed check signature and actual live transactions resolve the inconsistent introductory docs example.

CES any does not accept top-level null; typed strings cannot be empty. Stored optional approval/predecessor/blank revisionLabel/restorationIssueId attributes are omitted when absent, then reconstructed as explicit null/blank domain values. Nested JSON body nulls remain valid. Domain byte measurement includes omitted fields, conservatively bounding physical bytes. Repository independently bounds the complete physical summary, including its authorization headers, at1KiB. Provider key ordering is not meaningful equality.

Ordinary<=48 events/30KiB, two reserved terminal events/2KiB, <=1KiB growth per terminal and <=50 events/32KiB total remain unchanged. Ten lifetime deviations include closed records; no TTL/deletion/refund frees a slot. Journals/UUID semantics are retained. Actual10 Dec proofs admitted one final record from two candidates at nine, kept the closed slot, replayed original CREATE, and denied the other. Seven unused500-unit DRAFTs remain; new creation needs a fresh authorized installation.

A separate finite CES control admitted one of two synthetic project policies at nine and persisted ten. Its project/admin observations are synthetic and clearly labelled; actual KAN policy used real asUser administration. No control record confers authority. Live captures pseudonymize actor IDs but preserve observed semantic hashes, original receipt timestamps, quantities and revisions. [Evidence](evidence/PHASE_03.md).

## Phase 05 evidence compatibility

The preview DTO adds the observed SHA-256, record revision and decision timestamp without persisting another copy of the description. A fresh CLOSE carries `reviewedRestorationDigest` in the semantic operation hash alongside the evidence issue and assertion. The domain compares it with the current authorized observation before creating the existing closure receipt. A missing field is tolerated only for an otherwise identical authorized legacy replay. Replay of an accepted UUID preserves original evidence even if a later readable description differs. Changed semantics with that UUID conflict. No schema migration, new entity, journal rewrite or cap change.
