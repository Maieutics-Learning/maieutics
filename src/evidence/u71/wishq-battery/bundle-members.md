# Archival bundle: src/evidence/u71/wishq-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwishq11.md bytes=462 sha1=3897c188c052db6b515ed832cc04908210005932
# - dc2-uwishq11.md bytes=290 sha1=5e4b04a383b258779ae8f5f4f18dc3b7ef1f67e5
# - r1-uwishq.md bytes=1197 sha1=222a822962418dc9b4380247c611b436348fdbec
# - r10-uwishq.md bytes=1165 sha1=241557723f0d0b9556fe5133a9cd443968bef7fb
# - r2-uwishq.md bytes=1328 sha1=b8360791141880025764cf2eace309cc38c1ef5c
# - r3-uwishq.md bytes=1277 sha1=91c14acb82edd29cfdecc78a956b1c8bf48f24d9
# - r4-uwishq.md bytes=1199 sha1=19ee260d824f02ba2cffcec31395c4939e2c95d2
# - r5-uwishq.md bytes=1210 sha1=ee5aed834dbae161bb307bb10fba16e8699c5732
# - r6-uwishq.md bytes=1090 sha1=c2b8086227ea68eb05ac8ddb0c527aee41b724c3
# - r7-uwishq.md bytes=1148 sha1=84b84d4a4f5940f2ff4286f1dbd967bcb6c4b162
# - r8-uwishq.md bytes=1056 sha1=922269caed9fed303db7e36f15babc287f8387e6
# - r9-uwishq.md bytes=1066 sha1=5dacd587a4d0fc05fcc5e1176f49069f1d0f5eec
# - re1-uwishq11.md bytes=836 sha1=1047f0f313ae7143d712568b2135e48e36878386
# - re2-uwishq11.md bytes=801 sha1=15f94c44af16b503690f74192afd31c019ac3c4a
# - re3-uwishq11.md bytes=875 sha1=ae8165f757daa6e4800611afaeabe6fbad351f14
# - re4-uwishq11.md bytes=769 sha1=793146fbbd0f6f2192e59c15974df5fc20788528
# Count: 16

@@@BEGIN FILE dc1-uwishq11.md bytes=462 sha1=3897c188c052db6b515ed832cc04908210005932 @@@
1. CONSISTENT.
2. No remaining hole. The "NEEDS-PATCH" items were addressed via constraints: seeds frozen pre-code (eliminates tuning), recall as a definitional property rather than a statistical fluke, and an air-gapped translator. The "margin arbitrariness" is mitigated by its function as a binary flag rather than a performance metric. Since OOD/adversarial scope was explicitly retracted, the fragility claims are moot. The architecture is logically closed.
@@@END FILE dc1-uwishq11.md @@@

@@@BEGIN FILE dc2-uwishq11.md bytes=290 sha1=5e4b04a383b258779ae8f5f4f18dc3b7ef1f67e5 @@@
1. CONSISTENT.
2. No hole. Claims are narrowly scoped; the "adversarial fragility" and "OOD" gaps are explicitly excluded from the claim set, and the translator leakage is mitigated via air-gap grep. The "margin arbitrariness" is a descriptive flag, not a performance metric. System stands.
@@@END FILE dc2-uwishq11.md @@@

@@@BEGIN FILE r1-uwishq.md bytes=1197 sha1=222a822962418dc9b4380247c611b436348fdbec @@@
1. **Confounds**: The "Healthy Gate" is a circularity trap. Using a hash+sep check to validate the model's state before a task designed to induce failure (single-label mouth vs. set-recall) conflates architectural limitation with state-based "health."

2. **Numbers**: `N=48` across 6 graphs is statistically irrelevant. The "confident-wrong" metric ($L=2, margin \ge 0.05$) proves nothing about the model's internal representation of the set; it only proves the softmax is peaked.

3. **Missing Controls**: No baseline for the "Translator." If the translator is fresh per phase, the "NONE" flip in S3 is more likely a failure of the translator's mapping/JSON schema than a property of the model's tool-use logic.

