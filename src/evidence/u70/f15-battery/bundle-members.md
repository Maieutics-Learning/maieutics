# Archival bundle: src/evidence/u70/f15-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-v11-confirm.md bytes=390 sha1=30216eaab08c57ae361f7b87007331fa795de3a3
# - dc2-v11-confirm.md bytes=380 sha1=ce5c9d2318bd54a4841347a11ae676aa1b8a9b61
# - r1-pool-size.md bytes=1166 sha1=1e23ecfd52b00870934dc0b4263c1f6a44627d88
# - r10-alternative.md bytes=1261 sha1=cf7750cf9bb630bc1171ce4e11ad7830dd4bd351
# - r2-schedule.md bytes=1068 sha1=d6051bbda8b360f17e0292ef4a75289a03a76783
# - r3-eval-meaning.md bytes=1136 sha1=331aea6b1c17160031f93d3016c75d1f50abe9d2
# - r4-bars.md bytes=1130 sha1=503653bbe911a92265135014b3048c75a0350055
# - r6-disjointness.md bytes=1097 sha1=2998b3e3098b015cfab90f61de8de62535641740
# - r7-determinism.md bytes=1155 sha1=3ec29c5b1d84d5731876fa5d6ddaccd1d31d5dc5
# - r8-scope.md bytes=988 sha1=7a69a4b82b7632235425d7b70ae98df737d846f5
# - r9-halts.md bytes=1097 sha1=b891edf25aeea178340883c43949c1ec2ee7d802
# - re1-v11-stepcount.md bytes=1113 sha1=606bb91237bfd9607cf5cc3615d5f367ef6bc468
# - re2-v11-hiddenreset.md bytes=1042 sha1=5dde3fb11bb38b13faf8cff96199ca941f15bfef
# - re3-v11-poolmean.md bytes=951 sha1=2f54d08a85d4286bb494f578b1d34ea437894716
# - re4-v11-bars.md bytes=999 sha1=4efcb26cca9d34cc095dd719e92a57a71e1db52c
# Count: 15

@@@BEGIN FILE dc1-v11-confirm.md bytes=390 sha1=30216eaab08c57ae361f7b87007331fa795de3a3 @@@
# F15 confirm dc1 (verbatim, 2026-11-28)

Angle: confirm: was T9(d) step-count micro-patch (200 optimizer + 1200 chunk) applied cleanly, any zero-remnant or new-scope issue

1. **CONSISTENT**
2. T9(d) explicitly mandates a halt-gate verification of 200 optimizer steps and 1200 chunk-updates per seed, matching F14 compute exactly and preventing scope creep via implicit step-count shifts.
@@@END FILE dc1-v11-confirm.md @@@

@@@BEGIN FILE dc2-v11-confirm.md bytes=380 sha1=ce5c9d2318bd54a4841347a11ae676aa1b8a9b61 @@@
# F15 confirm dc2 (verbatim, 2026-11-28)

Angle: confirm: do re2-rejection (hidden reset unchanged F14 behavior) and queued-rivals filing hold, anything still blocking countersign

1. **CONSISTENT**
2. T9(d) explicitly binds the 1200 chunk-update count to a HALT gate, and the "queued rivals" (block-interleave/shuffled-order) are formally excluded from the current wave's scope.
@@@END FILE dc2-v11-confirm.md @@@

@@@BEGIN FILE r1-pool-size.md bytes=1166 sha1=1e23ecfd52b00870934dc0b4263c1f6a44627d88 @@@
# F15 barrage r1 — pool size (verbatim, 2026-11-28)

Angle: pool size: is K=8 the right diversity-vs-exposure trade, does 25 exposures/trajectory risk underfit-confound

1. **Pool Size/Exposure**: $K=8$ is an arbitrary hedge. With 200 epochs total, each trajectory is seen 25 times. Given GRU64 capacity, this is high-risk for overfit-to-pool rather than generalization. If $K=8$ fixes the "held-out" collapse, it's likely due to increased sample diversity, not a fix for the underlying capacity-distribution mismatch.

