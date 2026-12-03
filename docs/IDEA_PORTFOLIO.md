# Idea portfolio and selection

**Prepared 2 December 2026, Asia/Kolkata.** This portfolio contains **21 meaningfully different concepts: LotLatch plus 20 alternatives**. Restoration Receipt is a reduced-scope fallback and is not counted as another distinct concept. Unselected names are working labels, not cleared brands. None of these products has been built or live-tested in this research stage.

## Method and evidence limits

The five scores below are our design-stage estimates against the competition's five equally weighted criteria. They are neither actual judge scores nor winning probabilities. Differences of one or two points are weak signals, not measured precision. A high score cannot override an unresolved cost, access, correctness or installation gate.

“Problem evidence” distinguishes an original user report, an official technical constraint and a vendor's commercial description. A real technical problem does not prove demand for a Jira app. Where demand is only a hypothesis, the concept says so. No interviews, customer benchmarks or market-size measurements were performed.

Effort means estimated focused AI-assisted participant/review time for a constrained prototype, including integration and testing. It is not a promise about AI execution time. Estimates assume access is working. All concepts use synthetic examples and bounded workloads; they exclude paid hosted AI and external paid infrastructure.

### Reusable technical notation

- **P:** `jira:projectPage`; **I:** `jira:issueContext`; **F:** Forge function/resolver with user-scoped Jira access; **K:** Forge-native storage selected after an atomicity/usage review. These are proposed surfaces, not manifest snippets ready to deploy.
- **J:** Jira; **C:** Confluence as an optional versioned evidence source, subject to installation/API feasibility.
- **R:** optional read-only native Rovo explanation using the same deterministic engine. Rovo is never required for the core result; actual entitlement and module eligibility must be proven.
- **B:** bounded, on-demand prototype with no continuous polling or arbitrary code execution. The selected LotLatch design caps the initial deployment at **10 total retained deviation records per installation, 50 accepted events per record and a 32 KiB encoded authoritative aggregate**; closed and suspended records count toward ten, and ordinary writes stop at 48 events/30 KiB to reserve terminal headroom. The authoritative cost/data-model documents define enforcement. Alternative import concepts assume at most 200 synthetic source rows and would need their own byte budget. These are design limits, not platform allowance claims.

Every concept below explicitly covers all **18 requested attributes**, grouped for readability.

## 01. LotLatch — primary

- **1 Name / 2 pitch:** LotLatch evaluates whether a proposed lot allocation remains inside a temporary manufacturing deviation's approved scope.
- **3 Persona / 4 problem evidence:** Supplier-quality coordinator; [S1–S3] document quantity/time limits and spreadsheet approvals.
- **5 Solution / 6 workflow / 7 difference:** Frozen envelope → preview allocation → accept once → record human restoration evidence. Tests part/site, lot uniqueness, source description, time and remaining allocated allowance together.
- **8 Integration / 9 modules / 10 category / 11 bonus:** Jira-only core; P/I/F/K; Specialized Industries; R only if verified.
- **12 Alternatives / 13 preference hypothesis:** eQMS, Jira workflow plus spreadsheet; fewer handoffs inside existing Jira is plausible, unmeasured.
- **14 Effort / 15 risks / 16 cost:** 49–77 hours for the selected scope; atomic updates, authorization and unreliable declared inputs; B with strict storage caps.
- **17 Demo / 18 portfolio:** At cap 500 and 420 allocated, a 120-unit lot fails by 40; a different 60-unit lot reaches 480; same-UUID retry stays 480. Separately test two concurrent 60-unit allocations against 100 remaining. These are planned results, not measured consumption or physical production enforcement.

## 02. Runback

- **1 Name / 2 pitch:** Runback explains which incremental data windows need replay after a late-arriving record or changed watermark.
- **3 Persona / 4 evidence:** Data engineer; [S4] describes incremental drift and late facts. Demand for a Jira recovery planner is a hypothesis.
- **5 Solution / 6 workflow / 7 difference:** Upload bounded run metadata → compare event/ingestion windows → generate ordered replay tasks with uncovered intervals. A minimal interval plan, not an incident summary.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J recovery issues, optional C runbook; P/I/F/K; Software Teams; R.
- **12 Alternatives / 13 preference hypothesis:** dbt backfills and manual runbooks; cross-owner planning could complement execution tools.
- **14 Effort / 15 risks / 16 cost:** 55–75 hours; correctness depends on modeled pipeline semantics; B, no warehouse connection.
- **17 Demo / 18 portfolio:** A late record reveals one uncovered interval; replay plan changes reproducibly. Excellent incremental-data reasoning; never claims to execute or validate a warehouse replay.

## 03. SchemaRoute

