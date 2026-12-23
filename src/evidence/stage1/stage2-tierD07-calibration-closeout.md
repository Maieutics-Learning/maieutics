# Tier D0.7 margin3 — CALIBRATION STOP closeout (2026-12-23, claim block 88001–88040)

Run: countersigned calibration (owner standing directive recorded in `stage2tierD07calib-battery-adjudication.md`; battery R1 COMPLETE 3/3, 0 patches — draft SHA `78ac2059`). Driver `stage2-tierD07-calibration-driver.js` (74483 chars, SHA `bcdf494c`, parse PASS constructed-only pre-run; from scan driver `96f5aef5` + calib gates (CHANGE+WRONG 100→99) + scope; diff = 3 lines). **FIRE ×2 bit-identical: canonical hash `024231de` both runs.** Ledger `stage2-tierD07-calibration.json`. Seeds 88001–88040 SPENT.

## Calibration gates (predeclared in draft `78ac2059`) — STOP (2 FAIL)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+2** (166 vs 164) | FAIL (by 4) |
| FULL ≥ TIERD2+6 | +6 | +9 (166 vs 157) | PASS |
| NOISE ≥66/80 | 66 | **73/80** | PASS |
| CHANGE+WRONG ≥99/160 | 99 | **93/160** | FAIL (by 6) |
| RIG ≤200/240 | ≤200 | 93/240 | PASS |

Arms: FULL-MESO 166, TIERA 189, RESET 164, INCORRECT 164, EF/NONE 160, TIERD2 157, TIERB 143, PARTIAL 80; route 234/240. Permutation p=0.7265625. Rescues 5 / losses 3. Investigations 76, supersedes 24.

## Per-type (eligible)

| Type | n | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **73** | 68 | 60 | 5 | 0 |
| CHANGE | 80 | 76 | 79 | 80 | 0 | 3 |
| WRONG | 80 | 17 | 17 | 17 | 0 | 0 |

Mechanism split: NOISE advantage intact (+5, losses 0 — replicates every anchored-family block). Failure is elsewhere: (a) **WRONG collapse to 17** (D0.5 calib 25, D0.4 calib 37; TIERD2 also 17 on this block and TIERA scores WRONG 80/80 — headroom exists, margin≥3 does not claim it); (b) **CHANGE losses 3** (first material CHANGE losses in the family: all three are PRESERVE-where-RESET-revises with empty genesis coalition — evolved-L contest divergence, not harmful fires). Margin +2 = NOISE +5 − CHANGE 3 + WRONG 0.

## Lineage calibration-form outcomes (FULL ≥ RESET+6 gate, fresh claim blocks)

| Policy | Calib block | Margin | NOISE FULL | WRONG FULL | CHGW gate | Result |
|---|---|---|---|---|---|---|
| D0.4 rule (no margin) | 79001 | +7 | 71 | 37 | ≥110 (115) | **PASS** `acbe2883` |
| D0.5 margin≥2 | 82001 | +5 | 75 | 25 | ≥100 (103) | STOP by 1 `b13c2cf1` |
| D0.7 margin≥3 | 88001 | +2 | 73 | 17 | ≥99 (93) | STOP `024231de` |

Pooled pricing that motivated margin≥3 (+30 vs +29 margin≥2 vs +27 D0.4-rule over 1080 eps) did **not** replicate on fresh claim blocks: realized ordering reverses (no-margin > margin2 > margin3), with WRONG pace falling 37→25→17 as the margin threshold rises. The pooled ±2–3 differences were pricing noise (priced risk (d) realized).

## Ruling (predeclared return path)

**CALIBRATION STOP → D0.7 rests at scan PASS (`f79e3b95`).** No confirmatory (89001–89040 unscored, untouched). Bars frozen; nothing tuned on 88001–88040. Standing scoped claim unchanged: **D0.4 calibration PASS (`acbe2883`) remains the only claim-grade cross-episode resident-memory result; cross-episode resident memory is still not established claim-grade.** Per owner directive, D0.8 drafted same day: D0.4 firing verbatim (sole-t + genesis coalition, NO trav margin — the only policy with a realized PASS at the exact claim gates), fresh full-size chain scan 90001 / calib 91001 / conf 92001. See `stage2-tierD08-nomargin-prereg-DRAFT.md`.
