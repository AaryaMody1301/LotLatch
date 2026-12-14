# LotLatch security reporting

LotLatch is a Jira evaluation app for synthetic data. It cannot certify compliance or control production.

Handle security findings privately through the site administrator and a verified owner contact. Never post account IDs, private Jira data, credentials, screenshots of private pages or exploit details in a public issue. See the [privacy notice](PRIVACY.md) for data handling. No dedicated public vulnerability-reporting endpoint is advertised.

Release blockers include authorization bypass, cross-installation disclosure, duplicate or over-cap allocation, lost accepted history, exposed credentials and misleading evidence states. See the [threat model](docs/SECURITY_THREAT_MODEL.md) and [test plan](docs/TEST_PLAN.md).

Use only authorized test environments and synthetic records. Do not test against other tenants or send unsolicited messages.