- **1 Name / 2 pitch:** SchemaRoute orders producer/consumer changes so a declared schema migration remains compatible.
- **3 Persona / 4 evidence:** Event-platform engineer; [S5] documents directional/transitive schema compatibility. Jira demand remains untested.
- **5 Solution / 6 workflow / 7 difference:** Compare two supported schema versions → check registered consumers → produce migration dependencies and counterexamples. Restrict the first implementation to one schema dialect.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J migration work, optional C contract; P/I/F/K; Software Teams; R or MCP only after access proof.
- **12 Alternatives / 13 preference hypothesis:** Schema Registry and API-diff tools; coordinating owner-specific changes in Jira might help.
- **14 Effort / 15 risks / 16 cost:** 65–95 hours; incomplete compatibility semantics and stale consumer declarations; B, no broker needed.
- **17 Demo / 18 portfolio:** A removed field breaks an older consumer and changes task order. Strong schema/graph portfolio; substantial existing competition and solo-scope risk.

## 04. JoinProof

- **1 Name / 2 pitch:** JoinProof produces a small counterexample showing how a proposed analytical join changes row counts or totals.
- **3 Persona / 4 evidence:** BI/data model reviewer; [S6] documents many-to-many relationship pitfalls. Jira-specific buyer demand is hypothetical.
- **5 Solution / 6 workflow / 7 difference:** Attach two tiny synthetic tables and key contract → compare declared cardinality with data → show duplicate/unmatched rows → record review decision.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J data-change issue, optional C model spec; P/I/F/K; Software Teams; R.
- **12 Alternatives / 13 preference hypothesis:** SQL tests, Power BI diagnostics and dbt tests; a shareable before/after witness could improve nonexpert review.
- **14 Effort / 15 risks / 16 cost:** 40–60 hours; samples cannot prove full-data correctness; B, no arbitrary SQL execution.
- **17 Demo / 18 portfolio:** A valid-looking join doubles a total; a declared bridge fixes the example. Strong relational algebra, provenance and explainable UX.

## 05. LocaleLens

- **1 Name / 2 pitch:** LocaleLens quarantines ambiguous CSV date/number interpretations before imported evidence influences a Jira decision.
- **3 Persona / 4 evidence:** Operations analyst exchanging international files; [S7] explains locale-dependent conversion failures.
- **5 Solution / 6 workflow / 7 difference:** Preview file → enumerate permitted interpretations → require explicit locale/schema → preserve original and normalized values. Ambiguity is visible rather than silently guessed.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J import-review record; P/I/F/K; Business Teams; R optional.
- **12 Alternatives / 13 preference hypothesis:** Power Query's locale conversion and CSV tools; approval evidence and reproducible parsing in Jira are the proposed addition.
- **14 Effort / 15 risks / 16 cost:** 35–50 hours; file handling, spreadsheet-formula injection, modest novelty; B, no OCR.
- **17 Demo / 18 portfolio:** “03/04” maps differently under two locales, changing a deadline; resolution leaves a receipt. Useful parsing/data-quality portfolio, smaller impact than LotLatch.

## 06. MetricSplit

- **1 Name / 2 pitch:** MetricSplit shows why two teams' identically named KPIs are not comparable.
- **3 Persona / 4 evidence:** Analytics lead; [S8] establishes dimensions, grain and metric definitions. Actual organization conflict frequency is unknown.
- **5 Solution / 6 workflow / 7 difference:** Enter structured metric contracts → compare denominator, exclusions, time grain and currency → create owner reconciliation tasks with minimal differing fields.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J decisions and optional C metric dictionary; P/I/F/K; Business Teams; R.
- **12 Alternatives / 13 preference hypothesis:** dbt Semantic Layer and data catalogs; a decision-oriented comparison could help teams without shared infrastructure.
- **14 Effort / 15 risks / 16 cost:** 45–65 hours; arbitrary SQL equivalence is out of scope, definitions may be wrong; B.
- **17 Demo / 18 portfolio:** Two “conversion rates” differ by cohort and timezone; app shows exact incompatibility. Strong semantic modeling; less visually striking and weak demand validation.

## 07. CalendarProof

- **1 Name / 2 pitch:** CalendarProof rehearses a proposed schedule across daylight-saving transitions and identifies skipped or duplicated local times.
- **3 Persona / 4 evidence:** Jira automation administrator; [S9] is an original report of a schedule shifting after daylight saving.
- **5 Solution / 6 workflow / 7 difference:** Describe schedule and IANA zone → enumerate next 90 days → compare expected local-time policy → attach review evidence. Explicit ambiguity policies distinguish it from a calendar.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J automation-change issue, optional C policy; P/I/F; Software Teams; R.
- **12 Alternatives / 13 preference hypothesis:** Cron validators and native scheduling; a reproducible review attached to change work could help.
- **14 Effort / 15 risks / 16 cost:** 40–60 hours; scheduler dialect and timezone database assumptions; B, calculations bounded.
- **17 Demo / 18 portfolio:** A 02:30 task vanishes or repeats on transition day. Strong temporal testing; cannot certify uninspected automation configuration.

## 08. GaugeWindow

