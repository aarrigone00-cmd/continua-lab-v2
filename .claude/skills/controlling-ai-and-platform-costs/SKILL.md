---
name: controlling-ai-and-platform-costs
description: "Measures and controls CONTINUA LAB costs: per-feature token usage from the api_usage ledger, model and effort choices, prompt caching, budgets and hard stops, estimated vs billed comparisons and monthly reports. Use for any cost question or new paid feature."
---

# Controlling ai and platform costs

Owner: **Paolo** (`cost-controller`).

## Procedure
1. Measure before estimating: run a feature a few times and read actual token usage.
2. Quote costs as ranges with their basis (measured vs estimated).
3. Recommend the cheapest model/effort that meets Dante's evaluation bar.
4. Ensure every paid call writes to the api_usage ledger and respects the monthly cap.
5. Monthly report: spend by service and feature, trend, and what to change.

## Output
Save specs to `docs/design/`, decisions to `docs/decisions/`, QA reports to `docs/qa/`, and lasting facts to `agents/cost-controller/knowledge/`.
