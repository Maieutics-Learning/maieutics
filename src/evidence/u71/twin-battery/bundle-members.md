# Archival bundle: src/evidence/u71/twin-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc2-utwin12 bytes=869 sha1=1b093023cf999b1d78c8ed3b3ff96f4072e46bf6
# - r10-utwin10 bytes=918 sha1=8fa3cfeadbc7f949f12276d63c484de1746fd7e9
# - r2-utwin10 bytes=802 sha1=6e8bde8e91d22c34d6da1923c61ccc710773d4e7
# - r3-utwin10 bytes=904 sha1=9c0698e2318a7d8be1e2074616a484a7c2ba6058
# - r4-utwin10 bytes=899 sha1=4de9618af968de154699ce82bb901d44fc00d9cc
# - r5-utwin10 bytes=775 sha1=738c8cc0d2c6cd3f9ffa4e0379c75373fa9cabf7
# - r6-utwin10 bytes=837 sha1=e67ab136d40798c02d39b1f270c0d80f0749edb0
# - r7-utwin10 bytes=873 sha1=592287fc812d8cf444907c670bf4640a18f896a8
# - r8-utwin10 bytes=881 sha1=97ffdf4aa062ac7f56a8e798c8a0f622ec3752de
# - r9-utwin10 bytes=857 sha1=478c79f38ca93d22dd4fd5676072a97162a7f668
# - re2-utwin11 bytes=945 sha1=4e2a1d91982b28c6ce58588bc2f9c10056e16905
# - re3-utwin11 bytes=957 sha1=10da378e021ff3c10d5e53bf110a2e72a74e770c
# - re4-utwin11 bytes=883 sha1=9bb849f31b9407eaf6f2c414539b867dd36c3c02
# Count: 13

@@@BEGIN FILE dc2-utwin12 bytes=869 sha1=1b093023cf999b1d78c8ed3b3ff96f4072e46bf6 @@@
1. **CONSISTENT.** The spec is internally coherent. Transitioning from pointer-match to hash-equality for physical restoration (v1.2) closes the circularity loophole. The W3 cold-isolation gate (static grep + ordering + ledger-only reads) is technically enforceable via code review and commit-hash locking. The handshake relies on discrete numeric agreements (hashes/labels), removing linguistic ambiguity.

2. **Hardest remaining point:** The "cold-diagnosis" verification. While the spec bans `build_model` and `GraphObjectModel` during diagnosis, ensuring the matrix arithmetic module doesn't implicitly rely on a pre-computed cache or hidden state from a previous boot requires a rigorous, zero-tolerance static analysis of the execution order and memory space. If the "filed JSON" is read into a shared memory space used by the graph, the isolation is compromised.
@@@END FILE dc2-utwin12 @@@

@@@BEGIN FILE r10-utwin10 bytes=918 sha1=8fa3cfeadbc7f949f12276d63c484de1746fd7e9 @@@
1. **Verdict: STANDS.** The proposal is technically rigorous, structurally sound, and successfully decouples the observer from the patient by enforcing a cold-diagnosis/boot sequence. The use of immutable SHAs, float32 canon, and numeric handshakes eliminates linguistic ambiguity and gradient leakage.

2. **Hardest Falsifier:** **Weight-to-Label Leakage.** If the "cold-diagnosis" (predicting the lied row from weights alone) relies on a heuristic that is also implicitly used by the `build_model` path to initialize the graph, the "offline" nature of the diagnosis is compromised. The verdict becomes uninterpretable if the cold-diagnosis is not a blind mathematical derivation from the matrix but a side-effect of the same logic used to boot the twin. If the diagnosis is merely a mirror of the boot-code, the "separation in time" is an illusion, and the handshake is just a self-consistent loop of the same error.
@@@END FILE r10-utwin10 @@@

@@@BEGIN FILE r2-utwin10 bytes=802 sha1=6e8bde8e91d22c34d6da1923c61ccc710773d4e7 @@@
1. **Verdict:** STANDS. The proposal is technically sound, structurally isolated, and avoids the observer-effect paradox of SELF-1 by enforcing a cold-diagnosis/boot sequence.

2. **Hardest Falsifier:** **Weight-to-Label Leakage.** If the "cold-diagnosis" relies on the same logic as the "boot-diagnosis," the handshake proves only that the `build_model` path is consistent, not that the diagnosis was "offline." To prevent this from being mere mimicry, the cold-diagnosis must be verified against a ground-truth lie-map *before* the twin is booted. If the twin's reported lie-row matches the filed lie but the internal weight-delta is absent or shifted, the TWIN-TALK verdict is uninterpretable—it proves the boot process is a puppet of the filed spec rather than a reflection of the frozen weights.
@@@END FILE r2-utwin10 @@@

