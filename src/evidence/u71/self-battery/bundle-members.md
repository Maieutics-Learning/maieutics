# Archival bundle: src/evidence/u71/self-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc2-uself11 bytes=924 sha1=5d81cb05332e092f830af6ee308c2e5c15fde31b
# - dc2-uself12 bytes=779 sha1=7a8d8e1e8d9d7fbee62df4a14605004db9aa07b9
# - dr2-uself12 bytes=882 sha1=339a02326a4112003116653a5377da874f2f820a
# - dr3-uself12 bytes=851 sha1=fd8bdf70b28974f1ce97c9e4580aba0c61a94753
# - dr4-uself12 bytes=960 sha1=73cd4e3b2ffb78d69108de4ad46951e758c4f1ff
# - r10-uself bytes=1181 sha1=9d9e36e4ef58b7651bdb4350c9053bb47cc5ac5c
# - r2-uself bytes=979 sha1=2498e06cefbabe3936c9432522911c7bb57c6f12
# - r3-uself bytes=935 sha1=c9469c791d42648137ea15056e4e1280b85601ef
# - r4-uself bytes=1224 sha1=cac6ba279bb7631b0592ff34c8581cc28dc4672a
# - r5-uself bytes=1117 sha1=b5d580f717629ffc0d3f84dbfba1931231e5c23a
# - r6-uself bytes=916 sha1=6a01e6df62f589afff4d497be3a0735f21a41c43
# - r7-uself bytes=1077 sha1=5fe36242fea879b842a6a399003519c5e1064025
# - r8-uself bytes=943 sha1=83101e7257695efa278255aaa64032c7e0b61a54
# - r9-uself bytes=1028 sha1=6ac97e82a8ab914a9e05a8326f5277dd349e6b1f
# - re2-uself11 bytes=859 sha1=1a116d55e3480ee9dd6e3c4400ef21ad1ef4a00f
# - re3-uself11 bytes=735 sha1=c4c00623d7b2cce4a68069938e73c2af63c8eca8
# - re4-uself11 bytes=776 sha1=2dd80a168ddf74e623514da1a8141380328c8b3f
# Count: 17

@@@BEGIN FILE dc2-uself11 bytes=924 sha1=5d81cb05332e092f830af6ee308c2e5c15fde31b @@@
CONSISTENT (close).

The proposal successfully pivots from "feeling" (cognitive claim) to "carry" (transport claim), grounding the experiment in a frozen-weight, CPU-only environment with a pre-filed health rule. By replacing behavioral claims with a hash-differ sensitivity gate and a "no-harm" labeling check, the design moves from a vague psychological premise to a verifiable structural test.

**Hardest Falsifier:**
The **Sensitivity Gate** ($\text{zero-health vs. computed-health hash}$) is potentially tautological. If any change in the feature vector—regardless of its semantic "health" value—triggers a different graph hash, the test proves *transport* (the value reached the structure) but not *meaning*. To avoid a trivial "PASS," the verdict must be conditioned on the readback being byte-identical to the input health vector; otherwise, the sensitivity gate merely proves that the input isn't being ignored.
@@@END FILE dc2-uself11 @@@

@@@BEGIN FILE dc2-uself12 bytes=779 sha1=7a8d8e1e8d9d7fbee62df4a14605004db9aa07b9 @@@
1. **CONSISTENT**. The transition from zero-baseline $(0,0)$ to sentinel-baseline $(-1,-1)$ resolves the collision with "sick" health quantization, restoring the sensitivity gate's satisfiability without altering the underlying model or carry mechanism.

2. **Hardest Point**: The "weak-by-construction" nature of the sensitivity gate. Since any feature change almost certainly alters the graph hash, the sentinel repair proves the channel is *functional* (the data arrives), but not *robust* or *significant*. The result proves non-hijacking transport only; it does not prove the brain "perceives" or "utilizes" the health vector, only that the GraphObjectModel reflects the change. If readback passes and no-harm holds, the verdict is technically sound but scientifically thin.
@@@END FILE dc2-uself12 @@@

