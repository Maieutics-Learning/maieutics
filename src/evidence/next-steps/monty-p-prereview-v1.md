# Pre-review twin: P v1.1 + P battery v1.1 (2026-12-10, 3x fresh-eyes + 3x gemini)

## P prereg reviews
- FE1 LICENSE-AS-PATCHED: selection-bias/leakage (filter shares >128 sensor with audit). Cheapest fix blind-split. Ruling PARTIAL: adopted as P1 calibration-split (rule fixed on calibration half, verdict on eval half).
- FE2 LICENSE-AS-PATCHED: circularity (detector strips before R check). Cheapest fix post-hoc audit log. Ruling PARTIAL: adopted as P2 raw-buffer read-only + both tallies (raw arm already present; made explicit).
- Gemini REJECT: byte-wrap vs detector-corruption conflation; u16-accumulator fix; modal VOID-confirmed by starvation. Ruling: REJECT overruled with reason (starvation priced in ladder as INCONCLUSIVE; u16 queued as P-alt, not a patch — different family, breaks comparability).
- Result: P LICENSED v1.1 (P1+P2 patched). P-alt queued.

## Battery reviews
- FE-b1 NEEDS-PATCH: B2 wording garbled by reviewer (rejected), B3 metric pointer (adopted as clarification), B5 equivalence-vs-null (noted future, not blocker), timestamps (rejected).
- FE-b2 NEEDS-PATCH: B1/B2 implementable; B3 pointer (adopted); B4 logic-loop (reviewer misread, rejected with reason); strip-fraction definition (adopted); fabrication check (covered at close-out).
- Gemini NEEDS-PATCH: N/test explicit (adopted), B3 timeframes (N/A in-kernel, metric made explicit), B5 Fisher-impossible (GENUINE CATCH, corrected to Newcombe difference), VOID-analysis wording (adopted), hash binding (rejected), split-leakage recipe (adopted as seeded parity).
- Result: battery IMPLEMENTABLE-as-patched v1.1 (all-clarification patch, no structural change).

Score: 6/6 on-brief. Adoptions: P1, P2, battery a-e. Rejects with reason logged. No new licenses beyond P v1.1 + battery v1.1 as designs.