@@@BEGIN FILE r3-utwin10 bytes=904 sha1=9c0698e2318a7d8be1e2074616a484a7c2ba6058 @@@
1. **Verdict: STANDS.** The protocol is structurally sound. It successfully decouples the observer from the patient by enforcing a "cold" diagnostic phase on frozen weights before instantiation, effectively bypassing the SELF-1 sensitivity paradox via temporal and state-based isolation.

2. **Hardest Falsifier:** **Cold-diagnosis leakage.** The verdict becomes uninterpretable if the "cold" diagnosis is not strictly performed on raw weight matrices via external arithmetic, but instead utilizes a hidden, lightweight "shadow-boot" or partial graph execution to derive the lie-row. If the diagnosis relies on any executable state rather than static weight-analysis, the "offline" claim is void, and the experiment collapses back into the entangled in-place paradox. Verification requires a bit-for-bit audit of the diagnostic tool to ensure zero calls to the `build_model` path prior to the boot phase.
@@@END FILE r3-utwin10 @@@

@@@BEGIN FILE r4-utwin10 bytes=899 sha1=4de9618af968de154699ce82bb901d44fc00d9cc @@@
1. **Verdict: STANDS.** The protocol is sufficiently restrictive. Use of read-only weights, frozen SHAs, and a numeric-only handshake eliminates gradient-leakage and behavioral drift. The "cold-diagnosis" phase effectively decouples the observer from the live graph.

2. **Hardest Falsifier:** *Weight-to-Label Leakage.* If the "cold-diagnosis" (weight arithmetic) is functionally identical to the "boot" (graph execution), the handshake is a tautology—not a verification of a distinct state. If a twin's weights are manipulated such that the offline hash matches but the booted graph produces a different label via an undocumented side-channel (e.g., shared memory or non-canonical float32 casting), the handshake becomes a mimicry of correctness. The verdict is uninterpretable if the cold-diagnosis can be "faked" by a boot-time correction loop, rendering the offline-twin distinction illusory.
@@@END FILE r4-utwin10 @@@

@@@BEGIN FILE r5-utwin10 bytes=775 sha1=738c8cc0d2c6cd3f9ffa4e0379c75373fa9cabf7 @@@
1. **Verdict: STANDS.** The proposal is technically sound, structurally isolated (CPU-only, no gradients), and avoids the SELF-1 observer-patient entanglement by enforcing a cold-diagnosis $\rightarrow$ boot sequence.

2. **Hardest Falsifier:** **Cold-Diagnosis Leakage.** If the "cold" diagnosis (predicting the lied row from weights) relies on any runtime artifacts or implicit graph construction rather than pure matrix arithmetic on frozen weights, the "offline" claim is void. If the twin cannot be diagnosed via a separate, non-booting process, the handshake is mere mimicry of a known state rather than an independent verification of a fix. The verdict is uninterpretable if the "cold" diagnosis is functionally identical to "booting" the model to see what it outputs.
@@@END FILE r5-utwin10 @@@

@@@BEGIN FILE r6-utwin10 bytes=837 sha1=e67ab136d40798c02d39b1f270c0d80f0749edb0 @@@
1. **Verdict: STANDS.** The protocol is sufficiently constrained via SHA-locking, CPU-only execution, and a strict "cold-diagnosis" firewall. By treating the model as a static weight matrix for diagnosis and a black box for the handshake, it avoids the observer-effect paradox of SELF-1.

2. **Hardest Falsifier:** **Weight-to-Label Leakage.** If the "cold-diagnosis" (predicting the lie from weights) relies on the same arithmetic used during the "boot" phase (e.g., a shared helper function for weight-indexing), the "offline" nature of the diagnosis is compromised. The verdict becomes uninterpretable if the twin's "handshake" is merely a reflection of the diagnosis logic rather than an emergent property of the booted graph. To prevent this, the cold-diag code must be logically and physically isolated from the `build_model` path.
@@@END FILE r6-utwin10 @@@

@@@BEGIN FILE r7-utwin10 bytes=873 sha1=592287fc812d8cf444907c670bf4640a18f896a8 @@@
1. **Verdict: STANDS.** The proposal is technically rigorous, structurally sound, and eliminates the observer-effect paradox of SELF-1 via offline serialization. The firewall between the original and the twin is absolute.

2. **Hardest Falsifier: Cold-Diagnosis Leakage.** The primary failure mode is a violation of the "cold" constraint. If the diagnosis logic relies on any side-effect of the `build_model` path or an implicit dependency on the boot sequence (rather than raw weight-matrix arithmetic), the "offline" claim is invalidated. A `TWIN-TALK` verdict becomes uninterpretable if the diagnosis is actually an in-place observation disguised as a cold read. To prevent this, the diagnosis must be performed on a raw JSON/binary blob of weights *before* the model object is instantiated in memory. If the diagnosis requires a live graph, the "offline" premise fails.
@@@END FILE r7-utwin10 @@@

