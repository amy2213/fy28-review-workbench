# Release acceptance | 1.1.0-rc.1

**Public pilot · 2026-12-23** — [Open the fictional practice case](https://amy2213.github.io/fy28-review-workbench/?practice=vmh). Integrated AI is available over HTTPS with a demo code and explicit consent. Both passes returned partial drafts in the VMH pilot. One initial request failed before a successful retry. Review missing targets, verify every citation and complete unresolved work manually. This pilot has no operational approval or cross-category model acceptance.

## Historical deployment notes and acceptance criteria

Updated 2026-12-07. Software regression evidence is separate from live AI quality, browser feature acceptance and operational authorization.
Code revision: `82ded2245d6c4932240312ef475ac475d25cff38`. [Release Acceptance #47824726425](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824726425): 14/14 native test files, 16/16 Chromium tests, zero failures; four fictional manual-review/engine flows, mocked gateway regressions and export tests. [Pages #47824725099](https://github.com/amy2213/fy28-review-workbench/actions/runs/47824725099): successful for the same revision. 1,000-row parser/calculation smoke: 11.9 ms on CI runner; not end-to-end review time.
| Gate | Result |
|---|---|
| Native regression | PASS, 14 files |
| Browser regression (gateway disabled) | PASS, 16 tests |
| Exact-commit Pages deployment | PASS |
| Separate Worker deployment | Earlier revision confirmed by owner terminal; latest corrective revision not confirmed |
| Live authentication/provider connectivity | PASS for two minimal fictional phases |
| Live cross-category model quality | NOT ACCEPTED; 2 nonempty, 3 empty, 2 validation failures, 1 rate limited |
| Corrective mocked regressions | PASS; live revalidation pending |
| Enabled browser end-to-end | OPEN; feature flag false |
| Independent operational approval | OPEN; no real data permitted |

Acceptance requires meaningful evidence-backed drafts or justified abstentions, no silent missing coverage, human-adjudicated rule/citation quality, stale/negative tests and documented owner approval. A green mock suite does not establish model accuracy. See [build status](BUILD_STATUS.md) for next steps and [AI gateway](AI_GATEWAY.md).

## Historical v1.0 and rollback
v1.0 code revision `290a88c6fbc6b4880c3023c74a2845a13ed72ebf`: CI 47750668671 and Pages 47750667496 succeeded (13 native files, 16 browser tests). Earlier branch baseline/v0.13-verified points to `96568a10ee35b83d5db6a505922d2597db424501`. Restore through reviewed version-controlled changes and rerun tests/Pages. Worker rollback/credential revocation is separate. No force push.

## Operational gates
Comprehensive policy and appendix acceptance, real portal formats, Office rendering, independent security and accessibility, timed authorized reviewer trial, approved AI environment and written organizational authorization remain open. No actual applicant data in public instance or claimed time savings.