- **1 Name / 2 pitch:** GaugeWindow identifies declared production records falling inside an instrument's uncertain calibration interval.
- **3 Persona / 4 evidence:** Quality engineer; calibration/traceability appear in [S2], with scope-tracking context in [S10]. Jira-specific demand is a hypothesis.
- **5 Solution / 6 workflow / 7 difference:** Record last-known-good/failed checks → interval-join tool-use records → prepare bounded investigation tasks. Unknown timestamps stay unresolved.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J investigation plus C calibration evidence; P/I/F/K; Specialized Industries; R.
- **12 Alternatives / 13 preference hypothesis:** eQMS, calibration systems and recall tools; simpler declared-data investigation inside Jira may help.
- **14 Effort / 15 risks / 16 cost:** 55–80 hours; missing real production data, serious interpretation risks; B, no instrument control.
- **17 Demo / 18 portfolio:** Only three of ten synthetic lots intersect uncertainty. Excellent interval lineage; do not claim quality disposition, safe release or complete affected-product detection.

## 09. TwinSlot

- **1 Name / 2 pitch:** TwinSlot finds a feasible shared window for a machine and qualified technician.
- **3 Persona / 4 evidence:** Machine-shop coordinator; [S11] explicitly asks for machine and technician calendars without double booking.
- **5 Solution / 6 workflow / 7 difference:** Read bounded reservations → intersect availability and declared skill requirements → offer explainable alternatives → confirm one booking.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J work requests; P/I/F/K; Specialized Industries; R.
- **12 Alternatives / 13 preference hypothesis:** ActivityTimeline, Apwide and booking tools; coupled resource explanations could help, but competitors already address this market.
- **14 Effort / 15 risks / 16 cost:** 55–80 hours; atomic reservations and stale calendars; B, no external calendar dependency.
- **17 Demo / 18 portfolio:** A free machine is unusable because its qualified operator is busy; propose the next joint slot. Good constraint scheduling; insufficient competitive differentiation for this entry.

## 10. ReturnMatch

- **1 Name / 2 pitch:** ReturnMatch detects repeated serial-number return cases and separates duplicate claims from legitimate repeat failures.
- **3 Persona / 4 evidence:** Product-support coordinator; [S12] asks for previous Jira tickets sharing a serial number.
- **5 Solution / 6 workflow / 7 difference:** Normalize a declared serial → retrieve authorized history → compare product/reason/time → suggest link, new incident or ambiguous match. No automatic claim denial.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J support cases; P/I/F/K; Specialized Industries; R.
- **12 Alternatives / 13 preference hypothesis:** Jira search, Assets and RMA systems; explicit match evidence could reduce lookup steps.
- **14 Effort / 15 risks / 16 cost:** 35–55 hours; serial collisions, privacy, sparse history; B, no warranty adjudication.
- **17 Demo / 18 portfolio:** A typo is separated from an exact repeated failure. Useful entity-resolution portfolio, but existing search may solve most customer needs.

## 11. TrainingDelta

- **1 Name / 2 pitch:** TrainingDelta maps a changed work-instruction revision to the roles whose acknowledgements must be refreshed.
- **3 Persona / 4 evidence:** Manufacturing training coordinator; [S2] links readiness to updated work instructions; [S13] describes training tracking in Jira.
- **5 Solution / 6 workflow / 7 difference:** Maintain declared role-to-section mappings → compare revisions → select affected acknowledgements → issue review tasks. Unmapped changes require review.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J tasks and C procedures; P/I/F/K; Specialized Industries; R.
- **12 Alternatives / 13 preference hypothesis:** LMS/eQMS training modules; narrower refresh requests may reduce unnecessary retraining.
- **14 Effort / 15 risks / 16 cost:** 55–80 hours; mappings can omit affected staff; semantic safety judgments excluded; B.
- **17 Demo / 18 portfolio:** A packaging instruction change targets packaging roles, not every employee. Good data lineage; acknowledgement is not proof of competence or training effectiveness.

## 12. ApproverPath

- **1 Name / 2 pitch:** ApproverPath explains why a proposed approval quorum cannot currently be satisfied.
- **3 Persona / 4 evidence:** JSM administrator; [S14] describes unavailable approvers and unresolved requests.
- **5 Solution / 6 workflow / 7 difference:** Read a declared quorum and eligibility matrix → detect unavailable members, self-approval conflicts and impossible role combinations → propose administrator-reviewed repair.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J/JSM case context; P/I/F; Business Teams; R.
- **12 Alternatives / 13 preference hypothesis:** Approval Nudge, native groups and automation; small unsatisfiable-rule explanations might improve setup.
- **14 Effort / 15 risks / 16 cost:** 50–75 hours; reliable identity availability and plan-specific APIs; B, no permission changes.
- **17 Demo / 18 portfolio:** “Two independent roles” has only one eligible person; explain the contradiction. Good constraint logic, but access assumptions and established competitors weaken selection.

## 13. ReceiptMatch

