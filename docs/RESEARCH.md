# LotLatch — executive research decision

**Decision date:** 2 December 2026, Asia/Kolkata. **Recommendation:** proceed to a bounded Phase 0 feasibility proof, then build LotLatch if the live gates pass. **Current state:** research and tooling preparation complete; application development has not begun.

## 1. Product choice

**LotLatch — Keep temporary exceptions temporary.**

A Jira app that checks a proposed lot allocation against the remaining quantity, time window, part/site scope and observed source-description revision of a temporary manufacturing deviation, then records an accepted allocation exactly once.

The first customer persona is a quality engineer or manufacturing coordinator whose team already handles exceptions in Jira. The main competition category is Apps for Specialized Industries. The only recommended optional bonus is Best Agents through a native read-only Rovo explanation interface. The estimated implementation budget is 49–77 focused hours, conditional on access and a successful early Forge proof. This is a planning estimate, not a measured delivery promise.

The product is deliberately a small coordination aid. It records prospective allocations; it does not measure factory output, block machinery, certify product safety, prevent all Jira workflow transitions, or replace an eQMS/ERP/MES. Its claims and demo must preserve that boundary.

## 2. Why this problem deserves a prototype

The public [PHINIA supplier manual, §11.2](https://www.phinia.com/docs/phinialibraries/central-document-hub/phinia-supplier-manual.pdf) treats deviations in terms including expiry, affected quantities and site applicability. A [manufacturing Jira community question](https://community.atlassian.com/forums/discussion/3044297/how-do-you-implement-change-management-document-approval-system-using-jira) describes an Excel-based cross-functional approval process. Together these support the practical setting: temporary exceptions have conditions that a simple approved status does not fully communicate.

They do not prove a market size or purchase intent. No customer interviews, paid pilots or measured manufacturing savings were conducted. The first user hypothesis to test is whether operators can understand a lot-specific eligibility decision faster and with fewer missed conditions than by manually reading an issue, linked specification and allocation history.

Existing quality products already address deviations. [Trackmedium](https://www.trackmedium.com/modules/deviation/) is the closest category-level competitor, while its [23 November article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) describes audit-facing requirements. The opportunity being proposed is a narrow Jira-native workflow with visible reasons, concurrent allocation safety, retry correctness and explicit restoration evidence. Originality lies in the execution and bounded workflow, not in inventing deviation management.

## 3. Evidence and competition research

Research used three parallel workstreams: rules/cost, competitors/user problems, and technical feasibility. A separate skeptical review challenged the top three ideas. The recent window was **3 November–2 December 2026 inclusive**. Older supplier manuals, API foundations and prior winners were included where relevant.

The package contains **33 comparator products/projects**, **21 distinct concepts**, five deeper finalists and an independent three-finalist review. Relevant categories include native approvals, document control, requirements traceability, decision-history tools, audit evidence, manufacturing quality, recovery verification and data-contract reconciliation. Each comparator has a direct source and separates described capability from inferred weakness.

The [current project gallery](https://codegeist2026.devpost.com/project-gallery) was not published when checked. Indexed individual submissions supplied a partial sample. This is not a census of all current entries, and unseen competitors remain a material uncertainty. Public discussion searches across Reddit, X, Hacker News and YouTube yielded uneven coverage; there is no claim of comprehensive social listening, broad sentiment or an independent review of every demo/source repository.

The [official previous-winners report](https://www.atlassian.com/blog/development/meet-the-winners-of-codegeist-2025-atlassian-williams-racing-edition) provides useful examples: Secure Notes, Frank and FleetOps led their respective categories; Compliant Workflows and manufacturing visualization also appeared among recognized work. Our inference is to prefer a recognizable user problem, native fit and a short visible outcome. The report does not establish a causal formula for winning or disclose all judges' reasoning.

See COMPETITIVE_ANALYSIS.md for the full matrix and seven problem clusters; IDEA_PORTFOLIO.md for every concept and score.

## 4. Selection and independent challenge

The concept-generation score for LotLatch was 86/100 using the five equal official criteria. Independent review reduced its assessment to 76/100. Both are editorial estimates, not organizer ratings or win probabilities. The final independent comparison scored the actual other finalists JoinProof at 75 and Runback at 73. A one-point lead over JoinProof is weak evidence; the selection also relies on domain fit and a bounded demonstration. The disagreement is useful: the optimistic view values a concrete demo and substantial deterministic engineering; the skeptical view discounts unproven demand, existing deviation products and the absence of physical-system integration.

LotLatch was selected because its main proof fits one screen and a few actions, its domain is relevant to Aarya's enterprise-data background, its core can run without paid model inference, and it demonstrates data integrity rather than only text generation. It offers portfolio evidence in TypeScript, domain modeling, conditional transactions, access control, API integration, testing and release operations.

Its most likely reason to lose is that judges view it as a narrow recordkeeping feature that an existing quality platform already supplies. The response is to demonstrate the complete allocation decision with trustworthy evidence and excellent native UX, and to avoid broad claims about QMS disruption. Adding more AI or bonus categories does not resolve that weakness.

Its most likely implementation failure is an incomplete authorization/conditional-write path or an installation that only works for the developer. Both are early proof gates. If the quantity engine cannot be implemented reliably with supported Forge transactions, the single fallback is **Restoration Receipt**, a smaller original-state/source-observation/restoration workflow. It removes quantity enforcement and concurrency claims and has weaker novelty. It is a scope fallback, not counted as another distinct idea.

## 5. The decisive demonstration

Use only synthetic Jira issues. A temporary deviation permits 500 units. Its accepted allocation history already totals 420, leaving 80. An operator proposes a new 120-unit lot. LotLatch explains that it exceeds the remaining allowance by 40 and refuses that app allocation.

A different 60-unit lot is accepted after a fresh permission/source/time check. The total becomes 480 and remaining allowance becomes 20. A real network retry with the same operation UUID returns the same receipt and leaves the total unchanged. A new UUID for the same normalized lot is also rejected, for the separate reason that the lot is already allocated.

Change the referenced source description and propose another 10-unit lot. The next evaluation requires review rather than relying on an old green status. Finally, a reviewer records readable restoration evidence and closes the record. A separate live concurrency test submits two different 60-unit lots against a 100-unit cap; exactly one must succeed. All of these are planned proof requirements, not completed tests.

The video script is 4 minutes 15 seconds and includes a fallback scene when Rovo is absent. The opening minute must show the concrete 120-versus-80 problem. Report synthetic task measurements honestly: count lookups, time the same workflow and name the test sample. Do not turn a controlled demo into a claim of customer savings or prevented manufacturing incidents.

## 6. Product and technical contract

Use TypeScript, React Forge UI Kit, Node.js 24, jira:issueContext, jira:projectPage, Forge functions and @forge/kvs Custom Entity Store. Conditional transactions are documented in the [official entity transaction reference](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/); exact installed SDK behavior and concurrent failure handling still require live validation.

The authoritative record holds its approved envelope, exact integer allocated total, bounded accepted-event history and operation IDs. A small summary is committed atomically with it. Revision conditions protect the record; project-policy revision checks avoid silently ignoring a concurrent reviewer change. A bounded installation registry protects both deviation and project-policy capacity under concurrent creation.

Every user-directed Jira read uses the current user's authorization. Installation isolation alone does not prevent one user in a tenant from seeing another user's restricted source through an unsafe resolver. A missing or inaccessible source yields UNKNOWN and no cached favorable decision. A narrow terminal-only exception allows a current authorized reviewer to stop a record even if its original source disappeared; the receipt stays redacted and UNKNOWN, and closure still needs readable restoration evidence.

Jira reads and Forge writes are separate services. The application cannot lock a source issue globally between observation and commit. It records the observed digest/time, rechecks on each action and explicitly limits its claims to the observed evidence. It cannot guarantee a source never changed after that read.

The prototype has ten total retained deviations, ten configured project policies, fifty accepted events per deviation and a 32-KiB authoritative-record cap. Ordinary mutations stop at 48 events and 30 KiB, reserving two events/2 KiB for suspension and closure. No refunds, cancellation, amendment, extension, mixed units or lot splits are implemented. A mistake is visible, followed by suspension and a separately reviewed linked successor when appropriate.

Source change detection uses the canonical Jira description representation, not comments, labels or assignee changes. Digests detect a change, not its engineering meaning. Expiry is checked from the server clock; TTL deletion is not authorization. Optional Rovo explains the deterministic result but has no write authority.

The architecture omits external hosting, databases, paid AI, background polling and multi-product onboarding. This reduces operational risk and keeps the base app usable on a normal eligible Jira Free site. See ARCHITECTURE.md, DATA_MODEL.md, API_INTEGRATIONS.md and SECURITY_THREAT_MODEL.md for exact contracts.

## 7. Rules, eligibility and cost decision

The official [competition page](https://codegeist2026.devpost.com/) and [rules](https://codegeist2026.devpost.com/rules) support the event, its $120,000 prize pool and the 22 December noon PST deadline: **23 December 2026 at 01:30 IST**. Solo participation and ordinary employed Indian participation are feasible subject to the participant meeting age, conflict and other eligibility conditions. Actual registration and declarations remain unverified.

Target submission is **20 December 2026 at 18:00 IST**, giving 55 hours 30 minutes buffer. The plan retains availability through judging, ending 4 February 2027 at 06:30 IST, and recommends keeping the app available through the expected 15 February announcement. The full compliance matrix records mandatory materials, video, originality, distribution, existing-project work and each bonus requirement.

Forge's [pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) includes allowances for the selected functions, storage operations and logs. The conservative forecast totals49.36 MB reads and14.14 MB writes for December, below the100 MB planning equivalents of the 0.1 GB read/write allowances. January and February are forecast separately. Tests should run locally wherever live platform behavior is not the thing being tested.

This supports a **₹0 additional-cost target**, not an unconditional guarantee. [Billing policy](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/) does not turn missing payment details into a hard spending cap. Usage needs inspection; unknown judge traffic, retries and metering can change the forecast. Forge LLM and Containers are excluded. Native Rovo depends on the installing site's entitlement; a temporary demo environment does not make it permanently free for every user.

The Marketplace bonus is intentionally omitted. [Sharing distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/) has restrictions around Marketplace submission/licensing. A separate-copy route needs its own validation and rule interpretation; it adds no essential value here. Documentation MCP used while coding is not an app MCP integration.

## 8. Readiness and remaining proof

Actual session checks confirmed the GitHub connection, Node/npm/git/gh/Python/FFmpeg binaries, Context7 documentation retrieval and Forge CLI16.0.0. Forge's account check reported Not logged in. The official Forge Skills source was reviewed and saved as a private plugin package, but browser security policy blocked opening its ChatGPT activation page; enabled state and MCP attachment remain unverified.

No application repository, app identity, deployment, install link, video or submission was created. These are deliberately outside this research task. The remaining essential human actions are secure Atlassian authentication and necessary account permissions; ordinary chat is not an appropriate place for an API token.

The development guide and ten complete prompts tell the next AI to inspect actual files, commits, tests and runtime state before accepting a previous phase. The AI can write the code; the participant does not need to manually implement it. This session's tools support orchestration, but capabilities must be rechecked after moving to another chat/host.

## 9. Execution and scope control

Phase0 proves login, a real minimal Forge deployment, installation, API access and transaction behavior. Phase1 establishes the repository; Phase2 builds deterministic logic; Phase3 completes real Jira/storage integration; Phase4 builds native UX; Phase5 adds read-only Rovo only if the core is secure; Phase6 verifies correctness, access and usage; Phase7 proves independent installation; Phase8 records the real app; Phase9 submits with participant authorization and verifies confirmation.

The critical path is authentication → live Forge/CES proof → domain engine → permission-safe integration → usable UI → independent installation → actual video → verified submission. Drop Rovo, export polish and secondary views before weakening the allocation invariant or installation proof. Never spend the final buffer chasing another bonus.

See IMPLEMENTATION_ROADMAP.md for dates, effort, gates and fallback decisions. Run prompts/PHASE_00.md first when development is authorized; each prompt contains exact tasks, relevant files, commands, tests and a handoff report. AGENTS.md is the permanent instruction file.

## 10. Research limits and review outcome

The result is a **conditional proceed**. Documentation supports the architecture; live proof is pending. Domain evidence supports the problem; customer willingness to adopt is untested. Competitor sampling is meaningful but incomplete. Name screening found no relevant exact LotLatch software conflict in the checked results, but no trademark or handle availability clearance is claimed.

The strongest improvements from review are already in the frozen design: allocation terminology instead of actual consumption, current-user checks before any history output, atomic revision checks, separate retry and duplicate-lot protection, ten retained records and project policies, terminal byte headroom, ASCII-before-uppercase validation, redacted terminal actions when source access disappears, and a one-bonus limit. These changes favor a truthful working demonstration over an expansive feature list.

Evidence references appear beside claims throughout the package and in RESEARCH_SOURCES.md. RESEARCH_VALIDATION.md records checks performed on this documentation; it must never be mistaken for application test evidence.
