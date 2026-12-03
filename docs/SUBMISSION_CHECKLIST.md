# LotLatch — submission and availability checklist

**Status: research-only release checklist. All execution items are pending.** No box below is evidence of completed registration, code, deployment, installation, testing, public upload or submission. Record actual evidence, commit and date before checking an item. Prepared 2 December 2026.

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
- [ ] Forge development occurred within the eligible development window; any reused or pre-existing work and dated changes are documented.
- [ ] Entrant has rights to code, branding, screenshots, data and video assets; employer/confidential material is excluded.
- [ ] Dependency and asset licenses are inventoried; required attribution is included.
- [ ] AI assistance is described honestly wherever the form requests it; generated work was reviewed for rights and functionality.
- [ ] Actual form fields have been inspected; any source-access requirement in that form is satisfied. Do not infer a universal public-source requirement from this planning document.
- [ ] Final declarations and organizer judging/promotional permissions are understood and accepted by the entrant.

Solo participation and no-purchase entry are supported by the rules. The reviewed rules contain no express AI-coding prohibition, but ownership and permission obligations still apply. This is not a promise that every generated asset is cleared. [S1]

## 3. Product and engineering release gates

- [ ] Submitted scope is the implemented LotLatch allocation workflow or the explicitly chosen Restoration Receipt fallback; descriptions do not mix their capabilities.
- [ ] UI Kit React/TypeScript app deploys on the verified Forge runtime; actual manifest uses `jira:issueContext` and `jira:projectPage`.
- [ ] Ordinary Jira Free deterministic core is observed working without Rovo or any external model/service.
- [ ] Server-side current Jira access checks apply before all data returns, exports and mutations.
- [ ] Source-unavailable protective path requires current parent access+EditIssues+reviewer; closure additionally needs readable restoration evidence; terminal receipt is source UNKNOWN and contains no cached source data.
- [ ] Author/editor and reviewer/admin authority checks are distinct; solo self-review is disclosed without a segregation-of-duties claim.
- [ ] Authoritative Custom Entity Store record and ≤1-KiB summary update in one revision-conditioned transaction.
- [ ] Real deployed concurrency test: cap100, two different60 requests, exactly one accepted; final total60.
- [ ] Real deployed uncertain-response retry preserves the same UUID/digest, one accepted event and one quantity change.
- [ ] Same UUID/different meaning is refused; `expectedRevision` and retry metadata do not alter semantic identity.
- [ ] One allocation per normalized lot per deviation: new UUID/same normalized lot returns `ALREADY_ALLOCATED`.
- [ ] Lot normalization trims, rejects non-ASCII, uppercases ASCII and validates initial alphanumeric plus `A–Z0–9._-`, total length1–40.
- [ ] Whole-unit bounds, date bounds, mismatch, source drift and missing evidence fail correctly.
- [ ] Source observations record selected-description digest, human revision label and observation time; no cross-system atomicity claim.
- [ ] Irreversible allocation behavior is explicit; cancellation, refund, amendment, extension, splitting and reallocation are absent.
- [ ] Correction workflow links the earlier record and requires human review of any remaining allowance; no automatic limit reset.
- [ ] Ten-total-record registry counts closed records; 50-event/32-KiB record bounds retain two terminal slots and sufficient bytes.
- [ ] Separate ten-configured-project-policy cap is protected by registry CAS, including concurrent creation at nine policies.
- [ ] Suspension and closure remain possible at the planned ordinary-event cap.
- [ ] History and restoration evidence are described as app records/human declarations, never physical-production truth or certified compliance.
- [ ] Meaningful tests in `TEST_PLAN.md` have real artifacts; local mocks are not represented as deployed proofs.
- [ ] Actual package scripts, commit, build results, Forge lint/deploy/install results and final test evidence are recorded in `PHASE_STATUS.md`.

If live concurrency/authorization/integrity cannot be demonstrated in time, apply the fallback decision. Remove quota-enforcement claims and allocation scenes from Restoration Receipt. A passed UI demo does not overrule a failed integrity test. [S4]

## 4. ₹0 operation and environment readiness