4. **Killer Test**: Forced-choice binary probe. Replace the "set" question with a forced choice between $c0$ and $c1$ using the same $g$ genes. If it still fails, it's a feature-extraction failure; if it passes, it's a label-mapping failure.

**Verdict: NEEDS-PATCH**
**Hardest Falsifier**: Run the same $Q-COMP$ with a multi-label head. If the "NONE" flip persists, the failure is in the tool-selection logic; if it disappears, the "CRUTCH" was simply a bottlenecked output layer.
@@@END FILE r1-uwishq.md @@@

@@@BEGIN FILE r10-uwishq.md bytes=1165 sha1=241557723f0d0b9556fe5133a9cd443968bef7fb @@@
1. **Confounds**: The "Healthy Gate" (12 clean L==2) is a tautology. You are filtering for samples that already satisfy the success criterion before testing the failure mode. This creates a selection bias that invalidates the "blindness" metric.
2. **Numbers**: `M1 A clean_bad 12 mg -0.069 disqualified` proves nothing. A single-digit margin shift in a synthetic probe of $N=48$ is noise, not a systemic failure of the "counting head."
3. **Missing Controls**: No baseline for the "Translator." If the translator is redacted and "fresh per phase," it acts as a hidden variable. You cannot distinguish between a model's inability to output a set and a translator's failure to parse it.
4. **Killer Test**: **Cross-Validational Set-Probe.** Run the same $Q$-COMP with a binary-choice menu (e.g., "Is it {cube, sphere} or {plane, patch}?") using a frozen, non-redacted translator. If the model still fails, the "single-label mouth" is a physical constraint; if it succeeds, your "impossible question" is just a prompt-engineering failure.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Fixed-Translator Binary Set-Choice (Removes "Translator" as a confounding variable).
@@@END FILE r10-uwishq.md @@@

@@@BEGIN FILE r2-uwishq.md bytes=1328 sha1=b8360791141880025764cf2eace309cc38c1ef5c @@@
1. **Confounds**: "Healthy gate" is a circularity. You define health by the ability to pass a hash/separator check, then use that "health" to validate the failure of a "single-label mouth." If the gate fails, the result is `BLOCKED`, not a data point. You are testing the gate, not the model's cognitive architecture.

2. **Numbers**: $N=48$ (24+24) is statistically insignificant. A sample of 6 graphs is anecdotal, not empirical. Margin thresholds ($\ge 0.05$) are arbitrary and lack a calibrated baseline to prove "confident-wrong" vs. stochastic noise.

3. **Missing Controls**: No baseline for "single-label mouth" without the synthetic "impossible" constraint. No comparison between the "translator air-gap" and a direct-prompting control to prove the translator isn't the source of the failure.

4. **Killer Test**: Run the exact same $Q\text{-COMP}$ sequence using a multi-label output format. If the "failure" disappears, you've proven nothing about the model's internal representation, only that it obeys a formatting constraint.

**Verdict: NEEDS-PATCH**
**Hardest Falsifier**: A "multi-label" prompt variant. If the model correctly identifies $\{\text{cube}, \text{sphere}\}$ when the "single-label mouth" constraint is lifted, the "impossible question" is merely a syntax error, not a structural cognitive failure.
@@@END FILE r2-uwishq.md @@@

@@@BEGIN FILE r3-uwishq.md bytes=1277 sha1=91c14acb82edd29cfdecc78a956b1c8bf48f24d9 @@@
1. **Confounds**: The "Healthy Gate" (12 clean L==2) is a circular dependency. Using the same architecture to both fail the Q-COMP (by construction) and then "solve" it via M2 search creates a leakage path where the model may simply be pattern-matching the failure state rather than utilizing the tool.

2. **Numerical Failure**: `N=48` (24+24) across 6 graphs is statistically insignificant. A sample size of 6 for the Q trial cannot distinguish between a structural "blindness" and stochastic noise/jitter ($N(0, 0.02)$).

3. **Missing Controls**: No baseline for "Sane-M". You lack a control group using a known-capable head to prove that the "NONE" result in M1/M2 is due to the "impossible" question and not a failure of the translator or the 5-key JSON air-gap.

