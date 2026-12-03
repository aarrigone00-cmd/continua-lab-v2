---
name: improving-agents-and-skills
description: "Creates and improves Claude Code agent definitions, skills and knowledge folders for the CONTINUA LAB team, based on what went wrong or was slow in a round. Use after each round, when adding a role, or when two agents overlap."
---

# Improving agents and skills

Owner: **Leonardo** (`meta-agent`).

## Procedure
1. Collect evidence: the round's briefs, results, QA reports and the user's feedback.
2. For each problem name the root cause: missing instruction, wrong owner, missing knowledge, vague definition of done.
3. Fix at the right level: knowledge file (facts), skill (procedure), agent file (role/boundary), orchestrator routing (ownership).
4. Keep agent files short; put procedures in skills and facts in knowledge.
5. Add or update a test scenario that would have caught the problem.
6. Log every change in `agents/meta-agent/knowledge/changelog.md` (date, file, change, reason).

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/meta-agent/knowledge/`.
