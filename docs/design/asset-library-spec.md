# Asset library and brand profiles: spec (M1)

Owner: Aldo (Asset Librarian) · For: Lina (data model), Enzo (screens), Gio (brand profiles) · Status: **DRAFT**, 2026-12-03
Built on: user decisions 3, 6 and 7 (`docs/decisions/user-decisions-2026-12.md`), ADR 0001, v1 code facts, brand foundation (all brands PROVISIONAL).

**The rule behind it:** the AI may only use an asset that a human has marked as on-brand **and** rights-cleared. Every asset shows where it came from, wherever it appears. Anything unknown counts as "not allowed".

## 1. Taxonomy (how every asset is described)

| Facet | Values (starting list; the user can edit it) | Filled by |
|---|---|---|
| Brand → collection → product | Links to a brand profile, one of its collections, and products (one asset can show several products). "LACASACONTINUA" counts as a brand for showroom shots. | AI suggests, human confirms |
| Material | natural stone/marble, porcelain slab, ceramic tile, wallpaper, wood, metal, glass, lacquer, fabric/upholstery, terrazzo, other | AI suggests |
| Project | Link to a project record (client, location shown or hidden, **permission status**, see §2) | Human only |
| Space / room | bathroom, kitchen, living, dining, bedroom, outdoor, hospitality (lobby, restaurant, bar, suite), retail, office, showroom | AI suggests |
| Shot type | room/wide, vignette, product hero, detail/macro, texture flat, lifestyle with people, night/after hours, installation in progress, behind the scenes, moodboard | AI suggests |
| Format fitness | Worked out from pixel size: orientation; fits feed 4:5 / 1:1 / 1.91:1, story/Reel 9:16; "safe to crop" (AI notes whether the subject survives the crop); enough resolution for each format. Video adds duration. | Automatic + AI |
| Campaign collections | e.g. NOTTURNO, Material Close-Up (from ADR `collections`) | Human |

