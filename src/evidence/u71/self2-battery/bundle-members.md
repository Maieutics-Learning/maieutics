# Archival bundle: src/evidence/u71/self2-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc2-uself2 bytes=843 sha1=93c7e8d0410572a6f49bc745243ef8b3f627a56f
# - r10-uself2 bytes=860 sha1=bc48ad7d05335e1f74b94c15d94ae9c4055c53b3
# - r2-uself2 bytes=962 sha1=71923bca560c7b3a94d764abe25797263015f1d0
# - r3-uself2 bytes=885 sha1=4e112411f1e6b8035d68a5f938ffbbd763a7fdd0
# - r4-uself2 bytes=824 sha1=ce42bd7e1f765745e0eab3dd241c5d2c6103215b
# - r5-uself2 bytes=800 sha1=ff1e0d06071035676afa2c70311f48690ad89092
# - r6-uself2 bytes=984 sha1=e6f8e48af4bc0e52feab4745830dfb45a8022b59
# - r7-uself2 bytes=867 sha1=d7f082504e8952ef600b30123da4499d2da43e30
# - r8-uself2 bytes=840 sha1=67aace76c12ee2d74640f5582c3161babb027721
# - r9-uself2 bytes=870 sha1=09a977d077066dcc8a8c4865c20f79dbb9ee7b1f
# - re2-uself2 bytes=776 sha1=c9f5786603d388bae813f7c2a7472f9456ae23ca
# - re3-uself2 bytes=916 sha1=888676e166fb8d67306c3474425c65b436518bfb
# - re4-uself2 bytes=912 sha1=1574132dd3096ad0f13635f135042015f45d8e4e
# Count: 13

@@@BEGIN FILE dc2-uself2 bytes=843 sha1=93c7e8d0410572a6f49bc745243ef8b3f627a56f @@@
1. **Verdict: CONSISTENT.** The protocol is logically sound, leveraging the frozen MOUTH-TRUTH separation to test a binary gate (L==0). By prohibiting gradients, re-looks, and threshold tuning, it isolates the "act" to a deterministic mapping of pre-existing health quantization.

2. **Hardest Falsifier:** The "Clean-Intact" requirement (0/12 clean abstentions) is the only guard against a trivial "abstain-all" collapse. The most rigorous falsifier is the **quantization boundary**: if the L=0/L=1 boundary is fuzzy in the weights, a "pass" only proves the 12 clean samples are deeply within the L>=1 manifold, not that the model "knows" it is sick. If the 72 "lied" samples are merely extreme outliers, the gate is a trivial distance-filter, not a functional "self-monitoring" act. The verdict remains interpretable but conceptually narrow.
@@@END FILE dc2-uself2 @@@

@@@BEGIN FILE r10-uself2 bytes=860 sha1=bc48ad7d05335e1f74b94c15d94ae9c4055c53b3 @@@
1. **Verdict: STANDS.**
The protocol is mathematically closed. By freezing the weights (MOUTH-TRUTH), the dataset (6 patterns), and the abstention logic ($L=0 \to \text{ABSTAIN}$) prior to execution, you eliminate threshold-tuning and gradient-leakage. The reliance on SELF-CARRY's readback ensures the "brain" is structurally intact before the gate is applied.

2. **Hardest Falsifier:**
**The Quantization Triviality.** If the $L=0$ state is merely a binary reflection of the "sick" label provided in the ground truth (i.e., the model is just reading a "sick" bit rather than sensing a state of failure), the $72/72$ abstention proves only that the model can read its own input flags, not that it possesses a self-monitoring mechanism. To falsify, one must prove $L$ is a dependent variable of the input label, rendering the "act" a trivial identity mapping.
@@@END FILE r10-uself2 @@@

@@@BEGIN FILE r2-uself2 bytes=962 sha1=71923bca560c7b3a94d764abe25797263015f1d0 @@@
1. **Verdict: STANDS.**
The protocol is logically sound, computationally frozen, and rigorously gated. By utilizing the existing $\text{L}$ quantization from MOUTH-TRUTH and enforcing a "spec-before-code" hash lock, the experiment eliminates threshold tuning and gradient-based leakage. The "Clean-Intact" constraint prevents the model from simply abstaining from all queries to achieve high coverage.

2. **Hardest Falsifier:**
The "Triviality of Quantization." Since the abstention rule $\text{L}==0$ is derived from a frozen, pre-computed health metric (not a learned behavior or a dynamic internal state), a `SELF-ACT` verdict does not prove *self-monitoring* in the cognitive sense. It proves only that the model's output can be gated by an externalized, frozen attribute. If $\text{L}$ is merely a label for "input known to be sick," the act of abstention is a trivial mapping, rendering the "self-act" claim a linguistic veneer over a simple Boolean gate.
@@@END FILE r2-uself2 @@@

