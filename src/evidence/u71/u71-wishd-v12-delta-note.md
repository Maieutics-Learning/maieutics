# v1.1 -> v1.2 delta (spec-bug fix, filed pre-code)

v1.1 kernel 148230604 COMPLETE 2026-11-29: base fidelity byte-exact (SEPARATION 0.585492 pass; TRUTH 12/12 margins>0 min 0.570822; COMMIT 2d8d77e7; ADMIT 72/72; CARRY ok/sens; NOHARM ok; HEALTHY ok); thresholds from clean-held ONLY: FAR=0.023010 sF=0.003252 GAIN=-0.333808 sG=0.035390 -> WISHD-GATE THRESH=BLOCKED-THRESH, PY_EXIT=95. T25c/d ok. Zero battery queries scored (thresholds precede evaluation by construction).

Root cause: spec derivation sign error. pair-gain = d(single-best) - d(duo-best) <= ~0 on clean by construction (pair-means of distinct prototypes lie between them, farther from a clean query than its own prototype). max(clean gain) < 0 always; 1.2 x negative = more negative = below the max = bound inverted (clean max -0.278 > GAIN -0.334, so clean would fire mixture). The gate caught exactly what it was built to catch.

Fix (v1.2): GAIN = max(clean pair-gain) + sG; gate GAIN finite (drop >=0). One-sided null-ceiling + 1-sigma guard; standard construction; follows from the definition; no battery data used; FAR untouched. Kernel v2 = v1 + two changed lines.

Gloss (delta-battery adjudication, no formula change): the 1-sigma multiplier is CONVENTION (one-sided null-ceiling guard), priced openly as arbitrary; the guard against arbitrariness is the filed sensitivity analysis (modes recomputed at GAIN+-sG and FAR+-sF, descriptive), which makes threshold-dependence visible instead of hidden. sG itself is computed (population std of clean-held pair-gains), never hand-set.
