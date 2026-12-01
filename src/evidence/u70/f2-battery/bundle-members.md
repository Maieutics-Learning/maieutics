# Archival bundle: src/evidence/u70/f2-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - index.json bytes=357 sha1=d8639226ec98b94b0fdc7f711654b6d1f137c4b0
# - r1-forcing-validity.md bytes=845 sha1=89d1a41912066603e0364f34cb5e2d7ff87b7abb
# - r10-coherence.md bytes=890 sha1=5f4a58d7b9c4a194e32ee4e2b40e699656a24f6e
# - r2-floor-choice.md bytes=850 sha1=15dffac33d0525fb5075555d873ec8b93787092b
# - r3-transfer-fairness.md bytes=914 sha1=b9086436b61e5381878f9da9f662d0ff449010f1
# - r4-bar-integrity.md bytes=998 sha1=3ea686375c53e10f17f9658e19337fd9479f9a1d
# - r5-determinism.md bytes=898 sha1=39d95afdfc0fd8638541c4ff0802be2c589b56c2
# - r6-scope-creep.md bytes=919 sha1=35528775058b79a2c4d646b903e06104865ad820
# - r8-statistics.md bytes=951 sha1=71ca1f6e2bd5b8547e605057e5f92f39ddc4d8c9
# - r9-failure-modes.md bytes=859 sha1=54e6f9c169f6d3a181865156f0f5db9cbe1a0f3f
# - re1-baseline-fix.md bytes=666 sha1=0a1e0da045c1572333ac9b35c18b9e8896773e82
# - re2-floor-restore.md bytes=533 sha1=a8099fad3eabd6dca652b29748ffbf522c7510be
# - re3-transfer-bars.md bytes=678 sha1=b69ee23d7eb05e4c65b7b2e316bdb8ba8cc5b732
# - re4-sequencing-lock.md bytes=405 sha1=20e09fefe08fdd48183bad0fdddc800652ad4421
# Count: 14

@@@BEGIN FILE index.json bytes=357 sha1=d8639226ec98b94b0fdc7f711654b6d1f137c4b0 @@@
[{"i":1,"d":"forcing-validity","n":808},{"i":2,"d":"floor-choice","n":817},{"i":3,"d":"transfer-fairness","n":874},{"i":4,"d":"bar-integrity","n":964},{"i":5,"d":"determinism","n":862},{"i":6,"d":"scope-creep","n":885},{"i":7,"d":"verdict-logic","n":864},{"i":8,"d":"statistics","n":920},{"i":9,"d":"failure-modes","n":825},{"i":10,"d":"coherence","n":859}]
@@@END FILE index.json @@@

@@@BEGIN FILE r1-forcing-validity.md bytes=845 sha1=89d1a41912066603e0364f34cb5e2d7ff87b7abb @@@
# U70-F2 scout 1 (forcing-validity)

1. **Forcing Failure:** The structural cut (Wc input 68$\rightarrow$4) is insufficient to force a representation. Since $h$ still drives $q$, recon, and rho-head, the model can bypass the $z$-onehot bottleneck by smuggling context through $h$ to the policy posterior. 
2. **Control Invalidity:** V2-control (h-only, no z) is not a valid baseline for "forcing" because the original F2 architecture still possesses the $h$ pathway to $q$. V2 does not isolate the $z$-contribution; it merely removes the explicit $z$-input while the $h$-pathway remains active in both.
3. **Verdict Contamination:** F2-FIXED can be triggered by $h$-driven accuracy, not $z$-driven factorization. The "gap" is meaningless if $h$ encodes the context. The proposal fails to ensure the policy posterior is *solely* dependent on $z$.
@@@END FILE r1-forcing-validity.md @@@

@@@BEGIN FILE r10-coherence.md bytes=890 sha1=5f4a58d7b9c4a194e32ee4e2b40e699656a24f6e @@@
# U70-F2 scout 10 (coherence)

