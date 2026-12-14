# LotLatch privacy notice

Proposed for review · 14 December 2026 · LotLatch 2.0.0 for Jira Cloud · Independent project by Aarya Mody

LotLatch is an evaluation app for recording approved temporary allowances and proposed lot allocations. Use a test project and synthetic examples. Keep names, employee numbers, contact details, private specifications, secrets and sensitive information out of free-text fields, work items and lot references.

## What the app processes

- **Identity and permissions.** The app uses the signed-in Atlassian account ID, installation and Jira permissions to authorize actions. It keeps reviewer account IDs and the IDs of people who create, review, allocate, suspend or close records. They identify the actors responsible for recorded decisions. The app does not need your password, API token or a separate account.
- **Work item evidence.** LotLatch reads selected Jira work items in your current user context. It processes their descriptions to display evidence to authorized users and compare fingerprints. It stores references, timestamps and fingerprints in the ledger. It does not copy entire source descriptions into the ledger.
- **Allowance and demo data.** Stored data include project and work item identifiers, part, site, lot, quantity, validity dates, revision labels, decisions, operation IDs, correction reasons and restoration statements. Demo setup records progress and creates four labeled synthetic Jira work items when an administrator confirms. Jira project notifications and access policies apply.
- **Diagnostics.** The app may log status and error codes for troubleshooting. Atlassian processes platform and operational logs. The app has no advertising, tracking service, external model or remote application server.

## Access, storage and retention

LotLatch stores application records in Atlassian Forge hosted storage scoped to the installation. Jira retains Jira work items separately. Access to app data depends on Jira visibility, actions and reviewer settings. Authorized users can see recorded decisions and actor references. Current administrators manage reviewer settings. A limited protective workflow hides unavailable source information. Atlassian operates the infrastructure under its [privacy policy](https://www.atlassian.com/legal/privacy-policy).

The app retains its journal and configuration while installed. Closing preserves accepted history and prevents reallocation. Removing a reviewer changes future authority and leaves recorded actions intact. The app has no individual history deletion or reset button. A Jira administrator controls the synthetic work items separately.

After uninstall, Atlassian currently retains Forge-hosted data for 28 days. Reinstallation does not automatically restore it. Eligible recovery requests must be made within 21 days. See the [Forge data lifecycle](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/).

## Questions and requests

For access, correction or deletion requests, contact your Jira site administrator privately so they can verify the affected installation and coordinate with the app owner. The proposed public route for general, non-sensitive questions is [LotLatch Issues](https://github.com/AaryaMody1301/LotLatch/issues). GitHub issues are public. Never post account IDs, site names, screenshots of private data, issue contents, credentials or security details there. GitHub handles information you choose to submit under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
