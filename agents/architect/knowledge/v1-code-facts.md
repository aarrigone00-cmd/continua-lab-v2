# v1 facts read from the v1 code (2026-12-03)

Source: public raw files of aarrigone00-cmd/continua-lab (README, three Edge Functions).
The GitHub API and repo archive were not enabled for the session, so the migrations
folder could not be listed; pull the live schema in M0 instead.

- All three functions used model `claude-opus-5-5`; secrets read: ANTHROPIC_API_KEY, SUPABASE_URL (+ keys).
- brand_assets: approval ('approved'/'pending'), kind ('photo'…), origin ('real' or AI with ai_model), title, description, tags[], width, height, mime_type, storage_path, auto_described_at, auto_description_model.
- products: name, category, collection, designer, maker, materials, finishes, dimensions, description, fact_status ('verified'/'needs_review'). AI only sees verified.
- content_items: content_code (CL-YYMM-Pnn), kind (post/carousel/story), status ('ready_for_review'…), title, concept, aspect, slides jsonb (asset_id, layout, color, kicker, headline, body), caption, hashtags[], cta, alt_text, missing_facts[], source_conversation_id, created_by.
- workspace_settings.monthly_budget_usd; api_usage(units jsonb, estimated_cost_usd) used as a budget guard.
- Pattern: membership checked with the caller's client, writes with the admin client.
- Session network: supabase.com and developers.facebook.com were blocked for direct fetch; web search worked.
- Decision record: docs/decisions/0001-v2-architecture.md (same project, additive migrations, jobs table, DB-enforced approval).
