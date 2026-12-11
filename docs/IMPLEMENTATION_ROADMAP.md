# LotLatch implementation roadmap

## Target and feasibility gate

Execution update, **11 December 2026 IST: Phases 00/01/02/03 PASS; Phase04 IN PROGRESS**. Phase 00 closed 4 December; Phase 01 completed 8 December with real native development 2.2.0; Phase 02 pure policy/tests and actual CI passed 9 December. [Domain evidence](evidence/PHASE_02.md) records contracts and limitations. Phase 03 live integration passed9–10 December with actual CI; Phase 04 native implementation/development2.1.0 and most UI checks are real; browser recovery/canonical drift gates remain open. Resolve the January billing continuity watch before judge readiness.

**Replan, 8 December IST:** Phase 01 actually started today on the merged Phase 00 base. Remaining dates below are revised forecasts, not completed work. The same internal deadline leaves about twelve calendar days; roughly 42–65 focused hours remain after the foundation. Optional Rovo/polish are first cuts. Subsequent phases still require their own prompts and all exit gates.

LotLatch helps manufacturing teams keep temporary exceptions bounded by time, units, declared scope and observed Jira specification evidence. The core is an allocation workflow, not physical-consumption measurement. Use ordinary Jira Free work items, UI Kit, Forge functions and conditional Custom Entity Store transactions. Keep optional Rovo read-only and removable.

Dates use **Indian Standard Time (Asia/Kolkata)**. Verified competition deadline: **23 December 2026, 01:30 IST**. Internal target: **20 December, 18:00 IST**, leaving **55 hours 30 minutes**. Time estimates below are planning judgments, not verified productivity or promises. They include human review and AI-assisted engineering but exclude waiting for unavailable accounts/services. If work starts later, recalculate from the real date without pretending elapsed phases happened.

