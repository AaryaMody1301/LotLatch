# Phase 04 — native Jira product workflow

**PASS, 12 December 2026 IST.** The 11 December observations below describe the original run. [The next day's follow-up](PHASE_05.md) resolves the outstanding canonical browser gates before the Phase 05 product changes.

## Source and prerequisite evidence

Work is on `phase/04-product-ui`, [draft PR #5](https://github.com/AaryaMody1301/LotLatch/pull/5). The user's merged Phase 03 base is `df297b89106864e4403294e26da9457307449da9`, tree-equal to verified Phase 03 head4726673. Actual CI48547192019 succeeded and all53 baseline checks passed before implementation. The Phase 03 saved-capture validator explicitly returned `freshLiveRun=false`; its consumed races were not represented as new runs. The pure domain engine, conditional repository, registered identity, manifest scopes/entities/module keys and native resource path remain unchanged.

Implementation commit [5348ee0000772627cedf5fcebd01a89684223588](https://github.com/AaryaMody1301/LotLatch/commit/5348ee0000772627cedf5fcebd01a89684223588) passed [CI48732418609](https://github.com/AaryaMody1301/LotLatch/actions/runs/48732418609). Native navigation/field-error fix and current deployed runtime [ae1883ec87c35d520daa35ab8c23ef78db9cdb63](https://github.com/AaryaMody1301/LotLatch/commit/ae1883ec87c35d520daa35ab8c23ef78db9cdb63) passed [CI48734628952](https://github.com/AaryaMody1301/LotLatch/actions/runs/48734628952). Later support/evidence changes do not change this runtime. The support/evidence checkpoint records an open gate and does not change the runtime; its actual CI is checked separately before handoff.

## Implemented files and behavior

- `src/frontend/`: complete native project/issue coordinator, onboarding/project selection, settings, explicit synthetic setup, bounded local-filtered allowance cards, new request, current-description human review, allocation preview/confirmation, immutable receipts/journal, suspension and restoration. Existing `index.tsx` entry remains. No Vite, host, router framework, graph or model.
- `src/backend/workspace.ts`, shared workspace/contracts and focused Jira/authorization/demo/resolver extensions: bounded current-user discovery, strict key resolution followed by final numeric direct read, current source ADF and review token from the same observation, permission-filtered catalog/detail and explicit product demo. The domain engine and CES/CAS repository remain authoritative.
- Protective UNKNOWN views expose only current authorized parent/deviation references, UNKNOWN and observation time. No cached source identity, scope, lifecycle, quantities, revision, history or hidden-record count. Activation/allocation stay unavailable; current parent+reviewer+Edit permits suspension and readable restoration evidence permits closure.
- `src/frontend/client.ts`: freezes one semantic request/UUID, coalesces duplicate submits, reports timeout/transport uncertainty, safely retries that request and honors Retry-After without polling. A later access denial does not establish whether the earlier attempt committed. Page reload loses the local pending request; inspect accepted history before another request.
- `tests/unit/`, `tests/integration/`: focused React/controller/workbench/redaction/direct-read/demo coverage. Actual installed UI Kit exports are projected by exact-pinned test-only React renderer18.3.1/types18.3.1. The old technical frontend driver is archived under `tests/live/phase03-driver.ts`; no proof controls appear in the product.
- README, UI/API/test/cost specifications, notices, phase status/decisions/changelog and the captures below document actual behavior. Read-only deployment smoke explicitly accepts only the two authorized development targets.

## Actual development target

| Coordinate | Verified value |
|---|---|
| Registered app | `400d2e6b-d33d-46a2-8864-6c7850abfd2a` |
| Site / project | `aaryamody0113.atlassian.net`, KAN /10000 |
| Custom environment | `phase04-ux`, DEVELOPMENT, `7e9ef94e-ab79-4303-8466-08448802359a` |
| Installation | `f805bb49-9b0f-4f3c-a12f-20ecab931403`, major2 Latest/Up-to-date |
| First native product deploy |2.0.0 /5348ee0,11 Dec06:58:49.531Z |
| Runtime on 11 December | 2.1.0 / ae1883e, 11 Dec 07:14:24.759Z |
| Storage indexes | All16 ACTIVE |
| Manifest | Node24/256MiB/arm64; native issueContext/projectPage; storage:app, read:jira-work, write:jira-work unchanged |

The user explicitly approved this single fresh development environment because original default development3.4.0 contains ten lifetime deviations. That original installation and all accepted history remain intact. Closing does not free a slot. No new app/site, production deployment, share release or judge installation.

[Verified native workbench](https://aaryamody0113.atlassian.net/jira/software/projects/KAN/apps/400d2e6b-d33d-46a2-8864-6c7850abfd2a/7e9ef94e-ab79-4303-8466-08448802359a). The issue-context primary action navigated back to this exact environment, not default development.

## Commands and evidence levels

| Actual command/check | Result and scope |
|---|---|
| `npm ci --cache /workspace/work/npm-cache` | Exit0;436 packages. Upstream peer/deprecation/install-script policy warnings retained; no broad upgrade. |
| `npm run typecheck` | PASS, strict source/tests. |
| `npm run lint` | PASS, Biome error-on-warnings. |
| `npm run test:unit` | PASS,19 unit cases including8 UI/controller cases. |
| `npm run build` | PASS; native-source bundles/import/module wiring. |
| `npm run verify` | PASS at deployed runtime;66 total:28 domain,19 unit,19 integration; zero failures/skips. Final support rerun also passed66 checks with zero failures/skips; captured in phase04-verify-final-support.log outside the repository. |
| `node scripts/forge.mjs lint` | Exit0/no issues, using existing protected Forge launcher. |
| `forge deploy -e phase04-ux` through structured launcher | Both2.0.0 and2.1.0 succeeded, with official lint. |
| `forge install -e phase04-ux --site aaryamody0113.atlassian.net --product jira --confirm-scopes --non-interactive` through launcher | Success; actual existing-target installation, no new scopes. |
| Explicit `npm run test:live` with registered app/site/environment variables | PASS at07:35:11.614Z: `LIVE_COORDINATE_SMOKE_ONLY`,2.1.0 deploy/install metadata. Does not invoke product APIs or rerun races. |
| Project-only high-signal secret patterns |138 files/zero matches before first deployment; final project-only scan140 text files/zero high-signal matches/zero private-email files. Not a security audit. |
| Actual GitHub validation | Clean-install CI48732418609 and48734628952 SUCCESS; support/reporting head checked separately. |

Controlled tests cover shared integer/zone/ASCII validation, named fields and form submit, preview invalidation, no write before confirmation, one-flight duplicate submit, controlled post-commit acknowledgement drop and same-UUID receipt, timeout/synchronous failure, later denied evidence, Retry-After, historical receipt versus current drift, minimal UNKNOWN projection, current admin checks, no cross-invocation Jira cache, same-observation review and durable generic demo reconciliation. These establish contracts; they are not live network, browser focus or real403 evidence.

## Observed real native Jira workflow

[Chronological sanitized capture](phase04-live-2026-12-11.json) records actual browser observations and IDs, rather than pretending to be one resolver response. All records are synthetic. One real person performs separately recorded author and reviewer actions, visibly disclosed; no enterprise separation-of-duties claim.

1. Empty fresh installation: current admin verified; Space/Tab/Enter saved self-review policyrevision1. Explicit demo preview/checkbox created four planned TasksKAN-6 parent/KAN-7 source/KAN-8 second source/KAN-9 restoration and one allowance through actual accepted commands, without developer variables.
2. Canonical deviation`14f0195b-b39f-4954-9253-84571f99e44f`: limit500, actual accepted420 event at07:02:43.973Z, revision3, remaining80. New120 preview refused `INSUFFICIENT_ALLOWANCE`,40 short at07:03:30.971Z; refused preview offered no allocation button.
3. Ordinary request form: fractional cap1.5 gave an associated integer error; cap50 with explicit IST instants created`e8c22d88-fd79-4a45-b804-26dd0724efa7` at07:08:00.710Z. Human observed-source review approved at07:08:47.215Z. Label and UTC/IST rendering were actual.
4. Real source navigation initially opened a blank new tab. Supported relative `router.navigate('/browse/…')` fixed it; actual KAN-8 and parent issue navigation passed after2.1.0. Field errors for invalid dates/order/labels/predecessor and terminal byte limits were named explicitly.
5. Clearing only recorded synthetic KAN-8's description in Jira produced minimal source UNKNOWN discovery/detail. Ordinary activation/allocation absent. Authorized SUSPEND at07:22:37.998Z and deliberate CLOSE with readable KAN-9 restoration at07:24:25.190Z returned redacted UNKNOWN receipts. Fresh catalog retained the protective row; closing did not free a slot. This was unavailable description on a readable issue, not revoked access.
6. On 11 December, automation could not observe the original pending state. Its tab disappeared and an independent read at 11:28:49.551Z still showed 420 at revision 3. No success was inferred. A fresh read on 12 December again showed 420 before a controlled browser timeout on the same real installation.
7. On 12 December a second tab verified revision 4 at 480 before the first tab retried. The same UUID returned that receipt. An independent UUID for the same normalized lot was rejected. Editing the selected description invalidated a previous confirmation and a fresh 10-unit proposal. See [the before-retry journal](phase05-screenshots/before-retry.jpg) and [recovered receipt](phase05-screenshots/replay.jpg).

## Accessibility and visual evidence

Actual keyboard Space/Tab/Enter configured reviewer; Enter submitted the lot preview; Escape dismissed native confirmation and returned focus to Record allocation. Field labels/errors were read from native DOM. Real loading/empty/validation/refusal/receipt/protective states were observed. Workbench content measured505px; issue-context primary action335px. Document clientWidth/scrollWidth both1180px. Native selected contrast ratios were13.2:1 for warning text and5.2:1 for primary button text.

200% zoom is **NOT VERIFIED**: the browser shortcut caused no observed change and no zoom API was offered. No all-browser/WCAG certification or independent usability participant claim. Full-desktop capture was previously auto-review rejected for unrelated-window privacy; only owned Jira tab captures are included. A bad sidebar-only narrow screenshot was excluded rather than misrepresented. Capture bounds were corrected and each published image inspected.

![Real native120-unit refusal,40 short](phase04-screenshots/120-shortfall.jpg)

![Real source UNKNOWN closure receipt](phase04-screenshots/unknown-closure.jpg)

![Real native Jira issue context](phase04-screenshots/issue-context.jpg)

## Cost, security and limits

Additional purchases **₹0**. Reused installed Node24.22.3/npm11.19.1/Forge16, exact SDK lockfile, protected CLI login and signed-in browser. No credential values read, new token, card/plan, paid runner, external service/model/host, production deployment or reset. Same minimum scopes; server authorization precedes stored-data return, with no denied-asUser→asApp promotion.

[Actual usage-table capture](phase04-cost-2026-12-11.json), Dec1–11: $0 extra/$0 forecast; functions51.7268/200000 GB-seconds, reads0.0003/0.1GB, writes0.0001/0.1GB, logs0GBrounded; models/containers/SQL/object store0. One-hour lag, rounding and all-environment aggregation apply; estimator projections excluded. This is not an invoice or hard spending cap. January billing continuity remains a pre-judge watch item.

Jira reads and Forge commits are separate systems; observation time describes the residual freshness boundary. Real second-user403/revocation remains untested; controlled negative tests and unavailable-description proof are clearly separate. Pending state lasts only while the page remains open. Ten total deviations and ten configured policies/installation, final two events/2KiB reserved, no refunds/amendments/extensions/reset or physical-usage/control claim. Broader security/dependency/scanner review stays Phase06; production/independent install stays Phase07.

## Exit gate

**PASS.** The native workflow was completed with a controlled 300 ms client deadline for one real synthetic allocation on development build 2.2.0. Physical network loss remains unverified. The original [11 December capture](phase04-live-2026-12-11.json) is preserved as a point-in-time record. [12 December evidence](phase05-live-2026-12-12.json) supersedes its pending fields. The later build 2.3.0 restores the ordinary deadline.

## Official references consulted

Fresh official UI Kit, form/modal/ADF renderer/component, issue-context/project-page, bridge router, Jira issue/project and Forge environment documentation was read alongside the installed SDK types. Relevant primary references: [UI Kit](https://developer.atlassian.com/platform/forge/ui-kit/), [issue context](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-issue-context/), [project page](https://developer.atlassian.com/platform/forge/manifest-reference/modules/jira-project-page/), [router](https://developer.atlassian.com/platform/forge/apis-reference/ui-api-bridge/router/), [Node runtime](https://developer.atlassian.com/platform/forge/function-reference/nodejs-runtime/). No callable Forge documentation MCP was available; official pages and installed declarations supplied the current API evidence. The already-installed official Forge builder guidance was used without its unsafe Python deployment wrapper.

## Final review and verification

A prior catalog could remain in browser state after a selected-detail denial. The coordinator now invalidates it before selection and mutation, then checks authority again on return. A controlled regression proves earlier scope stays hidden after denial. [PR #5](https://github.com/AaryaMody1301/LotLatch/pull/5) head `325c465` passed [CI 48774929523](https://github.com/AaryaMody1301/LotLatch/actions/runs/48774929523). Merge `eab9125` has the same tree and passed [CI 48786208145](https://github.com/AaryaMody1301/LotLatch/actions/runs/48786208145). Both later development builds contain the correction.

The earlier support checkpoint `42056c4` passed [CI 48774284013](https://github.com/AaryaMody1301/LotLatch/actions/runs/48774284013) while the browser gate was still open.

During construction of this regression, typecheck caught an incorrect helper import and lint rejected non-null assertions. Both were corrected; no checks were weakened. The final verify has28 domain +20 unit +19 integration, zero failures/skips. Forge lint again exited0/no issues.
