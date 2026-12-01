# Archival bundle: src/evidence/u71/u71-0-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-close.md bytes=758 sha1=cf3a5d5efe80babea64658fea2547421f15fa0d5
# - dc2-freeze.md bytes=693 sha1=2babe467a7db9dad068af01a54198378a3328b51
# - r1-dwell.md bytes=1202 sha1=a26519f5fee44818fbf0e6b9d708cf1653b6b721
# - r10-e2e.md bytes=1244 sha1=2aa48b11f7975ae13d36597f2a3585e6ffaa5c1b
# - r2-lag.md bytes=1429 sha1=d7c016f5b0234a47e4440134c3ba7323965bb440
# - r3-streams.md bytes=1304 sha1=fcebc0b3a05f20b46043c1ce0eacf6f575244f84
# - r4-sharedpath.md bytes=1187 sha1=7aebd00e2e7a29f224d33139a3a5944793d09d51
# - r5-filter.md bytes=1359 sha1=dbffd2cae2c36561760b8f2386a615aa532b076d
# - r6-smoke.md bytes=1387 sha1=da20c8f38b3eee24c8d730b575168652a2de4f4c
# - r7-retention.md bytes=1385 sha1=5ac0a00dd1a9fc91e65ff631bb992dc69e9ca2f2
# - r8-firewall.md bytes=1315 sha1=dc05c693d834996583889705e9ecaf4fd15e1394
# - r9-gates.md bytes=1387 sha1=cb4abbfcdc31f0cd312db78345cbbc03b37d311b
# - re1-ece.md bytes=1173 sha1=3b4e4260b537c3b783bb8d5be34e5f1d4711b711
# - re2-trace.md bytes=1261 sha1=d95c3f21267ecb677f12f8c72de6355c0cbfc6e1
# - re3-wiring.md bytes=1281 sha1=7e1b51ff7111635ccb7a44a0c694089c22fb0f4f
# - re4-noscope.md bytes=1149 sha1=c5de9edb0bcddeff413f232e892dac848c45a28c
# Count: 16

@@@BEGIN FILE dc1-close.md bytes=758 sha1=cf3a5d5efe80babea64658fea2547421f15fa0d5 @@@
# U71-0 v1.1 confirm dc1-close.md — verbatim

1. **Verdict: STANDS.** The proposal is logically closed and runnable. It successfully decouples the task/oracle correction from neural training, treats U70 as a legacy reference rather than a baseline, and enforces strict data integrity via archive hashing and the G0-HALT gate. The inclusion of the F12 v1.1 valid-calibration definition removes the previous ambiguity regarding ECE/MCE calculations.

2. **Falsifier:** A "Pass" verdict is overturned if `T0d` (shared-path) reveals any divergence in archive hashes across arms, or if any `calTrace` length $\neq T$. Either result proves the canonical generator is not actually canonical, rendering the oracle table uninterpretable and the version unrunnable.
@@@END FILE dc1-close.md @@@

@@@BEGIN FILE dc2-freeze.md bytes=693 sha1=2babe467a7db9dad068af01a54198378a3328b51 @@@
# U71-0 v1.1 confirm dc2-freeze.md — verbatim

1. **Verdict**: STANDS. v1.1 is frozen, countersign-ready, and logically isolated. G0 is absolute; no neural bars, bio-mechanisms, or U70 legacy numbers are leaked into the U71-0 scope. The firewall is intact.

2. **Hardest Freeze-Breaker**: A hash mismatch in **T0d (Shared-Path)**. If the archived paths for the "Corrected Oracle" and the "Corrected Generator" do not yield byte-identical hashes across all arms, the "canonical generator" claim fails. This would render the oracle table uninterpretable, as the "ground truth" would be unstable across the same seeds, forcing a total HALT and a return to v1.0-level architectural instability.
@@@END FILE dc2-freeze.md @@@

@@@BEGIN FILE r1-dwell.md bytes=1202 sha1=a26519f5fee44818fbf0e6b9d708cf1653b6b721 @@@
# U71-0 v1.0 barrage r1-dwell.md — verbatim

