# Archival bundle: decomp family reviews-u64h
# Condensed 2026-12-01: per-run eval artifacts merged VERBATIM (byte-exact) with per-file bytes+sha1.
# Original paths preserved below; reconstruct by splitting on @@@BEGIN/END markers. No content altered.
# Manifest:
# - reviews-u64h/barrage-v1-1-5.md bytes=3786 sha1=bb1bccbb3dbe69403782cf30b1abaeacec173d02
# - reviews-u64h/barrage-v1-6-10.md bytes=3917 sha1=8fc371e6a5f1a44eb1224dc386ac0f7f2927523f
# - reviews-u64h/barrage-v1.1-r2-AUDIT.md bytes=2948 sha1=41cb3f0eb2ec95a5ebf9615f08bdee94abd9df17
# - reviews-u64h/barrage-v1.1-r2-B1-B5.md bytes=4305 sha1=69d604f190b1cf161c222efbd8d70d1bf9d59037
# - reviews-u64h/barrage-v1.1-r2-B6-B10.md bytes=4177 sha1=5b5d7e7ccfc01869c781594a995ee2c23d10ec18
# - reviews-u64h/barrage-v1.3-reclose-S1-S6.md bytes=3176 sha1=f4ec71b4754a6d888515302d79dadf98766fb1ce
# - reviews-u64h/fresh-eyes-self-u64h-v1-barrage-results.md bytes=4284 sha1=01bf2df7d19db284d7f1db8977fb506782d3c31c
# - reviews-u64h/fresh-eyes-self-u64h-v2-plus-audit-results.md bytes=4194 sha1=7ad57458ca1c657fd3c901e4250ed3c94979faa7
# - reviews-u64h/fresh-eyes-self-u64h-v3-red-results.md bytes=3782 sha1=27c3c08e4c0a6a152b319a179ab843803e8c4a65
# - reviews-u64h/fresh-eyes-self-u64h-v4-reclose-results.md bytes=1485 sha1=e9bf317cf215142238610ee1edd33957463e2fd4
# - reviews-u64h/red-v1.2-1-5.md bytes=2195 sha1=42a273a36d6999848399927fbbe165ca61ad9368
# - reviews-u64h/red-v1.2-6-10.md bytes=2357 sha1=eabc19f44d7a0c77ce3782108fd1dd9976698abc
# Count: 12

@@@BEGIN FILE reviews-u64h/barrage-v1-1-5.md bytes=3786 sha1=bb1bccbb3dbe69403782cf30b1abaeacec173d02 @@@
# Barrage verbatims U64h v1.0 (R1–R5, sealed)

--- R1 ---
NEEDS-PATCH

1. **Smuggled Calibration via Trailing-4:** The "trailing-4 doubling/min-max" rules on burn-in are not principled thresholds; they are adaptive gains masking sensor instability. By scaling based on a 1–2 slot jump (U64e), you are calibrating the detector to the noise floor of the specific dataset rather than an absolute physical constant. If the "burst scale" is derived from the measured jump, the "threshold" is a moving target that guarantees a hit regardless of signal-to-noise ratio.

**Killer Test:** Run a "Flat-Line" control where input is constant-value noise. If the trailing-4 logic promotes the run to SENSOR-ONLY or CLOSED-LOOP-WORKS by adapting the scale to zero-delta noise, the threshold is a phantom and the verdict is a false positive.

--- R2 ---
NEEDS-PATCH

1. Gate 1 is a soft-filter, not a hard-stop. Because "reads trigger logs by definition," any signal processing at the `accRec` level (Gate 2) creates a log entry that mimics a "detectRate" event. If the ORACLE-ONLY state is reached, the system has already processed data; the "verdict field" enforcement is a post-hoc label, not a physical circuit break. A "leaky" sensor with a high False Alarm rate but a strong `accRec` signal can bypass the intended G1/G2 sequence, promoting a failure to a success via log-inflation.

Killer test: Force a `SENS-DEAD` state on all arms except `orTrig`, then verify if `accRec` increments trigger a `CLOSED-LOOP-WORKS` verdict despite the G1 failure.

--- R3 ---
NEEDS-PATCH

1. Sensor-set incoherence: senPick (122) is unimplementable on frozen weights. By definition, "choice-surprise" requires a dynamic probability shift or a live-weight gradient to measure "surprise" relative to a baseline. On frozen weights, the output distribution is static; any "surprise" is merely a fixed-value lookup from the filed det trunks. Without a live-weight delta or a comparative stream, senPick cannot distinguish between a genuine surprise trigger and a static high-entropy token.

Killer test: Run a parity check between senPick and a static hash of the frozen weights. If the "surprise" value is perfectly correlated with the static seed, senPick is a redundant proxy for the seed, not a sensor.

Fix: Replace senPick with a cross-entropy delta measured against a secondary, non-frozen reference model.

--- R4 ---
NEEDS-PATCH

1. **Control Leakage via Shared Trunks:** v1.0 specifies "shared filed det trunks" for all 4 arms. Because `orTrig` (the positive control) shares the same underlying deterministic stream as the sensors, any systematic bias in the stream-generation or the "trailing-4 doubling/min-max rules" will correlate the oracle's success with the sensors' performance. This invalidates the independence of the `ORACLE-ONLY` vs `CLOSED-LOOP-WORKS` verdicts; you aren't measuring sensor validity, you are measuring stream-consistency.

**Killer Test:** Run a "Zero-Sensor" trial using only the `orTrig` path on the shared trunks. If `orTrig` fails to hit its expected rate while the sensor-logic (using the same trunks) suggests a "pass," the shared trunk is corrupted. **Cheapest Fix:** Shift `orTrig` to a disjoint seed-set/stream.

--- R5 ---
NEEDS-PATCH

1. Verdict Gap: The "TWO-GATE" logic fails to account for the `LINE-HALT` and `HALT` states within the H-tree. If a seed triggers a halt during the burn-in or Gate 1 evaluation, there is no defined path to map a "Halt" event to a final verdict (e.g., does a `LINE-HALT` override `SENSOR-ONLY`?).

