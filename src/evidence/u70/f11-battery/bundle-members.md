# Archival bundle: src/evidence/u70/f11-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1-forward-edit-correctness.md bytes=1154 sha1=450cd7c2b7d0c6878d29d2e907762ef09cd2b34c
# - r10-alternative-explanation.md bytes=989 sha1=ddfbac642da9d53458c96ffaeb5147ad4c99729f
# - r2-shuffle-boundary-honesty.md bytes=1026 sha1=2a68bf048653fdd85802506ae88ee91f92552ad4
# - r3-test-strength.md bytes=1009 sha1=799116d4f9a7ba6777cfe7336801582ad88879d1
# - r5-paired-comparison-validity.md bytes=977 sha1=7301bfd84a8ef92e4aff05e1d56ce964c97f2614
# - r6-scope-discipline.md bytes=879 sha1=a2980109879a3e9e2a62b3cfc1273b87b4a7722d
# - r7-leak-size-read.md bytes=992 sha1=a0c0b0b05a5ae62467d4ba297c4cf88f341ee05c
# - r8-determinism.md bytes=938 sha1=ff018d183037bc28a04f21272f90e37da3aaac3d
# - r9-halt-conditions.md bytes=973 sha1=d6c696ce5f599c9a43bc58747004009965ef068a
# - re1-gradient-coupling-answered.md bytes=784 sha1=18bee1d6ac1f4f704a151506716431a16759c3ca
# - re2-firewall-holds.md bytes=819 sha1=93b5e253a99a281feb27d17f445221c658e57b9a
# - re3-scope-clean.md bytes=725 sha1=321069a59e59555e859d7f4af0e46872a0e1b312
# - re4-residual-objection.md bytes=967 sha1=76e7eda7b00a7124508f73ba661ae1193ab0db77
# Count: 13

@@@BEGIN FILE r1-forward-edit-correctness.md bytes=1154 sha1=450cd7c2b7d0c6878d29d2e907762ef09cd2b34c @@@
=== R1 [forward-edit correctness: does fix (a) a] ===
1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique**: The premise claims a "forward-only" repair to a discrete latent state while asserting the backward path already implements a Straight-Through (ST) surrogate. This is logically inconsistent. If the forward pass was previously continuous (leakage), the backward pass was calculating gradients through a continuous function. Implementing a discrete step in the forward pass *without* an explicit `backward()` override or a `detach()`-based ST-gradient bridge in the graph will either: (a) trigger a `NaN/Undefined` gradient at the discontinuity, or (b) use the identity gradient of the discrete op (which is zero), killing the learning signal. A "two-line" forward fix cannot magically align with a pre-existing manual backward path unless that path was explicitly designed to ignore the forward op's actual derivative.

3. **Falsifier**: A gradient-check unit test comparing $\nabla_{input} \text{Loss}$ for the "fixed" forward pass vs. the manual backward logic. If $\text{grad}_{forward} \neq \text{grad}_{manual}$, the repair is an illusion.
@@@END FILE r1-forward-edit-correctness.md @@@

@@@BEGIN FILE r10-alternative-explanation.md bytes=989 sha1=ddfbac642da9d53458c96ffaeb5147ad4c99729f @@@
=== R10 [alternative explanation: one rival mecha] ===
1. **Alternative Explanation**: Any observed performance drop (REGRESSED) or stability (REPAIRED) may not be due to the removal of "posterior leak-through" via discrete latents, but rather a shift in the gradient landscape caused by changing the forward pass to a different stochasticity regime. The model may simply be failing to converge with the new forward-pass noise, regardless of "leakage."

2. **Killer Test**: **Ablated-Noise Baseline**. Run the original (leaky) forward pass but replace the discrete latent with a continuous Gaussian noise source of equivalent variance. If the performance gap persists between the "fixed" F11 and this "continuous-leaky" baseline, the result is an implementation artifact, not a leak-correction.