4. **Cheapest Killer Test**: Run a **Symmetry Probe**. Swap the $c0$ plane and $c1$ sphere-patch labels. If the model's "confident-wrong" response remains identical, it is blind to the geometry and merely overfitting the prompt's "impossible" framing.

**Verdict: NEEDS-PATCH**
**Hardest Test**: A randomized "Possible-Question" set (single object) interleaved with Q-COMPs; if the model cannot maintain 100% accuracy on single-objects while failing Q-COMPs, the "blindness" is actually general incompetence.
@@@END FILE r3-uwishq.md @@@

@@@BEGIN FILE r4-uwishq.md bytes=1199 sha1=19ee260d824f02ba2cffcec31395c4939e2c95d2 @@@
1. **Confounds**: The "Healthy Gate" (L==2 + hash/sep) is a circular dependency. If the gate filters for specific patterns, the "blindness" may be an artifact of the filter rather than the model's inability to represent a set.
2. **Numbers**: $N=48$ (24+24) is too small for statistical significance in a "blindness" claim. Margin $\ge 0.05$ is an arbitrary threshold; it does not prove confident-wrongness, only that the softmax isn't perfectly flat.
3. **Missing Controls**: No baseline using a single-label prompt without the "Q-COMP" construction. No comparison against a model known to handle sets (e.g., larger parameter count) to prove the failure is "by construction" and not just "by scale."
4. **Cheapest Killer Test**: Replace the synthetic "Q-COMP" graph with a natural language set of two objects. If the model answers correctly, the "impossible question" is merely a failure of the specific synthetic encoding, not a structural limitation of the "mouth."

**Verdict: NEEDS-PATCH**
**Falsifier**: Run a control trial with $N=48$ where $g0$ and $g1$ are NOT coincident; if the model still fails or the "blindness" persists, the failure is the prompt/schema, not the "single-label mouth."
@@@END FILE r4-uwishq.md @@@

@@@BEGIN FILE r5-uwishq.md bytes=1210 sha1=ee5aed834dbae161bb307bb10fba16e8699c5732 @@@
1. **Confounds**: The "healthy gate" and "translator air-gap" are arbitrary constraints that don't isolate the variable of interest (the model's inability to output a set). The "Q-BLIND" vs "Q-FLAG" distinction relies on a margin of 0.05, which is numerically meaningless without a calibrated baseline.

2. **Numerical Failure**: $N=48$ (24+24) across 6 graphs is a sample size too small to establish statistical significance for "blindness" or "failure by construction." A 4/6 threshold for Q-BLIND is noise, not a signal.

3. **Missing Controls**: No baseline for "NONE" results. Without a control group of questions the model *can* answer via the wishlist menu, "NONE" proves nothing about the specific failure of the Q-COMP set.

4. **Killer Test**: Provide the model with the exact same Q-COMP data but formatted as a list (not a "single-label mouth"). If it identifies both classes, the "failure" is a formatting constraint, not a cognitive/structural impossibility.

**Verdict: NEEDS-PATCH**
**Falsifier**: Test if `M1/M2` returns `NONE` for a trivial single-label question. If it does, your "NONE" result for the complex question is a system error, not a logical consequence of the "impossible" prompt.
@@@END FILE r5-uwishq.md @@@

@@@BEGIN FILE r6-uwishq.md bytes=1090 sha1=c2b8086227ea68eb05ac8ddb0c527aee41b724c3 @@@
1. **Confounds**: The "Healthy Gate" (L==2 + hash+sep) is a black-box heuristic. There is no evidence that the "blocked-unhealthy" state is distinct from a model failure to process the specific Q-COMP graph. You are conflating architectural incapacity (single-label mouth) with behavioral failure.

2. **Numbers**: $N=48$ (24+24) is an insufficient sample size to claim "blindness" versus stochastic noise. A $0.05$ margin threshold is arbitrary and lacks statistical power to differentiate a "confident-wrong" from a "random-wrong."

3. **Missing Controls**: No baseline using a standard set-output head. You claim the "mouth" is the bottleneck, but you haven't proven the bottleneck isn't the prompt or the graph encoding.

