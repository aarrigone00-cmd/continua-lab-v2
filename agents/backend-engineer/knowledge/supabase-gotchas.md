# Supabase gotchas found in v1

1. New projects do NOT grant table privileges automatically: grant to `authenticated` and `service_role` explicitly (v1's backend got 403 until fixed), plus `alter default privileges`.
2. Edge Function keys: newer projects may expose `SUPABASE_SECRET_KEYS` / `SUPABASE_PUBLISHABLE_KEYS` (JSON maps) instead of `SUPABASE_SERVICE_ROLE_KEY` / `SUPABASE_ANON_KEY`; read both.
3. Check membership with the caller's own session (RLS), then use the service client for writes.
4. Keep helper SECURITY DEFINER functions in a non-exposed `private` schema.
5. Free plan pauses after ~7 days idle; move to Pro before daily use.
6. Approval rules live in triggers: no insert as approved; no scheduling before approval; material edits reset approval.
