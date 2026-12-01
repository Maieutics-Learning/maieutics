# Archival bundle: src/evidence/u70/f8-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1.md bytes=981 sha1=1987fdb53edc46117a55e1b39c428d6e4da80d26
# - r10.md bytes=964 sha1=ddff6864dadc22a1a562fcc0b8a6a3aeac1d616f
# - r2.md bytes=944 sha1=effb0afc41c8861c22445c1b8809ed75a480e9f7
# - r3.md bytes=906 sha1=a63247787775dd6fef6040c768e7343c27951e60
# - r4.md bytes=950 sha1=73a3d8fb24fbf49d2014169af61815c1675e371a
# - r5.md bytes=966 sha1=d023fe1433a60347eb2146db4518036fdacdc67e
# - r6.md bytes=932 sha1=e2a50ece91faf692e7c020beddab642553ade551
# - r7.md bytes=958 sha1=8b12cf8c359e8823b91f122994bc847f5f141abc
# - r8.md bytes=983 sha1=31855cdc6ac2476e4e066263e56a4d0e96c77590
# - r9.md bytes=953 sha1=310b8c8fa824d3e97fc93e160c1d348590e48a2e
# - re1.md bytes=680 sha1=e3f34ef2d54123c85326d28961c5b6445d87cd52
# - re2.md bytes=37 sha1=93d1a77bf589258d77bffe3b4f0ce8801cccf2c3
# - re3.md bytes=37 sha1=20c3dc0012e547534bbb14fae651202e7b585d01
# - re4.md bytes=37 sha1=957a00492e8caa0643dd3aa4596c3b3472a4d80c
# Count: 14

@@@BEGIN FILE r1.md bytes=981 sha1=1987fdb53edc46117a55e1b39c428d6e4da80d26 @@@
# F8 barrage r1 (verbatim)

1. **Orientation Leak:** The proposal introduces a deterministic scalar `[0.5, 0, 0, 0]` to break permutation symmetry. However, by providing a canonical direction for a specific category, you are no longer testing "birth orientation" as a stochastic lottery, but rather the network's ability to utilize a provided hint. This transforms the experiment from a symmetry-breaking study into a bias-injection study.

2. **Comparability Break:** F8 is not a direct comparison to F4. By altering the initial manifold, you change the optimization landscape. Any "un-flipping" of catastrophe seeds may be a result of shifted convergence trajectories rather than the resolution of a symmetry accident.

3. **Verdict Logic Flaw:** If F8 succeeds, you cannot distinguish between "symmetry was the problem" and "the specific scalar 0.5 happened to be an effective prior for this task." The result is uninterpretable without a counter-tilt (e.g., `[0, 0, 0, 0.5]`).
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=964 sha1=ddff6864dadc22a1a562fcc0b8a6a3aeac1d616f @@@
# F8 barrage r10 (verbatim)

1. **Symmetry Breaking Leak:** The `[0.5, 0, 0, 0]` bias is not a neutral "tilt"; it is a privileged coordinate. If the model relies on this shared orientation to stabilize, the "un-flipping" of catastrophes isn't a correction of a birth-accident, but a shift in the optimization landscape. You are no longer testing the same hypothesis as F4.

2. **Comparability Break:** Because the bias is applied *at init* but the LR is *flat*, the relative magnitude of the bias vs. the gradient updates changes over 200 epochs. This introduces a hidden variable (time-dependent signal-to-noise) that makes a direct paired-diff against F4 mathematically suspect.

3. **Verdict Logic Gap:** The "locked probe rule" prevents usage-collapse from being a success, but it doesn't prevent "artificial success" via the bias. You lack a negative control (e.g., a random bias) to prove the effect is orientation-specific and not just "any non-zero init."
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=944 sha1=effb0afc41c8861c22445c1b8809ed75a480e9f7 @@@
# F8 barrage r2 (verbatim)

1. **Comparability Break:** The proposal lacks a "zero-tilt" control for the specific F8 seeds. Adding `0.5` to `be.w` shifts the mean of the initialization distribution. Without a baseline where the same seeds are run with a neutral shift (e.g., `0.0` or a symmetrical offset), you cannot distinguish between a "symmetry break" and a general shift in initialization variance or mean that improves convergence.