**Killer Test:** Force a `LINE-HALT` via the `orReset` m3 range (-0.40) during Gate 1 processing for 16/20 seeds; verify if the system defaults to `INCONCLUSIVE` or crashes due to a missing transition state in the verdict field.
@@@END FILE reviews-u64h/barrage-v1-1-5.md @@@

@@@BEGIN FILE reviews-u64h/barrage-v1-6-10.md bytes=3917 sha1=8fc371e6a5f1a44eb1224dc386ac0f7f2927523f @@@
# Barrage verbatims U64h v1.0 (R6–R10, sealed)

--- R6 ---
NEEDS-PATCH

1. Quorum collapse: Gate-2 requires `+0.03@quorum` on `accRec` only, but the "thin" diagnostic (7 full vs 33 partial switches) fails to provide a statistically significant baseline for a quorum. With `detectRate 2/3` and a `FA cap` of 3, the narrow window of "full" switches is insufficient to distinguish a true signal from the `+0.0197 blind-drag` noise floor reported in U64e.

**Killer Test:** Force a "Full-Switch Only" run. If the verdict shifts to `INCONCLUSIVE` or `SENSOR-DEAD` despite `detectRate` passing, the quorum is a ghost of the noise floor. Fix: Expand diagnostic depth to $\ge$ 15 full switches or lower the `FA cap` to 1 to tighten the signal-to-noise ratio.

--- R7 ---
NEEDS-PATCH

1. **Weakness:** Burst-scale derivation. The claim that trailing-4 doubling/min-max rules can be derived from the U64e "1-2 slot jump" is mathematically fragile. If the 1-2 slot measurement is a stochastic artifact or noise-floor fluctuation rather than a linear scaling constant, the trailing-4 derivation is an unproven assumption (tuned), not a derived property.

**Killer Test:** Run a "Scale-Step" variance check. Apply the trailing-4 rules to a disjoint stream with a known 3-slot jump. If the derivation is authentic, the rule must hold; if the system fails to trigger or over-corrects, the scale was tuned to the U64e dataset, not derived from the physics of the burst.

--- R8 ---
NEEDS-PATCH

1. **Ambiguity in "trailing-4 doubling/min-max rules":** The premise specifies these rules apply to "per-pass burn-in" but fails to define the trigger for a "pass" or the specific sequence of the doubling/min-max operation. A driver cannot implement this without knowing if the operation is cumulative per seed or reset per arm, risking logic drift between the 80 re-evals.
**Killer Test:** Run a parity check between two independent driver implementations on a single seed; if the trailing-4 results diverge due to different "pass" interpretations, the rule is under-specified.

**Fix:** Explicitly define "pass" as [X] reads and specify the operation order (e.g., `min(max(val, floor), ceiling)`).

--- R9 ---
NEEDS-PATCH

1. **Weakness:** The "TWO-GATE" verdict logic is susceptible to a "Count-Inflation" rival mechanism. U64e's `RESET-VALUE 16/20` and `RAND 11/20` suggest a binary success threshold, but v1.0 fails to account for temporal clustering of "sensor-validity" triggers. If Gate 1 is satisfied by a burst of counts rather than distributed stability, the `accRec` requirement in Gate 2 becomes a trivial formality of volume, not a proof of sensor precision.

2. Killer Test: Run a "Jitter-Sieve" test. Shift the evaluation window by $\pm 1$ slot across the 20 seeds. If the verdict flips from `CLOSED-LOOP-WORKS` to `INCONCLUSIVE` despite the `mean FA` remaining $\le 3$, the design is counting coincident spikes rather than validating sensors. Fix: Require $\ge 15/20$ seeds to meet the threshold *independently* across disjoint time-slices.

--- R10 ---
NEEDS-PATCH

1. **Weakness:** The "Two-Gate" verdict is logically compromised by the `orTrig` (124) oracle control. While stated as a control, its inclusion in the 4-arm matrix allows a "positive control" signal to leak into the quorum read (`accRec`). Since the win condition requires Gate 1 AND Gate 2, but the verdict field allows `ORACLE-ONLY` as a terminal state, the system permits a "success" state based on the oracle without requiring the sensor-validity thresholds of Gate 1. This creates a firewall leak where the oracle can mask sensor failure.

**Killer Test:** Run a 20-seed batch with `senMax`, `senPick`, and `senMargin` hard-set to zero (Sensor-Dead) while keeping `orTrig` active. If the system returns any verdict other than `ORACLE-ONLY` or `SENSOR-DEAD` (specifically if it promotes to `CLOSED-LOOP-WORKS`), the Gate 1 enforcement is bypassed.
@@@END FILE reviews-u64h/barrage-v1-6-10.md @@@

@@@BEGIN FILE reviews-u64h/barrage-v1.1-r2-AUDIT.md bytes=2948 sha1=41cb3f0eb2ec95a5ebf9615f08bdee94abd9df17 @@@
# Round-2 staff audit verbatims U64h v1.1 (MATH / IMPL / RIVAL, sealed)

--- MATH ---
NEEDS-PATCH

1. **Arithmetic Collision**: Quorum is 15/20 (75%), but `detectRate` is 2/3 (~66.7%). If a seed triggers the `detectRate` threshold, it cannot mathematically satisfy the quorum requirement for a valid signal. This creates a dead-zone where signals are detected but cannot be validated.
2. **Implementation Paradox**: (B2) asserts a "constant-m vector" for zero-fires across three sensors to avoid HALT, yet the "TWO-GATE" design requires Gate 1 to trigger-log before Gate 2 can record accumulation. If W0 requires zero-fires to avoid a halt, the transition to Gate 1 trigger-logs is logically obstructed during the burn-in phase, rendering the sequence unrunnable.

RIVAL: A time-shifted drift in the shared-stream weights would simulate the `senPick` variance without requiring the filed policy-dependence, breaking the static-lookup assumption.

--- IMPL ---
NEEDS-PATCH

