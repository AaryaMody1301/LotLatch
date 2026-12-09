# Phase 02 deterministic engine — PASS

Completed **9 December 2026 IST**. The original 5–7 December target elapsed; actual execution falls within the revised 9–10 December forecast. **Phase 03 remains NOT STARTED.** This phase implements pure policy and command contracts, with no live integration or deployment.

## Source, review and gates

| Item | Actual evidence |
|---|---|
| Repository / branch | AaryaMody1301/LotLatch, `phase/02-domain-engine` |
| Base | User's merged Phase 01 PR #2, main `d000f33bf8c6e8c83482712232baf1344b7e5da6` (9 December); tree equals verified 997595c |
| Tested implementation | **[196486d9d52db85adf658e47982bd2ee81788097](https://github.com/AaryaMody1301/LotLatch/commit/196486d9d52db85adf658e47982bd2ee81788097)** |
| Draft review | **[PR #3](https://github.com/AaryaMody1301/LotLatch/pull/3)** against main, no merge or force push |
| Actual CI | **SUCCESS**, [Validate run 48247293681](https://github.com/AaryaMody1301/LotLatch/actions/runs/48247293681), head 196486d, 06:53:03–06:53:37 UTC / 12:23:03–12:23:37 IST; foundation job's npm ci and verify steps both completed successfully |
| Local tests | **28 domain +11 unit +3 non-live integration =42 runtime tests**, zero failed/skipped; strict negative type cases also pass |
| Domain exit | **PASS**, deterministic behavior and meaningful boundaries implemented; no unresolved semantic contradiction |
| Live/release state | No deploy/install/upgrade/seeder/browser/live test or Jira/Forge runtime call in this phase. Last verified development remains 2.2.0 from a1ba712, 8 December; not re-probed here |
| Cost | Additional purchases **₹0**; native hashing/local tests and existing standard public-runner CI; no app runtime usage generated |

The final report commit changes documentation/evidence only. Implementation, tests, lockfile, manifest and runtime wiring remain identical to the tested source above. Actual CI for the final branch head is also checked and linked in the PR before handoff. Pull-request CI checks the merge ref against the recorded main base; no queued/pending run is counted as a pass.

## Inspection and Phase 01 prerequisite

Read AGENTS, README, requirements, architecture, data model, test plan, security, rules, cost, decisions, phase status, roadmap and the complete Phase 02 prompt. Inspected actual environment/worktree/history/remote/open PRs, source, package/lockfile and manifest before policy edits. Worktree was clean at 997595c; fetch revealed the user's subsequent PR #2 merge. Re-read actual successful Phase 01 CI run 48023335093, verified merge-tree equality, and reran the original foundation verify (15 tests) successfully before changing policy.

Created the phase branch from merged main; no unrelated work replaced. Node 24.22.3/npm 11.19.1 and pinned existing tools reused. No package install, SDK/runtime upgrade, manifest/entrypoint/CI configuration change or new integration. Existing Forge builder source guidance and Cloud runtime guidance applied; no callable Forge docs MCP or additional applicable coding/debug plugin was attached. No unsafe helper executed. Authentication and protected credentials were neither needed nor read.

## Completed behavior and files

Seven new modules under `src/domain/`:

- `types.ts`: readonly envelopes, evidence/permission observations, policy/registry, receipts/summaries, precise reasons and INTERNAL commit plans.
- `validation.ts`: exact integer/identifier/lot/scope/time validation; canonical UTC; UTF8 measurement and detached immutable outputs.
- `canonicalize.ts`: bounded, strict JSON/ADF subset with sorted object keys and unchanged content/array order. Versioned native SHA-256 namespaces for descriptions, operations and reviewed envelopes; no external hash/model call.
- `evaluate.ts`: one pure allocation evaluator, injected server time and current trusted observations, all safely observable failed predicates and exact limit/allocated/remaining/request/shortfall arithmetic. Complete candidate bytes are checked during preview.
- `ledger.ts`: accepted-journal totals, UUID/lot uniqueness, monotonic revisions/time/lifecycle, frozen reviewed snapshot integrity, summary and byte/event limits.
- `registry.ts`: independent lifetime project/deviation admission, project-bound administration observations and typed optimistic conditions; closed records retain slots.
- `transitions.ts`: immutable create/review/approve/allocate/suspend/close plans, exact historical replay, semantic conflict, redacted terminal responses and explicitly justified successor records. No refund, cancellation, extension, automatic reapproval, history eviction or reset.

Five files in `tests/domain/` add synthetic fixture builders, canonicalization, policy, terminal/capacity and seeded independent-accounting cases. The import-boundary test and prior foundation/unit/integration tests remain unchanged. Data model, decisions D54–D61, test plan, README, status, changelog and roadmap are updated. No actual API adapter, product resolver, storage entity, UI workflow or demo seeder was added.

The canonical fixture uses accepted commands to create/approve a cap 500 record and allocate 420. A new 120 request is refused with 80 remaining/40 shortfall; a different 60 request reaches 480; replay stays 480; a new UUID for that lot is refused; source-description drift blocks a new 10 request. These are LOCAL accepted events and observed inputs, not fabricated live evidence.

## Commands and actual outcomes

| Command/action | Actual outcome |
|---|---|
| git status/remote/log/fetch/PR inspection | Clean saved phase branch; verified actual PR #2 merge/base/tree equality; no merge performed here |
| node --version / npm --version | 24.22.3 /11.19.1, reused |
| GitHub Phase 01 workflow query | Completed SUCCESS for head997595c, run 48023335093 |
| npm run verify, before policy changes | Exit0; original 15 tests, type/lint/build checks pass |
| Current official transaction/query/ADF reads | HTTP200; relevant restrictions/schema inspected; no app API invoked |
| npm run format | Exit0 after safe fixes; no unsafe bulk fix |
| **npm run test:domain** | **Exit0**,28 meaningful tests including boundary guard;12 seeded runs ×24 proposals =288 generated proposals plus accepted replays |
| **npm run typecheck** | **Exit0**, strict check, unchanged foundation negative type cases |
| **npm run lint** | **Exit0**,39 owned code/config files, no warnings/errors |
| **npm run verify** | **Exit0**,28 domain/11 unit/3 integration,0 failed/skipped; local backend/native-UI build included |
| CI npm ci + npm run verify | **SUCCESS**, actual independent Ubuntu run48247293681 at 196486d, including both steps; unchanged SHA-pinned least-privilege workflow |
| git diff --check / staged source review | Exit0; only domain/tests/docs changes; no manifest/package/lock/normal-runtime/CI change |
| Project-only high-signal token/private-key scan |103 candidate files at implementation review and 104 at final report review, no matches; no secret values printed. Limited scan, not a full audit |
| Commit / non-forced push / draft PR | Succeeded; exact implementation and review linked above |
| forge lint / deploy / live suite / browser / Jira writes | **Not run**, outside the pure-phase change; no such pass claimed |

Early checks caught malformed supported attributes being accepted, a missing import, a missing timestamp guard, and a synthetic reviewer-policy mismatch. Implementation/fixtures were corrected while preserving assertions. Frozen snapshots now reject cap/date/source/label changes. Parser/type/lint errors during editing were resolved before the tested commit and successful CI; no failed assertion was removed to hide a defect.

## Semantics resolved and adapter obligations

The complete contracts are in [DATA_MODEL.md](../DATA_MODEL.md). Choices are explicit:

1. **Authority is an input observation, not an authentication claim.** Context must come from trusted server actor, actual current parent/source reads, Edit Issues and current policy. Pure tests cannot establish those Jira facts. All replays check current required observations before returning historical data. Review/approval/terminal actions require current reviewer membership; configuration binds administrator permission to the actual project.
2. **Source v1 is deliberately conservative.** Supported doc/paragraph/heading/text/list/blockquote/code/rule/break/table nodes and selected text marks preserve all accepted text/order/attrs. Unknown/malformed/empty/non-JSON/sparse/accessor/cyclic or over-budget data is SOURCE_UNAVAILABLE. Some valid richer ADF is unsupported, not implicitly approved. Limits:64 KiB canonical JSON,32 nesting depth,20,000 visited values. The official schema informed the supported attributes; no third-party schema/code was vendored.
3. **A historical success is distinct from new eligibility.** Same UUID/semantics returns the original receipt, even with changed expectedRevision/retryCount. Allocation replay separately exposes current evaluation. Changed semantic input conflicts, and a new UUID for an allocated normalized lot cannot add units. Missing current authority yields no receipt or private arithmetic.
4. **Approval freezes a snapshot.** Part/site normalization follows the exact ASCII lot sequence with a64-character bound. Times canonicalize to UTC milliseconds; explicit equivalent offsets accepted, invalid dates/unknown zone/precision rejected. Advance approval is allowed; new expired approval is refused. No automatic drift reapproval or active-envelope edits. Successors need a stopped, currently readable predecessor under the same parent/project/source and explicit new human-justified limits; no automatic balance carry.
5. **Plans stay internal.** `Transition.commit`, registry reservation and configuration results contain private storage metadata. Never return those objects wholesale. Only `Transition.response` is a receipt transport value; a configuration API must construct its own authorized policy DTO. Source-unavailable terminal responses omit source identity/digest, quantity/history and restoration payload. Closure/replay still requires readable restoration evidence. The original record's approved evidence/history remains preserved internally.
6. **Capacity is enforced on the actual serialized candidate.** Ordinary <=48 events/30 KiB; terminal increments <=1 KiB each; total<=50 events/32 KiB; summary<=1 KiB. UTF8 and JSON escaping both count. Long terminal inputs may be rejected rather than truncated. Count/byte controls and ten-record/ten-project lifetime slots are separate from a platform spending cap.
7. **Atomic persistence remains Phase 03.** Record/summary writes, registry admission and policy-version checks must commit in one supported conditional transaction. Two local plans sharing a revision demonstrate the contract only. Use distinct physical keys, typed revision predicates, strict reads, bounded reread/reauthorization/re-evaluation retries and current SDK signatures. Jira reads and Forge commits still have a cross-service freshness boundary.

## Cost, security and limitations

**Zero Jira/Forge/AI runtime calls and zero additional purchases** in Phase 02. Public documentation and GitHub APIs/CI were used as development tools. No dependency/lockfile/manifest/scope/CI change, paid model, external host/database, background work, telemetry or new integration. Standard public-repository runner usage remains on the verified free basis; no cache/artifact storage/deployment secrets added.

The last actual app cost observation remains8 December ($0 charges/forecast with meter delay/rounding), not a new invoice or measurement. The existing January billing-continuity warning and dated two-moderate dependency findings/scanner gaps remain. No new full security audit or CLI-tree audit/Gitleaks/Semgrep run is claimed. Synthetic tests/log output contain no customer data, real user credential or issue description. Original MIT/third-party notices preserved.

Last verified deployment/install: development 2.2.0, app 400d2e6b-d33d-46a2-8864-6c7850abfd2a, environment f0bc6d98-81ad-4fe2-9087-cc6077114f9d, installation dd2cf62c-3216-4429-9a64-c98c585aad80 on aaryamody0113.atlassian.net (8 December). No new deployment/install proof is claimed. The engine is not exposed through runtime entrypoints yet. Live source authorization, atomic store/registry enforcement, genuine permission revocation/lost acknowledgement, demo seeding and UI remain later gates.

**No access/authorization blocker or unresolved semantic contradiction remains for Phase 02. Exit PASS.** Phase 03 is unstarted; its saved complete prompt is handed off with the roadmap's revised 11–13 December forecast. The saved prompt's root `PHASE_STATUS.md` reference means the actual `docs/PHASE_STATUS.md` file.

## Official references

Read 9 December2026:

- [Custom Entity transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/): all-or-nothing conditions,25 operations, unique keys,4 MB payload.
- [Query/type restrictions](https://developer.atlassian.com/platform/forge/storage-reference/entities-api-query/): only typed fields can be filtered; `any` is not a revision predicate.
- [Official ADF schema](https://go.atlassian.com/adf-json-schema), actual redirect to https://unpkg.com/@atlaskit/adf-schema@57.7.83/dist/json-schema/v1/full.json; used for supported shapes, no dependency installation.
- [Applied existing-app builder guidance](https://github.com/atlassian/forge-skills/blob/d3dfd7c428d85c4f899d5262ccec739a8e13a86e/skills/forge-app-builder/references/extend-existing-app.md). A speculative custom-entities URL returned 404 and supplied no assumption; the two requested official pages succeeded.

Final receipt review removes the revision from unknown-source transport receipts to avoid exposing a history count. Exact-field tests now enforce the smaller DTO. All required local checks and actual updated-head CI pass again (28 domain/42 total). The final receipt exposes no revision or other history counter; the exact-field test enforces the minimal DTO. Earlier implementation 6bc9e19/CI 48246065418 also passed before this final hardening.
