---
name: operating-cloudflare-and-ci
description: "Runs CONTINUA LAB hosting on Cloudflare Workers static assets (wrangler config, builds, preview URLs, custom domains), CI checks in GitHub Actions, environment and secrets across Cloudflare and Supabase, and free-tier limit monitoring. Use for deploys, hosting and pipelines."
---

# Operating cloudflare and ci

Owner: **Marco** (`devops-engineer`).

## Procedure
1. Keep `wrangler.jsonc` in the repo (assets directory, SPA fallback, workers.dev enabled).
2. Public config (Supabase URL, publishable key) can ship in `.env.production`; secrets never.
3. Every branch gets a preview; `main` deploys production only after the user approves.
4. Add CI: typecheck, lint, build, Playwright smoke test on each push.
5. Track usage against free-tier limits (builds, requests) and warn before they run out.
6. Document every manual dashboard step for the user in plain language.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/devops-engineer/knowledge/`.
