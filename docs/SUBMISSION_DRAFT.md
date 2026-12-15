# LotLatch · Codegeist 2026 entry draft

**Internal review status, 15 December 2026.** Public requirements mapped. The entrant confirmed public access and signed-out playback. The entrant supplied the General info fields. Check the published cut for live Jira footage and compare the remaining fields with the signed-in Devpost form. No entry has been submitted.

## Project fields

| Field | Suggested entry |
|---|---|
| Project name | LotLatch |
| Tagline | Keep temporary exceptions temporary. |
| Elevator pitch | Keep temporary exceptions temporary. LotLatch checks whether the next manufacturing lot fits the approved quantity, scope and time window in Jira, and flags changes to the source description. |
| Main category | Apps for Specialized Industries |
| Industry | Manufacturing · quality engineering and production coordination |
| Bonus prizes | None |
| Platform | Atlassian Forge for Jira Cloud |
| Built with | TypeScript, React, Forge UI Kit, Forge Bridge, Forge Resolver, Node.js 24, Jira Cloud REST API, Forge Custom Entity Store |
| App ID | `400d2e6b-d33d-46a2-8864-6c7850abfd2a` |
| Public repository | [AaryaMody1301/LotLatch](https://github.com/AaryaMody1301/LotLatch) |
| Release | [Production 2.0.0 source](https://github.com/AaryaMody1301/LotLatch/tree/e28b3dc6b617ce0abce5583a63004624fb9c68ae) |
| Installation link | Use the URL behind **Install LotLatch for Jira** at the top of the [verified judge guide](https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md). Copy the complete Atlassian URL including its signature into the installation field. |
| Setup instructions | [Install, configure and run the synthetic example](https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md) |
| YouTube demo | <https://youtu.be/yOBwCyJAjyk> |
| Visuals | [Cover](../media/lotlatch-cover.png) · [Gallery and credits](../media/README.md) |

## Project story

### Inspiration

A quality engineer approves a temporary material exception for 500 units at one plant. The Jira work item still says approved when the next coordinator arrives with a lot of 120. The missing fact is that earlier lots already have 420 units allocated. The next request is 40 units too large.

That gap between an approval and the next decision inspired LotLatch. I wanted the coordinator to see what remains and which evidence the reviewer saw, right where the team discusses the work.

### What it does

Open LotLatch on a Jira work item to see the observed allowance, expiry and source status. Follow it to the project page to preview a proposed lot. A preview reserves nothing. At confirmation the app checks the exact part and site, whole units, time window, current permission and selected description. A successful request creates a receipt with the before and after totals.

Within one deviation, the same lot cannot claim the allowance twice. If the response is lost, retrying the same request can recover its receipt. If the selected Jira description changes, new allocations require review even when there is room. A reviewer can suspend the record and close it with a separate restoration item and a deliberate statement. A correction needs a linked successor with justified limits and a fresh review.

### How I built it and met the technology requirement

I built two native Forge UI Kit views in Jira Cloud, an issue context and a project page. Both use one TypeScript policy engine through authorized Forge resolvers. The server identifies the actor, checks the reviewer policy and reads selected Jira work items with `asUser()`. It compares the approved SHA-256 fingerprint with a fresh observation of the description. It preserves the order of text and content in the Jira document. It makes no judgment about the engineering meaning of that text.

Forge Custom Entity Store checks record and reviewer-policy versions while committing the ledger and summary together. Operation IDs and a digest of the requested allocation let the server recognize an identical retry. A separate uniqueness check catches a new request for the same normalized lot. The app runs entirely on Forge and Jira. It needs no external hosting or AI entitlement.

### Challenges

A browser timeout can mean either that the request failed or that the receipt is already stored. Treating either outcome as certain would mislead a coordinator. The interface keeps the pending request and offers safe recovery. Another challenge was reserving enough history for suspension and closure even when a record is nearly full. Ordinary operations stop before the last two events and the last two KiB.

### Accomplishments

On a fresh Jira installation, a real synthetic journal entry allocated 420 of 500 units. The app refused 120, accepted a different 60, recovered the same receipt after a controlled timeout and refused a duplicate. After a description edit, it required review on a request for ten. The closed record retained 480 allocated units and all six events. A separate development test sent two competing requests for 60 against 100. One succeeded and the accepted total stayed at 60.

### What I learned

A receipt answers what happened. The next lot needs a new decision. Showing the timestamp and source version alongside each decision made that distinction visible. Jira evidence is observed before Forge commits the allocation, so a change can occur between the two operations.

### Potential impact and limits

Quality teams already working in Jira could spend less time reconciling approvals and allocation lists. That is a hypothesis for user testing. The examples are synthetic and provide no measurement of customer savings. Dedicated quality systems already manage deviations. LotLatch focuses on deciding whether one more lot fits an existing allowance inside Jira. It tracks proposed allocations only. It cannot measure physical use, stop a line, verify restoration in the field or certify compliance.

### What’s next

Run the same task with quality engineers using their current process and LotLatch. Compare time, lookup count and decision accuracy. Test independently permissioned reviewers and revoked access on a suitable site, and review privacy and retention needs before any broader deployment.

## Judge installation and test instructions

1. Use a Jira Cloud test site you administer and an empty English-language Kanban project with **Task**, descriptions, labels and no extra required fields. Use synthetic data only. Open the installation link, review Jira read/write and app storage access, choose **Get app**, select Jira on that site and install.
2. Open **LotLatch** from the project tabs or **More**. In **Settings**, include your verified reviewer identity and save. For this solo demonstration one person plays both roles. No separate account, CLI, Rovo or additional integration is needed.
3. Choose **Synthetic demo → Preview synthetic setup**. Confirm the four Task writes and self-review. Create the example and open **DEMO-PART**. The setup consumes one of ten lifetime record slots. Closure preserves that slot.
4. Preview 120, then confirm a different lot for 60. Look for 40 short and then 480 allocated. Retry only if a request is pending. Check the receipt in a separate tab first. Preview the same lot again with different case to see the duplicate refusal.
5. Edit the selected source description and preview a new ten-unit lot. Review the changed fingerprint. Suspend, observe the restoration Task and deliberately confirm the synthetic statement. The [step-by-step guide](JUDGE_INSTALLATION_GUIDE.md) includes permissions, troubleshooting and capacity limits.

## Team, assistance and rights

One developer, Aarya Mody, used ChatGPT and Codex for research, implementation, testing, review, writing and media preparation. English narration uses a local synthetic voice. The application itself uses deterministic checks. Original application code is MIT-licensed. [Third-party notices](../THIRD_PARTY_NOTICES.md) and [media credits](../media/README.md) identify the separate terms. The entrant must personally verify eligibility, rights and final declarations.

## YouTube publication copy

**Title**

LotLatch for Jira | Can the next lot fit? | Codegeist 2026

**Description**

A material exception allows 500 units. Earlier proposals have 420. What happens when the next lot asks for 120?

LotLatch checks the proposed quantity, scope, time window and selected Jira evidence. Watch a refusal, receipt recovery, a changed source and a reviewer’s restoration decision. Synthetic data, with one account demonstrating author and reviewer. The dated Jira images come from development testing. The race and production results are separate checks. Narration uses a synthetic voice.

Install and test on your own Jira Cloud site

https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md

```text
00:00 Can 120 fit?
00:34 What the reviewer approved
00:47 The 40-unit shortfall
00:59 A different lot and a timeout
01:22 Verify and recover a receipt
01:45 A duplicate lot
01:56 The selected source changes
02:33 Suspension and restoration
03:07 Correcting a record
03:18 How Forge stores the decision
03:43 Two competing lots
03:54 A fresh installation
04:07 Keep temporary exceptions temporary
```