@@@BEGIN FILE r3-uself2 bytes=885 sha1=4e112411f1e6b8035d68a5f938ffbbd763a7fdd0 @@@
1. **Verdict: STANDS.** The protocol is logically closed. By freezing the health rule (vS1.0) and abstention logic (L==0) *before* execution and prohibiting gradients/re-looks, the trial isolates the "act" to a simple deterministic gate. The dependency chain from MOUTH-TRUTH $\rightarrow$ SELF-CARRY $\rightarrow$ SELF-2 is spatially and temporally valid.

2. **Hardest Falsifier:** A "leakage" where the frozen W6 path for $L \ge 1$ accidentally produces a null or "abstain-like" label for clean queries, but the $L=0$ gate fails to trigger for sick queries. Specifically: if $L=0$ does not trigger ABSTAIN but the model output happens to be null, the `SELF-ACT` verdict becomes uninterpretable as it conflates the *gate* (the intent to abstain) with the *output* (the failure to label). If $\text{label} = \text{null}$ without $\text{sick\_flag} = \text{True}$, the logic collapses.
@@@END FILE r3-uself2 @@@

@@@BEGIN FILE r4-uself2 bytes=824 sha1=ce42bd7e1f765745e0eab3dd241c5d2c6103215b @@@
1. **Verdict: STANDS.** The protocol is rigorously constrained. By freezing the SHA, banning gradients, and requiring the abstention rule to be filed prior to execution, the experiment eliminates "fishing" for thresholds. The reliance on the $L=0$ vs $L \ge 1$ quantization from MOUTH-TRUTH ensures the act is a deterministic gate of a previously verified property, not a learned behavior.

2. **Hardest Falsifier:** The "Clean-Intact" requirement (0/12 clean abstentions + 12/12 labels unchanged). If a single "clean" query (L=2) triggers an abstention or a label shift, the $L=0$ gate is not a precise instrument of the carried health, but a noisy heuristic. This would prove that the "carried health" is not spatially distinct enough to support a binary gate without collateral damage to the model's baseline performance.
@@@END FILE r4-uself2 @@@

@@@BEGIN FILE r5-uself2 bytes=800 sha1=ff1e0d06071035676afa2c70311f48690ad89092 @@@
1. **Verdict: STANDS.** The protocol is logically closed. By fixing the abstention rule (L==0) and the evaluation set (12 clean/72 sick) *before* execution, the author eliminates threshold tuning and data leakage. The "no-harm" constraint (12/12 clean labels unchanged) prevents the gate from being a trivial "abstain-all" solution.

2. **Hardest Falsifier:** A "False-Negative" Clean Query. If a clean query (L=2) is misclassified as sick (L=0) due to noise or quantization drift, the `CLEAN-INTACT` metric fails. This proves the system cannot distinguish between *actual* sickness (lie-row) and *stochastic* instability. If the "clean" set is too small or non-representative, the `SELF-ACT` verdict proves only a specific seed-set, not a general capability of the "brain" to monitor its own health.
@@@END FILE r5-uself2 @@@

@@@BEGIN FILE r6-uself2 bytes=984 sha1=e6f8e48af4bc0e52feab4745830dfb45a8022b59 @@@
1. **Verdict: STANDS.** The protocol is rigorous. By freezing the repo SHA, weights (MOUTH-TRUTH), and abstention rules *before* execution, the author eliminates threshold tuning and gradient leakage. The "Clean-Intact" constraint (0/12 false abstentions) prevents the model from simply abstaining globally to achieve 72/72 coverage. CPU-only execution and the "no-re-look" constraint ensure the result is a direct consequence of the carried health quantization, not a dynamic correction.

2. **Hardest Falsifier:** The "Triviality Gap." If $L=0$ is merely a re-statement of the existing quantization boundary used in SELF-1, a SELF-ACT verdict proves only that the gate functions as a boolean switch on a pre-existing label, not that the model possesses "self-awareness" of its sickness. The falsifier is: *Does the $L=0$ trigger correspond to a meaningful semantic failure, or is it a latent feature of the frozen MOUTH-TRUTH separation that requires no actual "act" of monitoring?*
@@@END FILE r6-uself2 @@@

@@@BEGIN FILE r7-uself2 bytes=867 sha1=d7f082504e8952ef600b30123da4499d2da43e30 @@@
1. **Verdict: STANDS.** The protocol is logically sound, computationally frozen, and rigorously gated. The use of pre-filed SHA anchors and the exclusion of gradients/learning prevent leakage. The transition from SELF-CARRY (transport) to SELF-2 (action/abstention) is a minimal, believable increment.

2. **Hardest Falsifier:** The "Quantization Triviality" trap. If the $L=0$ vs $L \ge 1$ split is merely a byproduct of the existing $\text{MOUTH-TRUTH}$ quantization bins rather than a dynamic sensor, then $L=0 \to \text{ABSTAIN}$ is not "self-monitoring" but a static lookup of a known failure mode. To prove this isn't trivial, one must demonstrate that the abstention occurs on *novel* sick variants not explicitly listed in the $72$ admitted set, or that the gate operates on a raw metric before quantization. Without this, the "act" is just a filtered replay.
@@@END FILE r7-uself2 @@@

