# Archival bundle: src/evidence/u70/f10-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1.md bytes=364 sha1=a8cb0a93275578e4e3521334ad518ff65993858e
# - dc2.md bytes=422 sha1=13cc290d134463531aa6072bea7733ba1b70388d
# - r1.md bytes=885 sha1=046e690aa1ba33f6540651bf861307736e30a0c7
# - r10.md bytes=844 sha1=0dc9a9a04f27ee773695070ac5eb848ed92eb4d3
# - r2.md bytes=846 sha1=191c5c43089a2331edb491f081d505d8811741bb
# - r3.md bytes=1024 sha1=37a5bb113700f704820f52b758ce31ab00805ff0
# - r4.md bytes=924 sha1=d7ea79cd26f6a772288de0df59feed7382ea494e
# - r5.md bytes=885 sha1=75740f2977080d33501f5b7d89f275ffdc9ef77c
# - r6.md bytes=967 sha1=7a0b1f4d02a2389200601079df202f5694833058
# - r7.md bytes=869 sha1=a8d73c792e20dcfb9b6582a3c2d32e3d53df75a0
# - r8.md bytes=945 sha1=e3773f5c7fcf249bee08705938544b17b3cf12fa
# - r9.md bytes=893 sha1=430b23595ffee829be96baf9101d7d9bc0ed2520
# - re1.md bytes=681 sha1=cd1739a8f89b2dc7cf0c25b0bbe71cff1c24b32f
# - re2.md bytes=775 sha1=07622a0c27d2ce3d87a04151ed27d45ba6cd2b03
# - re3.md bytes=633 sha1=c5ed848348f96fa8ba61eb19a2b96ba108f852f3
# - re4.md bytes=687 sha1=fcbbbb040c57e676562c69f87a9a447945b2d24b
# Count: 16

@@@BEGIN FILE dc1.md bytes=364 sha1=a8cb0a93275578e4e3521334ad518ff65993858e @@@
# F10 fix-confirm dc1 on v1.1 (verbatim)

1. CONSISTENT.
2. (a) M=3 across 20 seeds = 60 rows; no M=5 remnants.
3. (b) Replication gate is a deterministic identity check (member vs. own filed F5 ledger), not a cross-member comparison.
4. (c) Descriptives are explicitly restricted to mechanism notes with no-upgrade/no-downgrade clauses, preventing verdict drift.
@@@END FILE dc1.md @@@

@@@BEGIN FILE dc2.md bytes=422 sha1=13cc290d134463531aa6072bea7733ba1b70388d @@@
# F10 fix-confirm dc2 on v1.1 (verbatim)

CONSISTENT.

1. M=3 is applied uniformly across 20 seeds (60 rows total).
2. Replication gate enforces determinism via member-to-own-filed-F5-ledger (F5-k0 precedent).
3. Descriptives are explicitly decoupled from verdict movement (no-upgrade/no-downgrade clauses).
4. Vote logic (majority) is compatible with M=3 (no ties).
5. Outcomes/Verdicts remain locked to the vote result.
@@@END FILE dc2.md @@@

@@@BEGIN FILE r1.md bytes=885 sha1=046e690aa1ba33f6540651bf861307736e30a0c7 @@@
# F10 barrage r1 (verbatim)

1. **Unjustified M (Hidden Sweep):** The proposal claims "no M-sweep," yet justifies $M=5$ specifically to capture "3-2 splits" for "interest." This is a qualitative selection criterion. Without a pre-registered mathematical basis for $M=5$ over $M=3$ or $M=7$, the choice is an arbitrary tuning of the ensemble granularity to maximize the probability of a "descriptive" signal, effectively a manual sweep for "interesting" data.

2. **Verdict Smuggling:** By applying "FIXED" and "PARTIAL" verdicts to the *vote* rather than the *member*, the design treats the ensemble as a single entity. However, the "rescue table" explicitly tracks if F4/F9 graves are fixed by the vote. If a "FIXED" verdict is triggered by a rescue, the verdict is no longer a measure of model robustness, but a measure of the voting mechanism's ability to mask individual failures.
@@@END FILE r1.md @@@

@@@BEGIN FILE r10.md bytes=844 sha1=0dc9a9a04f27ee773695070ac5eb848ed92eb4d3 @@@
# F10 barrage r10 (verbatim)

