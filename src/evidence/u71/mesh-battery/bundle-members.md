# Archival bundle: src/evidence/u71/mesh-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-v13.md bytes=57 sha1=1498aa1a3e953818a1d871495d3a035ed603844e
# - dc2-v13.md bytes=57 sha1=c302457dc32026186ff792ec19ec4e65ceb540dd
# - dr1-v13.md bytes=450 sha1=95b237aa233e26a3a3cf20a0eb370f047214c990
# - dr1.md bytes=688 sha1=370c265a6119c6aa59288209ad8de111c16338aa
# - dr2-v13.md bytes=370 sha1=e9480ca56ba1d7b3d142f721fae0d72b5985a4a4
# - dr2.md bytes=615 sha1=82e69690c3330ccf53dc1e2e1704094e607143ff
# - dr3-v13.md bytes=430 sha1=6ef8c6e0e230afaf6d8fc7515727fd5ea6aa563a
# - dr3.md bytes=658 sha1=5dc45e26234fc1afc92a824d813db59666e5f5fc
# - dr4-v13.md bytes=366 sha1=a133b41f5ec1524806235aff4daf49c9a8aa0249
# - dr4.md bytes=693 sha1=1841045bbc5075d239d6fce5a4c5ac1417b5048e
# - r1.md bytes=669 sha1=d08f9407df8b0f8d72eff1b1fba0e459d805e209
# - r10.md bytes=540 sha1=003c6136766d3907e24459252f6bc7a98294cf44
# - r2.md bytes=554 sha1=98d4ace098f0ac296aab0b045e1aec50a85bbdcf
# - r3.md bytes=572 sha1=a51d1b810e56065ac78672c16deb759f26c928a9
# - r4.md bytes=531 sha1=c58f1e3925f368b7fb7ea180eddcf141983f74ee
# - r5.md bytes=592 sha1=dcbb31fcd657695bb3bd0cc313e35d2ab0abd528
# - r6.md bytes=502 sha1=3c95b3e5293c6e26e45a3fa68db37234fa08ca48
# - r7.md bytes=582 sha1=5d4049720c6bb3e0a39dbc5d300bac8a8876c41a
# - r8.md bytes=596 sha1=27a0faebb821c6b36a65cdc557bbbaf70e2d154e
# - r9.md bytes=563 sha1=9a1861f5c8a716bf8b77ab2072781a22568c1aef
# - re1.md bytes=628 sha1=dbbf1b3429e6d7215c56f5dcab15004d73563955
# - re2.md bytes=588 sha1=4df2ba148bc0f255a10f3e120b4f6c3a64612f30
# - re3.md bytes=568 sha1=92e4adc7341c56b442d8de4a3196a5834d6e79ec
# - re4.md bytes=609 sha1=dcb4a876466c70c0b32b73d45a6690784b7f2db1
# Count: 24

@@@BEGIN FILE dc1-v13.md bytes=57 sha1=1498aa1a3e953818a1d871495d3a035ed603844e @@@
# MESH v1.3 confirm dc1 (verbatim, 2026-11-28)

CONFIRM.
@@@END FILE dc1-v13.md @@@

@@@BEGIN FILE dc2-v13.md bytes=57 sha1=c302457dc32026186ff792ec19ec4e65ceb540dd @@@
# MESH v1.3 confirm dc2 (verbatim, 2026-11-28)

CONFIRM.
@@@END FILE dc2-v13.md @@@

@@@BEGIN FILE dr1-v13.md bytes=450 sha1=95b237aa233e26a3a3cf20a0eb370f047214c990 @@@
# MESH v1.3 delta dr1 (verbatim, 2026-11-28)

1. **Verdict:** STANDS. Corrections address systemic mismatch via repo-ground-truth alignment rather than arbitrary value shifting.

2. **Tuning-to-pass:** No. Edge count (60) is derived from the repo's functional logic (`get_correct_k_n`) at a specific SHA, and column ordering is mapped to the repo's graph object. Both are pre-registered architectural constraints, not post-hoc hyperparameter tuning.
@@@END FILE dr1-v13.md @@@

@@@BEGIN FILE dr1.md bytes=688 sha1=370c265a6119c6aa59288209ad8de111c16338aa @@@
# MESH delta dr1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. Handshake verification occurs *pre-hash*, creating a race condition between tag validation and payload integrity.