2. **Confound**: 25 exposures per trajectory is sufficient for the model to memorize the mapping of the 8 specific paths, potentially mimicking "learning" while remaining brittle. This risks confounding *distributional breadth* with *simple sample augmentation*.

3. **Verdict**: **NEEDS-PATCH**.

4. **Hardest Falsifier**: Compare the "Held-out TRUE" probe against a "Pool-out TRUE" probe (evaluating on a trajectory from the pool of 8 that was *not* used in a specific gradient update). If the model performs better on the pool-out than the held-out, you have not solved the generalization gap; you have merely expanded the memorization set.
@@@END FILE r1-pool-size.md @@@

@@@BEGIN FILE r10-alternative.md bytes=1261 sha1=cf7750cf9bb630bc1171ce4e11ad7830dd4bd351 @@@
# F15 barrage r10 — alternative (verbatim, 2026-11-28)

Angle: alternative: one rival mechanism for any F15 outcome plus its cheapest killer test

1. **Alternative Mechanism**: The observed "lift" in F15 is not a result of trajectory diversity, but rather a regularization effect stemming from the round-robin schedule acting as a implicit batch-normalization or noise-injection process, preventing the model from over-indexing on a single-path manifold.

2. **Cheapest Killer Test**: **Permuted-Single-Path Baseline**. Train a model on the same total number of steps and the same 8 trajectories, but present them as 8 separate blocks of 25 epochs (sequential) rather than round-robin. If the "lift" persists, the mechanism is trajectory-count (diversity); if it vanishes, the mechanism was the schedule's temporal interleaving (regularization).

3. **Verdict**: **STANDS**. The experimental design is tight, the pool is disjoint, and the metric path is frozen.

4. **Hardest Falsifier**: **Cross-Seed Variance Analysis**. If $\text{Var}(\text{Pool-Train})$ is significantly higher than $\text{Var}(\text{Single-Train})$, the model is merely oscillating between local minima of different trajectories rather than converging on a robust latent representation.
@@@END FILE r10-alternative.md @@@

@@@BEGIN FILE r2-schedule.md bytes=1068 sha1=d6051bbda8b360f17e0292ef4a75289a03a76783 @@@
# F15 barrage r2 — schedule (verbatim, 2026-11-28)

Angle: schedule: does round-robin e-mod-8 smuggle order/curriculum effects, is there a cleaner schedule at identical steps

1. **Analysis**: Round-robin $e \pmod 8$ is a naive shuffle. While it maintains total step parity with F14, it introduces a periodic sequence of 8 distinct trajectories. If the model picks up on the sequence index (position in the 8-cycle), it may develop a temporal bias or a "slot-based" memory that doesn't generalize to the held-out set, which lacks this rhythmic structure. This is not a "curriculum" in the intentional sense, but it is an unintended periodic signal. A cleaner schedule would be a random permutation of the pool per epoch to break the $e \pmod 8$ periodicity.

2. **Verdict**: **NEEDS-PATCH**.

3. **Hardest Falsifier**: Compare the `HELDOUT-TRUE` performance of the $e \pmod 8$ schedule against a run using a randomly shuffled pool per epoch. If the shuffled pool outperforms the round-robin, the "win" was merely overfitting to the periodicity of the training loop.
@@@END FILE r2-schedule.md @@@

@@@BEGIN FILE r3-eval-meaning.md bytes=1136 sha1=331aea6b1c17160031f93d3016c75d1f50abe9d2 @@@
# F15 barrage r3 — eval meaning (verbatim, 2026-11-28)

Angle: eval meaning: is pool-mean the right TRAIN quantity, or should TRAIN stay single-canonical

1. **Verdict: NEEDS-PATCH**.

