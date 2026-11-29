# MESH re-close re1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. T19c SHA-256 parity is a brittle proxy for state synchronization; it ignores endianness/padding drift across heterogeneous CPU architectures if "same-machine" is ever violated.

2. **The "Frozen-Inconsistency" Paradox**: You've codified the spec as the control while the patch acknowledges a "frozen-inconsistency" error. If the spec is the ground truth but the implementation is inconsistent with it, the "exact match" SHA-256 simply certifies that the code is consistently wrong. There is no mechanism for state recovery or drift correction beyond a hard block.