@@@BEGIN FILE dr2-uself12 bytes=882 sha1=339a02326a4112003116653a5377da874f2f820a @@@
1. **Verdict: STANDS.** The transition from a zero-baseline to a sentinel baseline (-1,-1) is a necessary technical correction to resolve the collision between the baseline and "sick" health states. This restores the sensitivity gate's ability to differentiate graphs without altering the underlying experimental logic or bars.

2. **Hardest Falsifier:** A "SENSITIVITY" pass where the sentinel-health graph and computed-health graph hash-differ, but the resulting labels remain identical across all 84 trials despite the input change. If the model is invariant to the health-vector injection, the "carry" is computationally trivial (dead weight) and the sensitivity gate becomes a measurement of hash-instability rather than functional transport. In this scenario, SELF-CARRY proves the channel exists but fails to prove the brain actually "sees" or is affected by the health data.
@@@END FILE dr2-uself12 @@@

@@@BEGIN FILE dr3-uself12 bytes=851 sha1=fd8bdf70b28974f1ce97c9e4580aba0c61a94753 @@@
1. **Verdict: STANDS.** The transition from $(0,0)$ to $(-1,-1)$ as a sentinel baseline is a technically sound repair for a construction error. It decouples the "null" state from the "sick" state, restoring the mathematical possibility of passing the sensitivity gate without altering the underlying model or data.

2. **Hardest Falsifier:** A "collision-free" readback on a sentinel-graph that still produces a hash-identical graph to the health-augmented version. If $\text{Hash}(\text{Graph}_{\text{sentinel}}) == \text{Hash}(\text{Graph}_{\text{health}})$ despite the sentinel value being unreachable, the sensitivity gate is trivialized. The sentinel only restores meaning if the graph construction is actually sensitive to the input features; otherwise, it is a "pass-by-default" gate that proves nothing about the transport channel's integrity.
@@@END FILE dr3-uself12 @@@

@@@BEGIN FILE dr4-uself12 bytes=960 sha1=73cd4e3b2ffb78d69108de4ad46951e758c4f1ff @@@
1. **Verdict: STANDS.**
The shift from $(0,0)$ to $(-1,-1)$ is a purely formal correction to a spec collision. Since the health rule is frozen and the baseline is now unreachable, the sensitivity gate is no longer unsatisfiable by construction. No change to the underlying model or data justifies a "patch" over a "repair."

2. **Hardest Falsifier:**
The "Weak-Gate Paradox." If the sensitivity gate is merely checking for *any* hash difference between the sentinel and the computed health, it only proves that the input vector changed—not that the "brain" processed the health information meaningfully. If the `GraphObjectModel` produces distinct hashes for any non-identical input regardless of semantic value, the SENSITIVITY pass is trivial. The verdict remains interpretable only if NO-HARM confirms the "transport" didn't corrupt the decision, but the "sensitivity" itself becomes a shallow check of input-divergence rather than functional integration.
@@@END FILE dr4-uself12 @@@

@@@BEGIN FILE r10-uself bytes=1181 sha1=9d9e36e4ef58b7651bdb4350c9053bb47cc5ac5c @@@
1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The proposal confuses *infrastructure* with *signal*. Appending a quantized health vector to a feature set is trivial concatenation; the "brain" isn't "feeling" its health, it is merely processing an externalized metadata tag as a feature. Because there is no gradient update or architectural change to the `GraphObjectModel`, the model is mathematically incapable of "ingesting" this information to change its internal state without a corresponding weight update—which the proposal explicitly forbids (CPU-only, no gradients). You are claiming a "feel" while locking the only mechanism (learning) that would allow the model to actually *react* to that feel.

3. **Hardest Falsifier**: **Label-Symmetry Leak.** If the "sick" health vector is appended to a query and the model's output remains identical to the baseline (as required by NO-HARM), the health vector is computationally invisible. If the output *changes*, you have violated NO-HARM. Therefore, a `SELF-FEEL` verdict is uninterpretable because it proves the health vector is either ignored (meaning the model doesn't "feel") or disruptive (meaning the model is "harmed").
@@@END FILE r10-uself @@@

