# Archival bundle: src/evidence/u70/f4-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1.md bytes=885 sha1=17bfa4b7ae7d0b996b1f3429794e7214d8d2d6cf
# - r10.md bytes=926 sha1=940d3ef67eddd6b8ea27d8a70cf149aaf49cfd69
# - r2.md bytes=848 sha1=de8c743878d4a1c81ac7663f45039efdbaca0e85
# - r3.md bytes=966 sha1=971b74916acc39f0f098564bdce27a7ffdd1a004
# - r4.md bytes=928 sha1=bdac9e787b0948d8cb0804ef9405582982720ee7
# - r5.md bytes=1009 sha1=7c2cd7b3a102e1600e269dde979da5ddd1b32366
# - r6.md bytes=972 sha1=1795c8a1bca19b06ece350d17ca56a379d33b9e8
# - r7.md bytes=891 sha1=1474a885b01161988ffa15b0145cc1107bf19151
# - r8.md bytes=1077 sha1=d815e25fee46cf1cde15829be94c8624c2826574
# - r9.md bytes=946 sha1=fc2598333df49c9ed0dd020614b2dd82205e9a81
# - re1.md bytes=37 sha1=871c0119534a81e3def5f245cfac75670caa9015
# - re2.md bytes=37 sha1=cbd79b34cd3898b47b26ea11776920df36162242
# - re3.md bytes=37 sha1=24032f8437d358bb2c5fcf13be9b6682a96ab1c1
# - re4.md bytes=37 sha1=3eefee8f95acf5ff0c588f0c2aab8e7d18684961
# Count: 14

@@@BEGIN FILE r1.md bytes=885 sha1=17bfa4b7ae7d0b996b1f3429794e7214d8d2d6cf @@@
# F4 barrage r1 (verbatim)

1. **Weight-Soundness Failure:** Increasing `U70N_CTXW` to 3.0 while keeping `L_pred`, `L_dyn`, and `L_rho` at 1.0 disrupts the loss landscape equilibrium established in F2. Specifically, the 3x pressure on the forced head creates a gradient imbalance that risks collapsing the latent space $z$ to over-index on context at the expense of the predictive stability required to maintain the $\text{gap} \ge 0.05$ bar.

2. **Stability/Attribution Conflict:** The proposal claims "deltas attribute cleanly" because only one constant changes. However, since $z$ is the bottleneck for both $\text{L\_ctx}$ and the primary task, a 3x weight shift is not a linear adjustment; it is a structural change to the objective function that likely triggers non-linear instability in BPTT-50, rendering the F2-exact base comparison invalid for attributing performance gains.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=926 sha1=940d3ef67eddd6b8ea27d8a70cf149aaf49cfd69 @@@
# F4 barrage r10 (verbatim)

1. **Stability Failure**: Raising `U70N_CTXW` from 1.0 to 3.0 without adjusting the learning rate (3e-4) or implementing a weight-decay/gradient-clipping adjustment specifically for the context head risks gradient explosion or catastrophic forgetting of the base `L_pred` task.

2. **Attribution Leak**: The proposal claims deltas attribute "cleanly" to the constant change. However, since the base is "F2 EXACT" (including the same seeds/inits), the 3x multiplier on `L_ctx` alters the loss landscape dynamics. This makes the "paired F4-F2 same-seed deltas" unreliable for attributing success to context-weighting alone, as it may simply shift the optimizer into a different local minimum that happens to satisfy the probe, rather than improving representation quality.

3. **Interpretability Gap**: The proposal fails to define how the 3x weight affects the "forcing cut" logic during backprop.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=848 sha1=de8c743878d4a1c81ac7663f45039efdbaca0e85 @@@
# F4 barrage r2 (verbatim)

1. **Causal Attribution Failure:** The proposal claims deltas will "attribute cleanly" because only `ctxw` changes. However, since $L_{ctx}$ is part of a joint loss function, increasing its weight alters the gradient landscape for *all* shared parameters (including $L_{pred}$ and $L_{dyn}$). This induces a non-linear shift in the optimization trajectory. A result of "Probe Pass" cannot be uniquely attributed to the weight increase alone, but to the specific local minima found under a different loss ratio.

