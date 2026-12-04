# P0 note — Big-Monty port v1.1 RUN PASS descriptive (2026-12-04)

Kernel: maieuticsai/big-monty-p0-port-v1-1-cpu (id 149633248, CPU, enableInternet, timeout 7200) — COMPLETE. Log 35/35 PASS, ~276 s wall (learn 12 exemplars, infer 28 tests).

## Surgery vs base
scratch/kaggle-p0-port.py (gameplan v1.2 header, jitter/dead/zero/determinism/inventory present but NO stats, NO seqno guard, NO constant-morphology) → scratch/kaggle-p0-v11.py: + TRACE seqno/cap + monotonicity fail-closed; + Wilson per-cell; + Newcombe late−fam difference CI; + Fisher exact second view; + constant-morphology flat-signal exam (dots must be 0). Header bumped to gameplan v1.1 frozen + trio patches.

## Measured (descriptive, no decisions)
- E0 green: 12 exemplars learned (chess-e100–105, wiki-e200–205), 28 tests (6 fam-chess + 6 late-chess + 6 fam-wiki + 6 novel + 4 clean).
- fam_chess 3/6 = 0.5000, Wilson (0.1876, 0.8124); late_chess 5/6 = 0.8333, Wilson (0.4365, 0.9699).
- Generalization gap (late − fam): d = 0.3333, Newcombe CI (−0.1717, 0.6743) — includes 0, descriptive. Fisher exact two-sided p = 0.5455 (second view, agrees).
- fam_wiki 1/6 = 0.1667 (measured shape, filed as-is); novel_dist {wiki:5, chess:1}; clean_dist {chess:3, wiki:1}, clean_abstain = 0.0 at the single operating point (no threshold sweep in P0 — "at all thresholds" UNDETERMINED, travels as flagged residual into N3's own clean-abstain gate).
- reflect_cov = 0 / flips = 0 (P0 record-only; margin medians fam 0.0204 / late 0.0363 / novel 0.0318 / clean 0.0336 filed).
- Controls: jitter dots 129/129 equal; infer repeatable (chess/chess); determinism 50x uniq=1; dead-trace 3 sensors × 129 dots with raw_sd 0.3368; zero-input loudness by kind filed; roster 12/12; seqno 28 rows monotonic; constant-morphology flat exam → abstain, dots=0 (no time-smear artifact).
- sec/trial 2.854; match_sec_total filed in JSON.

## Halt-gate adjudication (prereg §11 list)
- familiar-class 0.0 + mass confusion: NOT triggered (fam_chess 0.5; fam_wiki 0.1667 ≠ 0.0, misclassifications filed in fam_confusion).
- abstain 0.0 at all thresholds: UNDETERMINED at one operating point — NOT a halt; N3's fresh-exam clean-abstain gate is where abstention is tested.
- Surprise/silent-eviction: N/A to P0 (no predictor/store in this kernel).
Verdict: P0 PASS = E0 green + shape reproduction + controls filed. Kill-switch artifact for N1/N2/N3: this results file (hash on file). N3 carries the abstain-0.0 residual into its gate.