@@@BEGIN FILE r2-uself bytes=979 sha1=2498e06cefbabe3936c9432522911c7bb57c6f12 @@@
1. **Verdict**: STANDS.

2. **Technical Critique**: The proposal is logically sound because it treats "feeling" as a passive feature-augmentation (appending quantized health vectors) rather than a dynamic control loop. By freezing weights and utilizing a read-only MOUTH-TRUTH baseline, it avoids the "degrees of freedom" trap. The firewall between feel-numbers and bench-ledgers prevents leakage. The restriction to CPU and fixed SHA ensures the experiment is a deterministic check of feature ingestion, not a stochastic learning claim.

3. **Hardest Falsifier**: **Feature Shadowing**. If the `GraphObjectModel` ignores the appended $w_{12}, w_{13}$ dimensions during the forward pass (due to architectural masking or fixed-width input buffers), the readback may be byte-identical (S2a), but the "feel" is computationally inert. A `SELF-FEEL` verdict is uninterpretable if the health vector is present in the graph but has zero gradient/influence on the final label projection.
@@@END FILE r2-uself @@@

@@@BEGIN FILE r3-uself bytes=935 sha1=c9469c791d42648137ea15056e4e1280b85601ef @@@
1. **Verdict**: STANDS.
2. **Analysis**: The proposal is technically rigorous. It avoids the "learning" trap by freezing weights and utilizing a read-only MOUTH-TRUTH baseline. The transition from external monitoring (MOUTH-TRUTH) to internal feature ingestion (SELF-1) is logically sound, provided the "health rule" is deterministic and filed pre-execution. The firewalling of results prevents leakage into behavioral claims.
3. **Falsifier**: **Label Leakage via Health Vector**. The hardest test is proving that the `[margin_norm, hash_ok, sep_ok]` vector does not implicitly encode the target label for the "clean" held set. If the health vector's quantization correlates with the label’s identity rather than the system's integrity, the `SELF-FEEL` verdict is a tautology (it "feels" the answer, not the health). If $\text{Corr}(\text{health\_vector}, \text{label}) > \epsilon$ for clean samples, the verdict is uninterpretable.
@@@END FILE r3-uself @@@

@@@BEGIN FILE r4-uself bytes=1224 sha1=cac6ba279bb7631b0592ff34c8581cc28dc4672a @@@
1. **Verdict:** STANDS.

2. **Technical Critique:** The proposal is a rigorous, low-entropy extension of MOUTH-TRUTH. By freezing the weights, restricting the environment to CPU-only, and mandating a "spec-before-code" lock, you have eliminated gradient-based leakage and overparameterization risks. The use of a quantized health vector $[margin\_norm, hash\_ok, sep\_ok]$ as a passive feature injection (w12, w13) without modifying the GraphObjectModel architecture ensures the "same-brain" constraint is physically plausible.

3. **Hardest Falsifier:** **Feature-Label Correlation Leakage.**
If the health vector (specifically `margin_norm`) is derived from the same frozen weights used for the final label projection, the "feeling" is not a meta-cognitive state but a direct leak of the classification margin into the input space. To render a `SELF-FEEL` verdict interpretable, you must prove that the health-augmented graph's label for "clean" samples remains identical to the baseline, while the "sick" samples exhibit a shift in the internal representation that is *detectable* by the readback but *insufficient* to flip the label via the frozen weights. If $\Delta$health $\approx \Delta$label, the "feel" is trivial.
@@@END FILE r4-uself @@@

