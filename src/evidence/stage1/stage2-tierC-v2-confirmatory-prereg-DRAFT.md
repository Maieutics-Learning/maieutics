# Stage 2 Tier C v2.0 — confirmatory prereg DRAFT (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (filed on v2.0 calibration PASS, hash `34d710e7`; see `stage2-tierC-v2-closeout.md`). Nothing countersigned, nothing built for conf, nothing run.** Calibration stands: FULL-C 38/40, perfect on 38/38 eligible, +7 vs TIERB (7 trap rescues, 0 losses), all gates pass. This draft is drafted AFTER calib PASS per chain; thresholds below are set from calib diffs/supply rates with attainability computed, never assumed (Tier B O1 lesson).

## Seeds and shape

Confirmatory seeds **55001–55020** (reserved since v2.0 draft, unscored), rotation seedIdx%3 → NOISE 7 / CHANGE 7 / WRONG 6. Substrate, picker (v2.0: NOISE trap-seeking ≤30 draws fallback first-eligible; CHANGE ≤30; WRONG ladder exhausted), decide rules, arms, rig, route — all identical to v2.0 calibration. Only the block and gates differ.

## Attainability (computed from calib + scans, pooled)

- Trap-chosen NOISE rate (within-30 pick): 18/56 ≈ 0.32 per NOISE seed across Tier C blocks (49001: 8/14, 51001: 6/14, 53001: 1/14, 56001: 3/14, 54001: 7/14 → pooled incl. calib 25/70 ≈ 0.36). Expected rescues in 7 NOISE ≈ 2.3–2.5.
- FULL-C−TIERB diffs occur ONLY via rescues (0 losses in 5 blocks). Sign-flip p<0.05 would require ≥6 rescues of 7 NOISE — attainability at pooled rate ≈ 0.4% → **not gated** (Tier B O1 pattern); sign-flip reported descriptive. The gated margin is the count: **≥2 rescues** (P≈75–80% at pooled rate 0.32–0.36, iid approximation; block-variance caveat on record from scan R1 53001 1/14 and Tier B conf STOP — stated openly, bars will not move if the draw is short).
- Zero-misPrimary WRONG rate pooled ≈13% (7/52 pre-calib + 2/13 calib = 9/65 ≈ 0.14): expected WRONG ineligible in 6 ≈ 0.8; P(total eligible ≥19/20) high but not certain.
- Donor props from calib (for bands): TIERA 29/40=0.725, EF 27/40=0.675, INCORRECT 24/40=0.600. Bands = calib prop ±0.25 clipped to [0,1] (predictive-20 style, programme precedent): TIERA [0.475, 0.975], EF [0.425, 0.925], INCORRECT [0.350, 0.850]. (±0.25 ≈ ±2.5 predictive sd at n=20, σ≈0.10 — validity fences, deliberately wide; battery R1 kernel.)

## Gates (conjunctive; seeds 55001–55020)

1. FULL-C ≥18/20.
2. NOISE ≥6/7 (FULL-C **correct** on at least 6 of the 7 NOISE seeds — a correctness count; rescues vs TIERB are gated separately in gate 4).
3. CHANGE+WRONG ≥11/13.
4. FULL-C correct count ≥ TIERB correct count +2 (i.e. ≥2 rescues, losses being structurally 0) AND ≥ EF correct count +3 AND ≥ INCORRECT correct count +3 — all **counts on the same 20 seeds** (donor *bands* on proportions are gate 5, separately).
5. Donor bands hold: TIERA prop ∈ [0.475,0.975], EF ∈ [0.425,0.925], INCORRECT ∈ [0.350,0.850].
6. Sign-flip FULL-C−TIERB reported descriptive (not gated — attainability above). Rig gate: shuffled-labels FULL-C correct ≤16/20 (reported; the gate ensures the rig control stays collapsed — at calib rig rate 24/40=0.60 expected 12/20; ≤16 is ~1.8sd above expectation, false-reject ≈5% at calib rate, and stays below the ≥18 FULL-C pass floor so a collapsed rig cannot pass the claim; widened from first-draft ≤15 on battery R1 Gemini kernel). Route reported only.

**Denominators fixed (battery R1 clarification):** all conf gates use fixed denominators (20/7/13); ineligible seeds count as incorrect in every numerator (programme convention, identical to calibration scoring). Expected ineligible load: WRONG zero-misPrimary ≈0.8 of 6; NOISE/CHANGE ineligible 0 in all Tier C blocks to date.

## Chain

Owner review → battery (attainability recomputed from pooled rates; Gemini multiple-id protocol) → driver conf mode added + parse-check NOT run on claim seeds → owner countersign (separate word) → FIRE order (separate) → ×2 bit-identical → ledger `stage2-tierC-v2-confirmatory.json` + closeout. No feasibility scan for conf (calib + 4 scan blocks already measure supply; conf chain precedent Tier B conf had no scan). Twin/donor validity as gated above.
