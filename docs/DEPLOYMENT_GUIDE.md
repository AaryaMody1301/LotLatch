# LotLatch release operations

## Verified production deployment · 14 December 2026

| Coordinate | Value |
|---|---|
| Developer Space | LotLatch · `0d072640-c92c-4258-9851-c5083d276046` |
| Forge app | LotLatch · `400d2e6b-d33d-46a2-8864-6c7850abfd2a` |
| Environment | PRODUCTION · `b128e589-5269-4af7-b1fe-c950abf4c0c3` |
| Release source | [`e28b3dc6b617ce0abce5583a63004624fb9c68ae`](https://github.com/AaryaMody1301/LotLatch/commit/e28b3dc6b617ce0abce5583a63004624fb9c68ae) · [main CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/49079737554) |
| Production version | **2.0.0** · deployment created 05:52:49.573 UTC, version recorded 05:53:05.273 UTC |
| Runtime | Node.js 24, arm64, 256 MiB, native Jira project page and issue context, one resolver |
| Storage | Eight declared Custom Entity types, all 16 indexes ACTIVE. Separate installation data. |
| Distribution | **Sharing with anyone**, Jira only. [Install LotLatch and follow the judge walkthrough](JUDGE_INSTALLATION_GUIDE.md). |
| Verified installation | Jira on `one-atlas-hasr.atlassian.net` · `35b5f9e6-5e7a-4c6e-a36f-026dd66225cb` · 2 (Latest) · Up-to-date |
| Access | `storage:app`, `read:jira-work` and `write:jira-work`. No license, remote, egress or Rovo dependency. |

Use the [judge guide](JUDGE_INSTALLATION_GUIDE.md) for installation and the [Phase 07 report](evidence/PHASE_07.md) for distribution and site-specific proof. The original empty production major 1 contained no app modules. Neither development installation needs an upgrade to use a separate production installation.

## Reproduce and verify a release

Use a clean checkout of the reviewed commit, Node 24.22.3, npm 11.19.1 and the verified Forge CLI 16.0.0. Use protected Forge authentication as an authorized contributor. The project launcher forwards each argument with `shell: false`. Set `LOTLATCH_FORGE_CLI` to the installed executable and `LOTLATCH_FORGE_STATE` to the existing protected state directory where necessary. Never pass a token as an argument. Do not register another app.

```sh
git status --short --branch
git rev-parse HEAD
sha256sum package-lock.json manifest.yml
npm ci
npm run verify
node scripts/forge.mjs whoami
node scripts/forge.mjs environments list
node scripts/forge.mjs version list -e production --json
node scripts/forge.mjs install list
node scripts/forge.mjs lint
```

Compare installed versions, app ID, environment ID, scopes, storage and install impact before a change. Keep account and site details private. CI only validates. Do not deploy just to inspect a version. With authorization for the specific release, the deployed command and follow-up checks are

```sh
node scripts/forge.mjs deploy -e production --non-interactive
node scripts/forge.mjs deploy list --json
node scripts/forge.mjs version list -e production --json
node scripts/forge.mjs storage entities indexes list -e production
node scripts/forge.mjs install list
```

Filter deployment history by `environmentKey` in the returned data. CLI 16 rejects `-e` on `deploy list`. Check the version returned by deploy, latest successful production entry, actual scope count and every index. A scope or egress notice warrants checking the version metadata and installations before considering an upgrade.

## Distribution and operations

Open [Distribution](https://developer.atlassian.com/console/myapps/400d2e6b-d33d-46a2-8864-6c7850abfd2a/manage/distribution). Choose **Edit → Sharing with anyone** for external evaluators. Review vendor, public support and privacy details, save and select **Jira** alone. Use the generated install link on a second site. An eligible site administrator must consent. Confirm the new production row with `install list` and exercise the UI from a fresh project. Organization-only access cannot establish external eligibility. Keep licensing off and do not list on Marketplace.

The public vendor label is **LotLatch (independent project)**. Keep [support](https://github.com/AaryaMody1301/LotLatch/issues) and the [published privacy notice](https://github.com/AaryaMody1301/LotLatch/blob/c13bad5032409f3bbf109e7ee4a2372972461b5d/PRIVACY.md) reachable. The console declaration covers stored personal data, including account IDs. Use the existing link in the guide. The production test site expires **14 March 2027**. Its closed LJT record is evidence only. Judges install into their own Jira sites with separate storage.

Keep the link unchanged through judging. Do not regenerate it, switch sharing off, remove the app or change the production version casually. Check the [billing watch](COST_BUDGET.md) before January and before judging. Retain the release through 15 February 2027 with the February announcement as a buffer. Check the current event rules before any post-deadline changes.

## Recovery

1. Stop additional test writes on a regression. Record environment, installed major, exact failing operation ID, time and sanitized reason. Recover uncertain allocations with the same pending command after verifying the journal. Do not issue a replacement allocation to repair the display.
2. For a later regression, use the known tested source `e28b3dc6b617ce0abce5583a63004624fb9c68ae`. For a packaging discrepancy in 2.0.0 the [tested development source](https://github.com/AaryaMody1301/LotLatch/commit/c1281abb279d4f4d4f42e54451f63323baa46cc9) has the same runtime. It cannot fix an inherent defect in identical code. There is no earlier functional production build. Fix such defects forward on a reviewed branch.
3. Compare schema, index, permission, license and storage-reader compatibility with all live records. Rehearse the candidate on an authorized development target. Rerun the validation commands above. Never revert to a build that lacks current authorization fixes or cannot read later receipts.
4. With release authorization, deploy the compatible verified checkout using the standard production command above. Record the **new** version. Check required administrator approvals for any new major. Verify indexes, installation status, existing receipts and redaction. Neither a major-version backport nor uninstall/reinstall is a data rollback. Preserve every accepted event and slot.

[Deployment](https://developer.atlassian.com/platform/forge/cli-reference/deploy/) · [Environments](https://developer.atlassian.com/platform/forge/environments-and-versions/) · [Versions](https://developer.atlassian.com/platform/forge/versions/) · [Distribution](https://developer.atlassian.com/platform/forge/distribute-your-apps/) · [Storage lifecycle](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/)
