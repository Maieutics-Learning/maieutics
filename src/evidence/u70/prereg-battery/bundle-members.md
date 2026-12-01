# Archival bundle: src/evidence/u70/prereg-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - index.json bytes=384 sha1=0764f6dfc5a83cab3b02cb4b35a19de08b6eb970
# - r1-implementability.md bytes=769 sha1=2a5258885385dbcf250f8814bda65f18998dd0c3
# - r10-coherence.md bytes=858 sha1=0a3da76f46cb58a270fdb7ec8c5cad66e0c7d127
# - r2-statistics-power.md bytes=814 sha1=bbf4833d73b6b7cf4cc420e91092c013ed33313b
# - r3-metrology-grace.md bytes=877 sha1=628e070ab1e174d5f248c316dadcb5e584c889b2
# - r4-causality-ablation.md bytes=851 sha1=dc082a90f57deec217d971778c978eeaa094b94b
# - r5-collapse-KL.md bytes=795 sha1=d901ff0318ba33b59fa0bb26b5e11688163606f9
# - r6-baselines-controls.md bytes=830 sha1=e270d599887f16bbbe6788d4f6a8930705d56e59
# - r7-logging-gradients.md bytes=920 sha1=8984dd86a32e5d986ae31cb46fd1b74c9a63296f
# - r8-scope-thresholds.md bytes=770 sha1=c849bfb04ccfca441b47321b3442a28c60552a5a
# - r9-failure-taxonomy.md bytes=904 sha1=67aeccdc89bcfd54544e35c0fd703b42512b33f2
# - re1-training-discipline.md bytes=587 sha1=ac45ce39143738ead269f20615319ff65b9af958
# - re2-paired-causality.md bytes=780 sha1=36db4c984e51bb65ea79cc3605a2faf58b834e3b
# - re3-collapse-guard.md bytes=725 sha1=0ab2cf8e0e3fa8eee9a7f2c246ca2f6c702d8edf
# - re4-metrology-FTD.md bytes=586 sha1=e147eecd74fccedab2013c41b57a9e4d5fa205b8
# - reclose-index.json bytes=155 sha1=33b4a09c60345a3016a24d7436ad2195bf765629
# Count: 16

@@@BEGIN FILE index.json bytes=384 sha1=0764f6dfc5a83cab3b02cb4b35a19de08b6eb970 @@@
[{"i":1,"d":"implementability","n":728},{"i":2,"d":"statistics-power","n":773},{"i":3,"d":"metrology-grace","n":837},{"i":4,"d":"causality-ablation","n":808},{"i":5,"d":"collapse-KL","n":759},{"i":6,"d":"baselines-controls","n":787},{"i":7,"d":"logging-gradients","n":873},{"i":8,"d":"scope-thresholds","n":725},{"i":9,"d":"failure-taxonomy","n":862},{"i":10,"d":"coherence","n":823}]
@@@END FILE index.json @@@

@@@BEGIN FILE r1-implementability.md bytes=769 sha1=2a5258885385dbcf250f8814bda65f18998dd0c3 @@@
# U70-prereg scout 1 (implementability)

1. **Kill-shot:** The "batch=whole 300-trial run" training specification is computationally incompatible with the "best-by-train-loss" 5-restart selection process for a GRU-64. Processing 300 sequential steps as a single batch triggers vanishing/exploding gradients in the BPTT window and prevents the model from learning the temporal dependencies required to pass G1 (detDelay) and G3 (maskedAcc). The model will either fail to converge or collapse to a reactive policy (V1), rendering the causal-use gap (G4) uninterpretable.

2. **Cheapest Fix:** Change "batch=whole 300-trial run" to "truncated BPTT (window=25)" or "stochastic mini-batching over shuffled trial-segments," and lock the number of restarts to 5 per seed-path.
@@@END FILE r1-implementability.md @@@

@@@BEGIN FILE r10-coherence.md bytes=858 sha1=0a3da76f46cb58a270fdb7ec8c5cad66e0c7d127 @@@
# U70-prereg scout 10 (coherence)

1. **Kill-shot:** G4 (Functional Use) is uninterpretable due to a logical contradiction between the "paired per-seed" requirement and the "V4-ablation gap" across models. V3 and V4 are distinct model variants (different weights/architectures), not the same seed-run under different conditions. A "paired" test requires the *same* seed-run to be subjected to two different interventions. Since V4 is a separate model variant, the $\geq 0.05$ gap is a cross-model comparison, rendering the "paired" constraint impossible and the resulting p-value/significance meaningless.

