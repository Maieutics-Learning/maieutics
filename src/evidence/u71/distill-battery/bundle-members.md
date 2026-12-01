# Archival bundle: src/evidence/u71/distill-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dr1.md bytes=589 sha1=6f49fadb9b683939762b6a359b1fe3e7d6fca069
# - dr2.md bytes=518 sha1=56644f27b0739c0cfe8325c079424945e1da0b9b
# - dr3.md bytes=549 sha1=fdb225935dc45beefb482da525c3f98b01a63915
# - dr4.md bytes=568 sha1=32e9e4ffe39cdd567e36b5ac0b70ba355f165529
# - r1.md bytes=658 sha1=5499982caf9a0bb7c63ad026b91d3452c6356f3d
# - r10.md bytes=605 sha1=16278e946808dfe59ee82d48dda0645d66ccec90
# - r2.md bytes=848 sha1=7649ce02d7c7e787e700ac570a73131e7c0b179f
# - r3.md bytes=827 sha1=b135a09762bd2a4a8995afcad17809b2d25a3d28
# - r4.md bytes=571 sha1=3ecda84898dfb9d4ef58fd92bdf89141bd5471e6
# - r5.md bytes=800 sha1=469cba5ad6ae57d6f4866ecd55ff030f2c6b128c
# - r6.md bytes=753 sha1=49ba0cf6ca36cb4e7526790bad0936816f8b4d42
# - r7.md bytes=731 sha1=57196291822cb4524f88ff1b4b8d9539d3acef64
# - r8.md bytes=556 sha1=2655e4fc17eb56961b737aaaed90eb4194f7ef54
# - r9.md bytes=771 sha1=10f129a87c578ed1c580cd655678deaa578218a0
# - re1.md bytes=656 sha1=0a0243bec45b1ea4ba11feb0867fba3018533919
# - re2.md bytes=611 sha1=eb506cd66985f75ebff8b76f6c9db49b3b7e61d4
# - re3.md bytes=617 sha1=a595a766172fd8b119bdc85886f79057fb08c68d
# - re4.md bytes=606 sha1=dae5a05aa9effb25a12d3da354862001b5cb1874
# Count: 18

@@@BEGIN FILE dr1.md bytes=589 sha1=6f49fadb9b683939762b6a359b1fe3e7d6fca069 @@@
# DISTILL delta dr1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Seed overlap (100..119) between oracle labels and control arm creates a data leakage risk; if the "same pool" refers to the training set, the D4 control is tainted.

2. **Hardest hole**: The "POOL-TEACHES" demotion logic. If the control arm (F14-exact arch) passes the bars on the same pool, you've effectively proven the teacher's distillation is providing zero marginal utility over base architecture priors. This renders the "DISTILLED" verdict a fluke of seed variance rather than a property of the distillation process.
@@@END FILE dr1.md @@@

@@@BEGIN FILE dr2.md bytes=518 sha1=56644f27b0739c0cfe8325c079424945e1da0b9b @@@
# DISTILL delta dr2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Oracle labels on the same pool as training creates a leakage loop that invalidates the "distilled" verdict; you are measuring memorization, not distillation.

2. **Hardest hole**: The "HARD oracle labels" on the same seed pool (100..119) used for training. If the student is evaluated on a pool it has already seen oracle labels for - even if "teacher contact" was grep-blocked - the gradient is contaminated. You've built a lookup table, not a student.
@@@END FILE dr2.md @@@

@@@BEGIN FILE dr3.md bytes=549 sha1=fdb225935dc45beefb482da525c3f98b01a63915 @@@
# DISTILL delta dr3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: "HARD oracle labels on the SAME pool" introduces catastrophic data leakage if the student is evaluated on the same seeds used for distillation, rendering "DISTILLED" verdicts statistically meaningless.

2. **The Hole**: The "POOL-TEACHES" demotion logic fails to account for the variance in seed-based performance. If the teacher is redundant on seeds 100..119 but superior on the general distribution, your "demotion with teeth" is a false positive driven by narrow-pool overfitting.
@@@END FILE dr3.md @@@

@@@BEGIN FILE dr4.md bytes=568 sha1=32e9e4ffe39cdd567e36b5ac0b70ba355f165529 @@@
# DISTILL delta dr4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**. Oracle labels on the *same* pool as the distilled set creates a massive data leakage risk; you are validating on the training distribution, not a true OOD shift.

2. **The Hole:** The "DISTILLED" verdict is contaminated. If the control arm fails $\ge 1$ bar but the student passes, you haven't proven distillation - you've proven the student overfit the specific seed-pool (100..119) while the control didn't. Without a strictly disjoint held-out set for the "DISTILLED" label, the delta is a tautology.
@@@END FILE dr4.md @@@