1. **Invalid Transfer Baseline:** The proposal compares F2-V3 (z-only) against V2 (h-only). Because V2 lacks the structural cut (z-probe) by design, it cannot possibly meet the `ctxAcc` metric in Phase 2. Comparing a z-probe model to a non-z-probe model on `ctxAcc` is a smuggled advantage; the bar is a formality, not a test.

2. **Verdict Contradiction:** Phase 1 labels `F2-PERSISTS` as a "probe fail" (meaning no context in z). However, the "Overall" proceed condition requires `F2-FIXED` (probe pass). If the probe fails, the experiment halts, yet the proposal claims to test if factorization *transfers*. You cannot test the transfer of a representation that failed to emerge.

3. **Metric Collapse:** In N3 (novel-rho), the 3-way head retains old labels. Descriptive metrics on a frozen head with shifted inputs without retraining is noise, not signal.
@@@END FILE r10-coherence.md @@@

@@@BEGIN FILE r2-floor-choice.md bytes=850 sha1=15dffac33d0525fb5075555d873ec8b93787092b @@@
# U70-F2 scout 2 (floor-choice)

1. **Floor-Choice Violation:** The `ctxAcc` sanity floor is lowered to 0.80 from the Wave-1 0.927 without a justified mechanism for the 12.7% drop. By loosening the floor while maintaining the same `probe` and `gap` thresholds, the proposal allows a "weak" representation to trigger an **F2-FIXED** verdict, effectively smuggling a lower bar for success.

2. **Transfer-Fairness Gap:** Phase 2 compares frozen F2-V3 (z-only head) against V2 (h-only). Because V2 lacks the structural bottleneck of Phase 1, it may retain higher-dimensional residuals that F2-V3 cannot. Comparing a constrained architecture to an unconstrained one under novelty transfer is a disguised sweep; the "advantage" measured is likely a byproduct of the bottleneck's effect on regularization, not the validity of the z-representation transfer.
@@@END FILE r2-floor-choice.md @@@

@@@BEGIN FILE r3-transfer-fairness.md bytes=914 sha1=b9086436b61e5381878f9da9f662d0ff449010f1 @@@
# U70-F2 scout 3 (transfer-fairness)

1. **Invalid Baseline Comparison:** The proposal compares F2 (z-onehot head) against V2 (h-only, no z). Because F2 possesses a structural bottleneck (z-probe) that V2 lacks by design, the "transfer advantage" in Phase 2 is a measurement of architectural difference, not a measurement of learned representation transfer.

2. **Smuggled Capacity Gain:** By unifying representation and use (policy posterior = z-probe), F2 forces a specific gradient flow that V2 cannot replicate. Any observed advantage in N1-N4 is contaminated by the structural cut, rendering the "frozen transfer" result uninterpretable as a purely behavioral or representational victory.

3. **Bar Failure:** The "direction count" (≥3/4 regimes) is statistically underpowered for $N=20$ per regime given the noise in novelty transfer; it lacks a significance threshold, risking a "Mixed" verdict via noise.
@@@END FILE r3-transfer-fairness.md @@@

@@@BEGIN FILE r4-bar-integrity.md bytes=998 sha1=3ea686375c53e10f17f9658e19337fd9479f9a1d @@@
# U70-F2 scout 4 (bar-integrity)

1. **Unfair Transfer Baseline:** The proposal compares F2-V3 (structural cut) against V2 (h-only). Because V2 lacks the z-bottleneck forcing, it possesses higher representational capacity/degrees of freedom for the same task. Comparing them on novelty transfer is a "leaky" baseline; V2's failure to transfer is guaranteed by its architecture, not by the absence of the F2 mechanism. This makes any "TRANSFER" verdict a result of structural disparity, not functional transfer.

2. **Verdict-Logic Gap:** The conjunction verdict (F2-FIXED $\land$ Phase-2 $\ge$ MIXED) fails to lock the relationship between the forcing cut and the transfer result. If F2-V3 passes Phase 1 but fails Phase 2, the "MIXED" label allows a pass despite a failure to generalize the forced representation.