- [ ] Current pricing, billing conditions and exact free allowances were rechecked against the console and official documents.
- [ ] Actual no-card/within-free-threshold behavior is known; no hypothetical billing promise appears in the submission.
- [ ] No Forge LLM, Containers, external paid inference, paid hosting, Marketplace subscription or purchased asset is required.
- [ ] No payment method, paid plan or pay-as-you-go was added for this project without separate explicit authorization.
- [ ] `COST_BUDGET.md` includes development, staging, production, fixtures, repeated tests, conflicts/retries, video retakes and all judge installations.
- [ ] Measured record/summary sizes and representative usage replace planning assumptions before release.
- [ ] Actual usage notifications and review procedure exist; alerts are not described as hard spending caps.
- [ ] No unbounded polling, broad project scans, large log payloads or repeated fixture creation threatens the free budget.
- [ ] Developer Space-wide balance/availability risk has been checked; another app's billing state is not ignored.
- [ ] Development-site expiry is recorded; judge installability does not depend on sharing entrant credentials or preserving one temporary developer site.

Forge's detailed billing policy allows operation within free thresholds without a payment method, but overage can accrue and lead to suspension. “No card” is not a zero-spend enforcement mechanism. All environments count toward usage. [S5–S7]

## 5. Optional bonus decision

- [ ] **Agents bonus only if verified:** native read-only `rovo:agent` is in the submitted release, installed and demonstrated on an entitled site.
- [ ] Agent uses authorized structured results; cannot approve/allocate/suspend/close; permission denial is tested.
- [ ] Rovo entitlement and installing-site credit limits are disclosed; the deterministic core remains complete without it.
- [ ] No paid Forge LLM is used for the optional agent.
- [ ] If Rovo is dropped, remove its unsupported demo/module/bonus claims and use the alternative demo scene.
- [ ] No MCP, Teamwork Graph or Marketplace bonus is claimed for this planned scope.
- [ ] Bonus description matches the current organizer category requirements; one grand prize plus at most one bonus per submission is understood.

The optional feature must earn its place after the core release gates. Organizer bonus eligibility does not prove that a particular API, preview feature or account entitlement is available. [S1, S8]

## 6. Installation and judge access

- [ ] Production deployment and app identity match the recorded submission commit/version.
- [ ] Normal **Sharing** is enabled for external judges; “within organization” is not used as the independent access path.
- [ ] No Marketplace/licensing setting has disabled the intended installation link.
- [ ] Actual production installation URL is inserted into `JUDGE_INSTALLATION_GUIDE.md` and the Devpost form.
- [ ] Fresh installation on an independent authorized Jira test site succeeds without entrant contributor credentials.
- [ ] Minimal required scopes and permission purposes are documented from the actual manifest.
- [ ] First-run reviewer setup verifies the admin; no hidden implicit reviewer assumption.
- [ ] Synthetic setup has a chosen-project preview and creates only its disclosed fixtures.
- [ ] Actual UI navigation, example issue keys, core walkthrough and error states replace future placeholders.
- [ ] Public guide and installation link work from a clean viewer context.
- [ ] Judges have enough instructions to understand irreversible allocation and the installation's ten-record cap.

Use the official sharing mechanism and verify its current behavior; documentation alone is not evidence that our future link works. [S9]

## 7. Demonstration, narrative and proof

- [ ] `DEMO_SCRIPT.md` is adapted to the actual release and the 4:15 recording shows real installed behavior.
- [ ] Main arithmetic is correct: 500limit, 420allocated, 120request refused40short; valid60 gives480; same-UUID retry remains480.
- [ ] Concurrency scene uses a different100-cap allowance with two distinct60 requests; real results visible.
- [ ] Developer verification harness, if shown, is labelled and calls the deployed release; no fake backend results.
- [ ] Source-drift scene names observation time and the Jira-read/storage-commit limitation accurately.
- [ ] User/customer impact is framed as a hypothesis or measured synthetic task result; no invented adoption or savings metric.
- [ ] Existing deviation/quality products are acknowledged; no “first,” “only,” guaranteed-win or proven-market-demand claim.
- [ ] Demo consistently says **allocation**, never actual factory consumption/accounting.
- [ ] Five equal judging dimensions are supported: technology, design, potential impact, innovation and presentation.
- [ ] English captions, narration, screenshots and written explanation are clear and consistent.
- [ ] Public YouTube video works, stays under the recommended five minutes and has no secrets/private content.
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