2. **Stability Risk:** Increasing `ctxw` from 1.0 to 3.0 without adjusting the learning rate or implementing a gradient schedule (which the "UNCHANGED" section explicitly forbids) risks gradient explosion or "catastrophic forgetting" of the primary task, potentially breaking the existing F2-base stability.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=966 sha1=971b74916acc39f0f098564bdce27a7ffdd1a004 @@@
# F4 barrage r3 (verbatim)

1. **Weight-Soundness Failure:** Increasing `U70N_CTXW` from 1.0 to 3.0 without a corresponding decrease in other loss components or a learning rate adjustment creates a gradient imbalance. Since `L_pred`, `L_dyn`, and `L_rho` remain at 1.0, the total loss magnitude increases, effectively shifting the effective learning rate for the shared encoder. This makes the "single number change" a disguised shift in optimization dynamics, breaking the attribution of improvement solely to the context-weighting logic.

2. **Comparability Gap:** The proposal claims "deltas attribute cleanly" because only one constant changes. This is false. Because the loss is additive, changing one coefficient alters the relative gradient surface for all parameters. F4 is not a "sharpened" F2; it is a different optimization trajectory. Any gain in `probe` could be an artifact of higher total gradient pressure rather than the specific weight of `L_ctx`.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=928 sha1=bdac9e787b0948d8cb0804ef9405582982720ee7 @@@
# F4 barrage r4 (verbatim)

1. **Instability Risk:** Increasing `ctxw` from 1.0 to 3.0 without adjusting the learning rate (`3e-4`) or implementing a gradient scaling factor creates a loss-landscape imbalance. With `L_ctx` now dominating the gradient, the model is prone to "catastrophic forgetting" of the primary task (`L_pred`) or divergence during early epochs.

2. **Attribution Failure:** The proposal claims deltas will "attribute cleanly" to the `ctxw` constant. However, because the base is "F2 EXACT" (already trained/converged) but the proposal specifies "Retrain F4-architecture," the resulting delta is not a linear shift in weight but a divergence in training trajectory.

3. **Metric Paradox:** The "F4-FIXED" verdict requires `probe ≥0.70`. Since F2 missed this by 0.0055, the 3x pressure on `L_ctx` is a brute-force attempt to bridge a gap that likely requires architectural changes, not just weight scaling.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=1009 sha1=7c2cd7b3a102e1600e269dde979da5ddd1b32366 @@@
# F4 barrage r5 (verbatim)

1. **Causal Attribution Failure**: The proposal claims deltas will "attribute cleanly" because only `ctxw` changes. However, since `L_ctx` is a component of the total loss, increasing its weight changes the gradient landscape for the entire network during the 200-epoch train. This is a global optimization shift, not a modular parameter change; you cannot isolate the effect of `ctxw` from the resulting shift in the learned representations of `L_pred` and `L_dyn`.

2. **Training Instability**: Increasing `L_ctx` from 1.0 to 3.0 without adjusting the learning rate (3e-4) or implementing a loss-scaling schedule risks gradient explosion or premature convergence to a suboptimal local minimum, potentially breaking the "F2 EXACT" stability baseline.

3. **Evaluation Circularity**: Using the same "forcing cut" for both training and evaluation while increasing the weight of that specific cut creates a feedback loop that may inflate `ctxAcc` without improving actual z-content.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=972 sha1=1795c8a1bca19b06ece350d17ca56a379d33b9e8 @@@
# F4 barrage r6 (verbatim)

1. **Instability/Gradient Explosion**: Increasing `ctxw` from 1.0 to 3.0 without adjusting the learning rate (`3e-4`) or implementing a loss-scaling schedule creates a gradient imbalance. Since `L_ctx` is the primary teacher into $z$, a 3x weight increase likely triggers unstable updates or saturation in the $z$-projection, potentially breaking the "F2 EXACT" stability baseline.

