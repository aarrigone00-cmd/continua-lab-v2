# Growth plan, 90 days (Dec 2026 – Feb 2027) — DRAFT for approval

Owner: Vittoria (Growth). Status: draft, not approved. No baseline numbers exist yet, so this plan contains **no numeric targets and no invented statistics**. Targets get set in week 1, once the baseline below is pulled.

**The promise:** not a number, but a fast, honest learning loop. Every week we keep what works, drop what doesn't, and say so plainly.

---

## 0. Baseline we need from you (week 1)

From **Instagram** (Professional Dashboard → Insights) and **Facebook** (Meta Business Suite → Insights), for the **last 90 days**:

1. Followers at start and end of the period, and follows/unfollows
2. Reach, split into **followers vs non-followers**
3. Per post: reach, saves, shares, comments, likes, plays (Reels), format and date
4. Profile visits and **website / link-in-bio taps**
5. DMs received (roughly how many) and how many were real project inquiries
6. Consultation requests or inquiries that came *from social* (even a rough count from email/phone, if you know the source)
7. Audience: top cities, age ranges, follower active hours

If export is easiest, a screenshot of each Insights screen is fine; Marta will turn it into a table. Until Meta access is connected in the app, this is a manual step.

---

## 1. North star and supporting KPIs

**North star: qualified inquiries from social per month** — consultation requests and project inquiries (designers, architects, homeowners, developers, hospitality) that we can trace to Instagram/Facebook. This is the business result; everything else is a leading signal.

| KPI | Why it matters | 90-day target |
|---|---|---|
| Non-follower reach | Are new people finding us? | Set after baseline; goal: grow month over month |
| Saves per post (and save rate) | The brand is "reference material" for designers | Set after baseline; goal: beat baseline average |
| Shares / sends per post | Word of mouth inside the trade | Set after baseline; goal: beat baseline average |
| Profile visits → link taps | Interest turning into intent | Set after baseline; goal: higher tap rate than baseline |
| Inquiry DMs (tagged by Chiara) | The bridge to the north star | Set after baseline; goal: every one tracked to a post |

Follower count is watched but **not** a target. Likes are noise.

---

## 2. Channels and cadence (realistic for a small team)

| Priority | Channel | Role | Cadence |
|---|---|---|---|
| 1 | **Instagram** | Main stage: discovery and inquiries | **3 feed posts/week** (e.g. 2 Reels + 1 carousel) + stories on 4–5 days |
| 2 | **Facebook** | Same posts, cross-published from the app | Mirror of Instagram, no extra production |
| 3 | **Pinterest** (from month 2, if you approve) | Long-life search traffic for designers and homeowners | Repurposed pins from the week's posts (Sofia) |
| Later | LinkedIn (trade), TikTok, YouTube Shorts | — | Not in these 90 days unless an experiment earns it |

Rule: **fewer, better posts**. Three strong posts a week we can sustain beats daily posts we abandon in week 3. One shoot or idea feeds the whole week (Matteo repurposes).

---

## 3. Content series (refined from v1)

Each series has a job. Mix target per month: ~60% Reels, ~30% carousels, ~10% single images; stories daily-ish.

| Series | What it is | Job | Format |
|---|---|---|---|
| **NOTTURNO** | The showroom and materials after dark: low light, cinematic, slow camera on marble, porcelain, wallpaper. Real photography only. | Reach and brand aura (non-follower reach, shares) | Reels, 10–20 s, minimal text |
| **Material Confessions** | A material "speaks": what it is, where it comes from, how it ages, what it is wrong for. Facts only from verified maker info (Gio checks). | Saves (reference for designers) | Carousels + short talking-material Reels |
| **Specified By** | A real designer or architect on why they chose a material for a real project. Needs consent and real project photos (Luca/Carlo). | Trust and trade inquiries | Carousel + Reel; collab post with the designer |
| **Stills from an Unmade Film** | Editorial scenes: cinema, fashion and interiors colliding (Miami vs Milan, iconic objects). Any AI imagery is labelled and never shown as a product. | Shares and identity; tests the edgy, fashion-editorial look | Single images / carousels, occasional Reel |

