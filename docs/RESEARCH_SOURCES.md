# Evidence register and uncertainty

Research checked on 2 December 2026. Recent window: 3 November–2 December inclusive. Publication dates below are dates actually reported by the source, not search-engine crawl dates. A live documentation page may change after this package; verify it again at implementation or submission gates.

## Primary sources that determine the decision

| Source | Date / evidence type | What it supports | Limits |
|---|---|---|---|
| [Competition overview](https://codegeist2026.devpost.com/) | Current 2026 event | Event, prizes, categories, submission overview | Does not certify participant eligibility or completed registration |
| [Official rules](https://codegeist2026.devpost.com/rules) | Current 2026 rules | Eligibility, deadlines, judging, submission, IP/prize conditions | Actual authenticated submission form not inspected |
| [Dates](https://codegeist2026.devpost.com/details/dates) | Current event schedule | Event milestones | Rule schedule controls if inconsistency appears |
| [Resources](https://codegeist2026.devpost.com/resources) | Current event | Developer resources and demo access | A resource link is not account-level entitlement proof |
| [Gallery](https://codegeist2026.devpost.com/project-gallery) | Observed 2 Dec | Gallery not published when checked | Individual indexed entries exist; sample incomplete |
| [2025 winners](https://www.atlassian.com/blog/development/meet-the-winners-of-codegeist-2025-atlassian-williams-racing-edition) | 9 February 2026 | Named winners/categories and organizer descriptions | Does not disclose all judging deliberations |
| [Rovo judge-site clarification](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823) | 11 November 2026; staff discussion | Judge demo sites and Rovo/testing clarification | Exact app installation still requires proof |
| [Rovo versus Forge LLM billing](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666) | 3 November 2026; staff discussion | Site credits versus developer-funded LLM usage | No unlimited free AI entitlement |
| [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/) | Updated 17 November 2026 | Free allowances and metered capability pricing | Our forecast is not a usage measurement |
| [Developer Space billing](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/) | Live official policy | Payment methods, overage and account consequences | Missing card is not a hard spending cap |
| [Usage alerts](https://developer.atlassian.com/platform/forge/usage-alerts/) | Live official documentation | Usage monitoring/alerts | Alerts do not stop consumption automatically |
| [Sharing distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/) | Live official documentation | Production sharing and Marketplace-related restrictions | No installation link has yet been generated |
| [Conditional entity transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/) | Live official API | Conditional all-or-nothing app-store operations | Does not make Jira reads and Forge writes globally atomic |
| [Entity API](https://developer.atlassian.com/platform/forge/storage-reference/entities-api/) | Live official API | Typed/custom entities and supported operations | Exact manifest/SDK signatures must be verified |
| [Storage limits](https://developer.atlassian.com/platform/forge/limits-kvs-ce/) | Live official limits | Storage size/type/operation constraints | Our stricter limits are design decisions |
| [KVS API](https://developer.atlassian.com/platform/forge/storage-reference/kvs-api/) | Live official API | TTL behavior and basic storage | TTL is not a business expiry control |
| [Forge runtime](https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/) | Live official documentation | Supported Node runtime | Installed CLI/package compatibility checked separately |
| [Issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/) | Live official module | Selected contextual entry point | Actual render on target site pending |
| [Project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/) | Live official module | Selected workbench surface | UI Kit layout/routing must stay supported |
| [Rovo agent](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-agent/) | Live official module | Optional native agent/action model | Site entitlement and real action identity pending |
| [Forge shared responsibility](https://developer.atlassian.com/platform/forge/shared-responsibility-model/) | Live official security guidance | App authorization responsibility | Does not certify this unbuilt app secure |
| [Jira Free permissions](https://support.atlassian.com/jira-cloud-administration/docs/permissions-and-issue-level-security-in-free-plans/) | Live official support | Free-plan permission limitations | App reviewer list is not formal enterprise role segregation |
| [PHINIA supplier manual](https://www.phinia.com/docs/phinialibraries/central-document-hub/phinia-supplier-manual.pdf) | 3 July 2023; §11.2 | Deviation expiry, quantity and applicable-site context | A company's manual, not a universal legal standard |
| [Divgi-TTS supplier manual](https://divgi-tts.com/wp-content/uploads/2024/11/Supplier-Manual-Rev-08-Dt-09-Jul-2024.pdf) | Revision 8, 9 July 2024 | Historical supplier-quality context | Not evidence of customer adoption of our product |
| [Manufacturing Jira approval question](https://community.atlassian.com/forums/discussion/3044297/how-do-you-implement-change-management-document-approval-system-using-jira) | 13 June 2025; user question | A real spreadsheet/cross-functional approval problem | One anecdote; no prevalence estimate |
| [Trackmedium deviation module](https://www.trackmedium.com/modules/deviation/) | Live vendor description | Direct competing capability | Marketing claims not independently benchmarked |
| [Trackmedium audit article](https://www.trackmedium.com/blog/what-an-auditor-looks-for-in-deviation-management-software/) | 23 November 2026; vendor article | Recent category positioning/evidence expectations | Not an independent customer interview |
| [Forge AI toolkit](https://developer.atlassian.com/platform/forge/ai-development-toolkit/forge-ai-plugin/) | Updated 15 June 2026 | Official skill/MCP package and installation guidance | Host compatibility must be checked separately |
| [Forge skills install CLI](https://developer.atlassian.com/platform/forge/cli-reference/skills-install/) | Updated 23 November 2026 | Supported agent/scope/dry-run installation flags | No account-level ChatGPT activation implied |
| [Official Forge skills repository](https://github.com/atlassian/forge-skills) | Commit d3dfd7c, inspected 2 Dec | Source, Apache license, package and helper code | Focused review, not complete security certification |

## Additional evidence

COMPETITIVE_ANALYSIS.md contains all 33 comparator URLs and distinguishes current submissions, prior winners, native features, vendors and community needs. IDEA_PORTFOLIO.md associates each of 21 hypotheses with evidence and competing alternatives. TECHNICAL_FEASIBILITY.md and API_INTEGRATIONS.md contain exact module/API references for researched and selected integrations. BRANDING.md records fourteen initial name screens, including negative findings and collisions.

A public source saying it supports a feature is evidence of a stated capability, not proof that our installation has access. Where public demo videos, source repositories, benchmark data or judge feedback were unavailable or not fully inspected, no internal architecture or performance has been inferred as fact.

## Uncertainty ledger

| Item | Current status | Resolution gate |
|---|---|---|
| Participant legal/age/conflict declarations | General rules researched; personal declarations unverified | Phase 0 registration review |
| Actual customer demand or willingness to pay | Hypothesis, no interviews | Optional authorized user validation; do not claim traction |
| Complete current competition landscape | Indexed sample only | Recheck published gallery if available; do not copy entries |
| Trademark, repository or handle availability | Initial search only | Recheck before publication; no legal clearance claim |
| Forge authentication/deployment | CLI installed; not logged in | Secure Phase 0 live proof |
| Conditional creation/conflict semantics | Official docs support design | Real deployed concurrent test |
| Source freshness | Inherently observed, no cross-service transaction | Accurate timestamps/limitations and next-action refresh |
| Zero incremental bill | Conservative forecast | Entitlement check and measured usage; ongoing availability period |
| Rovo access | Optional site-dependent | Phase 0 entitlement check, Phase 5 actual read action |
| Forge Skills enabled state/MCP | Package saved; activation blocked by browser policy | Participant interface/recheck; web/Context7 fallback |
| Independent installation | Procedure designed, no link yet | Phase 7 fresh eligible site |
| Real app video and submission | Script/checklist only | Phases 8–9 actual recordings and confirmation |

Facts, design choices and observations are labeled separately throughout. None of the planned tests, forecasts, screenshots, deployment steps or score simulations constitute completed application evidence.