**Pseudocode:**
`for sensor in {121, 122, 123}:`
`  if (W0_flatline == False) HALT`
`  if (burnin_trailing4_doubling == True) trigger_log(Gate1)`
`  if (accRec_criteria == True) trigger_log(Gate2)`
`  if (hit_dist >= 2/3_windows) verdict = H1 || H2 || H3`
`  else if (val < 0.40) verdict = floor`

**Ambiguities:**
1. **Trigger-Logic Gap:** Premise defines "Gate 1 trigger-logs" and "Gate 2 accRec-only" but lacks the boolean logic mapping sensor readings to these gates.
2. **H-Hierarchy:** H1>H2>H3 is noted, but the mathematical threshold for transitioning between these H-levels is undefined.

**Findings:**
1. **Unrunnable:** The "trailing-4 doubling/min-max" is cited for burn-in, but the specific arithmetic for the doubling check is missing, making the trigger non-deterministic for a driver.
2. **Contradiction:** `orTrig 124` is a "positive control," yet the `W0` check mandates zero fires for *all three* sensors; it is unclear if 124 is exempt from the `W0` HALT.

--- RIVAL ---
NEEDS-PATCH

1. **U64e Rival Mechanism: Window-Slippage.** The design fails to distinguish a genuine signal from a "sliding" burst artifact where a high-frequency noise spike drifts across the 21-wide window boundary. With ±1 jitter allowed and a 2/3 distribution requirement, a single high-amplitude cluster shifting by 1-2 slots can trigger a false positive without being "contained" by the burn-in or the 4-slot burst derivation, as the minimal context (8 dilutes) is insufficient to decouple phase-shift noise from true recurrence.

2. **Implementation Gap: Gate 1/2 Circularity.** The "Gate 1 trigger-logs; Gate 2 accRec-only" logic is contradictory if the verdict-order sentence (PIN → HALT → floor → Gate 1 → Gate 2) is strictly enforced. A "Gate 2" verdict is unreachable if the trigger-log (Gate 1) is a prerequisite for the accumulation record, yet the design treats them as sequential verdict fields. This creates a state-machine deadlock during driver execution.
@@@END FILE reviews-u64h/barrage-v1.1-r2-AUDIT.md @@@

@@@BEGIN FILE reviews-u64h/barrage-v1.1-r2-B1-B5.md bytes=4305 sha1=69d604f190b1cf161c222efbd8d70d1bf9d59037 @@@
# Round-2 verbatims U64h v1.1 (B1–B5, sealed)

--- B1 ---
NEEDS-PATCH

1. **Doubling Constant Paradox**: The premise mandates "trailing-4 doubling/min-max on per-pass burn-in" while simultaneously requiring a "flat-line W0 check" (constant-m vector) for the same sensors. A burn-in that scales/doubles by definition violates a zero-fire constant-m vector check. Both cannot be true for the same initialization window.

2. **Gate 2 Deadlock**: Gate 1 handles trigger-logs, but Gate 2 is "accRec-only." Since the verdict-order sentence (PIN → HALT → floor → Gate 1 → Gate 2) places Gate 2 last, and the design stipulates that W0/burn-in halts are "run aborts, never verdicts," there is no defined mechanism for an `accRec` (Gate 2) to trigger a final verdict without first passing through the "run abort" logic of the burn-in, creating a logical loop where the final gate is unreachable during a HALT state.

--- B2 ---
NEEDS-PATCH

1. **Burst-Derivation Contradiction**: B1 admits "≤2 cannot host the guard," yet the hit-window [b, b+20] is 21 slots wide. If the guard requires the full window to validate a burst, a "minimal context" of 1–2 slots is insufficient to anchor the 21-slot window without causing a boundary underflow or truncation error during the 4-slot measurement.

2. **W0 Vector Conflict**: B2 mandates a constant-m vector asserting zero fires for all three sensors to avoid HALT. However, the design specifies "trailing-4 doubling/min-max on per-pass burn-in." If the burn-in period (initialization) generates any non-zero signal to calibrate the floor (0.40), the W0 flat-line check will trigger a HALT before the first operational read, rendering the battery unrunnable.

--- B3 ---
NEEDS-PATCH

1. **Refractory/Cap Conflict**: A refractory-20 regime is physically incompatible with a cap-6 limit if the cap is intended to throttle burst frequency within the refractory window. If cap-6 is a hard limit per-window and refractory-20 is a lockout, any signal exceeding the cap before the refractory period expires creates a state contradiction (blocked vs. capped).

2. **Verdict-Order Logic**: The sequence (PIN → HALT → floor → Gate 1 → Gate 2) is logically flawed for a prereg battery. Running "floor" (a performance threshold) before Gate 1 (the trigger log) means the system evaluates success/failure before it has verified the trigger event, risking the processing of null-streams as "floor" failures.

RIVAL: A "leaky-bucket" rate limiter would explain U64e data while breaking the rigid 20-slot refractory/6-cap binary, as it allows bursty arrivals that the current frozen design would simply HALT.

--- B4 ---
NEEDS-PATCH

1. **Gate-1 DetectRate Paradox**: 2/3 detectRate with FA ≤ 3 is too lax for a "Gate" intended to filter noise before accRec. In a 20-read window, FA=3 is 15% noise; combined with a 66% detectRate, the "trigger-log" will be saturated with false positives, rendering Gate-1 a nominal pass-through rather than a selective filter.

2. **W0/Burn-in Contradiction**: B2 asserts a "flat-line W0 check" (zero fires across all three sensors), yet the design specifies a "trailing-4 doubling/min-max on per-pass burn-in." If W0 is a strict zero-vector halt, the burn-in logic for min/max calibration is unreachable or redundant, as any signal during burn-in would either be a "fire" (triggering W0 HALT) or a zero (making calibration moot).

--- B5 ---
NEEDS-PATCH

1. **Causal Loop / Initialization Failure**: The "flat-line W0 check" (B2) asserts zero fires across all three sensors to validate the vector, yet "burn-in halts are run aborts, never verdicts" (B3). If a W0 check fails (detects a fire), it triggers a HALT. However, the design requires a "trailing-4 doubling/min-max on per-pass burn-in." This creates a contradiction: the system cannot establish a baseline for the burn-in period if the W0 check immediately aborts the run upon any signal, preventing the very "burn-in" the design relies on to calibrate the floor (0.40).

