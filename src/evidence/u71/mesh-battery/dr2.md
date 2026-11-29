# MESH delta dr2 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. Handshake lacks an explicit nonce/timestamp in payload, leaving the sequence number vulnerable to replay attacks across session resets.

2. **Hardest Hole:** The "floors" mechanism is a fragile heuristic. Using a percentage of filed artifact stats (10%) as a dynamic floor introduces non-deterministic rejection thresholds; if the artifact set size fluctuates, a valid artifact may be rejected simply because the aggregate set is too small. This couples individual artifact validity to global set cardinality - a fundamental architectural flaw.
