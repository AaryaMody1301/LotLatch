# Phase 04 — Build LotLatch's complete native Jira experience

Implement **Phase 04 only**. LotLatch, “Keep temporary exceptions temporary,” manages proposed-lot allocation against approved time/unit/scope/evidence bounds. Read `AGENTS.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/UI_UX_SPECIFICATION.md`, `docs/ARCHITECTURE.md`, `docs/API_INTEGRATIONS.md`, `docs/TEST_PLAN.md`, `docs/PHASE_STATUS.md` and current decisions. Inspect the actual Phase 03 implementation, CI and live integration evidence; do not substitute a new frontend over unproven backend behavior.

Target 11–13 December 2026 IST. Core UI is native React UI Kit with TypeScript, `jira:issueContext` and `jira:projectPage`. No Vite, remote backend, custom hosting or decorative graph. Use available Forge builder/UI docs, browser/Playwright skill and GitHub. This phase authorizes code, validation and existing-target development deployment. Preserve all domain/concurrency/security constraints.

## Screens and interactions

1. Implement `src/frontend/` according to the screen specification. Issue context shows current eligibility, remaining allocated allowance, expiry in IST with UTC detail, latest observation and a link/action into the full workflow. It must not say “production blocked” or “physical usage remaining.”
2. Project page provides onboarding, a bounded list, selected-deviation details, new request, review/approval, proposed-lot allocation, evidence/journal, suspension/restoration and settings. Use native components/tokens and a clear primary action. Preserve existing scaffold entry paths; avoid unnecessary routers and extra screens.
3. Onboarding selects an owned project and source work item, explains synthetic demo setup and role behavior, and shows actual administrator/permission failures. Distinguish author from recorded reviewer even when the same demo user performs both. No claim of enterprise separation of duties.
4. Creation/review forms require one part/site, integer cap≤1,000,000, explicit start/expiry with timezone and source description reference. Display canonical-source observation and human revision label if provided; never infer engineering approval from AI. Approval uses server-verified reviewer identity.
5. Allocation form validates normalized lot reference, quantity and scope, previews the evaluation and submits an operation UUID reused only for retries of the same semantic request. On timeout show uncertain/pending verification and safely retry; never fabricate success. A new UUID/same lot displays ALREADY_ALLOCATED. Accepted receipts remain immutable: no refund, cancel, split, edit or extension controls.
6. Show reasons for stale source, expired/not-yet-valid, insufficient allowance, exhausted, unknown/denied evidence, suspended/closed, record capacity, journal capacity, size limit, version conflict and rate limiting. Do not hide errors under a general red banner. Record-limit copy must say ten total stored deviations; closing does not free a slot.
7. Human closure requires readable restoration evidence and deliberate confirmation. If original source disappears, allow only authorized parent-readable reviewer+Edit Issues suspension/closure, showing a redacted terminal receipt with source UNKNOWN; activation/allocation remain unavailable. Explain reserved terminal journal/byte capacity and ten configured-project/ten stored-record limits. No generic cleanup or cached restricted titles, IDs or content.

## Verification

Add component/integration tests in the established `tests/` layout for validation, keyboard interaction, error handling, duplicate submissions and receipt/state distinction. Run `npm run typecheck`, `npm run lint`, relevant unit tests, `npm run build`, `npm run verify` and `forge lint`.

Deploy to the authorized development site and exercise the real Jira view with browser tooling. Check narrow view, readable 200% zoom where feasible, keyboard navigation/focus, accessible names, contrast, empty/loading states and actual host navigation. Demonstrate cap 500/allocated 420; request 120 denied 40 short; new lot 60 accepted to 480; safe retry remains 480; edited source makes new 10 review-required. Seed real ledger fixtures, not hardcoded display values.

Use https://developer.atlassian.com/platform/forge/ui-kit/ and the official issue-context/project-page references for supported components. No requirement to test every browser; resolve the concrete browser/iframe risks encountered. Record screenshots from the functioning app and label any local mocked view.

## Finish

Expected files: UI components/forms/state handling, module resources, focused tests and `docs/evidence/PHASE_04.md`. Use `phase/04-product-ui`, review diff, commit and draft PR. Update UI specification, README, status, decisions and changelog.

Exit PASS requires the complete core workflow in real Jira without developer assistance, coherent accessibility/error states and no domain logic duplicated in UI. Report actual commands/results, tested commit, screenshots, real deployment, costs, defects and permission limitations. If passed, provide the full Phase 05 prompt; otherwise state the failed gate precisely.