3. **Bar-Integrity:** The $\ge 3/4$ regime count is a coarse heuristic that masks specific regime failures (e.g., N1 vs N3), rendering the "N2-TRANSFER" label an over-generalization.
@@@END FILE r4-bar-integrity.md @@@

@@@BEGIN FILE r5-determinism.md bytes=898 sha1=39d95afdfc0fd8638541c4ff0802be2c589b56c2 @@@
# U70-F2 scout 5 (determinism)

1. **Contaminated Baseline:** V2 is retrained from scratch on the same seeds as F2. This creates a "race to the top" rather than a controlled baseline; any failure in V2 may be a seed-specific convergence fluke rather than a structural lack of $z$-utilization, masking the true delta.
2. **Verdict Leakage:** The "F2-FIXED" verdict requires a $gap \geq 0.05$, but Phase 2 transfers are frozen weights. If Phase 1 produces a "FIXED" result via high-gradient volatility (not robust representation), the frozen transfer will crash, making the Phase 2 "MIXED" bar a disguised sweep of the Phase 1 variance.
3. **Metric Collision:** Using `ctxAcc` in Phase 2 for frozen weights—where the head is now a fixed probe—fails to distinguish between "correct action via context" and "residual signal leakage" in the $z$-onehot, invalidating the transfer-fairness discipline.
@@@END FILE r5-determinism.md @@@

@@@BEGIN FILE r6-scope-creep.md bytes=919 sha1=35528775058b79a2c4d646b903e06104865ad820 @@@
# U70-F2 scout 6 (scope-creep)

1. **Smuggled Baseline Shift:** Phase 2 compares F2-V3 (frozen) against V2 (frozen), but V2 is defined in Phase 1 as "retrained fresh" to be h-only. This creates a baseline disparity: V2 is an ablation of the architecture, not a control of the training process. Any transfer advantage could be attributed to the absence of z-interference in V2 rather than the presence of functional factorization in F2.

2. **Verdict Logic Gap:** The "F2-FIXED" requirement for Phase 1 is a binary gate, but the Phase 2 "N2-TRANSFER" bar relies on a "direction count" (≥3/4 regimes). This allows a model to pass via high-magnitude success in one regime despite failing in others, masking a lack of generalizable transfer.

3. **Scope Creep:** N3 introduces "descriptive only" rho metrics, bypassing the "no other arch changes" constraint by adding un-evaluated observational data to the output stream.
@@@END FILE r6-scope-creep.md @@@

@@@BEGIN FILE r8-statistics.md bytes=951 sha1=71ca1f6e2bd5b8547e605057e5f92f39ddc4d8c9 @@@
# U70-F2 scout 8 (statistics)

1. **Transfer-Fairness Violation:** Phase 2 compares F2-V3 (z-only head) against V2 (h-only). Because V2 was retrained "fresh" on the same seeds but lacks the structural z-bottleneck, the comparison is an unfair architectural mismatch. Any advantage in F2 is confounded by the structural cut, not the learned representation, rendering the "transfer" metric a measure of architectural constraint rather than generalization.

2. **Verdict-Logic Flaw:** The "N2-TRANSFER" label requires $F2_{ctxAcc} \geq V2_{ctxAcc}$ in $\geq 3/4$ regimes. Since V2 is h-only (no z-probe), $V2_{ctxAcc}$ is undefined or zero by definition of the probe. This makes the bar a triviality (a "disguised sweep"), guaranteeing a pass regardless of actual transfer performance.

3. **Bar-Integrity:** The gap metric ($F2_{act} - \max(cueAct, F2-V4_{act})$) is unstable across the 20-seed average if the V4 shuffle is not strictly paired per-seed.
@@@END FILE r8-statistics.md @@@

@@@BEGIN FILE r9-failure-modes.md bytes=859 sha1=54e6f9c169f6d3a181865156f0f5db9cbe1a0f3f @@@
# U70-F2 scout 9 (failure-modes)

