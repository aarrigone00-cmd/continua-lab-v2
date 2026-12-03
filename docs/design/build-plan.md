# CONTINUA LAB v2 — Build plan (first draft)

- Status: **Proposed**, for the user's approval. Nothing is built.
- Date: 2026-12-03 · Author: Renzo · Architecture: `docs/decisions/0001-v2-architecture.md`
- The order of M1–M5 is **provisional** until Vittoria's "what the app must do
  first" list lands. Each milestone is a self-contained slice on the M0
  foundation, so it can move up or down.

## How to read this

Each milestone says what **you will be able to see and do** at the end, who
builds it, and what it may cost to run. Prices are only quoted where measured
(v1) or read on an official pricing page; everything else is marked
**unknown — Paolo to measure**.

## Order rules (what can and cannot move)

- **M0 always comes first** — it includes the approval rules, because every
  later slice depends on them.
- **Publishing (M4) can never come before Approval (M3).**
- Creation (M2) can start right after M0 because v1's 88 described photos
  already exist; the Library (M1) improves it but is not a blocker.
- **Insights (M5) can move earlier** — even to right after M0 — if Vittoria
  wants baseline numbers before we start posting. It only needs the Meta
  connection, which would then move with it.

## M0 — Foundation (setup, nothing visible yet except a login screen)

**You will see:** a preview link where you can sign in with your existing v1
login and see the empty v2 shell in the approved look. A short note from Lina
confirming the v1 data is intact.

**Work:**
- You restore the v1 Supabase project (and decide on Pro — see decisions).
- Lina: backup dump, pull the live v1 schema as the baseline migration, add
  grants/RLS helpers, the new tables (posts, versions, approvals, jobs,
  publications…), and the database approval rules with tests.
- Marco: Cloudflare Workers static assets (SPA mode), preview link per branch,
  GitHub workflows for checks, web deploy, function deploy and migrations
  with a manual approval gate; secrets placed per the ADR.
- Enzo: app skeleton, sign-in, workspace switcher, shared renderer contract.
- Enzo + Lina: **render spike** — can the server render a post to JPEG
  within Supabase limits? Result recorded as ADR 0002.
- Ettore's locked look (from the Creative round) is the prerequisite for any
  visible screen.

**Owners:** Lina, Marco, Enzo · review Bruno (secrets, RLS), Giulia (approval tests).
**Running cost:** Supabase Pro $25/month if you upgrade ([pricing](https://supabase.com/pricing)); Cloudflare free tier expected — Marco to re-confirm current limits. Claude: none.

## M1 — Brand & asset library

**You will see:** your 88 photos and products in the new library: search and
filter by space, material, product, shot type; campaign collections; for each
photo, its rights and consent status and whether the AI may use it; upload new
photos and video and have them described automatically (as a background job
with progress, not a frozen screen).

**Owners:** Aldo (taxonomy, rights fields), Lina (tables, storage rules),
Enzo (screens), Gio (brand brief and provisional flags), Cini (flow).
**Running cost:** describing a photo measured at ≈ 2.4¢ each at full
resolution in v1; downscaling first should reduce it — **Paolo to measure the
downscaled cost**. Re-describing the 87 existing photos is optional (≈ $2 at
v1's measured rate) and is your call.

## M2 — AI-assisted post creation with the Critic

**You will see:** "Make a post / carousel / story" from an idea or a chat with
the Creative Director; a progress view while the in-app team works
(copywriter → art director → render → critic → brand guardian); the finished
draft arrives already critiqued, with the critic's notes and the facts it
could not confirm ("missing facts") shown to you. Weak drafts are sent back
automatically before you see them, up to a set number of rounds.

**Owners:** Dante (in-app agents, prompts, evaluation set against the taste
bank), Ettore (templates, taste bank), Italo (voice, banned phrases),
Lina (job runner), Enzo (studio and editor screens, renderer), Paolo (caps).
**Running cost:** **unknown — Paolo to measure.** Known parts: v1 measured
5–10¢ (estimated) per composed post and ≈ 12.6¢ per long Creative Director
reply; each critic round adds a vision look at every slide (a high-res image
cost ≈ 2.4¢ in v1, less if downscaled). An 8-slide carousel with 3 critic
rounds could therefore cost several times a single post. Paolo sets the
per-job cap and the default number of rounds from real measurements.

## M3 — Approval flow (enforced by the database)

**You will see:** a review inbox on desktop and phone: approve, reject with a
note, or edit. Any edit after approval visibly drops the post back to "needs
your approval". A history of who approved which version and when. Your
approvals, rejections and edits start teaching the Taste Learner.

**Owners:** Cini (review journey), Enzo (screens), Lina (rules already built
in M0, plus the taste feedback table), Giulia (proves the rules can't be
bypassed), Bruno (review).
**Running cost:** none beyond Supabase.

## M4 — Scheduling and publishing to Instagram and Facebook

**You will see:** connect your Instagram Business account and Facebook Page
once; a calendar where approved posts are scheduled; each publication's
status (scheduled → publishing → live, with a link) or a plain-language
error; nothing unapproved can be put on the calendar. First tested on a
**test Instagram account** before your real one.

**Owners:** Achille (Meta connection, publishing, verifies every limit and
permission in Meta's current docs first), Lina (publisher job), Enzo
(calendar), Nico (format rules per platform), Bruno (token storage, platform
terms), Giulia (dry runs on the test account).
**Running cost:** Meta API expected $0 — **Achille to confirm**, and whether
Meta's app review is needed for our permissions (time, not money).
Known limit: music from Instagram's library cannot be added through the API.

## M5 — Basic insights

**You will see:** per post: reach, saves, shares, profile visits and other
metrics Meta provides; a simple weekly view of what worked; the baseline from
the last 90 days if Meta makes it available.

**Owners:** Marta (which metrics, the weekly view), Achille (Meta insights
endpoints, verified), Lina (daily sync job), Enzo (screens), Vittoria (what
counts as success).
**Running cost:** Meta API expected $0 — **Achille to confirm**. A Claude
weekly summary is optional — **Paolo to measure**.

## Deliberately left out of this first version

Pinterest, TikTok, LinkedIn, YouTube; HeyGen presenter videos and Grok trend
research; AI concept imagery; Reels editing; comment/DM reply drafting;
Spanish content; multi-client (white-label) screens — the data model is ready
for them (workspace on every table), the screens are not. Each comes back as
its own milestone after M5, ordered by Vittoria.

## Monthly running cost, first version (to be measured)

| Item | Figure | Basis |
|---|---|---|
| Supabase Pro | $25 | [Supabase pricing](https://supabase.com/pricing), found via search this round — re-check before paying |
| Cloudflare hosting | expected $0 | free tier, Marco to re-confirm limits |
| Meta APIs | expected $0 | Achille to confirm |
| Claude API | **unknown** | v1 team estimate $30–80/month for a fuller content mix; the critic loop changes this — Paolo measures in M2 and sets a hard monthly cap before daily use |
