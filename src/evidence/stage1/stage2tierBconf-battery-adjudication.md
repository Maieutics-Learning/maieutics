# Stage 2 Tier B confirmatory — battery adjudication (2026-12-21)

**Artifact:** `stage2-tierB-confirmatory-prereg-DRAFT.md` as filed on calibration PASS. Owner order: "Lets go ahead and finish the chain?" Raws verbatim first:

| Leg | Raw | Verdict |
|---|---|---|
| Leg1 faithful | `stage2tierBconf-battery-raw-leg1.txt` | FAITHFUL |
| Leg3 ruthless | `stage2tierBconf-battery-raw-leg3.txt` | REJECT (sole Fatal = inverted rate, below) |
| Gemini-lite (`gemini-3.5-flash-lite`, tb1024, first-try success) | `stage2tierBconf-battery-raw-gemini.json` (ok:true wallMs 13792) | ACCEPT |
| Groq `openai/gpt-oss-20b` | `stage2tierBconf-battery-raw-groq.json` (ok:true wallMs 4486) | ACCEPT |

## Adjudication (recomputed)

**Leg3 sole Fatal (Gate 1 ≥18 "wall") — REJECTED, arithmetic inversion.** Leg3 computed expected ineligible = 6 × 0.77, treating the **eligibility** rate (10/13 = 0.77, from calibration) as an ineligibility rate. Correct: expected eligible = 7 + 7 + 6×(10/13) = 18.62/20 (FAILures only from ineligible seeds, FULL-B perfect on eligible in calibration). P(FULL-B ≥18) = P(WRONG ineligible ≤2) = P(Binom(6, 3/13) ≤ 2) ≈ 0.86 (Groq exact: 0.279+0.373+0.208 = 0.860; Gemini's binomial approx 0.825 close). Gate 1 is attainable with high probability under calibration rates — stringent (as designed, Tier A precedent ≥18/20), not a wall. Leg3's remaining findings verified correct by Leg3 itself: O1 valid (P(≥2 rescues)≈0.78–0.83; k≥6 needed for p<.05), bands verified, gate 4 valid.

**Gemini (b) min-p table — method corrected, conclusion stands.** Gemini computed binomial CDFs over n=7 trials instead of the sign-flip over k nonzero diffs. Correct sign-flip minima (all same-signed): k=2 → 2/4 = 0.5; k=3 → 2/8 = 0.25; k=5 → 2/32 = 0.0625; k=6 → 2/64 = 0.03125. O1 resolution unchanged: expected k≈2–3 ⇒ gated p<.05 unattainable in expectation; count gate +2 carries the claim (P≈0.78). Gemini (a) P≈0.825, (c) bands exact-verified, (d) feasible — accepted.

**Groq:** all recomputations correct (gate-1 P≈0.86 via exact Binom(6,0.77) tail, O1 P≈0.78, bands, gate 4 expected counts 18.62 vs 18/16.5/14.5). ACCEPT stands.

**Leg1:** FAITHFUL, no discrepancies vs calibration facts.

## Disposition

**0 spec changes.** Draft as filed proceeds to countersign (under owner finish-the-chain order). Election COMPLETE 4/4. Driver conf-mode completion + parse-check next, then FIRE ×2 under the same order.
