# Decision register

Research baseline, 2 December 2026. These are selected design decisions; runtime verification is separate.

| ID | Decision | Reason / rejected alternative | Revisit condition |
|---|---|---|---|
| D01 | LotLatch is the primary idea; Restoration Receipt is fallback | Specific manufacturing coordination problem; generic evidence gates crowded | Early quantity/concurrency proof fails |
| D02 | Jira-only core | Lower installation, scope and entitlement friction | Real user demand for Confluence is validated after competition |
| D03 | UI Kit + issueContext/projectPage | Smaller native implementation and reader path | A required interaction is unsupported |
| D04 | Exact integer UNIT quantities | Avoid conversion/decimal ambiguity | Post-hackathon domain validation |
| D05 | Allocation ledger, not actual usage | No ERP/MES connection; avoid rejecting reports of real overruns | Separate actual-production reconciliation is designed |
| D06 | One part/site and one allocation per normalized lot | Coherent bounded prototype | Tested user demand for splits/multiple sites |
| D07 | Conditional Custom Entity Store updates | Prevent lost updates and double allocation | Live supported API cannot prove behavior |
| D08 | Journal in authoritative state; light summary atomically updated | Small auditable model plus low-cost list reads | Storage scale exceeds prototype |
| D09 | Ten total deviations and ten configured projects; fifty events/32 KiB; ordinary ceiling 48 events/30 KiB | Bound usage and preserve two terminal slots/2 KiB | Measured budget supports explicit revised limits |
| D10 | Source description digest with observed time | Detect source edits without paid semantic AI | Later stronger reference model required |
| D11 | No refunds/cancellation/extensions in MVP | Avoid ambiguous production semantics and limit-reset bugs | Post-hackathon compensating event design |
| D12 | Reviewer allowlist plus real Jira permissions | Free plan lacks enterprise scheme customization | A production tenant needs formal segregation |
| D13 | Native Rovo read-only optional | Useful explanation; no developer-paid LLM and no authority transfer | Entitlement absent or implementation exceeds two days |
| D14 | Skip MCP, graph and Marketplace bonuses | Preview/permission/distribution complexity; one bonus can be won | All mandatory work complete with spare buffer and proven eligibility |
| D15 | No background schedulers or triggers | Bounded on-demand use; honest freshness | Explicit notification feature is requested and budgeted |
| D16 | Core ₹0 target, no guaranteed cap claim | Usage can exceed Forge allowances | Metered pilot indicates overage risk |
| D17 | Direct CLI argv commands, no unsafe deployment helper | Reviewed helper interpolates shell inputs | Upstream fix independently reviewed |
| D18 | MIT for original app code; preserve upstream notices | Simple portfolio reuse | Ownership/licensing evidence requires a different choice |
| D19 | Reject non-ASCII lot input before uppercase conversion | Prevent Unicode case folding from creating accidental lot aliases | A fully specified international identifier policy is designed |
| D20 | Narrow terminal exception for missing original source | Permit authorized stopping/closure with current parent authority and readable restoration evidence; return redacted UNKNOWN receipt | Security test reveals leakage or an unsupported permission path |
| D21 | Both record and first project-policy creation use registry CAS | Prevent concurrent creation from exceeding independent installation bounds | A proven alternative atomic capacity mechanism replaces it |

## How to amend a decision

Record date, evidence, impact on cost/permissions/scope, affected documents and tests. Do not silently alter a completed phase's contract. Routine corrections within authorized work do not need repeated permission; paid changes, new targets or final external submissions follow the user's authorization.

## Document authority

Official rules and platform evidence control factual requirements. PRODUCT_REQUIREMENTS.md, ARCHITECTURE.md and DATA_MODEL.md define the selected design. Research appendices contain exploratory options. PHASE_STATUS.md records verified execution; a plan is not proof of completion.

