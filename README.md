# FY28 Review Workbench

**Public pilot · 2026-12-23** — [Open the fictional practice case](https://amy2213.github.io/fy28-review-workbench/?practice=vmh). Integrated AI is available over HTTPS with a demo code and explicit consent. Both passes returned partial drafts in the VMH pilot. One initial request failed before a successful retry. Review missing targets, verify every citation and complete unresolved work manually. This pilot has no operational approval or cross-category model acceptance.

**1.1.0-rc.1 | Public synthetic-data demonstration**

Independent experimental grant-review assistant. Not an official agency product or an approved operational system. Do not enter or publish actual applications, internal workbooks/templates, nonpublic interpretations, credentials or restricted information.

[Open demonstration](https://amy2213.github.io/fy28-review-workbench/) · [Release notes](docs/RELEASE_NOTES.md) · [Acceptance status](docs/RELEASE_ACCEPTANCE.md)

## Capabilities
Five workspaces cover intake, budget analysis, contextual review, structural QA and scoped reviewer approval/export. Six findings: RFA §5.5(g), (h), (i), and Table B risks 11–13. Four category guides (GEN, HTX, VMH, VTC), 14 service branches, integer-cent calculations, reviewer classifications, optional manual structured AI exchange, evidence-linked review, responsive light/dark UI, and generic CSV, Word and JSON outputs. The separate AI gateway is deployed and has demonstrated live two-pass connectivity with fictional data. AI suggestions are experimental and never set reviewer verification. No durable case storage or overall eligibility decision.

## Quick start
Expand Quick start & review guide and load the fictional example. Verify each original budget row, reconcile funding, assess expenses, services and risks, run QA, resolve concerns and attest. Download results. The example is not a completed review. Closing/reloading can lose entries; downloads remain on the device.

## Previous build status | 2026-12-07
See the [build status and next checkpoint](docs/BUILD_STATUS.md) for the verified commit, deployment evidence, pilot findings and remaining gates. The latest code passed 14 native test files and 16 browser tests. Live AI quality did not pass acceptance: two nonempty responses, three empty responses, two validation failures and one quota rejection across eight planned requests. Corrective code passed CI; updated Worker deployment and live retest remain unconfirmed.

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

Latest verified code baseline: Code revision: `82ded2245d6c4932240312ef475ac475d25cff38`. [Release Acceptance #47824726425](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824726425): 14/14 native test files, 16/16 Chromium tests, zero failures; four fictional manual-review/engine flows, mocked gateway regressions and export tests. [Pages #47824725099](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824725099): successful for the same revision. 1,000-row parser/calculation smoke: 11.9 ms on CI runner; not end-to-end review time. Operational authorization remains open.
