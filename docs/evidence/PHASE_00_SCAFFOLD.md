# Phase 00 registered scaffold provenance

Registered on **4 December 2026, Asia/Kolkata**, after the previous day's HTTP 503 failures cleared. This is registration evidence, not deployment, installation or live-test evidence.

- Official Forge CLI: **16.0.0**, reusing existing Node **24.22.3** and npm **11.19.1**.
- Command: official `forge create LotLatch --template jira-issue-panel-ui-kit --directory /workspace/work/lotlatch-registered --developer-space-id 0d072640-c92c-4258-9851-c5083d276046 --skip-dependencies --accept-terms --non-interactive`, through the existing argument-array launcher. The user explicitly approved these exact app-registration terms in this session.
- Actual result: exit 0, template downloaded, app registered, environments created. No new account, token, Space, paid plan or card was needed.
- Real generated app ID: **ari:cloud:ecosystem::app/400d2e6b-d33d-46a2-8864-6c7850abfd2a**.
- Verified Developer Space: **LotLatch**, **0d072640-c92c-4258-9851-c5083d276046**; both console creation and subsequent authenticated CLI listing verify it.
- Official generated runtime: `nodejs24.x`, `256` MiB, `arm64`; preserved in the integrated manifest.
- Forge created development, staging and production environments by default. Only development deployment is in scope; environment existence is not a production deployment.

The generated files were inspected before integration, including its AGENTS.md, manifest, source, package, lockfile and lint configuration. The original generated directory is retained outside the repository. The researched repository AGENTS.md and TypeScript/native-module requirements remain authoritative for this project; template boilerplate instructions were not copied over them.

| Original generated file | SHA-256 |
|---|---|
| manifest.yml | 6c1aa0db4ff756023a871c66deee32204982dd4dc4e79a21430544749ecf2dc4 |
| package.json | 1324d25ef5aeb5611a00f9bffb5ae1ce89738bd73a755d6dd62b35e6b878265f |
| package-lock.json | e969689ea9e0b7036d74a4579d97d89adf9867c726fcde1fd987ce1648b48e61 |

The downloaded package identifies template version `1.1.54-next.4` with Bridge `7.4.0-next.4` and React SDK `12.6.0-next.2`. Its included lockfile instead identifies `1.1.53`, Bridge `7.3.0` and React SDK `12.5.0`. These are observed scaffold inconsistencies, not a verified installation. The template was created with dependency installation skipped.

Integration preserves its generated identity/runtime and replaces the hello-world issue panel with the two required native modules. The previously verified Phase 00 TypeScript proof, live driver, tests, exact stable dependencies and lockfile move from `proof/phase00/` to the application root. The existing node_modules installation is reused; package/lock metadata is reconciled using `npm install --package-lock-only --ignore-scripts` and the existing task cache. No duplicate CLI, unsafe deployment helper, template logging of requests, external backend or speculative scope is introduced.

The deployable manifest has only `storage:app` and `read:jira-work`; native `jira:issueContext` and `jira:projectPage`; development-only guarded resolver; and the two typed proof entities. The fixture remains cap 100, at most four journal events/4 KiB, with one fixed state and summary and no reset/delete endpoint. This is Phase 00 feasibility code, not the product evaluator or Phase 01 foundation work.

Subsequent real bundling caught the preparation config's global noEmit setting. Commit f7020b2 permits Forge emission, uses standard extensionless imports and keeps local type checking explicitly non-emitting. Node 24's built-in resolver hook runs the same tests without adding a dependency. Deployment then passed as 2.0.0; a later guarded diagnostic/recovery extension passed as 2.1.0. See the final Phase 00 report for exact tested hashes and live evidence.
