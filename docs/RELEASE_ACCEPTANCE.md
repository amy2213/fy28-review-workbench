# Release acceptance | 1.0.0-rc.1
Candidate only until exact-commit CI and Pages deployment succeed.
| Gate | Required result |
|---|---|
| Native suite | 13/13 files pass |
| Browser suite | 16/16 tests pass, including four complete fictional cases, security and onboarding |
| Exports | Three downloads per case; versioned JSON; DOCX ZIP/CRC/XML and CSV scoped findings |
| Help | Accessible keyboard operation; does not invalidate approved review |
| Scope | Synthetic only, no nonpublic information, no live AI |
| Deployment | Successful Pages run for exact candidate commit |
## Last verified baseline
96568a10ee35b83d5db6a505922d2597db424501; CI run 47749073375: 13 native files, 15 Chromium tests, four complete cases, zero failures; Pages run 47749072029 succeeded. 1,000-row parser/calculation smoke 27.8 ms on CI runner, not complete review time.
## Rollback
Retained branch baseline/v0.13-verified points to 96568a10ee35b83d5db6a505922d2597db424501. Use reviewed version-controlled restoration and rerun tests/Pages; no force push. Record incident, corrective commit and evidence. Candidate acceptance remains pending until verified.
## Operational gates remain open
Comprehensive policy and appendix acceptance, actual portal data formats, Office rendering, independent security and accessibility, timed reviewer trial, approved AI environment and written organizational authorization. No actual applicant data in public instance. No claimed time savings.