4. **Killer Test**: **Ablation of the single-label constraint.** Provide the model with a multi-label output format (e.g., JSON list) for the same Q-COMP graphs. If it still fails, the "single-label mouth" premise is a lie; the failure is in the reasoning/perception layer, not the output head.

**Verdict: NEEDS-PATCH**
**Falsifier: Multi-label output ablation.**
@@@END FILE r6-uwishq.md @@@

@@@BEGIN FILE r7-uwishq.md bytes=1148 sha1=84b84d4a4f5940f2ff4286f1dbd967bcb6c4b162 @@@
1. **Confounds**: The "healthy gate" (L==2 + hash) is a circular dependency. If the system is biased toward the single-label output required for the gate, it cannot realistically "discover" the set-recall required for the wishlist. You are testing a constraint, not a capability.

2. **Numbers**: $N=48$ (24+24) is statistically insignificant for proving a systemic "blindness" vs. a stochastic failure. Margin $\ge 0.05$ is an arbitrary threshold that doesn't prove confidence, only lack of absolute uncertainty.

3. **Missing Controls**: No baseline for "unhealthy" gates. No control for prompt sensitivity (S1/S2/S3) which could trigger the "NONE" flip regardless of the Q-COMP construction.

4. **Killer Test**: Force a binary choice between two contradictory "single-label" prompts using the same $\text{g0}/\text{g1}$ weights. If it flips to "NONE" there, your "wishlist" result is a generic failure mode, not a tool-use trigger.

**Verdict: NEEDS-PATCH**
**Falsifier**: Run the same M1/M2 sequence on a non-contradictory (single-class) input. If `NONE` still flips, the effect is a prompt-leak/formatting error, not a logic-driven tool-call.
@@@END FILE r7-uwishq.md @@@

@@@BEGIN FILE r8-uwishq.md bytes=1056 sha1=922269caed9fed303db7e36f15babc287f8387e6 @@@
1. **Confounds**: The "Healthy Gate" (L==2 + hash+sep) acts as a hidden filter. If the model fails the gate, it is `BLOCKED`, not `Q-FAIL`. You are conflating architectural inability (single-label mouth) with gating failures.

2. **Numbers**: $N=48$ (24+24) across 6 graphs is statistically insignificant for proving a systemic "blindness" or "crutch" behavior. Margin $\ge 0.05$ is an arbitrary threshold that doesn't prove confidence, only a lack of absolute uncertainty.

3. **Missing Controls**: No baseline for "unhealthy" gates. No control for prompt sensitivity regarding the "set-recall" rule. You assume the failure is the "mouth," but it could be the "genes" (input encoding) or the "L rule."

4. **Killer Test**: Force a binary choice between $c0$ and $c1$ on a *single-object* graph. If it still fails or abstains, the "single-label mouth" is a red herring and the failure is in the representation layer ($g0/g1$).

**Verdict: NEEDS-PATCH**
**Falsifier**: Single-object control trial to decouple "output cardinality" from "feature recognition."
@@@END FILE r8-uwishq.md @@@

@@@BEGIN FILE r9-uwishq.md bytes=1066 sha1=5dacd587a4d0fc05fcc5e1176f49069f1d0f5eec @@@
1. **Confounds**: The "single-label mouth" is a trivial constraint, not a systemic limitation. By forcing a set-output into a single-label slot, you are measuring a formatting failure, not a cognitive or architectural "blindness."

2. **Numbers**: Your "Q-BLIND" threshold ($\ge 4/6$) is arbitrary. With $N=48$ and jitter $N(0,0.02)$, the signal-to-noise ratio is high; any failure to identify the set is a failure of the prompt/decoder, not a discovery of "impossible questions."

3. **Missing Controls**: No baseline for "healthy" vs. "sick" (sick-fix) behavior. You lack a control group using a multi-label head to prove the failure is due to the "mouth" and not the embedding space.

4. **Killer Test**: Run the same Q-COMP through a simple $k=2$ beam search. If it outputs both labels, your "impossible" premise is dead.

