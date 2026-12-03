# LotLatch — proposed 4:15 demonstration

**Status: storyboard and narration template only. No application, recording or test result exists yet.** Record this script only after the depicted behavior passes `TEST_PLAN.md`. Replace any unverified scene with an honest limitation or remove the claim. Total planned duration: **255 seconds / 4 minutes 15 seconds**. English narration and readable captions are planned. This fits the organizer's recommendation to keep the public YouTube demonstration under five minutes. [S1]

## 1. Story and recording contract

The story is a quality engineer managing a temporary allowance in Jira. The important moment is simple: **500 units allowed, 420 already allocated, a 120-unit request refused because it is 40 over the remaining allowance**. A later valid 60-unit request reaches 480, and retrying its same command does not reach 540. The product assigns prospective allowance to proposed lots. It does not measure factory consumption or block production.

Show the actual installed Jira issue context and project page. Use synthetic data and an explicitly identified demo account. Keep the browser readable at 1080p; zoom sufficiently to see quantities and reason text. Captions must match observed facts. Cuts, speed changes and transitions are permitted for clarity, but never fabricate a backend response or splice together states to imply a transaction that did not occur.

Prepare an actual deployed retry/concurrency test harness during implementation if needed. Identify it on screen as a **developer verification harness calling the deployed app**. It must send real authorized commands and display real responses. A mock response or animation is not proof. Pressing Submit a second time normally creates a new request; that is not the same-UUID replay scene.

## 2. Exact storyboard and complete narration

The narration below is proposed wording. Bracketed action notes are not spoken. Read at a clear conversational pace and leave time for the results to appear. The nine intervals total exactly 4:15.

### 00:00–00:20 — The problem

**Visual:** LotLatch title for two seconds, then the installed synthetic deviation issue with **Limit 500 / Allocated 420 / Remaining 80** visible. Small label: “Synthetic demonstration. Prospective allocation.”

**Narration:**

> A temporary manufacturing deviation needs a clear limit and a clear ending. In Jira, LotLatch records the approved conditions and allocates that allowance to proposed lots. Here, the limit is five hundred units. Four hundred and twenty are already allocated. Eighty remain.

### 00:20–00:45 — Establish the approved scope

**Visual:** Expand the LotLatch issue context. Show the allowed synthetic part, site, active date window, designated reviewer, source issue, human revision label and observed fingerprint/time. Do not show a token or developer console secret.

**Narration:**

> This record names the part, site, time window and whole-unit limit. It also captures the selected Jira specification description, its fingerprint, and a human-declared revision. An authorized reviewer activates the allowance. In this solo demonstration, I am both author and reviewer; the app does not claim independent approval.

### 00:45–01:15 — Refuse the oversized allocation

**Visual:** Enter a fresh lot reference and 120 units. Submit once. Keep **Refused: 40 units over the remaining allowance** and unchanged **420 / 500** visible. Briefly show the unchanged accepted-history count if it is actually available and authorized.

**Narration:**

> A proposed lot requests one hundred and twenty units. LotLatch refuses it: only eighty remain, so the request exceeds the allowance by forty. The accepted total stays at four hundred and twenty. This is a deterministic allocation decision, not an AI estimate. It prevents this app from recording an over-allocation; it does not stop a machine or a Jira transition.

### 01:15–01:45 — Accept once; safely retry

**Visual:** Submit a different fresh lot for 60. Show **Allocated 480 / Remaining 20**. In a labelled real-request harness or actual uncertain-response retry flow, replay the identical UUID and semantic payload; show original receipt and unchanged 480. Highlight the same request ID, without exposing private data.

**Narration:**

> A different lot requests sixty units and is accepted. The total is now four hundred and eighty. I retry that exact command with the same request identifier, as a network retry would. The app returns the original receipt and keeps the total at four hundred and eighty. A new identifier for that same normalized lot is separately refused as already allocated.

### 01:45–02:15 — Observe changed specification evidence

**Visual:** Edit the selected synthetic source description in Jira. Return to the allowance and attempt a new otherwise valid allocation for a new lot. Show drift refusal with observed time. Do not imply that the UI detected the edit before its next read.

**Narration:**

> Now the source description changes. On the next action, LotLatch observes a different fingerprint and refuses another allocation. The receipt records which content was observed and when. Jira edits and Forge storage are separate operations, so this is evidence checking at observation time, not a real-time engineering interlock. The human revision label alone cannot make changed content match.

### 02:15–02:40 — Suspend and document restoration

**Visual:** Use the reviewer action to suspend the record. Select a prepared synthetic restoration-evidence issue, review the closure preview and close. Show final status and evidence link. State “Human-provided restoration evidence” on screen.

**Narration:**

> The reviewer suspends the allowance and closes it with readable restoration evidence. If the original source disappears, authorized protective closure remains possible with an UNKNOWN, redacted source receipt. The evidence records a human declaration, not proof of physical restoration. Accepted allocations are irreversible; corrections require a separately reviewed linked record.

### 02:40–03:10 — Prove the important race

**Visual:** Open a separate prepared 100-unit allowance. Label the deployed verification harness. Launch two distinct 60-unit requests concurrently for different normalized lots. Show both actual responses and a fresh authoritative read of the aggregate and summary. If this has not passed live, do not record a success scene; apply the fallback decision.

**Narration:**

