# Stage 3A SCAN closeout (2026-12-24) — report-only, direction holds

Fired on owner fire order ("Go for it") after the 2026-12-24 countersign. One run,
seeds 105001-105040 (now spent). Ledger: stage3-3A-scan-ledger.json in this folder.
Canonical ledger hash (djb2 of ledger JSON as recorded by the driver): 4a6118b5.
Primary graph adjHash 068a7f88 (asserted in driver). Historical identity assert:
120/120 stage-1 rows matched inside the driver before the scan loop ran.

## Driver hash change disclosure (pre-scan crash fix)

The countersigned driver (sha256 2032d4e8...df8c) crashed on seed 105001 FULL arm:
evidenceTimed stored the whole adjacency instead of the room door list (Stage3Logic
addition D2, one line). No seed had computed a result. Fixed in place (line now
adjOfIndex(idx)[room].slice(); D2a note added to driver header). Fixed driver:
36532 chars, sha256 21c9cf82c637e8408f89c3af7fc39855b6ed512388b12239d80f2fe173615f1a.
Frozen components, spec, seeds and gates unchanged; identity assert 120/120 in the
fired run confirms the frozen parts are byte-behaviour identical. The owner should
confirm this hash change at the calib countersign (next gate anyway).

## Results (changed-door accuracy over 12 rewired probes/seed, 40 seeds)

- FULL (timed evidence, all steps): mean 0.8229
- FROZEN (pre-change evidence only): mean 0.6000
- RESET (post-change evidence only): mean 0.5042
- NONE (nb policy, no rewiring walk): mean 0.7083

FULL vs FROZEN (carrying cell): sign 35 wins / 4 losses / 1 tie; pooled gap +107
correct probes of 480. FULL vs RESET: sign 37/2/1; pooled +153.
Retention (unchanged doors): FULL mean 0.9153 vs FROZEN 0.5972 (sign 40/40).

## Permutation p disclosure and recomputation

The driver ledger records permP 0 for both comparisons, but its exactPermP uses
1 << n with n=40, which overflows 32-bit in JS (1<<40 = 256 masks over the first
8 seeds only) — those zeros are NOT valid p-values and are not relied on.
Recomputed exactly from the ledger rows (sign-flip over all 2^40 assignments, DP
over scaled-integer sums):
- FULL vs FROZEN changed: one-sided p = 2.50e-8 (two-sided 5.00e-8)
- FULL vs RESET changed: one-sided p = 8.55e-11 (two-sided 1.71e-10)
- Retention FULL vs FROZEN: one-sided p = 9.09e-13
Sign test (35/39 non-tied): two-sided p = 3.35e-7.
The calib driver version must fix exactPermP (DP or equivalent) before any calib
fire; scan conclusions use the recomputed values above.

## Derived calib bar (prereg v0.2 rule, frozen in the calib draft next)

Pooled FULL-FROZEN gap 107 probes minus 5 identical-process allowance = bar 102
pooled correct probes on fresh calib seeds 106001-106040, AND sign >= 34/40,
AND exact perm p < .01, AND retention FULL >= FROZEN - 0.05, AND rig PASS.
Scan direction holds by a wide margin; the scan itself asserts no PASS/FAIL
(report-only per prereg). Next: calib draft (bars above) -> battery -> calib
driver (with perm fix) -> countersign -> fire x2.
