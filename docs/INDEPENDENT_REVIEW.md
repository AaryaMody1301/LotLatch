# Independent review — LotLatch

**Review date: 2 December 2026, IST. Verdict: conditional proceed, 76/100 concept score.** This is a critical assessment of the proposed scope. No app has been implemented, installed or tested. The review does not establish customer demand or predict a prize.

## 1. Verdict and its limits

LotLatch retains a narrow conditional lead among the actual final shortlist of **LotLatch, Runback and JoinProof**. Its target decision is concrete, its domain fits the participant's experience, and its technical difficulty can be demonstrated visibly. A temporary allowance with 500 units, 420 allocated and a 120-unit request is immediately understandable. Correct concurrent writes and retries add technical substance beyond subtraction. JoinProof is only one internal point behind; that difference is not strong evidence of superiority.

The novelty is limited. Manufacturing deviation management already exists. A form, counter and expiry badge would be unlikely to distinguish the entry. The potentially strong contribution is the combination of a small native Jira workflow, demonstrable quota integrity, observed evidence drift, human reviewer authority and truthful limits. That is a claim to test, not an achievement already earned.

The proposed scope is intentionally bounded: UI Kit issue context/project page; deterministic Jira Free core; Custom Entity Store; optional read-only Rovo. The current contract has 10 total stored deviations including closed records, 10 configured project policies, 50 accepted events / 32 KiB per deviation, atomic summary ≤1 KiB, one part/site and one allocation per normalized lot. Accepted allocations are irreversible. These restrictions reduce implementation risk but also restrict practical usefulness.

## 2. Competitive evidence

Sources below were observed 2 December 2026. Vendor and participant descriptions establish public claims, not tested feature quality. Absence from a product page does not prove absence from the product.

