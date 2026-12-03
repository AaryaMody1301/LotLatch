# LotLatch — future judge installation and evaluation guide

**RESEARCH TEMPLATE — NOT YET READY FOR JUDGING.** No live installation link, app registration, deployment, working setup screen or passing test is asserted here. Complete every release field and validate this procedure against the actual production release before giving it to judges. Prepared 2 December 2026.

## 1. Release information to complete

| Field | Current value |
|---|---|
| Production installation link | **Pending implementation and independent installation test** |
| Submitted app version and commit | Pending |
| Public YouTube demonstration | Pending |
| Devpost project URL | Pending |
| Actual app display name | Proposed: LotLatch |
| Verified Jira plans | Pending; ordinary Jira Free core is a required gate |
| Native Rovo included? | Pending optional-feature decision; core must not require it |
| Verified setup time | Pending measurement; no duration guarantee |
| Recorded maintenance contact/route | Pending; no contact details invented |

The normal Forge sharing route supports an independent installation link. The developer must deploy the production release, enable **Sharing**, and provide the resulting link. **Sharing within organization** is insufficient for external judges. Licensing/Marketplace choices can change sharing availability; this entry's planned route is unlicensed sharing, with no Marketplace submission. [S1]

## 2. What the app does

LotLatch records a temporary, human-approved allowance and allocates whole units prospectively to proposed lots. It checks the recorded part/site/date limits, the remaining allowance, reviewer authority and observed Jira evidence. Its refusals apply to its own allocations. It does not read factory counters, manage stock, block physical production or certify restoration/compliance.

The proposed core uses ordinary Jira Cloud, Forge functions, UI Kit and Custom Entity Store. No external account, external model API key, paid add-on, Forge CLI or developer token should be needed by a judge. A site administrator still needs permission to install the app and accept its actual declared access. The core must work when Rovo is unavailable.

## 3. Prerequisites

Use a Jira Cloud test site where you are authorized to install and evaluate apps. An independent judge can install into their own eligible test site; access to the entrant's development account should not be required. Atlassian's official hackathon discussion confirms that judge demo sites include Rovo, but that does not establish Rovo entitlement on every ordinary Free site. [S2]

Prepare or choose a **synthetic test project** in which your evaluation account can browse/create/edit the relevant issues. Reviewer configuration requires a verified project/site administrator. The same account may be author and designated reviewer for the demonstration; the UI must state that this is self-review. LotLatch makes no two-person approval guarantee.

The exact required scopes and permissions are pending the implemented manifest. Replace this paragraph with the final minimal permissions table and a plain-language explanation of each. Do not claim that a read-only app can create fixtures: any fixture creation requires actual write permissions and a preview.

## 4. Future installation procedure

1. Open the **verified production installation link** recorded above, using an authorized site administrator account.
2. Select the intended Jira test site. Read the actual consent/permission screen and install. Do not provide an API token to the entrant.
3. Open the chosen Jira test project and locate the **LotLatch project page**. The expected Forge module is `jira:projectPage`. Record the observed navigation labels and screenshots in this guide after the fresh installation test; do not assume a fixed menu layout on every Jira site. [S3]
4. Complete the proposed first-run setup: verify the selected project, then configure a reviewer allowlist using a real administrator. An ordinary project editor must not gain reviewer authority automatically. At most ten project policies may be configured per installation; a conditional registry update enforces this cap even during concurrent setup.
5. Preview the synthetic fixture plan. Check the project, created issue types, issue count, initial allocations and storage-record count. Authorize the actual fixture creation only in the chosen test project. Existing explicit permission can cover this action; no extra notification or email recipient is needed. Jira's own project notifications may apply.
6. Open the generated primary deviation issue. Expand its **LotLatch issue context**, the collapsible issue-view surface provided by `jira:issueContext`. The guide must use the implemented module's actual title and screenshot. [S4]

The installer must not need the source repository, a local runtime or a developer console to evaluate the core journey. If setup requires any such dependency, fix the release or describe the real requirement before submission.

## 5. Proposed evaluation walkthrough

All expected results below are **unverified acceptance criteria** until actual evidence is attached. The final guide must identify the exact generated fixture keys, controls and current release version.

| Step | Action | Expected visible result |
|---|---|---|
| 1 | Open prepared Allowance A | Limit500, allocated420, remaining80; active dates; synthetic part/site; source observation |
| 2 | Request120 units for a new valid lot | Refused; only80 remain; shortfall40; total unchanged420 |
| 3 | Request60 units for a different new lot | Accepted receipt; allocated480, remaining20 |
| 4 | Inspect actual same-command retry evidence | Same UUID and semantics return original receipt; total remains480 |
| 5 | Try a new UUID for the accepted normalized lot | `ALREADY_ALLOCATED`; total unchanged |
| 6 | Edit selected source description, then request a new valid allocation | Observed drift; new allocation refused; observation time shown |
| 7 | Authorized reviewer suspends, supplies synthetic restoration evidence and closes | Closed with human-provided evidence; no further allocation |
| 8 | Inspect Allowance B's real concurrency test evidence | Cap100; two distinct concurrent60 requests; one accepted; final60 |

Step4 is not reproduced merely by clicking Submit again. A legitimate uncertain-response retry must preserve the request UUID. If a developer verification harness is used in the video or evidence, identify it plainly and make its real inputs/outputs available. Do not install a fake “replay succeeded” button. Step8 requires simultaneous real requests; two sequential attempts demonstrate the limit but not concurrency.

