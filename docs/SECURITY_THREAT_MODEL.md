# LotLatch security and reliability threat model

**Execution note, 9 December 2026:** Phase 02 validates pure policy/receipt/capacity rules against controlled observations; see [evidence](evidence/PHASE_02.md). This does not verify real Jira authority, deployed product transactions or release controls. The following remains the design threat model. Prepared 2 December 2026. Read with `ARCHITECTURE.md`, `DATA_MODEL.md`, `API_INTEGRATIONS.md`, `COST_BUDGET.md` and `TEST_PLAN.md`. If an execution agent discovers a contradiction, resolve it in `DECISIONS.md` before changing the contract.

## 1. Product boundary

LotLatch records a declared, temporary manufacturing allowance and prospectively allocates whole units to proposed lots. It does not observe factory consumption, operate equipment, release stock, certify safety or establish regulatory compliance. Its refusal applies to **LotLatch allocations**, not Jira transitions or physical production. The MVP contains no cancellation, refund, amendment or extension. Correct an active record by suspending it and creating a separately approved record with a link to the old one; a human must review any carried remaining allowance. Never automatically reset an old limit.

The deterministic core runs on ordinary Jira Cloud without Rovo. Proposed stack: TypeScript, React UI Kit, Forge `nodejs24.x`, `jira:issueContext`, `jira:projectPage`, Forge functions and `@forge/kvs` Custom Entity Store. Optional `rovo:agent` exposes read-only explanations. There are no MCP, Teamwork Graph, Marketplace, external LLM, Container, remote-hosting or third-party data dependencies.

## 2. Assets, actors and trust boundaries

| Asset/boundary | Protected property | Principal threat |
|---|---|---|
| Allowance aggregate and accepted journal | Quota never oversubscribed; recorded decisions attributable | Race, replay, unauthorized mutation |
| Compact project summary | Agrees with authoritative state | Split writes or stale aggregate totals |
| Installation registry | At most 10 total stored deviations, including closed ones, and at most 10 configured project policies | Concurrent creation bypasses either limit |
| Jira parent and source evidence | Current actor may access all returned details | Cached or app-identity data leak |
| Reviewer allowlist | Only authorized admin changes approval authority | Browser-supplied actor or administrator claim |
| Specification observation | Exact selected content fingerprint and declared revision retained | Treating a stale observation as current truth |
| UI/Rovo input | Data remains data; no implicit authority | Prompt injection, malformed units, unsafe links |
| Development credentials | No disclosure in code, logs or recordings | Token exfiltration or accidental recording |

Trusted actor identity comes from the authenticated Forge invocation, not editable browser context. Atlassian documents which context fields are trustworthy; use the actual supported resolver context and verify it during implementation. Client-supplied identifiers remain routing inputs that must be resolved and checked. [S1]

Storage is installation-scoped, but tenant isolation does not imply project- or issue-level authorization. Jira calls use `api.asUser().requestJira` with the supported `route` helper. `asUser()` access failures must remain failures; do not fall back to `asApp()` merely to return data. The helper protects path construction, not application business authorization. [S2]

## 3. Action permission policy

| Action | Required checks before execution |
|---|---|
| Read detail/history/export | Authenticated actor; readable parent and every referenced source; actual parent project matches route |
| Create/edit draft; request allocation | Above checks plus current Jira Edit issue permission on the parent; all deterministic command preconditions |
| Approve/activate | All ordinary read/edit checks above plus membership in the current project reviewer allowlist; source must be readable |
| Suspend | Current readable parent, Edit issue permission and current reviewer membership; unavailable source may be recorded as UNKNOWN; return only a redacted terminal receipt |
| Close | Same terminal checks as suspension plus currently readable restoration evidence and human assertion; unavailable specification source remains UNKNOWN, never passed |
| Configure reviewers | Actual current project administrator or site administrator, verified server-side through supported Jira authorization APIs; conditional registry update enforces at most ten configured project policies |
| Explain through optional Rovo | Same read checks; no mutation endpoints or write action exposed |
| Load synthetic fixtures | Authorized execution-phase action; preview chosen test project and objects; required Jira creation permissions |

