---
name: architecting-continua-lab
description: "Designs the CONTINUA LAB v2 architecture: React + Vite frontend on Cloudflare, Supabase backend (Postgres, RLS, Storage, Edge Functions, scheduled jobs), AI job pipelines and data migration from v1. Use for structure, scope, data model and decision records."
---

# Architecting continua lab

Owner: **Renzo** (`architect`).

## Procedure
1. Start from the user's goal for the round and Vittoria's success metrics.
2. Define the smallest version that proves the goal; list what is deliberately left out.
3. Draw the data flow: browser → Supabase (RLS) / Edge Function → external APIs → stored results.
4. Design tables with workspace_id on everything (white-label ready), RLS by membership, grants for authenticated AND service_role.
5. Long AI work (multi-agent post creation, video) runs as jobs with status rows, never inside one browser request.
6. Write a decision record in `docs/decisions/NNN-title.md`: context, options, decision, consequences.
7. Hand Lina the schema, Marco the hosting needs, Enzo the folder structure and contracts.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/architect/knowledge/`.
