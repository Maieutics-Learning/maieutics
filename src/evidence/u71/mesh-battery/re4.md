# MESH re-close re4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c's reliance on canonical serialization is a fragile proxy for state-consistency; any shift in the underlying serialization library or memory-alignment across the same-machine boundary breaks the hash without a state change.

2. **The Hole**: Lack of a verifiable handshake for the "bidirectional" transport. You've defined the data-integrity check (T19c) but not the transport-layer acknowledgment. Without a sequence-numbered handshake, you cannot distinguish a "frozen-inconsistency" from a silent packet drop in the real-Monty interface.