One allocation is allowed per normalized lot reference per deviation. Trim the reference, reject non-ASCII, and uppercase ASCII letters; require an initial alphanumeric followed only by `A–Z`, `0–9`, `.`, `_`, `-`, total length1–40. Accepted allocations cannot be cancelled or refunded. Amending/extending an activated record and splitting/reallocating a lot are outside the MVP. A correction requires suspension and a separately approved linked record; a human reviews any remaining allowance rather than resetting the earlier limit.

If the specification source becomes inaccessible, ordinary reading/activation/allocation must not expose cached source information or proceed as if the source passed. An authorized reviewer who retains current parent access and Edit issue permission may still suspend. Closure also requires currently readable restoration evidence. This narrow protective path returns a redacted terminal receipt marked **source UNKNOWN**, with no cached source identity/title/body/digest, old history or totals. Loss of parent access or reviewer/Edit authority still denies the action.

## 6. Optional native Rovo evaluation

Include this section in the submitted guide only if native Rovo passed all release gates. If omitted, remove the agent from the submitted manifest, screenshots and bonus claims as appropriate.

On an entitled site, locate the installed read-only LotLatch agent using the actual tested UI steps. After the walkthrough, ask: **“Why can this record no longer allocate another lot?”** It should explain the current authorized state: **CLOSED**. If the current evaluator also observes source drift, the explanation may report it with its observation time. The recorded remainder of 20 may be displayed only when current authorization permits; it does not authorize allocation from a closed record.

The agent's `explainDeviation` action explains current state. Rejected attempts are not journaled, so it must not claim to retrieve or reconstruct the earlier 120-unit denial, its then-available 80 units or 40-unit shortfall. Those results are demonstrated at the time of the actual refusal. The agent must not create, approve, allocate, suspend or close anything. It must refuse inaccessible evidence and must never bypass access using a broader app identity.

If Rovo is absent or out of included credits, use the deterministic Jira UI. Do not enable pay-as-you-go or buy credits to complete the core evaluation. Forge LLM is not a dependency. Native Rovo entitlement and usage belong to the installing site's plan/credits; ordinary Free plans do not carry a universal Rovo credit entitlement. [S5]

## 7. Boundaries and troubleshooting

| Observation | Meaning and action |
|---|---|
| No reviewer configured | A verified project/site administrator must explicitly configure the allowlist |
| Specification source unavailable or inaccessible | Ordinary detail/activation/allocation fail closed; reviewer may use the narrow UNKNOWN/redacted suspension/closure path above |
| Restoration evidence unavailable | Closure denied even on the protective path; readable restoration evidence remains required |
| Source changed | A fresh observed fingerprint differs; new allocations stop until a separately reviewed correction workflow |
| Outside date window | Server time is outside `start <= now < end`; no new allocation; expiry does not establish restoration |
| Retryable transaction error | Retry the same command identity through the actual supported flow; do not assume success or invent a fresh allocation |
| Ten stored deviations reached | Installation's lifetime MVP cap is full; closed records still count; there is no hidden reset |
| Ten configured project policies reached | An additional project's reviewer policy cannot be created; no partial policy or registry update |
| Journal/byte limit reached | Bounded record protects final suspension/closure capacity; no endless history growth |
| Agent unavailable | Use the complete deterministic Jira core; no purchase required for core |

The journal is app-controlled history, not a universal tamper-proof regulatory ledger. The source fingerprint is an observed description snapshot, not certified engineering-document control. Source edits can race storage commits; the app is not a real-time interlock. A linked restoration issue is a human declaration, not evidence from a physical sensor.

## 8. Availability and final verification

The planned operating target is to keep the production app, installation instructions and public demonstration accessible through **15 February 2027**, the expected winner-announcement date. Official judging runs **6 January 2027, 02:30 IST–4 February 2027, 06:30 IST**. Recheck organizer dates before submission. [S6]

- [ ] Every pending release field replaced with an actual tested value.
- [ ] Fresh independent installation completed by an authorized administrator.
- [ ] Actual ordinary Jira Free core verified; any additional test-plan differences disclosed.
- [ ] Setup permissions, fixture preview and real navigation documented.
- [ ] Core results, duplicate semantics and access denials observed on the release commit.
- [ ] Video, installation link and guide accessible without entrant credentials.
- [ ] No claim of implemented functionality remains unsupported.

## Sources

- S1: [Forge distribution and installation sharing](https://developer.atlassian.com/platform/forge/distribute-your-apps/).
- S2: [Official Atlassian clarification on judges' Rovo-enabled sites and installation links](https://community.developer.atlassian.com/t/codegeist-2026-will-judges-test-sites-have-rovo-enabled-and-is-the-forge-llm-module-available-on-them/103823).
- S3: [Jira project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/).
- S4: [Jira issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/).
- S5: [Rovo licensing](https://www.atlassian.com/licensing/rovo) and [Atlassian billing clarification](https://community.developer.atlassian.com/t/who-is-billed-for-rovo-credits-when-a-forge-rovo-agent-runs/103666).
- S6: [Codegeist official rules](https://codegeist2026.devpost.com/rules) and [schedule](https://codegeist2026.devpost.com/details/dates).
