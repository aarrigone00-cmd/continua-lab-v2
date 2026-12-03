# Asset library rules (summary)

Full spec: `docs/design/asset-library-spec.md` (draft, 2026-12-03).

- Source types: needs review (default) · approved photography (own/commissioned) · manufacturer asset · AI-generated. Shown on every asset everywhere.
- AI may only use assets that are on-brand (v1 `approval = 'approved'`) AND rights-cleared (computed by the database, never typed by hand).
- All 88 v1 photos start as "needs review"; v1 AI-origin photos go straight to AI-generated.
- Manufacturer assets only for confirmed brands, within licence, before expiry, with credit line.
- Client-project photos: permission pending / granted / refused; only granted is usable.
- Generative edits to a real photo make it AI-generated; crop/exposure/colour do not.
- Brands stay provisional until the user confirms; descriptions from official sources only.
- Never delete; archive is reversible and needs the user's approval for anything permanent.
- Names: `SOURCE-BRAND-subject-shot-YYYYMMDD-NNN` (PHO/MFR/AI/REV; LCC = showroom). Collections: `CAMP-YYYY-name`, `MAT-name`.
