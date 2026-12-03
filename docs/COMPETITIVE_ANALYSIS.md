# Competitive analysis and problem evidence — LotLatch

Research checked: **2 December 2026**, user timezone Asia/Kolkata. Recent-source window: **3 November–2 December 2026 inclusive**. Older material below is explicitly background. Research covers public pages; no competitor was installed, reverse-engineered, benchmarked or privately accessed. Product descriptions are claims made by their publishers, not independently verified functionality. Technology fields say “not stated” where the inspected public material did not establish the implementation.

## Executive findings

1. **A generic evidence-backed release gate, decision-history MCP tool, stale-document detector, or traceability matrix would enter a crowded field.** Indexed 2026 submissions already include codegeist-decision-mcp, SpecGate, ShipSignal, VeriGate Ledger, Evident, Suspect Link and several decision-ledger apps. The official [2026 gallery](https://codegeist2026.devpost.com/project-gallery) says it is not published, but individual public project pages are indexed. This is a useful sample, not a census or complete view of current competition.
2. **Simple approval expiry and reapproval are also established features.** Native Confluence Approvals is in beta; Marketplace options include Comala, Capable, Vantelia Document Control and AppFox Workflows. Requira, ArtUp Trace and Tracestitch already advertise changed-requirement/suspect-link workflows. A claim that these capabilities are absent would be incorrect.
3. **A narrower opportunity is a Jira-native temporary-manufacturing-deviation operating envelope:** answer what remains authorized for a particular part, lot, site and source revision *now*, subject to both elapsed time and cumulative proposed lot allocations. Demonstrate a bounded preview before accepting an allocation, then record why an attempt is allowed, refused or indeterminate. Allocation is a user-declared reservation of this app’s remaining allowance, not measured factory consumption. Combine this with evidence of returning to the standard process. This recommendation is a product hypothesis based on the evidence below, not proof of uniqueness or customer willingness to pay.
4. **Dedicated eQMS already does substantial deviation management.** Trackmedium, ETQ and MasterControl are serious alternatives. The positioning must be a small, useful tool inside Jira for teams already coordinating there; it cannot claim to invent temporary-deviation software or replace validated enterprise quality systems.
5. **Do not claim factory safety, actual shipment prevention or live inventory accuracy.** Without ERP/MES integration, the app sees declared records only. Its authoritative boundary is its own record acceptance and reported evaluation. It can refuse an app operation; it cannot physically stop manufacture, shipping, or changes made outside the app.

## Prior-winner lessons

Atlassian's [9 February 2026 announcement of the 2025 winners](https://www.atlassian.com/blog/development/meet-the-winners-of-codegeist-2025-atlassian-williams-racing-edition) identifies Secure Notes for Jira, Frank and FleetOps as the three first-place category winners; Compliant Workflows, YardMaster, Manufacturing 3D Visualizer and Immutable Ledger also received recognition in their respective categories or bonus tracks. The useful pattern is **a complete workflow for a concrete audience**, with direct platform integration and a visible outcome. The winner list does not establish why judges assigned individual scores, and no numerical winning probability follows from it.

Individual project pages give additional implementation evidence:

- [Secure Notes](https://devpost.com/software/secure-notes-for-jira-coegvb) describes browser cryptography, one-use/expiring notes, Forge storage and a permission-aware audit experience. Lesson: a precise operational promise plus a reliable edge-case demonstration can stand out. Its public source link and video are available through the project page; no code or video audit was performed here.
- [FleetOps](https://devpost.com/software/fleetops-smart-incident-reporting-for-fleet-operations) connects incident photos, Jira Service Management and asset identification, then asks for missing information. Lesson: industry specificity and a short input-to-action demonstration are valuable. Its external AI assumptions must not be copied into a zero-budget design without pricing verification.
- [Compliant Workflows](https://devpost.com/software/compliant-workflows-for-jira) describes a Forge application that reads actual Jira workflow configuration, evaluates it with a rules engine, and offers remediation/reporting. Lesson: deterministic analysis can be the substantial implementation; AI is not mandatory for the primary value.
- [Manufacturing 3D Visualizer](https://devpost.com/software/manfucaturing-3d-visualizer) is a Confluence macro using React/TypeScript and Three.js for attached STL files. Lesson: a narrow product can be useful and visually memorable without building an entire enterprise suite.

These are historical 2025 entrants, not current 2026 competitors. Published descriptions can have changed after the original competition. Winner examples are survivorship-biased; do not treat unreviewed non-winners as inferior because of their results.

## Competitive intelligence matrix

“Gap/implication” is our comparison with the proposed LotLatch workflow. It describes the inspected page's focus, **not proof that the product lacks any unmentioned feature**. Dates marked “not established” must not be replaced by crawl dates. The term “Forge stated” means the author or vendor says so. Where a row names no implementation technology, the inspected page did not establish it. The comparison lessons are analyst inferences, not claims from those publishers. Each row links directly to an inspected primary page.

| # | Product/project and original source | Audience/problem | Documented capability and technology | Distinction; gap/implication | Date/status |
|---|---|---|---|---|---|
| 1 | [Secure Notes for Jira](https://devpost.com/software/secure-notes-for-jira-coegvb) | Software teams sharing sensitive context | Ephemeral encrypted notes; React/Vite, Forge Functions, SQL/KVS, browser crypto stated | Operationally precise security product; benchmark for permissions and complete UX, not deviation tracking | Codegeist 2025 first-place Software; winner announced 9 Feb 2026 |
| 2 | [FleetOps](https://devpost.com/software/fleetops-smart-incident-reporting-for-fleet-operations) | Fleet teams reporting incidents | Photo-to-incident/asset workflow; Jira/JSM, Forge and Rovo stated | Strong physical-industry demonstration; use as presentation benchmark, avoid copying incident analysis | Codegeist 2025 first-place Specialized Industries |
| 3 | [Compliant Workflows for Jira](https://devpost.com/software/compliant-workflows-for-jira) | Regulated Jira administrators | Workflow configuration audit, rules and guided fixes; Forge, React/Atlaskit stated | Deterministic engine has precedent; our app needs a different unit of work and clear limits | Codegeist 2025 third-place Specialized Industries |
| 4 | [Immutable Ledger for Jira](https://devpost.com/software/immutable-ledger) | Audit/GRC teams | Hash-linked event records, deletion reconciliation, crypto erasure claimed; Forge/Node crypto stated | Hash chains are no longer novel; avoid inheriting the page's absolute immutability/compliance claims | Codegeist 2025 bonus winner |
| 5 | [Manufacturing 3D Visualizer](https://devpost.com/software/manfucaturing-3d-visualizer) | Engineers reviewing designs | Confluence STL viewer; Forge macro, React, TypeScript, Three.js stated | A narrow workflow with immediate visual proof; unrelated to quantity/time authority | Codegeist 2025 bonus winner |
| 6 | [codegeist-decision-mcp](https://devpost.com/software/codegeist-decision-mcp) | Engineering teams recovering rationale | Read-only Jira decision tools with citations; Forge, MCP and asUser calls stated | Direct reason to reject generic decision archaeology as the primary concept | Current 2026 entry; indexed November, exact creation date not established |
| 7 | [Decision Trail](https://devpost.com/software/decision-trail) | Teams losing previous decisions | Structured decision comments, related-issue context, conflict heuristics; Forge triggers/KVS/Rovo stated | Context propagation and conflict warnings already have current competitors | Current 2026 entry; exact date not established |
| 8 | [SpecGate](https://devpost.com/software/specgate) | Developers connecting specs to implementation | Deterministic requirement verification and MCP; Forge/React/TypeScript stated | Direct competitor to spec/code checking ideas; claimed Teamwork Graph integration not independently verified | Started 15 Nov 2026 per visible update |
| 9 | [Known Unknowns](https://devpost.com/software/known-unknowns) | Teams with unanswered PRD questions | Questions become blocking Jira work and decision receipts; Forge/Rovo stated | “Incomplete context becomes actionable work” already exists; avoid a renamed open-question tracker | Current 2026 entry; exact date not established |
| 10 | [ShipSignal](https://devpost.com/software/shipsignal-j6ku48) | Release managers | Evidence freshness, release risk/readiness, multiple Atlassian sources, Rovo/MCP claimed | Generic evidence-based release intelligence is saturated; do not reproduce a ten-tab scope | Current 2026 entry; exact date not established |
| 11 | [App Decision Report](https://devpost.com/software/app-decision-report) | Engineering/compliance teams | Deterministic governance audits, contradictions, remediation tickets; Forge/Rovo/MCP stated | Already combines hard evidence gates and native AI; these technologies alone do not differentiate | Current 2026 entry; exact date not established |
| 12 | [VeriGate Ledger](https://devpost.com/software/verigate-ledger) | Release governance teams | Deterministic policies, time-limited overrides, evidence exports; Forge/Rovo/MCP/graph claimed | Temporary overrides overlap; LotLatch must focus on proposed lot-allocation/site/revision envelopes and restoration | Current 2026 entry; exact date not established |
| 13 | [Evident](https://devpost.com/software/evident-ki017t) | Regulated software teams | Requirements/test/risk coverage, readiness findings and matrix | Traceability readiness is crowded; regulatory statements remain entrant claims | Current 2026 entry, indexed late Nov; exact date not established |
| 14 | [Suspect Link](https://devpost.com/software/suspect-link) | Safety-related software teams | Flag changed requirements and stale links; accountable review before release | A suspect-link revalidation app alone would closely overlap | Current 2026 entry; exact date not established |
| 15 | [RecallDrill](https://devpost.com/software/recalldrill) | Pharmaceutical mock-recall teams | Lot genealogy, integer mass balance and Jira containment work; Forge stated | Physical-product traceability is already represented; distinguish planned exceptions from recall reachability | Current 2026 entry, indexed late Nov; exact creation date not established |
| 16 | [Eight-D](https://devpost.com/software/eight-d) | Supplier quality teams | 8D corrective-action workflow, cause evidence and Rovo coaching; Forge stated | Avoid building another full 8D system; link to a Jira corrective-action issue instead | Current 2026 entry; exact date not established |
| 17 | [CloseProof for Jira](https://devpost.com/software/closeproof-for-jira) | Finance close teams | Reconciliation evidence checks for Jira close tasks | Weakens a generic reconciliation-evidence fallback; no independent live test performed | Current 2026 entry; exact date not established |
| 18 | [Permis d'agir / Agent Permits](https://github.com/Tradoooo/permis-forge) | Coding-agent governance | Scoped time/use-limited permits, approval roles, revocation, MCP and hooks; Forge/TypeScript/SQL stated | Consumption-limited authority exists in software-agent domain; manufacturing differentiation must be genuine | Repository states live validation 12 Nov 2026 |
| 19 | [Comala Document Management](https://marketplace.atlassian.com/apps/142/comala-document-management?hosting=cloud&tab=overview) | Controlled-document teams | Configurable approvals, review prompts, e-signatures and expiry | Do not reinvent document approval workflow; connect permits to document versions | Marketplace; exact release date not established |
| 20 | [Capable Approval for Confluence](https://marketplace.atlassian.com/apps/1234761/capable-approval-for-confluence-document-workflow?tab=overview) | Document reviewers | Approval flows, notifications and expiration; implementation not stated | Review-period timers and approval routing are existing features | Marketplace; exact release date not established |
| 21 | [Vantelia Document Control](https://marketplace.atlassian.com/apps/2367711678/vantelia-document-control-page-approvals-for-confluence) | Confluence document owners | Editing resets approval; scheduled reviews; Runs on Atlassian badge | Strong direct overlap with simple version-lock designs; app should evaluate a permit's referenced version | Marketplace; current title confirmed 2 Dec 2026 |
| 22 | [Workflows for Confluence](https://marketplace.atlassian.com/apps/1222276/workflows-for-confluence-document-management-approvals) | Content governance teams | Review/publish/expiry/archive lifecycle and audit history | Full document lifecycle is out of proposed MVP scope | Marketplace; exact release date not established |
| 23 | [Linked Docs Review](https://community.atlassian.com/forums/discussion/3317852/keep-confluence-pages-in-step-with-the-jira-issues-they-link) | Jira/Confluence documentation owners | Detect selected Jira field changes and stale page statements; review receipts; Forge stated | Field-selective, cross-product freshness is already sold. Source is the developer's original announcement; Marketplace fetch failed | November 2026 announcement; exact day not established |
| 24 | [Requira](https://marketplace.atlassian.com/apps/2831389750/requira-requirements-traceability-for-jira) | Engineering requirements teams | Multi-level requirements, baseline comparisons, review records and suspect links | Broad requirements management is mature competition; don't claim baseline/suspect links as invention | Marketplace; November 2026 launch announcement indexed |
| 25 | [ArtUp Trace](https://marketplace.atlassian.com/apps/2914407754/artup-trace-requirements-traceability-matrix-for-jira) | Jira teams managing traceability | Existing issue-link coverage, suspect links and baseline CSV; Runs on Atlassian badge | Low-setup traceability already available; our quantity/time predicate is the distinct focus | Marketplace; date not established |
| 26 | [Tracestitch](https://marketplace.atlassian.com/apps/1050890225/tracestitch-requirements-and-traceability-for-jira) | Requirements reviewers | Baselines, matrix and suspect links after edits | Further evidence of crowding; public page does not establish manufacturing permit support | Marketplace; indexed November 2026 |
| 27 | [Change Decision Evidence](https://marketplace.atlassian.com/apps/3043476428/change-decision-evidence-for-jira-service-management?tab=pricing) / [developer description](https://community.atlassian.com/forums/discussion/3282767/how-to-spot-jira-service-management-changes-made-after-approval) | JSM change reviewers | Compare selected fields with the final completed approval; read-only app | A generic “changed since approval” feature is insufficiently novel | Marketplace and original vendor post; September 2026 indexed |
| 28 | [Business Sign-off & Approval for Jira](https://marketplace.atlassian.com/apps/1071447603/business-sign-off-approval-for-jira) | Business reviewers on Jira | Sign-off without JSM, decision reset/review when scope changes | Do not present approval without Premium as unique | Marketplace; date not established |
| 29 | [Trackmedium Temporary Deviations](https://www.trackmedium.com/modules/deviation/) | Manufacturing quality teams | Configurable reviews, approval roles, affected products/serials, controlled-spec links and closure | Closest domain alternative; Jira embedding and narrow deterministic preflight are positioning hypotheses, not proven superiority | Vendor page; [related article 23 Nov 2026](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) |
| 30 | [ETQ Reliance Planned Deviation](https://host.etq.com/nonconformance-handling/) | Enterprise quality organizations | Deviation plans, dates, approval and completion; connections to CAPA, documents and ERP | Full eQMS depth outside MVP. Do not imply missing controls without a product evaluation | Vendor page; date not established |
| 31 | [MasterControl Supplier Deviations](https://www.mastercontrol.com/supplier/supplier-deviation/) | Suppliers and quality teams | Formal specification-exception requests, centralized documentation and workflow | Clear established alternative; no head-to-head accuracy or cost superiority claim justified | Vendor page; date not established |
| 32 | [Native Confluence Approvals beta](https://community.atlassian.com/forums/discussion/3260508/approvals-in-confluence-now-on-open-beta) | Confluence editors | Approval states/review experience; current plan and rollout gates need official verification | Native platform expansion is a competitive risk; generic page approval is especially weak | 2026 beta, ongoing comments |
| 33 | [Native JSM approvals](https://support.atlassian.com/jira-service-management-cloud/docs/set-up-approvals/) | Service/project approval teams | Required-approver workflow model | Baseline no-app alternative; our proposal must do more than routing approvals | Living official documentation; access/pricing checked by technical workstream |

### Closest direct competitor: Trackmedium

[Trackmedium Temporary Deviations](https://www.trackmedium.com/modules/deviation/) is the strongest direct counterexample to any claim that temporary deviations are an invented category. Its public product description covers structured workflows, responsible approvers, affected products or serials, controlled specifications and closure. Its [23 November 2026 lifecycle article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) discusses limits and reconciliation, including an example contrasting 500 approved with 320 actually affected units. That is a vendor example about actual effects; LotLatch’s planned quantities are **allocations recorded by users**, not an equivalent measurement of actual production.

| Dimension | What the inspected evidence establishes | LotLatch proposal and unresolved question |
|---|---|---|
| Temporary-deviation lifecycle | Trackmedium already markets the lifecycle from request through review to closure | A narrow Jira coordination workflow; no claim of a new category |
| Time, scope and affected units | The vendor explains bounded scope and reconciling affected units | Test time, declared part/site, pinned source description and remaining allocated allowance together |
| Approval roles and records | Structured routing and documentation are existing capabilities | A configured reviewer policy plus current Jira permissions; no claim of legally valid signatures or superior approval authority |
| Closure | Trackmedium explicitly covers closure evidence and reconciliation | Human restoration assertion and readable Jira evidence; no independent physical verification |
| Transaction details | The public pages do not establish exact concurrency/idempotency semantics | Prove our own conditional atomic allocation and same-request retry behavior; **unknown** whether Trackmedium already implements equivalent controls |
| Jira workflow fit | The inspected descriptions focus on an eQMS product, not this particular Jira interaction | Hypothesis: fewer handoffs for teams already coordinating exceptions in Jira; requires user validation |
| Price, deployment and reliability | No equivalent configuration, quote, live installation or benchmark was compared | Cannot claim cheaper production operation, easier migration, stronger reliability or competitive superiority |

[ETQ Reliance Planned Deviation](https://host.etq.com/nonconformance-handling/) and [MasterControl Supplier Deviations](https://www.mastercontrol.com/supplier/supplier-deviation/) add established enterprise alternatives. They address broader quality processes and integrations than this proposed prototype. A team already operating a validated eQMS may have little reason to install LotLatch; the first customer-discovery question should be whether this bounded Jira action solves a real gap in that team’s current process.

### Other alternatives and positioning

| Alternative | Why a team would choose it | Proposed LotLatch distinction | Evidence boundary |
|---|---|---|---|
| Existing Jira workflow plus spreadsheet | Familiar and already configured | One reproducible evaluation of scope, time, remaining allocation and source observation | No measured reduction in time, errors or handoffs yet |
| Approval/document apps | Established review, expiry and content workflows | Evaluate one proposed lot against a bounded remaining allowance | Missing manufacturing detail on a marketing page is not proof a product lacks it |
| Current release/traceability entrants | Software evidence, requirement links and connected context | Temporary manufacturing deviation plus exact integer allocation and restoration record | Public descriptions only; current gallery is incomplete |
| ERP/MES and eQMS | Production facts, validated processes and integrations | Small coordination tool where authorized users already work in Jira | LotLatch does not replace these systems or establish actual consumption |

## Seven evidence-backed problem clusters

### P1 — Cross-functional approval happens in spreadsheets

**Evidence class:** original user account; historical/date unverified, not treated as a last-30-days discovery of the problem.

An original [Atlassian Community question](https://community.atlassian.com/forums/discussion/3044297/how-do-you-implement-change-management-document-approval-system-using-jira) describes a manufacturing change form in Excel sent to Manufacturing, Engineering and Quality managers for all three signatures. Replies explain that JSM approval workflows can already cover the routing, or Jira subtasks can approximate it. This supports the audience and Jira context, **not** a claim that basic approval routing is unsolved. Frequency and financial impact were not measured.

Product implication: reuse a Jira issue as the coordinating record; distinguish sign-off from remaining scope. Do not force customers into three new user accounts or a custom issue-type migration just to evaluate the hackathon app.

### P2 — “Approved” is bounded by quantity, time and destination

**Evidence class:** company-published supplier requirements; historical 2023 and 2024 background.

The historical [PHINIA Supplier Manual, revision 3 July 2023, §11.2, page 44](https://www.phinia.com/docs/phinialibraries/central-document-hub/phinia-supplier-manual.pdf) requires temporary changes to receive prior permission, tracked expiry and applicable quantities, additional authorization beyond the agreed limit, and approvals for affected manufacturing sites. The [Divgi-TTS manual, revision 9 July 2024, §11.2, page 26](https://divgi-tts.com/wp-content/uploads/2024/11/Supplier-Manual-Rev-08-Dt-09-Jul-2024.pdf) independently specifies expiry, quantity and extra authorization for shipments beyond scope. These are company-specific published requirements; they must not be represented as universal legal rules.

Product implication: store the exact envelope as typed data, including UTC expiry, integer unit ceiling, part/site identifiers, a proposed lot reference and an approved source observation. Evaluate proposed lot allocations against all applicable conditions. An approval remains a historical fact even when present permission is exhausted.

### P3 — The record can change after approval

**Evidence class:** original user question, historical; current competitor descriptions show that parts of the problem are already addressed.

An original [Jira user question](https://community.atlassian.com/forums/discussion/2076920/how-to-locate-tickets-that-were-changed-after-it-was-approved) asks how to find edits to description, summary, fields or attachments after production-release approval. This is historical evidence of the problem. Current competitors already address aspects of it, including Change Decision Evidence and version-aware document apps.

Product implication: freeze the activated envelope and pin a canonical digest of the authorized Jira source description. A source-description change requires review and prevents further allocation; the MVP has no amendment, extension or in-place reapproval operation. A human-readable revision label supplements the observed digest. Missing or inaccessible evidence produces UNKNOWN rather than a pass. A hash alone does not establish legal immutability or signer identity.

### P4 — Temporary exceptions need a recorded end and affected-unit reconciliation

**Evidence class:** vendor-authored product guidance dated 23 November 2026, inside the recent window; commercial motivation disclosed.

[Trackmedium's 23 November 2026 article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) describes recording what a deviation actually affected, reconciling scope at closure and recording extensions/early ends. It is a vendor-authored explanation, not independent prevalence evidence. Its [product page](https://www.trackmedium.com/modules/deviation/) makes clear that these functions already have commercial implementations.

Product implication: closure should record an explicit human restoration assertion, the current source of that assertion and preserved allocation history. Actual affected-unit reconciliation is outside this MVP because allocation is not measured consumption. The app should not fabricate the assertion from a status change. Expiry must not itself mark restoration complete.

### P5 — Excessive approval noise is itself a user problem

**Evidence class:** original public Reddit anecdote dated 25 March 2026, outside the recent window; unverified individual experience.

An original [25 March 2026 Reddit manufacturing discussion](https://www.reddit.com/r/manufacturing/comments/1s387k7/dealing_with_too_many_approvals/) describes six or seven signatures, weeks of queues and scope growth for small changes. This is one unverified public account, not a representative survey. It directly challenges an app that adds indiscriminate approvals.

Product implication: separate the pinned source description from comments, labels and unrelated Jira metadata. Explain the observed change and affected check. Avoid inventing an organization-wide approval hierarchy or notifying every participant on every edit. The prototype should display a review reason. An authorized reviewer may suspend or close the record; a separately reviewed successor must not inherit unspent authority automatically.

### P6 — Connecting documentation to a specific release/revision is laborious

**Evidence class:** historical original Confluence discussion plus current commercial descriptions; neither is a prevalence estimate.

In a historical [Confluence community discussion](https://community.atlassian.com/forums/discussion/1036722/how-do-you-update-confluence-based-end-user-documentation-at-release-time), users describe difficulty aligning Jira changes with the correct document version and maintaining multiple released versions. Current tools such as Linked Docs Review address linked-work freshness. This supports version-specific context but eliminates “detect stale docs” as a standalone differentiator.

Product implication: keep bounded Jira references and distinguish the pinned source observation from the currently authorized observation. The MVP does not store or reveal full historic document bodies; access is rechecked on demand. General knowledge-base maintenance and Confluence integration remain outside the selected core.

### P7 — Judge setup friction can erase product value

**Evidence class:** original current Codegeist 2026 install-test exchange; recent development context, exact publication day not established.

A recent [Codegeist developer install-test exchange](https://community.developer.atlassian.com/t/codegeist-2026-swap-a-10-minute-install-test-my-link-in-your-site-yours-in-mine/103885) contains a tester's detailed feedback about a Teamwork Graph failure, cleanup expectations and unexpectedly broad permissions. This is direct user-testing evidence for one competitor, not a generalized defect rate.

Product implication: state exactly which synthetic records will be created; choose existing project/site resources; keep optional integrations visibly optional; test a fresh installation and protect source data. Requesting broad administrative scopes solely for sample-data convenience is a poor tradeoff.

## Selection, novelty and rejected approaches

The portfolio compares 21 meaningfully distinct concepts and retains one reduced-scope fallback; see [IDEA_PORTFOLIO.md](IDEA_PORTFOLIO.md). The selected claim is:

> LotLatch checks whether a proposed lot allocation still fits a temporary manufacturing deviation’s approved scope, time window, pinned source observation and remaining recorded allowance, then preserves the allocation receipt and human restoration evidence.

The particular combination and the small Jira interaction are the proposed differentiation. The individual ideas—temporary deviations, limits, approvals, source revisions, journals and restoration—already exist. **Global originality is unproven; moderate contextual novelty is the defensible assessment.** No search sample can establish that a competitor lacks every unmentioned capability.

An optimistic portfolio review scored the intended implementation **86/100**. An independent skeptical review scored it **76/100**, including **12/20 for innovation**, because established eQMS and bounded-authority patterns reduce novelty. Preserve this disagreement as a broad 76–86 planning range, not a measured product score, consensus or winning probability. Both assume a functioning submission and can be invalidated by access, execution or installation failures.

| Direction considered | Decision and competitive reasoning |
|---|---|
| LotLatch | Conditional primary: real company-published quantity/time constraints, an understandable allocation decision and a bounded transaction demonstration |
| Restoration Receipt | Sole reduced-scope fallback: original state plus human restoration assertion and source evidence; weaker novelty, and not an extra concept counted in the 21 |
| Generic release evidence gate | Reject as primary: ShipSignal, VeriGate Ledger, App Decision Report and related current projects occupy the core workflow |
| Changed-document/requirement detector | Reject as primary: Vantelia, Linked Docs Review, Requira, Tracestitch and Suspect Link already describe closely related value |
| Full manufacturing 8D or recall suite | Reject this scope: Eight-D and RecallDrill are visible competitors; complete domain/data integration is too broad for the selected solo prototype |
| Generic finance close reconciliation | Reject this fallback: CloseProof already addresses evidence for close tasks; additional accounting semantics require stronger differentiation |

This does not establish that rejected products cannot succeed commercially. It is a choice about this participant, short build window, zero-required-paid-dependency design and competition presentation. Adding Rovo, MCP, a dashboard or a hash chain does not by itself change the central workflow’s novelty.

## Fixed selected scope and controlled demonstration

### Product boundary

The authoritative quantity is **allocated units**, the sum of accepted user-declared lot allocations. It is not actual consumption, production, shipment, inventory or ERP state. A denied operation prevents that app allocation only. It does not stop machines or shipping. A closed record contains a human restoration assertion and source observation; it does not certify engineering safety, legal compliance or physical restoration.

The core uses Jira only: an issue context, project page, current-user-authorized source issue description, Forge backend and bounded native storage. No polling, ERP/MES/IoT feed, Confluence dependency, paid hosted AI or arbitrary code execution is needed in the design. Platform costs, actual access and deployability remain build gates, not established results. Optional Rovo can explain already-computed reasons but cannot activate, allocate, extend or close anything.

The prototype stores **at most 10 total retained deviation records per installation**, including closed/suspended records, with **50 accepted events per record** and **32 KiB per authoritative aggregate**. Ordinary writes stop at 48 events/30 KiB to preserve space for suspension and closure. The cost and data-model documents govern exact enforcement; these are chosen prototype caps, not platform allowances. One record covers one part, one site and whole UNIT quantities. Each lot may be allocated once within a record.

There are **no cancellations, refunds, amendments or extensions** in this MVP. The active envelope is frozen. A mistake requires visible suspension and, if appropriate, a separately reviewed successor with a predecessor reference and independently justified allowance. A successor must not silently reset or copy an exhausted cap. This deliberate limitation should be visible before activation and allocation.

### Canonical synthetic sequence

1. Open a clearly marked synthetic record with a **500-unit cap and 420 units already allocated** through accepted seed operations. It has a fixed part/site, source description and validity interval.
2. Preview a new **120-unit lot**. The result refuses allocation: only **80 remain**, so the request has a **40-unit shortfall**. The balance remains 420.
3. Preview and explicitly confirm a different **60-unit lot**. If all predicates and authorization checks pass, the balance becomes **480 allocated, 20 remaining**.
4. Retry that exact operation using the **same UUID and semantic payload**. It returns the original receipt; the balance remains **480**, not 540.
5. Change the referenced source description. A subsequent **10-unit proposal** requires review even though it fits the remaining quantity. Inaccessible evidence produces UNKNOWN; it never inherits an implicit pass.
6. Show the separate reviewer action to record restoration evidence and a bounded human assertion. Expiry alone never closes the deviation or proves restoration.

A separate isolated test must submit **two concurrent 60-unit allocations against 100 remaining** and establish that exactly one is accepted. This is a planned acceptance test, not a claimed result. Authorization, duplicate lot references, conflicting reuse of an operation UUID, expiry boundaries and storage headroom are equally material. If the deployed conditional transaction or honest cost model cannot be proven at the Phase 0/2 gate, move to Restoration Receipt and remove all allocation/concurrency claims.

## Evidence limits and confidence

- **High confidence in source representation:** the cited publisher pages state the listed capabilities; historical supplier manuals describe quantity/time/site limits; the inspected official 2026 gallery says it is not published. All rows carry direct URLs so claims can be rechecked.
- **Moderate confidence in prioritization:** a small deviation-allocation workflow is better differentiated in this inspected sample than another general release gate. This is an inference, not established unmet demand.
- **Unproven:** customer willingness to install/pay, measurable time/error savings, market size, complete novelty, current judges’ scores, production correctness, reliable free operation and live installation. No interviews, customer benchmarks or competitor trials were conducted.

The recent window is 3 November–2 December 2026 inclusive. The dated Trackmedium article and visible current entrant/developer updates are recent evidence. The 2025-winner announcement, supplier manuals, older user questions and March Reddit discussion are background. Marketplace pages and living documentation are current observations with publication dates often unknown; crawl dates are not publication dates.

The official gallery being unpublished limits coverage. Individually indexed entrant pages are a discoverable sample, not a complete current submission list; pages and titles can change, and the visible descriptions do not establish final eligibility or judged functionality. Vendor marketing and contestant self-descriptions are primary evidence of their claims, not independent product validation.

X and Hacker News searches did not yield strong recent original manufacturing-deviation evidence suitable for this report. An indexed Hacker News manufacturing-in-Jira comment was not relied on. Reddit provided the older original anecdote above. This visibility limit is reported rather than filled with invented conversation volume or sentiment. No comments, direct messages, emails, installations or product tests were performed.
