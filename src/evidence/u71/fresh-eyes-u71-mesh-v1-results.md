# Fresh-eyes U71-MESH v1.0 barrage results (2026-11-28)

Round: 4 STANDS (r1, r3, r7, r9) / 6 NEEDS-PATCH on v1.0 (r1..r10 in mesh-battery/).

## ACCEPTED (patch into v1.1 — hardening inside scope)
- A1 identity metric (r2, r4, r5, r8, r9, r10 + STANDS-side falsifiers r1, r3, r9): T19c = SHA-256 of canonical serialization, EXACT match, no epsilon (same-machine, same-dtype round-trip — epsilon would be the fudge). M1 sets non-degeneracy floors (edge-count + distinct-values minimums); smoke artifacts must be structured (real F10 readouts / real repo fixtures — hand-built trivial graphs forbidden). Answers the null-graph/zero-tensor pass directly.

## REJECTED (with derivation)
- R1 r6 frozen-inconsistency (SHA/spec HALT vs execution): reviewer error — spec-before-code IS the control; execution consumes the frozen spec, it does not renegotiate it.
- R2 noise-control-as-gate (r2, r4, r8, r10 falsifiers: passes-on-noise = pipe): scope expansion — knowledge-vs-bytes is the v1.1 question by design; v1.0 scope is openly transport (a pipe-proof that earns the right to ask about knowledge). Stated, not hidden.

## Score
1 accept / 2 rejects. Convergent thrust (identity) was real and is now checkable. Patch once -> v1.1. Next: re-close 4 fresh on v1.1.
