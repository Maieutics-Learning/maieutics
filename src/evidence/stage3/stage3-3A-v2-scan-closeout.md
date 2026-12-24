# Stage 3A v2 SCAN2 closeout (2026-12-24) — report-only, direction holds

Fired x1 on owner fire order ("go ahead and fire") after the v2 countersign.
Seeds 108001-108040 spent. Ledger: stage3-3A-v2-scan-ledger.json, canonical
hash c62a2fcf. Identity assert 120/120; GM0 adjHash 068a7f88 asserted.
Driver: stage3-3A-v2-scan-driver.js sha256 0604f8a5...51029 (countersigned
hash, no defects encountered this fire). Verdict field: SCAN2-REPORT-ONLY
(driver asserts no PASS/FAIL, per v2 prereg).

## Results (changed-door accuracy, 12 probes/seed, 40 seeds)

- FULL 0.8167 vs FROZEN 0.5875 vs RESET 0.5417 vs NONE 0.6875 (means)
- FULL-FROZEN: W34 / L3 / T3, n'=37; v2 sign diagnostic: bar ceil(0.85*37)=32,
  34 >= 32 and n'>=36 -> diagnostic pass (records-only at scan stage)
- Pooled gap: +110 correct probes of 480
- Exact DP perm FULL-FROZEN one-sided p = 9.87e-9 (FULL-RESET 1.64e-10)
- Retention FULL-FROZEN mean diff +0.3194
- Rig totals (diagnostic at scan): nb 2937 > rand 2559

## Derived calib2 bar (v2 prereg rule, frozen in calib2 draft next)

Pooled bar = scan2 pooled 110 minus 5 identical-process allowance = 105.
All other v2 gates carry unchanged: sign formula (n'>=36, W>=ceil(0.85n')),
perm <.01, retention >=-0.05, rig nb>rand, seeds 109001-109040.

Direction holds a third time (v1 scan +110-equivalent magnitude, v1 calib
+116, v2 scan2 +110) with consistent tie counts (1, 4, 3). Next: calib2
draft (bar 105) -> battery -> calib2 driver (gates incl. sign v2) ->
countersign -> fire x2.
