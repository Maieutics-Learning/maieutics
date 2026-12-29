# Stage 3A VERSION 5 CALIB5 closeout (2026-12-29) — CALIB5-PASS (calib grade only)

Fired x2 bit-identical under separate owner fire order ("go for it",
2026-12-29) after the calib5 countersign was pushed. Seeds 117001-117040
spent. Countersigned driver
stage3-3A-calib5-driver.js sha256
7fc924729756e5f5dd0a7651679c02ad86094b15beb84cf44fb95ea7c965b49b
(44349 chars) ran with no defects; it was built from the PATCHED v5 scan
driver 907eb46e... and inherits the 2026-12-27 stay-put crash fix
(`next = cur` when the current room has no doors in adj2), NOT the
original crashed 84e25385.... No bars, gates, or spec text changed.

Ledger: src/evidence/stage3/stage3-3A-calib5-ledger.json, sha256
98f32fa63ed7bb71c8e0f9f8dd5017ff4776de9fb0a66d72185ff4423b9d2ebd,
canonical hash 16c5e3c6. x2 JSON-string identical; identity assert
120/120; GM0 adjHash 068a7f88 asserted.

## Gates (all PASS; frozen by v5 prereg 4db3b61f, carried unchanged)

- Pooled FULL-FROZEN changed gap: **+122** correct probes of 480 >= +100
  PASS (scan5 +101 set no bar; fixed bar from parent v5 prereg)
- Sign v4 GATE: W32 / L5 / T3, n'=37; exact one-sided p =
  3.7137651816010475e-6 <= alpha 4598479/2^40 = 4.182292e-6 AND
  W >= 28 PASS (BigInt binomial recount identical to driver float)
- Exact DP perm FULL-FROZEN: stored 3.054010448977351e-7 < .01 PASS.
  Independent exact-rational DP recompute (scale 1/12, since each
  changed-door diff is an integer/12) gives 384968/2^40 =
  3.5012635635212064e-7 < .01 PASS. The difference is a 1e9-scale
  float-rounding artifact in the predeclared driver's DP near tied
  sums; both values are ~5 orders of magnitude below the .01 bar,
  the driver is unchanged, and no bar moved. FULL-RESET perm stored
  3.827153705060482e-9.
- Retention FULL-FROZEN unchanged-door mean diff: +0.325 >= -0.05 PASS
- Rig: pooled nb+B13 2830 > rand+B13 2349 PASS (102 rig pairs/seed x 40)

## Means and independent recount

FULL 0.8083 vs FROZEN 0.5542 vs RESET 0.5438 vs NONE 0.6604
(changed-door accuracy). Independent recount from all 40 ledger rows
reproduces pooled +122, W/L/T/n', BigInt exact-p, both means,
retention mean diff, and rig totals exactly. Recorded perm precision
note above is the only numerical discrepancy and is not load-bearing.

Pooled direction holds an eleventh consecutive block (series
107/116/110/128/114/155/111/136/124/101/122; tie counts
1/4/3/9/4/3/7/1/2/5/3). Prior verdicts STAND: v1 calib FAIL
(878ad51a), v2 calib2 FAIL floor (663e63f7), v3 calib3 PASS
calib-grade only (2fbdcea4), v3 conf3 FAIL sign (9a29aeb5), v4
calib4 FAIL pooled (f4b6d92d); scan5 report-only (e9685ff2,
canonical e973d1ab) stands as diagnostic. CALIB5-PASS is calib grade
only — 3A version 5 is NOT yet established until a separate conf5
chain passes.

## Next (per frozen v5 chain)

Conf5 draft with the same gate values (pooled numeric 100 carried,
sign v4 formula unchanged, crash fix inherited), seeds 118001-118040
UNSCORED -> battery -> driver -> countersign -> fire x2 = 3A5 verdict.
FAIL at conf5 rests STOP, bars unmoved, no silent v6. Any new version
requires a new owner order + new draft judged only on fresh seeds.
