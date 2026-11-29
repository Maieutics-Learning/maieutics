# MESH delta dr1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. Handshake verification occurs *pre-hash*, creating a race condition between tag validation and payload integrity.

2. **Hardest Hole**: The "floors" logic is a naive heuristic. Using a 10% artifact stat floor for construction failure is an arbitrary threshold that doesn't account for legitimate sparse-data distributions. If the "distinct-values" count is low due to the nature of the dataset rather than a corruption event, you are discarding valid samples. Additionally, the handshake lacks a nonce/timestamp; `[seq:u64]` prevents simple replay but doesn't stop coordinated session hijacking if the sequence is predictable.
