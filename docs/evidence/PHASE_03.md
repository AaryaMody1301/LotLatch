# Phase 03 — implementation and live verification in progress

Started 9 December 2026 IST on `phase/03-live-integration`, base `088c884f10764e853a3407f3bbf28779d491485c` (user merged Phase02 PR #3). Base tree equals the verified Phase02 final head1cb3031; actual CI48247656753 was re-read as SUCCESS and the original42-test verify passed before edits. No production deployment or later-phase work is authorized here.

## Implemented, not yet a live pass

Direct asUser Jira gateway, strict identifiers, selected description hashing, bounded GET retries/Retry-After; trusted runtime actor/installation and fresh Jira permissions; server-owned reviewer policy; strict CES reads and atomic record/summary/policy/registry revision checks. Three conflict attempts maximum, with current authorization/evidence/time re-evaluation. Unknown commit outcome retains the UUID and returns OUTCOME_UNKNOWN, never an assumed receipt.

Explicit view/list/configure/create/review/preview/approve/allocate/suspend/close resolvers use the Phase02 engine. Ordinary reads/replays require source visibility; closure history also requires restoration visibility. Terminal source-unavailable results transport only the minimal UNKNOWN receipt. Internal commit plans and registries are never normal API outputs.

Four-Task synthetic seeder is restricted to the established DEVELOPMENT operator/project and actual admin/Create Issues permissions. It records intent before each single-attempt Jira POST, reconciles uncertain creation by bounded marker discovery plus direct read, and records all assigned IDs/UUIDs and progress. CREATE/APPROVE/420 are actual service commands. Replaying approval after lost seed progress uses the original accepted digest. No delete/reset endpoint.

The native UI is a development verification harness, not Phase04 product UX. It invokes normal resolvers for races/replay/drift/terminal/cap checks. A single fixed real allocation may hold its accepted acknowledgement for up to5 seconds to permit actual browser interruption; it never fabricates a failure. Network outcome must be observed before claiming recovery. The ten lifetime record slots are deliberately consumed by the cap proof, including closed fixtures; no silent reset follows.

The finite `lotlatch-control` namespace tests the real CES transaction/policy-admission pattern using **synthetic project/admin observations**, separate from product authority. It creates no extra Jira projects and does not prove ten real project administration grants. Actual KAN configuration uses direct project identity and current asUser administration. Permission-revocation/second-person limitations must remain explicit on Jira Free.

## Current local evidence

28 pure domain +11 unit +13 non-live integration tests pass (52 total), strict typecheck/lint/build pass during implementation. Added meaningful SDK-serialization/atomic rollback, conflict refresh/bounds, unknown acknowledgement/replay, visibility/redaction, reviewer/admin, closed-slot admission race, policy-version race, Jira failure/rate-limit and resumable seeder tests. These adapter results are MOCKED, not platform proof. Full final verify and CI will be recorded at the tested source commit.

Forge lint currently reports zero errors/warnings and one `MAJOR_VERSION_RULE` approval because write:jira-work is added. This scope is justified only by synthetic POST issue/PUT description; read:jira-work covers direct issues/project/permissions/create metadata/enhanced search. No additional user/administration scope, egress, SQL, web trigger or scheduler. Actual development major upgrade/install/index results remain pending.

Registered identity and preserved Phase00 entities remain unchanged. Node24/npm/CLI16/SDK2.1.3 and the committed lockfile are reused; no package upgrade/new installation. No callable Forge documentation MCP was attached. Saved Forge builder guidance, current official REST/transaction/entity/query/context/shared responsibility/rate-limit/CLI/pricing pages and installed declarations were used. Direct CLI argument arrays only; upstream unsafe deployment helper not executed.

**Exit: IN PROGRESS.** Deployment, native asUser workflow, real transaction controls/recovery, cost capture, final commit/CI and draft PR are not yet claimed. Phase04 remains NOT STARTED.
