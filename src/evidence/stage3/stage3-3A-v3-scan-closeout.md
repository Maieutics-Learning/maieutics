# Stage 3A v3 SCAN3 closeout (2026-12-25) — report-only, direction holds

Fired x1 on owner fire order ("go for it") after the v3 countersign
(2026-12-25). Interpretation recorded plainly: the owner's "go for it",
given in reply to the countersign report asking for a separate fire
word, was taken as that fire order. Seeds 111001-111040 spent. Ledger:
stage3-3A-v3-scan-ledger.json, sha256 56888dbe3690f05e878b401639bb29826e3b13b9d3d6984a19679502bb9abd8d,
canonical hash ba35a8e5. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Driver: stage3-3A-v3-scan-driver.js sha256
6ed2c1b2d3f38d5dc37aabfcf15b3fc8b30b657c6d9448025c623088465a61b6
(countersigned hash, no defects encountered this fire). Verdict field:
SCAN3-REPORT-ONLY (driver asserts no PASS/FAIL, per v3 prereg).
Independent recount from ledger rows matches: W33/L3/T4, pooled +114
(9.5 mean-diff x 12 probes), retention +0.3597.

## Results (changed-door accuracy, 12 probes/seed, 40 seeds)

- FULL 0.8354 vs FROZEN 0.5979 vs RESET 0.5479 vs NONE 0.7083 (means)
- FULL-FROZEN: W33 / L3 / T4, n'=36, score S = 33 + 4/2 = 35; wins needed
  at n'=36 is 32; v3 sign diagnostic pass (records-only at scan stage)
- Pooled gap: +114 correct probes of 480
- Exact DP perm FULL-FROZEN one-sided p = 2.66e-9 (FULL-RESET 8.15e-10)
- Retention FULL-FROZEN mean diff +0.3597
- Rig totals (diagnostic at scan): nb 2967 > rand 2451

## Derived calib3 bar (v3 prereg rule, frozen in calib3 draft next)

Pooled bar = scan3 pooled 114 minus 5 identical-process allowance = 109.
All other v3 gates carry unchanged: sign v3 (S >= 34 AND W >= 28),
perm <.01, retention >= -0.05, rig nb > rand, seeds 112001-112040.

Direction holds a fifth time across spent blocks (pooled series
107/116/110/128/114) with tie counts (1, 4, 3, 9, 4). Prior verdicts
STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor (663e63f7). Next:
calib3 draft (bar 109) -> battery -> calib3 driver (gates incl. sign
v3) -> countersign -> fire x2.