1. **Invalid Baseline:** Phase 2 compares F2 (z-only head) against V2 (h-only, no z). Because V2 lacks the structural bottleneck/forcing of F2, it is not a controlled baseline for transfer; it is a different architecture. Any delta in `ctxAcc` is attributable to the structural cut, not the "transfer" of factorization.

2. **Smuggled Metric:** The `N3 novel-rho` regime uses descriptive metrics only, yet the "Bar" requires F2 to outperform V2 in $\ge 3/4$ regimes. If N3 is descriptive-only, the denominator for the win-rate is effectively 3/4, making the "3/4 regimes" bar a disguised "all-or-nothing" requirement for the remaining functional regimes.

3. **Verdict Leak:** `N2-TRANSFER` is triggered by direction count without specified CIs or effect size, risking a "win" based on noise in the $N=20$ per-regime samples.
@@@END FILE r9-failure-modes.md @@@

@@@BEGIN FILE re1-baseline-fix.md bytes=666 sha1=0a1e0da045c1572333ac9b35c18b9e8896773e82 @@@
# U70-F2 re-close 1 (baseline-fix)

1. **STANDS.** The baseline is now correctly anchored to filed F1a-V3 paired rows rather than the floating V2. This eliminates the "baseline drift" identified in the barrage.
2. **Integrity Check:** By relegating V2 to a floor reference and forbidding fresh V2 training in Phase 1, the attribution of the F2 advantage is now isolated to the architecture/input change, not training variance.
3. **Consistency:** The restoration of the 0.85 ctxAcc bar ensures no degradation in quality standards while shifting the comparison metric. 
4. **Verdict:** The baseline-fix is robust and does not conflict with the Phase 2 transfer logic.
@@@END FILE re1-baseline-fix.md @@@

@@@BEGIN FILE re2-floor-restore.md bytes=533 sha1=a8099fad3eabd6dca652b29748ffbf522c7510be @@@
# U70-F2 re-close 2 (floor-restore)

1. **STANDS.** The restoration of the ctxAcc bar to $\ge 0.85$ directly addresses the floor-collapse finding from the 10/10 barrage. 

2. The shift to descriptive reporting for forcing costs (paired $F2-F1a$ delta) removes the risk of "moving the bar" to hide poor performance, ensuring the floor is a rigid constraint rather than a flexible metric.

3. No regressions introduced: the floor restoration is decoupled from the Phase 2 transfer logic, maintaining the integrity of the sequence lock.
@@@END FILE re2-floor-restore.md @@@

@@@BEGIN FILE re3-transfer-bars.md bytes=678 sha1=b69ee23d7eb05e4c65b7b2e316bdb8ba8cc5b732 @@@
# U70-F2 re-close 3 (transfer-bars)

1. **STANDS.**
2. The "undefined/triviality" dispute is resolved by explicitly referencing the filed Wave-1 0.928 baseline for V2, grounding the comparison in existing data rather than theoreticals.
3. The transfer bars now use paired mean differences + 95% CI, eliminating the "bare direction counts" weakness identified in the barrage.
4. The logic is watertight: Phase 2 is strictly gated by the Phase 1 probe pass, preventing "fishing" for transfer results on failed baselines.
5. By retraining V2 fresh for Phase 2 (rather than relying on non-existent persisted weights), the architectural comparison is honest and physically plausible.
@@@END FILE re3-transfer-bars.md @@@

@@@BEGIN FILE re4-sequencing-lock.md bytes=405 sha1=20e09fefe08fdd48183bad0fdddc800652ad4421 @@@
# U70-F2 re-close 4 (sequencing-lock)

1. STANDS.
2. Sequencing-lock is explicitly codified in §Sequencing lock: Phase 2 is now strictly conditional on Phase 1 probe results (FIXED/PARTIAL).
3. The "PERSISTS $\rightarrow$ halt" logic prevents the previous leak where transfer runs could occur despite a probe failure.
4. This closes the barrage gap without destabilizing the baseline or transfer framing.
@@@END FILE re4-sequencing-lock.md @@@
