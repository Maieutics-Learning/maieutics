# W13a mini-prereg v1.0 — 399u-vs-401u voxel-boundary probe (R12 IMPL adoption)

License: user order "resume authorizing everything" 2026-12-04, executing the R12 IMPL-adoption queued in CHATLOG 2026-12-04 ("queue 399u-vs-401u boundary probe (cheap CPU, needs order)"). Any deviation = new version + new order. No compute on anything not in this file. No P0–N3 Big-Monty compute (gameplan-only).

## Question
R2's hardest test (fresh-eyes-w11-v1-3x-results.md): "399u vs 401u cluster at same centroid; both collapse to 1 node => boundary leak / max_size ignored." Is the O-scale 1-node collapse a sharp voxel-size threshold at ~400u, or do both sides of the boundary collapse identically (leak suspect)?

## Design (grid-only delta on frozen W11/W12 stack)
- Same synthetic dot regime as W11 (12 exemplars seed 8400, ~300 dots/exam, S2-shape emission, synthetic-calibrated thresholds — deviation owned in W11 premise; geometry preserved) + same 12 tests (seeds 8500/8600).
- Two arms, nv=50 fixed, same centroid cluster: vox 399u (mgs=19950) vs vox 401u (mgs=20050). Only mgs changes; tolerances, match-distance, feature weights, locations untouched (isolation = grid-only).
- Filing via canonical _n4d_learn (rotation-identity fix); census via lm.graph_memory.get_num_nodes_in_graph (E0-fix6 line-191 recipe — the accessor that v4 proved; no new accessor inventions).
- E0 gates in-kernel: import EvidenceGraphLM ok, 12/12 learns both arms, roster green, infer completes.

## Frozen bars (descriptive + leak flag; no discrimination claims)
1. Plumbing: 12/12 learns + roster green + infer completes, both arms — else VOID, diagnose, no verdict.
2. Census recorded both arms (12/12 exemplars each). No threshold on the values themselves.
3. LEAK TEST: if both arms census==1 AND arm evidence identical to 6+ decimals → file BOUNDARY-LEAK SUSPECT (triggers max_size-ignored diagnosis track; does NOT kill the W11/W12 mechanism verdict). If census differs across the boundary → file SHARP-BOUNDARY (threshold real at ~400u).
4. acc/evmean recorded only (n=12 synthetic; acc void by standing W11 verdict).

## Verdict rule
PASS = plumbing green + census pair filed + leak/sharp label assigned with the 6-decimal evidence comparison attached. Any discrimination claim = out of scope, FAILs the run's license.

## Cost
CPU only, 0 GPU (W11-full scale: ~8 min). One Kaggle kernel, per-submit order still required before firing.
