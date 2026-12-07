# Architecture and technical debt | 1.1.0-rc.1
## Boundaries
Static HTML/CSS and ES modules. Browser-local case session; separate optional Cloudflare Worker calls OpenRouter for fictional data only. Integrated browser access is disabled pending acceptance. All public usage is fictional only. Intake and source capture flow into evidence, scoped engines, structural audit, snapshot-bound human approval and local exports. Optional manual AI JSON is untrusted and validated before draft application.
| Layer | Modules | Responsibility |
|---|---|---|
| Source | engine/budget.mjs, data/evidence.mjs | Parse, cents, preserve original rows and evidence IDs |
| Authority | rules/core.mjs, expense-screen.mjs, category-catalog.mjs | Public screening guides |
| Logic | engine/budget.mjs, allowability.mjs, project-fit.mjs, risks.mjs | Thresholds, classifications, coverage |
| AI | ai/exchange.mjs, recommendations.mjs | Manual exchange, exact quotes, draft patches |
| Gateway | worker/index.mjs, automation/client.mjs, config.mjs, coverage.mjs | Optional authenticated two-pass provider drafts, shared quota, validation/repair, draft coverage; browser flag false |
| QA | qa/audit.mjs | Independent structural and arithmetic checks |
| Output | exports/output.mjs | Approval snapshot, CSV, DOCX, JSON |
| UI | interface/app.mjs, workspace.mjs, dashboard*, context*, workspace.css | Session, review navigation, evidence views, appearance |
| Release | release/version.mjs | Export version and public scope |
## Focused source audit
Reviewed HTML, navigation, approval/output adapter, structural audit and prior CI evidence. Existing decision engines unchanged in this candidate. Not an exhaustive independent audit.
## Deferred technical debt
- High: app.mjs accumulated versioned event handlers and overridden exports. Consolidate into explicit state/store and controllers behind existing tests after release freeze.
- High: repeated serialization and audit work may affect large sessions. Native parse benchmark is not full interactive latency; profile representative synthetic sessions.
- High: policy authority and semantic classification require authorized acceptance; quotes alone are not semantic proof. Positive findings may precede full uncertainty resolution; investigate remaining concerns.
- High: browser session is not secure persistence, case isolation, tamper-resistant audit trail or digital signature. Separate authorized architecture required.
- Medium: selected delimited layouts only; multiline CSV, arbitrary portal layouts, merged cells and complex allocations need representative testing.
- Medium: actual Office rendering, destination mapping, Safari/device and assistive-technology acceptance remain open.
- High: live AI connectivity confirmed; substantive model quality not accepted. Need coverage-aware browser status and enabled-browser regressions, live model benchmark, controlled deployment and policy acceptance.
No nonpublic interpretations or restricted records committed.

Current implementation and evidence: [build status](BUILD_STATUS.md).
