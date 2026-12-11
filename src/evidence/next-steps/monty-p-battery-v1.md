# P battery v1.0 — PROPOSED (2026-12-10; pre-review + owner countersign required before any fire)

Carried from g25 battery (same kernel family): B1 report completeness (raw + filtered tallies, wrapdot counts, retained n per arm, else VOID) / B2 raw replication R>=10 AND S<=2 (reads RAW tally only per P2; else VOID) / B3 WITHHELD silence (else VOID leak) / B4 construction (wrapdot in wrap-free-certified band = VOID-construction).

NEW B5 calibration-split neutrality: strip fractions calibration-half vs eval-half must agree within Fisher-exact 95 pct CI including 0 (else the strip interacts with the split = VOID-analysis). Verdict reads eval-half filtered tally only.

Gates: any battery fail = no P verdict, filed as battery-fail. Version-bound v1.0 + P v1.1 (new kernel = new version). Fire needs owner battery-countersign + per-kernel order + waiver.

## v1.1 clarifications (adjudicated 2026-12-10 from battery pre-review: 3x NEEDS-PATCH-ruled-to-clarifications)
- N=12 trials explicit; CIs Newcombe two-sided (gameplan convention). B2 reads RAW tally only.
- B3 metric explicit: WITHHELD readout must sit at null/random level (rel_B2 carried).
- B5 statistic corrected (genuine catch): Newcombe DIFFERENCE CI includes 0 (not Fisher odds-ratio CI). Strip fraction = stripped/(stripped+retained) from exact integer counts, reported per half.
- Split recipe explicit: teach windows split by seeded parity of window index (seed filed in-kernel); strip rule fixed before eval-half read; B5 itself is the leakage check.
- VOID-analysis wording: battery-fail filed with B5 named (a no-verdict filing, consistent with global rule). Raw buffer read-only per P2.
- Rejected with reason: crypto-hash binding (version+byte-size binding is established practice), timestamp cross-checks (binding is by version, not time), B4 logic-loop (reviewer misread: hit in certified wrap-free band falsifies the construction claim — that IS the check), fabrication cross-check beyond probe re-derivation (covered at close-out).
- Status: battery IMPLEMENTABLE-as-patched v1.1 (design). Fire needs owner battery-countersign + per-kernel order + waiver.
