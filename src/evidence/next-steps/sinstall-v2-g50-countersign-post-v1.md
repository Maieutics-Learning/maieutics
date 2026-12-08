# Post-review CHALLENGE on S-install v2 g50 (single, 2026-12-08)

## Raw reply (verbatim)

DISSENT.

The kernel claims V2-REPRODUCED, but the measured `sine_orig` (24-54 dots) contradicts the design requirement (0 dots). A non-zero value in the U band is a fundamental deviation from the v1.2 filed numbers, not a cosmetic variance. Furthermore, the `rampflat` overlap=0 indicates a disjoint failure to bridge the calibration arm, rendering the "linear" claim unsupported. The filed verdict ignores a critical gate failure by absorbing a quantitative mismatch into a qualitative "reproduced" status.

S-install v2 g50 is VOID.

## Adjudication: DISSENT REJECTED with reason → CONFIRM

1. **sine_orig is SUPPOSED to be non-zero.** Filed gate (fire-request +
   prereg): "U 0 dots, sine-orig wraps+roster". sine_orig is the wrapped
   original sine — the diagnosis says it installs via %256 wrap artifacts,
   so 24–54 dots + roster TRUE is the predicted reproduction, not a
   deviation. The reviewer mislabels sine_orig "the U band"; the U bands
   are U_old/U_matched, both 0×12 as required. Objection inverts the design.
2. **overlap=0 is the PASSING disjointness proof.** Prereg requires rampflat
   trains disjoint from sine trains (fail-closed); overlap=0 is that check
   holding. The reviewer reads a passing guard as "failure to bridge" —
   there is no bridging requirement in the design; the calibration arm is a
   context readout (noise-driven install expected at all gates, filed), not
   a bridge. Objection invents a requirement.
3. No numbers challenged; both objections are design-misreadings. V2-REPRODUCED
   stands. Fix arms g10+g05 fire under the filed condition (met).
