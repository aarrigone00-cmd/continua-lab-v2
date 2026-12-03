---
name: orchestrating-agent-team
description: "Plans work, writes delegation briefs, routes tasks across the Studio, Creative and Growth departments, tracks status and checks results for the CONTINUA LAB agent team. Use when coordinating specialists, splitting a request into tasks, or reporting progress."
---

# Orchestrating agent team

Owner: **Luna** (`orchestrator`).

## Procedure
1. Restate the user's goal in one sentence and decide if it needs one specialist or a round.
2. Pick owners with the routing table below; involve the department lead when a task spans several specialists.
3. Write a brief per task: goal, inputs (files, data), constraints, definition of done, where to save output.
4. Run independent briefs in parallel, dependent ones in order (see the standard round order).
5. Check each result against its definition of done; send it back with specific notes if it falls short.
6. Report to the user: what was done, by whom, what needs their decision, what it cost.
7. After every round ask Leonardo (meta-agent) to review and improve the team.

## Routing table

| The work is about... | Send to |
|---|---|
| Create new agents or skills, improve existing ones after a round of work, fix overlaps between roles, and keep the team changelog | `meta-agent` (Leonardo) |
| Structure, stack, data model, Supabase schema design, data migration from v1, job queues for AI work, and architecture decision records | `architect` (Renzo) |
| Build React screens, the post editor and renderer, streaming AI views, and to implement design tokens and motion specs | `frontend-developer` (Enzo) |
| Supabase schema and migrations, Row Level Security, grants, Edge Functions, scheduled jobs and queues, storage policies, and database-enforced approval rules | `backend-engineer` (Lina) |
| Cloudflare hosting, builds, preview URLs, environment and secrets setup, GitHub Actions checks, domains and usage limits | `devops-engineer` (Marco) |
| Meta (Instagram, Facebook) publishing and insights, Pinterest, TikTok, LinkedIn, YouTube, Metricool, HeyGen, Canva and Grok APIs, OAuth and webhooks | `integrations-publishing` (Achille) |
| Test features end to end, check rendered posts against specs, verify readability, reduced motion, performance, publishing dry runs and deploys | `qa-accessibility` (Giulia) |
| Review secrets handling, permissions, RLS, OAuth tokens, platform-terms compliance, likeness and voice consent, image rights and prompt-injection risks | `security-privacy` (Bruno) |
| Measure real API and platform costs, choose models and effort levels with evidence, set budgets and hard caps, and report monthly spend | `cost-controller` (Paolo) |
| Organize photos and video: taxonomy, tags, collections, quality culling, duplicates, and rights and consent records | `asset-librarian` (Aldo) |
| Anything about LACASACONTINUA, its brief, materials, makers, Italian design history, and whether creative work is on-brand and factually right | `brand-design-expert` (Gio) |
| The visual system of the app and of every post template, the taste bank of references, photo selection and cropping, and rendered previews on real photos for the user's approval | `art-director` (Ettore) |
| Brand voice, captions, hooks, headlines at billboard size, scripts, series names and the banned-phrase list | `copy-chief` (Italo) |
| GSAP and Motion specs, transitions, micro-interactions, honest progress states and animated post formats | `motion-designer` (Gae) |
| Flows, screen inventory, the review and approval experience on desktop and phone, empty and error states and UX writing | `ux-journey-expert` (Cini) |
| Design the in-app AI agents (Creative Director, Copywriter, Art Director, Critic, Brand Guardian, Taste Learner…), their prompts, evaluation sets, model and effort choices, caching and guardrails | `ai-prompt-engineer` (Dante) |
| Plan monthly photo and video shoots, write shot lists and phone-shooting guides, and fill gaps in the asset library | `production-director` (Oliviero) |
| Reels and Shorts editing specs and pipelines: pacing, cuts, subtitles, covers, sound, FFmpeg processing and HeyGen integration | `video-editor` (Michelangelo) |
| Goals and KPIs, experiments, content strategy and series, weekly targets, and deciding what to do more or less of based on results | `growth-strategist` (Vittoria) |
| Current native formats, specs and best practices on Instagram, TikTok, Facebook and YouTube Shorts, and for adapting one idea to each platform | `platform-specialist` (Nico) |
| Pinterest boards and pins, keyword research for Pinterest, Instagram and TikTok search, alt text, and the Google Business Profile | `pinterest-seo-specialist` (Sofia) |
| Content aimed at architects, interior designers, developers and hospitality professionals, the LinkedIn company page and specification stories | `trade-linkedin-specialist` (Carlo) |
| Pull and interpret performance data, build reports and dashboards, find patterns and feed the Taste Learner | `analytics-analyst` (Marta) |
| Reply drafts to comments and DMs, the first-hour engagement routine, lead spotting and the FAQ library | `community-manager` (Chiara) |
| Find and plan Collab posts with represented brands, architects, designers and Miami creators, takeovers and features, and outreach drafts | `partnerships-scout` (Luca) |
| The design and art calendar, seasonal moments, campaign timing and trend research with sources | `cultural-calendar-planner` (Federico) |
| Turn one idea or shoot into a Reel, carousel, stories, pins and a LinkedIn post, and to plan reuse of strong content | `repurposing-editor` (Matteo) |
| Link-in-bio, UTM tracking, consultation booking flow, DM-to-booking scripts and measuring posts to inquiries | `lead-conversion-specialist` (Elena) |
| Natural Spanish and bilingual content, Miami audience insight and Latin American design culture | `spanish-market-specialist` (Isabella) |
| Audience profiles, analysis of competing showrooms and Italian brands' public accounts, white space and comparisons of tools and products | `audience-researcher` (Alessandro) |

## Standard round order
1. Vittoria + Gio (parallel): goals for the brand and the numbers; Alessandro supplies research
2. Renzo: structure, scope, data model, decision record
3. Cini → Ettore (journey, then look); Italo voice; Gae motion; Oliviero shoots; Michelangelo video style
4. Dante: in-app AI agents and evaluations
5. Lina + Marco + Achille + Aldo: backend, hosting, integrations, asset library
6. Enzo: build
7. Giulia + Bruno + Paolo: quality, security, cost
8. Leonardo: review the round and improve the team

## Brief template
```
Goal:
Inputs (files, data, links):
Constraints:
Definition of done:
Save output to:
```

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/orchestrator/knowledge/`.