2. **Reasoning**: Using pool-mean for TRAIN quantity creates a fundamental mismatch in the "training surface" versus "evaluation surface." If the model is trained on a pool of 8 trajectories but evaluated on a single-canonical "TRUE" interventional path, you are measuring the model's ability to generalize *across* trajectories, not its ability to resolve the latent state of a *specific* trajectory. If TRAIN is a pool-mean, the "win" is merely an averaging effect (smoothing), not a causal inference of the latent state. TRAIN must remain single-canonical to prove the model actually learned the mapping from observation to latent state, rather than just learning a centroid of the distribution.

3. **Falsifier**: Compare `TRAIN-pool-mean` vs. `TRAIN-single-trajectory` (where the single trajectory is one of the 8 used in the pool). If the pool-mean is high but the single-trajectory probe is low, the model is simply averaging, not inferring.
@@@END FILE r3-eval-meaning.md @@@

@@@BEGIN FILE r4-bars.md bytes=1130 sha1=503653bbe911a92265135014b3048c75a0350055 @@@
# F15 barrage r4 — bars (verbatim, 2026-11-28)

Angle: bars: are F14 bars fair unchanged on a new training surface, or does the surface change demand re-derivation

1. **Verdict: NEEDS-PATCH**.
2. **Reasoning**: F14 bars measure a model overfit to a single trajectory ($\text{steps}=200, \text{diversity}=1$). F15 shifts to a round-robin surface ($\text{steps}=200, \text{diversity}=8$). This is not a neutral swap; it is a fundamental change in the optimization landscape. Using F14 bars as a fixed benchmark ignores the expected regularization effect of multi-trajectory training. If F15 "fails" to hit F14's train-probe but "wins" on held-out, the F14 bars render the result ambiguous (underfit vs. generalized). Re-derivation of the "success" threshold is required to account for the diversity-induced variance.
3. **Hardest Falsifier**: **Cross-Pool Variance Test**. Compare $\text{Var}(\text{probe})$ across the 8 pool-trajectories vs. the single F14 trajectory. If the variance is high but the mean matches F14, the "win" is a stochastic artifact of the pool selection, not a structural improvement in context-inference.
@@@END FILE r4-bars.md @@@

@@@BEGIN FILE r6-disjointness.md bytes=1097 sha1=2998b3e3098b015cfab90f61de8de62535641740 @@@
# F15 barrage r6 — disjointness (verbatim, 2026-11-28)

Angle: disjointness: does P(s) stay disjoint from held-out s+20 and across s, what leak survives T9

1. **Analysis**: Disjointness is mathematically guaranteed by the pool formula $P(s) = \{1000 + s \cdot 8 + k, k=0..7\}$. For any seed $s \in [0, 19]$, the maximum index is $1000 + 19 \cdot 8 + 7 = 1159$. The held-out set starts at $s+20$ (index $20$ for seed $0$, or generally indices $20..39$ in the original seed space). Since $1000 > 39$, there is zero index overlap between training pools and held-out sets. T9 (ledger grep) ensures no seed index is reused across $s$. No leak survives.

2. **Verdict**: STANDS.

3. **Hardest Falsifier**: A "Cross-Seed Correlation Attack." If the `u70nGenPath` or `u70nGenObs` functions utilize a global seed or shared state rather than strictly localizing to the provided $s$, the disjointness of indices is an illusion; the model would be leaking information via the generator's internal state. Verify that $\text{Gen}(s_i)$ and $\text{Gen}(s_j)$ are statistically independent for all $i \neq j$.
@@@END FILE r6-disjointness.md @@@

@@@BEGIN FILE r7-determinism.md bytes=1155 sha1=3ec29c5b1d84d5731876fa5d6ddaccd1d31d5dc5 @@@
# F15 barrage r7 — determinism (verbatim, 2026-11-28)

Angle: determinism/replication: what replaces F14 bit-identical sanity now that training moved

1. **Technical Analysis**: F14's bit-identical sanity relied on a static `(path, obs)` pair per seed. Moving to a round-robin schedule of 8 trajectories introduces state-dependency on the sequence of batches. To maintain F12-level rigor, the "sanity" must shift from *input-identity* to *trajectory-permutation invariance*. If the model is truly learning the context-inference root cause and not the specific sequence of the round-robin, shuffling the 8 trajectories within $\text{P(s)}$ must yield bit-identical convergence (given fixed seed/Float64). If results diverge, the "distribution effect" is actually a "sequence-order effect."

