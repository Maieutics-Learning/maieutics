# N3 note — anytime calibration RUN (2026-12-05): curves filed, clean-abstain gate NOT met

Kernel: `big-monty-n3-anytime-v1-1-cpu` (149675417, CPU) → COMPLETE, 46/46 checks, 0 fails. Kill-switch green. Base suite shapes = P0 (unchanged path ran first).

## Fresh exams (frozen generator, disjointness asserted green)
60 exams: 12 chess (spare windows 6,7,14–19,26–29 of PGN blob), 12 wiki (windows 16–27), 3 novel (spare windows 6–8 of readme blob), 33 clean (Random(1001), 4950 fresh bytes). Fresh es 130+/230+/310+/500+. Window-disjointness check green by construction + assertion.

## Anytime readout (frozen 12-LM, roster=12; per-capture top1/margin/evidence/dots; Fe quantiles −230.77/−193.36/−127.77)
- 36-combo sweep filed (Tm × Fe × Fd). Reference combo (Tm=0.05, Fe=q50, Fd=60): clean abstain 0.9697 (>0.5 ✓) BUT familiar covered only 4/24 → gate met=false. The predicted failure mode is what happened: coverage→0 before accuracy lifts.
- Capture curve (same combo): k=0 covered 14/24 acc 0.64; k=1,2,last covered 4/24 acc 0.50. No "wait longer helps" — P-F's flat prediction holds on fresh data (filed, not assumed).
- Separability (R1-6 form): abst_acc − covered = +0.30 — the rule abstains exams the adapter would have gotten RIGHT (abstained acc 0.8–0.9 vs covered 0.5). Anti-signal, filed as measured.
- vs no-abstain baseline: acc_all 0.75 vs acc_covered 0.50, Newcombe CI (−0.62, 0.15), paired-note filed — abstention hurts familiar accuracy here.

## Verdict
N3 calibration PASS (curves filed with CIs) with the clean-abstain gate NOT met at any usable coverage — the E5-shape residual stands: abstain 0.0 at adapter level, and the offline margin rule buys abstention only by collapsing coverage. No novel claim; nothing steered.