| Existing product/project | Public overlap | Consequence |
|---|---|---|
| [Trackmedium Temporary Deviations](https://www.trackmedium.com/modules/deviation/) | Quantity/time scope, approvals, affected products and documents, closure | Direct category overlap; do not claim these ideas are new |
| [Trackmedium deviation article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) | 23 November discussion of scope/lot/quantity reconciliation and original specifications | Supports a real workflow, but does not prove Jira-specific demand |
| [RecallDrill](https://devpost.com/software/recalldrill) | Claimed Forge pharmaceutical lot genealogy, integer mass balance and idempotent movements | Manufacturing arithmetic alone is not distinctive; avoid recall/inventory scope |
| [Eight-D](https://devpost.com/software/eight-d) | Claimed structured Jira corrective-action workflow, review and Rovo support | Avoid expanding into general 8D/CAPA |
| [VeriGate Ledger](https://devpost.com/software/verigate-ledger) | Claimed release policies, override expiry, SOP drift and evidence history | Drift/governance history alone is crowded |
| [CloseProof for Jira](https://devpost.com/software/closeproof-for-jira) | Claimed deterministic finance controls, fingerprints and closure certificate | Weakens the finance alternative and evidence-receipt fallback originality |
| [Jira Service Management risk insights](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-risk-insights-in-change-management) | Native change conflicts, windows and incident context | Maintenance-window concept overlaps native paid-plan capabilities |
| [BlackLine transaction matching](https://www.blackline.com/products/financial-close/transaction-matching/) | Rules-based reconciliation and exception workflow | Finance checker needs more than another matching dashboard |

We have not established that Trackmedium lacks concurrency-safe quantity enforcement. LotLatch may claim it demonstrates its own property after testing, not that competitors cannot do it.

## 3. Conservative concept scoring

The organizer assigns equal weight to five criteria. Scores below are original comparative judgments, using 20 points per criterion. [Official judging criteria](https://codegeist2026.devpost.com/)

| Final shortlisted concept | Technology | Design | Impact | Innovation | Presentation | Total |
|---|---:|---:|---:|---:|---:|---:|
| **LotLatch: temporary-deviation allocation** |16|16|15|12|17|**76**|
| **JoinProof: analytical-join counterexample** |16|17|14|11|17|**75**|
| **Runback: incremental replay-window planner** |17|14|14|13|15|**73**|

These final comparisons independently reassess the actual top three from `IDEA_PORTFOLIO.md`; they do not mechanically reuse the earlier alternatives' scores. The preliminary maintenance-window and finance-reconciliation comparison scored 69 and 67 respectively. Those were different concepts and are **preliminary only**, not the final shortlisted runners-up.

LotLatch's largest deduction is innovation. Its design/presentation scores assume successful execution and may fall substantially if installation or source explanations are confusing. The score is neither an organizer assessment nor a probability. An additional integration does not automatically improve it. The one-point gap to JoinProof is within subjective scoring uncertainty; the final choice rests on the domain-specific decision and planned integrity proof, not numerical precision.

### Finalist red-team: Runback — 73/100

Runback takes bounded declared run metadata and proposes replay intervals after late-arriving facts or a changed watermark. Its technical reference is the portfolio's [official dbt incremental-model documentation](https://docs.getdbt.com/docs/build/incremental-models). That establishes relevant engineering mechanics, not demand for a Jira planner.

| Criterion | Score /20 | Independent rationale |
|---|---:|---|
| Technology |17| Interval coverage, ordering and a reproducible uncovered-window witness can be substantive. The score requires explicit, tested semantics for one supported pipeline model. |
| Design |14| Users must supply event/ingestion times, keys, run boundaries and transformation assumptions correctly. Metadata authoring and unsupported cases can dominate the interface. |
| Impact |14| Late-data recovery is consequential, but no warehouse integration means the product cannot establish repair completeness or validate the resulting data. Cross-owner Jira value is untested. |
| Innovation |13| A precise replay-planning witness is more distinctive than another incident summary, but existing backfill/runbook processes already address much of the underlying job. |
| Presentation |15| A convincing story is possible, but explaining event time versus ingestion time and why a window is sufficient is harder than the LotLatch or JoinProof numerical demo. |

**Judge's objection:** “Why is this not a diagram around a backfill command?” Show an exact uncovered interval and how a specified rule changes the plan. **Customer's objection:** “You do not know my pipeline's actual semantics.” Limit the model explicitly to the declared append/upsert behavior; refuse unsupported transformations and state that proposed replay is not verified repair. **Administrator's objection:** uploaded metadata and created recovery tasks introduce access/write scope without a live source of truth; keep imports bounded, synthetic and previewed. **Engineer's objection:** a mathematically minimal interval can still be insufficient for stateful transformations, deletes, timezone boundaries or downstream dependencies. Do not solve that by implying generality. **Solo feasibility:** the portfolio's 55–75-hour estimate is plausible only for one sharply restricted model; schema authoring, unknown states and explanations must be budgeted alongside the algorithm.

**Most likely loss:** excellent data-engineering exercise, weak reason to live in Jira. Mitigate with a real cross-owner review scenario and explicit assumptions. This remains a credible future project, but it is not a low-risk last-minute substitute for an already-started LotLatch build.

### Finalist red-team: JoinProof — 75/100

JoinProof shows a concrete witness of row-count or aggregate distortion from a declared join over two small supplied tables. The portfolio links [Microsoft's many-to-many relationship guidance](https://learn.microsoft.com/power-bi/guidance/relationships-many-to-many) as technical context. Its Jira review workflow remains a product hypothesis.

| Criterion | Score /20 | Independent rationale |
|---|---:|---|
| Technology |16| A bounded relational evaluator with row provenance and cardinality witnesses is meaningful; exact supported join/null/duplicate semantics are essential. It has less platform-concurrency complexity than LotLatch. |
| Design |17| Highlighting the exact duplicated or unmatched rows gives reviewers an understandable explanation and a strong before/after experience. Input contracts still need careful design. |
| Impact |14| A bad-join counterexample can expose a real analytical mistake. A clean sample cannot certify the unseen full dataset, and demand for Jira evidence retention is unproven. |
| Innovation |11| Mature SQL/dbt/BI workflows already test key uniqueness and relationships. The added value is a shareable witness and review context, a narrow and as-yet unvalidated distinction. |
| Presentation |17| A seemingly harmless join doubles a visible total; the faulty rows and corrected example are easy to demonstrate within four minutes. |

**Judge's objection:** “This is a SQL teaching aid.” Demonstrate the review decision, retained input contract and concrete counterexample rather than a generic join playground. **Customer's objection:** “My real data is elsewhere and too large to upload.” Be explicit that the MVP diagnoses supplied examples, not whole warehouses; do not make a no-counterexample result green certification. **Administrator's objection:** uploaded tables may contain sensitive information and unsafe spreadsheet values. Bound rows/bytes, use synthetic fixtures and safe render/export, with current issue permissions. **Engineer's objection:** null semantics, composite keys, decimal totals and join type can invalidate an intuitive witness. Support a documented subset, deterministic arithmetic and traceable source rows; no arbitrary SQL execution. **Solo feasibility:** the portfolio's 40–60-hour estimate offers a narrower implementation than LotLatch, but relational correctness and usable table rendering still need real tests.

**Most likely loss:** a polished familiar data-quality utility with limited Jira-native differentiation. **Strongest counterargument to selecting LotLatch:** JoinProof has a clearer mathematical witness and fewer state-transition risks. It could overtake LotLatch if the latter's CAS, permissions or setup proof fails, but the chosen in-scope fallback remains Restoration Receipt; a lateral switch would require a fresh product/schedule decision.

## 4. Judge objection

**Likely objection:** “This is a familiar QMS form and counter.”

The answer must be a real sequence: reject 120 when 80 remain; accept 60; replay its exact UUID without double allocation; refuse a new UUID for the same normalized lot; demonstrate two concurrent 60 requests against 100 with one accepted; detect a changed source on the next observation; close with human-provided restoration evidence. Show why ordinary fields alone do not enforce these invariants.

The main video has only 4:15. The script must give the user-facing story space and label the technical harness plainly. A synthetic race button returning canned responses would undermine the strongest argument for implementation depth. Evidence artifacts can carry detail beyond the video.

## 5. Customer objection

**Likely objection:** “We already have a QMS or MES. Why duplicate records in Jira?”

The target is a small engineering/quality team already coordinating proposed exceptions in Jira, not a factory replacing its system of record. LotLatch does not measure actual consumption, release stock or reconcile shop-floor events. Its ledger records prospective allocation commitments.

There are no interviews, pilot installs, willingness-to-pay results or customer ROI measurements yet. Vendor material supports the workflow's existence; it does not establish demand for this app. The ten-record cap and no-refund rule may be unacceptable to users who replan frequently. Validate that before treating the hackathon prototype as a business.

## 6. Administrator and security objection

**Likely objection:** “Can an editor approve themselves, or read evidence through a broader app identity?”

Current Jira access must be checked as the caller. EditIssues and app reviewer authority are separate. A real project/site administrator configures the reviewer allowlist; policy creation is bounded through registry CAS. The solo demo may assign author/reviewer to the same account, but cannot claim independent approval. Browser-supplied actor or administrator flags grant no authority.

Ordinary reads/history/export and activation/allocation require readable parent and source evidence. Do not expose cached source titles, hidden-record counts or quantities when sources are inaccessible. The protective terminal exception needs especially careful testing: current parent access, EditIssues and reviewer membership allow suspension despite missing source; closure additionally requires readable restoration evidence. Return only a redacted terminal receipt marked source UNKNOWN. Do not return cached source identity/title/body/digest, previous history or totals. This exception stops a missing source trapping an active record; it must not become an authorization bypass.

Native Rovo remains read-only. Issue descriptions may contain malicious instructions and are always treated as data. An agent cannot create authority, approve, allocate, suspend or close.

## 7. Engineer objection

**Likely objection:** “What is actually atomic?”

The answer is limited to correctly implemented Forge Custom Entity Store conditional transactions. They can keep the authoritative aggregate, accepted journal and ≤1 KiB summary consistent. They do not include a Jira issue read in the same transaction. [Official transaction documentation](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/)

A Jira source can change between the last read and commit. Store a canonical selected-description digest, human revision label and observation time, refuse known drift, and state the remaining race. Do not call the app a real-time interlock or authenticated engineering revision system.

Idempotency and business identity are distinct. Same UUID/same semantic request returns its original receipt; changed semantics conflict; expectedRevision/retry metadata are excluded from that semantic digest. A new UUID for the same normalized lot returns `ALREADY_ALLOCATED`. Normalize by trim, reject non-ASCII, uppercase ASCII, require first character alphanumeric, then only `A–Z0–9._-`, total 1–40. No Unicode transliteration.

Bounded history must leave both event slots and bytes for terminal actions. Denied attempts must not fill the accepted journal. Closing does not free one of the ten stored-deviation slots. Registry/policy races require their own tests, not just quantity tests.

## 8. Solo execution assessment

The scope is feasible only if the difficult proofs occur early: secure Forge authentication/deploy/install, real asUser behavior, supported conditional transactions, one live concurrent allocation test, one real retry and fresh independent installation. No amount of UI polish compensates for a failed platform gate.

Exclude ERP/IoT, multi-part/multi-site allowances, conversions, amendment/refund workflows, autonomous actions, external hosting/models, MCP, Graph and Marketplace. Native Rovo earns a place only after the core. The roadmap estimates **49–77 focused hours**, excluding waits for unavailable accounts/services. That is a substantial three-week prototype effort, not a production-QMS delivery estimate or productivity guarantee.

The critical product tradeoff is irreversible allocation. Corrections suspend the record and create a separately approved successor linked to it; a human reviews any remaining allowance. Never automatically clone the original cap as fresh authority. If this confuses a tester, fix the explanation before adding features.

## 9. Most likely loss, failure and mitigation

| Risk | Why it matters | Concrete mitigation |
|---|---|---|
| Familiar category with limited novelty | Strong rivals may offer more complete workflows | Narrow contribution, named competitors, actual integrity proof |
| Unproven customer need | Technical quality does not prove usefulness | Real feedback if feasible; label hypotheses and synthetic task metrics |
| Quota/replay flaw | Breaks central promise | Domain properties plus real deployed race/retry; block release on failure |
| Misleading source guarantee | Hashes do not solve cross-service races | Observed snapshots/time, known-drift refusal, explicit limitation |
| Terminal redaction bypass | Protective exception could leak inaccessible evidence | Negative tests for each authority bit and every returned field |
| Administrative setup friction | Judges may abandon before first useful result | Fresh-site rehearsal and accurate guide; minimal scope |
| Prototype limits hidden | Produces exaggerated impact claims | Show caps and no-refund behavior clearly |
| Resource overage | “Free” could become debt or unavailability | Include tests/retries/judges in measured budget; no paid inference |

## 10. Fallback decision

**Restoration Receipt** is the chosen fallback if deployed quantity concurrency cannot be proven. It remains in manufacturing but removes allocation accounting: record a human-reviewed return to normal process, the observed baseline/restoration evidence, reviewer and time; mark later observed drift appropriately.

This is a reliability fallback with weaker distinctness. CloseProof already uses evidence-bound closure, and VeriGate emphasizes governance drift. Manufacturing terminology alone does not erase that overlap. Re-score and rewrite the pitch/demo; do not market it as equal to the allocation concept. Keep privacy, reviewer authority, source UNKNOWN and honest physical-evidence limits.

If only Rovo is unavailable, do not pivot: ship the proven deterministic LotLatch core without the bonus. If no authenticated installable Forge route can be proven, stop claiming Codegeist readiness. A standalone mock is not a compliant substitute for the required working Forge app. [Official requirements](https://codegeist2026.devpost.com/)

## 11. Final disposition

Proceed to the early feasibility gates. Preserve the 76/100 score as a candid concept assessment, then replace assumptions with actual evidence. Keep the deployed entry and judging materials available through the expected 15 February 2027 announcement as an operating target, and recheck rules before submission. This review approves further bounded investigation and implementation planning; it does not certify the application or guarantee success.
