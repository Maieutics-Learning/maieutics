# Stage 3A v4 CALIB4 closeout (2026-12-27) — CALIB4-FAIL (pooled), v4 rests STOP

Fired x2 bit-identical on separate owner fire order ("go for it",
2026-12-27) after the calib4 countersign was pushed. Seeds
115001-115040 spent. Ledger: stage3-3A-calib4-ledger.json, sha256
f4b6d92d1b3cf8ff191458ee3a8d216348c85a79b3c94ebc8a532d800c0e3320,
canonical hash f021bb34. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Driver: stage3-3A-calib4-driver.js sha256
9ecc8b79772a3370c742989018152216a4f6ff77d1b3dfe265883b9d9e775a3d
(countersigned hash, no defects encountered; runs identical).
Independent recount from ledger rows matches, including exact-p by
integer binomials: driver float 2.699380274862051e-9 = BigInt exact.

## Gates (prereg: ALL must pass)

- Pooled FULL-FROZEN gap >= +131: actual **+124 — FAIL (by 7)**
- Sign v4 (exact p <= 4.182292e-6 AND W>=28): W36/L2/T2, n'=38,
  exact p = 2.70e-9 — PASS
- Exact DP perm p < .01: 7.20e-10 — PASS
- Retention >= -0.05: +0.3617 — PASS
- Rig nb>rand: 2889 > 2526 — PASS

Verdict: **CALIB4-FAIL**. Means: FULL 0.8542 vs FROZEN 0.5958 vs
RESET 0.5792 vs NONE 0.6979.

## Consequence (frozen in calib4 prereg, unchanged)

FAIL -> calib4 rests STOP, bars unmoved, v4 chain ends there. NO
conf4 draft, NO compute on seeds 116001-116040 (still unscored), no
silent v5 without new owner order + new draft. Direction positive
for a ninth consecutive block (pooled series
107/116/110/128/114/155/111/136/124; ties 1/4/3/9/4/3/7/1/2) — the
sign gate v4 fixed held easily; the pooled-magnitude bar (scan-5
rule) is what failed. Prior verdicts STAND: v1 calib FAIL
(878ad51a), v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS
calib-grade (2fbdcea4), v3 conf3 FAIL sign (9a29aeb5).
