# LotLatch — submission and availability checklist

**15 December 2026 · Phase 08 BLOCKED.** [Review export checks](evidence/PHASE_08.md) · [Project copy](SUBMISSION_DRAFT.md) · [Judge guide](JUDGE_INSTALLATION_GUIDE.md). The 04:18 cut uses genuine stills and diagrams. The entrant confirmed [the demo](https://youtu.be/yOBwCyJAjyk) is Public and plays signed out. Review the published footage and check the authenticated form. No submission has occurred.

Checks below refer to the dated [quality review](evidence/PHASE_06.md) and [production installation](evidence/PHASE_07.md). The production walkthrough used a second Jira site with the same owner. Security and cap checks include local tests and separate development evidence. There was no second-user permission test.

## 1. Dates and operating target

| Milestone | Time in India | Meaning |
|---|---|---|
| Internal submission target | **20 December 2026, 18:00 IST** | Our buffer, 55.5 hours before the deadline |
| Official submission deadline | **23 December 2026, 01:30 IST** | 22 December, noon PST |
| Judging begins | **6 January 2027, 02:30 IST** | 5 January, 13:00 PST |
| Judging ends | **4 February 2027, 06:30 IST** | 3 February, 17:00 PST |
| Expected winner announcement | **15 February 2027, 22:30 IST** | Keep availability through this point as our operating target |

The rules govern if event materials conflict. Recheck the official rules, schedule and organizer updates before final submission. Maintaining availability through the announcement is our contingency recommendation; it is not a separately stated organizer retention clause. [S1–S3]

## 2. Eligibility, ownership and entry

- [ ] Signed-in Devpost registration is actually complete and shows the correct sole entrant.
- [ ] Participant meets age/residency requirements and has checked the listed sponsor, administrator, judge, employer and conflict exclusions.
- [ ] Actual submission-category choices match the implemented app.
- [x] Forge development occurred within the eligible development window; any reused or pre-existing work and dated changes are documented.
- [ ] Entrant has rights to code, branding, screenshots, data and video assets; employer/confidential material is excluded.
- [x] Dependency and asset licenses are inventoried; required attribution is included.
- [ ] AI assistance is described honestly wherever the form requests it; generated work was reviewed for rights and functionality.
- [x] Drafted both required General info fields supplied by the entrant. LotLatch uses 8 of 60 characters for the project name.
- [x] Prepared About the project in Markdown, ten technology tags, two Try it out links, five 3:2 PNGs and the YouTube URL for Project Story and Project Media.
- [x] Matched the installation link and App ID against the judge guide and manifest. Drafted testing steps, Forge and Jira roles, category rationale, developer feedback and AI disclosures. No bonus claimed.
- [ ] Entrant has reviewed first-person statements and chosen both personal survey ratings.
- [ ] Remaining form fields have been inspected; any source-access requirement in that form is satisfied. Do not infer a universal public-source requirement from this planning document.
- [ ] Final declarations and organizer judging/promotional permissions are understood and accepted by the entrant.

Solo participation and no-purchase entry are supported by the rules. The reviewed rules contain no express AI-coding prohibition, but ownership and permission obligations still apply. This is not a promise that every generated asset is cleared. [S1]

## 3. Product and engineering release gates

- [x] The draft describes the implemented LotLatch allocation workflow only.
- [x] UI Kit React/TypeScript app deploys on the verified Forge runtime; actual manifest uses `jira:issueContext` and `jira:projectPage`.
- [x] The core worked on Jira Free without using Rovo or an external model.
- [x] The reviewed resolvers enforce current Jira access before returning protected data or mutating allowance records.
- [x] When the source is unavailable, protective actions require current parent access, Edit Issues and reviewer authority. Closure also needs readable restoration evidence. The redacted receipt shows UNKNOWN.
- [x] Author/editor and reviewer/admin authority checks are distinct; solo self-review is disclosed without a segregation-of-duties claim.
- [x] Authoritative Custom Entity Store record and ≤1-KiB summary update in one revision-conditioned transaction.
- [x] The separate development race accepted one of two 60-unit proposals against 100. The final total was 60.
- [x] Real deployed uncertain-response retry preserves the same UUID/digest, one accepted event and one quantity change.
- [x] Same UUID/different meaning is refused; `expectedRevision` and retry metadata do not alter semantic identity.
- [x] A new UUID for a previously allocated normalized lot returns `ALREADY_ALLOCATED` within the deviation.
- [x] Lot normalization trims, rejects non-ASCII, uppercases ASCII and validates initial alphanumeric plus `A–Z0–9._-`, total length1–40.
- [x] Whole-unit bounds, date bounds, mismatch, source drift and missing evidence fail correctly.
- [x] Source observations record selected-description digest, human revision label and observation time; no cross-system atomicity claim.
- [x] Irreversible allocation behavior is explicit; cancellation, refund, amendment, extension, splitting and reallocation are absent.
- [x] Correction workflow links the earlier record and requires human review of any remaining allowance; no automatic limit reset.
- [x] Ten-total-record registry counts closed records; 50-event/32-KiB record bounds retain two terminal slots and sufficient bytes.
- [x] Separate ten-configured-project-policy cap is protected by registry CAS, including concurrent creation at nine policies.
- [x] Suspension and closure remain possible at the planned ordinary-event cap.
- [x] History and restoration evidence are described as app records/human declarations, never physical-production truth or certified compliance.
- [x] Meaningful tests in `TEST_PLAN.md` have real artifacts; local mocks are not represented as deployed proofs.
- [x] Release source, validation results, deployment and installation are recorded in [phase status](PHASE_STATUS.md) and the linked evidence.

If live concurrency/authorization/integrity cannot be demonstrated in time, apply the fallback decision. Remove quota-enforcement claims and allocation scenes from Restoration Receipt. A passed UI demo does not overrule a failed integrity test. [S4]

## 4. ₹0 operation and environment readiness

- [x] The 14 December console and published allowances are recorded in [the billing review](COST_BUDGET.md#phase-07-continuity-check).
- [ ] Actual no-card/within-free-threshold behavior is known; no hypothetical billing promise appears in the submission.
- [x] No Forge LLM, Containers, external paid inference, paid hosting, Marketplace subscription or purchased asset is required.
- [x] No payment method, paid plan or pay-as-you-go was added for this project without separate explicit authorization.
- [ ] `COST_BUDGET.md` includes development, staging, production, fixtures, repeated tests, conflicts/retries, video retakes and all judge installations.
- [x] Measured record/summary sizes and representative usage replace planning assumptions before release.
- [ ] Actual usage notifications and review procedure exist; alerts are not described as hard spending caps.
- [x] No unbounded polling, broad project scans, large log payloads or repeated fixture creation threatens the free budget.
- [ ] Developer Space-wide balance/availability risk has been checked; another app's billing state is not ignored.
- [x] The independent demo site expires 14 March 2027. Judges can install on their own sites without entrant credentials.

Forge's detailed billing policy allows operation within free thresholds without a payment method, but overage can accrue and lead to suspension. “No card” is not a zero-spend enforcement mechanism. All environments count toward usage. [S5–S7]

## 5. Optional bonus decision

- [x] Rovo omitted. No bonus prize selected. The app needs no external inference or AI entitlement.

No optional-feature test or bonus write-up is required for the chosen scope. [S1, S8]

## 6. Installation and judge access

- [x] Production deployment and app identity match the recorded submission commit/version.
- [x] Normal **Sharing** is enabled for external judges; “within organization” is not used as the independent access path.
- [x] No Marketplace/licensing setting has disabled the intended installation link.
- [ ] Copy the exact production installation URL from the judge guide into the authorized entry form at submission time.
- [x] A second site installed through the public link with normal Jira administrator consent. No CLI, developer key or existing app data was requested in the flow.
- [x] Minimal required scopes and permission purposes are documented from the actual manifest.
- [x] First-run reviewer setup verifies the admin; no hidden implicit reviewer assumption.
- [x] Synthetic setup has a chosen-project preview and creates only its disclosed fixtures.
- [x] Actual UI navigation, example issue keys, core walkthrough and error states replace future placeholders.
- [ ] Reconfirm the interactive installer in a clean judge context. Both the public guide and installer shell returned HTTP 200 on 15 December.
- [x] Judges have enough instructions to understand irreversible allocation and the installation's ten-record cap.

Use the official sharing mechanism and verify its current behavior; documentation alone is not evidence that our future link works. [S9]

## 7. Demonstration, narrative and proof

- [ ] If the published cut uses only the local preview’s stills, include a recording of the app in Jira and review the revised cut. The storyboard reserves 03:54–04:07 for this.
- [x] Limit 500, allocated 420. Refuse 120 by 40. Accept 60 to 480. An identical retry preserves 480.
- [x] Separate 100-unit concurrency result shown with two distinct lots of 60. One was accepted. This scene is a results diagram.
- [x] The first wait was shortened in development. The production timeout used a delayed response on the standard client.
- [x] Source-drift scene names observation time and the Jira-read/storage-commit limitation accurately.
- [x] User/customer impact is framed as a hypothesis or measured synthetic task result; no invented adoption or savings metric.
- [x] Existing deviation/quality products are acknowledged; no “first,” “only,” guaranteed-win or proven-market-demand claim.
- [x] Demo consistently says **allocation**, never actual factory consumption/accounting.
- [ ] Five equal judging dimensions are supported: technology, design, potential impact, innovation and presentation.
- [x] English captions, narration, screenshots and written explanation are clear and consistent.
- [x] Entrant confirmed YouTube Studio shows **Public** on 15 December 2026.
- [x] Entrant confirmed the video plays in an incognito window without signing in.
- [ ] Check the uploaded cut for LotLatch, running time under five minutes, functioning Jira footage, readable captions and absence of private information.
- [ ] Final public links and text are checked against the actual build, not the aspirational roadmap.

The five equally weighted criteria support an internal 20-points-each review; internal scores are not organizer predictions. [S1–S2]

## 8. Submit, preserve and maintain

- [ ] Final entry is concrete and reviewable: all required fields, links, category, bonus evidence, assets and disclosures completed.
- [ ] The entrant has reviewed the final submission text and declaration. Use existing explicit publication/submission authorization; ask only for missing authorization required for the final external action.
- [ ] Entry submitted before the internal target if possible; actual confirmation/time retained. Research completion is not submission confirmation.
- [ ] Submitted commit/tag, app version, video copy, installation guide, test artifacts and form text retained.
- [ ] No substantive post-deadline change is made without checking the rules/organizer permission; repairs and communications follow actual instructions.
- [ ] Availability and usage checked during judging and through the expected 15 February announcement using an explicitly authorized maintenance process.
- [ ] No email, organizer message or automatic reminder is sent/scheduled without the relevant user authorization.
- [ ] No paid action is introduced during maintenance without explicit approval.
- [ ] After the retention target, review continued availability and data handling deliberately; do not auto-delete accepted records or shut down early.

## Sources

- S1: [Official Codegeist 2026 rules](https://codegeist2026.devpost.com/rules).
- S2: [Event requirements and judging criteria](https://codegeist2026.devpost.com/).
- S3: [Official dates](https://codegeist2026.devpost.com/details/dates).
- S4: [Forge Custom Entity Store transaction reference](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/).
- S5: [Forge pricing](https://developer.atlassian.com/platform/forge/forge-platform-pricing/).
- S6: [Developer Space billing and payment enforcement](https://developer.atlassian.com/platform/forge/developer-space/billing-for-developer-spaces/).
- S7: [Forge usage alerts](https://developer.atlassian.com/platform/forge/usage-alerts/).
- S8: [Organizer bonus-prize announcement](https://codegeist2026.devpost.com/updates/47933-24-bonus-prizes-is-your-app-eligible), [Rovo licensing](https://www.atlassian.com/licensing/rovo), and [Atlassian credit-billing clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666).
- S9: [Forge app distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/).
