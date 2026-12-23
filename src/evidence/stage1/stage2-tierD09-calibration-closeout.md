# Tier D0.9 no-margin — CALIBRATION STOP closeout (2026-12-23, claim block 94001–94040)

Run: countersigned calibration (owner standing directive recorded in `stage2tierD09calib-battery-adjudication.md`; battery R1 COMPLETE 3/3, 0 patches — draft SHA `1341e36a`). Driver `stage2-tierD09-calibration-driver.js` (74408 chars, SHA `220c2a36`, parse PASS constructed-only pre-run; from scan driver `9d9d539e` + calib gates (CHANGE+WRONG 99→108) + scope; diff = 3 lines). **FIRE ×2 bit-identical: canonical hash `4b40ade8` both runs.** Ledger `stage2-tierD09-calibration.json`. Seeds 94001–94040 SPENT.

## Calibration gates (predeclared in draft `1341e36a`) — STOP (1 FAIL by 1)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+5** (183 vs 178) | FAIL (by 1) |
| FULL ≥ TIERD2+6 | +6 | +14 (183 vs 169) | PASS |
| NOISE ≥66/80 | 66 | **67/80** | PASS |
| CHANGE+WRONG ≥108/160 | 108 | **116/160** | PASS |
| RIG ≤200/240 | ≤200 | 101/240 | PASS |

Arms: FULL-MESO 183, TIERA 179, RESET 178, TIERD2 169, INCORRECT 159, EF/NONE 160, TIERB 150, PARTIAL 80; route 232/240. Permutation p=0.2668. Rescues 9 / losses 4. Investigations 79, supersedes 50.

## Per-type (eligible)

| Type | n | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **67** | 59 | 65 | 8 | 0 |
| CHANGE | 80 | 79 | 79 | 80 | 1 | 1 |
| WRONG | 80 | 37 | 40 | 24 | 0 | 3 |

Mechanism replicates: NOISE advantage (+8, losses 0 — streak intact across every anchored-family block), CHANGE neutral, WRONG −3. Realized margin +5 vs pooled no-margin pace +5.3/240 (9 blocks incl. this one, 2160 eps) — the priced coin-flip landed just under the frozen +6 form, exactly as D0.5 calib (+5) did under margin≥2.

## Claim-form record for the no-margin policy (fresh blocks only)

| Block | Form | Margin | Result |
|---|---|---|---|
| 79001 (D0.4 calib) | calib +6 | +7 | **PASS** `acbe2883` |
| 80001 (D0.4 conf, 20 seeds scaled) | conf +3 | +1 | STOP `cf2d2256` |
| 94001 (D0.9 calib) | calib +6 | +5 | STOP by 1 `4b40ade8` |

## Ruling (predeclared return path)

**CALIBRATION STOP → D0.9 rests at scan PASS (`1df1da6d`).** No confirmatory (95001–95040 unscored, untouched). Bars frozen; nothing tuned on 94001–94040. Standing scoped claim unchanged: **D0.4 calibration PASS (`acbe2883`) remains the only claim-grade cross-episode resident-memory result; still not established claim-grade.** Per owner directive + D0.9 draft licence: updated pricing over all 9 spent blocks incl. two untested axes (multi-winner trav firing) → D0.10 draft fresh 96001+ (mechanism = pricing winner; identical-policy rescan only if pricing still ranks no-margin first). See `stage2-tierD09-variant-pricing.json` (updated in D0.10 filing).