- **1 Name / 2 pitch:** ReceiptMatch reconciles declared order, delivery and invoice lines inside procurement work.
- **3 Persona / 4 evidence:** Procurement analyst; [S15] describes Jira procurement controls and auditable order amendments. Three-way matching demand here is inferred.
- **5 Solution / 6 workflow / 7 difference:** Import bounded structured records → exact-decimal comparison → flag missing receipt, duplicate invoice or quantity mismatch → assign resolution.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J procurement issue, optional C policy; P/I/F/K; Business Teams; R.
- **12 Alternatives / 13 preference hypothesis:** ERP and Raley Procurement; source-linked discrepancy review within Jira could be convenient.
- **14 Effort / 15 risks / 16 cost:** 55–80 hours; taxes, partial deliveries and currencies expand scope; B, one currency, no payment execution.
- **17 Demo / 18 portfolio:** A duplicate invoice and partial delivery yield distinct findings. Strong reconciliation portfolio; cannot establish accounting correctness or replace payable controls.

## 14. ExitReceipt

- **1 Name / 2 pitch:** ExitReceipt distinguishes completed offboarding tasks from evidence that each declared system was actually checked.
- **3 Persona / 4 evidence:** IT operations coordinator; [S16] describes disconnected access lifecycle records and existing governance products.
- **5 Solution / 6 workflow / 7 difference:** Snapshot expected systems → collect dated owner attestations → detect omitted/stale evidence → prepare unresolved-task handoff.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J offboarding cases; P/I/F/K; Business Teams; R.
- **12 Alternatives / 13 preference hypothesis:** IAM suites, miniOrange and JSM workflows; lightweight evidence comparison could assist a small team.
- **14 Effort / 15 risks / 16 cost:** 45–65 hours for attestations; direct verification needs unavailable IAM access, so fails that stronger claim; B.
- **17 Demo / 18 portfolio:** All tasks are Done but one system is absent from evidence. Strong provenance UX; never claim access was revoked without observing that system.

## 15. BatchUndo

- **1 Name / 2 pitch:** BatchUndo previews a reversible Jira bulk update and only restores fields that have not subsequently changed.
- **3 Persona / 4 evidence:** Jira administrator; [S17] is an original request to undo accidental batch request-type changes.
- **5 Solution / 6 workflow / 7 difference:** Capture authorized before-values → preview bounded writes → record results → conditional compensation excludes concurrent edits.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J only; P/F/K; Software Teams; no bonus required.
- **12 Alternatives / 13 preference hypothesis:** Issue-history rollback apps and native bulk edits; transparent compensation conflicts might improve trust.
- **14 Effort / 15 risks / 16 cost:** 60–90 hours; side effects, permissions and unsupported field types; B, only two safe field types initially.
- **17 Demo / 18 portfolio:** Restore four of five edits while preserving a colleague's later change. Excellent distributed-workflow engineering; irreversible side effects remain outside its promise.

## 16. DependencyCut

- **1 Name / 2 pitch:** DependencyCut finds circular blockers and presents a small set of human-reviewable cycle-breaking options.
- **3 Persona / 4 evidence:** Delivery lead; [S18] asks for dependency consistency/cycle analysis.
- **5 Solution / 6 workflow / 7 difference:** Traverse explicitly typed links → identify strongly connected components → show cycle witness → propose a bounded edge review, never silently remove dependencies.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J links; P/I/F; Software Teams; R.
- **12 Alternatives / 13 preference hypothesis:** Native Jira plans, Blocker Chain and dependency apps; algorithmic witness could help but has strong competition.
- **14 Effort / 15 risks / 16 cost:** 35–55 hours; incomplete permissions and incorrectly typed links; B.
- **17 Demo / 18 portfolio:** Three apparently ordinary blockers form a deadlock; explain two repair choices. Good graph theory, insufficient novelty by itself.

## 17. MeetingLink

- **1 Name / 2 pitch:** MeetingLink reconciles structured Confluence action checkboxes with their Jira records without duplicating tasks.
- **3 Persona / 4 evidence:** Program coordinator; [S19] asks for task linkage; newer native task-creation features already overlap.
- **5 Solution / 6 workflow / 7 difference:** Parse supported action structures → preserve stable source identity → match linked Jira record → preview missing or conflicting actions.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J and C; P/F/K; Business Teams; R optional.
- **12 Alternatives / 13 preference hypothesis:** Native Confluence task creation and current Kept entry; explicit replay-safe reconciliation is the proposed angle.
- **14 Effort / 15 risks / 16 cost:** 40–65 hours; copied pages, moved tasks and rich-text variability; B, no prose extraction LLM.
- **17 Demo / 18 portfolio:** Re-importing a meeting creates zero duplicates while one edited action requests review. Good idempotency exercise, weak competitive position.

## 18. RecallReach

