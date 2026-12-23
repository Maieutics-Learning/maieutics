# Stage 2 Tier D0.8 no-margin — feasibility scan FAIL closeout (2026-12-23)

**Verdict: SCAN FAIL (report-only, ×1). Ledger hash `048082f8` (`stage2-tierD08-nomargin-feasibility-scan.json`, sourceHash `abde4681`). Seeds 90001–90040 SPENT.** One change from D0.7: trav margin removed (D0.4 firing verbatim: sole-t + genesis coalition nonempty). Driver `stage2-tierD08-nomargin-driver.js` 74351ch SHA `bab7b94f` (from `bcdf494c` minus margin clause + seeds 90001/91001/92001 + scope; diff = 4 lines; parse PASS constructed-only NOT RUN). Battery R1 COMPLETE 3/3, 0 patches (`stage2tierD08-battery-adjudication.md`; Leg3 lite attempt5 after 4 high-demand attempts).

## Gates (predeclared conjunctive: eligible ≥216 + FULL ≥ RESET+4 + NOISE ≥64/80)

| Gate | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | 240/240 (80/80/80) | PASS |
| FULL−RESET | ≥+4 | 181 vs 181 = **0** | FAIL |
| NOISE (FULL) | ≥64/80 | **67/80** | PASS |

## Per-type (FULL / RESET / TIERD2; rescues/losses FULL-vs-RESET)

| Type | FULL | RESET | TIERD2 | Rescues | Losses |
|---|---|---|---|---|---|
| NOISE | 67 | 55 | 58 | 12 | 0 |
| CHANGE | 74 | 79 | 80 | 0 | 5 |
| WRONG | 40 | 47 | 14 | 1 | 8 |
| **Total** | **181** | **181** | **152** | **13** | **13** |

Competence table (required before any calib recommendation): FULL 181 > TIERD2 152 (+29) — absolute competence PASS, relative margin FAIL. Moot: scan FAIL, no calib recommendation. Superseded 53, investigations 74, rig 96.

## Diagnosis (measured tradeoff now fully priced across fresh blocks)

No-margin maximizes the NOISE advantage (+12, losses 0 — largest NOISE diff in the family) and WRONG pace (40), but marginless fires poison: WRONG losses 8 (40v47) and CHANGE losses 5 (74v79) exactly cancel NOISE. The margin axis measured on fresh blocks:

| Policy | Block | NOISE diff | WRONG diff | CHANGE diff | Net |
|---|---|---|---|---|---|
| margin≥3 (D0.7 scan) | 87001 | +3 | +2 | 0 | +5 |
| margin≥2 (D0.5 scan) | 81001 | +4* | 0* | 0* | +7 (*per-type from closeout) |
| no-margin (D0.8 scan) | 90001 | +12 | −7 | −5 | 0 |

Margin filters protect WRONG/CHANGE at the cost of NOISE advantage and WRONG pace. Neither endpoint wins reliably; D0.9 design therefore prices intermediate/conditional variants (margin≥1, margin-with-genesis-coalition compensation, current-coalition condition) over ALL spent anchored-family blocks (1800 eps incl. this block) with a frame that must reproduce every actual ledger hash, then scans the winner on fresh seeds 93001+. The D0.4-rule calib PASS (`acbe2883`) stands as scoped claim regardless.

## Seed accounting + chain

Spent add 90001–90040. Untouched reserves: 91001–91040 (D0.8 calib — will NOT be used; D0.8 rests at scan FAIL), 92001–92040 (D0.8 conf), 89001–89040 (D0.7 conf), 83001/85001/86001 stopped-line reserves. **NEXT: pooled variant pricing over spent blocks (design compute only, frame must reproduce actuals) → D0.9 draft fresh 93001+ → battery → driver → scan.**
