# A4 run note — COMPLETE, descriptive PASS, SIGNAL-ABSENT (2026-12-06)

Kernel: `big-monty-a4-conformal-v11-cpu` (CPU/7200/private+flag, source `src/tools/kernels/kaggle-a4-conformal-v11.py`, 86,834 B: E5-v12 surgery + evvec capture + A4 block, nothing else changed) → COMPLETE, 52 checks, 50 pass / 2 fail. Both fails are the known base-suite kind-bucket cosmetics (`p0_wilson`, `p0_newcombe_gap`, fam bucket empty at `>=120` — same as v12, untouched by A4). All 5 A4 checks PASS. E5 gate re-measured inside this run: clean_abst 0.9167, chess 4/24, NOT met — third identical reading (v12 + A4 rerun, deterministic).

## What A4 did (prereg v1.1, seq0 Stage-1/2/3 Monty-analog)
- evvec capture: 48/48 exams yielded full 12-hypothesis evidence vectors (`evidence_for_each_graph` ids+values). Roster: 12 ids, kinds chess+wiki ONLY — no clean memory exists in the substrate.
- Stage-1: per-kind margin/ev quantiles filed. Chess margins q2575 [0, 0.0214, 0.0492]; wiki [0.0052, 0.0102, 0.0169]; clean [0.0066, 0.023, 0.0544]. Evidence piles sit at different depths per kind (clean deepest-negative ≈ −248) but margins tiny everywhere — same flat-gap world as N3/E5.
- Stage-2 Platt (grid fit on fam): a=10, b=0. ECE fam 0.0944 / late 0.1833 / wiki 0.1000 / clean 0.5833, DIAGNOSTIC-ONLY as filed — clean is badly miscalibrated (no clean support exists to calibrate with).
- Stage-3 conformal sets @ α=0.25, cal = chess-fam+wiki (n=24): qhat = 148.79. Test = chess-late + clean (n=24): coverage 4/24 (0.1667, CI 0.0668–0.3585), mean size 0.417, empty 19/24, multi 5/24 — every non-empty set is {chess, wiki}, ZERO singletons, ZERO single-correct. Margin rule on the same split: covered 5/24, acc 0.80.
- Permutation arm (reviewer's cheapest experiment): shuffled labels, same qhat+sets → 4/24 (CI identical). Real == noise, exactly the tie the arm was built to detect.

## Verdict: MECHANISM-WORKS / SIGNAL-ABSENT
The set-valued readout the owner asked for is implemented and behaves as designed: 19 exams return nothing ("never seen" — including 11/12 clean, which the roster cannot represent), 5 return {chess, wiki} ("close contenders"), none claim confident singleton knowledge. But the sets carry no signal — coverage ties permutation at chance, multi-sets are never single-correct. Seq0's Stage-3 applied to this substrate yields honest abstention, not knowledge: the instrument now distinguishes the two silences, and both sides are empty. Nothing steered; no detection/deployment claim (void condition stands). A4 CLOSED descriptive. Seq1/seq2 remain queued, unranked against this outcome.
