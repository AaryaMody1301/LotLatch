# Third-party notices

The existing MIT [LICENSE](LICENSE), recorded in decision D18, applies to original LotLatch code. It does not relicense dependencies, Atlassian services or upstream reference material.

The committed lockfile records exact dependency versions and integrity hashes. Retain license/notice files distributed in installed packages and any redistributed bundles. Direct dependencies at the Phase 01 foundation:

| Component | Terms recorded in its installed package |
|---|---|
| @forge/api, @forge/bridge, @forge/kvs, @forge/react, @forge/resolver | `LICENSE.txt`: copyright Atlassian; use subject to [Atlassian Developer Terms](https://developer.atlassian.com/platform/marketplace/atlassian-developer-terms/) |
| React, @types/react, @types/node, esbuild | MIT |
| TypeScript | Apache-2.0; retain its NOTICE.txt |
| Biome | MIT OR Apache-2.0; package also preserves ROME-LICENSE-MIT |
| yaml | ISC |

Phase 04 adds exact-pinned `react-test-renderer`18.3.1 and `@types/react-test-renderer`18.3.1 (MIT) for controlled component tests only. These do not enter the deployed native UI bundle. Jira/Atlassian interface screenshots in the evidence retain their owners' marks and are included to document the working integration; the original-code MIT license does not relicense that interface.

The Forge builder guidance was read from [atlassian/forge-skills](https://github.com/atlassian/forge-skills/tree/d3dfd7c428d85c4f899d5262ccec739a8e13a86e) (Apache-2.0). That upstream checkout and its deployment scripts are not vendored into LotLatch. GitHub Actions are referenced by verified commit SHA, not copied into app code.

This concise inventory does not replace the transitive packages' own licenses or final release review.
