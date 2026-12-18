# Stage 1.5 v0.4B calibration closeout — STOP (potency gate, round 2) (2026-12-17)

**Verdict: STOP per v0.4B §4 — no config cleared 34/40 on winsNN; no confirmatory draft under v0.4B.** Bar unchanged throughout. Seeds 701–740 spent; confirmatory 1001–1020 untouched; nothing pushed.

## Fire record

Selection rule filed before runs (`stage1.5-mini-prereg-v0.4B-DRAFT.md`); driver `stage1.5-v04b-calibration-sweep.js` parse-checked (19132 chars, constructed only), two runs bit-identical hash `edcbb01c`, ledger 162552 bytes (`stage1.5-v04b-calibration-sweep.json`), walls 1139/1131ms.

## Results (seeds 701–740)

| Config | winsNN | mean dNN | dzNN | winsRig | Degenerate NN | Arm means nav/nb/rand |
|---|---|---|---|---|---|---|
| B0P0@48 (reference) | 29/40 | +0.05203 | 0.469 | 40/40 | 0 | .9186/.8665/.8335 |
| **B1P0@48** | **31/40** | **+0.09714** | **0.674** | 39/40 | 0 | .9002/.8031/.7762 |
| B2P0@48 | 30/40 | +0.09084 | 0.695 | 39/40 | 0 | .8735/.7827/.7696 |
| B1P2@48 (support ≥2) | 29/40 | +0.08875 | 0.513 | 39/40 | 0 | .8975/.8087/.7646 |
| B1P4@48 (macro) | 31/40 | +0.09714 | 0.674 | 39/40 | 0 | identical to B1P0 (see below) |
| B1P3@48 (pairwise-common) | 24/40 | +0.07021 | 0.381 | 39/40 | 0 | .8903/.8200/.7762 |
| B1P0@96 | ineligible | +0.01458 | 0.110 | 40/40 | 23 | .9409/.8745/.8269 |
| B1P2@96 | ineligible | −0.00422 | −0.036 | 40/40 | 31 | .9172/.8648/.8185 |

## Diagnostics

- **B1 advantage replicates:** on this fresh block B1P0 mean diff .0971 vs B0 .0520 (dz .674 vs .469); pooled Stage-A+B B1P0 wins = 27+31=58/80 (72.5%). Real but still short of the 85% gate; confirmatory pass probability at a true 72.5% win rate is only ≈30% at ≥16/20 — correctly below the firing bar.
- **P4 ≡ P0 identity (design redundancy, acknowledged):** every frontier room has exactly |visited| pairs, so macro-averaging over frontier rooms equals micro pair accuracy exactly. B1P4@48 outputs are therefore identical to B1P0@48 (verified in ledger). No rerun needed; P4 is dropped.
- **T=96 is a dead end:** frontier sets collapse (arms converge, accuracy .87–.94), 23–31/40 seeds degenerate on H1 pairs.
- **Support conditioning (P2 ≥2 doors) and pairwise-common (P3) both hurt** vs B1P0 on this block (29/40 dz .513; 24/40 dz .381). Dropped.
- **Rig R1 remains solid:** 39–40/40 on every config including T96.

## Next per predeclared budget

One final round **v0.4C** (draft filed before its runs): fresh block 801–840, same 34/40 gate, targeting the remaining untried levers — shorter horizons T=24/32 (nav coverage edge relatively larger before saturation) and **B3**, a traversal-count-weighted visited-only spectral builder. If v0.4C STOPs, the Stage 1.5 line parks at v0.3 VALIDITY FAIL + three calibration STOPs. No bar moves at any point.