- **1 Name / 2 pitch:** RecallReach traverses declared material-to-batch-to-shipment relationships to prepare a mock recall scope.
- **3 Persona / 4 evidence:** Quality drill coordinator; [S20] is an existing current product, not independent customer evidence; domain need also appears in [S10].
- **5 Solution / 6 workflow / 7 difference:** Import synthetic genealogy → compute descendants and unknown links → generate investigation work. No real recall action or safety classification.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J tasks; P/I/F/K; Specialized Industries; R.
- **12 Alternatives / 13 preference hypothesis:** ERP traceability and RecallDrill; there is no credible differentiation yet.
- **14 Effort / 15 risks / 16 cost:** 70–100 hours; incomplete genealogy, units and data quality; B.
- **17 Demo / 18 portfolio:** Rework introduces a nonobvious downstream lot. Strong graph portfolio, but reject for competition overlap and execution risk rather than claim originality.

## 19. CloseDelta

- **1 Name / 2 pitch:** CloseDelta explains which closing assertions changed after an adjustment to a declared reconciliation file.
- **3 Persona / 4 evidence:** Finance close reviewer; current [CloseProof, S21] supports market activity, not independently measured unmet demand.
- **5 Solution / 6 workflow / 7 difference:** Version input balances → exact-decimal delta → identify affected account/period assertions → request scoped review.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J close tasks, optional C policy; P/I/F/K; Business Teams; R.
- **12 Alternatives / 13 preference hypothesis:** CloseProof, spreadsheets and close-management tools; focused amendment effects might help.
- **14 Effort / 15 risks / 16 cost:** 55–80 hours; accounting semantics, period boundaries and source completeness; B, no journal posting.
- **17 Demo / 18 portfolio:** A late adjustment affects two of eight assertions. Strong analyst fit, crowded field; app reports arithmetic/evidence only, not financial assurance.

## 20. ReleaseWitness

- **1 Name / 2 pitch:** ReleaseWitness computes a cited release-readiness decision from explicit Jira blockers and referenced evidence.
- **3 Persona / 4 evidence:** Engineering release lead; [S22] documents postapproval edits and [S23] is a current competing app.
- **5 Solution / 6 workflow / 7 difference:** Read bounded release context → evaluate versioned predicates → expose failed checks and unknown evidence → record human review.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J/C; P/I/F/K; Software Teams; R/MCP conditional.
- **12 Alternatives / 13 preference hypothesis:** ShipSignal, VeriGate Ledger, App Decision Report and native capabilities; no established unique advantage.
- **14 Effort / 15 risks / 16 cost:** 65–90 hours; permission gaps and unsupported enforcement claims; B.
- **17 Demo / 18 portfolio:** Done work has stale evidence and cannot receive an app pass. Technically valuable, but rejected because this exact positioning is crowded.

## 21. RunbookBranch

- **1 Name / 2 pitch:** RunbookBranch rehearses a structured operational procedure and identifies paths lacking prerequisites or a recovery step.
- **3 Persona / 4 evidence:** Service operations lead; [S24] describes existing JSM playbooks and runbook practices. Unmet demand is unproven.
- **5 Solution / 6 workflow / 7 difference:** Enter bounded state/step model → enumerate reachable branches → produce a counterexample path → attach review tasks. No command execution.
- **8 Integration / 9 modules / 10 category / 11 bonus:** J incident-change issue, C procedure; P/I/F/K; Software Teams; R.
- **12 Alternatives / 13 preference hypothesis:** JSM playbooks, runbook platforms and manual tabletop drills; static counterexample paths may complement them.
- **14 Effort / 15 risks / 16 cost:** 60–90 hours; formal-model authoring burden, state explosion; B, maximum 20 steps.
- **17 Demo / 18 portfolio:** One branch omits rollback prerequisites. Good state-machine verification, but model correctness is not real infrastructure recovery proof.

## Judging-criteria planning scores

Each criterion is out of 20: **T** technology, **D** design, **I** impact, **N** innovation, **P** presentation. Scores assume the proposed constrained product actually works. The current score for an unbuilt submission is not implied. LotLatch's 16/20 innovation reflects moderate contextual novelty and existing eQMS competition.

**Independent disagreement is preserved:** the separate final review of the actual shortlisted trio scored **LotLatch 76/100, JoinProof 75/100 and Runback 73/100**; see [INDEPENDENT_REVIEW.md](INDEPENDENT_REVIEW.md) for its individual criteria and objections. LotLatch received **12/20 for innovation**, reflecting established eQMS and bounded-authority patterns. Its one-point margin over JoinProof is weak evidence, not a decisive numerical advantage. Selection also rests on the participant's domain fit, the understandable allocation demonstration and the constrained build scope. The optimistic table below remains a separate prioritization view: LotLatch 86, Runback 82 and JoinProof 81. Use LotLatch's **76–86 planning range**, contingent on live proof, rather than treating 86 as measured quality or consensus. Earlier maintenance and finance sketches received 69 and 67 in a preliminary challenge; those were not the final three shortlisted concepts and are not substituted into this portfolio's scores.

