# Archival bundle: src/evidence/u70/f7-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1.md bytes=935 sha1=b03b348d568e2644fcebb4dce248da846e897ed4
# - r10.md bytes=928 sha1=c76f90305e03c41972075600f3a56ae15edfe1e0
# - r2.md bytes=923 sha1=b2226835dc0d3f0c9253d632553c9e9240183082
# - r3.md bytes=894 sha1=83512b7e580b8b254f926f22816fc18c9857bf9d
# - r4.md bytes=1012 sha1=f5069324b21d6c15a81ee64191be3e0561d4caaa
# - r5.md bytes=969 sha1=479b75016698ceb7670aefbe9331aa35fbdc87d0
# - r6.md bytes=874 sha1=86418fee05d4f95a0a18cb99f702c4d2960cba87
# - r7.md bytes=974 sha1=2163ec17a8dfa56426ee2605d21e37ba72c49efb
# - r8.md bytes=927 sha1=a51238a1476b8db250abaabbb7abeba2463dcff6
# - r9.md bytes=890 sha1=5c88ece9db1c74d9b48135d6978fe80f951bf982
# - re1.md bytes=37 sha1=7d2cfbd487fc7a75b01c5b683057ebada198a230
# - re2.md bytes=37 sha1=424c3296f0db4de66cd6c0619b8f44ad10ab223a
# - re3.md bytes=37 sha1=7b777078d07834258df6424f42de41a6ab23bd42
# - re4.md bytes=37 sha1=824de630256fff89fa6a2e4dd48ff82d09ab9647
# Count: 14

@@@BEGIN FILE r1.md bytes=935 sha1=b03b348d568e2644fcebb4dce248da846e897ed4 @@@
# F7 barrage r1 (verbatim)

1. **Comparability Break**: F7 is not a direct comparison to F4; it is a comparison of F4-initializations under a different optimizer trajectory. By altering the early gradient steps, you change the basin of attraction. You are no longer testing the same "birth" (initial state + objective), but a different "gestation" (initial state + modified path).

2. **Disguised Sweep**: The "single pre-registered value" (20 epochs) is an arbitrary constant. Without a corresponding "no-warmup" or "short-warmup" control for the same seeds, the claim that stabilization is due to the *ramp* specifically—rather than just a different initial step size—is unfalsifiable.

3. **Verdict Logic**: "Un-flipping" catastrophes (F4 $\rightarrow$ F7) proves path-dependency, not objective-soundness. If F7 succeeds, it doesn't validate the F4 objective; it proves the F4 objective is unstable without specific scheduling.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=928 sha1=c76f90305e03c41972075600f3a56ae15edfe1e0 @@@
# F7 barrage r10 (verbatim)

1. **Comparability Break:** F7 is not a direct comparison of "same-birth stabilization." By altering the LR trajectory in epochs 1..20, you shift the optimization manifold. Because Adam is stateful (momentum/variance), the model at epoch 21 is not the same "starting point" as F4 at epoch 21. You are comparing different trajectories, not just different paths to the same destination.

2. **Disguised Sweep:** The "single pre-registered value" (3e-4) is a fallacy. The ramp length (20 epochs) is an arbitrary hyperparameter. Without a counterfactual (e.g., 10 or 30 epochs), any improvement is an un-tuned observation, yet the design treats it as a controlled variable.

3. **Verdict Logic:** The "un-flip" table is descriptive but lacks a prior. If 2/8 catastrophes recover, is that stabilization or noise? The proposal lacks a statistical power threshold for "un-flipping" to justify the verdict.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=923 sha1=b2226835dc0d3f0c9253d632553c9e9240183082 @@@
# F7 barrage r2 (verbatim)

1. **Comparability Break:** The proposal lacks a mechanism to isolate "stabilization" from "divergence." By altering the LR path for the first 20 epochs, you invalidate the F4 baseline's trajectory. Since F4's failure mode is an early-epoch "flip" (lock-in), the F4-exact base is no longer a valid control; you are testing a different dynamical system, not a refined version of the same one.

