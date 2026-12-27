# Stage 3A VERSION 4 SCAN4 closeout (2026-12-27) — report-only, direction holds

Fired x1 under owner authorization "countersign once everything is
good and then fire" (2026-12-27), after the v4 countersign record was
pushed (checks: hashes matched, parse PASS, seeds unscored). Seeds
114001-114040 spent. Ledger: stage3-3A-v4-scan-ledger.json, sha256
9f2ccbf57e38da387b20a5d80feb6984319870fa7ffbc2aadf41f338b61ff2dd,
canonical hash 2f2a1a3e. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Driver: stage3-3A-v4-scan-driver.js sha256
6ca71c5462dd1325f09aee9cdfdbf61921c61df06999594a2e34c82554024b8b
(countersigned hash, no defects encountered). Verdict field:
SCAN4-REPORT-ONLY (driver asserts no PASS/FAIL, per v4 prereg).
Independent recount from ledger rows matches, including exact-p by
integer binomials: driver float recurrence 1.420630724169314e-9 =
BigInt exact value.

## Results (changed-door accuracy, 12 probes/seed, 40 seeds)

- FULL 0.8479 vs FROZEN 0.5646 vs RESET 0.5000 vs NONE 0.7021 (means)
- FULL-FROZEN: W37 / L2 / T1, n'=39; exact one-sided sign p = 1.42e-9
  <= alpha 4.182e-6 AND W>=28 -> v4 sign diagnostic pass
  (records-only at scan stage)
- Pooled gap: +136 correct probes of 480
- Exact DP perm FULL-FROZEN one-sided p = 1.71e-10 (FULL-RESET 1.82e-11)
- Retention FULL-FROZEN mean diff +0.3475
- Rig totals (diagnostic at scan): nb 3035 > rand 2532

## Derived calib4 bar (v4 prereg rule, frozen in calib4 draft next)

Pooled bar = scan4 pooled 136 minus 5 identical-process allowance =
131. All other v4 gates carry unchanged: sign v4 (exact p <= alpha
AND W >= 28), perm <.01, retention >= -0.05, rig nb>rand, seeds
115001-115040.

Direction holds an eighth time (pooled series
107/116/110/128/114/155/111/136; tie counts 1/4/3/9/4/3/7/1). Prior
verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7), v3 calib3 PASS calib-grade (2fbdcea4), v3 conf3 FAIL sign
(9a29aeb5). Next: calib4 draft (bar 131) -> battery -> calib4 driver
(gates incl. sign v4) -> countersign -> fire x2.
