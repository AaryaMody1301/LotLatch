# LotLatch · Codegeist 2026 entry draft

**Internal review status, 15 December 2026.** Public requirements mapped. The entrant confirmed public access and signed-out playback. The entrant supplied General info, Project Story and Project Media. Check the published cut for live Jira footage and compare the remaining fields with the signed-in Devpost form. No entry has been submitted.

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
| Built with | Atlassian Forge, Jira Cloud, TypeScript, React, Forge UI Kit, Node.js, Forge Bridge, Forge Resolver, Jira Cloud REST API, Forge Custom Entity Store |
| App ID | `400d2e6b-d33d-46a2-8864-6c7850abfd2a` |
| Public repository | [AaryaMody1301/LotLatch](https://github.com/AaryaMody1301/LotLatch) |
| Release | [Production 2.0.0 source](https://github.com/AaryaMody1301/LotLatch/tree/e28b3dc6b617ce0abce5583a63004624fb9c68ae) |
| Installation link | Use the URL behind **Install LotLatch for Jira** at the top of the [verified judge guide](https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md). Copy the complete Atlassian URL including its signature into the installation field. |
| Setup instructions | [Install, configure and run the synthetic example](https://github.com/AaryaMody1301/LotLatch/blob/2e52ebf2c73e02f6339ce9ccb9a74c1cb9757dba/docs/JUDGE_INSTALLATION_GUIDE.md) |
| YouTube demo | <https://youtu.be/yOBwCyJAjyk> |
| Visuals | [Cover](../media/lotlatch-cover.png) · [Gallery and credits](../media/README.md) |

## Project Story · About the project

Copy the Markdown inside this block.

```markdown
## Inspiration

A quality engineer approves a temporary material exception for 500 units at one plant. The Jira work item still says **Approved** when a coordinator proposes a lot of 120. Earlier lots already account for 420 units. Only 80 remain.

**Does this lot still fit what we approved?** I built LotLatch so a coordinator can answer that question inside Jira.

## What LotLatch does

LotLatch shows the remaining allowance, expiry and source evidence on the Jira work item. On the project page, a coordinator can preview a lot without reserving units.

In a synthetic example on a fresh Jira installation, the 120-unit preview came up **40 units short**. A different lot of 60 brought the total to **480 of 500**. I then edited the approved Jira description. The next 10 units fit the remaining allowance, but LotLatch required review because the evidence had changed.

A reviewer can suspend the exception and close it with restoration evidence. Closing preserves the history and returns no units. LotLatch tracks proposed allocations. It cannot measure factory consumption or control production.

## How I built it

I built two native Jira views with React and Atlassian Forge UI Kit. Both use the same TypeScript rules. Forge resolvers check permissions, read Jira as the signed-in user and compare the current description with the fingerprint recorded at approval. A conditional transaction in Forge Custom Entity Store saves the allocation and its summary together.

I built LotLatch as a solo developer with help from ChatGPT and Codex. In the synthetic demo I played both author and reviewer.

## The hardest challenge

What happens when the browser times out after the server accepts a lot? I gave each request an ID so the server can recognize an identical retry. To test it, I delayed the response for the 60-unit allocation until the browser timed out. Retrying recovered the original receipt. **The total stayed at 480.** A separate request for the same lot was rejected.

## What I learned

A receipt answers what happened earlier. The next lot needs a fresh decision. Jira can change between the evidence check and the storage write, so LotLatch shows when it observed the source.

## What's next

I want to test the workflow with quality engineers and measure how quickly and accurately they can decide whether the next lot fits.
```

## Built with

Enter each as a separate tag.

Atlassian Forge, Jira Cloud, TypeScript, React, Forge UI Kit, Node.js, Forge Bridge, Forge Resolver, Jira Cloud REST API, Forge Custom Entity Store

## Try it out

1. [Install LotLatch and run the synthetic example](https://github.com/AaryaMody1301/LotLatch/blob/main/docs/JUDGE_INSTALLATION_GUIDE.md)
2. [Source code](https://github.com/AaryaMody1301/LotLatch)

The guide opens with the full signed Atlassian installation link. Use that link directly if a separate installation field asks for it.

## Project Media

Use the [cover](../media/lotlatch-cover.png) first, followed by [shortfall](../media/devpost/01-shortfall.png), [recovery](../media/devpost/02-recovery.png), [source change](../media/devpost/03-source-change.png) and [restoration](../media/devpost/04-restoration.png). Each PNG is 3:2 and below 5 MB. Use the YouTube demo URL in the project fields above. Devpost reviews only the first five minutes.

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
