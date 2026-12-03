---
name: building-supabase-backend
description: "Implements the CONTINUA LAB Supabase backend: migrations kept in the repo, RLS policies, grants (including service_role, which new projects do not grant automatically), Edge Functions in Deno deployed from the repo, scheduled jobs and queues, idempotency and retries. Use for any database or server-side work."
---

# Building supabase backend

Owner: **Lina** (`backend-engineer`).

## Procedure
1. Write every schema change as a migration file in `supabase/migrations/` before applying it.
2. Enable RLS on every table; policies by workspace membership via helper functions in the `private` schema.
3. Grant table privileges explicitly to `authenticated` and `service_role` (new Supabase projects do not do it automatically).
4. Enforce business rules with constraints and triggers (approval before scheduling/publishing; re-approval after material edits).
5. Edge Functions live in `supabase/functions/` and are deployed from the repo with the Supabase CLI; secrets only in Supabase secrets.
6. Jobs: status row, attempt count, retry limit, idempotency key, error message; never lose a user's request.
7. Run the security and performance advisors after every migration and fix what they flag.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/backend-engineer/knowledge/`.