2. **Hardest Hole**: The "floors" logic is a naive heuristic. Using a 10% artifact stat floor for construction failure is an arbitrary threshold that doesn't account for legitimate sparse-data distributions. If the "distinct-values" count is low due to the nature of the dataset rather than a corruption event, you are discarding valid samples. Additionally, the handshake lacks a nonce/timestamp; `[seq:u64]` prevents simple replay but doesn't stop coordinated session hijacking if the sequence is predictable.
@@@END FILE dr1.md @@@

@@@BEGIN FILE dr2-v13.md bytes=370 sha1=e9480ca56ba1d7b3d142f721fae0d72b5985a4a4 @@@
# MESH v1.3 delta dr2 (verbatim, 2026-11-28)

1. **Verdict**: STANDS. Logic is consistent with repository ground truth.

2. **Tuning-to-pass**: No. Correction (1) is a derived constant from a specific commit SHA via `get_correct_k_n`; Correction (2) is a structural alignment to the repo's `feature_mapping` object. Both are external anchors, not hyperparameter tuning.
@@@END FILE dr2-v13.md @@@

@@@BEGIN FILE dr2.md bytes=615 sha1=82e69690c3330ccf53dc1e2e1704094e607143ff @@@
# MESH delta dr2 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. Handshake lacks an explicit nonce/timestamp in payload, leaving the sequence number vulnerable to replay attacks across session resets.

2. **Hardest Hole:** The "floors" mechanism is a fragile heuristic. Using a percentage of filed artifact stats (10%) as a dynamic floor introduces non-deterministic rejection thresholds; if the artifact set size fluctuates, a valid artifact may be rejected simply because the aggregate set is too small. This couples individual artifact validity to global set cardinality - a fundamental architectural flaw.
@@@END FILE dr2.md @@@

@@@BEGIN FILE dr3-v13.md bytes=430 sha1=6ef8c6e0e230afaf6d8fc7515727fd5ea6aa563a @@@
# MESH v1.3 delta dr3 (verbatim, 2026-11-28)

1. **Verdict**: STANDS.
2. **Tuning Analysis**: No. Correction (1) is a programmatic derivation via `get_correct_k_n` linked to a specific SHA, shifting the source from observed output to repo logic. Correction (2) is a structural alignment with the graph object's feature mapping. Both are repo-derived and verifiable via the referenced SHA; no epsilon or heuristic tuning detected.
@@@END FILE dr3-v13.md @@@

@@@BEGIN FILE dr3.md bytes=658 sha1=5dc45e26234fc1afc92a824d813db59666e5f5fc @@@
# MESH delta dr3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Determinism record is a logging exercise; without an enforced seed/op-registry lock, "rerun must reproduce" is a post-hoc check, not a guarantee.

2. **Hole:** The "floors" logic creates a vulnerability to adversarial under-filling. If the edge-count/distinct-value ratio is the sole filter, a malicious actor can craft sparse, high-entropy artifacts that satisfy the 10% threshold while remaining computationally trivial or semantically void, bypassing the "construction failure" check. Handshake payload lacks a nonce/timestamp, leaving it open to replay attacks regardless of tag verification.
@@@END FILE dr3.md @@@

@@@BEGIN FILE dr4-v13.md bytes=366 sha1=a133b41f5ec1524806235aff4daf49c9a8aa0249 @@@
# MESH v1.3 delta dr4 (verbatim, 2026-11-28)

1. **Verdict**: STANDS. Logic for $k=3$ is grounded in repo SHA; column ordering now aligns with feature_mapping.
2. **Tuning-to-pass**: No. Corrections are derived from repo-defined ground truth (get_correct_k_n and graph object) rather than iterative fitting to observed results. Validated against pre-registered SHA.
@@@END FILE dr4-v13.md @@@

@@@BEGIN FILE dr4.md bytes=693 sha1=1841045bbc5075d239d6fce5a4c5ac1417b5048e @@@
# MESH delta dr4 (verbatim, 2026-11-28)

1. **Verdict**: NEEDS-PATCH. T19e determinism is a fragile bandage; relying on numpy version/platform strings for hash-stability is a known failure mode for floating-point drift across architectures.

2. **Hole**: Floor anchoring is a post-hoc filter, not a structural constraint. If `edge-count + distinct-values` is computed *after* artifact construction but *before* hashing, you have a race condition where malformed artifacts occupy memory/bandwidth before rejection. The handshake kills silent-drops but ignores replay attacks; `[seq:u64]` lacks a cryptographic nonce or timestamp, making the "verified tags" trivial to spoof via packet capture.
@@@END FILE dr4.md @@@

