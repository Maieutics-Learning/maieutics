# Tier D0.5 margin2 — feasibility scan closeout (2026-12-23, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 81001–81040 SPENT, ledger `stage2-tierD05-margin2-feasibility-scan.json`, canonical hash `bc97f50d`, wall 797 ms. Driver `stage2-tierD05-margin2-driver.js` (74107 chars, SHA `936bee77`, parse PASS constructed-only pre-run; from D0.4 conf driver `58f612b8` + trav-margin≥2 condition + seed blocks — line diff vs parent verified: firing condition, seeds, scope only). Battery R1 complete (`stage2tierD05-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Leg3-lite REJECT adjudicated, Groq REJECT adjudicated; 0 patches). Draft UNCOUNTERSIGNED at scan time (owner standing directive); claim 82001–82040 + conf 83001–83040 reserved unscored.

## Scan criteria (predeclared) — ALL PASS

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **+7** (178 vs 171) | PASS |
| NOISE guard | ≥64/80 | **73/80** | PASS |

Arms: FULL-MESO 178, RESET 171, TIERA 176, TIERD2 161, EF 160, NONE 160, INCORRECT 158, TIERB 142, PARTIAL 80; rig 103; route 235/240. **Rescues 7 / losses 0** — first resident scan with zero persistence losses. Permutation p=0.0156. Investigations 80, supersedes 32 (vs D0.4 scan 48 — margin rule cuts edits by a third).

## Per-type (eligible)

| Type | n | D0.5 MESO | D0.5 RESET | Rescues | Losses | D0.4-scan MESO |
|---|---|---|---|---|---|---|
| NOISE | 80 | **73** | 66 | 7 | 0 | 68 |
| CHANGE | 80 | 80 | 80 | 0 | 0 | 79 |
| WRONG | 80 | 25 | 25 | 0 | 0 | 36 |

1. **Margin≥2 works as priced, knock-on included:** NOISE false revises fall to 7 (all margin≥2 sole-t fires; margin-blocked sole-t suppressed entirely from false count), NOISE correct 73/80 best resident-policy measurement (D0.4 scan 68, calib 71). CHANGE perfect 80/80 both arms (first perfect CHANGE). WRONG 25=25 neutral — 18 sole-t genesis-anchored WRONG fires suppressed by margin<2 (priced cost), but neighbour-poisoning losses eliminated (D0.4 scan WRONG −4 → D0.5 0): fewer edits, less poisoning, net WRONG neutral instead of negative.
2. **Persistence signature clean:** +7 margin entirely NOISE rescues (7/0), late-episode gradient (ep2 +1, ep3 +2, ep4 +3, ep5 +1 FULL−RESET). Zero losses = aligned-L edits never hurt a later episode on this block.
3. Tier-2 inert fifth block (max probe 7 implied; route 235/240).

## Ruling (predeclared path)

**SCAN PASS.** Licenses calibration draft on 82001–82040 (filed same day, `stage2-tierD05-calibration-prereg-DRAFT.md`; gates predeclared there — CHANGE+WRONG gate set at 100/160 from this scan's 105 with stated headroom basis, all other gates calib-lineage form). Resident memory still unproven until calib + full-size confirmatory PASS. D0.4 calibration PASS (`acbe2883`) stands as scoped record regardless.