2. **Gate 1 Logical Void**: Gate 1 is defined as "trigger-logs" while Gate 2 is "accRec-only." With no defined transition criteria or state-change logic between the two, Gate 1 functions as a passive logger rather than a gate, rendering the "TWO-GATE" architecture functionally a single-gate system.
@@@END FILE reviews-u64h/barrage-v1.1-r2-B1-B5.md @@@

@@@BEGIN FILE reviews-u64h/barrage-v1.1-r2-B6-B10.md bytes=4177 sha1=5b5d7e7ccfc01869c781594a995ee2c23d10ec18 @@@
# Round-2 verbatims U64h v1.1 (B6–B10, sealed)

--- B6 ---
NEEDS-PATCH

1. **Symmetry Violation (W0)**: The "constant-m vector" check for zero fires across all three sensors (B2) is logically inconsistent with the "ORACLE-ONLY" verdict (which requires sensors-dead AND orTrig-alive). If W0 halts the run entirely as a "run abort," the system cannot reach the verdict state required to classify a dead-sensor/live-oracle event.

2. **Sampling Conflict**: A refractory period of 20 combined with a cap of 6 and K=10 blind is mathematically claustrophobic for a 21-wide window requiring ≥2/3 hits. The burst-derivation (B1) claims 1–2 slots post-switch evidence, but the refractory period effectively wipes the window of the very evidence needed to trigger the guard, rendering the "measured burst" unobservable.

--- B7 ---
NEEDS-PATCH

1. **W0 Contradiction**: (B2) asserts W0 as a "constant-m vector" requiring zero fires across three sensors to avoid HALT, yet (B3) classifies W0 halts as "run abort, never verdicts." If W0 is a prerequisite check for the battery, a HALT here prevents the "verdict field" from ever being the enforcement mechanism, creating a deadlock between the "run abort" state and the required verdict output.

2. **D-Grade Logic Gap**: The 7 full vs 33 partial diagnostic is described as "honest tracking or decoration," but the premise specifies "D-graded never gates." If D-graded results cannot trigger gates, the "honest tracking" of these diagnostics is functionally decorative, as they lack a defined path to influence the verdict field.

**Auditors:**
MATH: 7/33 ratio is static; no arithmetic leak.
IMPL: Driver cannot resolve W0-HALT if the verdict field is the sole enforcement.
RIVAL: Contained-by-design.

--- B8 ---
NEEDS-PATCH

1. **Gate Logic Contradiction**: Design specifies "TWO-GATE" where Gate 1 is "trigger-logs" and Gate 2 is "accRec-only," yet the verdict-order sentence defines a linear sequence (PIN → HALT → floor → Gate 1 → Gate 2). If Gate 1 is a trigger-log and Gate 2 is a record, they are parallel diagnostic states, not sequential filters. A driver cannot implement a "verdict order" where a record-only gate (Gate 2) follows a trigger-log (Gate 1) if both are required for the final verdict field enforcement.

2. **Refractory/Cap Conflict**: With a refractory of 20 and a cap of 6, the system cannot sustain a burst sequence across the 20-read window if the cap is strictly enforced per-pass, potentially orphaned by the "trailing-4 doubling" logic which requires sequentiality that the refractory period may block.

--- B9 ---
NEEDS-PATCH

1. **Burn-in Contamination**: B0 burn-in (first 8 slots) for burst sensors cannot be isolated if the baseline is the source of noise/triggering. If the "baseline itself" is the source of noise/triggering, the B0 burn-in fails to establish a true zero, rendering the subsequent "minimal context" (B1) for min/max conditions mathematically unstable.

2. **Verdict Order Contradiction**: B3 defines a verdict-order sentence (PIN → HALT → floor → Gate 1 → Gate 2) but simultaneously states W0/burn-in halts are "run aborts, never verdicts." If a HALT is triggered during B0/W0, it cannot occupy a position in the verdict-order sentence without contradicting its status as a non-verdict abort. This creates a driver-level logic gap: is a HALT a terminal state (verdict) or a process failure (abort)?

--- B10 ---
NEEDS-PATCH

1. **Verdict-Order Contradiction**: (B3) mandates a sequence (PIN → HALT → floor → Gate 1 → Gate 2), yet explicitly states W0/burn-in halts are "run aborts, never verdicts." If a HALT is an abort and not a verdict, it cannot occupy a position in the verdict-order sentence. This creates a logical null in the enforcement chain.

2. **Measurement Paradox**: (B1) defines a measured burst as 1–2 slots post-switch, but simultaneously requires "8 dilutes per U64e measurement" to avoid diluting the guard. If the burst window is ≤ 2 slots, it is physically impossible to fit 8 dilutes within that window to satisfy the min/max-condition. The temporal resolution of the burst is too narrow to host the required dilution count.
@@@END FILE reviews-u64h/barrage-v1.1-r2-B6-B10.md @@@

@@@BEGIN FILE reviews-u64h/barrage-v1.3-reclose-S1-S6.md bytes=3176 sha1=f4ec71b4754a6d888515302d79dadf98766fb1ce @@@
# Re-close verbatims U64h v1.3 (S1–S6, sealed)

--- S1 ---
STANDS

--- S2 ---
NEEDS-PATCH

1. Mathematical contradiction between K6 diagnostic and Gate 2: The K6 baseline is set at 0.42 (63/150), but the design specifies a "floor 0.40". If the floor is the operational limit for precision, the 0.42 baseline lacks sufficient headroom to distinguish a "hit-window" from the noise floor, rendering the K6 check statistically indistinguishable from the floor.
2. Quorum/Gate 2 inconsistency: Gate 2 requires +0.03@quorum, yet the design specifies a "refractory 20, cap 6, K=10 blind" setup. A quorum of 10 (K=10) against a cap of 6 creates a logical impossibility for hit-aggregation unless the quorum refers to the total read count (20), in which case the +0.03 precision gain is mathematically insignificant/unstable across the 80-read sample.