2. **Hidden Sweep:** Claiming "single pre-registered value" is a disguise. The choice of 20 epochs (10% of training) is an arbitrary hyperparameter. Without a range or a theoretical basis for *why* 20 epochs solves the F4-catastrophe, this is a point-estimate sweep masquerading as a controlled experiment.

3. **Verdict Logic:** "Un-flipping" seeds is not a binary state. Without a lock on the gradient variance during warmup, you cannot distinguish between "stabilization" and "delayed catastrophe."
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=894 sha1=83512b7e580b8b254f926f22816fc18c9857bf9d @@@
# F7 barrage r3 (verbatim)

1. **Comparability Break**: Using the same 20 seeds from F4 to test "stabilization" is a disguised sweep for survivor bias. By fixing the seeds to those that previously failed, you are specifically mining for a recovery effect rather than testing the hypothesis of "lottery" robustness.

2. **Verdict Logic Flaw**: The primary metric (pooled probe $\ge$ 0.70) is decoupled from the per-seed "flip table." If 12/20 seeds improve but the pool remains < 0.70, the experiment is a "FAILURE" despite proving the warmup works. You are measuring a global bar with a local mechanism.

3. **Determinism Risk**: BPTT-50 carry-over with a changing LR schedule in Adam introduces non-linear momentum shifts. Without a reset of the optimizer state at epoch 1, the "warmup" is contaminated by the F4-exact base's initial step, making the 0$\to$3e-4 ramp mathematically imprecise.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=1012 sha1=f5069324b21d6c15a81ee64191be3e0561d4caaa @@@
# F7 barrage r4 (verbatim)

1. **Comparability Break**: The proposal compares F7 (warmup) to F4 (flat). However, the "Diagnosis" admits F4's failures are caused by "hard teacher slams" locking flips early. By altering the LR path, you are not testing the same objective, but a different convergence trajectory. This is a disguised sweep of "stabilization" rather than a verification of the original objective's robustness.

2. **Determinism/Momentum Leak**: The claim that "only early step sizes shrink" ignores that Adam's moving averages ($\text{m}_t, \text{v}_t$) are path-dependent. A linear warmup fundamentally changes the optimizer's state relative to the loss landscape. You aren't testing the same "births" in the same environment; you are testing a different interaction between the optimizer and the weights.

3. **Verdict Logic**: The "un-flip" table is descriptive, not predictive. It treats a trajectory change as a stabilization, potentially smuggling a "tuning" result into a "discovery" result.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=969 sha1=479b75016698ceb7670aefbe9331aa35fbdc87d0 @@@
# F7 barrage r5 (verbatim)

1. **Comparability Break**: The proposal claims "endpoint objective identical," but the treatment is a change in the optimizer's trajectory via the LR ramp. Because Adam tracks moving averages of gradients (m, v), the state at epoch 21 is fundamentally different from F4’s state. This is not a "stabilization" of the same path, but a different path entirely.

2. **Deterministic Leak**: "Smoke 1 seed" occurs *after* the design is locked but *before* countersigning. If the smoke test reveals a catastrophe or a failure in the ramp implementation, the "no selection" rule is compromised if the run is aborted or tweaked.

3. **Verdict Logic**: The "Primary" outcome uses a pooled probe $\ge 0.70$, but the "Sharpest read" focuses on per-seed flips. This creates a tension where the experiment could be a "statistical success" (pooled) while failing to "un-flip" the 8 specific catastrophes, blurring the verdict between FIXED and PARTIAL.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=874 sha1=86418fee05d4f95a0a18cb99f702c4d2960cba87 @@@
# F7 barrage r6 (verbatim)

1. **Comparability Break:** The proposal claims the "endpoint objective is identical," but changing the trajectory of the first 20 epochs fundamentally alters the starting state for the remaining 180. By modifying the optimization path, F7 is no longer a "stabilization" test of F4, but a different experiment entirely. 

2. **Smuggled Sweep:** While claiming a "single pre-registered value," the linear ramp is a hyperparameters-set (slope $\approx 1.5 \times 10^{-5}$ per epoch) that acts as a disguised sweep of the learning rate.