2. **Orientation Bias:** The choice of `[0.5, 0, 0, 0]` introduces a canonical direction. If the model recovers, it may be due to the bias aligning with a latent feature of the dataset rather than resolving the "birth" lottery. This leaks a prior into the metric.

3. **Verdict Logic:** "Un-flipping" is not defined. If a seed moves from "catastrophe" to "success," it is a success, not an "un-flip." The terminology obscures whether the mechanism is symmetry-breaking or simply improved initialization.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=906 sha1=a63247787775dd6fef6040c768e7343c27951e60 @@@
# F8 barrage r3 (verbatim)

1. **Orientation Leak:** The fixed bias `[0.5, 0, 0, 0]` introduces a canonical orientation that may correlate with the target mapping's internal representation. If the "flipped" births in F4 were simply mapping to a different but equidistant coordinate in the latent space, this scalar doesn't break symmetry—it shifts the origin. The metric may reflect a bias toward the $\text{be}_0$ axis rather than a resolution of the symmetry accident.

2. **Comparability Break:** By altering the init scalar while keeping seeds identical, you create a "paired" design that ignores the interaction between the new bias and the original random weights. If the original "catastrophe" seeds had weights that specifically conflicted with a $+0.5$ bias on $\text{be}_0$, the result is a confounding variable (bias vs. seed-specific weight) rather than a clean test of permutation symmetry.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=950 sha1=73a3d8fb24fbf49d2014169af61815c1675e371a @@@
# F8 barrage r4 (verbatim)

1. **Orientation Bias / Metric Leak:** The deterministic tilt `[0.5, 0, 0, 0]` introduces a canonical orientation that may correlate with the target mapping in the probe. If the probe's linear head is sensitive to the same bias, the $\geq 0.70$ threshold may be met via shared initialization artifacts rather than learned representation, invalidating the "un-flip" claim.

2. **Comparability Break:** By modifying the init scalar *after* F4, you break the "same seeds" control. The "paired F8-F4" analysis assumes the only variable is the tilt, but since the tilt interacts non-linearly with the random weights, you are testing a different basin of attraction, not just a "re-orientation."

3. **Verdict Logic:** "PERSISTS" is used as a result for "probe fails." This is a logical collapse; a failed probe should be "FIXED" (if the catastrophe is gone) or "FAILED," not "PERSISTS" (which implies the phenomenon survived).
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=966 sha1=d023fe1433a60347eb2146db4518036fdacdc67e @@@
# F8 barrage r5 (verbatim)

1. **Symmetry Breaking vs. Signal Leak:** Adding `0.5` to a single encoder bias is not a neutral symmetry break; it is a deterministic signal injection. Because this bias is shared across all births, it risks creating a "canonical" category that the network treats as a baseline, potentially masking the very permutation-symmetry failure you aim to diagnose.

2. **Comparability Break:** By altering the initialization scalar, you invalidate the "same seeds/same streams" constraint. While the RNG draws are identical, the starting point in the loss landscape is shifted. Any improvement in F8 over F4 is no longer attributable to the *absence* of a flip, but to the *presence* of a favorable starting gradient, rendering the paired-seed comparison a disguised sweep of different starting conditions.

3. **Verdict Logic:** If F8 "un-flips" the catastrophes, you cannot distinguish between a corrected mapping and a bias-driven collapse.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=932 sha1=e2a50ece91faf692e7c020beddab642553ade551 @@@
# F8 barrage r6 (verbatim)

1. **Symmetry-breaking vs. Bias-leakage**: The deterministic scalar `M.be.w = [0.5, 0, 0, 0]` does not merely break permutation symmetry; it introduces a canonical orientation. Because the probe is detached, any correlation between this fixed bias and the target metric is indistinguishable from a genuine "un-flip" unless a null-control with a different fixed bias (e.g., `[0, 0.5, 0, 0]`) is run.

2. **Comparability Break**: Comparing F8 (tilted) to F4 (untilted) via paired differences is invalid. The "tilt" changes the starting point of the optimization landscape. You aren't testing if the *birth* is the cause, but if a *specific coordinate shift* overrides the birth.