AI suggestions stay marked "suggested" until a person confirms them. Auto-describe (v1's vision tagging) is the first pass; it **never** sets source type, rights or permissions. Instagram limits come from the ADR (feed 4:5 to 1.91:1, JPEG); Achille must confirm minimum pixel sizes and the 9:16 rule in the live docs before we set thresholds.

## 2. Source type: mandatory, shown on every thumbnail, picker and post preview

| Source type | Badge | What the AI may do with it |
|---|---|---|
| **Needs review** (default for anything new or imported) | grey "?" | Nothing. Visible to the user only. |
| **Approved photography** (own or commissioned; sub-field says which) | "PHOTO" | Use in drafts and posts, including as product images, once rights are cleared. |
| **Manufacturer asset** | "MFR · brand" | Only if the brand is **confirmed**, the licence allows social use on that channel, it has not expired, and the credit line goes in the caption. No edits beyond what the licence allows (default: crop only). |
| **AI-generated** | "AI" (cannot be hidden) | Moodboards, backgrounds, concept frames only, always labelled in the post. **Never** as a product image, never as a real project or "our showroom". A real photo changed with generative AI (objects added/removed, material changed) counts as AI-generated; crop, exposure and colour correction do not. |

Separate from source type, any photo linked to a client project carries a **project permission status**: `pending` (internal reference only; the AI cannot use it in drafts), `granted` (usable, with any conditions recorded, e.g. "no client name", "no address"), `refused` (internal only, hidden from pickers).

The app shows one combined **usability** label per asset: *Usable by AI* · *Usable with conditions* (e.g. credit line required) · *Internal only* · *Blocked* (with the reason).

## 3. Rights and consent record

One rights record can cover many assets (e.g. one shoot, one manufacturer press kit).

| Group | Fields |
|---|---|
| Who made it | photographer or studio name, commissioned by, shoot date |
| Licence | type (owned / work for hire / licensed / manufacturer press use / client permission), source (URL or who sent it), permitted channels (Instagram, Facebook, paid ads, web), permitted uses (organic, paid, print), allowed edits, territory, start date, **expiry date**, credit line (exact wording) |
| Proof | permission document (private Storage file), granted by (name and role), recorded by, recorded on |
| People | people in shot: none / not identifiable / identifiable; for each identifiable person a likeness release (document, date, limits); minors flagged |
| Places and art | client home or business visible (covered by project permission), third-party artwork or logos visible (yes/no) |

**Publishing is blocked** (checked when a post is approved **and** again by the publisher just before it goes out, per ADR 0001 §2.5) if any asset in the post:
1. is still "needs review", or has no rights record;
2. is AI-generated and used as a product image, or its "AI" label is missing from the post;
3. is a manufacturer asset whose brand is provisional, whose licence does not cover the channel, which has expired by the scheduled date, or whose credit line is missing from the caption;
4. belongs to a project whose permission is not `granted`, or breaks its conditions;
5. shows an identifiable person without a release, or any minor without a guardian release;
6. needs a photographer credit that is missing.

The app warns 14 days before any licence expires and lists live posts that use it; it never deletes or edits published posts by itself.

## 4. Brand profiles (one per represented brand)

| Field | Rule |
|---|---|
| Name, status | `provisional` (default) · `confirmed` · `no longer represented`. Only the user moves a brand to `confirmed`; we store who and when. |
| Relationship | represented brand / showroom design credit (ovre.design, per decision 3, still to confirm) / other. "Authorised dealer" or "exclusive" stays off unless the user supplies written proof (stored as a document). |
| Description | Taken from the brand's official site or press kit only, with source URL and date read. Empty is fine; invented is not. |
| Collections | name, year if official, materials, source URL |
| Product info fields | name, collection, designer, materials, finishes, formats/dimensions, colours, applications (floor, wall, indoor, outdoor), technical sheet link, source URL, `fact_status` (v1: verified / needs review) |
| Visual identity notes | how the brand shoots, colours, logo rules, do/don't, from their official brand or press guidelines |
| Assets | the brand's manufacturer assets and our own photos of its products |
| Credit line | default wording from the licence or the brand |
| Official links | website, Instagram, Facebook, press contact page (public business pages only) |

While a brand is provisional the AI may not name it in captions, use its manufacturer assets, or say its products are available at the showroom. Products of a confirmed brand may be stated only from `verified` facts.

## 5. Bringing in v1 (88 photos, products)

- **Nothing moves or gets deleted.** Files stay at their v1 Storage paths; rows stay in `brand_assets`, `products`, `product_assets`.
- Every v1 photo starts as **source type = needs review, rights = none**, so none is usable by the AI until reviewed. v1 `approval = 'approved'` is kept as "on-brand" only; it does not mean rights-cleared.
- v1 `origin` other than `real` (AI with `ai_model`) is set straight to **AI-generated** (the safer direction). `origin = 'real'` only becomes a hint ("v1 says real photo"), because a real photo may still be a manufacturer's.
- v1 descriptions and tags are kept and turned into *suggested* taxonomy values. Re-describing the 87 photos is optional (≈ $2, the user's call, per the build plan).
- v1 products: `maker` text is matched to a brand profile (provisional) and `collection` text to a brand collection, as suggestions for the user to confirm. `fact_status` is unchanged.
- The user then works through a **review queue**: per photo, pick source type, link a rights record (can apply to a whole batch), confirm taxonomy. Gaps found go to Oliviero for the next shoot.

## 6. Culling, duplicates, naming

- **Duplicates:** exact copies found by file fingerprint (checksum); near-copies (same frame, different crop or edit) by a visual fingerprint, grouped as a "similar set" with one **hero** and alternates.
- **Low quality:** auto-describe notes blur, noise, too-low resolution for feed, or poor crops.
- **Culling states:** keep · hero · alternate · *proposed for archive* · archived (hidden from pickers). Nothing is ever deleted without the user's approval; archive is reversible.
- **Display names** (stored in the database; Storage paths are never renamed): `SOURCE-BRAND-subject-shot-YYYYMMDD-NNN`, where SOURCE is `PHO`, `MFR`, `AI` or `REV` (needs review) and BRAND is `LCC` for the showroom, e.g. `PHO-LCC-showroom-bathroom-wide-20261203-001`, `AI-LCC-moodboard-travertine-20261203-002`. The original file name is kept. New uploads go to `workspace_id/assets/<id>.<ext>`.
- **Collections:** `CAMP-YYYY-name` for campaigns, `MAT-name` for materials, e.g. `CAMP-2026-notturno`, `MAT-travertine`.

## 7. Data-model suggestions for Lina (additive to v1, per ADR; not migrations)

| Where | Suggestion |
|---|---|
| `brands` (new) | name, status, relationship, description + source URL/date, visual identity notes, default credit line, official links (jsonb), dealer-claim proof doc, confirmed_by/at |
| `brand_collections` (new) | brand_id, name, year, materials, source URL. Kept apart from ADR `collections` (campaign sets) to avoid two meanings of "collection". |
| `products` (add) | brand_id, brand_collection_id, applications, formats, colours, tech sheet URL, source URL (keep v1 `maker`, `collection` text) |
| `projects` (new) | name, client label, location shown (yes/no), permission status, conditions, permission doc, rights_record_id |
| `rights_records` (new) | all §3 licence and proof fields; expiry date |
| `likeness_releases` (new) | rights_record_id or asset_id, person label, release doc, date, limits, is_minor |
| `brand_assets` (add) | source_type (default `needs_review`), photo_origin (own/commissioned), rights_record_id, project_id, brand_id, taxonomy fields (material, space, shot type; each with suggested/confirmed), people_present, third_party_art, ai_edited, format fitness (computed from width/height), checksum, visual fingerprint, similar_set_id, cull_state, display_name, original_filename, review status and reviewer |
| `product_assets` (keep) | reuse as the asset ↔ product link |
| `collections` + items (ADR) | campaign/material sets of assets |
| Computed | `rights_cleared` worked out by the database from the rules in §2–3 (never typed by hand), and one view of AI-usable assets that every AI job reads from |
| Checks | a database function "assets in this post version are publishable" used by `approve_post_version` and by the publisher |

Private documents (licences, releases) go in a separate private Storage bucket, readable only by owners/approvers; Bruno to review.