| ID | Concept | T | D | I | N | P | Total /100 |
|---|---|---:|---:|---:|---:|---:|---:|
| 01 | LotLatch | 18 | 17 | 17 | 16 | 18 | **86** |
| 02 | Runback | 18 | 16 | 17 | 14 | 17 | **82** |
| 03 | SchemaRoute | 18 | 15 | 16 | 13 | 15 | 77 |
| 04 | JoinProof | 17 | 17 | 16 | 14 | 17 | **81** |
| 05 | LocaleLens | 16 | 17 | 16 | 13 | 17 | **79** |
| 06 | MetricSplit | 16 | 16 | 17 | 14 | 15 | 78 |
| 07 | CalendarProof | 16 | 17 | 16 | 14 | 17 | **80** |
| 08 | GaugeWindow | 18 | 15 | 17 | 14 | 14 | 78 |
| 09 | TwinSlot | 17 | 16 | 16 | 10 | 16 | 75 |
| 10 | ReturnMatch | 15 | 16 | 15 | 10 | 15 | 71 |
| 11 | TrainingDelta | 16 | 15 | 16 | 11 | 15 | 73 |
| 12 | ApproverPath | 17 | 15 | 16 | 11 | 16 | 75 |
| 13 | ReceiptMatch | 17 | 15 | 17 | 11 | 16 | 76 |
| 14 | ExitReceipt | 15 | 16 | 16 | 10 | 15 | 72 |
| 15 | BatchUndo | 18 | 16 | 17 | 11 | 16 | 78 |
| 16 | DependencyCut | 16 | 16 | 15 | 9 | 16 | 72 |
| 17 | MeetingLink | 15 | 16 | 15 | 8 | 15 | 69 |
| 18 | RecallReach | 18 | 15 | 17 | 9 | 16 | 75 |
| 19 | CloseDelta | 17 | 16 | 17 | 10 | 16 | 76 |
| 20 | ReleaseWitness | 17 | 16 | 17 | 8 | 16 | 74 |
| 21 | RunbookBranch | 18 | 15 | 16 | 13 | 15 | 77 |

### Separate feasibility gates

**C** = conditional, plausible plan but not live-proven. **R** = material remaining risk. **F** = fail for the stronger stated version within this task's access/time constraints. Cost C means no unavoidable paid dependency was designed into the bounded version; it does not guarantee free operation. Installation C means ordinary Forge distribution appears possible, but no fresh-site test has occurred. Every idea needs the same Phase 0 deployment/authentication proof.

| ID | Zero-cost gate | Solo schedule | Required access | Judge installation | Decision |
|---|---|---|---|---|---|
| 01 | C: capped native usage | C, cut optional integrations | C: Jira-only core | C: synthetic record setup | Select; atomicity hard gate |
| 02 | C: local metadata evaluation | C | C: Jira + user-supplied metadata | C | Shortlist; no warehouse execution |
| 03 | C | R: schema semantics | C: supplied schemas | C | Defer breadth |
| 04 | C | C | C: tiny supplied tables | C | Shortlist |
| 05 | C | C | C: bounded CSV input | C | Shortlist |
| 06 | C | C | C: authored metric contracts | C | Demand/positioning risk |
| 07 | C | C | C: declared schedule | C | Shortlist |
| 08 | C for declared data | R | F for real plant completeness; C for synthetic | C | Reject safety/data premise for MVP |
| 09 | C | R: concurrency | C: all calendars must be in app | C | Strong native/Marketplace alternatives |
| 10 | C | C | C: authorized serial history | C | Too close to search |
| 11 | C | R: source mappings | C: Jira/Confluence and role map | R: mapping setup | Defer |
| 12 | C for manual model | R | R: JSM/identity entitlement | R: configured workflow needed | Defer |
| 13 | C for single-currency samples | R | C: structured samples only | C | Complexity/competition |
| 14 | C for attestations | C | F for real revocation verification | C for attestation mode | Reject stronger security promise |
| 15 | C | R: compensation safety | R: write permissions | R: test project needed | Too risky for main selection |
| 16 | C | C | C: visible issue links | C | Crowded |
| 17 | C | C | C: Jira/Confluence | R: two-product setup | Crowded/native overlap |
| 18 | C for sample graph | F: realistic complete scope | F for live ERP genealogy | C for mock drill | Reject overlap and data premise |
| 19 | C for samples | R | C: declared files | C | Crowded/semantic burden |
| 20 | C | R | R: multi-product evidence | R | Reject direct competitive overlap |
| 21 | C | R: model authoring | C: explicit step model | R: setup complexity | Defer |

## Deeper review of the five strongest distinct concepts

### LotLatch — 86/100

Its strength is a real industry-specific decision: a prior approval can remain recorded while a proposed lot allocation no longer fits its scope. Quantity, time, source observation and site form an understandable predicate; retry/race handling makes the implementation substantial. Dedicated eQMS systems already address deviations, and user-declared allocations do not establish actual factory consumption. Keep one UNIT type, one record per operation, a frozen envelope and explicit unknown outcomes. There are no cancellations, refunds, amendments or extensions. The technical gate is a proven atomic, idempotent allocation update. Optional Rovo can explain existing reasons. The short Jira-only demonstration avoids hardware integration, but a fresh-site installation must still be proven.

