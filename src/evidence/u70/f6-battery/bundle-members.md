# Archival bundle: src/evidence/u70/f6-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1.md bytes=42 sha1=a18260a1e1b90388ce4b7981f3b45d8ca5f72f54
# - r10.md bytes=994 sha1=faa3c43841212613b1385b44ac9026031f41c011
# - r2.md bytes=858 sha1=0ab4b0c97e23015e9a359f33fa176db349d54c28
# - r3.md bytes=899 sha1=fc5ea1ba560fdabf2d8ae3986ae2bd87be22ab07
# - r4.md bytes=856 sha1=e8f024cdd9c547cd090d030a096f3c0ef95b8149
# - r5.md bytes=954 sha1=4bf0b432dddbe9d78b5133f714ad3cc3cf71a916
# - r6.md bytes=869 sha1=da9714e3485715594ead90002916855d7b48ff07
# - r7.md bytes=888 sha1=b504744058928fd27e7d40745d1934f206ec136a
# - r8.md bytes=930 sha1=f257dbe48198213604490f6a38a6daa386c06c21
# - r9.md bytes=998 sha1=5026e02502a9fc259f05cb8e35fb2a357e2e1a0e
# Count: 10

@@@BEGIN FILE r1.md bytes=42 sha1=a18260a1e1b90388ce4b7981f3b45d8ca5f72f54 @@@
# F6 barrage r1 (verbatim)

1. **Gradient
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=994 sha1=faa3c43841212613b1385b44ac9026031f41c011 @@@
# F6 barrage r10 (verbatim)

1. **Gradient Conflict:** Adding a soft teacher head $\mathcal{L}_{pt}$ while retaining the hard-z one-hot teacher (ctxw 3.0) creates a dual-objective landscape. The soft teacher pulls $q$ toward a smooth distribution, while the hard teacher slams $z$ into corners. This likely induces oscillation or gradient cancellation, making the "flip mechanism" a byproduct of objective interference rather than a fix.

2. **Implicit Regularization:** The soft head acts as an entropy regularizer on the posterior. This isn't a "flip mechanism" but a change in the optimization landscape. You are essentially running a different regularization regime, masking whether the "lottery" was an initialization failure or a loss-function failure.

3. **Interpretability Gap:** If the probe improves, you cannot distinguish if the soft head smoothed the transition or if it simply prevented the "catastrophic" collapse seen in F4. It's a disguised sweep of regularization strengths.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=858 sha1=0ab4b0c97e23015e9a359f33fa176db349d54c28 @@@
# F6 barrage r2 (verbatim)

1. **Gradient Leakage/Contamination:** The proposal claims the eval probe is "detached," but the new soft-teacher head operates on the same latent space $q$ with a weight of 1.0. Because the soft-teacher provides a dense, smooth gradient signal into the encoder (via the softmax-jacobian path), it fundamentally alters the manifold the detached probe is measuring. You aren't testing if the probe *can* find the signal, but if the soft-teacher *forced* the encoder into a state where the probe becomes trivial.

2. **Hidden Sweep (Weight Soundness):** Setting $w=1.0$ for the soft teacher without a scheduled decay or relative scaling against the KL-term is an arbitrary anchor. If the result is $\ge 0.70$, it is uninterpretable whether the "flip mechanism" was solved or if the encoder simply collapsed to the teacher's signal.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=899 sha1=fc5ea1ba560fdabf2d8ae3986ae2bd87be22ab07 @@@
# F6 barrage r3 (verbatim)

1. **Gradient Leakage/Contamination:** The proposal claims the eval probe is "detached," but the new teacher head operates on the same soft posterior $q$. Since $\nabla L_{pt}$ flows through the encoder via the softmax-jacobian path, the "detached" probe is no longer measuring a latent space evolved under F4 constraints; it is measuring a space explicitly shaped to satisfy the teacher. This is not a "probe" of an emergent property, but a direct readout of the teacher's gradient.

2. **Redundancy/Hidden Sweep:** The claim that this differs from `ctxw` (context weight) is superficial. By adding a gradient-carrying head on the soft posterior, you are functionally increasing the pressure on $q$ to align with $c$, which is exactly what a higher `ctxw` does, just via a different mathematical path. This is a disguised sweep of the same variable: alignment pressure.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=856 sha1=e8f024cdd9c547cd090d030a096f3c0ef95b8149 @@@
# F6 barrage r4 (verbatim)

1. **Gradient Leakage/Contamination:** The "soft teacher" reads the same posterior $q$ that the "detached probe" evaluates via argmax. While the probe is detached from the *graph*, the teacher is not. By optimizing the teacher to track $c$ via $q$, the model may learn to encode $c$ in a way that satisfies the teacher's softmax but remains "invisible" or flipped to the probe's linear read, potentially inflating the gap without solving the underlying representation collapse.

