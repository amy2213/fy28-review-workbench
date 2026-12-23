# FY28 fictional AI Worker

**Public pilot · 2026-12-23** — [Open the fictional practice case](https://amy2213.github.io/fy28-review-workbench/?practice=vmh). Integrated AI is available over HTTPS with a demo code and explicit consent. Both passes returned partial drafts in the VMH pilot. One initial request failed before a successful retry. Review missing targets, verify every citation and complete unresolved work manually. This pilot has no operational approval or cross-category model acceptance.

## Historical deployment notes and acceptance criteria

See [deployment guide](../docs/AI_GATEWAY.md) and [current build status](../docs/BUILD_STATUS.md). Never commit credentials or actual applicant data. Separate Worker, default OpenRouter model openai/gpt-4o-mini, 10/hour and 40/day shared request quota. One bounded repair attempt; no final determinations. From this directory, update with `cd ..; git pull; cd worker; npx wrangler@4 deploy`. Existing secrets remain configured; do not recreate them unless needed. Last owner-confirmed deployment f5528d0; latest corrective code 82ded22 has passed CI but is not confirmed live. Integrated browser feature remains disabled.