### Runback — 82/100

This closely matches Aarya's data-engineering direction and has strong official technical context. A precise counterexample involving event time versus ingestion time is more persuasive than a generic pipeline-monitoring dashboard. The app can run on uploaded synthetic metadata without a paid warehouse. Its weakness is proving value beyond dbt's own backfill features and a good runbook. Real recovery semantics differ by pipeline, so the MVP must support one declared model—append/update by unique key with bounded lookback—and refuse unsupported transformations. The user must never mistake a suggested replay window for verified repair. It remains a credible independent future project, but needs additional customer validation and less immediate industry distinction than LotLatch.

### JoinProof — 81/100

The strongest feature is a visible mathematical witness: a join appears harmless but duplicates money or omits unmatched rows. The result can be understood by a judge who does not know data-engineering vocabulary. A bounded relational engine and explicit cardinality contracts are feasible for one builder. However, mature SQL/dbt/BI tools already test these properties. The Jira contribution must be the review workflow, evidence retention and a comparison that survives context changes. Samples must be labeled as samples, and the product cannot certify unseen rows. It has low platform dependency and a useful portfolio outcome, but the product's business distribution and differentiation remain hypotheses.

### CalendarProof — 80/100

This is the clearest smaller engineering product: a time-zone transition gives a surprising, reproducible demonstration. Original Jira questions support the problem. The design could compare local civil-time intent with specific scheduler semantics, then preserve the reviewed interpretation on the change issue. The principal risk is scope creep across cron dialects and arbitrary automation engines. Support a small documented grammar and an explicit timezone database version; show skipped/ambiguous times rather than resolving them silently. Do not claim to inspect or alter existing Automation rules if the APIs do not support it. Its smaller impact and availability of existing scheduling utilities keep it behind the first three concepts.

### LocaleLens — 79/100

Locale-dependent dates and separators are a concrete source of import error, including for this participant's prior expense-data work. A preview that presents multiple valid interpretations is honest and easy to demonstrate. The app would preserve provenance and attach a reviewable interpretation to Jira. The main weakness is novelty: Power Query already handles locale explicitly, so the competition story cannot be “we invented correct date parsing.” Its proposed value is collaborative review of evidence before that evidence drives another workflow. Keep it to CSV, finite rows, explicit schema and safe export. Exclude OCR, automatic currency conversion and unrestricted spreadsheet execution. It is a practical modest product, but a less compelling flagship.

## Final selection and one fallback

**Primary: LotLatch.** The decision uses all five judging criteria plus the gates. It has company-published evidence of the exact domain constraint, a clear user action, a short demonstration and meaningful engineering in the ledger/state transitions. Its innovation is moderate and contextual: combining remaining allocated allowance with scope and current evidence in a small Jira-native workflow. We explicitly accept less global novelty in exchange for evidence, execution feasibility and a coherent product.

**One fallback: Restoration Receipt.** This is a deliberately smaller same-domain product, not an extra idea counted above. It records a temporary change's original state, ending conditions, assigned restoration owner, restoration assertion and dated evidence. It detects missing or changed evidence and refuses to mark its own closure complete until the declared checks are satisfied. It drops lot allocation/concurrency, ERP integration and all optional bonuses. It must still demonstrate a real source-version comparison and a specific unresolved restoration case; a checklist with a new name would not be sufficient.

Trigger the fallback only if the Phase 0/2 storage-atomicity or honest cost-model gate cannot be resolved while preserving the deadline buffer. Do not switch merely because a test exposes a fixable bug. If the fundamental Forge deployment/authentication gate fails, neither product is competition-ready; changing the idea does not solve missing access.

### Why the generic gates were rejected

ReleaseWitness, MeetingLink, DependencyCut and RecallReach can be useful software. They are weaker Codegeist choices because public current entrants and native/Marketplace features already occupy the same central workflow. Adding Rovo, MCP, a graph view or a hash chain does not make that workflow novel. The final app must show a distinctive domain decision, consistent semantics and a complete judge journey. This assessment is based on the inspected sample, since the full current gallery is unpublished; it is not a claim that LotLatch has no undiscovered competitor.

## Sources

All sources checked on 2 December 2026. Exact publication dates are listed when visible; otherwise these are living pages or historical discussions with date unverified. Retrieval/crawl dates are not treated as publication dates. Vendor claims and participant descriptions establish what those publishers say, not independent product validation.