3. **Verdict Logic**: "Un-flipping" a catastrophe seed is a descriptive success but a logical failure. If the tilt "fixes" a seed, it proves the mechanism is sensitive to init-bias, not that the "lottery" was the sole driver.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=958 sha1=8b12cf8c359e8823b91f122994bc847f5f141abc @@@
# F8 barrage r7 (verbatim)

1. **Symmetry Break Leak:** The `M.be.w = [0.5, 0, 0, 0]` init introduces a canonical orientation that is not zero-centered. Because the encoder bias is trained normally after this tilt, the network can "remember" the initial direction via gradient updates, potentially leaking a prior into the metric that isn't present in F4. This transforms a symmetry-breaking test into a priming experiment.

2. **Comparability Break:** By modifying the initial state of a single scalar while keeping RNG seeds identical, you create a "near-identical" twin rather than a control. If F8 "un-flips" catastrophes, it is impossible to distinguish if the *tilt* solved the symmetry or if the *shift in the starting point* of the optimization trajectory happened to land the model in a different basin of attraction.

3. **Verdict Logic:** The "locked probe rule" prevents collapse, but not "pseudo-success" where the model simply learns the bias.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=983 sha1=31855cdc6ac2476e4e066263e56a4d0e96c77590 @@@
# F8 barrage r8 (verbatim)

1. **Symmetry-Breaking Leak:** The deterministic scalar `[0.5, 0, 0, 0]` is not a neutral tilt; it is a canonical anchor. By forcing a specific category to be "preferred" at birth, you are introducing a prior that may align with the latent structure of the data, transforming a symmetry-breaking experiment into a guided-initialization sweep.

2. **Comparability Break:** Since `be.w` is fixed and then trained normally, the gradient flow for the "tilted" category differs fundamentally from the other three from step zero. You are no longer comparing "same births" but "different starting manifolds." This invalidates the "same-stream" claim.

3. **Verdict Logic Flaw:** If F8 "un-flips" catastrophes, you cannot distinguish between *solving the symmetry accident* and *simply guiding the model toward the correct category* via the bias. The result is an interpretability failure: you've proven a bias helps, not that the lottery was the sole mechanism.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=953 sha1=310b8c8fa824d3e97fc93e160c1d348590e48a2e @@@
# F8 barrage r9 (verbatim)

1. **Symmetry Leak:** The proposed tilt `[0.5, 0, 0, 0]` is not a neutral symmetry-breaker; it is a strong prior for Category 0. By shifting the mean of the initial weights, you introduce a systematic bias toward one output channel. This risks a "false success" where the model converges to a trivial solution (Category 0 dominance) rather than recovering a meaningful mapping.

2. **Comparability Break:** Because the tilt is applied to the *initial* state but the model is then *trained* with the same flat LR, the "tilt" is not a constant; it is a starting point in a high-dimensional space. You are no longer testing "birth orientation," but rather whether a specific biased starting point steers the gradient descent away from the F4 catastrophe basins.

3. **Verdict Logic:** The "locked probe rule" prevents total collapse, but doesn't prevent "pseudo-convergence" where the bias masks the underlying lottery failure.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=680 sha1=e3f34ef2d54123c85326d28961c5b6445d87cd52 @@@
# F8 re-close re1 (verbatim)

STANDS

The proposal correctly addresses the symmetry-breaking vs. prior-leak dilemma by implementing a seed-dependent random direction for the encoder bias. By maintaining the F4-exact base (same RNG draws and streams) and using a paired-sample design (N=20), it isolates the "tilt" as the sole variable. The rejection of comparability-purity is logically consistent with the goal of testing basin shifts, and the "direction-vs-outcome" table provides a necessary tripwire to detect if specific tilt directions correlate with success, which would indicate a leak. The design is physically plausible and statistically sound for the stated objective.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=37 sha1=93d1a77bf589258d77bffe3b4f0ce8801cccf2c3 @@@
# F8 re-close re2 (verbatim)

STANDS
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=37 sha1=20c3dc0012e547534bbb14fae651202e7b585d01 @@@
# F8 re-close re3 (verbatim)

STANDS
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=37 sha1=957a00492e8caa0643dd3aa4596c3b3472a4d80c @@@
# F8 re-close re4 (verbatim)

STANDS
@@@END FILE re4.md @@@