2. **Verdict**: **NEEDS-PATCH**.

3. **Hardest Falsifier**: The **Permutation Test**. Run two identical retrains per seed: one with the standard round-robin and one with a randomly shuffled sequence of the same 8 trajectories. If the $\text{HELDOUT-DEGRADES}$ gap closes in one but not the other, the effect is a curriculum artifact, not a distribution property.
@@@END FILE r7-determinism.md @@@

@@@BEGIN FILE r8-scope.md bytes=988 sha1=7a69a4b82b7632235425d7b70ae98df737d846f5 @@@
# F15 barrage r8 — scope (verbatim, 2026-11-28)

Angle: scope: any second variable (LR/epochs/steps changed in disguise)

1. **Verdict**: STANDS.
2. **Analysis**: The premise strictly isolates the training distribution. By fixing total gradient steps (200 epochs across 8 trajectories), the model cannot smuggle a win via increased exposure or modified learning rate. The round-robin schedule is a linear permutation of the F14 single-trajectory regime; it changes the *sequence* of samples, not the *volume* of updates. The use of a pre-registered disjoint pool $P(s)$ prevents leakage from the held-out set (seeds 20..39).
3. **Hardest Falsifier**: A "Step-Count Audit." Compare the exact number of optimizer `.step()` calls in the F15 round-robin loop against the F14 single-trajectory loop. If F15 executes $>200$ steps per seed, the "identical steps" claim is falsified, and the result is a confounding variable of increased training duration rather than distributional diversity.
@@@END FILE r8-scope.md @@@

@@@BEGIN FILE r9-halts.md bytes=1097 sha1=b891edf25aeea178340883c43949c1ec2ee7d802 @@@
# F15 barrage r9 — halts (verbatim, 2026-11-28)

Angle: halts: what stops a bad run

1. **Verdict**: NEEDS-PATCH.

2. **Halt Logic**: The premise lacks a defined "circuit breaker" for the compute wave. Because the total steps are held constant (200 epochs round-robin), the run cannot be halted by a traditional convergence metric without biasing the distribution effect. There is no specified early-stop criterion based on the F14 gap failure; if the model diverges or collapses early in the round-robin, the current plan blindly completes the 200 epochs.

3. **Hardest Falsifier**: The "Distribution-Step Trade-off." Since you are swapping 1 trajectory $\times$ 200 epochs for 8 trajectories $\times$ 25 epochs (total 200 updates), any "improvement" in held-out performance may be a byproduct of reduced over-fitting (regularization via diversity) rather than a "verified root cause" of the distribution. A rival mechanism is simply **reduced epoch-overfit**. The cheapest killer test: a control run of 1 trajectory $\times$ 25 epochs. If the gap remains, your "diversity" claim is falsified.
@@@END FILE r9-halts.md @@@

@@@BEGIN FILE re1-v11-stepcount.md bytes=1113 sha1=606bb91237bfd9607cf5cc3615d5f367ef6bc468 @@@
# F15 re-close re1 — step-count (verbatim, 2026-11-28)

Angle: step-count T9(d): does asserting 1200 chunk-updates per seed enforce identical-steps, what evasion survives

**Verdict: NEEDS-PATCH**

1. **T9(d) Ambiguity:** Asserting "1200 chunk-updates" is insufficient. If the 8-trajectory round-robin introduces different gradient accumulation or weight-update frequencies compared to the 200-epoch single-path baseline, the "identical total steps" claim is a category error. You are equating *iterations* with *updates*.
2. **Evasion:** The "hidden reset each epoch" gloss fails to address if the 8-trajectory interleaving introduces implicit temporal correlations or prevents the model from overfitting to a single path's specific noise profile.
3. **Blocking Factor:** Without a formal mapping of `[Seed x Epoch]` $\rightarrow$ `[Global Step]`, you cannot prove isolation. If the update-to-data ratio changes, the "distribution effect" is confounded by optimization dynamics.

