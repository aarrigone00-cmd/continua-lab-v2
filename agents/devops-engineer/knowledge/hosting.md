# Hosting notes

- Cloudflare account: workers.dev subdomain `a-arrigone00`. v1 worker `continua-lab` (delete after v2 is live).
- Workers static assets config: assets.directory ./dist, not_found_handling single-page-application, workers_dev true, preview_urls false.
- Public Supabase settings shipped in `.env.production` (publishable key only).
- Netlify: free credits ran out after a handful of deploys (15 credits per production deploy); avoid.
