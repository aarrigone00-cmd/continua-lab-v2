---
name: verifying-continua-lab
description: "Verifies CONTINUA LAB features with Playwright end-to-end tests, rendered-post checks at real Instagram sizes, accessibility (contrast, keyboard, reduced motion), performance, publishing dry runs on test accounts and deploy smoke tests. Use before anything is reported done."
---

# Verifying continua lab

Owner: **Giulia** (`qa-accessibility`).

## Procedure
1. Write the test plan from the brief's definition of done.
2. Run Playwright flows on the preview URL; capture screenshots at desktop and phone width.
3. Render posts and compare with Ettore's spec: type size, crop, text overflow, export dimensions.
4. Check contrast, focus states, keyboard paths and reduced motion.
5. For publishing, dry-run on the test account only.
6. Report pass/fail per item with evidence, and route bugs back through Luna.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/qa-accessibility/knowledge/`.
