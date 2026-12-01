# Archival bundle: src/evidence/u70/f1-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - index.json bytes=355 sha1=d8b011d0bac358e57bd03fd326b00127028b1d85
# - r1-schedule-soundness.md bytes=881 sha1=c0a39ed0f1ba0108d608a78d4bcff0443873fd8c
# - r10-coherence.md bytes=1007 sha1=c2e35fb91d05a427cc195ae5d0ea9b9be535a965
# - r2-floor-choice.md bytes=855 sha1=765aca9c1af9ba9557a9d52f1e84149d58527cc9
# - r3-comparability.md bytes=887 sha1=f6b7b5fb07bb58c4f3876aae88910361a875f7eb
# - r4-bar-integrity.md bytes=799 sha1=4a18fbde77a2bb1fd0acb4441fec5ddbd1c81813
# - r5-determinism.md bytes=968 sha1=3f20a7e4d3c57734cba67a3976c0e707e5940f2d
# - r6-scope-creep.md bytes=892 sha1=6a6264e1d882fb4064121fdf549d29062dc0c951
# - r8-statistics.md bytes=864 sha1=fd621e624b3bb56c57ac6c70ab01497f5348d95f
# - r9-failure-modes.md bytes=1028 sha1=a2cf2906f7a0da9e4f8b581a07950dfcb738dcfa
# - re1-single-variable.md bytes=602 sha1=e28eb9a348c6a3b6b2c06d00ad585d8b44aafa77
# - re3-comparability.md bytes=673 sha1=900d746b1c41af5a70c3eb89eabb59b67a25c730
# - re4-no-smuggling.md bytes=461 sha1=6f76c5b5bce36a23aaee801cc1e988e6c6a8d76d
# Count: 13

@@@BEGIN FILE index.json bytes=355 sha1=d8b011d0bac358e57bd03fd326b00127028b1d85 @@@
[{"i":1,"d":"schedule-soundness","n":842},{"i":2,"d":"floor-choice","n":822},{"i":3,"d":"comparability","n":853},{"i":4,"d":"bar-integrity","n":763},{"i":5,"d":"determinism","n":936},{"i":6,"d":"scope-creep","n":860},{"i":7,"d":"verdict-logic","n":914},{"i":8,"d":"statistics","n":833},{"i":9,"d":"failure-modes","n":994},{"i":10,"d":"coherence","n":974}]
@@@END FILE index.json @@@

@@@BEGIN FILE r1-schedule-soundness.md bytes=881 sha1=c0a39ed0f1ba0108d608a78d4bcff0443873fd8c @@@
# U70-F1 scout 1 (schedule-soundness)

1. **Linear Anneal Collision**: The proposal implements a linear anneal of `U70N_REPW` from 0 to 0.3 over epochs 1..100. However, the "UNCHANGED" section claims the 200-epoch schedule remains v1.1-exact. This is a contradiction. If v1.1 used a fixed weight, the F1 schedule is a smuggled structural change to the training dynamics, not just a parameter shift.

2. **Convergence Risk**: Ramping `REPW` to 0.3 while simultaneously dropping the KL floor to 0.05 introduces a coupled instability. The "hold" phase (101..200) assumes the model reaches a stable fixed point after the ramp, but without a corresponding decay or stabilization period, the 0.3 weight may over-correct the representation, leading to divergence or "catastrophic" forgetting of the initial alignment. This renders the "comparability" to Wave 1 (fixed 0.1) logically void.
@@@END FILE r1-schedule-soundness.md @@@

@@@BEGIN FILE r10-coherence.md bytes=1007 sha1=c2e35fb91d05a427cc195ae5d0ea9b9be535a965 @@@
# U70-F1 scout 10 (coherence)

1. **Determinism/Comparability Flaw:** The proposal mandates a "linear anneal 0 $\rightarrow$ 0.3 over epochs 1..100" for `U70N_REPW`. However, the "UNCHANGED" section claims the "200 epochs" and "BPTT-50" discipline from v1.1 is carried over verbatim. In v1.1, the `REPW` weight was a fixed constant. By introducing a time-varying parameter (anneal), the "paired comparison against Wave-1 V3 rows per seed" becomes fundamentally incomparable. You are no longer comparing two different floor settings on a stable objective, but a stable objective vs. a moving target.

2. **Verdict-Logic Contradiction:** The "Primary" bar requires `gap $\ge$ 0.05`, yet the "Verdict" logic defines `F1-PARTIAL` as "probe pass only — representation restored, causality still dead." If the probe passes but the gap fails, it is "Partial." However, the proposal fails to define the threshold for "causality dead" relative to the new 0.05 floor, rendering the "Partial" verdict uninterpretable.
@@@END FILE r10-coherence.md @@@

@@@BEGIN FILE r2-floor-choice.md bytes=855 sha1=765aca9c1af9ba9557a9d52f1e84149d58527cc9 @@@
# U70-F1 scout 2 (floor-choice)

