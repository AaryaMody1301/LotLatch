# Phase 07 · Production and independent installation

**14 December 2026 IST · BLOCKED at distribution and fresh installation.** Production deployment passed. The public support and privacy details and an independent site remain unconfirmed. This report does not establish judge access.

## Release identity

- [PR #7](https://github.com/AaryaMody1301/LotLatch/pull/7) was already merged. Its [head CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/49079511416) and [main CI](https://github.com/AaryaMody1301/LotLatch/actions/runs/49079737554) both passed. Verified by GitHub and `git fetch origin main`. The [reviewed head](https://github.com/AaryaMody1301/LotLatch/commit/bff0ca3ac7b77fdc953a5d4259a36bf508f42446) and merge share tree `8abcce373e079f4c42a107441094facaa5fd0979`.
- `git switch -c phase/07-judge-ready origin/main`. Deployed [`e28b3dc6b617ce0abce5583a63004624fb9c68ae`](https://github.com/AaryaMody1301/LotLatch/commit/e28b3dc6b617ce0abce5583a63004624fb9c68ae) from a verified clean checkout. `git diff --exit-code c1281ab HEAD -- src package.json package-lock.json manifest.yml` passed. [Phase 06 report](PHASE_06.md) and [live capture](phase06-live-2026-12-13.json) describe this runtime, including the ordinary 2.5.0 development client and the explicitly shortened wait on the separate development race build.
- App `400d2e6b-d33d-46a2-8864-6c7850abfd2a`, LotLatch Developer Space `0d072640-c92c-4258-9851-c5083d276046`. Verified console app owner/admin and matching protected CLI login. Target `production`, environment `b128e589-5269-4af7-b1fe-c950abf4c0c3`. Previous production major 1 had zero scopes, modules or functions. Initial `install list` showed two development installations on one Jira site, no production installation.
- SHA-256 for `package-lock.json` is `d5abd8a178096d170f98e61e7a8f8fe7101ac068249b713168471f7e1cf3e434` and for `manifest.yml` is `af3d02cc8daf8fa7a11fd4fe499493be018db04359ede14237fd78ee6d9c029c`.

## Commands and outcomes

Node 24.22.3, npm 11.19.1, Forge CLI 16.0.0. Existing protected configuration and `node scripts/forge.mjs` passed explicit argv to the official CLI. No upstream deploy helper. Used the installed Forge builder and app review skills and current official HTTPS references. No callable Forge docs MCP was available.

| Check | Evidence |
|---|---|
| `npm ci --cache ../npm-cache` | PASS, 436 packages in 46 s. Existing React peer, whatwg-encoding deprecation and install-script notices. |
| `npm run verify` | PASS, typecheck, Biome, 31 domain, 21 unit, build, 24 integration. Zero failed or skipped. |
| `npm audit --json` | Exit 1, eight moderate entries, zero high or critical. Same css-what, glob and minimatch families as the previous review. No new dependency or forced major override. |
| `forge whoami`, `environments list`, `install list`, `deploy list --json`, `version list -e production --json` | Verified identity, target, installation state and previous version. An initial `deploy list -e` check rejected the filter. Used JSON history filtered by environment. |
| `forge lint` | No issues found. Deploy also ran lint. |
| `forge deploy -e production --non-interactive` | Exit 0. See sanitized CLI lines below. |
| `forge deploy list --json`, `forge version list -e production --json` | Success created 05:52:49.573 UTC, major 2 recorded 05:53:05.273 UTC. Console also showed Dec 14, 2026 05:52:49 UTC. |
| `forge storage entities indexes list -e production` | 16 ACTIVE across eight entities including default indexes. |

```text
Running forge lint...
No issues found.
Deployed LotLatch to the production environment.
We've detected new scopes or egress URLs in your app.
ℹ The version of your app [2.0.0] that was just deployed to [production] is eligible for the Runs on Atlassian program.
```

## Forge review

| Severity | Source | Finding | Location | Verification |
|---|---|---|---|---|
| Info | manifest | Scope notice relative to empty major 1 | manifest.yml:23–27 <pre><code>    - storage:app<br>    - read:jira-work<br>    - write:jira-work</code></pre> | Production shows three scopes, zero egress entries, no remotes and requiresLicense false. No existing production site required an upgrade. |
| Info | resolver | User-scoped evidence | src/backend/jira.ts:45 <pre><code>api.asUser().requestJira(path, init)</code></pre> | Server principal and current permissions remain mandatory. No asApp escalation. Development-only controls remain gated. |
| Info | frontend | One native UI resource | src/frontend/index.tsx:4 <pre><code>ForgeReconciler.render(&lt;App /&gt;);</code></pre> | Published metadata lists one Jira issue context, one project page and one function. No Rovo module. |
| Warning | general | Obsolete deployment guide | docs/DEPLOYMENT_GUIDE.md:3 at e28b3dc <pre><code>No app exists yet.</code></pre> | Replaced the research procedure with the [release map and recovery steps](../DEPLOYMENT_GUIDE.md). |

## Distribution and installation

The signed-in console initially showed **Not sharing**, no listing and no installation link. **Sharing with anyone** is the current external option. The unsaved form requires Company/Department, customer support, privacy policy and a personal-data declaration. Proposed a project label, public GitHub Issues for non-sensitive questions and a [privacy notice](../../PRIVACY.md). No personal email was published. No paid license, Marketplace action or change to either development installation.

Only the previously used development site appeared in the recorded inventory and the administration site selector. A separate Forge demo site would require site provisioning authorization. No production install, Jira project setup, new fixture or role test was inferred from the deployment. The [judge guide](../JUDGE_INSTALLATION_GUIDE.md) contains an unexecuted test procedure.

| Required production check | Current evidence |
|---|---|
| Generated Jira installation link and second-site consent | Pending public details and site selection |
| Fresh empty page, reviewer save, four Tasks, approved 420/500, both Jira modules | Not run on production |
| 120 short by 40, 60 to 480, same-operation replay, new duplicate, source drift and refusal of 10 | Not run on production. Development evidence remains dated |
| Suspension, reviewed restoration, retained slot, permission and size safeguards | Local controls and prior development tests only |

## Operating limits

See the [billing recheck](../COST_BUDGET.md#phase-07-continuity-check) and [schedule](../RULES_COMPLIANCE.md#phase-07-schedule-recheck). ₹0 additional purchases. No guaranteed uptime, free cap, compliance certification or cross-service transaction. Account IDs are retained in reviewer configuration and accepted history. No personal-data reporting job or individual erasure flow was added. Review applicable [Atlassian privacy obligations](https://developer.atlassian.com/platform/forge/user-privacy-guidelines/) before use beyond the controlled evaluation.

Official references checked on 14 December include [deploy](https://developer.atlassian.com/platform/forge/cli-reference/deploy/), [install](https://developer.atlassian.com/platform/forge/cli-reference/install/), [environments](https://developer.atlassian.com/platform/forge/environments-and-versions/), [sharing](https://developer.atlassian.com/platform/forge/distribute-your-apps/), [demo sites](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/) and [versioning](https://developer.atlassian.com/platform/forge/versions/).
