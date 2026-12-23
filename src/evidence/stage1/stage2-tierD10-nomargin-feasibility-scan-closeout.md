# Stage 2 Tier D0.10 no-margin — feasibility scan FAIL closeout (2026-12-23)

**Verdict: SCAN FAIL (report-only, ×1). Ledger hash `8a2b20aa` (`stage2-tierD10-nomargin-feasibility-scan.json`, sourceHash `abde4681`). Seeds 96001–96040 SPENT.** Policy: D0.4 firing verbatim (sole-t + genesis coalition, no trav margin), pricing-selected (`stage2-tierD09-variant-pricing.json` blocks9). Driver `stage2-tierD10-nomargin-driver.js` 74446ch SHA `aa320f66` (from `9d9d539e`, seeds/scope only; diff = 3 lines; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 0 patches (`stage2tierD10-battery-adjudication.md`).

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (80/80/80) | PASS |
| FULL−RESET | ≥+4 | 182 vs 187 = **−5** | FAIL |
| NOISE (FULL) | ≥64/80 | **72/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 72 | 66 | 57 | 6 | 0 |
| CHANGE | 72 | 79 | 80 | 0 | 7 |
| WRONG | 38 | 42 | 16 | 0 | 4 |
| **Total** | **182** | **187** | **153** | **6** | **11** |

Competence table: FULL 182 > TIERD2 153 (+29) — absolute competence PASS, relative margin FAIL (moot: no calib recommendation from a FAIL scan). CHANGE+WRONG 110/160. Superseded 46, investigations 72, rig 94.

## Diagnosis

Third identical-policy draw lands in the negative tail: NOISE mechanism intact (+6, losses 0 — the streak has now held on all 10 no-margin blocks), but CHANGE losses 7 (family-worst block; evolved-L divergence) plus WRONG losses 4 overwhelm it. No-margin block margins now: +8/+7/+6/+2/+6/+5/0/+9/+5/−5 (10 blocks, pooled +43/2400 eps ≈ +4.3/240). The pooled pace estimate keeps settling below the +6 calib gate; scan-bar pass rate 7/10. Nothing in the measured record suggests the policy changed — block variance dominates (range −5…+9 around a ~+4–5 mean).

## Seed accounting + chain

Spent add 96001–96040. Untouched reserves: 97001–97040 (D0.10 calib — unused, line stopped at scan FAIL), 98001–98040 (D0.10 conf), plus earlier stopped-line reserves. **NEXT per FAIL licence + owner directive: D0.11 draft** — identical pooled-best policy, fresh seeds 99001/100001/101001, full-size chain; battery kernel (unbounded redraws) priced as owner-governed with escalation memo as defined exit. Bars frozen. D0.4 calib PASS (`acbe2883`) stands regardless.