@@@BEGIN FILE r1.md bytes=669 sha1=d08f9407df8b0f8d72eff1b1fba0e459d805e209 @@@
# MESH barrage r1 (verbatim, 2026-11-28)

1. **STANDS**. Scope is strictly limited to I/O format verification and identity mapping; no learning claims.

2. **Byte-level parity check vs. semantic mapping.** If `MESH-OPEN` is granted based on a round-trip identity test using a trivial identity matrix or null-op vector, you have verified a pipe, not an interface. To make a verdict interpretable, the "smoke" must utilize a non-trivial, structured graph object (T19c) where identity is verified across the `UP` and `DOWN` transforms. If the identity check passes on a zero-tensor or a single-scalar, the "plank" is a hallucination of connectivity without data fidelity.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=540 sha1=003c6136766d3907e24459252f6bc7a98294cf44 @@@
# MESH barrage r10 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal lacks a defined identity verification metric for M2/M3; "identity" is underspecified for graph objects (isomorphism vs. bitwise equality?).

2. **Falsifier**: A "poisoned" identity test where the Monty graph contains structurally valid but semantically random noise. If MESH-OPEN is granted despite the "knowledge" being random noise, the plank is merely a byte-pipe (serialization check) rather than a functional interface, rendering the "feasibility" claim vacuous.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=554 sha1=98d4ace098f0ac296aab0b045e1aec50a85bbdcf @@@
# MESH barrage r2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: M2/M3 identity checks are underspecified; "identity" without a defined epsilon or checksum for floating-point graph readouts is ambiguous.

2. **Falsifier**: A "null-knowledge" permutation test. If MESH-OPEN is achieved using a randomized graph structure (preserving only node/edge counts and dtypes) and still passes the "identity" check, the interface is merely a byte-pipe, not a functional graph-transfer mechanism. This distinguishes structural connectivity from semantic data survival.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=572 sha1=a51d1b810e56065ac78672c16deb759f26c928a9 @@@
# MESH barrage r3 (verbatim, 2026-11-28)

1. **Verdict**: STANDS. Scope is strictly limited to format-level handshake (HALT/SHA) without claiming learning or content fidelity.

2. **Hardest Falsifier**: A-B-A Round-trip Identity Test. Export a non-zero tensor from the F10 ledger $\rightarrow$ Monty Graph $\rightarrow$ Re-export to our-net. If $\sum |x_{init} - x_{final}| > 0$ (zero-tolerance), the interface is a lossy translation, not a bidirectional plank. If it passes, you have proven byte-level transport, but still zero "knowledge" transfer per v1.0 constraints.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=531 sha1=c58f1e3925f368b7fb7ea180eddcf141983f74ee @@@
# MESH barrage r4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: M0/M1 lack a concrete definition of "identity" (bit-perfect vs. semantic). Without a defined epsilon or hash-match requirement for T19c, "identity" is an underspecified metric.

2. **Falsifier**: A "zero-information" transfer test. Replace the graph/ledger content with pseudo-random noise of identical shape/dtype. If the M2/M3 smoke tests still return "identity" and trigger MESH-OPEN, the interface is merely a pipe for bytes, not a carrier of structured knowledge.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=592 sha1=dcbb31fcd657695bb3bd0cc313e35d2ab0abd528 @@@
# MESH barrage r5 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal lacks a defined "identity" metric for M2/M3; "value identity" is ambiguous - must specify bit-perfect parity or a defined epsilon for $\mathbb{R}$ to avoid false-positive MESH-OPEN.

2. **Falsifier**: A "null-graph" round-trip. If MESH-OPEN is achieved using a graph with zero edges or constant-value nodes, you have verified a byte-pipe, not a structural interface. If identity holds for $\text{nodes} > 0$ but fails for $\text{nodes} = 0$, the "plank" is likely a hardcoded mapping rather than a generalized interface.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=502 sha1=3c95b3e5293c6e26e45a3fa68db37234fa08ca48 @@@
# MESH barrage r6 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: M0/M1 "frozen" state is logically inconsistent with M2/M3 execution; you cannot claim a HALT on SHA/Spec if the interface requires active ingestion/export logic not yet defined in the frozen state.