3. **Verdict**: **NEEDS-PATCH**. The paired-retrain logic is insufficient to isolate the specific mechanism of "leakage" from general training instability induced by changing the forward pass.
@@@END FILE r10-alternative-explanation.md @@@

@@@BEGIN FILE r2-shuffle-boundary-honesty.md bytes=1026 sha1=2a68bf048653fdd85802506ae88ee91f92552ad4 @@@
=== R2 [shuffle-boundary honesty: is read-point ] ===
1. **Verdict: NEEDS-PATCH**

2. **Critique:** The premise claims to isolate "posterior leak-through" via a forward-pass fix (`onehot(shuffled)` $\rightarrow$ `onehot(original)`), while asserting the backward ST-surrogate remains untouched. This is a contradiction in terms. If the forward latent was "never discrete" (leaking continuous values), the gradient path computed by the ST-surrogate was operating on a different manifold than the proposed "fixed" discrete state. By changing the forward projection, you are not just "stopping a leak"; you are changing the objective function the optimizer sees.

3. **Falsifier:** Compare the gradients of the "leaky" vs. "fixed" forward pass. If $\nabla_{latent}$ differs significantly at the shuffle-boundary, the "paired retrains" are not comparing the same model with/without a leak, but two different optimization trajectories. The "leak-size" becomes an artifact of convergence, not a measurement of information smuggling.
@@@END FILE r2-shuffle-boundary-honesty.md @@@

@@@BEGIN FILE r3-test-strength.md bytes=1009 sha1=799116d4f9a7ba6777cfe7336801582ad88879d1 @@@
=== R3 [test strength: do T1-T4 prove what they ] ===
1. **Verdict: NEEDS-PATCH.**

2. **Analysis:** The premise claims F11 isolates "posterior leak-through" via 20 paired retrains. However, altering the forward pass from continuous to discrete (ST) changes the fundamental optimization landscape, not just the "leak." Because the forward pass defines the objective function's surface, the "paired" seeds are no longer comparing the same model under different leaks, but two different model architectures. This introduces a massive confounding variable: the "repair" itself changes the training dynamics, making the "leak-size read" theoretically invalid.

3. **Hardest Falsifier:** Compare the *gradient variance* of the original vs. repaired models. If the repair is merely closing a leak, the variance should remain stable; if the "repair" fundamentally alters the latent space representation, the "leak" is a red herring and the performance shift is actually due to regularization/discretization effects.
@@@END FILE r3-test-strength.md @@@

@@@BEGIN FILE r5-paired-comparison-validity.md bytes=977 sha1=7301bfd84a8ef92e4aff05e1d56ce964c97f2614 @@@
=== R5 [paired-comparison validity: is same-seed] ===
1. **Verdict: NEEDS-PATCH.**

2. **Critique:** Paired-comparison using identical seeds is invalid here. You are altering the forward pass (discrete latent repair), which fundamentally changes the gradient flow and the loss landscape. Because the "forward change alters training dynamics," the same seed in F11 will traverse a different optimization trajectory than in F4. Any delta in performance cannot be attributed solely to the "repair" vs. "leak" but rather to the fact that the model is now optimizing a different objective function from step zero. You are comparing two different models, not two versions of the same model.

3. **Hardest Falsifier:** Run a "Null-Repair" control: re-run F4 seeds with a functionally identical but computationally distinct change to the forward pass. If the performance delta persists, your pairing is noise; the dynamics are seed-sensitive to the implementation, not just the logic.
@@@END FILE r5-paired-comparison-validity.md @@@

@@@BEGIN FILE r6-scope-discipline.md bytes=879 sha1=a2980109879a3e9e2a62b3cfc1273b87b4a7722d @@@
=== R6 [scope discipline: any second variable sm] ===
1. VERDICT: STANDS.