2. **Cheapest Fix:** Drop "paired per-seed" for G4. Redefine the V4-ablation gap as a pooled mean difference ($\text{mean}(V3) - \text{mean}(V4) \geq 0.05$) across the 20 seeds, consistent with the "per-seed rows + pooled descriptives" logging format.
@@@END FILE r10-coherence.md @@@

@@@BEGIN FILE r2-statistics-power.md bytes=814 sha1=bbf4833d73b6b7cf4cc420e91092c013ed33313b @@@
# U70-prereg scout 2 (statistics-power)

1. **Kill-shot:** The N=20 per variant is statistically underpowered to reliably detect the G4 causal-use gap ($\ge 0.05$) against the reference oracle gap (+0.20), especially given the high variance of discrete latent ($z$) transitions in small-scale GRUs. With a binary/categorical outcome at the action level, N=20 provides insufficient resolution to distinguish a genuine functional use from stochastic noise or "lucky" seed-runs, risking a Type II error where G4 fails despite the architecture being functionally correct.

2. **Cheapest Fix:** Lock a minimum effect size for the V3-V4 gap (e.g., $\ge 0.10$) as the requirement for G4, or increase N to $\ge 60$ per variant to ensure the delta is statistically significant beyond the noise floor of the 300-trial paths.
@@@END FILE r2-statistics-power.md @@@

@@@BEGIN FILE r3-metrology-grace.md bytes=877 sha1=628e070ab1e174d5f248c316dadcb5e584c889b2 @@@
# U70-prereg scout 3 (metrology-grace)

1. **Kill-shot:** The `detDelay` (detection delay) metric is uninterpretable because the "censoring at dwell end" is not mathematically reconciled with the `grace=10` window. If a switch occurs and the model fails to detect it within the dwell period, it is censored; however, the `FA` (False Alarm) metric simultaneously penalizes "wrong" predictions outside the grace window. This creates a measurement paradox: a delayed detection that exceeds the dwell but falls within `grace` is simultaneously a "correct" delayed response and a "false" alarm.

2. **Cheapest Fix:** Lock `detDelay` to be measured *only* within the `grace=10` window. Any detection occurring at $t > \text{dwell}$ or $t > 10$ is recorded as a "Failure to Detect" (FTD) rather than "censored," ensuring the delay CDF and FA rates are mutually exclusive and additive.
@@@END FILE r3-metrology-grace.md @@@

@@@BEGIN FILE r4-causality-ablation.md bytes=851 sha1=dc082a90f57deec217d971778c978eeaa094b94b @@@
# U70-prereg scout 4 (causality-ablation)

1. **The Kill-Shot:** The causal-use test (G4) is underdetermined. Comparing V3 (full) to V4 (shuffled $z$) only proves the action selector uses *some* information from the $z$ bottleneck; it does not prove the selector uses the *context* representation specifically. Because the $\rho$-head (reliability) is not ablated in V4, the model can maintain a high $\rho$-estimate in $h_t$ and use that to gate a default action, bypassing the shuffled $z$ while still appearing to "integrate" based on the oracle gap.

2. **The Fix:** Amend G4 to require a dual-intervention: $z$ must be shuffled AND the $\rho$-head must be zeroed/ablated. The "causal-use bar" ($\geq 0.05$ gap) is only interpretable if the reliability signal is silenced, forcing the agent to rely solely on the latent context $z$ for the action.
@@@END FILE r4-causality-ablation.md @@@

@@@BEGIN FILE r5-collapse-KL.md bytes=795 sha1=d901ff0318ba33b59fa0bb26b5e11688163606f9 @@@
# U70-prereg scout 5 (collapse-KL)

1. **Kill-shot:** The anti-collapse package is insufficient. A 1% uniform mixture on categoricals prevents mathematical singularity but does not prevent "soft collapse" where the model ignores the latent $z$ and over-relies on the GRU $h$ to drive $p(c)$. Since $L_{rep}$ is weighted at only 0.1 and the $z$-posterior $q(z|x,h)$ is driven by the same $h$ that drives the output, the model will likely converge to a state where $z$ is a constant or a trivial function of $x$, passing the $\ge 50\%$ usage gate (via $q$ entropy) while failing to provide a causal mechanism for context.

