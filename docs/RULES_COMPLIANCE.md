# Codegeist 2026 — rules and compliance map

**Observed: 2 December 2026, IST.** Sources are the organizer's official pages and Atlassian's own documentation. This is a planning map, not evidence that Aarya has registered, installed an app, agreed to the final declaration or submitted an entry. The authenticated submission form and account-specific settings have not been inspected.

## 1. Verified event and dates

The 2026 event is real and open at the research date. [Official event](https://codegeist2026.devpost.com/) · [Official rules](https://codegeist2026.devpost.com/rules) · [Schedule](https://codegeist2026.devpost.com/details/dates).

| Event milestone | Organizer's Pacific time | Converted India time |
|---|---|---|
| Registration/submission opening in rules | 27 October 2026, 09:00 PDT | **27 October 2026, 21:30 IST** |
| Registration/submission deadline | 22 December 2026, 12:00 PST | **23 December 2026, 01:30 IST** |
| Judging begins | 5 January 2027, 13:00 PST | **6 January 2027, 02:30 IST** |
| Judging ends | 3 February 2027, 17:00 PST | **4 February 2027, 06:30 IST** |
| Expected winner announcement | Around 15 February 2027, 09:00 PST | **Around 15 February 2027, 22:30 IST** |

The schedule showed a 09:15 opening while the rules specify 09:00. The rules prevail. This does not affect the current deadline. Daylight saving differs between the October opening and December deadline, so do not apply one fixed Pacific offset to every date.

**Our submission target:** 20 December 2026 at 18:00 IST, leaving 55.5 hours. **Our availability target:** through the expected 15 February announcement. These are operating buffers, not extra organizer requirements.

## 2. Eligibility and ownership conditions

The rules allow eligible adult individuals; India is not among the listed excluded territories. Professionals are not excluded merely for being employed. Eligibility still depends on sanctions/legal restrictions, sponsor/judge relationships, household/affiliate conflicts and prohibited preferential project support. No entry payment is required. [Rules §§3–4](https://codegeist2026.devpost.com/rules)

**Aarya's action:** enter as the sole participant if those conditions are met. Check actual residence, legal age, employer ownership and conflict disclosures against the full rules. Do not convert profile fit into a claim that organizers have approved the entrant. Devpost registration must be confirmed from the actual signed-in account.

New work or eligible Forge updates/rebuilds after the opening are permitted. Third-party material needs authorization; open-source use needs license compliance and meaningful enhancement. Ownership remains with the entrant, with judging and promotional permissions granted to organizers. Post-deadline submission edits are restricted. [Rules §§4–7](https://codegeist2026.devpost.com/rules)

**Our evidence policy:** preserve dated commits, dependency notices, asset provenance and human review of generated code. Use synthetic data. Do not copy competitor code, screenshots, distinctive text or employer documents. The planned MIT license applies only to original work we can license; retain upstream notices and obligations. A public repository is a design/portfolio choice, not a universal requirement established by the reviewed public rules.

## 3. Categories and prizes

The main categories are **Apps for Software Teams**, **Apps for Business Teams**, and **Apps for Specialized Industries**. LotLatch selects **Apps for Specialized Industries — manufacturing**. The organizer may reassign categories. [Official event](https://codegeist2026.devpost.com/)

| Cash award | Winners | Amount per winner | Cash subtotal |
|---|---:|---:|---:|
| First place | 3, one per main category | $15,000 | $45,000 |
| Second place | 3, one per main category | $8,000 | $24,000 |
| Third place | 3, one per main category | $5,000 | $15,000 |
| Four bonus categories | 6 per category, 24 total | $1,500 | $36,000 |
| **Advertised cash pool** | | | **$120,000** |

First-place extras include two Team 2027 AMER tickets per winning team; travel is excluded. Participation swag is limited to the first 300 eligible entrants, subject to the published limits and availability. One submission can win at most **one grand prize and one bonus**. Prize verification and recipient obligations still apply. [Official prize section](https://codegeist2026.devpost.com/), [rules §8](https://codegeist2026.devpost.com/rules)

These are potential awards, not project revenue assumptions. No recommendation in this package assigns a winning probability.

## 4. Technology, deliverables and judging

The entry needs a working Forge app integrated with an eligible Atlassian capability, independent judge installation access, configuration instructions, an explanation and category/bonus selection. A public YouTube demonstration is required; keep it under five minutes. English materials or translations are required. The app must behave as depicted. [Official requirements](https://codegeist2026.devpost.com/), [rules §4](https://codegeist2026.devpost.com/rules)

### Compliance matrix

“Verified” below refers to the observed published rule, not the entrant's compliance or completion. Dated execution evidence below covers the installed release. Entry and media checks remain separate.

| Rule | Official source | Requirement | Mandatory or optional | Proposed compliance method | Verification status |
|---|---|---|---|---|---|
| Eligibility | [Rules §3](https://codegeist2026.devpost.com/rules) | Eligible adult; permitted residence; no listed conflict/exclusion | Mandatory | Sole entrant checks actual age/residence, employer and affiliations | Rule verified; personal declarations/account uninspected |
| Entry fee | [Rules opening](https://codegeist2026.devpost.com/rules) | No purchase/payment necessary | No fee required | Free Devpost entry; separate usage budget | Rule verified; registration pending |
| Submission timing | [Rules §1](https://codegeist2026.devpost.com/rules), [dates](https://codegeist2026.devpost.com/details/dates) | Complete by 23 December 2026, 01:30 IST | Mandatory | Target 20 December, 18:00 IST; retain actual confirmation | Deadline verified; submission pending |
| Forge platform | [Rules §4](https://codegeist2026.devpost.com/rules) | Working Forge application | Mandatory | Actual supported manifest, deployment and installed modules | [Production 2.0.0](DEPLOYMENT_GUIDE.md) |
| Atlassian integration | [Requirements](https://codegeist2026.devpost.com/) | Integrate an eligible product/capability | Mandatory | Jira issueContext/projectPage, user-scoped APIs and Forge storage | [Both native Jira modules verified](evidence/PHASE_07.md) |
| New/rebuilt code | [Rules §4](https://codegeist2026.devpost.com/rules) | Eligible new work or Forge update/rebuild after opening | Mandatory | Dated source history; identify reused foundations | Dated implementation history available for final review |
| Ownership/IP | [Rules §§4,7](https://codegeist2026.devpost.com/rules) | Rights to original/reused assets; licenses; organizer permissions | Mandatory | Provenance/license inventory, synthetic data, human review | Policy planned; final rights review pending |
| AI/source disclosure | [Rules §4](https://codegeist2026.devpost.com/rules) | No express AI ban/public-source mandate found; rights still apply; obey actual form | Rights mandatory; form-specific fields uninspected | Truthful assistance note, inspect every final field, clean source access as required | Public rules reviewed; authenticated form pending |
| Demonstration video | [Submission requirements](https://codegeist2026.devpost.com/), [rules §4](https://codegeist2026.devpost.com/rules) | Public YouTube demonstration; under-five-minute guidance | Video/public access mandatory; use 4:15 target | Record actual installed release; verify clean-viewer playback | Entrant confirmed Public visibility and signed-out playback. Uploaded footage awaits review. |
| English | [Rules §4](https://codegeist2026.devpost.com/rules) | English materials or supplied translation | Mandatory | English UI guide, text, narration/captions | English review assets prepared |
| Sharing link | [Rules §4](https://codegeist2026.devpost.com/rules), [Forge sharing](https://developer.atlassian.com/platform/forge/distribute-your-apps/) | Working independent installation access | Mandatory | Production Sharing; no Marketplace/licensing conflict | [Jira installer used on a second site](JUDGE_INSTALLATION_GUIDE.md) |
| Setup instructions | [Submission requirements](https://codegeist2026.devpost.com/) | All configuration/integration steps supplied | Mandatory | Complete `JUDGE_INSTALLATION_GUIDE.md` from fresh-site test | Verified in a new Kanban project |
| Functional truth | [Rules §4](https://codegeist2026.devpost.com/rules) | App functions as described/demonstrated | Mandatory | Claim-to-test evidence; exclude unbuilt optional features | [Real synthetic workflow](evidence/PHASE_07.md), single administrator |
| Judging availability | [Rules §§1,4](https://codegeist2026.devpost.com/rules), [dates](https://codegeist2026.devpost.com/details/dates) | Working project accessible for judging | Mandatory access; 15 February retention is our buffer | Maintain tested release/link through expected announcement | Sharing active on 14 December. Recheck before January and judging. |
| Five judging criteria | [Official criteria](https://codegeist2026.devpost.com/) | Five dimensions, 20% each | Evaluation basis | Evidence map in `JUDGING_EVIDENCE.md` | Criteria verified; product evidence pending |
| Main category | [Requirements](https://codegeist2026.devpost.com/) | Select fitting category | Mandatory | Apps for Specialized Industries/manufacturing | Drafted. Authenticated form selection pending |
| Best Agents bonus | [Bonus update](https://codegeist2026.devpost.com/updates/47933-24-bonus-prizes-is-your-app-eligible) | Eligible agent/module and supporting evidence | Optional | Omitted in Phase 05 | No eligibility evidence or claim |
| Atlassian MCP bonus | [Rules §4](https://codegeist2026.devpost.com/rules), [resources](https://codegeist2026.devpost.com/resources) | Tools through qualifying `rovo:mcp` route | Optional | Omit from frozen scope | Intentionally not pursued |
| Teamwork Graph bonus | [Bonus update](https://codegeist2026.devpost.com/updates/47933-24-bonus-prizes-is-your-app-eligible) | Real graph ingestion/API integration | Optional | Omit from frozen scope | Intentionally not pursued |
| Marketplace bonus | [Rules §4](https://codegeist2026.devpost.com/rules), [resources](https://codegeist2026.devpost.com/resources) | Listing or submitted-review ticket | Optional | Omit; protect normal sharing route | Intentionally not pursued |
| Multiple-prize limit | [Rules §8](https://codegeist2026.devpost.com/rules) | At most one grand and one bonus per submission | Mandatory limit | One main category; one conditional bonus | Rule verified |
| Post-deadline changes | [Rules §5](https://codegeist2026.devpost.com/rules) | Submission edits restricted; permitted changes limited | Mandatory | Tag release; check organizer permission before substantive changes | Future change-control procedure |
| Rule updates | [Rules §11](https://codegeist2026.devpost.com/rules) | Current official rules control discrepancies/changes | Mandatory | Reopen rules/updates and actual form before final action | 2 December review complete; final recheck pending |

Judging first checks viability, then applies five equally weighted criteria: **Technological Implementation, Design, Potential Impact, Innovation/Idea and Presentation**. Each is 20% in the organizer overview. `JUDGING_EVIDENCE.md` maps our intended proof to them. [Official criteria](https://codegeist2026.devpost.com/), [rules §6](https://codegeist2026.devpost.com/rules)

Our 76/100 concept score is an internal comparison assuming competent execution. It is not a judge score, implemented-product assessment, or 76% chance of winning.

## 5. AI assistance and source disclosure

No express AI-coding prohibition or universal public-source mandate was found in the reviewed rules. This does not waive ownership, originality or truthful-description obligations. [Official rules](https://codegeist2026.devpost.com/rules)

**Our policy:** use ChatGPT for research, design, code generation and review, and accurately disclose assistance whenever the actual form asks. Maintain a short assistance/provenance note rather than claiming every line was typed unaided. Inspect generated code and licenses before release. Do not invent an organizer exemption or a mandatory disclosure field that has not been observed. At the submission phase, inspect every actual field and comply with any applicable additional instruction.

The organizer now states explicitly that Forge LLM is optional, is not enabled merely by installing the CLI, and receives **no Codegeist-provided usage credits**. The chosen core has no Forge LLM calls. [Official event, bonus notes](https://codegeist2026.devpost.com/)

## 6. Bonus decision

The official bonus resources and update describe four routes. A working implementation and supporting explanation are necessary; naming a technology in a README is not integration evidence. [Organizer resources](https://codegeist2026.devpost.com/resources), [bonus announcement](https://codegeist2026.devpost.com/updates/47933-24-bonus-prizes-is-your-app-eligible)

| Bonus | Published qualifying route, abbreviated | Frozen scope decision |
|---|---|---|
| Best Agents — Rovo/Assignable agents | Eligible Forge agent/connector or reusable skill/action modules | **Omitted.** The site credit balance and a permission-safe invocation were unverified. |
| Best app with Atlassian MCP | Tools exposed via `rovo:mcp` | Omit |
| Best apps with Teamwork Graph integration | Data ingestion and/or API consumption | Omit |
| Best Marketplace published app | Published listing or submitted-listing review ticket | Omit |

The native workflow ran without Rovo. No agent, model output or bonus is represented in the [evidence](evidence/PHASE_05.md). Site credits depend on the installing site. See [Rovo licensing](https://www.atlassian.com/licensing/rovo) and the [Atlassian billing clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666).

Skipping three bonuses is a product/schedule decision. It avoids distributing an unfinished integration merely to claim category eligibility.

## 7. Installation, cost and availability

Normal Forge **Sharing** provides the intended installation route. Organization-only sharing does not satisfy our external-judge access goal. Marketplace submission/licensing can disable this route, so no Marketplace path is included. [Forge distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/)

Atlassian states that judges' demo sites include Rovo and that installation links are site-independent. This does not prove our future release installs correctly; the fresh-site test remains mandatory. [Official Atlassian clarification](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823)

Entry is free. Operating the app at ₹0 is conditional on actual usage staying inside Forge allowances. A missing payment method is not a hard spending cap, and overage can lead to debt and suspension. The bounded architecture and `COST_BUDGET.md` address this separate concern. [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/), [billing policy](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/)

## 8. Change control and unresolved account facts

Reopen the rules, schedule, organizer updates and actual form before submitting. Official rules govern conflicts and may change. Preserve the submitted commit/version and avoid substantive post-deadline changes without an applicable organizer permission. [Rules §§5,11](https://codegeist2026.devpost.com/rules)

Open checks include registration, the exact submission form, eligibility and rights declarations, the contents of the published video, service continuity and final submission confirmation. See the [January billing warning](COST_BUDGET.md#phase-07-continuity-check).

## Source register

All URLs above were observed on **2 December 2026**. The event/rules were reopened while completing this document. Pricing was marked updated 17 November 2026; distribution updated 30 October 2026; the organizer's bonus update was observed as 24 November 2026. See `RESEARCH_SOURCES.md` for the broader research register. An observed source date is not a guarantee that it cannot change before submission.

## Phase 07 schedule recheck

On 14 December 2026, retrieved the [official rules](https://codegeist2026.devpost.com/rules) and [schedule](https://codegeist2026.devpost.com/details/dates) over HTTPS. The rules still give 22 December 2026 noon Pacific for submission and 5 January 2027 at 13:00 through 3 February at 17:00 Pacific for judging. In India, submission closes **23 December at 01:30 IST** and judging runs **6 January at 02:30 through 4 February at 06:30 IST**. Preserve access through the expected 15 February announcement. These dates supersede no prior deadline.

The [Phase 07 evidence](evidence/PHASE_07.md) supersedes the original planning matrix for deployment and access. On 14 December the generated link installed the production app into a separate Jira site with empty storage. The same administrator used both sites. There was no developer setup in the judge workflow. No submission, Marketplace listing or bonus claim was made.

## Phase 08 · 15 December 2026

The [rules](https://codegeist2026.devpost.com/rules), [overview](https://codegeist2026.devpost.com/), [schedule](https://codegeist2026.devpost.com/details/dates) and [demo guidance](https://codegeist2026.devpost.com/updates/47934-lights-camera-context-tips-for-your-demo-video) still call for working app footage, a public YouTube URL, installation access and instructions, an explanation of functionality and technology, category and applicable bonus details. Use English, permitted material and a duration under five minutes. The deadline and judging dates above are unchanged.

The [draft](SUBMISSION_DRAFT.md) covers the published prompts, including the manufacturing audience. The [media review](evidence/PHASE_08.md) records which requirements are still open. Public access was confirmed by the entrant. The entrant supplied the project, media, installation, technology, track, bonus and survey prompts. The release qualifies for consideration under Apps for Specialized Industries through its manufacturing workflow on Forge and Jira. No bonus claimed. The form specifies public YouTube access and review of the first five minutes only. Eligibility, rights approval and remaining form fields still need review.
