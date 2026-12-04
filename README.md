# LotLatch — Codegeist 2026 research and AI execution package

**Research date:** 2 December 2026. **Execution update:** 4 December 2026, IST. **Phase 00 PASS:** real Forge development deployment/installation, Jira Free access, conditional transactions, deduplication and browser recovery verified. Current runtime is **2.1.0**; Phase 01 remains **NOT STARTED**. See the [full report](docs/evidence/PHASE_00.md) and [status](docs/PHASE_STATUS.md).

**Product:** LotLatch  
**Tagline:** Keep temporary exceptions temporary.  
**Pitch:** A Jira app that checks proposed lot allocations against the remaining quantity, time, part/site scope and observed specification revision of a temporary manufacturing deviation.

## Decision

Phase 0 development feasibility is proven. The current app is a guarded synthetic proof, while the full product workflow below remains planned. The primary category is Apps for Specialized Industries (manufacturing); read-only Rovo remains optional and unimplemented. No enterprise validation, winning outcome or unconditional free hosting is promised.

Aarya's manufacturing-company analytics background is relevant domain context. No employer data, drawings, customer information or proprietary workflow is included.

## Read in this order

1. [Research decision](docs/RESEARCH.md).
2. [Competitive analysis](docs/COMPETITIVE_ANALYSIS.md), [idea portfolio](docs/IDEA_PORTFOLIO.md), and [independent challenge](docs/INDEPENDENT_REVIEW.md).
3. [Product requirements](docs/PRODUCT_REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [data model](docs/DATA_MODEL.md), and [interface specification](docs/UI_UX_SPECIFICATION.md).
4. [Cost budget](docs/COST_BUDGET.md), [rules](docs/RULES_COMPLIANCE.md), and [tools/readiness](docs/TOOLING_AND_SKILLS.md).
5. [AI operating guide](AGENTS.md), [roadmap](docs/IMPLEMENTATION_ROADMAP.md), and [current phase status](docs/PHASE_STATUS.md).
6. Run the complete [Phase 0 prompt](prompts/PHASE_00.md) only when starting the build. Each later phase has its own complete prompt.

The research notebook records explored options. The product requirements, architecture, data model, and decisions log define the selected scope. If an exploratory note differs, follow the selected scope and document the resolution. Verified official rules outrank all planning documents.

## Boundaries that must survive implementation

- Allocations are prospective declarations recorded by users, not measured factory production.
- The app can refuse its own allocation operation; it cannot stop Jira transitions or machinery.
- Remaining allowance uses exact integer units; concurrent writes and retries must not double allocate.
- Jira evidence reads and Forge storage writes are not one cross-service transaction. Every decision carries its observed source digest and time.
- Expiry stops further allocations; human-recorded restoration evidence supports closure.
- No external model API, external host/database, Forge LLM, Containers, polling or background scheduler is required.
- Rovo is optional and uses the installing site's entitlement. The base workflow must run without Rovo.
- Ten total deviations and ten configured projects per installation, fifty accepted events and 32 KiB per authoritative record are deliberate prototype limits. Ordinary mutations stop at 48 events/30 KiB to preserve terminal capacity.
- Existing accepted allocations cannot be refunded, edited or silently erased in the MVP. No automatic extension or reauthorization.

## Dates and execution status

The official deadline is **23 December 2026, 01:30 IST**. Our target is **20 December, 18:00 IST**, a 55.5-hour buffer. Judging ends **4 February 2027, 06:30 IST**; plan to keep the app available through the expected **15 February** announcement.

The connected [repository](https://github.com/AaryaMody1301/LotLatch) was initially empty. Branch `phase/00-foundation` now contains the official registered app, real `manifest.yml`, root package/lockfile, `src/` proof and `tests/` harness. Development **2.1.0** is deployed and installed on the owned Jira Free site. Live evidence proves one concurrent 60-unit acceptance against 100, stored total 60/revision 1/one event, immutable replay, conflicting duplicates, actual stale/notExists rejection and one real offline/reconnect retry. [Draft PR #1](https://github.com/AaryaMody1301/LotLatch/pull/1) remains unmerged.

From the repository root, `npm run verify` runs strict TypeScript and nine local model tests. The [current runbook](proof/phase00/README.md) documents the existing Forge CLI/login and live controls. The fixed fixture is already used; preserve it rather than reset it to repeat the creation race. Product evaluator, source pinning, approval/restoration, CI, production sharing, demo video and submission are future phases.

Observed Forge charges/forecast/next estimate are $0, with no payment method. Meter lag/rounding and an unresolved January billing notice are recorded in [COST_BUDGET.md](docs/COST_BUDGET.md); recheck continuity before January/judge access. Phase 00 closed on 4 December after the connection interruption; subsequent target dates remain conditional.

The package includes a proposed MIT license for original project code. Third-party components retain their own licenses. Final release evidence must identify the actual tested commit, app version and installation.

