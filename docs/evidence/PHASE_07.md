# Phase 07 · Production and independent installation

**14 December 2026 IST · PASS.** Production 2.0.0 deployed, external sharing enabled and the [Jira installer](../JUDGE_INSTALLATION_GUIDE.md) used successfully on a fresh second site. Both native views and the full synthetic workflow passed with a single administrator.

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

**Sharing with anyone** is active. The [judge guide](../JUDGE_INSTALLATION_GUIDE.md) contains the generated Jira link, [support](https://github.com/AaryaMody1301/LotLatch/issues) and [privacy notice](https://github.com/AaryaMody1301/LotLatch/blob/c13bad5032409f3bbf109e7ee4a2372972461b5d/PRIVACY.md). The console initially showed **Not sharing**. After owner approval, saved **LotLatch (independent project)** with these two public URLs, declared personal data storage and selected Jira alone. No personal support address, paid license or Marketplace listing. The console still showed external sharing after the run. The installer used and the guide link matched the console value (1,444 characters). Do not regenerate it.

1. With authorization, ran `forge site provision --non-interactive`. The CLI timed out watching provisioning. The same command then reported the existing active demo site `one-atlas-hasr.atlassian.net`, expiring **14 March 2027**. The app runs on Forge. Judges can install on their own eligible Jira sites independently of this temporary site.
2. Opened the generated link in signed-in Chrome. Reviewed **View Jira issue data**, **Create and manage issues** and **App Storage scope**. Chose **Get app**, selected only the new site and Jira, clicked **Install** at about 07:58:36 UTC and observed **Installation successful** by 07:59:20. No CLI install, app data import or contributor setup.
3. `forge install list --json` independently confirmed the following row at 07:59:38 and after closure. Major 2 matches the verified production deployment. The CLI installation row alone does not establish the minor version.

```text
site          one-atlas-hasr.atlassian.net
product       Jira
environment   production
id            35b5f9e6-5e7a-4c6e-a36f-026dd66225cb
majorVersion  2 (Latest)
appVersion    2
status        Up-to-date
```

The second site had its own project, configuration and ledger. The owner used the same signed-in administrator identity on both sites. The installer and app required only the normal Jira interface and permissions during this run. An unrelated non-contributor account and third-party tenant policies were not tested.

## Production walkthrough

**14 December 2026, UTC.** Production 2.0.0, private team-managed software Kanban project **LotLatch Judge Test** (LJT). All data synthetic. One administrator demonstrated author and reviewer roles. The following are sanitized browser observations, with event times from the app.

- The new board had no work items. Opened **2 more tabs → LotLatch** at 08:00:38.955. The app selected LJT. Settings showed administrator access GRANTED and no reviewer policy. Included the signed-in reviewer, saved policy revision 1 and saw the empty catalog by 08:00:58.071.
- In **Synthetic demo**, reviewed the proposed writes and self-review, then started setup at 08:01:19.327. The app reported all three ledger steps, no pending Jira creation and **Synthetic ledger ready** by 08:01:42.432. About 23 seconds for setup and 64 seconds from opening the app, including operator actions. The guide now points to the overflow menu and names the four Task roles.
- Run suffix `ab7334c6`. Jira Tasks LJT-1 parent, LJT-2 source, LJT-3 otherSource and LJT-4 restoration. Deviation `04ad7221-09ea-4a13-9d64-2ba236ae6c9b`, DEMO-PART / DEMO-SITE. Start `2026-12-13T08:01:21.038Z`, expiry `2027-01-13T08:01:21.038Z`. Each fresh setup calculates its own dates. This example is now closed.

| UTC | Live action and result | Durable state |
|---|---|---|
| 08:01:35.113 – 08:01:40.959 | CREATE, APPROVE at 08:01:38.764, then ALLOCATE for DEMO-INITIAL-420 | Revision 3, 420/500, 80 remaining, 3,615 bytes |
| After setup | CHECK-120 preview returned INSUFFICIENT_ALLOWANCE, 40 short. Reopened the workbench after a session break before confirming any 60. | Revision 3 unchanged |
| 11:43:18.458 | Confirmed CHECK-60 once with a 32-second delay on that tab. Receipt accepted at 11:43:19.553. An independent read saw it by 11:43:37.851. | Revision 4, 480/500, 20 remaining, 4,225 bytes |
| 11:43:43.710 – 11:44:01.445 | OUTCOME_UNKNOWN after the ordinary 25-second client timeout. Matched the pending ID to receipt 4, restored normal speed and chose **Retry pending operation safely**. UI returned **Original receipt recovered — no new allocation** with the original acceptance time. Removed the temporary profile. | Revision 4, same four events and 480 allocated |
| 11:44 | Confirmed a separately previewed 60 for ` check-60 ` in another tab. New UUID declined with ALREADY_ALLOCATED and VERSION_CONFLICT. Rechecked, then previewed the same normalized lot with 10 and got ALREADY_ALLOCATED. | Revision 4, 480/500 |
| 11:44:56.753 | Expanded LotLatch on LJT-1. Active, eligible for one unit as observed, remaining 20, expiry 13 Jan 2027 at 13:31 IST with UTC detail. **Open full allowance workflow** reached LJT and showed the same balance. | 480/500 |
| 11:45:39.678 | Used **Open LJT-2 in Jira**, appended “Synthetic revision B.” to Description and saved. CHECK-10 fit the balance but required review with SOURCE_CHANGED. | Revision 4, four events |
| 11:45:59.479 | Confirmed suspension for the synthetic source change. New allocations unavailable. | Revision 5, 4,621 bytes (+396) |
| 11:46:02.092 – 11:46:16.358 | Read synthetic restoration LJT-4 in Jira and observed it in the app. Used the reviewer form, a synthetic-only assertion, deliberate checkbox and final confirmation. | Revision 6, CLOSED, 5,263 bytes (+642) |
| 11:46:21.089 onward | Reopened the closed record from the authorized list. Receipt 4 retained the ID and time below. The unused 20 cannot be allocated. | Six events, 480/500, one lifetime slot retained |

```text
pending / accepted / replayed   4926641b-7c89-4ab4-aec9-4ea8f867c105
accepted at                    2026-12-14T11:43:19.553Z
declined separate submission    a4205ba3-45bd-465a-bd64-1199d39dc1ba
approved description SHA-256   ec18ef302647b8d1e996788106fdaeb76d79d2443db371981ddc5680e74d7ed8
changed description SHA-256    525f61786d8748d35cd2a63dd530aa370e716b8cc69fd8a75cf97f6f480a5fec
```

**Limits of the live test.** The current actor could read the parent, source and restoration. No access revocation or separate non-reviewer was exercised here. The ordinary Jira host offered Rovo Chat. Neither module used it, no Rovo module was deployed and there was no entitlement change. Earlier Free-site results and the [quality review](PHASE_06.md) cover separate development and local checks. Production showed both ten-item warnings and the 50-event / 32 KiB journal with terminal reserve. The terminal deltas were each below 1 KiB. Boundary enforcement (48 events / 30 KiB ordinary, 1 KiB summary, separate ten-policy and ten-record caps) uses the same reviewed code. No quota saturation, reset or race harness ran on production.

## Operating limits

See the [billing recheck](../COST_BUDGET.md#phase-07-continuity-check) and [schedule](../RULES_COMPLIANCE.md#phase-07-schedule-recheck). ₹0 additional purchases. No guaranteed uptime, free cap, compliance certification or cross-service transaction. Account IDs are retained in reviewer configuration and accepted history. No personal-data reporting job or individual erasure flow was added. Review applicable [Atlassian privacy obligations](https://developer.atlassian.com/platform/forge/user-privacy-guidelines/) before use beyond the controlled evaluation.

Official references checked on 14 December include [deploy](https://developer.atlassian.com/platform/forge/cli-reference/deploy/), [install](https://developer.atlassian.com/platform/forge/cli-reference/install/), [environments](https://developer.atlassian.com/platform/forge/environments-and-versions/), [sharing](https://developer.atlassian.com/platform/forge/distribute-your-apps/), [demo sites](https://developer.atlassian.com/platform/forge/provision-a-demo-development-site/) and [versioning](https://developer.atlassian.com/platform/forge/versions/).
