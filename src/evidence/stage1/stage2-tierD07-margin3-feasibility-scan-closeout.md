# Stage 2 Tier D0.7 margin3 — feasibility scan closeout (2026-12-23)

**Verdict: SCAN PASS (report-only, ×1). Ledger hash `f79e3b95` (`stage2-tierD07-margin3-feasibility-scan.json`, sourceHash `abde4681`). Seeds 87001–87040 SPENT.** One change from D0.5: trav margin ≥2→≥3 (unanchored contest verbatim D0.5). Driver `stage2-tierD07-margin3-driver.js` 74490ch SHA `96f5aef5` (built from `efd3c075`; diff vs parent = exactly 4 lines: mode comment, seed branches, scope, firing threshold; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 0 patches (`stage2tierD07-battery-adjudication.md`).

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (NOISE/CHANGE/WRONG 80/80/80) | PASS |
| FULL−RESET | ≥+4 | 176 vs 171 = **+5** | PASS |
| NOISE (FULL) | ≥64/80 | **72/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 72 | 69 | 69 | 3 | 0 |
| CHANGE | 79 | 79 | 80 | 0 | 0 |
| WRONG | 25 | 23 | 22 | 2 | 0 |
| **Total** | **176** | **171** | **171** | **5** | **0** |

CHANGE+WRONG (FULL) = 104/160. Superseded 33, investigations 79, rig 98/240, permP(MESO−RESET) 0.0625.

## Competence judgement (battery Leg3 kernel — REQUIRED before any calibration recommendation)

**PASS — no D0.6-style degradation.** FULL 176 > TIERD2 171 (+5; D0.6 scan was FULL 159 < TIERD2 163). WRONG correct 25 matches the D0.5 scan pace (25) — the pooled-pricing starvation estimate (~19/240, priced risk (b)) did NOT realize on this block; CHANGE 79/80. Absolute competence intact on every type vs TIERD2 except CHANGE −1 (79 vs 80, RESET-identical). Calibration is therefore recommended from D0.7 (contrast D0.6: "calibration not recommended").

## Lineage scan comparison (same bars, fresh blocks each)

| Version | Block | FULL | RESET | Margin | NOISE | FULL−TIERD2 |
|---|---|---|---|---|---|---|
| D0.4 genesis-anchored | 78001 | 183 | 175 | +8 | 68 | — |
| D0.5 margin≥2 | 81001 | 178 | 171 | +7 | 73 | — |
| D0.6 anchored-contest | 84001 | 159 | 154 | +5 | 68 | −4 (degraded) |
| **D0.7 margin≥3** | **87001** | **176** | **171** | **+5** | **72** | **+5** |

Realized +5 sits in the established realized band (+5…+8 across 240-episode anchored-family blocks; pooled edge ≈ +2.5%). No new pooled pricing computed in this closeout; the margin≥3 pooled estimate (+30/1080) is not re-claimed from this single block.

## Seed accounting + chain

Spent add 87001–87040. Untouched reserves: 88001–88040 (D0.7 calib, next), 89001–89040 (D0.7 conf, full-size design), plus stopped-line reserves 83001/85001/86001 unscored. **NEXT: D0.7 calibration draft on 88001–88040** — gates redeclared there BEFORE any claim compute (lineage form 216/+6/+6/66/rig200; CHANGE+WRONG gate from scan pace 104, D0.5-precedent basis scan−5 = 99) → battery → calib driver (from `96f5aef5`, gates/seeds only) parse NOT run → countersign recorded in adjudication (owner directive verbatim) → FIRE ×2 bit-identical. D0.4 calibration PASS (`acbe2883`) stands regardless.
