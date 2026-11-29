# Premise — U71-WISH-D what+where diagnostic (v1.2 MICRO-PATCH, NOT licensed)

Status: v1.2 MICRO-PATCH (one-line derivation fix on battery-closed v1.1, no construct/bar/kind change), NOT licensed. No compute, no submit.
Depends on: v1.1 closed stack + v1.1 execution receipt (kernelId 148230604): base fidelity reproduced byte-exact (sep 0.585492, 12/12, commit 2d8d77e7, admit 72/72, carry/noharm/healthy ok); S2 HALTED at threshold gate by SPEC BUG (see below), zero battery queries affected (thresholds precede evaluation).

## Project
Same 4-way battery + readout + kNN + sensitivity + confusion as v1.1. One fix only.

## Terms (v1.2 CHANGE, one line)
- SPEC BUG (v1.1 derivation sign error, caught by its own gate): pair-gain = d(single-best) - d(duo-best) is NON-POSITIVE on clean by construction (pair-means blur prototypes, never beat the singleton). Multiplicative margin GAIN = 1.2 x max(clean gain) on a negative max INVERTS the bound (measured max_cg = -0.278, GAIN = -0.334 < max -> clean fires mixture). Fix: GAIN = max(clean pair-gain) + sG (one-sided ceiling + 1-sigma guard, standard null-ceiling construction, follows from the definition without touching battery data). Gate: FAR>0 finite, GAIN finite (drop >=0). FAR unchanged (1.5 x max clean min-dist, measured 0.0230, positive).
- All kinds/rules/bars/refs/descriptives unchanged. Kernel change: two lines (GAIN formula + gate). Filed as wishd-kernel-v2.py (v1 retained).

## Scope / verdicts / firewall (unchanged)
- Same locked verdicts (numbers or BLOCKED), same firewall (licenses ONLY locus-directed repair).

## Verified claims (added)
- v1.1 kernel 148230604 COMPLETE: base byte-exact; WISHD-THRESH FAR=0.023010 sF=0.003252 GAIN=-0.333808 sG=0.035390 -> BLOCKED-THRESH (gate worked); T25c/d ok. No battery numbers exist.

## Done / Next
Done: v1.1 -> S1 -> kernel v1 -> BLOCKED-THRESH (spec bug, derived). Next: delta battery -> confirm -> countersign exact v1.2 -> kernel v2 submit -> closeout. NO compute until countersign.

## The ask
Hammer the ONE-LINE change + gate edit. Verdict (STANDS / NEEDS-PATCH) + hardest point (additive ceiling principled or data-fitting? gate-drop ok?). <=120 words, numbered. No ELI5.
