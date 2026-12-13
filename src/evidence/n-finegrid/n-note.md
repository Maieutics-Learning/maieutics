# N-series fine-grid run note (kernel 149546809, CPU, 46/46 PASS, 0 GPU — 2026-12-04)

Spec: src/evidence/n-finegrid/n-spec-v1.1.md (frozen). Kernel: scratch/kaggle-n-finegrid.py (scripted surgery on scratch/kaggle-w12-voxels-real.py setup/data/obs/infer/tests + Idea2 helpers/router from scratch/kaggle-idea2-router.py; only grid params change across arms; LM ctor parameterized (mgs,nv), tags/roster/seeds/router verbatim).

## MEASURED (src/evidence/n-finegrid/n-results.json)

E0 (all arms): rosters 6+6 chess/wiki, 28/28 routes, test_split 28. checks 46/46, zero FAILs.

| arm | route-acc (n=18) | null mean/med | obs pct | gap ok vs bad |
|---|---|---|---|---|
| A (32/50) | 0.3889 | 0.4969 / 0.50 | 0.323 | 4.858 vs 6.2973 (inverted) |
| B (32/200) | 0.6111 | 0.6101 / 0.6111 | 0.751 | 2.6858 vs 5.3061 (inverted) |
| C (32/500) | 0.4444 | 0.5181 / 0.5556 | 0.446 | 2.7663 vs 2.6972 (flat) |

Null = 1000 shuffles of route assignments, frozen seed 20261204, descriptive.

## Verdict: RUN PASS (descriptive only)

E0 green all arms + three route tables filed per v1.1 verdict rule. Grids move route-acc (0.39/0.61/0.44) but every arm sits inside its null ⇒ still ≈chance, consistent with Idea2@O 0.5556. NO "fine grids fix routing" claim (out of scope per spec, not made). U-gap correctness signal inverts (A/B) or flattens (C) — recorded, not spun.

Fresh-eyes single: CONFIRM (verbatim to prereg, descriptive only, no out-of-scope claim).

Quota: CPU-only, GPU unchanged at 20098/108000s (refresh 2026-12-05).
