# A5 run note — port VALIDATED, EASY bar MISSED-AS-SPECIFIED (bar wrong, not procedure) (2026-12-06, local analysis)

Inputs: filed `a4-v11-results.json` only. All arms per prereg v1.1 (seed 20261206).

## 1. Reproduction gate: PASS to filed precision
JS port reproduces the kernel Stage-3 exactly: coverage 4/24, empty 19, multi 5, qhat 148.78789040674286 bit-exact; mean size 10/24 = 0.4167 filed as 0.417 (3dp). (Harness footnote: my first tolerance compared 4dp-filed values at 1e-9 and flagged a false mismatch; corrected to filed-precision comparison, correction filed in-results. The port never disagreed with the kernel.)

## 2. Synthetic-positive: EASY coverage 0.625 (bar ≥ 0.75 MISSED), size 0.667
Distributions per v1.1 (signal N(−100,20), background N(−160,25)). The miss is diagnostic of bar miscalibration, not procedure failure: with signal sd 20 and qhat landing near the signal mean, ≈36% of true supports fall below threshold BY CONSTRUCTION — the bar demanded what the planted distributions cannot give. Sustains the pre-reviewer's "vibes" criticism; owned.
The noise arm proves the point from the other side: matched background, no planted kind → coverage 0.875 via mean size 2.958 (near-full vacuous sets). Coverage without size is meaningless; the procedure trades them correctly (signal → small sets, noise → big vacuous sets). HARD arm (1σ overlap): coverage 0.75, size 1.958 — "passes" by including background kinds. α-sweep on EASY (0.1/0.25/0.4 → 0.875/0.625/0.542, sizes 1.125/0.667/0.583): monotone, per theory.

## 3. Skeleton edge-(1) + roster-perm (MontyGraph coverage)
Chain graph on roster order, neighborhood sets: coverage 9/24 (0.375), size 1.083, empty 0, multi 2. At n=24 this is statistically indistinguishable from the flat rule (CIs overlap massively) — filed as pure NULL, no efficiency claim (an earlier draft's per-slot arithmetic is struck as overclaim). Roster-perm baseline: 0.1667/0.417, identical to unpermuted (flat evidence is label-symmetric — expected, filed).

## Verdict: PARTIAL, with the EASY arm recorded as FAILED (not "miscalibrated-pass")
The EASY bar (≥ 0.75) FAILED at 0.625 — period, no success claimed. The miscalibration diagnosis explains the failure's cause (bar ignored the size-coverage trade the noise arm exhibits: 0.875 via vacuous size-2.958 sets) and constrains FUTURE bars (coverage bars must condition on size); it does not convert this arm. Port validated (gate exact). Procedure behaves per conformal theory across all six arms. No substrate claim (procedure validation only, per prereg). No re-run (all numbers filed; corrections above are wording). A5 CLOSED.