2. **Optimization Divergence:** Adding a $1.0$ weight teacher to an F4-exact base introduces a new, competing gradient source without adjusting the learning rate or adding a warmup. This risks destabilizing the latent space, turning a "lottery" of initialization into a "lottery" of gradient interference, rendering the F6-F4 delta uninterpretable.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=954 sha1=4bf0b432dddbe9d78b5133f714ad3cc3cf71a916 @@@
# F6 barrage r5 (verbatim)

1. **Gradient Leakage/Instability:** Introducing a soft-teacher head $\text{CE}(\text{softmax}(W_{pt}q + b_{pt}), c)$ with a weight of $1.0$ creates a secondary, unconstrained gradient path into the encoder. Since $q$ is the soft posterior, this is functionally a supervised signal on the latent distribution. Without a corresponding penalty or normalization, this risks "overpowering" the KL-rep term or inducing sudden collapses in the $z$-space, potentially masking the "flip" mechanism rather than solving it.

2. **Hidden Redundancy:** This is a disguised `ctxw` increase. By providing a gradient path via $q$ (soft) instead of $z$ (hard), you are simply smoothing the teacher's influence. If the "lottery" is driven by initialization, a smoother gradient won't fix a bad seed; it will only accelerate the convergence of a "lucky" one, making the $N=20$ sample size statistically insufficient to claim a mechanism shift.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=869 sha1=da9714e3485715594ead90002916855d7b48ff07 @@@
# F6 barrage r6 (verbatim)

1. **Gradient Leakage/Coupling:** The "soft teacher" reads $q$ (the posterior), while the existing "hard teacher" reads $z$ (the one-hot sample). Because $z$ is derived from $q$ via the reparameterization or sampling mechanism, the gradients from the soft teacher flow into the same encoder parameters as the hard teacher. This is not a "different path" but a parallel gradient signal on the same manifold, creating a disguised sweep of teacher-weighting rather than a mechanism flip.

2. **Optimization Instability:** Adding a new loss term ($L_{pt}$) with a weight of 1.0 without rescaling the original loss or adjusting the learning rate introduces a magnitude shift in the total gradient. This breaks the "F4 EXACT" constraint, making any improvement an artifact of altered gradient dynamics rather than the "soft teacher" architecture.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=888 sha1=b504744058928fd27e7d40745d1934f206ec136a @@@
# F6 barrage r7 (verbatim)

1. **Gradient Leakage via q-logits:** You claim the eval probe is "detached," but the soft teacher reads the same `q` (soft posterior) that the probe reads (via `argmax`). By adding a gradient path from $L_{pt}$ into the encoder via the softmax-jacobian, you are optimizing the latent representation to satisfy the teacher's linear projection. This is not "de-lotterying"; it is training the encoder to map to a specific head, potentially creating a "shortcut" that artificially inflates the probe's alignment without solving the underlying flip mechanism.

2. **Weight Unjustified:** $w=1.0$ for $L_{pt}$ is an arbitrary magnitude. Without a baseline or scaling relative to the KL-rep term, you risk gradient dominance or instability, making the "single change" a hidden hyperparameter sweep.

3. **Redundancy:** This is just `ctxw` rebranded as a loss term.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=930 sha1=f257dbe48198213604490f6a38a6daa386c06c21 @@@
# F6 barrage r8 (verbatim)

1. **Gradient Leakage/Redundancy**: The "soft teacher" reading $q$ is mathematically a proxy for increasing `ctxw`. Since $q$ is the distribution from which $z$ is sampled, penalizing $q$ directly is functionally identical to penalizing $z$ via a higher weight. It is a disguised sweep of the same hyperparameter.

2. **Instability Risk**: Adding a new MLP head with its own Adam state, initialized randomly, introduces a stochastic variable into a "frozen" base. This breaks the "F4 Exact" comparability; you are no longer testing a mechanism, but a new initialization's interaction with the encoder.

3. **Evaluation Gap**: If the soft teacher succeeds, it may do so by smoothing the latent space, which could artificially inflate the detached probe's accuracy without solving the "flip" mechanism. The probe remains detached, but the teacher is now actively shaping the manifold the probe measures.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=998 sha1=5026e02502a9fc259f05cb8e35fb2a357e2e1a0e @@@
# F6 barrage r9 (verbatim)

1. **Gradient Leakage via q-posterior:** The "soft teacher" reads $q$, which is the output of the encoder. By backpropagating through the softmax-jacobian path of the soft teacher, you are effectively introducing a second, smoother training signal for $z$. This is a disguised version of increasing `ctxw` (context weight); it doesn't isolate the "flip mechanism," it just changes the shape of the gradient pushing $z$.

2. **Weight Unjustification:** $w=1.0$ is arbitrary. Without a principled derivation or a controlled sweep, this is a "magic number" that could either over-power the KL-term or be negligible, making any "FIXED" result an artifact of this specific scalar rather than the architectural change.

3. **Convergence Instability:** Adding a new head with its own Adam state to a BPTT-50 carry-over chain without tuning the learning rate risks gradient spikes during the "smooth" transition, potentially masking the very lottery effects you aim to measure.
@@@END FILE r9.md @@@
