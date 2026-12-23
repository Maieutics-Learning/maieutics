# Tier D0.12 no-margin — CALIBRATION PASS closeout (2026-12-23, claim block 103001–103040)

Run: countersigned calibration (owner standing directive recorded in `stage2tierD12calib-battery-adjudication.md`; battery R1 COMPLETE 3/3, 0 patches — draft SHA `6a326cc3`; driver-build addendum correcting chain parenthetical 108→99→106 recorded in adjudication). Driver `stage2-tierD12-calibration-driver.js` (74443 chars, SHA `d8c4271c`, parse PASS constructed-only pre-run; from scan driver `b457637a` + calib gates (CHANGE+WRONG 99→106) + scope; diff = 3 lines). **FIRE ×2 bit-identical: canonical hash `7c3a58c4` both runs.** Ledger `stage2-tierD12-calibration.json`. Seeds 103001–103040 SPENT.

## Calibration gates (predeclared in draft `6a326cc3`) — PASS (all six)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+8** (192 vs 184) | PASS |
| FULL ≥ TIERD2+6 | +6 | +39 (192 vs 153) | PASS |
| NOISE ≥66/80 | 66 | **68/80** | PASS |
| CHANGE+WRONG ≥106/160 | 106 | **124/160** | PASS |
| RIG ≤200/240 | ≤200 | 97/240 | PASS |

Arms: FULL-MESO 192, TIERA 187, RESET 184, TIERD2 153, INCORRECT 160, EF/NONE 160, TIERB 139, PARTIAL 80; route 228/240. Permutation p=0.0963. Rescues 13 / losses 5. Investigations 76, supersedes 60.

## Per-type (eligible)

| Type | n | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **68** | 55 | 59 | 13 | 0 |
| CHANGE | 80 | 76 | 80 | 80 | 0 | 4 |
| WRONG | 80 | 48 | 49 | 14 | 0 | 1 |

Mechanism at claim grade: NOISE +13 with losses 0 (streak: 13/13 no-margin blocks), WRONG pace 48 (family-high), CHANGE −4 friction. Margin +8 = NOISE +13 − CHANGE 4 − WRONG 1.

## Standing

**D0.12 CALIBRATION PASS (`7c3a58c4`)** — the no-margin policy's SECOND independent calibration PASS at the exact claim gates (first: D0.4 `acbe2883` @79001 +7; seeds disjoint). Scoped claim-grade result; cross-episode resident memory is NOT yet established claim-grade pending full-size confirmatory (D0.4's 20-seed scaled confirmatory STOPped `cf2d2256`). Pooled no-margin blocks now 13, pace +58/3120 ≈ +4.5/240.

## Ruling (predeclared path)

**PASS → full-size confirmatory draft on 104001–104040** (reserved unscored): FULL 40-seed size, calib-strength gates (values identical to this calibration's gates by the D0.4-scaling precedent at full size: 216/+6/+6/66/106/200), declared in conf draft BEFORE any conf compute → battery → conf driver (from `d8c4271c`: conf-branch gates to full-size values + scope) parse NOT run → countersign recorded → FIRE ×2. PASS = cross-episode resident memory ESTABLISHED claim-grade. FAIL = D0.12 rests at calibration PASS (scoped, second instance); bars frozen.