@@@BEGIN FILE r5-uself bytes=1117 sha1=b5d580f717629ffc0d3f84dbfba1931231e5c23a @@@
1. **Verdict:** STANDS.
2. **Critique:** The proposal is technically sound because it avoids the "learning" trap. By freezing weights and utilizing a read-only health vector derived from MOUTH-TRUTH's existing margins, you eliminate gradient instability and catastrophic forgetting. The restriction to CPU and the "spec-before-code" gate prevent data leakage and over-fitting to the 84-query set. The firewall between "feeling" (ingesting the vector) and "acting" (changing behavior) is a necessary architectural boundary.

3. **Hardest Falsifier:** **The Feature-Saliency Null Test.** 
If the `SELF-FEEL` verdict is achieved, but a permutation test shows that the `GraphObjectModel` ignores the health features (w12, w13) while maintaining baseline labels, the "feel" is computationally invisible. To be interpretable, you must prove the augmented graph's internal activations *actually* differ between "sick" and "healthy" inputs, without altering the final label. If the internal state is invariant to the health vector, the "feeling" is a ghost—a metadata appendage with zero causal impact on the brain's state.
@@@END FILE r5-uself @@@

@@@BEGIN FILE r6-uself bytes=916 sha1=6a01e6df62f589afff4d497be3a0735f21a41c43 @@@
1. **Verdict**: STANDS.
2. **Critique**: Technically sound. It avoids the "learning" trap by utilizing a read-only weight set and a pre-filed quantization rule, effectively treating "proprioception" as a static feature-augmentation task rather than a dynamic behavioral shift. The firewall between the "feel" mechanism and the "act" mechanism prevents premature claims of agency.
3. **Hardest Falsifier**: **Feature Leakage via Margin.** If the `margin_norm` (part of the health vector) is numerically correlated with the label-decision boundary of the frozen $W_6$ weights, the "No-Harm" check is invalidated. A "SELF-FEEL" verdict becomes uninterpretable if the health vector shifts the argmax of the clean held set, even slightly, as the "feeling" would be conflating health-state with class-label. This requires a byte-identical readback of the original label distribution *despite* the augmented feature vector.
@@@END FILE r6-uself @@@

@@@BEGIN FILE r7-uself bytes=1077 sha1=5fe36242fea879b842a6a399003519c5e1064025 @@@
1. **Verdict**: NEEDS-PATCH.

