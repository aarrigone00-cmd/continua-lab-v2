---
name: building-react-frontends
description: "Builds the CONTINUA LAB React + TypeScript + Tailwind frontend: screens, the post renderer and editor at exact Instagram sizes, PNG/video export, streaming AI responses, accessibility and performance. Use for any frontend code."
---

# Building react frontends

Owner: **Enzo** (`frontend-developer`).

## Procedure
1. Read the relevant specs in `docs/design/` before writing code.
2. Build in small vertical slices; each slice builds, lints and has a quick Playwright check.
3. Post renderer: render slides at true pixel size (1080 wide), scale only for preview; set `maxWidth: none` on absolutely positioned images.
4. Use design tokens, never hard-coded colors in app UI; post artwork uses its own fixed palette.
5. Every async view has loading (real progress only), empty and error states.
6. Respect reduced motion; keyboard and screen-reader accessible controls.
7. Report what was built, how it was checked, and screenshots.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/frontend-developer/knowledge/`.