2. CRITIQUE: Scope is strictly locked to the forward-pass discrete latent fix. No leakage of hyperparameters (LR/Optimizer), architectural scale, or data-shuffling logic into the F11 track. The "two lines" constraint prevents the smuggling of secondary variables. By fixing the forward latent without altering the pre-existing ST surrogate in the backward pass, the experiment isolates the specific failure mode (posterior leak) without introducing confounding gradient dynamics.

3. HARD TEST: **Symmetry Breakdown.** Run a seed where the original "leaky" forward pass produced a high-confidence incorrect state. If the F11 repair shows an absolute performance drop (REGRESSED) while the paired-comparison remains stable, it proves the "win" was indeed a leak-driven artifact and not a learned feature.
@@@END FILE r6-scope-discipline.md @@@

@@@BEGIN FILE r7-leak-size-read.md bytes=992 sha1=a0c0b0b05a5ae62467d4ba297c4cf88f341ee05c @@@
=== R7 [leak-size read: descriptive vs verdict w] ===
1. **Verdict: NEEDS-PATCH**.
The "firewall" is porous. The proposal claims to isolate "posterior leak-through" via paired retrains, but this is a descriptive analysis, not a binary verdict. By allowing a "QUALIFIED" or "REPAIRED" status based on a "leak-size read," the author is smuggling a qualitative interpretation into a quantitative validation. If the "repair" only marginally shifts the probe, the "leak" was either negligible or the repair was ineffective—the current framework allows the researcher to claim victory (REPAIRED) even if the delta is statistically insignificant.

2. **Hardest Falsifier**: 
Perform a **Permutation Null Test**. Swap the "repaired" and "leaky" weights across the 20 paired trajectories. If the "leak-size read" cannot distinguish the repaired model from the leaky one at $p < 0.01$ across the seed distribution, the repair is cosmically irrelevant and the "win" was an artifact of training noise.
@@@END FILE r7-leak-size-read.md @@@

@@@BEGIN FILE r8-determinism.md bytes=938 sha1=ff018d183037bc28a04f21272f90e37da3aaac3d @@@
=== R8 [determinism: replication conventions int] ===
1. **Verdict**: NEEDS-PATCH.
2. **Falsifier**: The claim that "backward already implements the ST surrogate" while the "repair is forward-only" is a red flag for replication. If the forward pass was non-discrete (continuous), the gradients were flowing through a continuous path. Switching to a discrete forward pass *without* altering the backward pass to specifically handle the Straight-Through (ST) gradient identity ($\frac{\partial \text{out}}{\partial \text{in}} = 1$) creates a mismatch between the actual computation and the gradient approximation. 

**Hardest Test**: Perform a gradient check on the 2-line repair. If the backward pass is not explicitly coupled to the new discrete forward state, the "repair" is merely a projection at inference, and the training dynamics remain leaky. Without a verified $\nabla$ identity, the 20 paired retrains measure noise, not a fix.
@@@END FILE r8-determinism.md @@@

@@@BEGIN FILE r9-halt-conditions.md bytes=973 sha1=d6c696ce5f599c9a43bc58747004009965ef068a @@@
=== R9 [halt conditions: what stops a bad run] ===
1. **Verdict:** NEEDS-PATCH.

2. **Critique:** The premise assumes a "forward-only" repair is sufficient because the "gradient path pre-exists." This is a dangerous assumption in custom ST (Straight-Through) implementations. If the forward pass was previously continuous (non-discrete) but the backward pass was already treating it as a discrete jump (ST surrogate), the model was training on a gradient mismatch. Fixing the forward pass to be discrete without verifying the exact alignment of the surrogate gradient with the new discrete boundary risks introducing training instability or divergence that masks the "leak" effect.

3. **Falsifier:** Compare the gradient of the loss with respect to the latent state $\nabla_z L$ exactly one step before and after the repair. If $\nabla z_{old} \neq \nabla z_{new}$ despite the "gradient path pre-existing," the repair is not isolated and the paired-retrain is confounded.
@@@END FILE r9-halt-conditions.md @@@

