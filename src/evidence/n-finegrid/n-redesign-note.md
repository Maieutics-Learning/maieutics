# N-redesign RUN PASS descriptive (kernel maieuticsai/n-router-redesign, CPU, COMPLETE 67/67, 0 fails)

Kernel: fresh submit 2026-12-04 (surgery on scratch/kaggle-n-finegrid.py). Status COMPLETE (~15 min RUNNING). results.json 45,756 B complete, all parse OK.

## MEASURED (descriptive only, no fix claims, per prereg v1.1 pilot framing)
E0 green all arms (rosters 6/6 LMs, 12 learns + 56 infers per arm check). R0 reproduces N-spec exactly (A .3889 / B .6111 / C .4444, 18 scored exams/arm).

| arm | R0 | R1 | d1 (Newcombe CI) | R2 | d2 (Newcombe CI) |
|---|---|---|---|---|---|
| A 32/50 | 0.3889 | 0.3889 | 0.0000 (−0.2918, +0.2918) | 0.3889 | 0.0000 (−0.2918, +0.2918) |
| B 32/200 | 0.6111 | 0.6111 | 0.0000 (−0.2918, +0.2918) | 0.5556 | −0.0556 (−0.3423, +0.2447) |
| C 32/500 | 0.4444 | 0.4444 | 0.0000 (−0.2953, +0.2953) | 0.4444 | 0.0000 (−0.2953, +0.2953) |

Shuffle nulls (1000x, per router per arm): all obs inside null (R0 pct .323/.751/.446; R1 .318/.762/.435; R2 .316/.620/.427). Scatter (margin-vs-dots, n=28/arm): dots_med 132 all arms; mC_med 11.37/7.76/7.70 vs mW_med 4.50/4.29/4.82 — margins do NOT scale with dots (dots identical across LMs per exam by construction).

## Observed patterns (filed as description, NOT claims)
1. R1 ≡ R0 bit-exact on all 54 scored exams (d=0.0000 everywhere): dots cancel in argmax by construction — the mis-specified-heuristic outcome the v1.1 patch predicted. Filed as owned design miss, not a finding about routing.
2. R2 never helps: d2 = 0 / −0.0556 / 0, all Newcombe CIs include 0; B pays −1/18 for majority voting. Per-sensor margins carry no routing signal beyond the whole-exam margin.
3. Grids still don't fix routing (R0/R1/R2 all inside null on A and C; B above null-median but inside 95% band at pct .62–.76).

## Verdict: RUN PASS descriptive (no fix-routing claim; rivals exhausted on familiar)
R1 dead by construction; R2 dead by measurement. Held-out confirm NOT triggered (no win to confirm). Next: A2 → P0 → Stage-2 per full-run order.