@@@BEGIN FILE r8-uself2 bytes=840 sha1=67aace76c12ee2d74640f5582c3161babb027721 @@@
1. **Verdict: STANDS.** The protocol is logically closed. By freezing the model (CPU-only, no gradients) and pre-filing the abstention rule ($L=0$), the experiment reduces to a deterministic gate check. The use of a sentinel harness and readback ensures the "brain" is unchanged during the act.

2. **Hardest Falsifier:** The "Clean-Intact" requirement ($\text{clean-abstain} = 0/12$) is the only guard against a trivial/collapsed gate. If the gate were simply a "return False" or a wide-open $L=0$ filter that also catches $L=2$ (due to quantization collapse or precision drift), the $0/12$ clean-abstention bar would fail. The most rigorous falsifier is whether $L=0$ is a meaningful property of the "sick" state or merely a side-effect of the quantization process itself—essentially, does the gate prove *monitoring* or just *binning*?
@@@END FILE r8-uself2 @@@

@@@BEGIN FILE r9-uself2 bytes=870 sha1=09a977d077066dcc8a8c4865c20f79dbb9ee7b1f @@@
1. **Verdict: STANDS.**
The protocol is technically sound. By freezing the weights (MOUTH-TRUTH), the repository (SHA), and the abstention rule (S1) prior to execution, you eliminate gradient-based cheating and threshold-tuning. The "Clean-Intact" requirement (0/12 abstentions, 12/12 labels unchanged) ensures the gate does not degrade baseline performance.

2. **Hardest Falsifier:** 
**Quantization Triviality.** Does $L=0$ actually represent a "sick" state discovered by the model, or is it merely a re-statement of the frozen quantization bins defined in the health rule? If the "health" calculation is a deterministic mapping of known-bad features to the $L=0$ bin, the "act" is not an emergent behavior of the brain but a hard-coded conditional. The falsifier: if $L$ is purely a proxy for the "lied" set, the "act" is a trivial lookup table, not self-monitoring.
@@@END FILE r9-uself2 @@@

@@@BEGIN FILE re2-uself2 bytes=776 sha1=c9f5786603d388bae813f7c2a7472f9456ae23ca @@@
1. **Verdict: STANDS.** The protocol is sufficiently locked. SHA-identity, read-only weight constraints, and pre-filed abstention rules eliminate p-hacking and gradient smuggling. The "same-brain" constraint is strictly enforced.

2. **Hardest Falsifier:** The "quantization-triviality" risk. If the L=0/L=2 split is merely a coarse-grained reflection of the MOUTH-TRUTH margin, then SELF-ACT doesn't prove "self-monitoring" or "agency," but simply a deterministic mapping of a previously measured separation. The result is a tautology: the model abstains because the weights were already known to be "sick." It proves the gate works, but not that the brain "knows" it is sick. This renders the behavioral shift trivial, though technically valid under the current narrow spec.
@@@END FILE re2-uself2 @@@

@@@BEGIN FILE re3-uself2 bytes=916 sha1=888676e166fb8d67306c3474425c65b436518bfb @@@
1. **Verdict: STANDS.**
The protocol is logically sound, strictly gated, and computationally honest. By freezing the weights and using a pre-filed abstention rule based on the already-verified $\text{L}$ quantization from MOUTH-TRUTH, it eliminates "search" or "learning" leakage. The CPU-only constraint and SHA-lock prevent stealthy GPU-accelerated optimization or codebase drift.

2. **Hardest Falsifier:**
The "Triviality Gap." If $\text{L}=0$ merely reflects the quantization of the already-known "sick" set, the experiment proves *execution of a rule* rather than *emergence of self-monitoring*. To falsify the claim that this is a "useful act," one must prove the $\text{L}$ boundary is a tautology of the input set (i.e., the model isn't "sensing" sickness, it is simply executing a filter on a pre-sorted list). If $\text{L}$ is a proxy for "known-sick," the "act" is a metadata lookup, not an intelligence.
@@@END FILE re3-uself2 @@@

@@@BEGIN FILE re4-uself2 bytes=912 sha1=1574132dd3096ad0f13635f135042015f45d8e4e @@@
1. **Verdict: STANDS**. The protocol is technically airtight. The constraints (CPU-only, read-only weights, SHA-locked repo, filed spec before execution) eliminate leakage and gradient-based cheating. The logic flow from MOUTH-TRUTH $\rightarrow$ SELF-CARRY $\rightarrow$ SELF-2 is internally consistent.

2. **Hardest Falsifier: The Quantization Triviality**. The primary risk is that the "act" is not a functional capability of the model, but a trivial byproduct of the $\text{L}=0$ quantization. If the separation between $\text{L}=0$ and $\text{L}=2$ is simply a hard-coded threshold in the health rule (filed before code), the "success" of SELF-ACT proves only that the rule was applied to the data, not that the model "knows" it is sick. It validates the gate's execution, not the model's emergent self-awareness. The "clean-intact" requirement prevents harm but does not rescue the triviality of the gate.
@@@END FILE re4-uself2 @@@
