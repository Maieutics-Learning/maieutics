# Tier D0.6 anchored-contest — feasibility scan closeout (2026-12-23, REPORT-ONLY, pre-countersign)

Run: ×1 throwaway scan, seeds 84001–84040 SPENT, ledger `stage2-tierD06-anchoredcontest-feasibility-scan.json`, canonical hash `2c29d21f`, wall 755 ms. Driver `stage2-tierD06-anchoredcontest-driver.js` (75155 chars, SHA `fd9c8a1c`, parse PASS constructed-only pre-run — note: first build had a segment-slice defect deleting the coalition declaration, caught by inspection + fixed before any run, re-parse PASSed, diff vs parent re-verified clean; no compute happened on the defective build). Built from D0.5 calib driver `efd3c075` + anchored contest + unanchored diagnostics. Battery R1 (`stage2tierD06-battery-adjudication.md`: Leg1 FAITHFUL-truncated, Groq REJECT adjudicated, Leg3 waived after 4 unreachable attempts; 0 patches). Draft UNCOUNTERSIGNED at scan time (owner standing directive); claim 85001–85040 + conf 86001–86040 reserved unscored.

## Scan criteria (predeclared) — ALL PASS (by 1 on margin)

| Criterion | Bar | Measured | Verdict |
|---|---|---|---|
| Eligible | ≥216/240 | **240/240** | PASS |
| FULL-MESO ≥ RESET+4 (scan) | +4 | **+5** (159 vs 154) | PASS (by 1) |
| NOISE guard | ≥64/80 | **68/80** | PASS |

Arms: FULL-MESO 159, RESET 154, TIERA 174, TIERD2 163, INCORRECT 162, EF/NONE 160, TIERB 147, PARTIAL 80; rig 98; route 231/240. Rescues 7 / losses 2. Supersedes 25 (fewest yet — anchored margin gate fires rarely).

## Per-type (eligible)

| Type | n | D0.6 MESO | D0.6 RESET | D0.5-scan MESO | Rescues | Losses |
|---|---|---|---|---|---|---|
| NOISE | 80 | **68** | 61 | 73 | 7 | 0 |
| CHANGE | 80 | 79 | 80 | 80 | 0 | 1 |
| WRONG | 80 | **12** | 13 | 25 | 0 | 1 |

1. **Anchoring solves poisoning by removing the signal:** WRONG losses →1 (from −4 D0.4 pace) but WRONG correct collapses 25→12 (TIERD2 episode-local count beats FULL 24 vs 12): genesis neighbour labels mislead exactly as priced risk (b) — correct neighbour relabels *were* carrying WRONG fires. Anchored-vs-unanchored winner sets diverge on only 6/162 decisions; the WRONG collapse comes through the anchored trav-margin gate (genesis-labelled masses rarely reach margin ≥2 for challenger).
2. **Absolute competence degraded:** FULL 159 < TIERD2 163 and << D0.5 scan 178; CHANGE+WRONG 91/160 below every calib-gate form since D0.4 (110/100). Margin +5 passes the scan bar (+4) on NOISE rescues (+7) minus 2 losses.
3. NOISE rescues survive anchoring (7/0) as predicted — own-label alignment mechanism intact.

## Ruling (predeclared path + generation-side verdict)

**SCAN PASS** recorded per predeclared criteria. Drafting a calibration claim from this policy is NOT recommended: scan pace (+5 margin, CHG+WRONG 91) sits below every calib-gate form in the lineage (+6 margin, ≥100 CHG+WRONG), and TIERD2 dominance indicates the anchored contest discarded more signal than poisoning. Per owner directive, D0.7 drafted same day on the strongest measured base (D0.5 margin2 unanchored, pooled +29) with the pooled-best flag variant (margin≥3, pooled +30, NOISE pooled-best 334): `stage2-tierD07-margin3-prereg-DRAFT.md`, fresh scan 87001–87040. D0.6 claim reserves 85001/86001 remain unscored untouched. Standing claims unchanged (D0.4 calib PASS `acbe2883` scoped; D0.5 scan PASS).