1. **Verdict Logic Flaw:** The proposal defines "PARTIAL" as exactly one bar being met. However, the primary outcome requires *both* the probe $\ge 0.70$ AND the gap $\ge 0.05$ to be met for a FIXED verdict. If only one is met, it is PARTIAL. This creates a binary dependency where the "gap" (a measure of behavior) can trigger a PARTIAL verdict even if the "probe" (a measure of competence) fails completely. This smuggles a "partial success" into the results without ensuring the baseline competence of the ensemble.

2. **M-Justification Gap:** Claiming $M=5$ is for "granularity" to see 3-2 splits is a descriptive goal, not a structural justification for the ensemble size. Without a prior power analysis or a fixed ratio of disagreement to signal, $M=5$ is an arbitrary choice masquerading as a requirement.
@@@END FILE r10.md @@@

@@@BEGIN FILE r2.md bytes=846 sha1=191c5c43089a2331edb491f081d505d8811741bb @@@
# F10 barrage r2 (verbatim)

1. **M-Justification Failure**: The claim that $M=5$ is required for "vote-split granularity" (distinguishing 3-2 from 2-1) is a disguised quality-of-results preference, not a structural necessity for the probe. It justifies an arbitrary increase in compute/noise without a formal power analysis or a baseline demonstrating why $M=3$ is insufficient for the majority verdict.

2. **Verdict Smuggling**: The "Descriptive ONLY" clause for disagreement rates is a fallacy. By reporting the "split-vote share on grave trials vs healthy trials" as a "novelty-signal check," you are introducing a secondary, un-barred metric to qualitatively "rescue" a PARTIAL or PERSISTS verdict. If the signal varies, the descriptive readout becomes a proxy for a verdict, violating the "verdicts from bars on the vote only" constraint.
@@@END FILE r2.md @@@

@@@BEGIN FILE r3.md bytes=1024 sha1=37a5bb113700f704820f52b758ce31ab00805ff0 @@@
# F10 barrage r3 (verbatim)

1. **Verdict Smuggling via Majority Vote**: The proposal claims "no selection" and "no new machinery," but implementing a majority vote on *predictions* (rather than a fixed ensemble weight) effectively transforms the verdict logic into a "best-of-M" filter. By aggregating the majority, the experiment implicitly selects for the most frequent signal across members, potentially masking individual-run failures and artificially inflating the probe/gap bars.

2. **Unjustified M=5 (Granularity Fallacy)**: The justification for $M=5$ (capturing 3-2 splits) is purely descriptive. Using a higher $M$ to observe disagreement patterns—which are explicitly "never gated" and "descriptive only"—does not justify the $5\times$ increase in computational cost/sample size for the primary verdict.

3. **Determinism Leak**: The "birth dice" difference across members is insufficient if the stream-seeds are reused; any latent correlation in seed-generation could contaminate the "independence" claim.
@@@END FILE r3.md @@@

@@@BEGIN FILE r4.md bytes=924 sha1=d7ea79cd26f6a772288de0df59feed7382ea494e @@@
# F10 barrage r4 (verbatim)

1. **Verdict Smuggling via Descriptive Discipline:** The proposal claims "disagreement readout is descriptive, never gated," yet specifies that 3-2 splits are the "interesting" signal for novelty. By explicitly targeting this granularity to justify $M=5$, the "descriptive" table becomes a de facto secondary metric for success. If the results show high disagreement on grave trials, the experiment is "successful" regardless of the locked bars, transforming a descriptive readout into an implicit verdict.

2. **Independence Violation:** The "Driver change" introduces `U70N_NMEMB` as a global flag. If the smoke test or the driver implementation shares any state or initialization sequence across the 5 members within a single stream-seed, the "independent F4 runs" claim is voided. The proposal lacks a mechanism to guarantee that memory resets are absolute between members of the same seed.
@@@END FILE r4.md @@@

@@@BEGIN FILE r5.md bytes=885 sha1=75740f2977080d33501f5b7d89f275ffdc9ef77c @@@
# F10 barrage r5 (verbatim)

