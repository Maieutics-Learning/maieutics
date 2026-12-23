# Stage 2 Tier D0.9 no-margin — feasibility scan closeout (2026-12-23)

**Verdict: SCAN PASS (report-only, ×1). Ledger hash `1df1da6d` (`stage2-tierD09-nomargin-feasibility-scan.json`, sourceHash `abde4681`). Seeds 93001–93040 SPENT.** Policy: D0.4 firing verbatim (sole-t + genesis coalition, no trav margin), selected by validated pricing over 1680 spent episodes (`stage2-tierD09-variant-pricing.json`, pooled-best +34 of 15 variants). Driver `stage2-tierD09-nomargin-driver.js` 74425ch SHA `9d9d539e` (from `bab7b94f`, seeds/scope only — firing untouched; diff = 3 lines; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 0 patches (`stage2tierD09-battery-adjudication.md`).

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (80/80/80) | PASS |
| FULL−RESET | ≥+4 | 183 vs 174 = **+9** | PASS |
| NOISE (FULL) | ≥64/80 | **70/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 70 | 57 | 67 | 13 | 0 |
| CHANGE | 78 | 79 | 80 | 0 | 1 |
| WRONG | 35 | 38 | 18 | 0 | 3 |
| **Total** | **183** | **174** | **165** | **13** | **4** |

CHANGE+WRONG (FULL) = 113/160. Superseded 45, investigations 78, rig 102/240, permP(MESO−RESET) 0.0490.

## Competence judgement (standing requirement before any calib recommendation)

**PASS.** FULL 183 > TIERD2 165 (+18); no D0.6-style degradation (contrast FULL159<TIERD2 163). WRONG FULL 35 (D0.8 block 40; pooled pace intact), CHANGE 78/80. Calibration recommended from D0.9.

## Lineage scan comparison (same bars, fresh blocks each)

| Version | Block | FULL | RESET | Margin | NOISE |
|---|---|---|---|---|---|
| D0.4 no-margin | 78001 | 183 | 175 | +8 | 68 |
| D0.5 margin≥2 | 81001 | 178 | 171 | +7 | 73 |
| D0.6 anchored | 84001 | 159 | 154 | +5 | 68 (degraded) |
| D0.7 margin≥3 | 87001 | 176 | 171 | +5 | 72 |
| D0.8 no-margin | 90001 | 181 | 181 | 0 | 67 |
| **D0.9 no-margin** | **93001** | **183** | **174** | **+9** | **70** |

Identical policy drew 0 on 90001 and +9 here — the priced variance (pooled per-block range 0…+9 across 8 no-margin blocks now: 8/7/6/2/6/5/0/9). Pooled no-margin pace incl. this block: +43/1920 eps ≈ +5.4/240, still below the +6 calib gate on average (priced risk (b) stands: calibration remains a favourable-draw proposition, gates frozen).

## Seed accounting + chain

Spent add 93001–93040. Untouched reserves: 94001–94040 (D0.9 calib, next), 95001–95040 (D0.9 conf, full-size), stopped-line reserves unscored. **NEXT: D0.9 calibration draft on 94001–94040** — gates redeclared BEFORE claim compute (216/+6/+6/66/CHGW-from-scan-pace−5/rig200) → battery → calib driver (from `9d9d539e`) parse NOT run → countersign recorded → FIRE ×2. D0.4 calib PASS (`acbe2883`) stands regardless.
