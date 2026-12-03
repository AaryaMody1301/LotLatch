# Security policy — research baseline

LotLatch is a proposed prototype, not a certified quality or production-control system. No application is deployed at this stage.

During development, handle security findings in private repository channels or through the owner's verified contact route. Do not include credentials, confidential Jira contents or exploit traffic against third-party tenants. A public reporting endpoint is not established yet.

Release-blocking issues include authorization bypass, cross-tenant disclosure, duplicate/over-cap allocation, lost accepted history, secrets exposure and misleading evidence states. See docs/SECURITY_THREAT_MODEL.md and docs/TEST_PLAN.md for the exact release gates.

Test only the participant's authorized test environments. No unsolicited scans, messages or public disclosure are authorized by this research task.