2. **Fix:** Implement a $\beta$-VAE style $\beta$-weight on $L_{rep}$ (e.g., $\beta=2.0$) or a strict minimum entropy constraint on $q(z)$ to force information bottlenecking.
@@@END FILE r5-collapse-KL.md @@@

@@@BEGIN FILE r6-baselines-controls.md bytes=830 sha1=e270d599887f16bbbe6788d4f6a8930705d56e59 @@@
# U70-prereg scout 6 (baselines-controls)

1. **Kill-shot:** V4 (shuffled/frozen $z$) is an insufficient causal control for the "integration failure" verdict. Because V3 includes a $\rho$-head that is *explicitly* not derived from $z$ (per Arch Sec II), the action selector can bypass $z$ and rely solely on the $\rho$-head and $h$ to maintain context-awareness or drive behavior. A drop in `actionAcc` during $z$-shuffling proves $z$ is *sufficient* for the gap, but its absence doesn't prove $z$ is *necessary* if $h$ provides a redundant path.

2. **Cheapest Fix:** Redefine G4. The "causal-use bar" must require the $z$-shuffling gap to be significantly larger than the gap produced by a V5 (no $\rho$-head) baseline, or explicitly mandate that $\rho$-head outputs be routed *through* $z$ to ensure a single causal bottleneck.
@@@END FILE r6-baselines-controls.md @@@

@@@BEGIN FILE r7-logging-gradients.md bytes=920 sha1=8984dd86a32e5d986ae31cb46fd1b74c9a63296f @@@
# U70-prereg scout 7 (logging-gradients)

1. **Kill-shot:** The "best-by-train-loss" selection criterion (5 restarts) violates the "no post-data sweeps" and "no peeking" constraints. Selecting the best seed via train-loss before the held-out replication creates a selection bias—essentially a "mini-sweep"—that invalidates the fixed $N=20$ per-seed independence required for the G1-G5 gates.

2. **Fix:** Lock the seed selection. Use the first successful convergence or a pre-determined seed index. If restarts are required, the $N=20$ must be the average of the restarts or a strictly blind random draw from the 5, not a performance-based selection.

3. **Added value:** Previous scouts missed the conflict between "fixed N=20/variant" and "best-by-train-loss." A performance-based selection is a hyperparameters-optimization step masquerading as a seed-run, inflating the reported $p̂(c)$ and $actionAcc$ metrics.
@@@END FILE r7-logging-gradients.md @@@

@@@BEGIN FILE r8-scope-thresholds.md bytes=770 sha1=c849bfb04ccfca441b47321b3442a28c60552a5a @@@
# U70-prereg scout 8 (scope-thresholds)

1. **The Kill-Shot:** The G4 "causal-use" bar is mathematically underspecified. It requires `actionAcc(V3) - actionAcc(V4) ≥ 0.05`, but `actionAcc` is defined as "posterior-guided." In V4 (shuffled/frozen $z$), the "posterior" is by definition corrupted. If the model uses the corrupted $z$ to act, the gap is trivial. If the model ignores $z$ and defaults to `cueActAcc`, the gap is merely the difference between V3's performance and the baseline. The prereg fails to define if the action selector in V4 is *forced* to use the shuffled $z$ or *allowed* to ignore it.

2. **The Fix:** Lock the V4 action selector to the corrupted $z$ (forced-use) and define the gap as: `actionAcc(V3) - max(cueActAcc, actionAcc(V4)) ≥ 0.05`.
@@@END FILE r8-scope-thresholds.md @@@

@@@BEGIN FILE r9-failure-taxonomy.md bytes=904 sha1=67aeccdc89bcfd54544e35c0fd703b42512b33f2 @@@
# U70-prereg scout 9 (failure-taxonomy)

1. **Kill-shot:** The failure taxonomy is logically incomplete. It defines "Integration failure" as $p̂(c)$ being good but the $do(z\text{-shuffle})$ action gap being low. However, it fails to account for the "Shortcut Success" scenario: where the model achieves high $actionAcc$ via $h_t$ (deterministic history) while $z_t$ (stochastic latent) is collapsed or ignored. Because $h_t$ is not intervened upon in V4, a model could pass G1 (context) and G4 (action) via $h_t$ alone, rendering the $z$-shuffle a null-op and the "Integration" verdict misleading.

