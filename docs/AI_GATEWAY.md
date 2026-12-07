# AI gateway deployment | v1.1.0-rc.1
Fictional data only. The gateway code is implemented; no live Worker, secret binding, provider call or production authorization is verified. The browser integration is disabled by default in automation/config.mjs. Keep it disabled until the following acceptance steps succeed.

## Deployment prerequisites
Use the same Cloudflare account as Logical Steps, but create a separate Worker named fy28-review-api and a separate OpenRouter key with a small spending limit. No key or demo access token in GitHub, source, frontend variables, screenshots or chat. No real applicant information.

From a local clone of this repository (Node/npm and Git installed), run:
```powershell
git pull
cd worker
npx wrangler@4 login
npx wrangler@4 deploy
npx wrangler@4 secret put OPENROUTER_API_KEY
npx wrangler@4 secret put DEMO_ACCESS_TOKEN
```
Use the interactive secret prompts. The demo access token must be a separately generated random secret of at least 24 characters. Do not paste it here. Configure OpenRouter spending limits; this is separate from the Worker quota. Default model is openai/gpt-4o-mini; allowlisted alternatives are openai/gpt-4.1-mini and openai/gpt-4.1. Verify provider availability and cost before changing.

Verify the deployed workers.dev origin. The planned origin is https://fy28-review-api.logicalstepsdash.workers.dev, inferred from the Logical Steps configuration, not independently confirmed. If Cloudflare assigns another origin, update both automation/config.mjs and the HTML CSP exact-origin allowlist, plus corresponding tests. The current app is explicitly disabled.

## Acceptance sequence
1. Native gateway tests and browser regression pass. Test wrong origin, absent/invalid access token, malformed/oversized payload, stale package, and rate limit. Test actual deployed Worker with fictional request and verify no source/credentials in logs. Use a separate OpenRouter key; verify spending cap.
2. Test live OpenRouter draft output for all four fictional categories, validating every exact quotation and supported allocation. Validate adverse/omitted/malformed outputs and manual fallback. A mocked provider pass is not live AI validation.
3. Only after owner-approved deployment and successful live checks, set GATEWAY_ENABLED=true, rerun tests and deploy frontend. Confirm the exact-origin CSP, UI controls, token handling, consent, two-pass review and all export gates. Document deployed Worker identity and commit. Do not enable for actual applicant data.
4. To stop AI use, set GATEWAY_ENABLED=false and redeploy frontend; disable Worker or revoke its token/key separately. Restore v1.0 commit 290a88c6fbc6b4880c3023c74a2845a13ed72ebf if required.

## Workflow and limits
Verify intake and budget first. Explicitly confirm fictional data, enter demo access token, select first pass and request drafts. Validate and populate unverified service and expense fields. Verify full service inventory before second pass; then request experience/delivery/pair drafts. Review questions, verify each classification and coverage, run QA and approve manually. The model cannot certify completeness, set verified flags or approve outputs. Missing proposals remain unresolved. The gateway reconstructs the public rule context rather than trusting client-supplied prompts, limits request size to 64 KB and 60 nominal budget rows, uses 10 requests per UTC hour and 40 per UTC day shared quota, and rejects unsupported JSON. Limits do not guarantee provider cost or quality. The Worker stores only quota counters by design, but hosting, OpenRouter and downstream providers may retain data. A fictional-data checkbox cannot independently verify data classification. No actual applicant data in this demonstration.

## Gateway repair update
The first live synthetic request reached the provider but was rejected by the shared validator. The original provider package included generic examples for both passes; this is a plausible cause, not a confirmed diagnosis of the rejected response. The provider-specific contract now filters examples to the selected pass and explicitly enumerates schema fields and allowed statuses. One bounded repair attempt is allowed on invalid JSON or validation failure, under the same 45-second deadline. The second result must pass the original validator; otherwise no recommendations are returned. Each gateway request can consume up to two provider calls. No raw rejected output is logged or returned. Keep browser integration disabled pending live validation.

## Live synthetic pilot quality update
Both phases produced structurally valid live responses on a minimal counseling fixture. Two observed quality concerns: citing the organizational funding threshold alone as expense authority; treating a personnel entry alone as purchased client services. Added targeted AI-only sufficiency checks, explicit prompt guidance and regression tests. Ambiguous evidence should remain unresolved or prompt clarification. A keyword-based screening check is deliberately conservative and cannot establish semantic correctness. It can miss alternate descriptions or reject insufficiently documented valid cases. Human engines and public rule text unchanged. Browser remains disabled until live revalidation and cross-category tests. No real applications permitted.