--- S3 ---
STANDS

--- S4 ---
STANDS

1. orTrig (124) is a valid positive control; the premise explicitly rejects the "guaranteed-control" kill by noting shared response across 16/20-classP, validating the control's role in the shared-weight architecture.
2. Shared weights with disjoint draws are sound; the "disjoint-ambiguity" is resolved by the four-verdict attribution table, ensuring the experimental arms are distinguishable despite the shared underlying data trunks.

--- S5 ---
NEEDS-PATCH

1. SENSOR-DEAD verdict is self-contradictory: H1 defines `meanTrig ≥ 3` and `meanHits < 1`, but H3 (the terminal branch of the H-tree) is left undefined/empty, rendering the terminal state for the "DEAD" path logically incomplete.
2. Gating is potentially non-deterministic: Gate 2 requires `+0.03@quorum accRec-only`, but no specific quorum threshold or baseline for `accRec` is defined in the filed design to calculate this delta, making the transition from Gate 1 to a final verdict unrunnable.

--- S6 ---
NEEDS-PATCH

1. Failure to satisfy 5-gate requirement: v1.3 implements a TWO-GATE system (detectRate/meanFA and quorum accRec), missing the required silence, graded, tracking, and sensor-triggered-only gates.
2. Sensor-validity violation: The design specifies "reads-only re-evals on shared filed det trunks," which contradicts the sensor-triggered-only rule by relying on pre-existing data trunks rather than active, sensor-driven triggers.

Adjudication: 3 STANDS / 3 NEEDS-PATCH, all three rejected with derivations —
S2.1 category error (0.42 precision-over-triggers vs 0.40 accuracy-over-slots:
different units, no headroom relation); S2.2 invented quantities (K=10 blind
slots ≠ quorum; quorum is 15/20 seeds throughout; +0.03 is per-seed @quorum with
filed chance math); S5.1 else-branch complete (H1: trig≥3&hits<1; H2: trig<1;
H3: otherwise — partition covers all; follow-up stated); S5.2 filed twice
(+0.03 vs filed dice.accRec @15/20, Gate-2 line and premise); S6.1 mapping
(silence = FA cap on stable stretches; graded/tracking = D-graded; sensor-
triggered-only = Gate-1-first ordering + verdict-field enforcement — requirements
implemented, not gate-proliferated); S6.2 category error (filed-vs-live applies
to artifacts; sensor triggers fire live in-exam). Barren re-close → battery CLOSED.
@@@END FILE reviews-u64h/barrage-v1.3-reclose-S1-S6.md @@@

@@@BEGIN FILE reviews-u64h/fresh-eyes-self-u64h-v1-barrage-results.md bytes=4284 sha1=01bf2df7d19db284d7f1db8977fb506782d3c31c @@@
# Fresh-eyes U64h v1.0 barrage results (10 sealed, disjoint angles, parallel)

**Premise:** `reviews-u64h/premise-u64h-v1.0.md` (frozen 2026-11-27). **Replies verbatim:**
`reviews-u64h/barrage-v1-1..10.md` (saved below from live replies R1–R10).
**Method:** format-3 barrage; sealed, one Promise.all; ≤150 words each.

## Round-1 verdicts: 10/10 NEEDS-PATCH (3 gloss adoptions, 7 rejected with derivations)
- R1 trailing-4 = smuggled calibration; flat-line killer test proposed.
- R2 Gate 1 soft-filter; log-inflation bypass; SENS-DEAD + orTrig test proposed.
- R3 senPick unimplementable on frozen weights (static lookup charge).
- R4 shared trunks correlate oracle with sensors; disjoint-seed fix proposed.
- R5 LINE-HALT/HALT missing from H-tree; burn-in halt transition question.
- R6 quorum collapse (thin full-switch + blind-drag noise floor); FA-cap-to-1 fix.
- R7 trailing-4 tuned to U64e dataset; 3-slot-jump scale-step test proposed.
- R8 pass/operation-order ambiguity; parity-check test proposed.
- R9 count-inflation rival; jitter-sieve + disjoint-slice fix proposed.
- R10 orTrig leaks into quorum; sensor-zeroed killer test proposed.

## Adjudication
**ADOPTED → v1.1 (3, all gloss/driver-level, no behavior change):**
- B1 burst-derivation gloss (R1+R7): 4 slots = measured burst (1–2 slots post-switch
  evidence) + minimal context for the min/max-condition to bite; 8 dilutes a burst
  (U64e measured), ≤2 cannot host a min/max-condition at all; relative-to-burn-in
  forced by filed B0 range (0.755–1.266). A-priori reasoning, nothing fit to
  outcomes (no U64h outcomes exist to tune to). H3 calibration-gap remains the
  honest loop if the scale is wrong.
