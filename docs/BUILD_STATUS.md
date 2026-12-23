# Build status | 2026-12-07

**Public pilot · 2026-12-23** — [Open the fictional practice case](https://amy2213.github.io/fy28-review-workbench/?practice=vmh). Integrated AI is available over HTTPS with a demo code and explicit consent. Both passes returned partial drafts in the VMH pilot. One initial request failed before a successful retry. Review missing targets, verify every citation and complete unresolved work manually. This pilot has no operational approval or cross-category model acceptance.

## Historical deployment notes and acceptance criteria

**1.1.0-rc.1 | Public fictional-data demonstration. Integrated AI is not accepted or enabled.**
## Verified software baseline
Code revision: `82ded2245d6c4932240312ef475ac475d25cff38`. [Release Acceptance #47824726425](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824726425): 14/14 native test files, 16/16 Chromium tests, zero failures; four fictional manual-review/engine flows, mocked gateway regressions and export tests. [Pages #47824725099](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824725099): successful for the same revision. 1,000-row parser/calculation smoke: 11.9 ms on CI runner; not end-to-end review time.
The public browser application supports the deterministic/reviewer-driven six-rule workflow and manual AI exchange. The v1.0 rollback revision is `290a88c6fbc6b4880c3023c74a2845a13ed72ebf`. The earlier verified baseline branch remains available.
## Deployment and pilot evidence
- Browser: [public demonstration](https://amy2213.github.io/fy28-review-workbench/); integrated feature flag remains false.
- Separate Worker: `fy28-review-api`, deployed to the configured workers.dev origin. Last owner-reported successful Worker deployment: source revision `f5528d08459b93f37d578774fdddcfc7d2fce779`, version ID `4d5dce38-01c1-4d34-91bd-6b978642d166`. This is owner-supplied terminal evidence, not an independent Cloudflare account audit.
- Both required secrets were reported configured and listed by name. No credential values recorded. Default provider/model OpenRouter / openai/gpt-4o-mini.
- Live two-pass minimal fictional counseling fixture confirmed connectivity, JSON and quote validation, but exposed citation and delivery-reasoning defects.
- Four-category pilot (eight planned requests): two nonempty structurally accepted outputs, three empty accepted outputs after repair, two validation failures (502), one quota rejection (429). GEN experience misclassified goods as purchased services and related goods/supplies as similar services. VMH experience identified relevant experience, contracted counseling and a cross-category counseling pair but omitted employee delivery. HTX experience, VMH initial and VTC initial returned empty arrays. VTC experience was not evaluated. These are fictional test findings, not agency determinations.
- Immediate repeat stopped on 429; the existing shared quota remained effective.
## Latest corrective revision
`82ded2245d6c4932240312ef475ac475d25cff38` rejects empty lists, adds draft target coverage, broadens conservative purchased-service evidence checks, screens supplies-only similar-service claims and improves instructions. CI passed. Deployment of this Worker revision and subsequent live tests have NOT been confirmed. GitHub Pages deployment does not deploy the Worker.
Coverage statuses: TARGETS_PRESENT (draft targets represented), PARTIAL_DRAFT (missing/unresolved targets), CLARIFICATIONS_ONLY (questions without substantive drafts). None certifies policy correctness, inventory completeness, pair completeness or approval. Errors fail closed. Coverage currently returned by API; browser display/handling requires additional integration work.
## Next checkpoint (ordered)
1. Owner pulls latest revision and redeploys Worker; verify output and record source/version. No secret recreation or quota increase needed.
2. When quota permits, rerun controlled synthetic tests, recording HTTP outcome, nonempty recommendations, coverage, exact quotes, policy reasoning, correct abstention and latency. Diagnose failures without storing raw rejected provider output or credentials.
3. Benchmark GPT-4o mini vs GPT-4.1 mini on identical versioned fictional fixtures with human-adjudicated expectations. Proposed scoring: classification 35%, evidence 25%, authority 20%, coverage 15%, cost/speed 5%. Confirm current availability/pricing and owner approval before switching; no model switch has been made.
4. Add enabled-browser mocked integration regressions and display coverage/partial status; test stale response, consent, no credential persistence/export, draft application and no verification/approval bypass.
5. Complete live cross-category acceptance and human quality review. Only then enable the synthetic interface by explicit owner decision, rerun CI and browser live tests.
6. Keep operational authorization separate: full public policy review, approved data environment and privacy/security, actual input/output formats, accessibility, authorized pilot/time study and formal sign-offs remain open.
## Change control
No actual applicant data, internal templates/workbook mappings, private policy interpretations or credentials in public source or test evidence. Keep manual workflow available. No official eligibility decision, no production authorization, no claimed review-time savings.