@@@BEGIN FILE re1-gradient-coupling-answered.md bytes=784 sha1=18bee1d6ac1f4f704a151506716431a16759c3ca @@@
=== RE1 [does v1.1 answer the gradient-coupling object] ===
1. **Verdict: STANDS.**
The manual-coupling fact (backward uses analytic $q$, not forward op) successfully decouples the forward-pass repair from the gradient path, neutralizing the "incomplete patch" objection. T2 as a pre-smoke HALT gate prevents contaminated runs from entering the ledger.

2. **Hardest Falsifier: The "Phantom Convergence" Test.**
If the "REPAIRED" verdict is reached via absolute bars but the paired-retrain "leak-size" is negligible or negative, it proves the original "wins" were not leak-driven but rather stochastic noise or overfit to the specific $q$-implementation. The ultimate failure mode is a result where the repair is logically correct but numerically irrelevant to the performance delta.
@@@END FILE re1-gradient-coupling-answered.md @@@

@@@BEGIN FILE re2-firewall-holds.md bytes=819 sha1=93b5e253a99a281feb27d17f445221c658e57b9a @@@
=== RE2 [does the verdict firewall hold (absolute bars] ===
1. STANDS.

2. Falsifier: **The "Backward-Only" Gradient Hypothesis.** 
The premise claims the repair is "forward-only" because the ST surrogate already exists in the backward pass. However, if the original forward pass was non-discrete (continuous), the analytic gradient $\frac{\partial L}{\partial z}$ was likely operating on a different manifold than the intended discrete jump. The hardest test is to verify if the manual backward pass—which assumes a specific $\text{softmax}$ Jacobian—was actually mathematically consistent with the *incorrect* forward implementation. If the backward pass was "correct" for a "wrong" forward op, the paired retrains may show a "repair" that is actually just a shift in optimization landscape, not a fix of a leak.
@@@END FILE re2-firewall-holds.md @@@

@@@BEGIN FILE re3-scope-clean.md bytes=725 sha1=321069a59e59555e859d7f4af0e46872a0e1b312 @@@
=== RE3 [any remaining second variable or scope breach] ===
1. **Verdict: STANDS.**
2. **Hardest Falsifier:** The "Manual-coupling" claim (Section 5b.1). Since the forward pass is corrected to be discrete (one-hot) but the backward pass relies on a pre-existing ST surrogate (Section 3), there is a risk of a gradient-mismatch at the boundary of the repair. If the `dqlog` derivation in `:273-277` implicitly assumed the previous (incorrect) forward-pass continuity to function, the "repair" will trigger a catastrophic collapse in the 20 paired retrains. The test is whether the `REPAIRED` verdict persists when the backward pass is forced to use the actual (now discrete) forward output rather than the analytic surrogate.
@@@END FILE re3-scope-clean.md @@@

@@@BEGIN FILE re4-residual-objection.md bytes=967 sha1=76e7eda7b00a7124508f73ba661ae1193ab0db77 @@@
=== RE4 [strongest residual objection not covered by v] ===
1. **Verdict: STANDS** (conditional on the firewall in 5b.3).

2. **Hardest Falsifier: The "Gradient-Mismatch" Divergence.** 
Since the backward pass is manually coupled (analytic $q$) and doesn't use autograd on the forward op, there is a risk of a mathematical mismatch between the actual forward mapping and the surrogate gradient. If the "two-line repair" changes the forward latent mapping such that the analytic gradient in the backward pass no longer approximates the true steepest ascent of the loss, the model will not converge to the same local minima as the leaked version. 

**The Test:** Compare the gradient norm of the repaired forward pass vs. the analytic surrogate. If $\nabla_{true} \cdot \nabla_{surrogate} < \epsilon$, the "repair" isn't just removing leak—it's breaking the learning signal. The "REGRESSED" verdict would then be a failure of optimization, not a loss of leaked data.
@@@END FILE re4-residual-objection.md @@@
