# Focused source review: Atlassian Forge Skills

Reviewed 2 December 2026. Upstream https://github.com/atlassian/forge-skills at commit `d3dfd7c428d85c4f899d5262ccec739a8e13a86e`. Local checkout: `/workspace/scratch/6a5c9aae5d6b/tooling/forge-skills`.

This was a targeted static inspection of packaging, executable helpers, credential handling and remote-download paths. No helper, scanner, scaffolder, deployment, package lifecycle script or malicious test fixture was executed. It is not a complete security certification.

## Recommendation

The unmodified portable package can be installed through a supported host mechanism for its instructions and official documentation MCP endpoints, while recording the limits below. **Do not automatically execute every bundled helper.** Prefer the documented direct Forge CLI path for deployment. Keep the upstream commit/license intact and avoid claiming a successful account-level plugin install from a local checkout alone.

## Packaging and passive loading

- Root `plugin.json` identifies `forge-skills` version 0.1.0, Apache-2.0, official Atlassian upstream. Seven `skills/*/SKILL.md` entries exist.
- Root `mcp.json` uses streamable HTTP: `https://mcp.atlassian.com/v1/forge/mcp` and `https://mcp.atlassian.com/v1/ads/public/mcp`.
- `.mcp.json` supplies the same URLs in another host format. A host may prefer one format and ignore the other; verify tool availability rather than infer it from file existence.
- No executable startup hook appears in these root configs. No embedded credential or token in the inspected configs.
- The app-builder helper package has a Playwright dependency but no lifecycle script. It does not need npm installation merely to load the Markdown skills/MCP definitions.
- Host compatibility remains a runtime question: root portable manifest validation does not prove ChatGPT will attach MCPs. Confirm skill registration and a successful read-only docs tool call after installation.

## Concrete helper concerns

| Finding | Source location | Practical response |
|---|---|---|
| Shell interpolation in deployment helper | `skills/forge-app-builder/scripts/deploy_forge_app.py`, `run_command`, `register_app`, `deploy_app`, `install_app`, `get_app_logs` | `subprocess.run(..., shell=True)` consumes f-strings containing CLI values such as site, environment, product and space ID without robust shell quoting. Do not call this wrapper with untrusted/unsanitized values. Prefer direct Forge subprocess argument arrays and validate actual app/site targets. |
| Fragile compatibility assumptions | Same helper | Login success depends on parsing “Logged in as”; app-ID presence uses a substring test; registration comments admit flag uncertainty; product detection scans text. Direct CLI plus parsed manifest/actual status is more reliable. |
| Broad stdout/stderr/log echo | Deployment helper and scaffold helpers | Helpers print command failure stdout/stderr; `--show-logs` prints raw Forge logs. They do not intentionally print API-token env vars, but upstream CLI/app output could contain sensitive data. Avoid verbose/raw-log publication and redact before sharing. |
| Inherited environment / attribution | Both `forge_env.py` helpers | They copy environment and stamp `ATL_FORGE_ATTRIBUTION_SKILL_NAME`. Existing `ATL_FORGE_ATTRIBUTION_*` fields are preserved and described as forwarded to Atlassian. Do not put secrets in attribution variables; environment inheritance is not a reason to dump environment contents. |
| Automatic terms flag during scaffolding | `create_forge_app.py`, `scaffold_connector.py` | Helpers append `--accept-terms`. Invoking them is an external app registration/terms action, not passive package installation. Respect task authorization and secure account setup; do not run during research. |
| Connector template's credential storage and interpolation | `skills/forge-connector/scripts/scaffold_connector.py` | Generated code saves whole `config` with `storage.set`; config can include `api-key`. It constructs YAML/TS with supplied text and fetches a configurable API URL with a bearer token. Do not use this generic template unreviewed. Our Jira-only app needs no connector or third-party API key. |
| Legacy and draft generated connector code | Same connector script | Template contains TODO fetching and older `@forge/api` storage imports. Validate exact modules and scopes against current docs before use. Scaffold generation is not functional integration evidence. |

The deployment wrapper's shell construction is a source-level risk; no exploit was executed. The exposure is a local helper receiving inputs, not a deployed internet-facing service. Installation alone does not run it.

## Remote fetches and downloaded executable review

- `list_templates.py` performs an HTTPS JSON read from `https://forge-templates.us-west-2.prod.public.atl-paas.net/templates.json` with a timeout. It parses data; it does not execute the fetched text.
- `run_static_analysis.sh` pins FSRT v0.1.1 from `atlassian-labs/FSRT` and OpenGrep 1.16.2 from `opengrep/opengrep`, verifies per-platform SHA-256 digests, then runs the binary locally. The PowerShell version also verifies SHA-256. This is deliberate remote binary download/execution, not a no-network operation.
- The scanner scripts describe FSRT's first-run API-specification fetch. No source-code upload was found in the inspected wrappers; do not extend that finding into a claim that downstream binaries were fully audited.
- Existing scanner binaries can be reused without a fresh hash check in some paths. Use only trusted cached binaries, or verify their expected digest before executing; do not run a file simply because it is executable and named `fsrt` or `opengrep`.
- The `evals/fixtures/*/vulnerable` files intentionally contain insecure patterns such as `eval` and raw secrets. They are scanner test data and should never become app source or be deployed.
- `npm install` in application helpers runs dependencies' installation scripts by normal npm behavior. Review target lockfile/dependencies before invoking; no package installation was done in this review.

## Suggested build-guide addition

> Use the installed Forge skills as current workflow/reference aids. For deployment, call the official Forge CLI directly with structured arguments and verified targets; do not invoke the upstream Python deployment wrapper at reviewed commit d3dfd7c without fixing/reviewing its shell construction. Do not execute connector helpers because the selected app has no external connector. Run security helpers only for an authorized scan, preserving checksum verification and recording tools that did not run. Never paste tokens into chat or include secrets in attribution fields or logs.

## What remains unverified

- A private package was subsequently saved and its contents read back; enabled state and callable MCP tools remain unverified. Browser security policy blocked the activation page.
- Availability and functionality of both official MCP services in the current account.
- Forge CLI16.0.0 was subsequently installed and verified. Analytics were disabled; whoami reported Not logged in. Secure login and actual deployment remain pending.
- Scanner binaries, transitive Python/npm dependencies and upstream service internals.
- Changes after the reviewed commit.