2. **Fix:** Add a $do(h\text{-shuffle})$ or $do(h\text{-freeze})$ intervention to V4. Alternatively, lock G5 (no-collapse) as a prerequisite for G4; if $z$ is collapsed, any action success is attributed to $h_t$, triggering a "Representation failure (Latent Collapse)" verdict regardless of $actionAcc$.
@@@END FILE r9-failure-taxonomy.md @@@

@@@BEGIN FILE re1-training-discipline.md bytes=587 sha1=ac45ce39143738ead269f20615319ff65b9af958 @@@
# U70-prereg re-close 1 (training-discipline)

1. STANDS.
2. The 10/10 barrage identified a "best-by-train-loss" selection bias in v1.0. v1.1 explicitly bans this "mini-sweep" and mandates a single restart per seed-path tied to the initial RNG.
3. The addition of the truncated BPTT window (50) with state carry-over and a 1.0 grad-clip provides a concrete, reproducible training discipline that prevents the instability previously masking selection bias.
4. Prior reviews overlooked the "best-by" loophole; v1.1 closes this by enforcing a fixed-seed trajectory. No new flaws introduced.
@@@END FILE re1-training-discipline.md @@@

@@@BEGIN FILE re2-paired-causality.md bytes=780 sha1=36db4c984e51bb65ea79cc3605a2faf58b834e3b @@@
# U70-prereg re-close 2 (paired-causality)

STANDS.

1. **Causal Rigor:** v1.1 correctly implements the "forced-use" or "z-shuffle" for V4, moving from a vague "causal-use control" to a precise paired intervention. This eliminates the risk of V4 being a separate training fluke.
2. **Ablation Gap:** The explicit requirement for `actionAcc(V3) - max(cueActAcc, actionAcc(V4)) ≥ 0.05` prevents the model from claiming functional latent use if the behavior is actually driven by the reactive cue-follow floor (V1).
3. **G5 Integration:** By gating G4 behind G5 (no-collapse), the patch prevents "lucky" accuracy gains from being misidentified as successful neural representation.

Prior reviews missed that v1.0’s G4 was an unbound comparison; v1.1 anchors it to the V4-shuffle.
@@@END FILE re2-paired-causality.md @@@

@@@BEGIN FILE re3-collapse-guard.md bytes=725 sha1=0ab2cf8e0e3fa8eee9a7f2c246ca2f6c702d8edf @@@
# U70-prereg re-close 3 (collapse-guard)

STANDS.

1. **Collapse-Guard Fixed:** v1.1 correctly addresses the barrage by replacing "mean latent-usage" (v1.0) with "latent-usage $\ge$ 50% of categories AND rep-KL... on $\ge$ 18/20 seeds." This prevents a few high-entropy seeds from masking a collapsed majority.
2. **G5/G4 Dependency:** The explicit "G5 fail $\rightarrow$ representation failure REGARDLESS of actionAcc" prevents the previous flaw where behavioral success (G4) could override a collapsed latent space.
3. **Z-Probe Addition:** The new `z-only probe p(c|z alone) \ge 0.70` is a critical safeguard; it ensures the latent actually encodes the context rather than the GRU simply bypassing $z$ to achieve accuracy.
@@@END FILE re3-collapse-guard.md @@@

@@@BEGIN FILE re4-metrology-FTD.md bytes=586 sha1=e147eecd74fccedab2013c41b57a9e4d5fa205b8 @@@
# U70-prereg re-close 4 (metrology-FTD)

1. STANDS.
2. v1.1 correctly replaces "censored" with "FTD (failure to detect)" and explicitly mandates that these are recorded rather than silently omitted. This resolves the barrage finding regarding biased delay distributions.
3. The update to G1 (FTD $\le$ 10%) now aligns with the recording mandate, ensuring a hard failure threshold rather than a soft censoring window.
4. No new flaws introduced; the shift from "censored" to "FTD" maintains logical consistency with the U64e conventions while tightening the metrology for Phase E gating.
@@@END FILE re4-metrology-FTD.md @@@

@@@BEGIN FILE reclose-index.json bytes=155 sha1=33b4a09c60345a3016a24d7436ad2195bf765629 @@@
[{"i":1,"d":"training-discipline","n":540},{"i":2,"d":"paired-causality","n":732},{"i":3,"d":"collapse-guard","n":683},{"i":4,"d":"metrology-FTD","n":545}]
@@@END FILE reclose-index.json @@@
