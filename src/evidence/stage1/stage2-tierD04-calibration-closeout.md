# Tier D0.4 genesis-anchored — CALIBRATION PASS closeout (2026-12-23, claim block 79001–79040)

Run: countersigned calibration (owner standing directive recorded in `stage2tierD04calib-battery-adjudication.md`; battery R1 3/3: Leg1 FAITHFUL, Leg3 REJECT adjudicated 1 wording patch, Groq REJECT adjudicated — draft SHA `46be954e`). Driver `stage2-tierD04-calibration-driver.js` (73542 chars, SHA `dbd33331`, parse PASS constructed-only pre-run; from scan driver `d951a5f3` + calib gates/scope only — line diff verified). **FIRE ×2 bit-identical: canonical hash `acbe2883` both runs** (walls 705/597 ms). Ledger `stage2-tierD04-calibration.json` (run 1 filed; run 2 hash-identical).

## Calibration gates (predeclared in draft `46be954e`) — ALL PASS

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL ≥ RESET+6 | +6 | **+7** (186 vs 179) | PASS |
| FULL ≥ TIERD2+6 | +6 | **+24** (186 vs 162) | PASS |
| NOISE ≥66/80 | 66 | **71/80** | PASS |
| CHANGE+WRONG ≥110/160 | 110 | **115/160** | PASS |
| RIG ≤200/240 | ≤200 | **97/240** | PASS |

Arms: FULL-MESO 186, RESET 179, TIERA 177, TIERD2 162, INCORRECT 162, EF 160, NONE 160, TIERB 138, PARTIAL 80; route 233/240. Permutation FULL−RESET p=0.065 (reported, not gated). Investigations 78, supersedes 46.

## Per-type (eligible)

| Type | n | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **71** | 62 | 57 | 9 | 0 |
| CHANGE | 80 | 78 | 79 | 80 | 0 | 1 |
| WRONG | 80 | 37 | 38 | 25 | 0 | 1 |

Mechanism replicates the scan exactly: persistence advantage is NOISE-late alignment (9 rescues/0 losses, ep5 FULL30 vs RESET26 the largest late gap), WRONG near-neutral (−1), CHANGE −1. Margin +7 vs scan-required +6 — headroom 1 episode (Leg3 battery priced attainability variance honestly; the predeclared gate stands as measured, PASS is PASS).

## Ruling

**CALIBRATION PASS.** Licenses confirmatory draft on 80001–80020 (gates declared there before compute). Cross-episode resident memory is NOT yet established: confirmation on untouched seeds still required (Tier C v2.0 pattern — calib PASS + conf PASS). Confirmatory draft filed same day (`stage2-tierD04-confirmatory-prereg-DRAFT.md`).
