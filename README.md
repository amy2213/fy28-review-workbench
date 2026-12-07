# FY28 Review Workbench
**1.1.0-rc.1 | Public synthetic-data demonstration**

Independent experimental grant-review assistant. Not an official agency product or an approved operational system. Do not enter or publish actual applications, internal workbooks/templates, nonpublic interpretations, credentials or restricted information.

[Open demonstration](https://amy2213.github.io/fy28-review-workbench/) · [Release notes](docs/RELEASE_NOTES.md) · [Acceptance status](docs/RELEASE_ACCEPTANCE.md)

## Capabilities
Five workspaces cover intake, budget analysis, contextual review, structural QA and scoped reviewer approval/export. Six findings: RFA §5.5(g), (h), (i), and Table B risks 11–13. Four category guides (GEN, HTX, VMH, VTC), 14 service branches, integer-cent calculations, reviewer classifications, optional manual structured AI exchange, evidence-linked review, responsive light/dark UI, and generic CSV, Word and JSON outputs. The optional integrated AI gateway is implemented but disabled pending live deployment and acceptance. No durable case storage or overall eligibility decision.

## Quick start
Expand Quick start & review guide and load the fictional example. Verify each original budget row, reconcile funding, assess expenses, services and risks, run QA, resolve concerns and attest. Download results. The example is not a completed review. Closing/reloading can lose entries; downloads remain on the device.

## Integrated AI (disabled)
See [gateway deployment and acceptance](docs/AI_GATEWAY.md). Separate Cloudflare Worker and OpenRouter secret bindings; fictional data only. The existing manual exchange remains available.

## Documentation
- [Architecture and technical debt](docs/ARCHITECTURE.md)
- [Reviewer guide](docs/REVIEWER_GUIDE.md), [policy traceability](docs/POLICY_TRACEABILITY.md)
- [Operational readiness](docs/OPERATIONAL_READINESS.md), [security boundary](docs/SECURITY.md)
- [AI exchanges](docs/AI_EXCHANGE.md), [recommendations](docs/RECOMMENDATIONS.md), [exports](docs/EXPORTS.md)
- [Engineering QA](docs/ENGINEERING_QA.md), [design QA](docs/DESIGN_QA.md), [design system](docs/DESIGN_SYSTEM.md)
- [Development history](docs/DEVELOPMENT.md), [changelog](docs/CHANGELOG.md)

## Local testing
Node 22: `node --test tests/*.test.mjs`. For browser tests install `@playwright/test@1.56.1`, run `npx playwright install chromium`, then `npx playwright test` (starts its own local server). To explore without tests run `python3 -m http.server 4173 --bind 127.0.0.1` and open http://127.0.0.1:4173/. CI uses Ubuntu 24.04.

Last verified baseline: 96568a10ee35b83d5db6a505922d2597db424501, CI run 47749073375 (13 native files, 15 browser tests, zero failures). The v1.0 candidate requires its own passing acceptance and deployment. Operational authorization remains open.