Plug-in point for **Alessandro** (`docs/design/audience-and-competitors.md`, pending): which audience segment each series serves best, and the white space competitors leave open. Series may be re-weighted once his findings land.

Plug-in point for **Federico**: verified dates for Miami Art Week, holidays and early-2027 design moments, so timely posts don't rely on guesses.

---

## 4. Three experiments for month 1 (December)

Each runs ~3–4 weeks, judged on the KPI named, against the baseline average.

1. **Reels with no voiceover vs Reels with a short spoken/text "lesson".**
   *Hypothesis:* the "lesson" version earns more saves; the mood-only version (NOTTURNO) earns more non-follower reach. *Read:* saves and non-follower reach per Reel.
2. **Carousels: "material reference card" vs "story" carousel.**
   *Hypothesis:* a clean, practical reference carousel (finish, where to use it, what to pair it with) earns more saves and shares from designers than a narrative one. *Read:* saves and shares per carousel.
3. **A soft call to action vs none.**
   *Hypothesis:* ending some posts with a light, non-salesy invite ("DM us 'SAMPLE' for the material list") increases inquiry DMs without hurting reach. *Read:* inquiry DMs and reach on posts with vs without. (Replies are drafted by Chiara and sent by a person, never automated mass DMs.)

---

## 5. Weekly review rhythm

- **Monday — Marta's report** (one page, plain language): last week's posts ranked by saves, shares and non-follower reach; inquiry DMs and link taps; anything surprising.
- **Monday — Vittoria's call:** keep / change / drop for each series and experiment, and next week's three posts. Sent to you as a short note.
- **Tuesday — Creative brief** to Gio's team for the week's content.
- **Daily (first hour after each post):** Chiara drafts replies to comments/DMs for your approval and flags leads.
- **End of each month:** set or adjust targets, close experiments, pick next month's three experiments.

---

## 6. What the app must do first (for Renzo), ranked

1. **Approval-gated scheduling and publishing to Instagram + Facebook** (Meta Graph API): draft → your approval → scheduled post; any edit after approval goes back to approval, enforced in the database. Without this, nothing else runs.
2. **Insights pull and weekly dashboard:** automatically fetch per-post and account insights (reach split by followers/non-followers, saves, shares, profile visits, link taps) into Supabase, so Marta's report and the baseline aren't manual. *Exact metrics available must be verified in current Meta docs.*
3. **Content calendar with series and experiment tags:** every post tagged with series, format and experiment arm, so we can compare like with like.
4. **Inquiry tracking:** tracked links (UTMs) for link-in-bio, plus a simple way to log an inquiry DM or consultation request and link it to the post that caused it. This is how we measure the north star.
5. **Comment/DM reply drafts with lead flagging:** Chiara's drafts in the brand voice, approved and sent by a person, with leads flagged into the inquiry log. (No auto-sending.)

Later: Pinterest publishing, repurposing helper, Taste Learner, Spanish versions.

---

## 7. Decisions and questions for you (max 6)

1. **Baseline:** can you pull the last-90-days Instagram and Facebook insights listed in section 0 this week (screenshots are fine), or give us access so Marta can?
2. **Cadence:** do you approve **3 Instagram posts a week** (mirrored to Facebook) plus stories as the realistic rhythm? Who will film/photograph weekly?
3. **Inquiries today:** how do consultation requests currently arrive (DM, email, phone, website form), and can you tell us which came from social?
4. **Brand facts:** can you confirm the provisional address, website, contact email and current brand partners, so Material Confessions and Specified By can name them?
5. **Specified By:** are there 2–3 designers or architects with real, publishable projects who would agree to be featured (with their consent and photos)?
6. **Pinterest in month 2:** yes or no? (No cost beyond time; there is no paid boosting in this plan, and any ad spend would come to you first.)