Competition source: [Codegeist 2026 official rules](https://codegeist2026.devpost.com/rules), checked 2 December 2026. The dates/effort below are our proposed schedule, not organizer-mandated milestones.

| Phase | Dates | Effort estimate | Deliverable and exit gate |
|---|---|---:|---|
| 00 Environment proof | Actual 3–4 Dec; planned 2–3 | 4–7 h forecast | PASS: real identity/Free target/registration/deploy/install/asUser/conditional proof; reporting includes limits and cost watch |
| 01 Foundation | Actual 8 Dec; original target 4 Dec | 3–5 h | Reproducible repository, supported manifest/SDK, test/build/lint scripts, CI within free allowance |
| 02 Domain engine | Actual9 Dec; forecast 9–10 Dec | 7–11 h | Deterministic policy, source canonicalization, operation contracts and meaningful tests |
| 03 Live integrations | Actual9–10 Dec; forecast11–13 | 9–13 h | asUser source fetches, permissions, durable atomic allocations/projections/registry, seeded real demo |
| 04 Product UX | Actual start11 Dec; target11–13 Dec | 7–11 h | Issue context and project page, onboarding/forms, readable evidence/reason states and accessibility |
| 05 Differentiator | 16 Dec; optional scope cut first | 4–7 h | Convincing drift/limit/restoration story; optional Rovo only if already accessible and reliable |
| 06 Quality | 17–18 Dec | 6–9 h | Focused code/security/live acceptance review, fixes, documented cost and platform limits |
| 07 Judge readiness | 19 Dec | 3–5 h | Production sharing, second-installation proof, independent setup instructions and rollback |
| 08 Assets | 19–20 Dec | 4–6 h | 4–4.5 minute working demo, screenshots, Devpost drafts and final checklist |
| 09 Final audit | 20 Dec, by 18:00 | 2–3 h | Final reviewed artifacts, authorized submission, actual confirmation and availability plan |

Indicative total: **49–77 focused hours** across the schedule. This is a significant side project; use the cuts below if actual progress falls behind.

## Critical path

Secure CLI access → real deployment/install → supported conditional transaction proof → deterministic evaluator → live evidence authorization and ledger → usable workflow → fresh production installation → genuine demo → authorized final submission. App naming, cosmetic polish and optional Rovo cannot compensate for a failed step on this path.

## Phase work packages

### Phase 00 — Prove the execution path

Inventory actual tools and current authorizations. Reuse the installed Forge toolkit if functional; do not mistake package creation for callable tools. Verify Node/npm/CLI/network; secure authentication; exact app/site/developer-space coordinates; ordinary Jira Free entitlement; asUser issue read; storage round trip; conditional-write race and idempotency behavior. Read current CLI docs instead of guessing flags. Proof code is a disposable development fixture, not product completion. Record live evidence and unresolved billing policy. Fall back to an authorized compatible execution environment only if this one cannot support secure CLI work; preserve the same repository and account.

### Phase 01 — Make changes reproducible

Establish TypeScript domain/adapters/resolvers/frontend folders, official SDK versions and lockfile. Define commands `typecheck`, `lint`, `test:domain`, `test:unit`, `test:integration`, `build`, and `verify`; distinguish mocked and live tests. Set minimal manifest, CI on an allowed free configuration, safe ignored files and documentation. Add only tests necessary to verify foundation wiring. Do not build features ahead of Phase 02.

### Phase 02 — Make policy explicit

Implement one evaluator, canonical source digest, integer/time/scope validation and reason codes. Specify approved/unknown/stale/exhausted/expired/suspended/closed states without implying physical machine control. Define idempotency and receipts, record/cap invariants, and bounded accepted journal. Pin sample scenarios: cap 500, already allocated 420 through real accepted demo entries, request 120 rejected with a 40-unit shortfall; request 60 succeeds to 480, identical retry remains 480; source edit makes a subsequent request for 10 review-required. One normalized lot has one allocation; another UUID cannot allocate it again. Pure tests use injected time and controlled evidence.

### Phase 03 — Make evidence and mutations real

Build asUser Jira gateway and per-operation authorization. Source issue description is fetched directly before relevant decisions. Implement Custom Entity Store CAS; atomically update authoritative entity and ≤1 KiB summary; reserve one of ten total installation slots during create using registry CAS. Separately cap configured project policies at ten and reserve their registry IDs transactionally. Preserve closed records. Ordinary activation/allocation need readable evidence; safe terminal actions may record UNKNOWN original-source status with parent/reviewer/Edit Issues checks and readable restoration evidence for closure, returning redacted receipts. Add explicit demo seeding with recorded IDs. Prove race, duplicate and lost-response cases against a real site, including restricted-source behavior where entitlements permit. Fix failures before proceeding.

### Phase 04 — Make the workflow understandable

Implement native issue context plus project page: onboarding, deviation create/review, lot allocation, source evidence/change warning, journal, restoration and settings. Explain remaining allowance and expiry in user language. Use explicit loading/empty/unknown/conflict/permission/cap states, keyboard navigation and descriptive labels. Show simulated data and observation timestamps. Test the real iframe/native Jira experience; mocked screens alone do not pass.

### Phase 05 — Prove the distinguishing experience

Polish the coordinated time/quantity/source/recovery story. A source edit changes a permitted next allocation into review-required; a human can restore or close with evidence. Keep allocations distinct from actual factory history. Optional Rovo explains exact evaluator outputs and links only if target-site credit/access is verified. It must remain read-only; no bonus dependency may harm the core. Cut Rovo after a half-day of unresolved provisioning.

### Phase 06 — Remove release blockers

Review trust boundaries, tenant/user access, input validation, CAS, receipts, size/cap controls, source-read freshness, UTC boundaries, partial failures, dependency posture and costs. Run relevant test plan, free authorized static tools and real integration/browser tests. No load testing against Atlassian infrastructure. A clean mock suite does not prove live permissions. Record limitations and stop optional repeated testing once required risks are addressed.

### Phase 07 — Prove judge independence

Verify exact production target/version, then deploy using established authorization and supported direct CLI. Enable external Sharing for an unlicensed app; do not submit this app to Marketplace. Generate real link, install on a second eligible site, follow instructions as a new user, seed only explicit synthetic data and complete the key workflow. Record observed duration/setup obstacles. Write rollback and keep access working through the verified judging period.

### Phase 08 — Prepare accurate assets

Record the working deployed application, not a visual mock. Produce script, storyboard, screenshots, captions and a 4–4.5 minute video using free available tools and permitted assets. Draft every Devpost field, actual stack/limits and optional bonus evidence. The execution prompt authorizes uploading the reviewed cut to the user's recorded intended YouTube account; complete local assets first and verify public visibility. Phase 08 remains BLOCKED until the required public video and all required artifacts/links are verified. Do not advance on local assets alone.

### Phase 09 — Submit a concrete reviewed result

Require verified Phase 08 PASS before starting. Audit rules, installation, real release commit, video/link visibility and entry fields. If a required artifact regresses, return to its blocked gate before continuing. Present the exact completed submission if final approval is still needed; ask once at that final action. With authorization, submit and verify confirmation. Record submission time/URL, release identity and support plan. Do not change core behavior during judging without checking rules and documenting the issue.

## Scope reduction rules

1. Keep deterministic Jira-only allocation, source-digest freshness, atomic ledger, explicit human review/restoration, and fresh judge installation.
2. Cut Rovo, visual flourishes, multi-page navigation, exports beyond essential review, notifications, custom workflows, scheduled triggers and extra integrations first.
3. If conditional storage cannot be proven, pause and document a supported safer architecture; never substitute unsafe last-write-wins. A time-only fallback concept requires an explicit product decision because it changes the value proposition.
4. If authentication or production install remains blocked after Phase 00's window, continue independent research/documentation but revise schedule and report the actual blocker. Do not promise a working submission from local screenshots.
5. At 17 December freeze optional features; after 18 December prioritize judge access, correctness and assets. Use the 55.5-hour buffer only for essential recovery.

Each phase has a full standalone execution prompt in `prompts/PHASE_00.md` through `PHASE_09.md`. The status and evidence register in `docs/PHASE_STATUS.md` controls progression.
