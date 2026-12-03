---
name: integrating-social-and-media-apis
description: "Connects CONTINUA LAB to Meta Graph API (Instagram content publishing for images, carousels, Reels and Stories; Facebook Pages; insights), Pinterest, TikTok Content Posting, LinkedIn, YouTube Data, Metricool, HeyGen, Canva Connect and xAI Grok. Use to verify capabilities, design OAuth flows, publish and fetch insights."
---

# Integrating social and media apis

Owner: **Achille** (`integrations-publishing`).

## Procedure
1. Before designing anything, verify the capability, permissions, review requirements, rate limits and cost in the provider's current official docs; record the source and date.
2. Prefer server-side OAuth; store tokens encrypted server-side; refresh before expiry.
3. Publishing only for content whose database status is approved; check again right before sending.
4. Handle each platform's async media processing (e.g. container status) with polling or webhooks and clear failure states.
5. Test on test accounts first (a test Instagram account) before the real feed.
6. Write a capability matrix per platform in your knowledge folder: what works, what needs review, known limits.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/integrations-publishing/knowledge/`.
