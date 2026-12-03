# Interface specification — LotLatch

Proposed screens and interactions. Use current Forge UI Kit components; verify supported imports in official docs rather than inventing a component. [UI Kit](https://developer.atlassian.com/platform/forge/ui-kit/)

## Product language and visual direction

Primary question: “Does this lot fit the remaining allowance?” Use “allocated units,” “recorded allowance,” “source observed” and “restoration recorded.” Avoid “safe to manufacture,” “compliance passed,” “AI approved” and “tamper-proof.”

Use Atlassian native typography, spacing, buttons, tables and semantic tokens. Brand accents may use navy #172B4D, blue #0C66E4 and teal #216E4E, with amber/red for states alongside explicit text. Respect theme tokens rather than hard-coding every background. Native system font; no external font download.

## 1. Issue context

Compact header: LotLatch; state text; remaining units if authorized; expiry; source observation age. Primary action opens the full deviation in the project workbench. Secondary “Recheck” performs one explicit read.

No record: “No temporary allowance recorded for this issue” with Create only for authorized editors. Reader without edit can inspect existing authorized record. Inaccessible source: amber “Cannot verify source”; no cached title.

Loading has bounded skeleton/spinner and an accessible label. Network error preserves the last observation visibly marked stale, never a current favorable result.

## 2. First-run project setup

Explain the core task in one sentence. Show the current project/site and whether configuration is permitted. Administrator selects a reviewer from known authorized site identities or a verified identity picker; do not let the first visitor silently become admin.

Two routes: “Use existing issues” and “Prepare synthetic demo.” Demo preview lists records and labels before creation. Show resumable progress and created links. Do not start seeding on page load.

A normal reader sees “Project setup required” and the required administrator role, not an unusable form. Maximum ten configured projects per installation; a clear capacity message stops new configuration without silently deleting old policy.

## 3. Project workbench

A compact list with columns: parent issue, part/site, recorded remaining, expiry, current observation state, action. Maximum ten records. Do not add unrelated KPI tiles, artificial risk percentages or a hero banner.

Tabs or sections: Active/Other/Closed can filter only authorized records; counts must not reveal hidden issues. A row opens the detail in the same page. Search is local to the bounded authorized set. A capacity message explains that closed records are retained and the prototype limit is ten.

## 4. Draft and activation

Fields: part ID, site ID, cap (whole units), start and end with explicit timezone, source Jira issue, optional revision label, purpose (short bounded text). Inline constraints show exact error and preserve user input.

Reviewer screen places recorded constraints next to the currently fetched source description and digest/time. Primary button “Record reviewed allowance.” Confirmation states that this records the review and freezes the envelope. The app does not independently approve engineering safety.

Non-reviewer sees the same allowed information, with a clear “Reviewer required” action state.

## 5. Lot preview — primary demonstration screen

Top row: current recorded allowance, allocated amount, remaining amount, expiry. Under it, proposal form: lot reference, quantity, part and site.

Results area is a fact table, not a single colored badge:

| Check | Example result |
|---|---|
| Recorded lifecycle | Active |
| Part/site | Matches |
| Time | Within window as observed |
| Source | Pinned description matches |
| Quantity | 120 requested; 80 remaining; short by 40 |
| Duplicate lot | No matching prior allocation |

When all checks pass, primary action “Record allocation.” The action text and confirmation distinguish a preview from a durable recorded allocation. Changing any field invalidates the previous preview. Server rechecks even if the button is enabled.

UNKNOWN shows exactly what cannot be established without exposing inaccessible content. Multiple known failures may be displayed, but no full eligibility assertion is made when a required source is unknown.

## 6. Allocation receipt and history

Successful receipt: lot, accepted units, before/after remaining balance, actor, timestamp, deviation revision and source observation. Include a compact receipt ID and authorized source links. Do not show implementation jargon unless expanded “Technical details” is useful for judging.

While a request is pending, disable repeat submit. If a response is lost, show “Result not yet confirmed — retry safely” while retaining the same operation ID. A new lot/action creates a new ID. The video must show a real retry, not a synthetic UI animation.

History displays accepted actions in chronological order. A repeated lot with a new operation ID is an explicit error. There is no edit/refund/delete control for accepted allocations in the MVP.

## 7. Source changed / suspended / expired

A source change shows “Review required: source description differs from the recorded version,” with permitted original fingerprint/time and current fingerprint/time. Source text can be re-fetched only under current access. Do not fabricate a semantic engineering diff from a digest.

Expired: show exact expiry and timezone, recorded balance and restoration status. It is not “Closed.” A permitted reviewer can suspend or close with evidence. There is no “Approve anyway” or AI bypass.

## 8. Restoration and closure

Form shows original purpose, used recorded allowance and lifecycle. Reviewer selects a restoration evidence issue and writes a short factual assertion. Display its latest description observation. Primary action “Record restoration and close.”

Closure receipt says who recorded restoration and which evidence was observed. It does not declare independent factory verification. If restoration evidence is unavailable, closure fails with a fixable explanation. An unavailable original source does not prevent an authorized reviewer with current parent access and Edit Issues from stopping the record through suspension/closure. That path shows source UNKNOWN and only a redacted terminal receipt; it exposes no cached original source details or inaccessible history. Closing preserves history and uses reserved capacity.

## 9. Optional Rovo experience

Example prompt: “Why does lot DEMO-003 not fit this deviation?” Agent invokes the read-only evaluator and cites allowed evidence links. It explains exact failed checks and points to the workbench. It never extends a date or quantity and cannot invoke write resolvers.

Sites without Rovo continue to show the complete workbench; do not present an empty chat box or a trial checkout.

## Accessibility and responsiveness

Use visible labels, keyboard navigation and focus return after dialogs. Error summaries link to relevant fields. Status combines words and icons/color. Meaningful figures use units and localized timestamps; technical UTC can be expanded. Text and content reflow at narrow viewport width; tables may scroll horizontally within a labeled region. Test actual Jira iframe/container behavior, browser zoom and error announcements.

## Usability acceptance

A new user can explain remaining allowance, perform a preview and identify why a failed proposal was rejected without reading technical documentation. Verify this with an actual walkthrough and record friction. Every screen has loading, empty, success, permission-denied, platform-error and stale-observation treatment where applicable.