@@@BEGIN FILE r1.md bytes=658 sha1=5499982caf9a0bb7c63ad026b91d3452c6356f3d @@@
# DISTILL barrage r1 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Lacks explicit regularization or weight-decay constraints; without them, a "DISTILLED" verdict on train/held is indistinguishable from simple overfit/memorization of the soft-label distribution.

2. **The Falsifier**: A "Zero-Shot" probe on a synthetic, out-of-distribution (OOD) seed pool that maintains the teacher's logic but rotates the feature space. If the student fails the OOD probe while passing the "unfamiliar" seed pool, the student has merely memorized the teacher's mapping of the specific seed-space (fingerprinting) rather than distilling the underlying heuristic (structure).
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=605 sha1=16278e946808dfe59ee82d48dda0645d66ccec90 @@@
# DISTILL barrage r10 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Architecture-identity (param equality) in D2/T18 is logically inconsistent with "compression is the point" (1 student vs 3 brains); you cannot have parametric equality while reducing model capacity.

2. **Falsifier**: Cross-entropy on soft labels without hard-label grounding on the unfamiliar set. If the student mimics the teacher's *uncertainty* (entropy) rather than the *decision boundary*, high probe scores on unfamiliar data may indicate mimicry of the teacher's noise fingerprint rather than distillation of the underlying logic.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=848 sha1=7649ce02d7c7e787e700ac570a73131e7c0b179f @@@
# DISTILL barrage r2 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Student architecture is "F14-exact" (member size), but the objective is "compression" relative to the "three brains" (F10 vote). The proposal lacks a formal capacity constraint or parameter count verification to prove the student is actually smaller than the teacher aggregate; without this, "compression" is a claim, not a mechanism.

2. **The "Ghost" Fingerprint Test**: Evaluate the student on a set of adversarial "null-labels" (inputs the teacher never saw but the student might have overfit via soft-label leakage). If the student's output distribution on unfamiliar data mirrors the teacher's *noise* rather than its *signal*, the DISTILLED verdict is a result of over-parameterized mimicry (memorization of the soft-label distribution) rather than actual knowledge transfer.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=827 sha1=b135a09762bd2a4a8995afcad17809b2d25a3d28 @@@
# DISTILL barrage r3 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Arch-identity (param equality) between a single student and a three-brain F10 vote is mathematically impossible without drastic underparameterization or weight-sharing hacks; "exact-arch" is contradictory to "compression is the point."

2. **The Gradient Fingerprint Test**: If the student mimics soft labels via high-capacity overfitting rather than structural compression, the "DISTILLED" verdict is a false positive. Use a Singular Vector Canonical Correlation Analysis (SVCCA) between the teacher's latent space and the student's; if the student's representation of "unfamiliar" data maps to the teacher's manifold without having seen the seeds, it's distillation. If it only maps on "pool-seen" data, it is mere memorization of the soft-label distribution.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=571 sha1=3ecda84898dfb9d4ef58fd92bdf89141bd5471e6 @@@
# DISTILL barrage r4 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Architecture-identity (param equality) in D2/T18 is logically inconsistent with "student = one member size" if F14 is not precisely 1/3 of F10; compression ratio is undefined.

2. **Falsifier**: Evaluate on a "synthetic-unfamiliar" set where soft-label entropy is high but ground-truth is deterministic. If the student matches the teacher's uncertainty (soft-label mimicry) without matching the ground truth, the DISTILLED verdict measures distribution-mimicry (fingerprinting), not knowledge acquisition.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=800 sha1=469cba5ad6ae57d6f4866ecd55ff030f2c6b128c @@@
# DISTILL barrage r5 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Architecture-identity (param equality) in D2/T18 is logically inconsistent with a "student" mimicking a "teacher" of different scale/capacity; you cannot have param equality across different-sized brains.

2. **The "Ghost-Weight" Test**: If the student achieves $\text{probe} \geq 0.70$ on unfamiliar seeds using an architecture that is not a strict subset of the teacher, but the teacher's soft-labels were generated via a temperature-scaled softmax that masks architectural bias, the DISTILLED verdict is uninterpretable. You cannot distinguish between genuine knowledge distillation and the student simply learning the teacher's specific quantization/rounding artifacts (fingerprinting) rather than the underlying F10 distribution.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=753 sha1=49ba0cf6ca36cb4e7526790bad0936816f8b4d42 @@@
# DISTILL barrage r6 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Proposal fails to define the "unfamiliar" set's provenance; if the student's "unfamiliar" eval set overlaps with the teacher's original training distribution (even if disjoint from the 20 seeds), the DISTILLED verdict is a leakage artifact, not compression.

2. **Falsifier**: Execute a "Symmetry Probe": Compare student performance on the 20 seeds vs. a mirrored/permuted version of the same seeds. If the student maintains $\text{probe} \ge 0.70$ on the seeds but crashes on the permutation, it is merely memorizing the F10 ledger's specific mapping (overfitting to the seed pool) rather than distilling the underlying logic. This decouples "distillation" from "lookup table behavior."
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=731 sha1=57196291822cb4524f88ff1b4b8d9539d3acef64 @@@
# DISTILL barrage r7 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Architecture identity (param equality) is insufficient for distillation verification; lack of weight-decay or regularization specs for a "compression" claim makes the gap between solo and ensemble performance mathematically ambiguous.

