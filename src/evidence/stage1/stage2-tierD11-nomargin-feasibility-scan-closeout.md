# Stage 2 Tier D0.11 no-margin — feasibility scan FAIL closeout (2026-12-23)

**Verdict: SCAN FAIL (report-only, ×1). Ledger hash `050f739d` (`stage2-tierD11-nomargin-feasibility-scan.json`, sourceHash `abde4681`). Seeds 99001–99040 SPENT.** Policy: D0.4 firing verbatim, full persistence (pricing-best of 25 variants; `stage2-tierD09-variant-pricing.json`). Driver `stage2-tierD11-nomargin-driver.js` 74534ch SHA `e93d911a` (from `aa320f66`, seeds/scope only; diff = 3 lines; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 0 patches (`stage2tierD11-battery-adjudication.md`).

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (80/80/80) | PASS |
| FULL−RESET | ≥+4 | 186 vs 183 = **+3** | FAIL (by 1) |
| NOISE (FULL) | ≥64/80 | **71/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 71 | 64 | 65 | 7 | 0 |
| CHANGE | 77 | 79 | 80 | 0 | 2 |
| WRONG | 38 | 40 | 14 | 2 | 4 |
| **Total** | **186** | **183** | **159** | **9** | **6** |

Competence: FULL 186 > TIERD2 159 (+27) — absolute PASS, relative FAIL (moot). CHGW 115/160, superseded 47, rig 97.

## Diagnosis

Positive-but-short draw: NOISE +7 losses-0 (streak now 11/11 no-margin blocks — mechanism never fails; its magnitude varies +3…+13), friction CHANGE −2 / WRONG −2 nets +3, one short of the scan bar. Eleven no-margin blocks pooled: +46/2640 eps ≈ +4.2/240 (blocks 8/7/6/2/6/5/0/9/5/−5/3). The mean sits at the scan bar and below the calib gate; each fresh draw remains a priced variance proposition with bars frozen.

## Seed accounting + chain

Spent add 99001–99040. Untouched reserves: 100001–100040 (D0.11 calib — unused), 101001–101040 (D0.11 conf), earlier stopped-line reserves. **NEXT per FAIL licence + owner directive: D0.12 draft** — identical pooled-best policy, fresh seeds 102001/103001/104001, full-size chain. Bars frozen. D0.4 calib PASS (`acbe2883`) stands regardless.
