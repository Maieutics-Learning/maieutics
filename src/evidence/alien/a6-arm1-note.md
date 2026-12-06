# A6 Arm-1 run note — proxy-reliability meta-exam (LOCAL, filed ledgers) (2026-12-06)

Per prereg v1.1 Arm-1 procedure (dual splits, RAND baseline, permutation null pre-registered).

## Data (filed encoding-v4 ledger, 8 configs, no new numbers except agreement stats)
Outcome = idea2_route_acc; candidate proxies = gap-separation (med_bad − med_ok from gap_correctness), r2-stability (−|r2_delta|), RAND (seed 20261206).

| cfg | acc | sep | |r2| |
|---|---|---|---|
| base | 0.6111 | 2.62 | 0.0556 |
| C1 | 0.7222 | 8.20 | 0.1111 |
| C2 | 0.5000 | 1.17 | 0.0000 |
| C3 | 0.6111 | 2.55 | 0.1667 |
| C1+C2 | 0.5000 | 0.69 | 0.0556 |
| C1+C3 | 0.6111 | 4.76 | 0.1111 |
| C2+C3 | 0.2222 | −2.25 | 0.1111 |
| C1+C2+C3 | 0.3333 | −3.69 | 0.0556 |

## Results (exact)
- Spearman(sep, acc) = 0.9286; exact permutation null (8! = 40,320): p = 0.0022.
- Leave-one-out stability (post-review check): all 8 drops give 0.8929–0.9286 (drop C1 → 0.8929; drop C2+C3 → 0.9286 unchanged) — not a single-point artifact.
- Spearman(r2stab, acc) = −0.6667 (anti-signal); RAND = −0.4286.
- Held-out hit-rate (top-half membership): sep 1.0 family-split / 1.0 random-split (worse = 1.0; chance ≈ 1/6 per split — weak evidence on its own, reported with the number).

## Verdict per pre-registered rule
sep: ≥0.60 on worse split AND clears RAND AND clears permutation → proxies CAN carry signal, SCOPED to filed families. r2-stability: FAILS (anti-signal, chance held-out). The hardest flaw is proxy-SPECIFIC, not universal: seq1-Step-3 is testable here and partially supported — one cheap proxy works, another misleads.
Owned caveats: n=8 (wide everything; exact-p valid, LOO-quantified 0.89+); sep needs labeled eval splits (eval-time statistic, NOT seq1's init-time zero-cost claim — untested); r2-opposite-sign covariate alternative open (not excludable at n=8); scoped to the encoding family (cross-family queued, not owed). Arm 2 (kernel) untouched by this arm.
