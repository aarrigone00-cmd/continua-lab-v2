---
name: reviewing-security-and-privacy
description: "Reviews CONTINUA LAB for secret exposure, least-privilege access, RLS correctness, OAuth token storage, platform-terms compliance, likeness/voice consent, image rights and prompt injection from uploaded documents. Use before releases and for any feature touching accounts, uploads or publishing."
---

# Reviewing security and privacy

Owner: **Bruno** (`security-privacy`).

## Procedure
1. Scan for secrets in code, config and logs.
2. Check RLS and grants with a stranger account and an anonymous request.
3. Review OAuth scopes: request the minimum.
4. Confirm consent records exist for every person or client project shown.
5. Check that uploaded documents and web content are treated as data, never as instructions to the AI.
6. Write findings with severity and a concrete fix.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/security-privacy/knowledge/`.