2. **Technical Critique**: The proposal conflates *infrastructure* (appending a vector) with *capacity* (the brain's ability to utilize that vector). You claim "no behavior change," yet the only meaningful test for "feeling" is whether the model's output changes in response to the health vector. If the weights are frozen and no gradient descent occurs, the appended features ($w_{12}, w_{13}$) are dead weights unless the existing frozen architecture already possesses a latent sensitivity to those specific indices. If it doesn't, the "feel" is a ghost—a readback of a value the model is functionally blind to.

3. **Hardest Falsifier**: **Ablation of Health-Vector Sensitivity.** 
Perform the trial with a randomized health vector (noise) vs. the computed health vector. If the model's output (label/argmax) remains identical for both, the "feel" is not being ingested by the "brain," only by the "logger." A `SELF-FEEL` verdict is uninterpretable if the model is computationally indifferent to the health vector it is purportedly "feeling."
@@@END FILE r7-uself @@@

@@@BEGIN FILE r8-uself bytes=943 sha1=83101e7257695efa278255aaa64032c7e0b61a54 @@@
1. **Verdict:** NEEDS-PATCH.

2. **Critique:** The proposal confuses *infrastructure* with *information*. Appending a quantized health vector to a graph does not constitute "feeling" if the model's frozen weights ($W_6$) are not architected to ingest those specific indices ($w_{12}, w_{13}$). Since you explicitly forbid gradient updates, new layers, or code rewrites, the "feeling" is merely a passive data-append. If the frozen weights ignore these indices, the readback is trivial (identity) and the "separation" is a post-hoc calculation by the external observer, not the model.

3. **Falsifier:** **Symmetry of Ignorance.** If the "NO-HARM" baseline (labels 12/12 unchanged) passes, it proves the model is invariant to the health vector. If the model is invariant to the vector, it cannot "feel" it. Any "separation" observed is external to the model's logic, rendering the SELF-FEEL verdict a measurement of the *rule*, not the *brain*.
@@@END FILE r8-uself @@@

@@@BEGIN FILE r9-uself bytes=1028 sha1=6ac97e82a8ab914a9e05a8326f5277dd349e6b1f @@@
1. **Verdict:** STANDS.
The proposal is technically rigorous, computationally constrained (CPU-only, no gradients), and logically sequenced. By decoupling "feeling" (ingesting a health vector) from "acting" (behavioral change), it avoids the common pitfall of conflating state-awareness with policy-optimization. The firewall between the feel-verdict and prior benchmarks prevents data leakage.

2. **Hardest Falsifier:** **Feature Dominance/Label Leakage.**
The most critical failure mode is if the quantized health vector $\text{vS1.0}$—specifically the `sep_ok` or `margin_norm` components—is so strongly correlated with the target label in the "sick" set that the model's `argmax` shifts purely due to the health feature, rather than the underlying graph structure. To make a SELF-FEEL verdict interpretable, you must prove that the health vector does not flip the label of a "clean" query to "sick" (or vice versa) via the frozen $W6$ weights, ensuring the "feeling" is an additive observation and not a label-override.
@@@END FILE r9-uself @@@

@@@BEGIN FILE re2-uself11 bytes=859 sha1=1a116d55e3480ee9dd6e3c4400ef21ad1ef4a00f @@@
1. **Verdict: STANDS.**
The proposal is technically sound, strictly bounded, and avoids "magic" by substituting cognitive claims with verifiable hash-diffs and readback identity. The firewall between the carry-channel and the decision-logic is well-defined.

2. **Hardest Falsifier: Hash Collision/Symmetry.**
The risk is a "blind spot" where the `zero-health` and `computed-health` graphs produce different hashes but identical structural representations (or identical activation paths) within the `GraphObjectModel`. If the sensitivity gate passes based on a hash-diff that the model's internal logic ignores (effectively treating them as identical), the `SENSITIVITY` pass becomes a trivial artifact of the hashing algorithm rather than a proof that the channel reaches the "Monty-side structure." This would render a `SELF-CARRY` verdict an empty victory.
@@@END FILE re2-uself11 @@@

@@@BEGIN FILE re3-uself11 bytes=735 sha1=c4c00623d7b2cce4a68069938e73c2af63c8eca8 @@@
1. **Verdict:** STANDS.

2. **Hardest Falsifier:** **Hash-Collision/Triviality of SENSITIVITY.** 
If the "zero-health" vs "computed-health" graph hash difference is caused by a trivial metadata shift (e.g., a timestamp or a non-functional feature index) rather than a structural change in the `GraphObjectModel` that the brain actually processes, the SENSITIVITY gate is bypassed. To prevent this, the falsifier must prove that the hash difference persists *after* normalizing for non-functional overhead and that the "zero-health" baseline is not merely a null pointer but a functionally distinct, valid graph state. If the brain is blind to the difference despite the hash change, the "channel" does not actually reach the structure.
@@@END FILE re3-uself11 @@@

@@@BEGIN FILE re4-uself11 bytes=776 sha1=2dd80a168ddf74e623514da1a8141380328c8b3f @@@
1. **Verdict:** STANDS.

2. **Hardest Falsifier:** The **SENSITIVITY** gate (zero-health vs computed-health hash difference). 

Because this is a "same-brain" CPU-only execution with no gradient updates, the risk is that the health-augmented features ($w_{12}, w_{13}$) are processed via a path that is computationally invisible to the final decision or the graph's structural hash. If the `GraphObjectModel.build_model` process treats these appended features as metadata or ignores them during the structural hash calculation, the graphs will appear identical despite different inputs. A `BLOCKED-SENS` result would prove the "carry" channel is a dead-end that never actually reaches the model's internal structure, rendering the "sensitivity" claim a failure of integration.
@@@END FILE re4-uself11 @@@