**Requirement:** Provide a step-by-step trace of one seed's update cycle vs. the F14 baseline to prove $\Delta \text{steps} = 0$.
@@@END FILE re1-v11-stepcount.md @@@

@@@BEGIN FILE re2-v11-hiddenreset.md bytes=1042 sha1=5dde3fb11bb38b13faf8cff96199ca941f15bfef @@@
# F15 re-close re2 — hidden-reset (verbatim, 2026-11-28)

Angle: hidden-reset gloss vs periodicity: does hidden reset each epoch kill the slot-memory rival

**Verdict: NEEDS-PATCH**

1. **Hidden-Reset Ambiguity:** The "gloss" fails to technically decouple the hidden state reset from the trajectory switch. If `hidden_reset` occurs at the epoch boundary regardless of whether the trajectory changes, the "periodicity" is a side-effect of the loop, not a controlled variable. You cannot claim to isolate the distribution effect while conflating it with a state-wipe.
2. **Step-Count Validation:** T9(d) asserts 1200 updates, but without a verified trace of the `e-mod-8` logic, the "identical total steps" claim is an assertion, not a proof.
3. **Blocking Factor:** The interaction between the round-robin schedule and the hidden-reset mechanism creates a confounding variable. You are testing "multi-trajectory training" and "periodic state-clearing" simultaneously. To STAND, you must decouple the reset trigger from the trajectory index.
@@@END FILE re2-v11-hiddenreset.md @@@

@@@BEGIN FILE re3-v11-poolmean.md bytes=951 sha1=2f54d08a85d4286bb494f578b1d34ea437894716 @@@
# F15 re-close re3 — pool-mean (verbatim, 2026-11-28)

Angle: pool-mean category-error gloss: is pool-mean the right TRAIN quantity now

**Verdict: STANDS**

1. **Step-count T9(d):** Resolved. Total budget is fixed; round-robin distribution does not alter global step count, maintaining isolation of the training distribution variable.
2. **Hidden-reset:** Resolved. Explicit resets at epoch start negate periodicity/leakage risks associated with the 8-trajectory cycle.
3. **Pool-mean category-error:** Resolved. Defining the TRAIN quantity as the pool-mean (with min/max as descriptive variance) correctly aligns the metric with the stochastic nature of the expanded training set.
4. **Bars/Variance:** Resolved. Use of F14 verbatim bars ensures the delta is purely a result of the distribution shift, not a moving target.

**Blocking:** None. The protocol now technically isolates the "single vs. multi-trajectory" effect. Proceed to smoke test.
@@@END FILE re3-v11-poolmean.md @@@

@@@BEGIN FILE re4-v11-bars.md bytes=999 sha1=4efcb26cca9d34cc095dd719e92a57a71e1db52c @@@
# F15 re-close re4 — bars (verbatim, 2026-11-28)

Angle: bars-unchanged plus variance descriptive: do unchanged F14 bars plus pool spread avoid tuning-to-reviewers

**VERDICT: STANDS**

1. **Step-Count/T9(d):** Valid. Total updates per seed are invariant; only the trajectory-switching frequency changes.
2. **Hidden Reset:** Necessary. Resetting hidden states at epoch start prevents the GRU from treating the 8-trajectory loop as a single long sequence, ensuring the "distribution effect" is the only variable.
3. **Pool-Mean:** Resolved. Using the pool mean as the representative value while filing the min/max prevents cherry-picking and corrects the category error.
4. **Bars/Variance:** Acceptable. Reusing F14 bars while reporting pool spread provides the necessary statistical context to determine if the "TRUE-gap" collapse is systemic or stochastic.

**Blockers:** None. The proposal isolates the training distribution without leaking into hyperparameter tuning. Proceed to smoke tests.
@@@END FILE re4-v11-bars.md @@@
