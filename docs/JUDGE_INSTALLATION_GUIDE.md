# Install and evaluate LotLatch in Jira

**Keep temporary exceptions temporary.** LotLatch checks whether an approved allowance can cover a proposed lot at one part and site. It records allocations only. It cannot measure physical use, stop production or certify compliance.

**Production 2.0.0 · Installation link pending.** The second-site test is still open. This is the procedure for the release candidate. The outcomes below are acceptance checks. See the [release evidence](evidence/PHASE_07.md) for what has run.

## Before you start

Use an eligible **Jira Cloud test site** where you can install apps. Use your own Atlassian sign-in. There is no LotLatch account, developer token, Forge CLI, paid add-on, Rovo or external model requirement.

Choose an empty synthetic Jira project (also called a space). An ordinary English-language software Kanban project is a good fit. The demo needs a non-subtask work type named **Task**, support for description and labels, and no extra mandatory fields without defaults. Use a project or site administrator who can browse, create and edit those work items. A site administrator installs the app. A project administrator can configure reviewers. Editing an issue alone gives no reviewer authority.

**Use synthetic information only.** The app stores actor account IDs, decisions and evidence fingerprints. Jira may send its normal notifications. The demo creates four real work items and consumes one of ten lifetime slots. There is no reset.

| Forge permission | Why it is needed |
|---|---|
| `read:jira-work` | Read selected projects, permissions and current work item evidence as the signed-in user. |
| `write:jira-work` | Create the explicitly approved synthetic Jira Tasks. Ordinary allocation history is kept in Forge. |
| `storage:app` | Store this installation’s reviewer configuration, allowance records, summaries, operation history and demo progress. |

## Install and prepare the example

1. Once available, follow the installation link above. Verify **LotLatch**, choose the intended site and **Jira** only. Read the requested permissions and complete the install. Accept the app’s user authorization in Jira if prompted.
2. Open your Jira project and select **LotLatch** from its apps. If prompted, choose the project or enter its key and select **Open selected project**. Verify the selected project before making changes.
3. In **Settings → Project setup and reviewers**, check that you have administrator access. For this solo test, select **Include my verified signed-in identity as a reviewer (solo demonstration)** and **Save reviewer policy**. This records author and reviewer roles under the same account. It does not establish independent approval.
4. In **Prepare a synthetic demo**, choose **Preview synthetic setup**. Check the project and plan. Confirm only if you approve the four Tasks and synthetic self-review, then choose **Create synthetic demo**. If interrupted, preview and **Resume synthetic setup**. Do not duplicate a pending issue manually.
5. Identify the four Tasks by their shared `[LotLatch SYNTHETIC]` prefix and short run suffix. Keep the keys for **parent**, **source**, **otherSource** and **restoration**. Use **source**, not **otherSource**, for the description edit. Open the prepared **DEMO-PART / DEMO-SITE** record.
6. On the **parent** work item, expand **LotLatch** in Apps. Check the allowance, remaining amount, expiry and observation. **Open full allowance workflow** returns to the project page. If needed, select the matching allowance there.

## Walkthrough

Keep **DEMO-PART** and **DEMO-SITE** unchanged. Use fresh lot references if these have already been tried. Accepted allocations are permanent. A preview reserves no units.

| Action | What to check |
|---|---|
| Open the example | The journal shows creation, approval and `DEMO-INITIAL-420`. Of 500 units, 420 are allocated and 80 remain. |
| Enter `CHECK-120` and 120, then **Preview lot** | Insufficient allowance, short by 40. No new event. |
| Enter `CHECK-60` and 60. **Preview lot → Record allocation → Confirm allocation** once | The receipt records 480/500 with 20 remaining. Check the operation ID in the journal. |
| If the response is uncertain | Keep the tab open. Check the journal in another tab, then choose **Retry pending operation safely** in the first tab. The exact same accepted command returns its earlier receipt with no extra allocation. If the original response arrived, there is no pending retry. |
| Preview ` check-60 ` with 10 as a separate proposal | `ALREADY_ALLOCATED`. Trimming and ASCII uppercasing identify the same lot. The balance stays 20. |
| In Jira edit only the generated **source** description, append “Synthetic revision B” and save. Preview `CHECK-10` for 10. | `SOURCE_CHANGED` requires review even though 10 fits. Compare approved and current fingerprints. |
| As reviewer, enter “Synthetic source changed” under **Factual suspension reason**. Choose **Suspend allowance → Confirm suspension**. | The record is suspended. Earlier receipts remain. |
| Enter the **restoration** key in **Restoration evidence work item** and select **Observe restoration evidence**. Read it, enter a truthful synthetic assertion and tick the deliberate confirmation. Select **Record restoration and close → Confirm restoration and close**. | Check CLOSED, 480 allocated and six accepted events. The remaining 20 cannot be used. The restoration statement is a human declaration. |

## If something goes wrong

- **Authorization or setup fails.** Confirm site, project, app authorization, administrator status, configured reviewer, Task fields and current Jira access. Use a separate eligible test project if necessary. Never share credentials.
- **Pending or throttled.** Wait for the displayed interval. Keep the pending tab and operation ID. A fresh form creates a different request. After a reload or unresolved conflict, inspect the authorized journal first. A historical receipt grants no current permission.
- **Evidence unavailable.** A missing original blocks approval and allocation. A reviewer with parent read and Edit Issues can suspend, or close with readable restoration evidence. The returned protective receipt shows source UNKNOWN and omits sensitive history. Lost parent access prevents even this path.
- **Scope, time or correction.** Use positive whole units up to 1,000,000. A lot is 1–40 ASCII characters after trimming, starts alphanumeric and then permits letters, digits, period, underscore and hyphen. Eligibility includes the start and excludes expiry. The demo lasts about 30 days from setup. No split, refund, extension, cancellation or reapproval. Corrections require suspension and a separately reviewed linked successor with justified limits.
- **Capacity.** Ten total stored deviations and ten project policies per installation. Closing preserves the slot. Ordinary changes stop at 48 events or 30 KiB. Two terminal events of at most 1 KiB each fit within 50 events and 32 KiB. Each summary is at most 1 KiB.
- **Freshness.** Jira observations precede Forge writes. A source or permission change can occur between them. The journal records what the app observed.