2. **Falsifier**: Byte-level identity check via XOR of the exported and ingested tensors. If `sum(Monty_ingest XOR Our_export) != 0`, the plank is a lossy transformation, rendering MESH-OPEN a failure of identity and the "format spec" moot.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=582 sha1=5d4049720c6bb3e0a39dbc5d300bac8a8876c41a @@@
# MESH barrage r7 (verbatim, 2026-11-28)

1. **Verdict: STANDS.** (Scope is strictly constrained to interface feasibility; zero learning claims prevent overreach).

2. **Falsifier:** A "bit-flip" or "noise-injection" test on the exported graph objects. If the round-trip identity holds only for perfectly aligned bytes but fails under minimal dtype-casting or precision shifts (e.g., float64 $\to$ float32), the MESH-OPEN verdict is uninterpretable. It would prove the "plank" is a fragile memory mirror rather than a functional interface capable of carrying usable graph topology.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=596 sha1=27a0faebb821c6b36a65cdc557bbbaf70e2d154e @@@
# MESH barrage r8 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: M2/M3 identity tests are underspecified; "identity" without a defined checksum or precision delta for float-based graph objects is unverifiable.

2. **Falsifier**: A "knowledge-blind" byte-swap. If MESH-OPEN is granted based on a successful round-trip of a randomly initialized graph (noise) rather than a structured tensor with semantic constraints, the verdict is a trivial transport test, not an interface feasibility proof. If the "identity" check passes for noise but fails for the F10 ledger, the plank is a pipe, not a bridge.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=563 sha1=9a1861f5c8a716bf8b77ab2072781a22568c1aef @@@
# MESH barrage r9 (verbatim, 2026-11-28)

1. **Verdict:** STANDS. (Scope is strictly limited to byte-level interface feasibility; zero learning or fidelity claims.)

2. **Falsifier:** A round-trip identity check where the `M2 UP` graph object maintains structural isomorphism (node/edge count) but the `M3 DOWN` vector fails a bit-perfect checksum against the source ledger. If the interface preserves "shape" but corrupts "value," the MESH-OPEN verdict is a false positive for data integrity, proving the plank carries empty shells rather than usable knowledge.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=628 sha1=dbbf1b3429e6d7215c56f5dcab15004d73563955 @@@
# MESH re-close re1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. T19c SHA-256 parity is a brittle proxy for state synchronization; it ignores endianness/padding drift across heterogeneous CPU architectures if "same-machine" is ever violated.

2. **The "Frozen-Inconsistency" Paradox**: You've codified the spec as the control while the patch acknowledges a "frozen-inconsistency" error. If the spec is the ground truth but the implementation is inconsistent with it, the "exact match" SHA-256 simply certifies that the code is consistently wrong. There is no mechanism for state recovery or drift correction beyond a hard block.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=588 sha1=4df2ba148bc0f255a10f3e120b4f6c3a64612f30 @@@
# MESH re-close re2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c SHA-256 canonicalization is a fragile proxy for state-consistency; it validates the *representation* of the object, not the *semantic* validity of the bidirectional interface.

2. **The Hole**: The "non-degeneracy floors" in M1 spec are arbitrary heuristics. Without a formal proof of convergence between the our-net serialization and the Monty interface, the "feasibility only" claim is a black box; you've gated against triviality (smoke artifacts) but not against systemic divergence during bidirectional transport.
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=568 sha1=92e4adc7341c56b442d8de4a3196a5834d6e79ec @@@
# MESH re-close re3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c's reliance on canonical serialization for SHA-256 is a fragile proxy for state-consistency; it validates the *string*, not the *semantic* object, inviting collision or encoding drift across different library versions.

2. **The Hole**: The "non-degeneracy floors" are arbitrary thresholds. Without a formal definition of the "structured-only smoke artifacts," the system cannot distinguish between a legitimate high-entropy signal and a high-entropy noise artifact that happens to exceed the floor.
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=609 sha1=dcb4a876466c70c0b32b73d45a6690784b7f2db1 @@@
# MESH re-close re4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: T19c's reliance on canonical serialization is a fragile proxy for state-consistency; any shift in the underlying serialization library or memory-alignment across the same-machine boundary breaks the hash without a state change.

2. **The Hole**: Lack of a verifiable handshake for the "bidirectional" transport. You've defined the data-integrity check (T19c) but not the transport-layer acknowledgment. Without a sequence-numbered handshake, you cannot distinguish a "frozen-inconsistency" from a silent packet drop in the real-Monty interface.
@@@END FILE re4.md @@@