Angle: DWELL ENFORCEMENT (T0a). Focus ONLY on: dwell-25 enforced in exactly one place, logged block counter matching re-derived count, age track vs switch times, 0 violations across all archived paths. Is T0a checkable as written? What single test would make U71-0 uninterpretable if dwell leaks?

---

1. Verdict: STANDS

2. Analysis: T0a is checkable. The proposal enforces a single canonical generator, mandates archived realized arrays (including dwell-age and switch times), and requires a block counter. By comparing the archived `dwell-age` transitions against the `switch times` and the `block counter`, a reviewer can verify if the dwell-25 constraint was bypassed or leaked. The "single implementation" requirement prevents shadow-generators from producing the archives.

3. Hardest falsifier:
`grep -r "constant-psw" src/evidence/u71/` 
OR 
`assert(archived_path.dwell_age[t+1] == (archived_path.dwell_age[t] + 1) if no_switch else 0)`
(If any `dwell_age` increment is skipped or reset without a corresponding `switch_time` entry, or if a constant-hazard filter is detected in code, the U71-0 oracle is invalid and the run is uninterpretable).
@@@END FILE r1-dwell.md @@@

@@@BEGIN FILE r10-e2e.md bytes=1244 sha1=2aa48b11f7975ae13d36597f2a3585e6ffaa5c1b @@@
# U71-0 v1.0 barrage r10-e2e.md — verbatim

Angle: END-TO-END RUNNABILITY. Focus ONLY on: what single omission/ambiguity across the whole v1.0 would make U71-0 unrunnable or uninterpretable as written (unfamiliar-schedule support, fixed-policy vs agent-selected actions, likelihoods cue|mask-rho + reward|action-current, calTrace/valid-ECE definition, archive schema)? Name the one that breaks execution or audit. Hardest falsifier?

---

1. Verdict: **NEEDS-PATCH**

2. Analysis: The proposal lacks a concrete definition of **"valid ECE/MCE + calTrace"** (Section 5). Since the oracle is used to establish the baseline for future neural comparisons, an ambiguous calibration metric renders the "Oracle recompute" uninterpretable. Without a specific formula for ECE (Expected Calibration Error) or the structure of the `calTrace`, the descriptive table cannot be audited for correctness or used to set the subsequent threshold/power freeze.

3. Hardest falsifier: **Archive Hash Mismatch / T0d Failure.**
`grep -r "u70GenPath" .` (Must be empty) AND `assert (arm_A.archive_hash == arm_B.archive_hash)`. If any two arms utilize different archive hashes for the same seed, or if any U70 generator remnants are found, the execution is **HALT**.
@@@END FILE r10-e2e.md @@@

@@@BEGIN FILE r2-lag.md bytes=1429 sha1=d7c016f5b0234a47e4440134c3ba7323965bb440 @@@
# U71-0 v1.0 barrage r2-lag.md — verbatim

Angle: LAG + t=0 + EVENT ORDER (T0b). Focus ONLY on: 1-trial stale cue (cue from lagged context), switch-trial stale assertion on high-rho trials, explicit t=0 initial rule (no silent current-as-previous), locked 6-step event order (transition→cue→mask→action→reward→belief slot). Is it runnable/testable? Hardest falsifier?

---

1. Verdict: **STANDS**

2. Analysis: The proposal explicitly closes the U70 gaps by locking the event order (Transition $\rightarrow$ Cue $\rightarrow$ Mask $\rightarrow$ Action $\rightarrow$ Reward $\rightarrow$ Belief), enforcing a 1-trial lag for cues (stale cue on switch trials), and forbidding the "silent current-as-previous" $t=0$ ambiguity. The requirement for archive-based equality (hash comparison) rather than seed equality prevents implementation drift. The G0-HALT gate ensures no neural compute occurs until the oracle is mathematically verified against the generator via brute-force recomputation (T0e). It is runnable and testable.

3. Hardest falsifier: **T0b (Lag Validation)**. 
**Assertion:** On any trial $t$ where $ctx[t] \neq ctx[t-1]$ and $rho$ is high, the generated $cue[t]$ must be a member of the set of cues associated with $ctx[t-1]$, not $ctx[t]$. 
**Grep/Test:** `assert(cue[t].belongsTo(ctx[t-1]) && !cue[t].belongsTo(ctx[t]))` on all switch trials. Failure makes the "lagged context" claim uninterpretable.
@@@END FILE r2-lag.md @@@