1. **Verdict Smuggling:** The proposal defines "PERSISTS" as a "probe-fail" based on the F2 rule. However, by applying the verdict to the *ensemble vote* rather than individual members, it masks the variance of the "grave sets" mentioned in the diagnosis. If the vote fails but members vary, the "PERSISTS" verdict obscures whether the failure is a systemic seed-collapse or a marginal majority-vote loss.

2. **M-Justification Circularity:** The justification for $M=5$ (granularity of 3-2 splits) is purely descriptive. By stating that "disagreement readout is descriptive, never gated," the proposal admits the $M$ value does not impact the primary metric. This makes $M=5$ an unjustified computational overhead that provides no statistical leverage for the locked bars, effectively a "disguised sweep" of complexity without a corresponding hypothesis.
@@@END FILE r5.md @@@

@@@BEGIN FILE r6.md bytes=967 sha1=7a0b1f4d02a2389200601079df202f5694833058 @@@
# F10 barrage r6 (verbatim)

1. **Unjustified M**: The jump to $M=5$ is functionally arbitrary. The proposal claims "granularity" for 3-2 splits, but this is a descriptive preference, not a statistical necessity. Without a power analysis justifying $M=5$ over $M=3$ to detect the "novelty-signal," this is a disguised hyperparameter sweep for a "satisfactory" disagreement rate.

2. **Verdict Smuggling**: The "Rescue Table" (F4/F9 graves fixed by vote) is listed as "Descriptive ONLY," yet it directly informs the "PERSISTS" (F2) and "PARTIAL" verdicts. By tracking which specific graves are "fixed," the researcher can retroactively claim a "Partial" success based on the *nature* of the rescue rather than the locked bar-verdicts, effectively gating the verdict via the descriptive readout.

3. **Determinism Leak**: Birth bases are shifted by fixed offsets ($90000 + m*4000$), creating a linear correlation in initialization that may violate member-independence.
@@@END FILE r6.md @@@

@@@BEGIN FILE r7.md bytes=869 sha1=a8d73c792e20dcfb9b6582a3c2d32e3d53df75a0 @@@
# F10 barrage r7 (verbatim)

1. **M-Justification failure**: The claim that $M=3$ only provides 3-0/2-1 splits is mathematically false. Both $M=3$ and $M=5$ produce binary majority outcomes; the "granularity" of a 3-2 split is a descriptive observation of variance, not a functional requirement for a majority vote. This is a disguised sweep to justify an arbitrary $M$ increase.

2. **Verdict-Logic smuggling**: By applying "FIXED" and "PARTIAL" bars to the *vote* rather than the *member*, the proposal masks the failure rate of the underlying F4 architecture. If the ensemble succeeds where the member fails, the "PERSISTS" (F2 rule) trigger is bypassed, effectively erasing the probe-fail signal that is required to maintain the "PERSISTS" status. This transforms a diagnostic probe into a performance benchmark, violating the standing constraint on verdict-logic.
@@@END FILE r7.md @@@

@@@BEGIN FILE r8.md bytes=945 sha1=e3773f5c7fcf249bee08705938544b17b3cf12fa @@@
# F10 barrage r8 (verbatim)

1. **Verdict Smuggling via Disagreement Readout**: The proposal claims "descriptive only" for the disagreement rate, yet specifies that 3-2 splits are the "interesting" signal. By pre-defining the granularity of $M=5$ specifically to capture these splits, the researcher creates a psychological incentive to overweight "rescued" trials that exhibit this specific split, effectively smuggling a qualitative "rescue" verdict into a quantitative lock.

2. **Lack of Vote-Specific Baseline**: The primary outcome compares the ensemble-vote probe against a $\geq0.70$ threshold, but the paired analysis compares the vote to F4 (single member). This is a logical gap: if the ensemble succeeds, is it due to the "decorrelated errors" hypothesized in F5, or simply a variance reduction inherent to any majority vote? Without a non-grave baseline for $M=5$, the "rescue" cannot be distinguished from general noise reduction.
@@@END FILE r8.md @@@

@@@BEGIN FILE r9.md bytes=893 sha1=430b23595ffee829be96baf9101d7d9bc0ed2520 @@@
# F10 barrage r9 (verbatim)

