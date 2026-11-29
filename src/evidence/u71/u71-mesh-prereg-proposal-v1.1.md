# U71-MESH prereg PROPOSAL v1.1 (PATCHED per barrage; NOT licensed except under owner precountersign 2026-11-28)

Track: bidirectional our-net <-> real-Monty interface, feasibility only. Base: repo at filed SHA (read-only) + filed F10 vote ledger (read-only).

## Diagnosis
One-way borrowing failed both ways: our Monty-analogy arm (U71-1 M) failed train + held, and the real repo works only in its own world (K2b green, K3 forced-to-use). There is no plank between them — no format in which our net's knowledge is Monty-readable, nor Monty's knowledge our-net-queryable. MESH asks only whether a plank EXISTS (bytes round-trip with checkable identity), before anyone asks whether knowledge crosses it (v1.2).

## Change (interface + smoke, each gated)
- **M0 sides frozen (HALT):** repo SHA == a82d8a08 (T19a); our-side artifact = filed F10 ledger recomputed-to-identity (D0-style) or one named fresh smoke net (stated). Fail = HALT.
- **M1 format spec filed BEFORE code (T19b HALT):** exact UP object (our probe/gap readouts -> NumpyGraph nodes/edges layout, dtype + shape filed) and DOWN object (Monty graph -> fixed-length query vector our net consumes); byte-level, no hand-waving. Code may not predate the spec (filed hashes). The spec sets NON-DEGENERACY FLOORS (minimum edge-count + minimum distinct values — null graphs and constant tensors cannot pass by construction).
- **M2 UP smoke (one, CPU):** export our-side readout into the UP format; Monty-side graph constructor ingests it; require SHA-256 identity of canonical serialization, EXACT match (T19c — no epsilon). Fail = BLOCKED-UP.
- **M3 DOWN smoke (one, CPU):** build one Monty graph from repo test fixtures (no Habitat); export the DOWN vector; our-side consumer reads it; require SHA-256 identity, EXACT match (T19c). Fail = BLOCKED-DOWN.
- **T19 gates (HALT):** T19a SHA-identity; T19b spec-before-code; T19c hash-identity (exact); T19d CPU-only (grep: no Habitat/MuJoCo import). Fail = HALT.

## Design
Two one-shot smokes + identity gates. No training, no evals, no statistics (n=1 each direction, stated). Firewall: Monty numbers never enter bench ledgers; frozen bars don't transfer; F10/U71/KAG verdicts immutable; the feasibility verdict moves nothing except licensing v1.2. Smoke artifacts must be structured (real F10 readouts / real repo fixtures).

## Outcomes (FIREWALL)
- MESH-OPEN (both directions byte-identical round-trip) or BLOCKED-{UP,DOWN,BOTH} with named blocker.
- OPEN licenses a v1.2 content-fidelity wave (needs filed weights + own prereg + battery + countersign); anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: mesh spec + interface code + smokes + closeout under src/evidence/u71/. No repo edits, no ledger edits, no weight claims.

Next (licensed ONLY under precountersign of exact v1.1): re-close -> confirm -> execute -> closeout. NO compute until re-close+confirm pass.
