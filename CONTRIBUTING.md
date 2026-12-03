# Contributing to the proposed LotLatch build

Read AGENTS.md, docs/PRODUCT_REQUIREMENTS.md, docs/ARCHITECTURE.md and docs/PHASE_STATUS.md before changing code. Inspect the actual repository and preserve unrelated work.

Work within the active phase. Use small descriptive commits and meaningful tests for domain invariants, permission boundaries and live platform assumptions. Label synthetic fixtures; never commit secrets or employer data.

Pull request descriptions should explain the concrete problem, changed behavior, executed verification and unresolved limitations. Do not claim a live deployment from unit tests. Review changes before publishing and follow existing user authorization.

Keep documents synchronized with selected decisions. Use an isolated branch/worktree when concurrent agents work on different files. Do not force push or erase history.

Original application code is planned under MIT; dependencies and bundled assets preserve their own notices. The official Forge toolkit is separate upstream software and is not rebranded as LotLatch.

