# CONTINUA LAB v1 (to be retired after v2 is live)

- Repo: aarrigone00-cmd/continua-lab (React 19 + Vite + TS + Tailwind 4, Motion, GSAP). Deployed on Cloudflare Workers static assets: continua-lab.a-arrigone00.workers.dev. Old Netlify site unused (credits ran out).
- Supabase project **continua-lab** (ref `zilqhfkxlxraumgropwq`, us-east-1). **Keep its data for v2.** Free plan: it pauses after a week of inactivity (it was paused on 2026-12-03); restore before use.
- Tables: workspaces, workspace_members, workspace_settings, brand_brief, brand_assets (88 photos, 87 auto-described by Claude vision), products, product_assets, content_items, cd_conversations, cd_messages, activity_log, api_usage. Private helpers in schema `private`. Storage bucket `brand-assets` (private, path = workspace_id/...).
- Edge Functions: creative-director (streaming chat), describe-assets (vision tagging), compose-post (art-directed post plans). Secret: ANTHROPIC_API_KEY.
- What worked: Brand DNA library + auto-describe; approval rules as DB triggers; Claude chat with brand context; post renderer + PNG export.
- What didn't: look iterated in code; single generalist; functions deployed by hand; no critic loop.
