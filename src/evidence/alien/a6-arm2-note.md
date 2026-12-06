# A6 Arm-2 run note — alignment gap is ZERO on kills; margins move, decisions don't (2026-12-06, kernel big-monty-a6-arm2-v11-cpu)

Kernel: `big-monty-a6-arm2-v11-cpu` COMPLETE, 56 checks, 54 pass / 2 fail (same known base-suite cosmetics). All A6 checks PASS: rosterB 12/12, three arms × 48 filed. E5 gate re-measured 4th time: NOT met (clean 0.9167, chess 4/24).

## Numbers (fam kills, n=36: chess-fam+wiki; CIs Newcombe, sensitivity floor ±0.21 owned)
- matched (frozen w [1,1,0]): 23/36, mean margin 0.02338
- mismatched-stable (permuted w [0,1,1], same pipeline): 23/36, mean margin 0.00090
- raw-ablation (no Bright): 23/36, mean margin 0.02338 (bit-identical to matched)
- alignment gap (matched − stable): 0.0, CI (−0.2126, 0.2126). raw gap: 0.0, same CI.

## Reading (per pre-registered rule, as corrected post-review)
Kill-gap matched−stable = 0.0, CI ±0.21: NO EVIDENCE of an alignment effect on kills at this sensitivity — effects below ~0.2 not excluded (post-review correction: "scoped out" overclaimed; the CI spans effect sizes we care about).
Margin shift (matched 0.02338 vs stable 0.00090): filed as UNINTERPRETED, not diagnostic (post-review correction). It is not floor noise from run variance — the pipeline is deterministic (50x uniq=1 checks) and the raw arm is bit-identical — but without a random-weights baseline, 0.0009 could be the generic value under any weight change rather than anything about alignment. Random-permutation baseline queued, not owed for this descriptive null.
Symmetry validation (post-review ask, answered from filed numbers): the [0,1,1] permutation demonstrably took — identical pipeline, identical exams, deterministic substrate, yet margins differ 26×. Had lmB == lm, outputs would be bit-identical (cf. raw arm). The alignment comparison is valid; its result is null at ±0.21.
Raw arm: VOIDED (post-review correction, stronger than "unresolved") — bit-identical to matched to 16dp means it tested nothing; the raw gap is struck from the verdict. The matched-vs-stable verdict is unaffected (same pipeline both sides).

## Verdict
PASS (traces filed) with a null alignment result at ±0.21 sensitivity: no evidence that presentation alignment buys kills here; sub-0.2 effects open. Margin shift uninterpreted pending random-weights baseline (queued). Raw arm voided. A6 Arm-2 CLOSED descriptive. Full A6 (Arm-1 scoped-pass + Arm-2 null-at-sensitivity) CLOSED.
