# Stage 1.5 fused-builder v2 (calibration) — closeout: STOP (2026-12-21)

**Verdict: STOP at potency gate.** Fired on owner's explicit order after countersign (2026-12-21). Ledger `stage1.5-fusedv2-calibration.json`, canonicalHash **`a0447a14`**, two runs bit-identical (walls 2468/2391ms via worker harness; sourceHash `abde4681`, graph `068a7f88` asserted in-driver).

## Gate results (calibration seeds 12001–12040, candidate wfA+BVOTE)

| Contrast | Wins | Bar | dz |
|---|---|---|---|
| winsNN (wfA-BVOTE > nb-BVOTE frontier acc) | **33/40** | ≥34 | 1.1308 (mean 0.1385, sd 0.1225) |
| winsRig (nb-BVOTE > its rig permutation) | 40/40 | ≥34 | 2.9030 |

Eligible: degenerateNN 0, degenerateRig 0. **winsNN 33 < 34 → STOP.** The bar does not move; one seed short is short (same discipline as v1 calibration's exactly-34 pass being a pass).

Anchor descriptive (report-only): wfA-BVOTE vs wfA-B13 = 15W–8L–17T, meanDiff −0.0041 — on this block BVOTE does **not** beat its own B13 component (contrast with Bonus 5's exploratory +0.0146 on wfA; descriptive only, no gate).

## Band block (seeds 12041–12080, E3 controls only)

All 80/arm defined (40 calibration + 40 band): wfA armControl 0.5728641873451906, nb 0.5649235635078381, rand 0.5533429082223472 (per-block seedControls lists in ledger). The sturdier band machinery worked as designed — but the run never reaches a confirmatory band freeze, because the calibration gate stops first. The v1 failure mode (validity-band miss) is not what stopped v2; raw potency at the frozen bar is.

## Disposition per prereg stop rule

- NO confirmatory draft, NO confirmatory firing. Confirmatory seeds 13001–13020 remain unscored and reserved.
- Fused-builder track therefore rests after two claim attempts: v1 VALIDITY FAIL (`1dec78cd`, donor band miss by 0.00118 with H1 independently 20/20) and v2 calibration STOP (winsNN 33/40). Stage 1 PASS (`ed548662`) and Stage 1.5 PASS (`3068a86d`) untouched.
- Any third attempt needs a fresh prereg naming both verdicts + fresh seeds (14001+) + battery + countersign + driver + separate fire order. The bar (34/40) is never moved post-hoc; a design change (different candidate/explorer/builder) is a new claim, not a retry knob.
- Spent seeds add: 12001–12040, 12041–12080. Next fresh: 13001+ reserved (unscored), 14001+ for any future prereg.

## Artifacts

Draft `stage1.5-fusedv2-calibration-prereg-DRAFT.md`; battery `stage1.5-fusedv2-battery-adjudication.md` (+addenda, Gemini retry4 COMPLETE); countersign `stage1.5-fusedv2-countersign.md` (addendum 2026-12-21); driver `stage1.5-fusedv2-calibration-sweep.js`; ledger `stage1.5-fusedv2-calibration.json` (`a0447a14`).
