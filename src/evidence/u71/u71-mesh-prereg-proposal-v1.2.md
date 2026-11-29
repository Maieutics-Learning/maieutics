# U71-MESH prereg PROPOSAL v1.2 (PATCHED per re-close; licensed ONLY under owner precountersign 2026-11-28)

Track: bidirectional our-net <-> real-Monty interface, feasibility only, anchored. Base: filed SHA repo + filed F10 ledger, both read-only.

## Change vs v1.1 (hardening only, no scope change)
- **M1 anchored floors:** edge-count floor = 10% of filed UP-artifact edge count; distinct-values floor = 10% of filed artifact distinct count (same for DOWN vs fixture stats). Floors computed from filed numbers IN the spec — no magic constants. Smoke artifacts below floors are rejected pre-hash (construction failure, not verdict).
- **Handshake tags:** payload = [seq:u64][dir:UP/DOWN][body]; T19c verifies tags pre-hash, then SHA-256 exact on canonical bytes (fixed dtype, C-order, no pickled objects; numpy version + platform filed). Kills silent-drop and encoding-drift classes inside one machine.
- **T19e determinism record (HALT):** spec files env (numpy/platform) + canonical form; smoke rerun must reproduce hash or HALT (drift = finding about the environment, filed, not a pass).

## Design
Two one-shot smokes + identity gates, same as v1.1. n=1 each direction, stated. Firewall unchanged: Monty numbers never enter bench ledgers; bars don't transfer; prior verdicts immutable; OPEN licenses v1.3 only.

## Outcomes (FIREWALL)
- MESH-OPEN / BLOCKED-{UP,DOWN,BOTH} with named blocker (+ determinism record). Neither moves any prior verdict.

## Provenance
New files: anchored spec + interface code + smokes + closeout under src/evidence/u71/. No repo/ledger edits.

Next (licensed ONLY under precountersign of exact v1.2): delta battery -> confirm -> execute -> closeout. NO compute until delta+confirm pass.
