# Phase 06 — Remove LotLatch's release-blocking defects

Execute **Phase 06 only**: focused quality, security and cost verification of the implemented LotLatch application. Read `AGENTS.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/SECURITY_THREAT_MODEL.md`, `docs/TEST_PLAN.md`, `docs/COST_BUDGET.md`, `docs/RULES_COMPLIANCE.md` and `docs/PHASE_STATUS.md`. Inspect current code/manifest/dependencies, actual prior commits, CI and live evidence. Record the exact review commit.

Target 16–17 December 2026 IST. Freeze optional features. LotLatch allocates a proposed lot's authorized allowance; no physical-consumption tracking, factory blocking or compliance certification. Rovo, if present, must be optional/read-only. This prompt authorizes corrections within the reviewed app, controlled tests on the owned development site and a draft PR. No paid scanners, broad destructive tests, unsolicited messaging or production-target load testing.

## Review and fixes

1. Use installed Forge app review/security/cost skills and relevant debugging/CI/browser tools. Read applicable instructions. Review source and runtime behavior; scanner counts alone are insufficient. Run free authorized static checks, dependency audit and secret scan where available. Security helpers' binary downloads require intact pinned checksums; report skipped/not-run tools as gaps. Do not execute vulnerable scanner fixture apps or use Snyk/premium requirements.
2. Trace resolver/action payload→Jira/store/return. Verify trusted actor, asUser access, reviewer configuration and no cached evidence leak. Activation/allocation need readable parent/source. Missing original source permits terminal actions only with parent read, reviewer+Edit Issues and readable restoration evidence for closure; receipts remain redacted/UNKNOWN. A hidden button is not authorization. No denied-asUser-to-asApp fallback.
3. Inspect atomic record/summary updates, with summary ≤1 KiB, against record/policy revisions. Registry CAS caps total deviations at ten and separately configured project policies at ten, including concurrent first creation. Closed records retain slots. Fifty events/32 KiB overall; ordinary state ≤30 KiB leaves 2 KiB and two terminal slots, with terminal increments ≤1 KiB. No lost receipts, history pruning or unconditional-write fallback.
4. Recheck quantities ≤1,000,000, exact scope, start-inclusive/expiry-exclusive interval, canonical source drift and deduplication. Lot normalization must trim → reject non-ASCII → uppercase ASCII → validate initial alphanumeric/rest `A-Z0-9._-`, length 1–40; test `ß`. Same UUID replays only identical semantics; new UUID cannot reallocate a lot. No split/cancel/refund/amend/extend/source reapproval.
5. Test failure recovery: API 429/timeout/401/403/404, partial demo setup, response lost after commit, concurrent requests/creation, expired source observation, revoked permissions and storage failure. Bound retries and honor Retry-After. Never retry a non-idempotent Jira create blindly. Do not claim atomicity across Jira reads and Forge commits.
6. Measure representative real usage and latency with small controlled runs. Compare compute, bytes read/written, logs and stored size against `COST_BUDGET.md`. No full-tenant scans, polling loops or scheduled work without explicit justified design. Confirm no Forge LLM/container or external paid dependency was introduced.

## Evidence required

Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run test:domain`, `npm run test:unit`, `npm run test:integration`, `npm run build`, `npm run verify` and `forge lint` as applicable. Run the established live concurrency proof after relevant store changes: 60 + 60 against 100 yields one acceptance; identical retry leaves totals unchanged. Exercise the real canonical 420/500 flow and source edit in Jira browser.

Use official current docs for disputed behavior: Custom Entity transactions, Forge shared responsibility/limits, Jira rate limits, Forge pricing and Rovo entitlement. Simulate faults locally rather than deliberately exhausting live quotas. Distinguish mocked, live, static-reviewed and not-tested outcomes; Free-site permission gaps remain explicit.

## Deliver and exit

Expected deliverables: narrowly scoped fixes/tests, sanitized `docs/evidence/PHASE_06.md`, updated threat model/test plan/cost budget and a ranked residual-risk register. Use `phase/06-quality`, review diffs, commit/draft PR and rerun only the checks affected by fixes plus required release gate. Preserve the final tested commit.

Exit PASS requires no known release-blocking authorization, accounting, cap, source-freshness or install failure; passing relevant checks; and explicit noncritical limitations. Pending external proof is BLOCKED, not “all tests passed.” Report findings, resolutions, tools/versions/status, actual commands/results, costs, live evidence and remaining risks. Update decisions/status/changelog; after PASS provide the full Phase 07 prompt.