- **S1 — PHINIA, Supplier Manual**, revision 3 July 2023, §11.2 p44. [Official PDF](https://www.phinia.com/docs/phinialibraries/central-document-hub/phinia-supplier-manual.pdf). Temporary change limits; historical background, company-specific requirements.
- **S2 — Divgi-TTS, Supplier Manual**, revision 9 July 2024, §§9.5/11.2. [Official PDF](https://divgi-tts.com/wp-content/uploads/2024/11/Supplier-Manual-Rev-08-Dt-09-Jul-2024.pdf). Process readiness, instructions and temporary-deviation scope.
- **S3 — Manufacturing change approvals in Jira**, original user question, date unverified. [Atlassian Community](https://community.atlassian.com/forums/discussion/3044297/how-do-you-implement-change-management-document-approval-system-using-jira).
- **S4 — dbt incremental models**, living official documentation. [In-depth materializations guide](https://docs.getdbt.com/best-practices/materializations/4-incremental-models), [configuration and unique-key behavior](https://docs.getdbt.com/docs/build/incremental-models). Technical basis, not customer demand research.
- **S5 — Confluent schema compatibility**, living official documentation. [Schema evolution and compatibility](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html).
- **S6 — Microsoft relationship guidance**, living official documentation. [Many-to-many guidance](https://learn.microsoft.com/power-bi/guidance/relationships-many-to-many).
- **S7 — Microsoft Power Query data types and locale**, living official documentation. [Data types](https://learn.microsoft.com/en-us/power-query/data-types).
- **S8 — dbt semantic models**, living official documentation. [Semantic model definition](https://docs.getdbt.com/docs/build/semantic-models), [MetricFlow](https://docs.getdbt.com/docs/build/about-metricflow).
- **S9 — Cron and daylight saving**, historical original user question. [Atlassian Community](https://community.atlassian.com/forums/discussion/2866098/is-there-any-support-for-automation-rules-using-cron-that-adjust-for-daylight-savings-time).
- **S10 — Trackmedium deviation lifecycle**, vendor article, 23 November 2026. [Article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) and [product](https://www.trackmedium.com/modules/deviation/). Commercial description, not independent prevalence evidence.
- **S11 — Resource planning for people and machines**, historical original machine-shop question. [Atlassian Community](https://community.atlassian.com/forums/discussion/1629883/resource-planning-for-people-and-machine). Replies also identify existing alternatives.
- **S12 — Serial-number history**, historical original question. [Atlassian Community](https://community.atlassian.com/forums/discussion/2323629/want-to-know-how-find-out-past-ticket-raised-with-the-same-serial-number).
- **S13 — Training request types**, historical user discussion. [Atlassian Community](https://community.atlassian.com/forums/discussion/1508797/training-request-types).
- **S14 — Absent approvers**, original delegation question and current vendor response context. [Historical user question](https://community.atlassian.com/forums/discussion/2822776/delegate-approval-privilege-in-jira-service-desk), [Approval Nudge discussion](https://community.atlassian.com/forums/discussion/3279468/your-approver-is-away-the-approval-doesnt-have-to-wait).
- **S15 — Procurement implementation lessons**, vendor-authored article, date unverified. [Raley's account in Atlassian Community](https://community.atlassian.com/forums/discussion/3069503/8-lessons-we-learned-implementing-procurement-in-jira).
- **S16 — Access governance in JSM**, vendor-authored article, date unverified. [Atlassian Community](https://community.atlassian.com/forums/discussion/3272586/closing-the-hr-to-it-gap-with-access-governance-in-jira-service-management).
- **S17 — Accidental bulk request-type change**, historical original user question. [Atlassian Community](https://community.atlassian.com/forums/Jira-Service-Management/How-to-revert-to-previous-settings/qaq-p/2756224).
- **S18 — Dependency consistency**, historical original question and current feature documentation. [User question](https://community.atlassian.com/forums/discussion/1931360/in-built-dependency-analysis), [Jira dependencies lesson](https://community.atlassian.com/learning/course/jira-plans-tutorial/lesson/jira-plans-dependencies).
- **S19 — Confluence/Jira action items**, historical original user discussion and newer first-party feature announcement. [Question](https://community.atlassian.com/forums/discussion/157051/jira-integration-with-confluence), [native task creation](https://community.atlassian.com/forums/Confluence-articles/Creating-Jira-tasks-in-Confluence-is-now-new-and-improved/ba-p/2843224).
- **S20 — RecallDrill**, public current 2026 participant description; functionality not tested. [Devpost](https://devpost.com/software/recalldrill).
- **S21 — CloseProof for Jira**, public current 2026 participant description; functionality not tested. [Devpost](https://devpost.com/software/closeproof-for-jira).
- **S22 — Edits after approval**, historical original user question. [Atlassian Community](https://community.atlassian.com/forums/discussion/2076920/how-to-locate-tickets-that-were-changed-after-it-was-approved).
- **S23 — ShipSignal**, public current 2026 participant description; functionality not tested. [Devpost](https://devpost.com/software/shipsignal-j6ku48).
- **S24 — JSM playbooks**, first-party feature announcement and historical runbook discussion. [Playbooks](https://community.atlassian.com/forums/discussion/2981670/create-automation-driven-playbooks-for-agents-in-jira-service-management), [runbook discussion](https://community.atlassian.com/forums/discussion/1149176/jira-server-runbook).
- **Competition scoring basis:** [Codegeist 2026 homepage](https://codegeist2026.devpost.com/) and [official rules](https://codegeist2026.devpost.com/rules). Complete rules and access details belong to the package's compliance/feasibility documents.

