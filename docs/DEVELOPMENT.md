# Development baseline
Current status: v1.1.0-rc.1 public candidate. See [build status](BUILD_STATUS.md) and [release acceptance](RELEASE_ACCEPTANCE.md); historical milestones below.
## Decisions
- Public source, fictional examples only; no agency internal materials.
- Single reviewer; paste intake and budget; browser memory only.
- Use stable rule IDs, not spreadsheet letters.
- AI is optional, manual exchange initially, provider-independent. Never send operational information without authorization.
- Do not treat AI suggestions as approved findings.
- Outputs planned: workbook-ready results, Word report, evidence record.
## Gates
G1 repository standards; G2 data model; G3 adaptive parser; G4 deterministic calculations; G5 public authority rule library; G6 AI interchange; G7 six decision modules; G8 QA; G9 interface/export; G10 acceptance.
Each gate requires tests, source traceability, known limitations and reviewer acceptance.
## Historical initial scope
First vertical slice: ELIG-005G, FY28 RFA §5.5(g). ELIG-005H/I and RISK-011/012/013 are not implemented. No overall eligibility result.
## Open issues
Actual clipboard variants, internal interpretations, approved AI and production environment, and workbook export mapping must be validated privately. Never publish operational examples.

## 0.4 candidate
G2 evidence model, G5 six public core rule summaries, G6 manual exchange and structural validation added. Full appendix rule catalog, authority checking, financial allowability calculation, approval and final exports are pending. Source matching verifies only quoted text, not interpretation. No official policy interpretations encoded.

## 0.5 candidate
Reviewer-driven ELIG-005H amount bounds and public §§3.9–3.10 checklist; category appendix pointers only. Keyword prompts are non-exhaustive, not a policy determination. Unreviewed amounts remain exposure; exact threshold uses integer cents. Approval-dependent costs and full category rules require manual verification. No AI overrides; no final eligibility. Browser acceptance pending.

## 0.6 candidate
Four appendix screening modules, 14 service branches, source page references, numeric limit metadata, service inventory and reviewer-driven project fit aggregation. Source: FY28 Annex B Appendices 1 pp.3–8, 2 pp.3–4 and 12–15, 3 pp.3–7, 4 p.2. Not exhaustive executable eligibility rules. Limits displayed for reviewer verification; not automatically applied to individual expenses. No approved internal interpretations encoded. Browser and production acceptance pending.

## 0.7 candidate
Risk 11–13 reviewer-driven engines, exact evidence matching, budget category aliases, review coverage gates, manual cross-category candidate comparisons and AI context. Source: FY28 RFA Table B p.17 and §5.5(k) p.16. Conservative no-experience handling is a development choice pending authoritative interpretation, not agency policy. Three of fifteen risks only. Browser acceptance pending.

## 0.8 candidate
Structural QA recomputes thresholds and checks source consistency, freshness, coverage and contradictions. Unresolved scoped findings block readiness. Review flags require human review; actual approval controls remain pending. No independent semantic or policy verification.

## 0.9 candidate
Manual AI recommendation exchange supports service, expense, experience, delivery, pair and clarification suggestions. Validated exact quotes and targets, no automatic verification. Apply service suggestions first, verify them, and regenerate the package for experience. Existing verified assessments are protected. Questions are reviewer actions or AI suggestions, not automatic applicant deficiencies. Browser acceptance and final approval remain pending.

## 0.10 candidate
Snapshot-bound scoped human approval, QA concern resolutions, final CSV (generic/session-local headers), OOXML Word document, and approved evidence JSON. Draft evidence export remains separate. No official internal template or workbook is published. No overall eligibility determination. Native browser/Word rendering and destination mapping acceptance pending.

## 0.11 candidate
Five workspace shell, responsive CSS, summary, compact budget rows, earlier intake and collapsible AI exchanges. All original DOM IDs retained and app script unchanged. Visual browser acceptance pending.

## 0.11.1 candidate
Premium visual token system, session-local system/light/dark appearance, expandable reviewer cards, reduced-motion styling and design standards. Existing engine code unchanged. Browser acceptance pending.

## 0.11.2 candidate
Live structural QA metrics, captured budget composition, category drilldown, verified financial threshold visualization and determination navigation. Dashboard uses a read-only adapter and integer-cent calculations; no engine or approval changes. Counts represent QA checks, not applicant deficiencies. Browser acceptance pending.

## 0.11.3 candidate
Contextual intelligence rail with governing authority, evidence, reviewer assessments, financial figures, validated AI suggestions and QA questions scoped to the active determination. Read-only adapter; no engine changes. Browser/design acceptance pending.

## 0.11.4 candidate
Design QA remediation, live state summary, compact mobile defaults, focus and target improvements, contrast token checks and browser QA suite. Actual CI/browser outcomes must be verified. No decision engine changes.

## 0.12 candidate
Expanded parser and four category integration/browser review fixtures; export archive validation and outbound request checks. Acceptance pending CI results. No new official policy interpretations.

## 0.13 candidate
Operational gate register, public rule traceability, synthetic reviewer guide, security threat boundary, parser ambiguity and exclusion QA remediation, synthetic security/performance tests. Operational authorization remains open.

## 1.0.0-rc.1
Public demonstration candidate: consolidated documentation, onboarding, version metadata, technical debt register and final acceptance tests. Baseline retained. Operational authorization remains open.

## 1.1.0-rc.1
Two-pass optional gateway implemented, deployed and live connectivity demonstrated for fictional records. Browser integration disabled. Public rule scope unchanged. Corrective native/browser suite passes; live quality gate remains open. See [build status](BUILD_STATUS.md) for current backlog and verification evidence.