@@@BEGIN FILE r3-streams.md bytes=1304 sha1=fcebc0b3a05f20b46043c1ce0eacf6f575244f84 @@@
# U71-0 v1.0 barrage r3-streams.md — verbatim

Angle: RNG STREAMS + SINGLE-DRAW (T0c, defect B). Focus ONLY on: explicit RNG construction + call order (context/reliability/switch-one-draw/rho/mask/cue/action/reward), byte-identical across two calls, archive hash stable, grep ban on u70GenPath/u70nGenPath on U71 path, one switch draw (oracle double-draw vs neural single-draw fix). Gaps? Hardest test?

---

1. Verdict: STANDS

2. Analysis: The proposal explicitly resolves the U70 defects by mandating a single canonical generator (`u71GenPath`), enforcing a strict RNG call order to prevent state-leakage/double-draws, and requiring byte-identical output across calls. It replaces seed-based equality with archive hash stability, ensuring the "ground truth" is frozen and shared across all future neural arms. The prohibition of `u70` path-gen greps and the requirement for a dwell-aware filter (forbidding constant-hazard) closes the gap between the generator's logic and the oracle's expectations.

3. Hardest falsifier: A binary comparison of two independent generator runs using the same seed.
Assertion: `hash(archive_run_A) === hash(archive_run_B)` AND `grep -r "u70GenPath" src/evidence/u71/` returns 0 matches. Failure of either renders the U71-0 baseline non-deterministic or contaminated.
@@@END FILE r3-streams.md @@@

@@@BEGIN FILE r4-sharedpath.md bytes=1187 sha1=7aebd00e2e7a29f224d33139a3a5944793d09d51 @@@
# U71-0 v1.0 barrage r4-sharedpath.md — verbatim

Angle: SHARED-PATH ARCHIVE EQUALITY (T0d). Focus ONLY on: every arm eval manifest lists identical archive hashes, equality = array equality via hash (never seed equality), all oracle + later neural evals read archives. Is the manifest/hash rule sufficient to catch divergence? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: The manifest/hash rule is sufficient because it decouples "generation" from "evaluation." By requiring array equality (hash of the realized path) rather than seed equality, the protocol ensures that every arm (oracle or neural) is operating on the exact same physical data trace, regardless of the RNG implementation or floating-point drift across different environments. Since all evals must read from these frozen archives, divergence is impossible unless the archive itself is corrupted.

3. Hardest falsifier: A cross-arm manifest audit.
`assertion: set(arm_eval_manifest.archive_hash) == {single_canonical_hash}`
If any arm's manifest contains a hash not present in the others, or if `array_equal(archive[hash_A], archive[hash_B])` fails for identical seeds, the U71-0 framework is unrunnable.
@@@END FILE r4-sharedpath.md @@@

@@@BEGIN FILE r5-filter.md bytes=1359 sha1=dbffd2cae2c36561760b8f2386a615aa532b076d @@@
# U71-0 v1.0 barrage r5-filter.md — verbatim

Angle: DWELL-AWARE FILTER DERIVATION (T0e, defect A). Focus ONLY on: augmented (context,dwell-age) state or equivalent semi-Markov filter derived from generator law, age init/increment/reset + transition equations documented, constant-hazard filter explicitly forbidden, synthetic known-state brute-force recompute strict === on pinned cases. Is the derivation checkable? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: The derivation is checkable because it mandates a move from a constant-hazard (memoryless) model to a semi-Markov filter that explicitly tracks `dwell-age`. The proposal closes the "oracle gap" by requiring the filter to be derived directly from the generator's transition law, specifically documenting the age increment/reset logic. The prohibition of constant-hazard filters and the requirement for strict `===` equality against a brute-force recompute of synthetic known-states prevents the "approximate" or "misspecified" oracles seen in U70. Spatial and temporal validity are enforced via the locked event order (lagged context for cues, current context for rewards).

3. Hardest falsifier: `T0e` (Filter Correctness).
Assertion: `(u71Oracle(known_state_seq) === brute_force_recompute(known_state_seq))`
Grep: `grep -r "constant-psw" src/evidence/u71/` (Must return 0 hits).
@@@END FILE r5-filter.md @@@

