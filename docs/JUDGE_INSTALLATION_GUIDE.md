# Install and evaluate LotLatch in Jira

**Keep temporary exceptions temporary.** LotLatch checks whether an approved allowance can cover a proposed lot at one part and site. It records allocations only. It cannot measure physical use, stop production or certify compliance.

**[Install LotLatch for Jira](https://developer.atlassian.com/console/install/400d2e6b-d33d-46a2-8864-6c7850abfd2a?signature=AYABeKWdZ2%2FQcUCFLEb0VPF3TjAAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBCktXCtNDTQCYljkChQH6tAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDHFmcAwpxw7g56uMngIBEIA7Jqds3iNvACdD8tgxgAqrkPGq2yxvK9HPuUaTo0ogUd4n7NNiyR6E9smA38Myf4RMOWs3B1ntNDL7wP0AB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgEXjLBJ5%2B35YTHRik%2Fqq3L7AAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMRJ0F6s%2FcZr3pMAvtAgEQgDsYQOvsd8o4rjvDRO4D8BUrNixAL45U44ecog6BMybDICGZ5bodTaC%2FVaeaVWfNzwlOf0kcJQsI8N2SPQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAdJSqs%2FtTkiDwsqevoS5oLAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyH%2FIqzW8NnpxkZEOgCARCAO9jgZe62lH9T8Cd0MsPx4GQLHvug%2FDvuN6Qhe9PIj8c4ICdzOOv%2FpEkAASkpfE9Zd%2B2aLP71XuuzMxwUAgAAAAAMAAAQAAAAAAAAAAAAAAAAAEK8CfMp7avzQy5NfR6vzNH%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK%2BuK1rPNi2Tho4uC1tDafeNIdU8yiVrsuhTK9fOvOGv2JrrKducyv8jQLWDQSGaHGESFfH44cgZX2PBUTWp9655rg%3D&product=jira)** · Production 2.0.0

[Support for non-sensitive questions](https://github.com/AaryaMody1301/LotLatch/issues) · [Privacy notice](https://github.com/AaryaMody1301/LotLatch/blob/c13bad5032409f3bbf109e7ee4a2372972461b5d/PRIVACY.md) · [Release evidence](evidence/PHASE_07.md)

## Before you start

Use an eligible **Jira Cloud test site** where you can install apps. Use your own Atlassian sign-in. There is no LotLatch account, developer token, Forge CLI, paid add-on, Rovo or external model requirement.

Choose an empty project for synthetic data (Jira also calls this a space). The test used **Create new space → Software development → Kanban**, team-managed, with private access. You can use an existing eligible test project. An ordinary English-language software Kanban project is a good fit. The demo needs a non-subtask work type named **Task**, support for description and labels, and no extra mandatory fields without defaults. Use a project or site administrator who can browse, create and edit those work items. A site administrator installs the app. A project administrator can configure reviewers. Editing an issue alone gives no reviewer authority.

**Use synthetic information only.** The app stores actor account IDs, decisions and evidence fingerprints. Jira may send its normal notifications. The demo creates four real work items and consumes one of ten lifetime slots. There is no reset.

| Forge permission | Why it is needed |
|---|---|
| `read:jira-work` | Read selected projects, permissions and current work item evidence as the signed-in user. |
| `write:jira-work` | Create the explicitly approved synthetic Jira Tasks. Ordinary allocation history is kept in Forge. |
| `storage:app` | Store this installation’s reviewer configuration, allowance records, summaries, operation history and demo progress. |

## Install and prepare the example

1. Follow the link above. Verify **LotLatch** by **LotLatch (independent project)** for Jira. Read **View Jira issue data**, **Create and manage issues** and **App Storage scope**. Choose **Get app**, select the intended site and verify **Jira** before choosing **Install**. Accept the app’s user authorization in Jira if prompted.
2. Wait for **Installation successful**. Open your project and select the **LotLatch** tab. Look under **More** or **2 more tabs** if the tab is hidden. If prompted, choose the project or enter its key and select **Open selected project**. Verify the selected project before making changes.
3. In **Settings → Project setup and reviewers**, check that you have administrator access. For this solo test, select **Include my verified signed-in identity as a reviewer (solo demonstration)** and **Save reviewer policy**. This records author and reviewer roles under the same account. It does not establish independent approval.
4. Open **Synthetic demo → Preview synthetic setup**. Under **Proposed writes**, verify the project key. Review the plan and tick the confirmation for four real Tasks and synthetic self-review. Choose **Create synthetic demo** and wait for **Synthetic ledger ready**. The tested setup took about 23 seconds after confirmation. If interrupted, preview and **Resume synthetic setup**. Do not duplicate a pending issue manually.
5. Identify the four Tasks by their shared `[LotLatch SYNTHETIC]` prefix and short run suffix. Keep the keys for **parent**, **source**, **otherSource** and **restoration**. Only **source** is the approved reference. Its key also appears under **Description evidence**. Under **Allowances** choose **Open allowance DEMO-PART** for that run.
6. On the **parent** work item, expand **LotLatch** beside **Temporary allowances** in the details panel. Check the allowance, remaining amount, expiry and observation. **Open full allowance workflow** returns to the project page. If needed, select the matching allowance there.

## Walkthrough

Use the new record on your own site. Each demo starts with a real allocation and its own dates. The record used in our test is already closed. Keep **DEMO-PART** and **DEMO-SITE** unchanged. Use fresh lot references if these have already been tried. Accepted allocations are permanent. A preview reserves no units.

| Action | What to check |
|---|---|
| Open the example | The journal shows creation, approval and `DEMO-INITIAL-420`. Of 500 units, 420 are allocated and 80 remain. |
| Enter `CHECK-120` and 120, then **Preview lot** | Insufficient allowance, short by 40. No new event. |
| Enter `CHECK-60` and 60. **Preview lot → Record allocation → Confirm allocation** once | The receipt records 480/500 with 20 remaining. Check the operation ID in the journal. |
| If the response is uncertain | Keep the tab open. Check the journal in another tab, then choose **Retry pending operation safely** in the first tab. The exact same accepted command returns its earlier receipt with no extra allocation. If the original response arrived, there is no pending retry. |
| Preview ` check-60 ` with 10 as a separate proposal | `ALREADY_ALLOCATED`. Trimming and ASCII uppercasing identify the same lot. The balance stays 20. |
| Use **Open [source key] in Jira** in a second workbench tab. Under **Description**, append “Synthetic revision B” to the generated source and save. Return to the first tab. Preview `CHECK-10` for 10. | `SOURCE_CHANGED` requires review even though 10 fits. Compare approved and current fingerprints. |
| As reviewer, enter “Synthetic source changed” under **Factual suspension reason**. Choose **Suspend allowance → Confirm suspension**. | The record is suspended. Earlier receipts remain. |
| Enter the **restoration** key in **Restoration evidence work item** and select **Observe restoration evidence**. Read it, enter a truthful synthetic assertion and tick the deliberate confirmation. Select **Record restoration and close → Confirm restoration and close**. | Check CLOSED, 480 allocated and six accepted events. The remaining 20 cannot be used. The restoration statement is a human declaration. |

For a separate **duplicate submission** test, open the same allowance in two tabs before accepting the 60. In both tabs, preview the same 60-unit lot and stop at the confirmation dialog. Confirm the first, check its receipt and resolve any pending result. Then confirm the stale dialog in the second tab. It sends a different operation ID. Expect **ALREADY_ALLOCATED** and **VERSION_CONFLICT**. Choose **Recheck selected allowance** to verify four events and 480 allocated. The single-tab duplicate preview above is sufficient for a quick walkthrough.

## If something goes wrong

- **Authorization or setup fails.** Confirm site, project, app authorization, administrator status, configured reviewer, Task fields and current Jira access. Use a separate eligible test project if necessary. Never share credentials.
- **Pending or throttled.** Wait for the displayed interval. Keep the pending tab and operation ID. A fresh form creates a different request. After a reload or unresolved conflict, inspect the authorized journal first. A historical receipt grants no current permission.
- **Evidence unavailable.** A missing original blocks approval and allocation. A reviewer with parent read and Edit Issues can suspend, or close with readable restoration evidence. The returned protective receipt shows source UNKNOWN and omits sensitive history. Lost parent access prevents even this path.
- **Scope, time or correction.** Use positive whole units up to 1,000,000. A lot is 1–40 ASCII characters after trimming, starts alphanumeric and then permits letters, digits, period, underscore and hyphen. Eligibility includes the start and excludes expiry. The demo lasts about 30 days from setup. No split, refund, extension, cancellation or reapproval. Corrections require suspension and a separately reviewed linked successor with justified limits.
- **Capacity.** Ten total stored deviations and ten project policies per installation. Closing preserves the slot. Ordinary changes stop at 48 events or 30 KiB. Two terminal events of at most 1 KiB each fit within 50 events and 32 KiB. Each summary is at most 1 KiB.
- **Freshness.** Jira observations precede Forge writes. A source or permission change can occur between them. The journal records what the app observed.
