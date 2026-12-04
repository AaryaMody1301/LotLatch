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

