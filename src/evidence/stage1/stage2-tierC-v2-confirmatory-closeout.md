# Stage 2 Tier C v2.0 — confirmatory closeout (FIRED 2026-12-22) => PASS

**Verdict: PASS (confirmatory). Tier C v2.0 claim established at calibration + confirmatory strength.** Countersign: conf draft SHA-256 `72da5baa…`, driver (conf mode) `c4d15f16…` (see `stage2-tierC-v2-confirmatory-countersign.md`). Fired on separate owner order; runs ×2 **bit-identical** (walls 192/107 ms), canonical hash **`05e2d56c`**, source `abde4681`, graphAdj `068a7f88`. Ledger: `stage2-tierC-v2-confirmatory.json`. Seeds 55001–55020 now spent. Parent: v2.0 calibration PASS `34d710e7`.

## Numbers (n=20)

| Arm | Correct |
|---|---|
| FULL-C | **19** |
| TIERB | 16 |
| TIERA | 13 |
| EF | 14 |
| INCORRECT | 11 |
| NONE | 12 |
| PARTIAL | 7 |

Eligible **19/20** (NOISE 7/7, CHANGE 7/7, WRONG 5/6; ineligible 55003 WRONG profile-unmet zero-misPrimary). FULL-C correct on **19/19 eligible** (NOISE 7/7, CHANGE+WRONG 12/12). Rescues vs TIERB **3** (trap-chosen NOISE 3/7), losses 0, diff +3, sign-flip descriptive p=0.25. Rig 12/20 ≤16. Route 19/19 eligible (reported only). Donor props: TIERA 0.65 ∈ [0.475,0.975] ✓, EF 0.70 ∈ [0.425,0.925] ✓, INCORRECT 0.55 ∈ [0.350,0.850] ✓.

## Gates (conjunctive)

| Gate | Result |
|---|---|
| FULL-C ≥18/20 | PASS (19) |
| NOISE ≥6/7 correct | PASS (7) |
| CHANGE+WRONG ≥11/13 | PASS (12) |
| FULL-C ≥ TIERB+2 | PASS (+3) |
| FULL-C ≥ EF+3 / ≥ INCORRECT+3 | PASS (+5 / +8) |
| Donor bands | PASS (all three) |
| Rig ≤16 | PASS (12) |

**PASS = true.**

## Reading (fenced — claim wording bound)

- FULL-C decide rule perfect on eligible episodes across the entire Tier C programme record on claim blocks: v1.3 calib 34/34, v2.0 calib 38/38, v2.0 conf 19/19 → **91/91 eligible claim episodes**, plus all scan blocks. Zero losses vs TIERB anywhere.
- Margins remain **picker-conditioned** exactly as fenced: +7 calib / +3 conf measured on picker-presented trap/misPrimary episodes (NOISE trap-seeking, WRONG ladder-exhaust). No unconditioned-superiority claim; unconditioned trap prevalence 0/14 (v1.2 scan R1) stands wherever margins are quoted.
- Supply behaved as pooled rates predicted (traps 3/7 conf NOISE; 1 zero-misPrimary WRONG of 6) — the small-block lottery flagged at draft time did not bite this draw; Tier B's conf STOP (+1) remains the cautionary precedent for margin-by-subset designs.
- Standing records untouched: Tier B calib PASS `3cc6b791` + conf STOP `8b006aed`; Tier A v2 PASSes; Tier C v1.3 STOP `d163bfe3` stands for that version. Stage 1.5 PASS `3068a86d`, Stage 1 PASS `ed548662`.

NEXT (owner-directed direction on record): Tier D — D0 vector edge weights, evolving to full resident mesostructure + alien-graph (`stage2-tierD-design-DRAFT.md`). Each phase own draft/battery/countersign/FIRE chain.