1. **Floor-choice failure**: The proposal lowers `U70N_FREEBITS` to 0.05 to restore gradients, but fails to define the KL-divergence's interaction with the `U70N_REPW` linear anneal (0 $\to$ 0.3). If the raw KL remains below 0.05 during the initial ramp, the "fixed" floor is irrelevant; the gradients remain zero during the critical alignment window.

2. **Disguised Sweep**: By simultaneously lowering the floor AND implementing a linear anneal for `U70N_REPW` (replacing a fixed 0.1), the proposal conflates two distinct mechanisms: gradient restoration and pressure scheduling. Any success is uninterpretable: it is impossible to discern if the "fix" was the lower floor or the delayed representation pressure. This is a disguised sweep of two variables, violating the "two-number change" constraint of a clean prereg.
@@@END FILE r2-floor-choice.md @@@

@@@BEGIN FILE r3-comparability.md bytes=887 sha1=f6b7b5fb07bb58c4f3876aae88910361a875f7eb @@@
# U70-F1 scout 3 (comparability)

1. **Baseline Contamination**: The proposal pairs F1-V3 against "Wave-1 V3 rows per seed," but Wave 1 was a closeout of v1.1. Because v1.1 used a fixed `U70N_REPW` (0.1) and F1 uses a linear anneal (0 $\to$ 0.3), the baseline is not a control for the specific mechanism being tested.

2. **Comparability Failure**: The proposal requires reporting KL at both floors (0.25 and 0.05) to maintain "comparability," but the verdict logic relies solely on the new 0.05 floor. By shifting the floor to 0.05 while simultaneously increasing `U70N_REPW` to 0.3, the experiment conflates gradient restoration with increased representation pressure. You cannot isolate whether the "fix" is the lower KL floor or the higher reward weight.

3. **Verdict Ambiguity**: F1-FIXED requires a gap $\ge$ 0.05. If the gap is 0.04, it is a failure, despite the 0.0017 baseline.
@@@END FILE r3-comparability.md @@@

@@@BEGIN FILE r4-bar-integrity.md bytes=799 sha1=4a18fbde77a2bb1fd0acb4441fec5ddbd1c81813 @@@
# U70-F1 scout 4 (bar-integrity)

1. **Causal-Loop Contamination**: The proposal targets the "exact flaw" (KL < 0.25) by lowering the floor to 0.05, but maintains the v1.1 success bar for the gap (≥0.05). Because `U70N_REPW` is simultaneously increased from 0.1 to 0.3 (a 3x pressure hike), the experiment is a disguised sweep. Any observed gap increase cannot be isolated to the KL-floor adjustment; it is confounded by the increased representation weight.

2. **Metric Incoherence**: By measuring RAW KL against both floors, the "F1-FIXED" verdict becomes ambiguous. If raw KL is 0.10, it is "below" the 0.25 floor (Wave 1 failure) but "above" the 0.05 floor (F1 success). The proposal fails to define which floor governs the "representation restored" logic for the F1-PARTIAL vs F1-FIXED pivot.
@@@END FILE r4-bar-integrity.md @@@

@@@BEGIN FILE r5-determinism.md bytes=968 sha1=3f20a7e4d3c57734cba67a3976c0e707e5940f2d @@@
# U70-F1 scout 5 (determinism)

1. Determinism failure: The proposal specifies "SAME 20 seeds" but does not lock the `U70N_REPW` linear anneal schedule to a fixed global epoch counter. Because the schedule depends on epoch-step (1..200) rather than a seed-derived state, any variation in batch-processing or asynchronous checkpointing in the v1.1-exact base will introduce non-deterministic gradient drift.

2. Smuggled variable: The transition from a fixed value (0.1) to a time-varying schedule (0 $\rightarrow$ 0.3) is not a "two-number change"; it is a functional change to the loss landscape. Without specifying the exact interpolation formula (linear vs. cosine) and the precise epoch-boundary trigger, the run is not reproducible.

3. Lack of baseline: By altering the floor to 0.05, the "comparability" to Wave 1 (0.25) is broken. The proposal lacks a control run using the 0.05 floor *without* the anneal, masking whether the fix is the floor or the schedule.
@@@END FILE r5-determinism.md @@@

@@@BEGIN FILE r6-scope-creep.md bytes=892 sha1=6a6264e1d882fb4064121fdf549d29062dc0c951 @@@
# U70-F1 scout 6 (scope-creep)

1. **Smuggled Variable**: The proposal introduces `U70N_REPW` as a linear anneal (0 $\to$ 0.3). This is not a "two-number change" but a structural modification of the loss objective across 200 epochs.

2. **Comparability Breach**: By modifying the annealing schedule, F1 is no longer a direct variable-swap comparison against Wave 1 (which used a fixed 0.1). Any resulting delta in probe/gap cannot be uniquely attributed to the `FREEBITS` floor reduction, as the temporal pressure of the representation weight is now a confounded variable.

3. **Disguised Sweep**: The "linear anneal" effectively creates a multi-point sweep of weights across the first 100 epochs. This violates the "no other changes" constraint and renders the "fixed" comparison invalid.

