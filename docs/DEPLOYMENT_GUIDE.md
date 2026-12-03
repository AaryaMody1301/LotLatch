# Deployment and access guide — future execution procedure

No app exists yet. Commands below describe the intended path and must be checked against the installed CLI help and current official docs. They are not evidence that any deployment succeeded.

## Established environment

This research session installed @forge/cli 16.0.0 in an isolated tooling directory and verified its version. Node.js 24.22.3, npm 11.19.1, Git, Python and FFmpeg are present. Runtime files are not a permanent account environment and may need reconstruction later.

Current package/CLI source: [official setup resources](https://codegeist2026.devpost.com/resources) and [Forge CLI](https://developer.atlassian.com/platform/forge/cli-reference/).

## Authentication and ownership gate

1. Inventory existing authorized repository/site/app identities; do not guess one.
2. Use the correct personal Atlassian account and an owned test site. Employer tenants are out of scope.
3. Authenticate Forge through a secure terminal or secret-input mechanism. Never paste tokens into ordinary chat, PRs, screenshots or command history.
4. Confirm whoami, target Developer Space and current billing/usage configuration. Browser sign-in does not authenticate the CLI.
5. If secure credential entry is unavailable in the current chat, use an explicitly authorized Codex/Work terminal handoff for this step only. This is a capability blocker, not a reason to pretend deployment happened.

Record the verified account/site/app identifiers in private operational notes, not public sample fixtures.

## Register and prove the minimal app

Use supported forge create, select a documented Jira/UI Kit template and register a real app identity. Specify Node.js24 runtime only after validating exact current manifest syntax. Add issueContext/projectPage and Custom Entity schema incrementally.

Run type checks, unit tests and forge lint. Deploy development and install into the verified owned Jira site. Exercise a real asUser issue read and conditional storage update through the app. Prove the concurrency gate before building the full UI.

The official optional demo-site path is forge site provision and forge install --demo-site. It is a 90-day entitlement, not perpetual free Enterprise. Capture actual expiry; do not assume a new provisioning command creates a second site. [Demo sites](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/)

## Commands and evidence

Typical command families after authorization: forge whoami, forge lint, forge deploy --environment development, forge install, then production deploy/install with the verified exact target. Use command help to choose required current flags and product/site names. Do not invent an app ID or undocumented --site option.

Use direct CLI calls with structured argv. Do not run the reviewed upstream deploy_forge_app.py wrapper; its shell construction is not part of our application.

A successful command exit is one evidence layer. Also record live app opening, authorized workflow result, installed app version and actual store state. Mock tests cannot establish platform authentication or permissions.

## Judge release

- Make the reviewed main commit deployable and tag the submitted release.
- Leave app licensing disabled; deploy production.
- Enable Sharing, not only internal organization sharing.
- Retrieve and test the actual installation link; never substitute the repository URL.
- Install into an independent eligible Jira site with a fresh user flow.
- Verify no hard-coded source site/cloudId/project IDs, no author token requirement and no external data connection.
- Run synthetic onboarding, successful allocation, refusal, source change and closure.
- Validate optional Rovo without making the core dependent on it.
- Preserve all setup instructions, actual scoped permissions and cleanup boundaries.

Do not submit this app for Marketplace listing as part of the selected build: listing/licensing can disable normal installation-link sharing. [Official distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/)

## Operations and rollback

Keep the app/install path available through judging and plan a buffer to 15 February 2027. Check actual usage after representative tests and before release; do not enable billable features.

On a regression, inspect the submitted version and schema. Deploy a reviewed compatible prior commit only when authorized and document the change. Do not delete retained allocations to make a rollback work. After the competition deadline, respect organizer restrictions on material submission changes and obtain clarification if necessary; no message is sent without the participant's instruction.

No app deployment, installation link or submission receipt is included in this research package.