If a usable default reviewer is absent, display a configuration requirement. Do not silently treat every project editor as an approver. For a solo demonstration, the author may also be the designated reviewer; display that clearly and make **no segregation-of-duties claim**. A future two-person control is outside this MVP.

Every ordinary data return, including project summaries/history/export, must first fetch the parent and required sources as the caller. When any required object is inaccessible, withhold that record's payload. Do not reveal its source title, quantity or an “N hidden records” count. Page totals are totals of visible verified records only and must be labelled accordingly. Registry-cap failures must not disclose details of records the caller cannot access.

There is a narrow protective-action exception: missing specification-source access must not prevent an authorized reviewer with current parent access and Edit issue permission from suspending an allowance. Closure additionally requires currently readable restoration evidence. Attempt the source read, mark its status **UNKNOWN** on unavailability, and return only a minimal terminal receipt: the already-authorized parent/record reference, terminal result, actor/time and UNKNOWN status. Do not return cached source identity, title, description, fingerprint, earlier history or totals through that exception. A terminal retry applies the same current authorization and redaction. Ordinary activation/allocation/detail retrieval do not inherit this exception. Unknown is not a successful evidence check.

## 4. State integrity and concurrency

An authoritative Custom Entity Store record holds the allowance state, monotonic revision, bounded accepted journal and idempotency semantics. A light project summary is **at most 1 KiB**, updated in the same conditional transaction as the authoritative record. The registry enforces **10 stored deviations per installation**, counting all states, and a separate **10 configured project policies per installation** bound through revision-conditioned updates. Creating policies in parallel must not bypass that cap. Closing or suspending a deviation does not free its slot; the MVP has no automatic deletion or archival reset.

Forge documents conditional transactions that commit all operations or roll them back together. Implement revision checks against the authoritative entity, never a prior UI value or a cached summary. Observe current transaction limits and error contracts in the official SDK documentation. [S3]

Required invariants:

1. Every quantity is a positive whole safe integer; each cap and total is at most 1,000,000 units.
2. Accepted allocations do not exceed the recorded cap. No automatic refunds exist.
3. State, revision, summary and accepted command history change together or not at all.
4. A UUID plus canonical semantic digest identifies a command. Replaying that UUID with the same meaning returns its earlier receipt without consuming capacity; a changed meaning is rejected. The semantic digest excludes the transport `expectedRevision` and retry metadata so a legitimate conflict retry retains its identity.
5. Replays still require current authorization. A known request ID cannot retrieve data after permission is lost.
6. Each record has at most 50 accepted journal events and stays within the 32 KiB design bound. Ordinary accepted commands stop before consuming the final two event slots reserved for suspension and closure. Denied attempts are not appended indefinitely.
7. Compact suspension and closure events must fit the reserved byte budget, not merely the event count. Enforce conservative input lengths and reject a draft that cannot leave that headroom.
8. Conflict retries are bounded. Exhaustion returns a retryable failure, never an assumed success.
9. A deviation accepts at most one allocation per normalized lot reference. Trim, reject non-ASCII characters in the trimmed input, uppercase ASCII letters, then require an initial alphanumeric followed only by `A–Z`, `0–9`, `.`, `_`, `-`, with total length 1–40. Do not transliterate or allow Unicode case folding to turn `ß` into `SS`. A new UUID for an already allocated normalized lot returns `ALREADY_ALLOCATED`; no additional units are allocated. Splitting, reallocation and cancellation are outside the MVP.

Do not write a new audit event after the main transaction as an independent best-effort step. Do not replace a compare-and-set with read/add/write. Do not count client-side disabled buttons as concurrency protection.

## 5. Evidence, time and limits of observation

Pin the parent/source Jira issue identity, canonical digest of the selected **description** content, human-declared revision label and server observation timestamp. Do not parse an engineering document and infer authorization, numeric tolerance or safety. A revision label is a human declaration, not an authenticated engineering document-control system. Do not treat Jira `updated` alone as a semantic specification revision.

Before ordinary data returns and activation/allocation, obtain current access and readable source observations. Detect known digest drift and refuse a new allocation. State the exact snapshot and time used. Suspension/closure follow the narrow UNKNOWN/redacted terminal path above if the specification source is unavailable; readable restoration evidence remains mandatory for closure. A Jira issue edit can race a Forge storage commit: those are separate systems, so CES atomicity cannot prove that no edit occurred between the read and commit. This app is an observed-evidence workflow, **not a real-time interlock**.

