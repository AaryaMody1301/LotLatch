# Phase 07 — Deploy LotLatch and prove independent judge access

Execute **Phase 07 only** for LotLatch. Read `AGENTS.md`, `docs/DEPLOYMENT_GUIDE.md`, `docs/JUDGE_INSTALLATION_GUIDE.md`, `docs/RULES_COMPLIANCE.md`, `docs/TEST_PLAN.md`, `docs/COST_BUDGET.md`, `docs/PHASE_STATUS.md` and the current release findings. Inspect actual repository/remote/branch, CI, tested commit, Forge app ID, developer space, deployment version and owned sites. Phase 06 must have passed with explicit live evidence and no release blocker.

Target 18 December 2026 IST. This prompt authorizes deployment of the verified LotLatch app to its recorded production environment, enabling the required sharing and controlled installation on the recorded owned judge-test site. Prepare and verify exact targets before acting. Existing authorizations persist; ask only if a target or consequential permission is genuinely ambiguous. No payment, Marketplace submission, mass outreach or unrelated account change is authorized.

## Production preparation

1. Use Forge app-review/builder/docs tools, GitHub and authenticated browser capabilities where actually available. Read latest official production/deploy/distribution documentation and exact CLI help. Direct CLI argument arrays only; never use upstream `deploy_forge_app.py`. Confirm locked dependencies and selected commit; no uncommitted accidental content.
2. Review scopes, egress, licensing, runtime and UI modules. Keep the submitted application unlicensed/shareable. Do not submit it to Marketplace or enable a paid license. Core remains Jira-only with no external backend. Rovo is optional and cannot obstruct installation/use when unavailable.
3. Run `npm ci`, `npm run verify` and `forge lint`; check relevant live evidence still matches the code. Execute supported `forge deploy -e production` and inspect the returned version. Record actual output and app/version/commit mapping. Deployment is not installation.
4. In the developer console choose **Sharing**, not organization-only access, and complete real required app details. Obtain the actual generated installation link. Do not invent URLs or infer success from a copied console page. Follow https://developer.atlassian.com/platform/forge/distribute-your-apps/ and `/environments-and-versions/`.

## Fresh-install proof

5. Use a second eligible site/admin context independent of the development installation. Confirm no developer credentials or pre-existing app data are needed. Follow the draft judge guide literally: install, select ordinary Jira project, configure allowed reviewer and seed the small synthetic example through the actual app. Record setup friction and fix the app/guide.
6. Run cap 500/allocated 420 request 120 denial 40 short, separate lot 60 success to 480, real retry without double allocation, different UUID duplicate-lot denial, source edit then 10 review-required, and human suspension/restoration evidence. Clearly label synthetic data and dual-role demo. Do not use hardcoded screenshots or developer-only backdoors.
7. Verify issue context and project page, no-Rovo behavior, current source permissions and quota/size protections. Keep tests bounded. Optional demo site has an expiry; record it and ensure the core judge path does not depend on expiring Rovo entitlement. Preserve closed records/slots; no generic reset.
8. Finalize judge setup instructions with prerequisites, scopes, actual link, exact actions, demo origin, limitations, troubleshooting and support information supplied by the user. Prepare rollback using a previously tested commit and current supported deployment method; do not assume arbitrary version downgrades or undo storage migrations.

## Verification, files and handoff

Expected deliverables: production release mapping, actual distribution link, `docs/DEPLOYMENT_GUIDE.md`, `docs/JUDGE_INSTALLATION_GUIDE.md`, sanitized `docs/evidence/PHASE_07.md` and any essential installation fixes. Browser screenshots/log excerpts must contain no credentials or unrelated private site data.

Use `phase/07-judge-ready`; commit docs/fixes and draft PR. Merge/tag only under established release authorization, after verifying the final exact commit. Report deployment and installation separately; a successful CLI exit is insufficient to claim judge readiness.

Exit PASS requires production deployment, usable share link and completed fresh-install workflow. If a second site cannot be accessed, state the precise unverified gate and finish independent guide/preparation work; do not claim independent installation. Update status/decisions/changelog and cost assumptions. Keep service/share link available throughout the official judging period (reverify dates). After PASS provide the full Phase 08 prompt.