1. **Verdict Smuggling**: The proposal defines "PARTIAL" as "exactly one bar" being met. Because the primary outcome is a conjunctive requirement (Probe $\ge 0.70$ AND Gap $\ge 0.05$), any single-bar success is functionally a failure of the primary goal. By labeling it "PARTIAL" rather than "FAIL," the proposal softens the binary nature of the lock, potentially masking a failure to meet the ensemble's core objective.

2. **Undefined "Vote Gap"**: The proposal references a "vote gap $\ge 0.05$ (vote-action vs cue-following)" but does not define the mathematical operation for the "gap" between a majority-vote action and a baseline. Without a formal subtraction or ratio definition, the bar is uninterpretable.

3. **Missing Baseline**: There is no baseline for "disagreement rate" to determine if the signal is actually "novelty" or merely stochastic noise.
@@@END FILE r9.md @@@

@@@BEGIN FILE re1.md bytes=681 sha1=cd1739a8f89b2dc7cf0c25b0bbe71cff1c24b32f @@@
# F10 re-close re1 on v1.1 (verbatim)

1. **Logical Contradiction:** The "Change" section specifies $M=3$ to prevent ties, but the "Design" and "Driver change" sections explicitly reference $M=5$. This creates a fatal ambiguity in the replication gate and vote-math execution.
2. **Verdict Smuggling:** The "Descriptive ONLY" clause allows "grave-specific un-graving" to be reported. Since the primary verdict depends on `voteGap` (which is derived from the same data), reporting a "decorrelated rescue" via descriptive tables effectively signals a successful "FIXED" result for specific subsets, bypassing the "no-upgrade" constraint via the back door of the descriptive readout.
@@@END FILE re1.md @@@

@@@BEGIN FILE re2.md bytes=775 sha1=07622a0c27d2ce3d87a04151ed27d45ba6cd2b03 @@@
# F10 re-close re2 on v1.1 (verbatim)

1. **Verdict Smuggling:** The "descriptive only" rescue-shape table is functionally a gated metric. By correlating "un-graving" with "healthy vote-mean ≥ member-mean," you've created a hidden success criterion. If this "descriptive" check fails, the result is effectively downgraded regardless of the primary bars.

2. **Replication Gate Logic:** The $\text{max-diff } 0.0000$ requirement is physically implausible for floating-point GRU outputs across different members unless weights are identical (which contradicts "no weight sharing"). This renders the gate a deterministic HALT.

3. **Vote-Math Inconsistency:** $M=3$ is cited as "minimum odd" to avoid ties, yet the text still references $M=5$ in the "Ties impossible" clause.
@@@END FILE re2.md @@@

@@@BEGIN FILE re3.md bytes=633 sha1=c5ed848348f96fa8ba61eb19a2b96ba108f852f3 @@@
# F10 re-close re3 on v1.1 (verbatim)

1. **Verdict-Smuggling**: The "no-upgrade clause" is contradicted by the "rescue-shape" descriptive. If a "decorrelated rescue" occurs (member-mean < vote-mean on graves), it functionally upgrades a PERSISTS/PARTIAL to FIXED by demonstrating the ensemble's capacity to overcome individual grave-sets, effectively bypassing the locked bars.
2. **Mathematical Inconsistency**: M=3 is introduced for "clean majority," yet the "Design" section explicitly references "Ties impossible at M=5" and the "Driver change" sets `U70N_NMEMB` default to 1 and F10 to 5. The M-value is internally conflicted.
@@@END FILE re3.md @@@

@@@BEGIN FILE re4.md bytes=687 sha1=fcbbbb040c57e676562c69f87a9a447945b2d24b @@@
# F10 re-close re4 on v1.1 (verbatim)

1. **Verdict-Smuggling:** The "rescue-shape" descriptive is not truly descriptive; it defines a mechanism (variance reduction vs. decorrelated rescue) that allows for post-hoc interpretation of a "PARTIAL" result as a "FIXED" result in future iterations, bypassing the no-upgrade clause.
2. **Logic Gap:** The "replication gate" (max-diff 0.0000) is physically implausible for GRU/Adam training across different members unless weights are frozen or seeds are identical, which contradicts the "independent F4 runs" requirement.
3. **Math Inconsistency:** Proposal cites $M=3$ in "Change" but references $M=5$ in "Design" (ties impossible at $M=5$).
@@@END FILE re4.md @@@
