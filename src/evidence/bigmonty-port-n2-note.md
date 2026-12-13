# N2 note — retention M8 RUN PASS (2026-12-05): measured curves, interference documented

Kernel: `big-monty-n2-retention-v1-1-cpu` (149672709, CPU) → COMPLETE, 43/43 checks, 0 fails. Kill-switch green (embedded artifact). Base shapes = P0 (unchanged substrate path ran first).

## M8 protocol (chess=A, wiki=B; record-only, nothing auto-forgotten, every store change logged)
- SUBSET (A=3, B=3, heldout=6): pre 6/6 (CI .61–1.0) → post 5/6 (.44–.97); forget d=+0.1667 CI (−0.25, 0.56), paired rows filed (1 flip chess→wiki). B_after 3/6 vs B_scratch 6/6: transfer d=−0.50 CI (−0.81, −0.00), Fisher p=0.18. Contra (1 flipped late-chess-as-wiki): 4/6 (.30–.90).
- FULL (A=6, B=6, heldout=12): pre 12/12 (.76–1.0) → post 10/12 (.55–.95); forget d=+0.1667 CI (−0.10, 0.45). B_after 1/6 vs B_scratch 6/6: transfer d=−0.8333 CI (−0.97, −0.28), Fisher p=0.0152 — significant NEGATIVE transfer: prior A crushes B (proactive interference), while A itself is retained. Contra: 8/12 (.39–.86).
- Rosters exact every phase (A=6, AB=12, +wiki-e999flip logged); no silent eviction (check green).

## Verdict
N2 PASS per gameplan §5: passes on measured curves even though B-transfer is catastrophic — the interference IS the finding (asymmetric: A survives B, B does not survive A). Touch histories filed per phase (which memory overwritten documented in rosters + paired rows).
