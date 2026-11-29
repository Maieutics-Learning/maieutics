# U71-WISH-D prereg PROPOSAL v1.2 (ONE-LINE derivation fix, NOT licensed — needs delta battery + confirm + fresh countersign)

Track: diagnostic-upgrade, full-Monty-ready (no full-Monty compute). Base: v1.1 + execution receipt 148230604.

## Diagnosis
v1.1 execution HALTED correctly at its own threshold gate: GAIN = 1.2 x max(clean pair-gain) = -0.3338 < max (-0.278) because pair-gain is non-positive on clean by construction. Multiplicative margin on a negative quantity inverts an upper-ceiling bound. No battery data involved (thresholds precede evaluation; zero queries scored).

## Change (v1.2, each gated)
- **S0 frozen (HALT):** SHA a82d8a08; v1.1 artifacts read-only; CPU-only + 4-way rules + FAR (unchanged) + GAIN = max(clean pair-gain) + sG (one-sided ceiling + guard; kernel v2 two-line change, v1 retained).
- **S1 (filed, unchanged + this delta):** spec v1.1 + delta note v1.2 BEFORE code. Kernel v2 may not predate S1.
- **S2 battery (CPU, descriptive):** gate clean-only + 42 queries, identical otherwise. Bars unchanged; references descriptive. Filed verbatim.
- **S3 gates (HALT):** T25a-e, with T25 gate FAR>0 finite + GAIN finite (non-negativity dropped, reason filed). Fail = HALT.

## Design
One schema + one prompt set + 42 queries + gates. No training. Fix follows from the gain definition (verifiable without running); no battery outcomes used; sensitivity +-sigma still explores both sides.

## Outcomes / Provenance
- D-MODE-ACC + D-LOCUS + D-USEFUL (+ references) or BLOCKED.
- Licenses ONLY locus-directed repair. New files under src/evidence/u71[.wishd-battery]/kag/. No repo/prior edits.

Next (nothing licensed): v1.2 delta battery -> confirm -> countersign (S1+S2) -> execute (CPU, 0 GPU) -> closeout. NO compute until countersign.
