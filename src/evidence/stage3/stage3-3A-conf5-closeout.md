# Stage 3A VERSION 5 CONF5 closeout (2026-12-29) — CONF5-PASS; 3A5 ESTABLISHED at claim grade (scoped)

Fired x2 bit-identical under separate owner fire order ("Go ahead",
2026-12-29) after the conf5 countersign was pushed. Seeds 118001-118040
spent. Countersigned driver stage3-3A-conf5-driver.js sha256
ab2ed6f8b621f9b194fb755007fa73fb9020adc65272079f44c8b21a7b4f741f
(45726 chars) ran with no defects; built from the calib5 driver
7fc92472... which inherited the stay-put crash fix from patched scan5
driver 907eb46e... (not the original crashed 84e25385...). No bars,
gates, or spec text changed.

Ledger: src/evidence/stage3/stage3-3A-conf5-ledger.json, sha256
c5605796bb3feffe95ee6c89c8629d658724970b18592c13b4c2a0f326aed7c2,
canonical hash c566d3da. x2 JSON-string identical; identity assert
120/120; GM0 adjHash 068a7f88 asserted.

## Gates (all PASS; carried unchanged from calib5 / fixed by parent v5 prereg 4db3b61f)

- Pooled FULL-FROZEN changed gap: **+111** correct probes of 480 >= +100
  PASS
- Sign v4 GATE: W32 / L4 / T4, n'=36; exact one-sided p =
  9.707873687148094e-7 = 66712/2^36 <= alpha 4598479/2^40 =
  4.182292e-6 AND W >= 28 PASS
  (BigInt binomial recount identical to driver float)
- Exact DP perm FULL-FROZEN: stored 1.1918018572032452e-8 < .01 PASS.
  Independent exact-rational DP recompute (scale 1/12, since each
  changed-door diff is an integer/12) gives 16208/2^40 =
  1.4741090126335621e-8 < .01 PASS. As in calib5, the difference is a
  1e9-scale float-rounding artifact in the predeclared driver's DP near
  tied sums; both values are ~6 orders of magnitude below the .01 bar,
  the driver is unchanged, and no bar moved. FULL-RESET perm stored
  1.4915713109076023e-10.
- Retention FULL-FROZEN unchanged-door mean diff: +0.29833333333333345
  >= -0.05 PASS
- Rig: pooled nb+B13 2893 > rand+B13 2580 PASS (102 rig pairs/seed x 40)

## Means and independent recount

FULL 0.8563 vs FROZEN 0.6250 vs RESET 0.5479 vs NONE 0.6688
(changed-door accuracy). Independent recount from all 40 ledger rows
reproduces pooled +111, W/L/T/n', BigInt exact-p, all four means,
retention mean diff, and rig totals exactly. The perm precision note
above is the only numerical discrepancy and is not load-bearing.

Pooled direction holds a twelfth consecutive block (series
107/116/110/128/114/155/111/136/124/101/122/111; tie counts
1/4/3/9/4/3/7/1/2/5/3/4).

## Verdict and standing history

**3A VERSION 5 ESTABLISHED AT CLAIM GRADE (scoped)** — after a clean
calib5 PASS (98f32fa6, canonical 16c5e3c6) and a clean conf5 PASS
(c5605796, canonical c566d3da) on independent fresh seeds, with the
fixed pooled >= +100 bar, sign v4 exact-p gate, DP perm, retention,
and rig gates all passing. Scoped claim: on the frozen Stage 3A
substrate (GM0 068a7f88; wfB salt12 + B13; step-24 12-door rewiring),
a memory that keeps learning after the rewiring (FULL) beats a memory
frozen at the change (FROZEN) on changed-door neighbourhood queries,
while retaining unchanged-door accuracy — established by the predeclared
v5 gates on fresh seeds 117001-117040 and 118001-118040.

ALL prior verdicts STAND permanently, never erased or retroactively
rescued: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor (663e63f7),
v3 calib3 PASS calib-grade only (2fbdcea4), v3 conf3 FAIL sign
(9a29aeb5), v4 calib4 FAIL pooled (f4b6d92d); scan5 report-only
(e9685ff2, canonical e973d1ab). Disclosed design history: v5's fixed
+100 pooled bar was set with all prior history visible (all 11 spent
blocks pass v5 pooled>=100 and v4 sign; judged fresh only, each FAIL
rested STOP, no silent version change, no bar moved within a version,
alpha is v3's predeclared zero-tie constant, crash fix and perm
precision note disclosed pre-conf5-fire). Any future version requires
a new owner order + new draft judged only on fresh seeds.

## Next

Stage 3A is complete at claim grade (scoped). Open owner choices: move
to 3B Transfer (not started — no draft, driver, or seeds yet), 3C
Novelty (not started), or further verification of 3A5. No further 3A
runs are implied or authorized by this closeout.