@@@BEGIN FILE r6-smoke.md bytes=1387 sha1=da20c8f38b3eee24c8d730b575168652a2de4f4c @@@
# U71-0 v1.0 barrage r6-smoke.md — verbatim

Angle: IDENTIFIABILITY SMOKE DESCRIPTIVE (T0f + Sec5). Focus ONLY on: oracle beats reactive baseline per planned condition as descriptive headroom check, NO thresholds/bars/verdicts here, conditions only where corrected generator supports them (ordinary/masked/misleading/low-rho/post-switch/unfamiliar), grace-10 locked with 5/15 sensitivity. Does T0f smuggle a bar or leave headroom unfalsifiable? Hardest test?

---

1. **Verdict**: STANDS.

2. **Analysis**: T0f (identifiability smoke) is correctly positioned as a descriptive headroom check rather than a prescriptive bar. By requiring the oracle to beat the reactive baseline across planned conditions *before* the neural freeze, it ensures the task is solvable and the "signal" exists. Because it explicitly forbids the use of U70 numbers and requires a full recompute of the oracle table without setting neural thresholds, it avoids smuggling a bar. Headroom is falsifiable: if the oracle fails to beat the reactive baseline in any specified condition, G0-HALT triggers, rendering the task unrunnable for neural arms.

3. **Hardest falsifier**: `grep -r "u70Oracle" src/evidence/u71/` || `assert(u71Oracle.beats(reactiveBaseline).all(conditions) == true)`. If any condition shows oracle $\le$ reactive baseline, or if U70 oracle logic is detected in the U71 path, the system HALTs.
@@@END FILE r6-smoke.md @@@

@@@BEGIN FILE r7-retention.md bytes=1385 sha1=5ac0a00dd1a9fc91e65ff631bb992dc69e9ca2f2 @@@
# U71-0 v1.0 barrage r7-retention.md — verbatim

Angle: RETENTION + LEDGER COMPLETENESS (T0g + Sec5 report). Focus ONLY on: full-length arrays, no NaN, switch list matches ctx diffs, per-seed ledger + pooled table + driver/spec hashes, per-condition fields (ctxAcc/valid ECE/MCE/calTrace/delay median-mean/censored/FA-100/rhoAcc-MAE/masked-mislead-low/unfam/nSwitches). Anything missing that would make recompute unauditable? Hardest falsifier?

---

1. **Verdict**: STANDS.

2. **Analysis**: Ledger completeness is secured via the mandatory archive of realized arrays (ctx, dwell-age, rho, etc.) and the requirement for hash-based equality over seed-based equality. The mapping from generator $\rightarrow$ archive $\rightarrow$ oracle ensures a closed loop. T0g specifically closes the loop on data integrity (NaNs/length), and the per-seed ledger requirement prevents aggregate-only reporting (which would hide outliers or corrupted paths). The transition from U70 to U71 is a hard break; no U70 numbers can leak into the corrected table, making the recompute fully auditable from the frozen codebase.

3. **Hardest Falsifier**: A cross-arm hash mismatch or a T0b failure.
`assert (all_arms.map(arm => arm.archive_hash).unique().length == 1)`
If any single arm's archived path hash differs from others for the same seed/condition, the oracle is non-canonical and U71-0 must HALT.
@@@END FILE r7-retention.md @@@

@@@BEGIN FILE r8-firewall.md bytes=1315 sha1=dc05c693d834996583889705e9ecaf4fd15e1394 @@@
# U71-0 v1.0 barrage r8-firewall.md — verbatim

Angle: FIREWALL + SCOPE + PROHIBITED CARRY-OVERS (Sec7 + Sec3c). Focus ONLY on: no neural training/gradients/weight updates, drivers gain generator/oracle/test code only, no numeric neural bars invented, no post-hoc spec moves, HALT on any carried-over U70 oracle number / seed-equality / same-trial cue / constant-psw. Is firewall airtight or does something leak? Hardest falsifier?

---

1. Verdict: STANDS

