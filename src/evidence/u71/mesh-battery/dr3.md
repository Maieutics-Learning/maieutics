# MESH delta dr3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Determinism record is a logging exercise; without an enforced seed/op-registry lock, "rerun must reproduce" is a post-hoc check, not a guarantee.

2. **Hole:** The "floors" logic creates a vulnerability to adversarial under-filling. If the edge-count/distinct-value ratio is the sole filter, a malicious actor can craft sparse, high-entropy artifacts that satisfy the 10% threshold while remaining computationally trivial or semantically void, bypassing the "construction failure" check. Handshake payload lacks a nonce/timestamp, leaving it open to replay attacks regardless of tag verification.
