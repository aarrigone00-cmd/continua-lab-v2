# Kickoff plan — CONTINUA LAB v2 (Dec 2026)

Combined by Luna from the kickoff round. Status: **DRAFT, waiting for the user's decisions.**

## What came in
| Who | Document | One line |
|---|---|---|
| Gio | `docs/design/brand-foundation.md` | Positioning, audiences, 7 content pillars, facts table (showroom/brand facts still PROVISIONAL) |
| Alessandro | `docs/design/audience-and-competitors.md` | Nobody combines Italian material culture + Miami + whole-interior storytelling; design posts people *send* |
| Vittoria | `docs/design/growth-plan-90-days.md` | North star = qualified inquiries from social; IG 3 posts/week + FB mirror; 4 series; targets set after baseline |
| Renzo | `docs/decisions/0001-v2-architecture.md`, `docs/design/build-plan.md` | Reuse v1 Supabase project; approval enforced in DB; background AI jobs; milestones M0–M5 |

## Where the plans meet (Luna's reconciliation)
Vittoria ranks **publishing** and **insights** first; Renzo builds library → creation → approval → publishing → insights.
Recommendation: keep M0 (foundation + v1 backup) first, then add a small **read-only Meta connection + baseline insights pull** right after M0, so we have real numbers before setting targets. Then M1 library → M2 creation + Critic → M3 approval inbox → M4 scheduling/publishing → M5 full insights dashboard. Publishing never comes before approval.

## Open items found during the round
- Supabase org over free quota on **egress** (data sent out): 9.539 / 5 GB (191%) for 6 Nov–6 Dec 2026. Grace period ends **25 Dec 2026**; after that requests may be blocked. Cause not yet diagnosed.
- v1 project shows **no backups** — one-time read-only backup in M0 (storage location: Bruno).
- Session network blocks lacasacontinua.net, supabase.com, developers.facebook.com and some press sites; facts from those were seen only via search and stay provisional. Conflicting doc figures (IG daily publish cap 50 vs 100; Edge Function CPU limit) must be re-checked on the live pages.

## Decisions for the user
See the numbered list in Luna's chat report (same list, kept in sync here once answered).
