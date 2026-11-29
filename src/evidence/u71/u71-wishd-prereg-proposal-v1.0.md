# U71-WISH-D prereg PROPOSAL v1.0 (what+where diagnostic: mode + locus on 4-way battery, NOT licensed — needs battery + re-close + confirm + fresh countersign)

Track: diagnostic-upgrade on filed stub stack (no full-Monty compute). Base: filed artifacts + repo SHA + NEW filed readout/mode/locus rules + thresholds (no gradients).

## Diagnosis
THAT works (FLAG 12/12); WHAT/WHERE missing. WISH-C proved the cost: pair-means assumed mixture@(0,1)/2, truth is mixture@near-4; no readout named the locus, so the repair aimed at the wrong place. A diagnostic that cannot separate novel vs mixture vs sick vs mislocated — and cannot name the locus — cannot direct a repair.

## Change (each gated)
- **S0 frozen (HALT):** SHA a82d8a08; artifacts read-only; CPU-only + 4-way battery rules (clean/sick/novel/mixture, kinds above) + FAR/GAIN derivation (from base distribution: FAR = max clean-held min-dist x margin filed; GAIN = min clean pair-gain x margin filed; computed in S1 from filed ledgers, frozen, never re-tuned).
- **S1 readout + rules + thresholds + spec filed BEFORE code (HALT, air-gap carried):** redacted readout JSON; FRESH translator per battery-kind; grep + process-table proof (T25e). Code may not predate S1.
- **S2 battery (CPU, descriptive):** healthy gate clean-only + 12 clean + 12 sick (TWINS subset filed) + 6 novel + 12 Q. Per query: readout + mode + locus. Verdicts: D-MODE-ACC per kind + pooled (bars: clean>=11/12, sick>=11/12, novel>=5/6, mixture>=9/12 naming mixture with locus-4 note) + D-LOCUS (clean>=11/12, sick row>=10/12, novel none-near>=5/6, mixture pair-{0,1}-top2 AND singleton-4 >=9/12) + D-USEFUL (Q mixture@4 named >=9/12). Filed verbatim either way; no tuning.
- **S3 gates (HALT):** T25a SHA; T25b S1 predates code; T25c float32 canon; T25d CPU-only + no-gradients (least-squares closed-form allowed, no optimizer); T25e air-gap. Fail = HALT.

## Design
One schema + one prompt + 42 queries + gates. No training. Priced residuals: n thin per kind (mechanism probe, exact binomial reported); FAR/GAIN from base distribution (derivation filed, not tuned); mislocated as subtype of mixture (double-count priced: mixture-super + locus-sub); gene-means are input-space reads (no prototype leak). Firewall as premise.

## Outcomes / Provenance
- D-MODE-ACC + D-LOCUS + D-USEFUL or BLOCKED-{HEALTH,BASE,THRESH,HARM}.
- Licenses ONLY one locus-directed head repair; nothing else. New files under src/evidence/u71[.wishd-battery]/kag/. No repo/prior edits.

Next (nothing licensed): v1.0 battery -> re-close -> confirm -> countersign (S1+S2) -> execute (CPU, 0 GPU) -> closeout. NO compute until countersign.
