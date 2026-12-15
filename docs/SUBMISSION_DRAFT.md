# LotLatch · Codegeist 2026 entry draft

**Internal review status, 15 December 2026.** Public requirements mapped. The entrant confirmed public access and signed-out playback. The draft covers the supplied Devpost prompts. Check the published footage, review personal answers and compare the draft with the final form. No entry has been submitted.

## Project fields

| Field | Suggested entry |
|---|---|
| Project name | LotLatch |
| Project start | 2 December 2026 for [research and design](../CHANGELOG.md#research-baseline--2026-12-02). Development began 3 December. |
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

## Installation URL

Use the copy button on this block. Paste the complete URL into Devpost. This public sharing link comes from the [production judge guide](JUDGE_INSTALLATION_GUIDE.md).

```text
https://developer.atlassian.com/console/install/400d2e6b-d33d-46a2-8864-6c7850abfd2a?signature=AYABeKWdZ2%2FQcUCFLEb0VPF3TjAAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBCktXCtNDTQCYljkChQH6tAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDHFmcAwpxw7g56uMngIBEIA7Jqds3iNvACdD8tgxgAqrkPGq2yxvK9HPuUaTo0ogUd4n7NNiyR6E9smA38Myf4RMOWs3B1ntNDL7wP0AB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEXjLBJ5%2B35YTHRik%2Fqq3L7AAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMRJ0F6s%2FcZr3pMAvtAgEQgDsYQOvsd8o4rjvDRO4D8BUrNixAL45U44ecog6BMybDICGZ5bodTaC%2FVaeaVWfNzwlOf0kcJQsI8N2SPQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAdJSqs%2FtTkiDwsqevoS5oLAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyH%2FIqzW8NnpxkZEOgCARCAO9jgZe62lH9T8Cd0MsPx4GQLHvug%2FDvuN6Qhe9PIj8c4ICdzOOv%2FpEkAASkpfE9Zd%2B2aLP71XuuzMxwUAgAAAAAMAAAQAAAAAAAAAAAAAAAAAEK8CfMp7avzQy5NfR6vzNH%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK%2BuK1rPNi2Tho4uC1tDafeNIdU8yiVrsuhTK9fOvOGv2JrrKducyv8jQLWDQSGaHGESFfH44cgZX2PBUTWp9655rg%3D&product=jira
```

## Testing instructions or credentials

```text
Use your own Atlassian login on a Jira Cloud test site. No shared credentials, API token, Forge CLI, Rovo or extra integration is required.

1. As site admin, open the installation URL, choose Get app, select your test site and Jira, review Jira read/write and app storage access, then Install. Authorize in Jira if prompted.
2. Open or create an empty team-managed software Kanban project. Use an English Task type with descriptions, labels and no extra required fields without defaults. You need project admin access and permission to browse, create and edit issues.
3. Open LotLatch from the project tabs or More. Select your project if prompted. In Settings → Project setup and reviewers, select “Include my verified signed-in identity as a reviewer (solo demonstration)” and Save reviewer policy. One account demonstrates both roles.
4. Go to Synthetic demo → Preview synthetic setup. Verify the project and confirm the four real Jira Tasks and synthetic self-review. Choose Create synthetic demo. Wait for Synthetic ledger ready. If interrupted, preview and resume setup. Use only synthetic data. Each example uses one of ten lifetime record slots, even after closure.
5. Open Allowances → Open allowance DEMO-PART. Keep DEMO-PART and DEMO-SITE. Check 420 allocated out of 500. On the parent Task, expand LotLatch under Temporary allowances to see the remaining 80 and expiry.
6. Preview CHECK-120 for 120 units. Expect a shortfall of 40. Preview CHECK-60 for 60, then Record allocation → Confirm allocation once. Expect 480 allocated. If a response is pending, check the journal in another tab, then Retry pending operation safely. Preview check-60 for 10 to see ALREADY_ALLOCATED.
7. Append “Synthetic revision B” to the Description of the source Task shown under Description evidence. Save in Jira. Preview CHECK-10 for 10. Expect SOURCE_CHANGED and review required.
8. To finish, enter the suspension reason and confirm suspension. Enter the restoration Task key, observe the evidence, record a synthetic restoration statement, tick the confirmation and confirm closure. The history remains at 480 allocated.

Detailed instructions and troubleshooting
https://github.com/AaryaMody1301/LotLatch/blob/main/docs/JUDGE_INSTALLATION_GUIDE.md
```

## App ID

```text
400d2e6b-d33d-46a2-8864-6c7850abfd2a
```

## How the project meets the main technology requirement

I built LotLatch on Atlassian Forge and integrated it with Jira Cloud. Forge UI Kit provides a Jira issue context for checking the remaining allowance and a project page for review, allocation and closure. Forge resolvers run the TypeScript rules, verify permissions and read the selected Jira description as the signed-in user. Jira holds the source and restoration evidence. Forge Custom Entity Store saves the allocation history and summary in one conditional transaction so competing requests cannot spend the same allowance twice. The app needs no external backend.

## Category

Apps for Specialized Industries

## Why this track

LotLatch addresses a manufacturing quality decision. When a temporary material exception covers 500 units and earlier lots account for 420, a coordinator needs to know whether a proposed lot of 120 fits. LotLatch shows the 40-unit shortfall and checks the exact part, plant, expiry and evidence the reviewer approved. It also lets a reviewer suspend the exception and document restoration while preserving the allocation history. These are decisions specific to manufacturing quality teams.

## Bonus prize and Marketplace URL

Leave both blank. This release uses direct Forge sharing and has no Marketplace listing or review ticket. It does not implement a Rovo agent, Teamwork Graph integration or Atlassian MCP app feature.

## Experience building with Forge

Suggested wording for the entrant to review.

Forge UI Kit let me put the allowance beside the Jira issue and keep the full workflow on a project page. Conditional transactions were especially useful. In a live test, two lots each requested 60 of the same 100 units and only one succeeded. The hardest part was diagnosing a storage error after the demo had already created four Jira tasks. I traced it to null and empty optional fields, changed how I stored them and resumed setup without duplicating the tasks. I would improve Forge by adding field-level validation messages and a local way to test the same storage restrictions before deploying.

## AI tools used

I used OpenAI ChatGPT and Codex for research, design, implementation, debugging, tests, documentation and demo preparation. I used Kokoro-82M locally for draft narration and Whisper to check the audio. LotLatch itself uses deterministic rules and human review. It does not call an AI model to decide allocations.

## Personal ratings

The entrant should choose both ratings. For skill development, consider what you learned about Jira permissions, conditional storage and recovering an interrupted request. For future use, consider whether you expect to build on Forge or use Jira again at work or in a personal project.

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