> The most important technical test uses a separate hundred-unit allowance. Two different sixty-unit requests arrive together. Only one is accepted; the final allocated total is sixty. Conditional Forge storage transactions update the authoritative record and its compact summary together. This is a live test of the deployed build, with the requests and final state visible.

### 03:10–03:45 — Optional read-only Rovo, or core explanation

**Use this narration only if native Rovo has passed its actual permission, read-only and entitlement tests.**

**Visual:** Ask the installed agent, “Why can this record no longer allocate another lot?” Show its explanation of the record's **current** authorized state: CLOSED. If the live evaluator also reports an observed source change, show that condition and observation time. The recorded remainder of 20 may appear only when current access permits. Do not ask the agent to retrieve the earlier rejected 120-unit attempt; rejected attempts are not journaled and `explainDeviation` only explains current state.

**Narration with Rovo:**

> On an entitled site, native Rovo explains the record's current authorized state. I ask why it cannot allocate another lot. It is closed. The explanation can also show observed source changes and the recorded remainder when access permits. The agent cannot approve or allocate, and it does not reconstruct rejected requests. The deterministic core works without Rovo or Forge LLM.

**Alternative if Rovo is omitted — same 35-second interval:**

**Visual:** Show the real authorized project page, then the current CLOSED-state explanation. Show observed source drift and the recorded remainder of 20 only when the current evaluator and access checks support them. No Rovo logo, module claim, Agents-bonus claim or historical rejected-attempt retrieval appears.

**Narration without Rovo:**

> The project page brings visible, authorized records together. This record is closed, so no new lot can be allocated. Where current access permits, the explanation also shows observed source changes and the recorded remainder; unused units do not reopen it. These are current-state explanations, not a history of rejected attempts. The core works in ordinary Jira without AI.

### 03:45–04:15 — Close with value, scope and access

**Visual:** Reuse the actual earlier demonstration footage or clearly labelled recap cards for **120 refused / 40 short** and **concurrent requests / one accepted**. These recap observed tests; they are not presented as a historical-denial retrieval screen. Then show Jira, Forge, UI Kit and Custom Entity Store. Display the actual Devpost project/installation route only after it exists and is verified.

**Narration:**

> LotLatch makes a temporary allowance explicit, bounds each proposed allocation, and retains the evidence used for the decision. It is deliberately small: a Jira issue context, a project page, and bounded Forge storage. It complements quality systems; it does not replace factory accounting or certify compliance. The submission includes installation instructions and reproducible checks for the behavior you have seen.

## 3. Fixture and rehearsal plan

Use one selected synthetic test project. The setup preview must list the issues and storage records it will create before the user authorizes that execution-phase action. Existing authorization can cover the action; do not repeatedly ask for permission already given. Jira may apply its ordinary creation notifications; this app adds no separate email service.

| Fixture | Required starting state | Purpose |
|---|---|---|
| Allowance A | 500-unit cap; valid part/site/window; approved source snapshot; 420 allocated through real commands | Main arithmetic, retry, drift and restoration story |
| Allowance B | 100-unit cap; no prior allocation; independently valid scope | Two concurrent distinct 60-unit requests |
| Source issue | Readable synthetic description, declared revision, stable initial content | Deliberate observed drift |
| Approval/restoration evidence | Readable synthetic issues with clearly labelled human declarations | Real activation/closure references |

These are proposed fixtures, not pre-existing objects. Record the actual generated Jira issue keys. The source/evidence issues are not additional deviation records, but every created LotLatch deviation counts toward the **10 total stored deviations per installation** cap. Closed records continue to count. Budget rehearsals before creating records. Do not add a hidden reset, cancellation, refund or deletion endpoint to make the video easier. If using a separate test installation for rehearsal, identify it and include its usage in the cost estimate.

Accepted lot references normalize by trimming, rejecting non-ASCII, and uppercasing ASCII letters; the result must start alphanumeric and then use only letters, digits, `.`, `_`, or `-`, with total length1–40. One allocation per normalized lot per deviation. The retry command retains its UUID and semantic payload; transport revision/retry metadata does not change its semantic identity. At most ten project policies may be configured per installation; registry CAS enforces that separate cap.

## 4. Recording and publication gate

- [ ] Actual submitted commit, app version, site plan and fixture identities recorded.
- [ ] All visible success claims have corresponding real passing evidence.
- [ ] Retry uses the same UUID; concurrency uses different UUIDs and different lots.
- [ ] Source-drift scene says “observed” and shows its timestamp.
- [ ] No synthetic customer metric, invented revenue, safety certification or “immutable forever” claim.
- [ ] Demo labels self-review and prospective allocation accurately.
- [ ] Permission-restricted titles, tokens, email addresses and unrelated tabs excluded.
- [ ] Optional Rovo scene/bonus included only if the deployed release actually supports it.
- [ ] Exported duration is 4:15, captions readable, audio intelligible, UI legible.
- [ ] Public YouTube playback and installation route checked from a clean viewer context.

Publication and submission are future execution steps. This research stage has not uploaded a video, created a live installation link or submitted an entry.

## Sources

- S1: [Codegeist 2026 submission requirements](https://codegeist2026.devpost.com/) and [official rules](https://codegeist2026.devpost.com/rules).
- [Forge Custom Entity Store transactions](https://developer.atlassian.com/platform/forge/storage-reference/entities-transactions/) — platform capability to verify in the implementation.
- [Jira issue context module](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/) and [project page module](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/).