2. Analysis: The firewall is airtight. Scope is strictly limited to the "referee" (generator, oracle, tests). It explicitly prohibits neural training, gradient updates, and the invention of numeric bars. The "Prohibited carry-overs" section (Sec 3c) and the G0-HALT gate effectively purge U70's corrupted state (constant-psw, seed-equality) by requiring hash-based archive equality and a recomputed oracle table. The transition from U71-0 to U71-1 is gated by a required threshold/power freeze, preventing post-hoc spec moves. No leak detected.

3. Hardest falsifier: `grep -r "u70GenPath\|u70nGenPath\|seed\|constant-psw" src/evidence/u71/` 
Assertion: The grep must return zero hits in the U71 implementation directory; any hit indicates a prohibited carry-over or a leak of U70 logic into the U71-0 corrected environment, triggering an immediate HALT.
@@@END FILE r8-firewall.md @@@

@@@BEGIN FILE r9-gates.md bytes=1387 sha1=cb4abbfcdc31f0cd312db78345cbbc03b37d311b @@@
# U71-0 v1.0 barrage r9-gates.md — verbatim

Angle: GATES + VERDICTS + SPEC FREEZE (Sec6/Sec8 + Sec7 freeze). Focus ONLY on: G0-HALT as ONLY gate (all T0a-T0g + identical hashes + complete table + spec/derivation filed), no TRAIN/GENERALIZES verdicts in U71-0, PASS licenses threshold-freeze only (not neural training), dwell/lag/t0/RNG locked (change = new version + re-battery). Does G0/verdict logic over- or under-license? Hardest test?

---

1. Verdict: STANDS.

2. Analysis: The logic is correctly constrained. G0-HALT is the sole operational gate, functioning as a technical verification of the environment rather than a performance verdict. By decoupling the oracle table (descriptive) from neural training (prohibited) and threshold-freezing (subsequent step), the proposal avoids over-licensing. It prevents "leakage" from U70 by mandating hash-based identity and explicit lag/dwell rules. The firewall is absolute: no neural compute is authorized under U71-0, only the generation of the ground-truth archive.

3. Hardest falsifier: A cross-arm hash mismatch of the archived paths. 
`grep "hash_mismatch" eval_manifest.log` or `assert(archive_hash_arm_A == archive_hash_arm_B)`. 
If any two arms produce different archives for the same seed, the canonical generator is not truly singular, rendering the "corrected" oracle uninterpretable and triggering an immediate G0-HALT.
@@@END FILE r9-gates.md @@@

@@@BEGIN FILE re1-ece.md bytes=1173 sha1=3b4e4260b537c3b783bb8d5be34e5f1d4711b711 @@@
# U71-0 v1.1 re-close re1-ece.md — verbatim

Angle: V1.1 PATCH CORRECTNESS — valid ECE/MCE. Focus ONLY on: 10 equal-width bins on max-prob, empty bins 0, ECE=sum(n/N)|acc-conf|, MCE=max, meanConf + full table, 6dp/4dp, tolerance 1e-4, old fixed-0.95 forbidden. Does v1.1 match filed F12 v1.1 and close r10 without smuggling a bar? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: v1.1 correctly implements the F12 v1.1 valid-calibration patch. It mandates 10 equal-width bins on max-prob, treats empty bins as 0, and uses the specific ECE sum formula $\sum (n/N)|acc-conf|$. MCE is correctly defined as the maximum bin error. The inclusion of `meanConf` and the full 10-bin table, 6dp for ECE/MCE, 4dp for bins, and the 1e-4 tolerance matches the filed requirements. It explicitly forbids the old fixed-0.95 field and avoids "smuggling" neural bars by keeping the oracle table purely descriptive. It closes r10 by replacing the misspecified oracle with a dwell-aware filter.

3. Hardest falsifier: A ledger row where $\sum n_b \neq N$ or a `calTrace` length $\neq T$ for a single seed; such a mismatch triggers G0-HALT regardless of the calculated ECE value.
@@@END FILE re1-ece.md @@@

@@@BEGIN FILE re2-trace.md bytes=1261 sha1=d95c3f21267ecb677f12f8c72de6355c0cbfc6e1 @@@
# U71-0 v1.1 re-close re2-trace.md — verbatim