Use server UTC for eligibility; define the active window as `start <= now < end`; show the display timezone. Expiry denies new allocation but does not certify closure. Closure requires a human-provided restoration-evidence issue, observed with the same access/fingerprint discipline. Its existence does not prove that physical restoration happened.

## 6. Threat controls and residual risk

| Threat | Required mitigation | Residual limit / verification |
|---|---|---|
| Cross-project or cross-installation request | Resolve identities from trusted context; verify Jira parent project and current access | Test swapped IDs and known storage keys; storage isolation is not enough |
| Unauthorized approval | Server-side allowlist and Jira permission check on every write | Demo self-review is allowed and must be disclosed |
| Concurrent over-allocation | Revision-conditioned atomic aggregate+summary transaction | Prove on deployed Forge with two different requests |
| Network replay or duplicate lot | UUID and semantic-digest receipt within authoritative accepted history; one allocation per normalized lot per deviation | A new UUID is not a network retry; the lot uniqueness rule independently refuses the duplicate |
| Spec change/permission revoke | Live `asUser()` reads and observed fingerprints; deny known drift/unavailable | Cross-service race remains; never claim a global lock |
| Journal/registry exhaustion | 10-deviation/10-project-policy/50-event/32-KiB limits; two final control slots and byte headroom | A full installation needs deliberate future lifecycle policy, not silent deletion |
| Prompt injection | Read-only Rovo; quoted issue text; no arbitrary execution; deterministic results | Text can be malicious even when saved by a legitimate Jira user |
| XSS or malicious links | Native UI components, safe text rendering, allowlisted Atlassian source navigation | No raw HTML, executable Markdown, remote-image fetch or arbitrary URL fetch |
| Unsafe input | Schema validation, integer bounds, normalized identifiers, strict timestamps, string/byte limits | Client validation supplements server checks |
| 401/403/404/429/5xx | Explicit unavailable/denied state; respect retry guidance; bounded retry and user retry | No green “pass” on error, no unbounded polling |
| Excess usage | Bounded registry/journal/input; no scheduler; compact logs and summaries | No verified platform-wide hard ₹0 cap; monitor actual usage |
| Credential leakage | Secure authorization flow, no token logging, secret scan, no secrets in screenshots | Browser session and CLI authentication remain user-controlled |
| Tampering by privileged developer | Traceable app history; tag submitted code; review changes | App-controlled history is not immutable against all privileged actors |
| Wrong declarations or duplicate approvals elsewhere | Explicit human review; links to prior records; disclose scope | No ERP integration or cross-system production accounting |

## 7. Logging, privacy and retention

Operational logs may contain correlation IDs, bounded event codes, duration and version. Do not log issue descriptions, private titles, tokens, raw payloads or full account profiles. Store only necessary account IDs for attribution; avoid email addresses. An exported receipt is a new copy of business data and must be generated only after current authorization checks.

Use synthetic fixtures only in research/demo. Do not import employer or real production data. Demo seeding must preview its chosen test project, created issues and local storage records. It must not claim “no notifications” if Jira's creation workflow might send its normal notifications; explain that the app has no separate email service. Never add recipients or notification workflows during this task.

Keep the competition release and judge materials available through at least 15 February 2027 as an operating target. Later disposal, uninstall or archival needs a deliberate decision that considers record retention; closed records continue occupying the registry until an authorized future retention policy is implemented.

## 8. Release blockers

Phase 06 checks cover the scenarios in the [evidence and residual risks](evidence/PHASE_06.md). The deployment race, recovery and budget observations are live. Permission revocation, rollback, size bounds and competing policy creation use controlled tests. Submission review remains open.