2. **The Fingerprint Test**: Compute the Jacobian of the student's output relative to the input for a set of "unfamiliar" samples. If the student's gradient manifold mirrors the teacher's ensemble manifold (high cosine similarity) despite the compression ratio, it's distillation. If it merely captures the mean of the soft labels without the teacher's curvature, it's simple regression, rendering "DISTILLED" a semantic failure.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=556 sha1=2655e4fc17eb56961b737aaaed90eb4194f7ef54 @@@
# DISTILL barrage r8 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Ambiguous "student = one member size" mapping to "F14-exact-arch" creates an undefined parameter gap; compression ratio is implied but not quantified.

2. **Falsifier**: Run a control student on the same disjoint pool using a random-init F14-arch with the same capacity. If the "PERSISTS" baseline probe exceeds 0.70 on unfamiliar data due to architectural priors or seed-leakage, the "DISTILLED" verdict is indistinguishable from simple capacity-based overfit or architectural coincidence.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=771 sha1=10f129a87c578ed1c580cd655678deaa578218a0 @@@
# DISTILL barrage r9 (verbatim, 2026-11-28)

1. **NEEDS-PATCH**: Lack of specific regularization or weight-decay constraints on the F14 student makes "DISTILLED" indistinguishable from simple overfit memorization of soft-labels.

2. **The Overfitting/Capacity Paradox**: If the F14 student's capacity allows for raw memorization of the 20 disjoint seeds, a high "DISTILLED" probe on unfamiliar data is meaningless without a lower-bound constraint on the student's entropy. Specifically: if the student achieves $\text{probe} \ge 0.70$ on unfamiliar data but shows $\approx 1.0$ agreement on the 20 seed samples, the result is a lookup table, not a distilled representation. The "memorization discriminator" must be a quantitative divergence check, not a descriptive one.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=656 sha1=0a0243bec45b1ea4ba11feb0867fba3018533919 @@@
# DISTILL re-close re1 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. The student-teacher agreement on "unfamiliar" sets is filed descriptively (ungated), creating a massive leakage vector for the student to overfit the distillation target via the specific seeds 100..119 without a rigid, pre-committed quantitative metric for "agreement."

2. **Hardest Hole:** Lack of a formal control student (rejected/queued) means you cannot decouple the distillation gain from simple parameter-count variance or optimizer-luck. Without a baseline student trained on the same pool *without* the F14-exact mimicry, the "DISTILLED" status is a claim, not a proof.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=611 sha1=eb506cd66985f75ebff8b76f6c9db49b3b7e61d4 @@@
# DISTILL re-close re2 (verbatim, 2026-11-28)

1. **Verdict**: NEEDS-PATCH. Distribution shift between "pool-seen" and "unfamiliar" is insufficiently bounded; lack of a control student (rejected/queued) invalidates the distillation gain versus simple overparameterization.

2. **Hardest Hole**: The "unfamiliar" set is defined by a dwell-time/index offset (U(s)=2000+s), but without the SVCCA/Jacobian trace, there is no proof that the student is learning the teacher's logic rather than memorizing the soft-label distribution of the disjoint pool. The "distilled" claim rests on agreement, not generalization.
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=617 sha1=a595a766172fd8b119bdc85886f79057fb08c68d @@@
# DISTILL re-close re3 (verbatim, 2026-11-28)

1. Verdict: NEEDS-PATCH.
The "unfamiliar" set is insufficiently isolated. Defining it as $U(s)=2000+s$ on the FULL v1.1 rows implies a sliding window or offset within the same distribution; without a formal distribution shift or hard-split verification, this is just a delayed-seen set, not true OOD.

2. Remaining Hole: 
Lack of a control student. Without a baseline student trained from scratch on the same pool (sans distillation), the "agreement" metrics are meaningless; you cannot decouple the distillation effect from simple over-fitting to the shared seed pool.
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=606 sha1=dae5a05aa9effb25a12d3da354862001b5cb1874 @@@
# DISTILL re-close re4 (verbatim, 2026-11-28)

1. **Verdict:** NEEDS-PATCH. The "student-vs-teacher agreement" on unfamiliar sets is filed descriptively/ungated, rendering the OOD metric a post-hoc narrative rather than a pre-registered quantitative bound.

2. **Remaining Hole:** Lack of a formal convergence criterion or distance metric for the "student-vs-member equality" (T18c). Claiming equality based on parameter count (1/3 brain-count) is a structural observation, not a functional proof of mimicry. Without a specified $\epsilon$-threshold for weight/gradient alignment, "equality" is undefined.
@@@END FILE re4.md @@@
