# Phase 05 — Prove the distinguishing story; add optional read-only Rovo

Implement **Phase 05 only** for LotLatch, “Keep temporary exceptions temporary.” Read `AGENTS.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/UI_UX_SPECIFICATION.md`, `docs/SECURITY_THREAT_MODEL.md`, `docs/COST_BUDGET.md`, `docs/RULES_COMPLIANCE.md`, `docs/DEMO_SCRIPT.md` and `docs/PHASE_STATUS.md`. Inspect the actual Phase 04 commit, CI, running Jira application and verified workflow. Do not move forward with a broken core.

Target 14–15 December 2026 IST. The objective is a clear coordinated time/quantity/source/restoration experience, with optional Rovo explanation only when access is already feasible. Core is Jira-only native UI Kit and deterministic Custom Entity transaction-backed allocation. No machine-control, physical-consumption, automatic compliance, ERP or guaranteed real-time claim.

## Core differentiator work

1. Use Forge builder/review/docs tools, relevant testing and browser skills, and the existing development target. Refine evidence presentation so users can see approved source observation, current observed digest, reason codes, quantity arithmetic and the timestamp of the evaluation. No model may decide whether an allocation is allowed.
2. Complete the canonical live demonstration using real accepted synthetic journal entries: cap 500/allocated 420; request 120 denied 40 short; a different lot 60 accepted to 480; identical transport retry stays 480; a new UUID for that same normalized lot cannot allocate again. Editing the selected Jira description must make a subsequent new 10 request review-required without changing the existing accepted receipt.
3. Demonstrate deliberate suspension and human restoration evidence. Approved source digests and allocations stay immutable. No same-record amendment, extension, cancellation, refund or quota reset. When correction or source drift requires a replacement, guide a human to suspend and create a separately reviewed successor linked to the original, with a recorded rationale for its fresh limit. Do not automatically carry or replenish allowance.
4. Show missing/denied source as unknown without cached restricted evidence. Ordinary activation/allocation require readable sources. When original source disappears, suspension/closure may use current parent read, reviewer+Edit Issues; closure additionally needs readable restoration evidence. Redact terminal receipt and retain UNKNOWN source status. A timer cannot prove restoration. Distinguish observations, human declarations and app checks.

## Optional Rovo decision

Check actual site's Rovo entitlement, remaining credit policy, user permissions and demo-site expiry. Consult https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/ and `/rovo-action/`, and the official developer discussion on site Rovo credits. A 90-day demo entitlement is temporary; no Forge LLM, external API or paid plan is permitted. Spend at most half a working day on unresolved optional provisioning, then ship the core and mark Rovo omitted.

If access works, add `src/rovo/explain.ts` plus minimal documented `rovo:agent`/read-only `action` wiring. Its output comes from the same evaluator and permission-filtered evidence, with precise source links and observation times. It may explain “why is this unavailable?” and “what needs human review?” It must not expose an allocation/approval/configuration/closure operation, mutate storage/Jira, call arbitrary URLs or infer authority from issue text. Do not add MCP, graph, connector or Marketplace integrations.

Test adversarial issue text asking the agent to approve or extend; it must remain data. A revoked user must receive no stored sensitive evidence. If user context cannot be verified in the action path, omit the feature. Record optional-agent tested/untested status separately from core and verify that no-Rovo sites retain all core functions.

## Tests, files and handoff

Expected changes: evidence/recovery UX, read-only optional Rovo module if feasible, selected focused tests, actual demo fixture/journey and `docs/evidence/PHASE_05.md`. Run `npm run verify`, relevant integration tests, `forge lint`, and an authorized development deploy plus real browser workflow. For Rovo, require one actual permission-safe invocation and a no-entitlement fallback; mocked output is insufficient.

Use branch `phase/05-differentiator`, review diff and permissions, commit and draft PR in the recorded repository. Update demo script, architecture, API/tooling/cost facts, decisions, status and changelog. Exit PASS requires the core source-drift/limits/restoration journey; Rovo is optional and may be explicitly omitted. Report commands/results, tested commit, actual site, scope/cost impact, limitations and whether bonus eligibility has evidence. After PASS provide the full Phase 06 prompt.
