# ADR 0001 — CONTINUA LAB v2 architecture and v1 data reuse

- Status: **Proposed** (waiting for the user's approval; nothing is built)
- Date: 2026-12-03
- Author: Renzo (architect), for Luna's kickoff round
- Related: `docs/design/build-plan.md`, `agents/architect/knowledge/v1-overview.md`

## 1. Context

CONTINUA LAB v2 is the private studio where the Executive Creative Director goes
from idea → draft → critique → approval → scheduled → published → results, for
LACASACONTINUA on Instagram and Facebook first.

What we start from:

- **v1 Supabase project `continua-lab`** (us-east-1, free plan). It holds the
  valuable data: 88 brand photos (87 described by Claude vision), the brand
  brief, products, v1 post drafts, Creative Director chats, cost log.
  It is **paused** (since 2026-12-03). This round does not restore it.
- **v1 tables:** workspaces, workspace_members, workspace_settings, brand_brief,
  brand_assets, products, product_assets, content_items, cd_conversations,
  cd_messages, activity_log, api_usage; helpers in schema `private`; private
  Storage bucket `brand-assets` (paths start with workspace_id).
- **v1 code read this round** (public raw files only; the GitHub API and the
  repo archive are not enabled for this session, so the migrations folder could
  not be listed): README, and the three Edge Functions. They confirm columns we
  will rely on, e.g. `brand_assets.approval` (`approved`/`pending`),
  `brand_assets.origin` (`real` vs AI with `ai_model`), `auto_described_at`,
  `products.fact_status` (`verified`/`needs_review`),
  `content_items(content_code, kind, status, slides jsonb, caption, hashtags,
  cta, alt_text, missing_facts, aspect)`, `workspace_settings.monthly_budget_usd`,
  `api_usage.estimated_cost_usd`. The exact v1 schema (including the approval
  triggers) must be pulled from the live project in M0 before any migration.
- **v1 lessons:** functions deployed by hand; no critic loop; look iterated in
  code; Supabase grants missing on new tables; free plan pauses.
- **Fixed stack** (CLAUDE.md): React + Vite + TypeScript + Tailwind on Cloudflare
  Workers static assets; Supabase; Claude API; Meta Graph API.
- **Priorities are not final.** Vittoria's "what the app must do first" list is
  in progress, so the build must be sliced so milestones can be re-ordered.

### Platform facts this design relies on

Direct page fetches to supabase.com and developers.facebook.com are blocked in
this session's network settings; the facts below come from web-search results
that quote the official pages. Achille (Meta) and Lina/Marco (Supabase) must
re-check the live pages before building.

| Fact | Source |
|---|---|
| Free projects pause after 1 week of inactivity; Pro projects do not pause; Pro from $25/month incl. $10 compute credits | [Supabase pricing](https://supabase.com/pricing), [Billing](https://supabase.com/docs/guides/platform/billing-on-supabase) |
| Paused free projects are restorable in the dashboard for at least 90 days (official pages disagree on whether it is now longer) | [Changelog](https://supabase.com/changelog/27497-paused-free-plan-projects-are-restorable-for-90-days), [Project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) |
| Edge Functions: wall clock 150 s (free) / 400 s (paid); CPU time per request is small (pages disagree: 2 s vs 200 ms); 256 MB memory | [Limits](https://supabase.com/docs/guides/functions/limits), [CPU limits](https://supabase.com/docs/guides/troubleshooting/edge-function-cpu-limits) |
| pg_cron + pg_net can call Edge Functions on a schedule; Supabase Queues (pgmq) exist | [Scheduling functions](https://supabase.com/docs/guides/functions/schedule-functions), [Queues](https://supabase.com/docs/guides/queues/consuming-messages-with-edge-functions) |
| Functions deploy from GitHub Actions with `supabase/setup-cli` + `SUPABASE_ACCESS_TOKEN` | [CI/CD workflow](https://supabase.com/docs/guides/functions/cicd-workflow), [Deploy](https://supabase.com/docs/guides/functions/deploy) |
| Instagram publishing is two steps (create container → publish); media is fetched from a **public URL**; images **JPEG only**, 8 MB max, aspect 4:5 to 1.91:1; carousels up to 10 items and count as one post; containers expire after 24 h; 400 containers per 24 h; publish cap 100 per 24 h in the guide but 50 in the reference — read the live quota from `content_publishing_limit` | [Content publishing](https://developers.facebook.com/docs/instagram-platform/content-publishing/), [Publishing limit](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit), [IG User Media](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media) |
| Workers static assets serve an SPA with `assets.not_found_handling = "single-page-application"` | [Cloudflare SPA routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/) |

**Not yet verified (Achille before M4/M5):** Facebook Page photo/carousel
publishing endpoints and permissions, Instagram and Page insights metrics and
their availability windows, Meta app review requirements for our permissions,
token lifetimes. **Not yet verified (Lina):** Supabase Vault for storing Meta
tokens, Realtime limits, backup policy per plan, branching cost.

## 2. Decision

### 2.1 Same Supabase project, evolved in place (recommended)

v2 uses the **existing `continua-lab` project**. Its data stays where it is —
including the photos in Storage and the user's login — and v2 changes the
schema only through migrations kept in the v2 repo.

- **M0 baseline:** after the user restores the project, Lina pulls the live
  schema into `supabase/migrations/0000_v1_baseline.sql` (no data) and takes a
  full backup dump stored outside the repo (it contains business data; Bruno
  approves where it lives).
- **Additive only while v1 is alive:** no renames or drops of v1 tables or
  columns until v1 is retired; v1 keeps working during the build.
  One "cleanup" migration after v2 goes live removes what v2 does not use.
- **Upgrade to Pro before daily use** so the project never pauses (user
  decision; $25/month per the pricing page).
- **Development** runs against a local Supabase stack (Supabase CLI) seeded
  with a small anonymised sample, never against live data. Migrations reach the
  live project only through CI with the user's approval.

### 2.2 App structure (one repo, one app, one backend)

```
continua-lab-v2/
  src/                     React + Vite + TS + Tailwind (Enzo)
    app/                   routing, auth gate, workspace context
    features/
      library/             brand assets, products, brand brief (Aldo's taxonomy)
      studio/              ideas, chat with the Creative Director, post creation
      review/              approval inbox (desktop + phone)
      calendar/            schedule and publishing status
      insights/            results
      settings/            channels, budgets, members
    render/                the ONE post renderer (slides → JPEG at exact sizes)
    lib/                   supabase client, typed queries, job status hooks
  supabase/
    migrations/            all schema changes, numbered (Lina)
    functions/
      _shared/             auth/membership check, cost log, budget guard, Claude client
      assistant-chat/      streaming Creative Director chat (interactive)
      job-runner/          runs one step of one queued AI job per call
      meta-connect/        OAuth with Meta, stores tokens server-side
      publisher/           publishes due, approved posts
      insights-sync/       pulls results daily
    seed/                  anonymised local sample
  .github/workflows/       checks, deploy-web, deploy-functions, migrate (Marco)
  wrangler.jsonc           Workers static assets, SPA mode
```

Data flow:

```
Browser (React, publishable key only)
   │  reads/writes through RLS          streams chat
   ├──────────────► Postgres ◄──────── assistant-chat ──► Claude API
   │                  │  ▲
   │   insert job ────┘  │ status rows (browser watches)
   │                     │
   │            pg_cron ─┼─► job-runner ──► Claude API (copy, art direction,
   │                     │                    critic vision, brand guardian)
   │                     │      └─► Storage (renders, private bucket)
   │            pg_cron ─┼─► publisher ──► Meta Graph API (signed, short-lived
   │                     │                    image URLs from Storage)
   │            pg_cron ─┴─► insights-sync ──► Meta Graph API (read)
```

### 2.3 Data model changes vs v1

Every new table has `workspace_id`, RLS by membership (via a helper in
`private`), and explicit grants to `authenticated` **and** `service_role` plus
`alter default privileges` (v1 gotcha #1).

**Kept and extended (v1 data reused as-is):**

| v1 table | v2 change |
|---|---|
| workspaces, workspace_members | add role `approver` (only owner/approver may approve) |
| workspace_settings | add budget hard-stop fields, timezone, default channels |
| brand_brief | keep; add `provisional` flags per field (Gio) |
| brand_assets | keep all 88 rows + Storage; add Aldo's taxonomy columns, rights/consent fields, `rights_cleared`; AI may only use `approval = 'approved' AND rights_cleared` |
| products, product_assets | keep; `fact_status` stays the gate for what AI may state |
| cd_conversations, cd_messages | keep as the chat history |
| activity_log, api_usage | keep; api_usage gains `job_id` and `feature` for Paolo |

**New tables (the post pipeline):**

| Table | Purpose |
|---|---|
| `posts` | one idea/piece of content (kind, campaign, channel targets) |
| `post_versions` | immutable snapshot: slides, caption, hashtags, alt text, renders, `content_hash`. Editing creates a new version |
| `approvals` | who approved which **version** and when (only humans) |
| `jobs`, `job_steps` | AI work queue with status, attempts, cost so far, cost cap |
| `critiques` | Critic and Brand Guardian scores and notes per version |
| `channel_connections` | connected Instagram/Facebook accounts (no tokens in readable columns) |
| `publications` | one row per post per channel: scheduled_at, state, platform ids, error |
| `insights_snapshots` | metrics per publication per day |
| `taste_feedback` | approve/reject/edit signals with the user's notes (Taste Learner) |
| `collections` | Aldo's campaign collections of assets |

**v1 `content_items` migration:** copied once into `posts` + `post_versions`
as **drafts**, whatever their v1 status. Anything that was approved in v1 must
be approved again in v2 (the rule applies to the new approval model). The v1
rows remain untouched until the cleanup migration.

### 2.4 AI job queue

Long AI work (multi-agent post creation, critic loop, describing photos, later
video) never runs inside one browser request.

- The browser inserts a `jobs` row (RLS-checked) and shows its live status.
- `pg_cron` calls `job-runner` every short interval (and pg_net nudges it on
  insert). Each call **claims one job** (`for update skip locked`), runs **one
  step** (e.g. copywriter, art director, render, critic, brand guardian),
  writes the result and the next step, and exits — staying well inside the
  Edge Function time and CPU limits.
- Each job has `max_attempts`, an idempotency key, and a **cost cap**; the
  budget guard stops the job (status `needs_user`) before it overspends the
  monthly budget.
- The critic loop is a bounded cycle: art direction → render → critic →
  (revise, max N rounds, set by Dante and Paolo) → brand guardian → `ready_for_review`.
- **Chosen over Supabase Queues (pgmq):** we need a status table for the UI
  anyway; at tens of jobs a day a second store adds parts without benefit.
  Revisit if volume grows (video).
- **Open technical question — where rendering runs:** the critic must look at
  the actual rendered post. The renderer is one shared module. M0 includes a
  short spike: render on the server (inside `job-runner`) vs render in the
  browser (job pauses at `awaiting_render` until the open app renders and
  uploads). Server rendering is preferred (works while the user is away) but
  may not fit the Edge Function CPU limit; the spike decides, recorded as ADR 0002.
  Renders are exported as **JPEG** (Instagram accepts JPEG only).

### 2.5 Approval enforced in the database

Building on v1's triggers, made stricter:

1. A `post_version` is immutable after creation (trigger blocks updates to
   content fields). Any edit = new version = no approval.
2. `approvals` rows can only be inserted by a signed-in human whose
   membership role is `owner` or `approver`, through one function
   `approve_post_version(version_id)` that stores `content_hash` at approval
   time. The service role (all AI and server code) **cannot** insert
   approvals — a trigger rejects it.
3. `publications` can only be created or moved to `scheduled` if the
   referenced version has an approval whose `content_hash` still matches.
4. The `publisher` re-checks the same condition inside the transaction that
   locks the publication row, immediately before calling Meta. If it fails,
   the publication goes to `blocked` and the user is told.
5. Withdrawing approval or creating a newer version cancels pending
   publications of the older version.

Giulia's tests must prove each rule against the real database (attempts as
the service role, as a non-approver member, and after an edit).

### 2.6 Where secrets live

| Secret | Lives in | Never in |
|---|---|---|
| Supabase URL + publishable key | Cloudflare build env / `.env` (public by design) | — |
| Anthropic API key, Meta app secret | Supabase Edge Function secrets | browser, repo, database |
| Meta page/user access tokens | server-only storage (Supabase Vault if verified, else a `private` schema table not exposed to the API) | readable tables, browser |
| `SUPABASE_ACCESS_TOKEN`, DB password, Cloudflare API token | GitHub Actions encrypted secrets, scoped to deploy jobs | repo, local files committed |

Functions read both key styles (`SUPABASE_SECRET_KEYS` or
`SUPABASE_SERVICE_ROLE_KEY`) per gotcha #2. Bruno reviews before M4.

### 2.7 Deployment through CI, not by hand

- **Checks on every pull request:** typecheck, lint, unit tests, migration
  dry-run against a local Supabase stack, approval-rule tests.
- **Web:** Cloudflare builds a preview URL per branch; production deploy from
  `main` only.
- **Functions and migrations:** GitHub Actions with `supabase/setup-cli`;
  they run only from `main` and pause on a GitHub environment that needs the
  user's (or Luna's on the user's instruction) manual approval. No
  `supabase functions deploy` from a laptop.

## 3. Alternatives considered

| Option | Why not (for now) |
|---|---|
| **New Supabase project + copy v1 data** | Clean start, but means moving 88 photos in Storage, re-creating users and logins, and two projects to keep awake or pay for. More moving parts and a riskier migration for no user-visible gain. Becomes attractive only if the v1 schema turns out too tangled after the M0 baseline pull. |
| Same project, separate `v2` schema next to `public` | Isolates v1, but the API, RLS helpers and grants must be configured for an extra exposed schema, and data would still need copying between schemas. Additive migrations give the same safety more simply. |
| Run AI work in the browser request | Fails on long multi-step work and when the user closes the tab; v1 already hit this ceiling. |
| Supabase Queues (pgmq) for jobs | Viable; kept as the upgrade path when video volume arrives. |
| An external scheduler/publisher (e.g. Metricool) for posting | Adds a subscription and moves the approval check outside our database, which CLAUDE.md forbids. May still be used later for analytics only. |
| Cloudflare Worker as the backend | Splits the backend in two places; Supabase already covers functions, cron and storage. |

## 4. Consequences

**Good**
- v1's data and login are reused with no copying; the build can start the
  moment the project is restored.
- Approval cannot be bypassed by any AI or server code: the database refuses it.
- Milestones are vertical slices on one shared foundation, so they can be
  re-ordered when Vittoria's list lands (see build plan).
- Everything deploys from the repo; v1's "deployed by hand" problem is gone.

**Costs and risks**
- **Free-plan pausing:** while on the free plan the project pauses after a
  week idle and the app stops working; a paused project that is left too long
  (at least 90 days, possibly longer) may only be recoverable from a backup.
  Mitigation: upgrade to Pro before daily use; restore and back up in M0.
- **One project, no staging:** a bad migration hits live data. Mitigation:
  additive-only migrations, local stack testing, backup before each migration
  run, manual approval gate in CI.
- **Unknown v1 schema details** (exact triggers, policies): resolved in M0 by
  pulling the live schema before writing any v2 migration.
- **Rendering location** is unproven (spike in M0).
- **Meta limits:** publishing must create containers at publish time (they
  expire in 24 h) and read the live quota; the posting cap is not a practical
  constraint at our volume.
- **Running cost** grows with critic rounds (each round adds a vision call per
  slide); Paolo measures in M2 and sets the cap.

## 5. Handoffs

- **Lina:** M0 baseline pull, grants/RLS helpers, tables in 2.3, approval
  functions and triggers in 2.5, job claim function.
- **Marco:** Workers static assets SPA config, preview URLs, the four GitHub
  workflows, the CI approval gate, secrets placement in 2.6.
- **Enzo:** folder structure in 2.2, shared renderer contract (slides jsonb →
  JPEG), job-status hook.
- **Achille:** verify the "not yet verified" Meta items before M4/M5.
- **Bruno:** secrets, token storage, RLS review. **Paolo:** cost caps per job.
