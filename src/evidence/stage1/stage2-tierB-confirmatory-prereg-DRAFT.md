# Stage 2 Tier B — CONFIRMATORY prereg DRAFT (2026-12-21, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT for owner review → battery. Nothing countersigned, nothing run, seeds unscored.** Filed on Tier B calibration PASS (`stage2-tierB-closeout.md`, hash `3cc6b791`). Same episode, mesostructure, picker (ladder 30), arms and FULL-B decide rule as countersigned v1.2 calibration (`stage2-tierB-countersign.md`), fresh confirmatory seeds. Driver conf mode not yet implemented (completes at countersign stage per chain).

## Claim

FULL-B lineage classification (NEW vs KNOWN-TENSION × persists × crossFrac≥0.5) confirms on fresh seeds at all-rooms scope: calibration FULL-B 37/40 (37/37 eligible), +5 over TIERA control from NOISE rescues, EF WRONG 0/10 signature.

## Seeds & rotation

Confirmatory block **42001–42020** (reserved, unscored). Rotation seedIdx%3: NOISE 7, CHANGE 7, WRONG 6.

## Gates (conjunctive; O1 resolved below)

1. FULL-B decision-correct ≥18/20.
2. NOISE subset FULL-B ≥6/7.
3. CHANGE+WRONG subset FULL-B ≥11/13.
4. FULL-B ≥ TIERA+2 AND ≥ EF+3 AND ≥ INCORRECT+3 (counts).
5. **O1 resolution (predeclared fallback from calib draft):** exact sign-flip FULL-B−TIERA is **reported descriptive, not gated**. Reason with numbers: diffs occur only as NOISE rescues; conf NOISE subset = 7 seeds, calib rescue rate 5/14 ≈ 0.36 → expected k≈2–3 nonzero diffs → attainable min two-sided p ≥ 0.25; p<.05 requires k≥6 rescues (near-maximal tail). Gate 4's count form (≥+2 rescues) carries the same claim at attainable resolution: P(≥2 rescues | rate 0.36, n=7) ≈ 0.78 under calibration rate.
6. Donor validity bands (99% normal-approx at n=20, frozen from calib rates): TIERA p̂0.800 → [0.570, 1.000]; EF p̂0.675 → [0.405, 0.945]; INCORRECT p̂0.575 → [0.290, 0.860]. Outside any band ⇒ validity void.
7. Twin-graph identity check (bijection + neighbourhood preservation, twinAdjHash recorded), as Tier A v2 conf.

Eligibility: picker ladder 30 as calibration; ineligible = incorrect all arms (reason-coded); no void clause. Eligibility fraction reported.

## Chain

Owner review → battery (Leg1/Leg3/Gemini/Groq — Gemini: probe multiple model ids per agents-augment lesson; raws verbatim) → countersign (+election) → driver conf-mode completion + parse-check NOT run → separate FIRE order → ×2 bit-identical → ledger `stage2-tierB-confirmatory.json` + closeout. PASS ⇒ Tier B claim established at all-rooms scope; Tier C (multi-label membership variant) drafted next per owner sequence. FAIL/STOP ⇒ Tier B rests at calibration PASS; Tier A v2 clean-room PASS remains standing Stage 2 result.