Angle: V1.1 RETENTION INTEGRITY — calTrace/calBins. Focus ONLY on: per-row calBins 10x[n,acc,meanConf] + mce + meanConf + N + calTrace [conf_t,hit_t] (conf 4dp, hit iff ctx correct, length T, masked included), bins-sum-T + trace-length-T in T0g/G0. Is retention auditable and re-binnable? Hardest falsifier?

---

1. **Verdict**: STANDS.

2. **Analysis**: Retention integrity is auditable and re-binnable. By requiring `calTrace` (per-trial `conf` and `hit`) and the 10x `calBins` matrix to be stored per-row in the ledger, the system ensures the aggregated ECE/MCE are not "black box" numbers. The requirement that `bins-sum-T` and `trace-length-T` match the total trial count $T$ in $G0$ prevents truncation or masking of failed trials. Since `conf` is 4dp and `hit` is binary, any third-party auditor can independently re-bin the `calTrace` to verify the `calBins` and resulting ECE.

3. **Hardest falsifier**: A "Bin-Trace Mismatch" test: Randomly sample $N$ rows from the ledger; for each row, re-calculate the 10-bin distribution using only the `calTrace` array. If the re-calculated `[n, acc, meanConf]` for any bin deviates from the stored `calBins` by $>1e-4$, or if `sum(n_b) != T`, the audit fails.
@@@END FILE re2-trace.md @@@

@@@BEGIN FILE re3-wiring.md bytes=1281 sha1=7e1b51ff7111635ccb7a44a0c694089c22fb0f4f @@@
# U71-0 v1.1 re-close re3-wiring.md — verbatim

Angle: V1.1 WIRING — T0f/T0g/G0 + firewall. Focus ONLY on: T0f uses valid fields only, T0g checks bins+trace, G0 completeness includes valid table, firewall locks calibration definition (change = new version), no TRAIN/GENERALIZES, PASS licenses freeze only. Does the patch propagate without over-licensing? Hardest falsifier?

---

1. Verdict: STANDS

2. Analysis: Wiring is logically sound. T0f correctly restricts itself to valid-calibration fields, preventing leakage from the forbidden fixed-0.95 ECE. T0g ensures data integrity (bins-sum-T/trace-length-T) before the G0 gate. The firewall is absolute: by prohibiting neural compute and locking the calibration definition to a versioned prereg, it prevents "parameter drift" or post-hoc spec adjustments. Licensing is strictly limited to the threshold/power-freeze step, ensuring no neural training occurs without a subsequent, independent prereg. Patch propagation is clean; it corrects the world/referee without over-licensing downstream neural arms.

3. Hardest falsifier: A "successful" G0-PASS where the oracle table contains a `calTrace` length $\neq T$ or a `calBins` sum $\neq N$, or any row containing a value derived from the forbidden U70 constant-hazard filter.
@@@END FILE re3-wiring.md @@@

@@@BEGIN FILE re4-noscope.md bytes=1149 sha1=c5de9edb0bcddeff413f232e892dac848c45a28c @@@
# U71-0 v1.1 re-close re4-noscope.md — verbatim

Angle: V1.1 NO-SCOPE-CREEP. Focus ONLY on: v1.1 changes nothing besides the r10 calibration definition (no bars moved, no arms added, no dwell/lag/t0/RNG change, Monty stays analogy-only). Did the patch stay minimal? Hardest falsifier that would prove scope creep or tuning-to-reviewers?

---

1. Verdict: STANDS

2. Analysis: The patch is strictly minimal. It updates only the r10 calibration definition (valid ECE/MCE + calTrace) as a descriptive requirement for the oracle table. There are no changes to the underlying task mechanics (dwell, lag, t=0), no modifications to neural hyperparameters, and no movement of performance bars. The "Monty" reference remains purely analogical. The scope is limited to correcting the world/referee before any neural compute occurs.

3. Hardest falsifier: A grep of the final U71-0 oracle table for any value derived from the prohibited "fixed-0.95 ECE" field or any carry-over numerical result from the U70-F11–F16 analysis files. If any U70 number appears in the U71-0 results, it proves scope creep via "result-carrying" rather than a clean re-compute.
@@@END FILE re4-noscope.md @@@
