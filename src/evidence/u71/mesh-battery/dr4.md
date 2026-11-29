# MESH delta dr4 (verbatim, 2026-11-28)

1. **Verdict**: NEEDS-PATCH. T19e determinism is a fragile bandage; relying on numpy version/platform strings for hash-stability is a known failure mode for floating-point drift across architectures.

2. **Hole**: Floor anchoring is a post-hoc filter, not a structural constraint. If `edge-count + distinct-values` is computed *after* artifact construction but *before* hashing, you have a race condition where malformed artifacts occupy memory/bandwidth before rejection. The handshake kills silent-drops but ignores replay attacks; `[seq:u64]` lacks a cryptographic nonce or timestamp, making the "verified tags" trivial to spoof via packet capture.