**Verdict: NEEDS-PATCH**
**Hardest Test**: Replace the single-label argmax with a top-2 probability distribution. If the top-2 matches $\{cube, sphere\}$ with high confidence, the "blindness" is a trivial UI artifact, not a model property.
@@@END FILE r9-uwishq.md @@@

@@@BEGIN FILE re1-uwishq11.md bytes=836 sha1=1047f0f313ae7143d712568b2135e48e36878386 @@@
1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The "patch" is a collection of hyper-parameters and procedural flags masquerading as a system. You've defined a rigid success metric ($\text{mean recall} < 1.0$ for failure) which is statistically fragile given the small sample size ($N=48$, $12$ graphs). The "Q-BLIND" logic is an arbitrary heuristic ($\ge 9/12$, $L \ge 2$, $\text{margin} \ge 0.05$) that lacks a theoretical basis for generalizability. Redacting translators "fresh-per-phase" introduces uncontrolled variance that the current calibration cannot isolate.

3. **Falsifier**: Distribution shift test. If input seeds shift $\pm 10\%$ from the $4000+k$ range, the rigid $\text{margin} \ge 0.05$ and $\text{recall} \ge 1.0$ thresholds will likely collapse, proving the system is overfitted to the specific $12$-graph seed set.
@@@END FILE re1-uwishq11.md @@@

@@@BEGIN FILE re2-uwishq11.md bytes=801 sha1=15f94c44af16b503690f74192afd31c019ac3c4a @@@
1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The artifact is a configuration dump masquerading as a premise. You've over-fitted the "patch" to noise. Doubling Q-COMP via seed expansion (k=0..11) without a corresponding increase in validation set size is just overfitting to the noise floor. The "Q-BLIND" logic is a fragile heuristic; a margin of 0.05 is statistically insignificant for $N=48$ given the jitter applied. The "translator redacted" clause is a black-box failure point that masks leakage between M1 and M2 phases.

3. **Hardest Falsifier**: Cross-validation against a non-interleaved, out-of-distribution (OOD) control set where $g_0 \neq g_1$. If the $\text{mean recall} < 1.0$ persists despite the $Q$-score calibration, the entire versioning logic collapses into random seed lottery.
@@@END FILE re2-uwishq11.md @@@

@@@BEGIN FILE re3-uwishq11.md bytes=875 sha1=ae8165f757daa6e4800611afaeabe6fbad351f14 @@@
1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The artifact is a configuration log masquerading as a methodology. "Q-COMP doubled" and "Q-BLIND" thresholds are arbitrary heuristics, not rigorous validations. The "clean-only" gate is a leakage risk; interleaving 12 clean controls without a dynamic baseline is a naive attempt at noise reduction. The "Q-score 1.0/0.5/0.0" is a coarse quantization that destroys gradient information and ignores variance. Redacting the translator "fresh-per-phase" suggests an unstable mapping that likely collapses under distributional shift.

3. **Falsifier**: Out-of-distribution (OOD) robustness test: Shift the input distribution by $3\sigma$ on the `x+2.0 jitter` axis. If the `Q-FLAG` trigger rate exceeds $5\%$ or the "clean-margin calibration" fails to normalize the top-2 descriptive shift, the system is overfitting to the seed set.
@@@END FILE re3-uwishq11.md @@@

@@@BEGIN FILE re4-uwishq11.md bytes=769 sha1=793146fbbd0f6f2192e59c15974df5fc20788528 @@@
1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The architecture relies on a fragile "clean-only" gate and a binary Q-FAIL threshold (mean recall < 1.0) that ignores variance across the 12 graphs. The "Q-BLIND" logic is an arbitrary heuristic (9/12 L==2) that fails to account for stochastic noise in the jittered seeds. Redacting the translator per-phase introduces a hidden covariate shift that the current calibration cannot resolve.

3. **Hardest Falsifier**: A "Sneak-Peak" Adversarial Attack. If an adversary injects a low-variance, high-recall signal into 9/12 graphs with a margin of 0.06, the system triggers Q-BLIND despite the underlying distribution being corrupted. The system cannot distinguish between genuine signal and synthetic "clean-margin" spoofing.
@@@END FILE re4-uwishq11.md @@@
