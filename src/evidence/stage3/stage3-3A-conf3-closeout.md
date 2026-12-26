# Stage 3A CONF3 closeout (2026-12-25) — CONF3-FAIL sign gate only, 3A rests STOP

Fired x2 bit-identical on owner fire order ("go for it") after the
conf3 countersign (2026-12-25). Interpretation recorded plainly: the
owner's "go for it", given in reply to the countersign report asking
for a separate fire word, was taken as that fire order. Seeds
113001-113040 spent. Both runs produced identical ledgers. Ledger:
stage3-3A-conf3-ledger.json, sha256
9a29aeb50f495cae6843bdee0a32bc9689e39116fbb29e5ffeb574e6a06c8d61,
canonical hash a8a457cf. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Driver: stage3-3A-conf3-driver.js sha256
b384a3fd14cb231ce3f96607cf89eb914ad9ce3f1a496d1fa3c1463d323ee609
(countersigned hash, no defects encountered). Independent recount from
ledger rows matches: pooled +111, W30/L3/T7, retention +0.3511.

## Gates (conf3 prereg = calib3 values carried, all must pass)

- Pooled FULL-FROZEN changed gap >= +109: **+111 PASS** (barely; series
  107/116/110/128/114/155/111)
- Sign v3: S = W + T/2 = 30 + 7/2 = 33.5 >= 34 AND W=30 >= 28:
  **FAIL** (S short by 0.5; at n'=33 wins needed 31, got 30)
- Exact DP perm one-sided < .01: **1.22e-7 PASS**
- Retention FULL >= FROZEN - 0.05: mean diff +0.3511 **PASS**
- Rig nb > rand: 2948 > 2451 **PASS**

Means (changed doors): FULL 0.8562 vs FROZEN 0.6250 vs RESET 0.5875 vs
NONE 0.6688. Verdict field: CONF3-FAIL.

## Verdict and standing

CONF3-FAIL on the sign gate only, by half a point. Per the frozen
chain: conf3 rests STOP, calib3 PASS (2fbdcea4) stands at calib grade,
bars unmoved, 3A3 is NOT established. No conf4/v4 without new owner
order + new draft. Prior verdicts STAND: v1 calib FAIL (878ad51a),
v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS (2fbdcea4).
Direction across seven spent blocks remains consistently positive
(pooled 107-155, every perm << .01), but the predeclared claim-grade
gate was not met on the confirmatory block, and that is the verdict.
Next steps are the owner's choice: park 3A at calib grade / new 3A
version on fresh seeds with predeclared changes / move to 3C-3B
chains (own drafts, batteries, drivers, countersigns).