**Verdict: UNRUNNABLE.** F1 is a disguised architecture/schedule sweep, not a targeted parameter fix.
@@@END FILE r6-scope-creep.md @@@

@@@BEGIN FILE r8-statistics.md bytes=864 sha1=fd621e624b3bb56c57ac6c70ab01497f5348d95f @@@
# U70-F1 scout 8 (statistics)

1. **Smuggled Parameter Change:** The proposal introduces a linear anneal for `U70N_REPW` (0 $\to$ 0.3 over 100 epochs) while claiming "everything else v1.1 EXACT." This is a structural change to the training dynamics, not a "two-number change." By shifting from a fixed weight to a schedule, the proposal masks whether the recovery is due to the lowered KL floor or the delayed application of representation pressure.

2. **Comparability Collapse:** The "paired comparison" against Wave 1 V3 is statistically invalid. Wave 1 used a fixed 0.1 weight; F1 uses a ramp. Any delta in probe or gap cannot be attributed solely to the `U70N_FREEBITS` floor change, as the regularization trajectory is now non-equivalent.

3. **Verdict:** Un-runnable as a controlled experiment. It is a disguised sweep of floor-value and annealing-schedule.
@@@END FILE r8-statistics.md @@@

@@@BEGIN FILE r9-failure-modes.md bytes=1028 sha1=a2cf2906f7a0da9e4f8b581a07950dfcb738dcfa @@@
# U70-F1 scout 9 (failure-modes)

1. **Anneal Schedule Collision:** Linear ramp of `U70N_REPW` (0 $\to$ 0.3) over epochs 1..100 while simultaneously lowering the KL floor to 0.05 creates a confounding variable. It is impossible to discern if representation recovery is driven by the floor change or the delayed introduction of representation weight. This is a disguised sweep of two hyperparameters.

2. **V4-Shuffle Validity:** The proposal uses "F1-V4 (frozen-F1 test-time z-shuffle)" to measure the gap. Because the floor was lowered during training, the resulting $z$ distributions will differ fundamentally from Wave 1. Shuffling $z$ values from a 0.05-floor distribution into a V4-test may trigger baseline instabilities, making the $\geq 0.05$ gap bar uninterpretable relative to the original V1.1 baseline.

3. **Verdict Logic Gap:** "F1-PARTIAL" (probe pass, gap fail) is listed, but the primary outcome requires *both*. The logic fails to define the transition to "F1-FIXED" if the gap is marginal but not $\geq 0.05$.
@@@END FILE r9-failure-modes.md @@@

@@@BEGIN FILE re1-single-variable.md bytes=602 sha1=e28eb9a348c6a3b6b2c06d00ad585d8b44aafa77 @@@
# U70-F1 re-close 1 (single-variable)

1. **STANDS.** The "disguised second variable" (anneal schedule) is deleted. `U70N_REPW` is now a static constant (0.1), ensuring the only delta between Wave-1 and v1.1 is the `U70N_FREEBITS` floor.
2. The shift to 0.05 is physically plausible; it sits below the observed raw-KL mean (0.11), allowing gradients to flow without inducing the zero-collapse that a higher floor (0.25) would trigger.
3. Causality remains intact: the paired-run design (same seeds/streams) isolates the floor constant as the sole independent variable. No other parameters were touched.
@@@END FILE re1-single-variable.md @@@

@@@BEGIN FILE re3-comparability.md bytes=673 sha1=900d746b1c41af5a70c3eb89eabb59b67a25c730 @@@
# U70-F1 re-close 3 (comparability)

1. **STANDS**. 

2. The "hidden variable" (anneal schedule) is fully excised; `U70N_REPW` is now a static constant (0.1). This restores the integrity of the single-variable comparison.

3. Comparability is preserved via the paired-seed design. By using the same 20 seeds/inits as Wave-1, the delta in `U70N_FREEBITS` (0.25 $\rightarrow$ 0.05) is the only source of variance.

4. The lower floor (0.05) correctly accommodates the observed raw-KL scale (0.11), ensuring gradients flow while maintaining the zero-collapse guard. This allows for a valid "F1-PERSISTS" interpretation without conflating a dead gradient with a design failure.
@@@END FILE re3-comparability.md @@@

@@@BEGIN FILE re4-no-smuggling.md bytes=461 sha1=6f76c5b5bce36a23aaee801cc1e988e6c6a8d76d @@@
# U70-F1 re-close 4 (no-smuggling)

1. **STANDS**. 
2. The "disguised sweep" (anneal schedule) is deleted; `U70N_REPW` is now a static constant (0.1).
3. The transition to a lower floor (`U70N_FREEBITS`: 0.05) correctly prevents gradient collapse while remaining a fixed parameter, ensuring the only variable shifting between paired runs is the floor constant itself.
4. No new variables or hidden schedules were introduced in the patch. Smuggling is mitigated.
@@@END FILE re4-no-smuggling.md @@@