- [x] No unauthorized read, approval or record mutation in meaningful negative tests.
- [x] Deployed concurrent allocations and idempotent replay preserve all invariants.
- [x] Summary and authoritative record remain consistent in tested commits and rollbacks. Mixed-version reads fail closed.
- [x] Permission/source failures do not leak titles, hidden counts or cached content.
- [x] Missing specification source does not block authorized suspension or closure with readable restoration evidence; only UNKNOWN/redacted terminal receipts are returned.
- [x] Concurrent policy configuration cannot exceed ten configured projects.
- [x] All size/count bounds leave enough space for suspension and closure.
- [x] No cancellation, refund, extension, paid inference or remote dependency exists in the release.
- [x] Rovo is read-only or omitted; its failure does not break the core.
- [x] Real usage remains within the approved free budget; actual evidence recorded.
- [ ] No credentials, unsupported security guarantees or synthetic-as-real outcomes appear in submission materials.

## Sources

- S1: [Forge app context security](https://developer.atlassian.com/platform/forge/app-context-security/).
- S2: [Forge requestJira authentication and safe paths](https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/).
- S3: [Custom Entity Store conditional transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/).
- [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) and [billing enforcement](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/).
- [Issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/) and [project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/) module references.


## Phase 03 executed controls —10 December 2026

The current runtime 3.4.0 now enforces trusted principal/installation, direct parent/project/source asUser reads, Edit Issues, actual admin initialization and reviewer policy. The installed resolver SDK test rejects browser-forged identity. Controlled tests cover denied/unknown permissions, nonreviewer/nonadmin, source loss before receipt replay, policy changes during CAS, malformed/oversized Jira responses and bounded retry/rate limits. No UI visibility, app identity or cached source grants privilege.

Live proofs establish real positive KAN administration/Edit/reviewer actions, atomic state/summary, stale-policy/notExists rollback, one60 acceptance against100, immutable480 replay after a controlled post-commit acknowledgement drop, duplicate-lot/semantic refusal, source-change refusal, safe UNKNOWN terminal receipts and lifetime admission limits. A readable issue with unavailable description is not genuine issue-security revocation; known-missing404 is not a second-user403. One real account/Free-site limitations and synthetic-project observations in the isolated CES policy-cap control remain explicit. Local cases are not relabelled live. See [full evidence](evidence/PHASE_03.md).

Public captures replace actor IDs with operator-1 and contain synthetic IDs/hashes/observations, not email, source bodies or credentials. Provider diagnostics log bounded code/status only; Jira descriptions/raw payloads/provider bodies are not logged. A full-desktop capture was auto-rejected for unrelated-window privacy; browser-scoped rendered evidence completed verification. No protection was reduced and no screenshot is claimed. Protected credentials remained outside Git and were not inspected.

Flat CES optional-field mapping fixes the observed422 rejection without weakening domain validation, byte bounds or journal retention. Final direct project secret-pattern scan is recorded in the report; dated dependency findings and unrun scanners are still gaps. Full release review, second-site installation, production sharing and broader permission schemes remain future gates. The residual Jira-read/Forge-commit freshness boundary is unchanged; this is not a production interlock or certification.

## Phase 05 review boundary

A restoration reference can stay constant while its description changes between review and confirmation. A fresh closure checks the reviewed digest on a new authorized read and refuses mismatches. An exact replay first rechecks access. Opening history reauthorizes the detail, and a failed preview removes prior receipt and record data. There is no continuous revocation signal for an already open screen. Separate Jira reads and Forge commits leave a freshness interval.

Controlled tests cover denied source, parent and reviewer access, and instruction-like ADF asking for approval or extension. The text only affects the fingerprint. There is no agent or text-to-command path. The live UNKNOWN case used a missing synthetic description on a readable issue. A second identity with genuinely revoked access remains untested.

## Phase 06 review · 13 December 2026

A readable issue can move outside the selected project. Rebind direct evidence and restoration reads to the project, including list paths. Refuse mixed record/summary revisions and contradictory source, parent or restoration IDs. Clear stale selections, catalog and demo information on failed access or a protective downgrade. The server authorizes each action independently.

Reject late Jira responses and bodies. A readable observation must have age in [0, 12,000) ms at the decision. A definite 429 for a demo create records a retry time. Uncertain creation retains reconciliation intent. Source loss permits only the minimal protective path with parent read, reviewer and Edit Issues, plus readable restoration for closure. Approval and allocation still fail closed.

See [ranked risks](evidence/PHASE_06.md#ranked-residual-risks) for the Jira-to-Forge freshness boundary, single-user test gap, transitive advisories, incomplete FSRT coverage, cost and recovery limits.