2. **Attribution Failure**: The proposal claims deltas will "attribute cleanly" because only `ctxw` changes. However, since $z$ is the bottleneck for multiple losses (`L_ctx`, `L_pred`, `L_dyn`), increasing the weight of one fundamentally alters the optimization landscape. This is a disguised sweep of the loss-weight hyperparameter, not a clean linear scaling, making the "clean attribution" claim logically unsound.

3. **Under-specified Baseline**: It fails to define if the $z$-onehot forcing is applied *during* the $L_{ctx}$ calculation or only at eval.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=891 sha1=1474a885b01161988ffa15b0145cc1107bf19151 @@@
# F4 barrage r7 (verbatim)

1. **Weight-Soundness/Stability**: The proposal increases `L_ctx` from 1.0 to 3.0 without adjusting the learning rate or implementing a weight-decay offset. Given that `L_ctx` is the only dense teacher into `z`, a 3x increase in gradient magnitude for the context head—without a corresponding decrease in `L_pred` or `L_dyn`—risks gradient dominance. This will likely collapse the representation into a context-only feature map, breaking the balance required for the `gap ≥0.05` bar.

2. **Comparability/Determinism**: The proposal claims "deltas attribute cleanly" because seeds are identical. However, it fails to specify the floating-point precision for the new `ctxw` constant. If `ctxw` is not handled as a literal in the loss summation, non-deterministic rounding across different GPU architectures will invalidate the "F2 EXACT" baseline comparison.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=1077 sha1=d815e25fee46cf1cde15829be94c8624c2826574 @@@
# F4 barrage r8 (verbatim)

1. **Weight-Soundness Failure**: The proposal scales `L_ctx` by 3.0 without adjusting the learning rate or employing a gradient-scaling mechanism for the specific head. Given the BPTT-50 carry-over and Adam 3e-4, a 300% increase in context loss magnitude creates a gradient imbalance that threatens training stability and risks catastrophic interference with `L_pred` and `L_dyn`.

2. **Comparability Breakdown**: The claim that deltas attribute "cleanly" is false. Because `L_ctx` is a dense per-trial teacher, increasing its weight doesn't just "sharpen" the representation; it alters the optimization trajectory of the entire shared backbone. The F4-F2 delta is not a linear scaling of performance but a structural shift in how the network prioritizes context over prediction.

3. **Verdict Logic Gap**: The "F4-PERSISTS" verdict triggers on probe fail regardless of gap. If `ctxw 3.0` boosts probe to 0.71 but collapses the gap to 0.04, it is labeled "PARTIAL," masking the fact that the weight increase actively degraded the primary objective.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=946 sha1=fc2598333df49c9ed0dd020614b2dd82205e9a81 @@@
# F4 barrage r9 (verbatim)

1. **Stability Failure**: Increasing `ctxw` from 1.0 to 3.0 without adjusting the learning rate or implementing a weight-decay shift introduces a gradient magnitude imbalance. Since `L_ctx` is the only "dense per-trial teacher into z," tripling its weight creates a disproportionate gradient pull toward the context head, risking divergence or "catastrophic interference" with `L_pred` and `L_dyn` during BPTT-50.

2. **Attribution Breach**: The proposal claims "deltas attribute cleanly" because only one constant changes. However, because `L_ctx` is coupled with the z-representation, a 3x increase in loss weight fundamentally alters the optimization landscape, not just the result. This is a disguised sweep of the loss surface, making the "F2 EXACT" base a false equivalence for training stability.

3. **Unrunnable**: The proposal lacks a specified gradient clipping adjustment for the increased loss magnitude.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=37 sha1=871c0119534a81e3def5f245cfac75670caa9015 @@@
# F4 re-close re1 (verbatim)

STANDS
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=37 sha1=cbd79b34cd3898b47b26ea11776920df36162242 @@@
# F4 re-close re2 (verbatim)

STANDS
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=37 sha1=24032f8437d358bb2c5fcf13be9b6682a96ab1c1 @@@
# F4 re-close re3 (verbatim)

STANDS
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=37 sha1=3eefee8f95acf5ff0c588f0c2aab8e7d18684961 @@@
# F4 re-close re4 (verbatim)

STANDS
@@@END FILE re4.md @@@
