# Stage 2 Tier D0.12 no-margin — feasibility scan closeout (2026-12-23)

**Verdict: SCAN PASS (report-only, ×1). Ledger hash `01cf51ec` (`stage2-tierD12-nomargin-feasibility-scan.json`, sourceHash `abde4681`). Seeds 102001–102040 SPENT.** Policy: D0.4 firing verbatim, full persistence (pricing-best of 25 variants, shared 2160-ep frame). Driver `stage2-tierD12-nomargin-driver.js` 74566ch SHA `b457637a` (from `e93d911a`, seeds/scope only; diff = 3 lines; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 1 wording patch (NOISE range corrected to +6…+13; draft as-patched `4a219325`) — `stage2tierD12-battery-adjudication.md`.

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (80/80/80) | PASS |
| FULL−RESET | ≥+4 | 181 vs 177 = **+4** | PASS (at bar) |
| NOISE (FULL) | ≥64/80 | **70/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 70 | 62 | 63 | 8 | 0 |
| CHANGE | 77 | 78 | 80 | 0 | 1 |
| WRONG | 34 | 37 | 20 | 0 | 3 |
| **Total** | **181** | **177** | **163** | **8** | **4** |

CHANGE+WRONG (FULL) = 111/160. Superseded 44, investigations 77, rig 105/240, permP 0.3877.

## Competence judgement (standing requirement)

**PASS.** FULL 181 > TIERD2 163 (+18); no degradation. Calibration recommended from D0.12. Twelve no-margin blocks pooled now +50/2880 ≈ +4.2/240 (8/7/6/2/6/5/0/9/5/−5/3/4); NOISE losses-0 streak 12/12 blocks. Calib gate +6 remains above pooled pace — priced coin-flip, bars frozen.

## Seed accounting + chain

Spent add 102001–102040. Untouched reserves: 103001–103040 (D0.12 calib, next), 104001–104040 (D0.12 conf, full-size), stopped-line reserves unscored. **NEXT: D0.12 calibration draft on 103001–103040** — gates redeclared BEFORE claim compute (216/+6/+6/66/CHGW scan-pace−5/rig200) → battery → calib driver (from `b457637a`) parse NOT run → countersign recorded → FIRE ×2. D0.4 calib PASS (`acbe2883`) stands regardless.