3. **Determinism/Validity Gap:** The "per-seed flip table" is a post-hoc descriptive, not a predictive bar. If F7 improves the 8 catastrophes, it doesn't prove stabilization; it proves the F4 "hard teacher" was an artifact of the initial LR spike, rendering the F4 baseline conceptually invalid for comparison.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=974 sha1=2163ec17a8dfa56426ee2605d21e37ba72c49efb @@@
# F7 barrage r7 (verbatim)

1. **Comparability Break (Momentum):** The proposal treats LR warmup as a "stabilization" of the path, but ignores that Adam's second-moment estimates ($v_t$) are cumulative. By altering the early trajectory, you change the adaptive learning rate scaling for the remainder of the 200 epochs. F7 is not a "calmer path" to the same destination; it is a fundamentally different optimization trajectory.

2. **Disguised Sweep (The "Lottery" Paradox):** The design claims to test "same-birth stabilization," yet the "Driver change" section mentions "Smoke 1 seed" post-battery. If any seed-specific behavior is observed during smoking, the "no selection" constraint is compromised.

3. **Verdict Logic Gap:** The Primary outcome requires $\text{probe} \geq 0.70$ (pooled). If F7 merely prevents 8 catastrophes but doesn't push the remaining seeds higher, the "FIXED" verdict is unreachable despite a "statistically significant" reduction in failures.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=927 sha1=a51238a1476b8db250abaabbb7abeba2463dcff6 @@@
# F7 barrage r8 (verbatim)

1. **Comparability Break:** The proposal claims the "endpoint objective" is identical because LR is flat from epoch 21. This is false. Adam's second-moment estimate ($v_t$) is an accumulation of squared gradients. By shrinking steps in epochs 1..20, you fundamentally alter the preconditioner for the remainder of the run. F7 is not "F4 with a calmer start"; it is a different trajectory in weight space.

2. **Smuggled Sweep:** While claiming a "single pre-registered value," the "Driver change" allows for a "Smoke 1 seed" test. If the smoke seed fails and the schedule is tweaked before the full N=20 run, it becomes a hidden tuning sweep, violating the "no tuning" constraint.

3. **Verdict Logic:** The "un-flip" metric for the 8 catastrophe seeds is a descriptive post-hoc analysis, not a blinded test. It risks cherry-picking "stabilization" without accounting for the global shift in $v_t$.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=890 sha1=5c88ece9db1c74d9b48135d6978fe80f951bf982 @@@
# F7 barrage r9 (verbatim)

1. **Comparability Break**: The proposal claims "endpoint objective identical," but the trajectory is the objective. By altering the early-step gradients via linear warmup, you are not testing stabilization of the same objective; you are testing whether a different path to the same attractor avoids the F4 "flip." This is a distinct treatment, not a control.

2. **Sweep Hygiene (Hidden)**: While claiming "no selection," the focus on the "8 F4-catastrophe seeds" effectively turns this into a targeted recovery sweep. If the pooled probe ≥0.70 is met primarily by rescuing those 8 seeds, the "pooled" metric masks a bifurcated result: the "lucky" seeds remain lucky, and the "unlucky" seeds are rescued. This creates an interpretability gap in the "Verdict" logic.

3. **Determinism**: No explicit lock on the Adam $\beta_1, \beta_2$ states during the ramp.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=37 sha1=7d2cfbd487fc7a75b01c5b683057ebada198a230 @@@
# F7 re-close re1 (verbatim)

STANDS
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=37 sha1=424c3296f0db4de66cd6c0619b8f44ad10ab223a @@@
# F7 re-close re2 (verbatim)

STANDS
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=37 sha1=7b777078d07834258df6424f42de41a6ab23bd42 @@@
# F7 re-close re3 (verbatim)

STANDS
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=37 sha1=824de630256fff89fa6a2e4dd48ff82d09ab9647 @@@
# F7 re-close re4 (verbatim)

STANDS
@@@END FILE re4.md @@@