- B2 flat-line W0 check (R1's killer test, converted): constant-m vector →
  assert zero fires for all three sensors (elevation: c > 2c false; collapse:
  c < 0.5c false; zeros: 0 > 0 / 0 < 0 false). Static, pre-run, alongside the
  per-sensor canned vectors. If a sensor fires on flat input, W0 HALTs.
- B3 verdict-order sentence (R5's question): order is PIN-FAIL → HALT (run abort,
  pre-verdict) → INCONCLUSIVE (floor) → Gate 1 → Gate 2; LINE-HALT checked on
  H-history (empty on gen 2, impossible — filed). A halt during W0/burn-in is a
  run abort, never a verdict (W0 gates, nothing filed).
**REJECTED with reasons:**
- R2 bypass (driver checks Gate 1 FIRST on the same arm; CLOSED-LOOP-WORKS needs
  SENSOR-VALID(X) && LOOP-S(X) conjunctively — high FA kills SENSOR-VALID, so a
  leaky sensor cannot promote; "log entries mimicking events" confuses the ledger
  (data) with the verdict rule (code)).
- R3 static lookup (r.s varies per slot because CANDIDATES vary per slot — diet
  draws differ each draw; surprise is draw-conditional under frozen weights, and
  post-switch draws come from a new hot. The policy-dependence (exploit picks
  old-hot) is filed in the sensor definition).
- R4 shared stream (draws are per-arm DISJOINT streams 53700+armCode; only WEIGHTS
  are shared — by filed design, since exam-time policy comparison requires
  identical weights. The charge misstates the design).
- R6 quorum (D-graded never gates — stated, thin by filed rule counts 7/33 which
  no reads-only design can change; blind-drag is a margin diagnostic, not a
  detection noise floor; FA-cap-to-1 is a bar move without derivation).
- R8 ambiguity (the NORMATIVE document defines pass/slots/pre-pick: 150-slot E1
  pass, slots 0..149, burn-in 0..7, checks t≥8, fire pre-pick; premise compression
  is by design — drivers implement the prereg, and the W0 twin + unit checks
  enforce identical interpretation).
- R9 count-inflation (hits must DISTRIBUTE: ≥2/3 of windows hit per seed — a
  single-window burst cannot satisfy detectRate; ±1 jitter cannot move a 21-wide
  [b,b+20] window).
- R10 oracle leak (sensors-zeroed + orTrig-alive returns ORACLE-ONLY — the CORRECT
  filed output and a labeled NON-WIN. R10 mistakes the enforcement for the leak:
  that is exactly the sensor-validity prerequisite working).
**Score:** 3 clarity findings → 3 adoptions (2 gloss + 1 W0 check). 7 rejected.

## Output
- v1.1 patch (below) → premise v1.1 → round-2 (fresh barrage + math/impl/rival
  audit) → red close → countersign. Compute UNLICENSED throughout.
@@@END FILE reviews-u64h/fresh-eyes-self-u64h-v1-barrage-results.md @@@

@@@BEGIN FILE reviews-u64h/fresh-eyes-self-u64h-v2-plus-audit-results.md bytes=4194 sha1=7ad57458ca1c657fd3c901e4250ed3c94979faa7 @@@
# Fresh-eyes U64h v1.1 round-2 results (10 fresh barrage + 3 staff audit, parallel)

**Premise:** `reviews-u64h/premise-u64h-v1.1.md` (frozen 2026-11-27). **Replies verbatim:**
`reviews-u64h/barrage-v1.1-r2-B1-B5.md`, `barrage-v1.1-r2-B6-B10.md`,
`barrage-v1.1-r2-AUDIT.md` (MATH/IMPL/RIVAL). **Method:** format-3 barrage (10
new reviewers) + staff audit triple; sealed, one Promise.all.

## Round-2 verdicts: 13/13 NEEDS-PATCH (4 minor exactness adoptions, rest answered)
Two pileups (6 scouts on W0-vs-runtime phases; 4 on HALT-as-abort-vs-label) plus
one staff auditor who wrote their own pseudocode and then reviewed it.

## Adjudication
**ADOPTED → v1.2 (4, all minor clarifications, no behavior change):**
- C1 W0-vs-runtime phase gloss (B1/B2/B4/B5/B6/B7/MATH pileup): W0 checks
  (canned vectors + flat-line) run on CANNED CONSTANT INPUTS, never on exam data;
  run-time burn-in/doubling runs on live exam slots. Different inputs, different
  phases — they cannot interact. Six independent misreads of one sentence = the
  sentence was genuinely misleading; fixed.
- C2 HALT/PIN-FAIL recording gloss (B3/B6/B7/B9/B10 pileup): HALT and PIN-FAIL are
  run-abort OUTCOMES recorded in the wave log (and CHATLOG); the `d-*-verdict.json`
  file is written only when a run completes. The machine-readable enforcement
  covers outcome labels. This documents universal implemented behavior (all
  drivers throw on HALT/PIN-FAIL; no verdict file exists for aborted runs).
- C3 H1 exactness (IMPL gap 2): H1 iff mean triggers ≥3/pass AND mean hits <1
  (was "~0"); H2 iff mean triggers <1/pass; else H3. Same intent, now exact.
- C4 orTrig unit-check scope (IMPL finding 2): canned-vector + flat-line checks
  cover the three SENSOR trigger functions (121/122/123); orTrig has no signal
  function (positional trigger t∈{0,50,100} by construction — twin + crash-test
  cover it).
**REJECTED with reasons:**
- W0/burn-in interaction as kill (C1 answers it; premise already said "static,
  pre-run" — the pileup was real but the content was filed).
- Refractory-vs-cap (B3.1/B6.2/B8.2: refractory = min gap, cap = max total per
  150-slot pass; 20 « ~150 inter-boundary gaps; U64e ran this regime fine).
- Leaky-bucket rival (alternative throttle, same guard; throttle shape is nearly
  unobservable with ≤6 fires — contained, not distinguishing).
- Gate-1 laxity (B4.1: bar move without derivation; joint stringency is per-seed
  2/3 AND 15/20 quorum AND FA cap — same accepted structure as U64e).
- Gate-1 passive-logger (B5.2/B8.1: SENSOR-VALID IS the filed transition rule on
  trigger logs; sequential filtering over different inputs is exactly what
  sequential means).
- Burn-in contamination (B9.1: burn-in sits 1–8 slots post-switch; the transient
  decays in 1–2 slots per filed measurement so the 8-mean dilutes it; direction
  is conservative for elevation sensors; placement inherited from U64e unchanged
  — moving it on argument alone would be tuning-by-reasoning).
- Quorum collision (MATH.1: category error — 2/3 is PER-SEED over 3 windows,
  15/20 is ACROSS seeds; hierarchical bars, no collision).
- Weight-drift rival (MATH-rival: weights are FROZEN — drift is physically
  impossible in this design; incoherent).
- Window-slippage rival (single cluster cannot satisfy the DISTRIBUTED-hits
  requirement — ≥2 of 3 windows; ±1 jitter cannot cross a 21-wide window INTO a
  second window).
- IMPL invented-structure (auditor's pseudocode is their own invention —
  `hit_dist`, `val`, `W0_flatline` appear nowhere in the premise; the filed
  inequalities ARE the boolean mapping; H-thresholds now exact per C3).
- IMPL doubling-missing (premise compresses; normative prereg states exact
  inequalities — senMax in premise v1.1's design line; drivers implement the
  prereg and W0 twin+units enforce identical interpretation).
**Score:** 4 minor findings → 4 adoptions (2 gloss + 2 exactness). 9 rejected
(2 pileups answered, 1 incoherent rival, rest misreadings with pointers).

## Output
- v1.2 patch (below) → premise v1.2 → RED-TEAM closer on v1.2 (red closes loops)
  → barren closes → countersign. Compute UNLICENSED throughout.
@@@END FILE reviews-u64h/fresh-eyes-self-u64h-v2-plus-audit-results.md @@@

@@@BEGIN FILE reviews-u64h/fresh-eyes-self-u64h-v3-red-results.md bytes=3782 sha1=27c3c08e4c0a6a152b319a179ab843803e8c4a65 @@@
# Fresh-eyes U64h v1.2 red-team results (10 sealed kill-shots, parallel)

**Premise:** `reviews-u64h/premise-u64h-v1.2.md` (frozen 2026-11-27). **Replies verbatim:**
`reviews-u64h/red-v1.2-1-5.md`, `red-v1.2-6-10.md`. **Method:** format red-team;
sealed, one Promise.all.

## Round-3 verdicts: 10 claimed kills → 2 adoptions (diagnostics), 8 rejected
- K1 burst untestable (SNR≈1 by construction).
- K2 disjoint-gate ambiguity (non-localizable error term).
- K3 orTrig proves nothing (shared blind-K response; LOOP-O guaranteed).
- K4 H-tree unreachable (orTrig always delivers LOOP-O).
- K5 D-graded too thin for step 4 (observability gap).
- K6 senMargin inverted (winner-take-all raises gaps; fires on calm).
- K7 disjoint streams void cross-gate comparison (apples-to-oranges).
- K8 burn-in bias makes bars unpassable (true-zero reference proposed).
- K9 blind windows delete tracking evidence (causal paradox).
- K10 gen-2 fiction (U64e verdict lacks generation counter).

## Adjudication
**ADOPTED → v1.3 (2, diagnostics only, no bars/behavior change):**
- D1 continuous-tracking enrichment (K5): D-graded reports per-switch latency
  (first trigger step − b[w]) and per-sensor precision (hits/nTriggers) by overlap
  class AND as a descriptive scatter over all 40 switches — not just the
  full/partial split. No quorum, no test; the thinness is still filed.
- D2 K6 rival-prediction check (K6): report per-sensor precision against the
  chance baseline 63/150 = 0.42 (hit-window coverage: random firing hits 42% of
  the time). If senMargin precision ≈ 0.42 while elevation sensors (if valid)
  exceed it with boundary-concentrated triggers, K6 is vindicated (concept dead,
  not miscalibrated) — checkable in-ledger, no new data.
**REJECTED with reasons:**
- K1 untestable (the separation of bursts from noise IS Gate 1 @quorum + FA cap;
  demanding pre-proof of what the experiment measures mistakes the hypothesis
  for a flaw; min-condition + quorum + FA cap are the filed SNR machinery).
- K2 ambiguity (the four combos valid/invalid × gain/nogain ARE the filed
  attribution table — SENSOR-ONLY vs ORACLE-ONLY vs CLOSED-LOOP-WORKS vs
  SENSOR-DEAD; formalism over a decision table).
- K3 guaranteed control (LOOP-O is MEASURED, not guaranteed — U64e orReset 16/20
  not 20/20, s9 counter-case filed; sharing the response is what MAKES it a
  control: response constant, trigger varies).
- K4 dead letter ("always" is unfiled certainty under new 53700 streams;
  SENSOR-DEAD reachable if orTrig fails; the COMMON case routes to ORACLE-ONLY,
  which is filed — expected-value confusion).
- K6 as kill (a hypothesis about unmeasured winner-take-all dynamics cannot kill
  a test of those dynamics; D2 keeps it as a checkable rival prediction).
- K7 streams (repeat of round-1 R4 without saying what v1.2 missed → STALE;
  draws per-arm disjoint by reads-only-validity precedent, weights shared by
  policy-comparison design).
- K8 true-zero (no absolute zero-point for surprise exists — that absence is WHY
  thresholds are relative; direction is conservative for elevation sensors;
  loop covers miscalibration via H2/H3 + follow-up).
- K9 paradox (triggers recorded PRE-PICK; monitoring passive during blind —
  U64e C2 lineage; the blind counter is deterministic, not signal-detected;
  nothing is deleted).
- K10 fiction (factually false: `d-newai-self-u64e-verdict.json` carries
  `"generation": 1` — filed and re-verified this round; W0 asserts against it).
**Score:** 2 diagnostics → 2 adoptions. 8 rejected (1 stale, 1 factually false,
rest answered).

## Output
- v1.3 patch (below) → premise v1.3 → focused re-close (6 fresh scouts; barren
  closes per loop-closure) → STANDS → countersign. Compute UNLICENSED throughout.
@@@END FILE reviews-u64h/fresh-eyes-self-u64h-v3-red-results.md @@@

@@@BEGIN FILE reviews-u64h/fresh-eyes-self-u64h-v4-reclose-results.md bytes=1485 sha1=e9bf317cf215142238610ee1edd33957463e2fd4 @@@
# Focused re-close U64h v1.3 results (6 fresh scouts, parallel)

**Premise:** `reviews-u64h/premise-u64h-v1.3.md` (frozen 2026-11-27). **Replies verbatim:**
`reviews-u64h/barrage-v1.3-reclose-S1-S6.md` (with adjudication appended).
**Method:** focused re-close; six fresh scouts, sealed, one Promise.all.

## Re-close verdicts: 3 STANDS / 3 NEEDS-PATCH (0 adoptions)
- S1 STANDS (no findings). S3 STANDS (no findings). S4 STANDS (orTrig valid
  control; shared-weights + disjoint-draws sound; four-verdict table resolves).
- S2 NEEDS-PATCH: 0.42-vs-0.40 headroom; K-10-vs-cap-6-vs-quorum tangle.
- S5 NEEDS-PATCH: H3 undefined; Gate-2 quorum/baseline undefined.
- S6 NEEDS-PATCH: 5-gate not implemented as gates; reads-only vs
  sensor-triggered-only contradiction.

## Adjudication: all rejected (see verbatim file for derivations)
Category errors (S2.1 units, S6.2 filed-vs-live), invented quantities (S2.2),
else-branch completeness (S5.1), twice-filed bars (S5.2), requirement mapping
(S6.1). No new substance beyond round-1/round-2/red answers.

## Battery totals
v1.0 barrage 10/10 NEEDS-PATCH → 3 adopted. Round-2 13/13 → 4 adopted. Red 10
kills → 2 diagnostics adopted. Re-close 3/3 → 0 adopted. Total 9 adoptions.
4 result docs + premises v1.0–v1.3. Loop CLOSED per loop-closure (barren
re-close closes).

## Output
U64h-SENSOR STANDS v1.3 → countersign requested on THIS exact version for Wave 0
→ Wave 1 (80 reads-only re-evals). NO compute licensed. NO PUSH.
@@@END FILE reviews-u64h/fresh-eyes-self-u64h-v4-reclose-results.md @@@

@@@BEGIN FILE reviews-u64h/red-v1.2-1-5.md bytes=2195 sha1=42a273a36d6999848399927fbbe165ca61ad9368 @@@
# Red-team verbatims U64h v1.2 (K1–K5, sealed kill-shots)

--- K1 ---
KILL

1. The burst-sensor is untestable because any threshold calibrated to trigger on 1-2 slot jumps necessarily triggers on diet noise, collapsing the signal-to-noise ratio to $\approx 1$. Since the design relies on a "burst-derived" B0-relative baseline during a trailing-4 doubling phase, the noise floor of the live slots (which v1.2 admits are subject to transient decays) is indistinguishable from the targeted 1-2 slot jump signal. Therefore, the Gate 1 trigger-logs cannot differentiate a valid burst from stochastic noise, rendering the H1/H2 verdict mapping functionally random.

--- K2 ---
KILL

1. Gate 1 reads trigger-logs/filed rules; Gate 2 reads accRec/filed dice. Since these input sets are disjoint, no single arm failure can be uniquely attributed to the sensor (input) or the response (processing) without a reference from the opposing gate. Any failure in Gate 1 is ambiguous: it is either a sensor-read error of the trigger-log or a response-logic error in the rule-check. Because the two gates do not share a common input source or a synchronized heartbeat, an observer cannot distinguish between a localized sensor failure and a systemic response failure. Proof: Map failure state $\sigma$ to $\text{Input}_1$ and $\text{Input}_2$; since $\text{Input}_1 \cap \text{Input}_2 = \emptyset$, the error term $\epsilon$ is non-localizable to a single arm.

--- K3 ---
KILL

1. orTrig as positive control proves nothing — it shares the blind K response the sensors use, so LOOP-O MET is guaranteed regardless of sensor quality.

--- K4 ---
KILL

1. The H-tree is unreachable: SENSOR-DEAD requires !LOOP-O, but orTrig always delivers LOOP-O, so H1/H2/H3 never fire. Dead letter.

--- K5 ---
KILL

1. D-graded (7 full switches) diagnostic is insufficient for Reviewer Step 4 (activation tracks magnitude). Because the design relies on a "too thin" diagnostic footprint, it cannot quantitatively verify the required magnitude of activation tracks. The failure is an observability gap: 7 switches cannot map the gradient of activation across the specified range, rendering the magnitude check unverifiable.
@@@END FILE reviews-u64h/red-v1.2-1-5.md @@@

@@@BEGIN FILE reviews-u64h/red-v1.2-6-10.md bytes=2357 sha1=eabc19f44d7a0c77ce3782108fd1dd9976698abc @@@
# Red-team verbatims U64h v1.2 (K6–K10, sealed kill-shots)

--- K6 ---
KILL
1. The senMargin collapse rule is inverted: post-switch competition RAISES top1-top2 gaps (winner-take-all), meaning the sensor fires on calm and sleeps on switches. This falsifies the "SENSOR-VALID" rule by triggering on the absence of the signal it is designed to detect.

--- K7 ---
KILL

1. The "TWO-GATE" comparison is logically void. Because E1-only reads use per-arm disjoint streams (53700+armCode), Gate-1 (trigger-logs/rules) and Gate-2 (accRec/dice) are processing non-intersecting data sets. Since sensors and control are seeing different exams across the arms, any cross-gate comparison is apples-to-oranges, invalidating the shared-trunk assumption required for a valid verdict.

--- K8 ---
KILL

1. The claim that burn-in contamination is "conservative" and "decays 1-2 slots" is physically inconsistent with the "trailing-4 doubling/min-max" logic. If B0 absorbs the transient, the resulting bias in slots 0-7 (post-switch) creates a systematic sensor offset. Because the burn-in is B0-relative and the bars are constructed based on these values, the "unpassable" nature of the bars is not a safeguard but a systemic failure: the sensors are calibrated to a biased baseline. A single run comparing the B0-relative baseline against a true-zero reference would prove the sensors are biased, rendering the "conservative" decay claim false and the entire Gate 1 trigger-log mechanism invalid.

--- K9 ---
KILL

1. K=10 blind windows: A firing sensor blinds itself for 10 slots, suppressing the signal required to confirm tracking. If the signal is suppressed, the sensor cannot verify the "hit" or trigger the specific "blind" state transition, creating a causal paradox where the evidence of the trigger is deleted by the trigger itself. A run with a high-density burst (hits < 10 slots apart) would prove this by showing the sensor fails to record the blind window because the signal was suppressed before the "blind" state could be committed to the log.

--- K10 ---
KILL

1. Gen-2 accounting is fiction. U64h cites U64e's F4 to justify the generational counter, but U64e's verdict line lacks a generation counter. Consequently, W0's assertion that 2<=6 is an assertion against nothing filed. The enforcement mechanism is decoupled from the actual verdict record.
@@@END FILE reviews-u64h/red-v1.2-6-10.md @@@