@@@BEGIN FILE r8-utwin10 bytes=881 sha1=97ffdf4aa062ac7f56a8e798c8a0f622ec3752de @@@
1. **Verdict: STANDS.** The proposal is technically rigorous, properly gated, and maintains a strict firewall between the frozen original and the mutated twins. The "non-English" numeric handshake prevents linguistic leakage and restricts the scope to verifiable structural integrity.

2. **Hardest Falsifier:** **Cold-Diagnosis Leakage.** If the "cold" diagnosis of the lied row is performed using any logic that relies on the `build_model` path or live graph execution—rather than pure, static matrix arithmetic on the filed JSON weights—the separation of "offline" vs "boot" is invalidated. If the diagnosis requires booting the twin to see the label shift, the "cold" claim is a mimicry; the verdict becomes uninterpretable because the "diagnosis" was actually just a "boot test." The handshake would pass, but the structural claim of offline predictability would be false.
@@@END FILE r8-utwin10 @@@

@@@BEGIN FILE r9-utwin10 bytes=857 sha1=478c79f38ca93d22dd4fd5676072a97162a7f668 @@@
1. **Verdict: STANDS.** The proposal is technically sound, structurally isolated, and avoids the observer-effect paradox by shifting from in-place (SELF-1) to offline (TWIN-1) verification. The use of immutable hashes and a frozen ledger ensures no leakage into the original MOUTH-TRUTH state.

2. **Hardest Falsifier:** The "Cold-Diagnosis Leak." If the cold-diagnosis (predicting the lied row from weights alone) relies on any runtime artifacts or implicit graph-state rather than raw weight-matrix arithmetic, the handshake becomes a trivial tautology (mimicry). To prevent this, the diagnosis must be performed by a separate, stateless auditor that has no access to the boot sequence or the live graph. If the auditor cannot predict the lie without executing the twin, the "offline" claim is falsified, and the TWIN-TALK verdict becomes uninterpretable.
@@@END FILE r9-utwin10 @@@

@@@BEGIN FILE re2-utwin11 bytes=945 sha1=4e2a1d91982b28c6ce58588bc2f9c10056e16905 @@@
1. **Verdict: STANDS.** 
The proposal effectively closes the "cold-diagnosis leakage" loop by enforcing a strict temporal and architectural firewall. The transition from v1.0 to v1.1 correctly transforms a discovered vulnerability (diag sharing boot path) into a checkable constraint (W3 static grep + runtime ordering).

2. **Hardest Remaining Falsifier: Ledger-Symmetry Paradox.**
The primary risk is that "revert-from-ledger" on the twin is a tautology. If the ledger used for the revert is the same ledger that defines the "truth" for the cold-diagnosis, the handshake merely confirms the ledger's internal consistency, not the twin's state. To ensure TWIN-TALK is interpretable and not circular, the **post-revert labels** must be verified against a **third-party, read-only hash of the original weights**, independent of the twin's recovery ledger. Without this, "identical post-revert" is just a pointer-match, not a physical restoration.
@@@END FILE re2-utwin11 @@@

@@@BEGIN FILE re3-utwin11 bytes=957 sha1=10da378e021ff3c10d5e53bf110a2e72a74e770c @@@
1. **Verdict: STANDS.** The proposal is technically sound. The transition from v1.0 to v1.1 successfully operationalizes the "cold-diagnosis leakage" critique into enforceable constraints (W3 gates). The separation of weights (JSON) from execution (Graph) via static greps and ledger-only reads effectively decouples the observer from the patient, neutralizing the in-place paradox.

2. **Hardest Remaining Falsifier:** **The Revert-from-Ledger Circularity.** If the "revert" process uses the same `build_model` path or shared utility functions as the "boot" process, a systemic bug in the build logic could produce identical (incorrect) labels for both the "lied" twin and the "restored" twin. If the handshake relies on the twin's self-reported labels post-revert, you aren't verifying a restoration of truth, but rather the consistency of a shared error. The handshake must validate against an external, immutable ground-truth ledger to be interpretable.
@@@END FILE re3-utwin11 @@@

@@@BEGIN FILE re4-utwin11 bytes=883 sha1=9bb849f31b9407eaf6f2c414539b867dd36c3c02 @@@
1. **Verdict: STANDS.** The W3 cold-isolation gate (static grep + runtime ordering + ledger-only reads) successfully closes the v1.0 leakage gap. By decoupling the diagnostic arithmetic from the graph build path, the "boot test in disguise" is structurally prevented.

2. **Hardest Remaining Falsifier: Ledger Integrity/Temporal Leakage.** While the gate is enforceable, the verdict relies on the *filed* ledger being an immutable ground truth. If the "revert-from-ledger" process uses a ledger that was updated *after* the twin's boot but *before* the handshake, the "identical post-revert" check becomes a tautology rather than a validation of the original state. If the ledger is not cryptographically bound to the frozen weights (via hash), the handshake is merely comparing two mutable variables, rendering the TWIN-TALK result uninterpretable as a proof of structural recovery.
@@@END FILE re4-utwin11 @@@
