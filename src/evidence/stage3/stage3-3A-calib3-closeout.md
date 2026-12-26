# Stage 3A CALIB3 closeout (2026-12-25) — CALIB3-PASS all gates

Fired x2 bit-identical on owner fire order ("fire") after the calib3
countersign. Seeds 112001-112040 spent. Both runs produced identical
ledgers (JSON-stringify equal). Ledger: stage3-3A-calib3-ledger.json,
sha256 2fbdcea4eef165ebee1ceb922c33cec4484ad8f18e80313f35544b33f42b982f,
canonical hash a49116cb. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Driver: stage3-3A-calib3-driver.js sha256
31bdaf62dfcd4fc08cc57d71c7357712a94953b69e56e68dae3e0da145b68e8b
(countersigned hash, no defects encountered). Independent recount from
ledger rows matches: pooled +155, W37/L0/T3, retention +0.3092.

## Gates (calib3 prereg, all must pass)

- Pooled FULL-FROZEN changed gap >= +109: **+155 PASS** (series
  107/116/110/128/114/155)
- Sign v3: S = W + T/2 = 37 + 3/2 = 38.5 >= 34 AND W=37 >= 28:
  **PASS** (n'=37, wins needed 33; zero losses)
- Exact DP perm one-sided < .01: **7.28e-12 PASS**
  (FULL-RESET 1.91e-11)
- Retention FULL >= FROZEN - 0.05: mean diff +0.3092 **PASS**
- Rig nb > rand: 2927 > 2428 **PASS**

Means (changed doors): FULL 0.8812 vs FROZEN 0.5583 vs RESET 0.4958 vs
NONE 0.6875. Verdict field: CALIB3-PASS.

Prior verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7). Next per v3 chain: conf3 draft (same gate values: pooled
numeric 109 carried, sign v3 formula as-is) seeds 113001-113040 ->
battery -> driver -> countersign -> fire x2 = 3A3 verdict.
