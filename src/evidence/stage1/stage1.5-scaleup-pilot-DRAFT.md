# Stage 1.5 scale-up PILOT draft — report-only (2026-12-21, UNAPPROVED, NO COMPUTE)

Companion to `stage1.5-scaleup-design-memo.md` (owner direction 2026-12-21). This draft is filed for approval BEFORE any run, per house rule. Report-only: licenses no claim, moves no bar (there is no bar), and its seeds are never reused for a gate.

## Scope

- Configs: **A** 48 rooms / 6 neighbourhoods × 8; **B** 96 / 3 × 32; **C** 192 / 6 × 32. Recipe = Stage 1 buildGraph family, P_IN=0.22, P_OUT=0.022 held initially, k supplied = cluster count, new master seed per config (adjHash asserted in-driver; graph attempt-loop frozen as Stage 1).
- Partials (budgets): T ∈ {0.5N, 1N, 2N} per config.
- Arms: explorers wfA (salt 11), nb (salt 2), rand (salt 3) × builders BVOTE (B13+B11+B15 vote, align-to-B13) and B13 anchor. Same evidence/scoring machinery as v2 driver, generalised N/k (no 48-hardcoding).
- Seeds: **20001–20040** exploratory report-only block, same seeds across configs/cells (paired), start room per seed from frozen startNode rule generalised to N.
- Questions scored report-only:
  - **Grouping accuracy** (primary readout): frontier-pair accuracy as v2 (pairs from B13 model, predictions from builder labels).
  - **Q1 common neighbours**: held-out pairs (≥1 unvisited room); predicted bucket {0, ≥1} from same/different predicted cluster (+observed shared neighbours); accuracy vs true bucket from full graph.
  - **Q2 dangerous node**: per graph/seat, rank nodes by (a) bridge score = predicted clusters spanned by neighbours (from grouping+evidence), (b) hub score = within-cluster observed degree; report top-1 hit vs true articulation points (full graph) and rank correlation with true betweenness.
- Baselines reported alongside: chance/majority for Q1 buckets; random-node hit rate for Q2.
- Run discipline if approved: driver parse-checked constructed-only → run ×2 bit-identical (canonicalHash) → ledger `stage1.5-scaleup-pilot.json` + closeout memo answering §4 of the design memo (advantage by config×partial; saturation/degree check; Q1/Q2 signal). STOP/PASS language does not apply (report-only).

## Explicit non-goals

No gated claim, no bar, no confirmatory chain, no change to fused v1/v2 verdicts (VALIDITY FAIL `1dec78cd`, STOP `a0447a14` stand), no reuse of pilot seeds for any future gate (future gated seeds 21001+ under fresh prereg), no push without owner order.

## Pending owner decision

Approve pilot as drafted (→ build driver, parse-check, run ×2, closeout) / trim configs or partials / park. On approval the run is still a separate step after driver parse-check.
