# LotLatch — Codegeist 2026 research and AI execution package

**Research date:** 2 December 2026, Asia/Kolkata. **Execution update:** 3 December 2026. Forge CLI and matching browser identity are verified. Phase 00 remains **BLOCKED** on the prepared Developer Space's usage-charge consent, Jira site's HTTP 503 connection failure and real platform proof. Local proof preparation exists; no registered/deployed/installed app is claimed. See [Phase 00 evidence](docs/evidence/PHASE_00.md).

**Product:** LotLatch  
**Tagline:** Keep temporary exceptions temporary.  
**Pitch:** A Jira app that checks proposed lot allocations against the remaining quantity, time, part/site scope and observed specification revision of a temporary manufacturing deviation.

## Decision

Proceed to Phase 0 proof work. The primary category is Apps for Specialized Industries (manufacturing). The only planned optional bonus is Best Agents, using a read-only native Rovo agent. There is no promise of winning, enterprise validation or unconditional free hosting.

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

The connected [AaryaMody1301/LotLatch repository](https://github.com/AaryaMody1301/LotLatch) was verified empty on 3 December, then used for the research baseline and `phase/00-foundation` proof preparation. The [isolated proof](proof/phase00/README.md) is not a registered application. Forge app identity, deployment, installation, live API/transaction proof, demo video and Devpost submission remain unestablished. Local tooling and mock tests do not make Phase 0 complete.

The package includes a proposed MIT license for original project code. Third-party components retain their own licenses. Final release evidence must identify the actual tested commit, app version and installation.

