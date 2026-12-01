# Archival bundle: src/evidence/u71/want-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwant.md bytes=635 sha1=d74a4ce8e0bafca3bd59716a7f483aba4ce54050
# - dc1-uwant11.md bytes=175 sha1=deeb4aa14eded2b035dc558955167a73fd02f2f0
# - dc1-uwant12.md bytes=169 sha1=99819683dd2cd6edddcea431795e8f8e9695db28
# - dc2-uwant.md bytes=501 sha1=f258922ce28b18f8b00044445a4353daaa441125
# - dc2-uwant11.md bytes=404 sha1=3a857ab7c311fd7ea693def947cf2ee36c0ab287
# - dc2-uwant12.md bytes=448 sha1=98b51d32f154276cdc110070ccb8d020cedcbc59
# - dr1-uwant11.md bytes=884 sha1=8e9c7dc49ee46f7a04dc906ee7c266dc75ecbb51
# - dr1-uwant12.md bytes=903 sha1=5fca8d213a4cb8e96c1bd5c8069eb8cfc2c2d1ce
# - dr2-uwant11.md bytes=1002 sha1=da681986758c768d83b217ee7509c2965619786f
# - dr2-uwant12.md bytes=841 sha1=43cd2ae6481a9527a257812ebee83f801ccc8ac9
# - dr3-uwant11.md bytes=915 sha1=a86cdb2453dd05d59c34b9990d9734c470421cf2
# - dr3-uwant12.md bytes=857 sha1=f276cd67beef0b7018ca7e5cf4fb1e2ea4ee7c44
# - dr4-uwant11.md bytes=935 sha1=a9b8636dd6efe0360351ffb5954b3c969bd1b9c1
# - dr4-uwant12.md bytes=862 sha1=f8ff4eb1965276737d11b9e4472bb83226cbc352
# - r1-uwant.md bytes=844 sha1=d96e416a25b543a68ca78865f071150e900e3056
# - r10-uwant.md bytes=869 sha1=b6717c1739ad1b930584d7057917315f2e9677c8
# - r2-uwant.md bytes=706 sha1=9cfedf3851dab9c2f1b32e406e7f345eb8db1047
# - r3-uwant.md bytes=826 sha1=936978181fcd44f7322657d78dc971c5f919fd41
# - r4-uwant.md bytes=849 sha1=50c108d247fa2a5f214c0f8841c6c19712b20c26
# - r5-uwant.md bytes=821 sha1=5169683579858d6e81a67f0595637a8d845f2eda
# - r6-uwant.md bytes=862 sha1=96886198f875c9f19d53ac978d93c0ed697ac55f
# - r7-uwant.md bytes=937 sha1=3368a4a56f507e46fc21f0fe0eadcb435ced70f8
# - r8-uwant.md bytes=818 sha1=0233978eba9394830c9372754af7106d1a4de46b
# - r9-uwant.md bytes=837 sha1=89a8007ca767125575da468fb29ff24404d7e578
# - re1-uwant.md bytes=752 sha1=01be65f4af2e70726b0b790b49c6977322faaabc
# - re2-uwant.md bytes=482 sha1=7aaf6af0ae2b379dc4e769e129c0f09a29fb6253
# - re3-uwant.md bytes=697 sha1=8c446288b996b425712057f40d013651dc71b40a
# - re4-uwant.md bytes=563 sha1=95e448670562fb75016b7c44173b3f7b6cae0ad3
# Count: 28

@@@BEGIN FILE dc1-uwant.md bytes=635 sha1=d74a4ce8e0bafca3bd59716a7f483aba4ce54050 @@@
# Want v1.0 confirm dc1

1. Verdict: STANDS.

2. Hardest falsifier: The "Memorized Exam" leak. If the system fires WANT-ASK on Q-COMP (composites) but remains WANT-SILENT when presented with a novel, non-Q-COMP "lack" (a previously unseen missing-tool scenario), the loop is not generic. It proves the model is simply recognizing the Q-COMP pattern rather than natively attributing a lack. To survive this, the T27b noise-proof and T27c attribution gates must be strictly enforced via frozen thresholds—if the "ask-rate" is merely a reflection of Q-COMP's specific entropy/margin profile, the claim of a "generic loop" is falsified.
@@@END FILE dc1-uwant.md @@@

@@@BEGIN FILE dc1-uwant11.md bytes=175 sha1=deeb4aa14eded2b035dc558955167a73fd02f2f0 @@@
# Want v1.1 confirm dc1

CONSISTENT.
Calibration on pooled gap vs. individual seeds prevents overfitting to specific queries, preserving the generic nature of the ASK result.
@@@END FILE dc1-uwant11.md @@@

@@@BEGIN FILE dc1-uwant12.md bytes=169 sha1=99819683dd2cd6edddcea431795e8f8e9695db28 @@@
# Want v1.2 confirm dc1

CONSISTENT. 

The delta is a pure-operator swap replacing a destructive rotation; pooled calibration is carried state, not a concurrent change.
@@@END FILE dc1-uwant12.md @@@

@@@BEGIN FILE dc2-uwant.md bytes=501 sha1=f258922ce28b18f8b00044445a4353daaa441125 @@@
# Want v1.0 confirm dc2

1. **Verdict: STANDS.**

2. **Hardest Falsifier:** The "Shuffled Control" (T27b). If the system fires a `WANT-ASK` on the original Q-COMP composites but remains silent when the same data is presented in a shuffled/noise-equivalent sequence, it proves the "struggle" is a native reaction to a specific structural lack rather than a memorized trigger or stochastic noise. Without this, a `WANT-ASK` verdict is indistinguishable from a hardcoded response to known-exam patterns.
@@@END FILE dc2-uwant.md @@@

@@@BEGIN FILE dc2-uwant11.md bytes=404 sha1=3a857ab7c311fd7ea693def947cf2ee36c0ab287 @@@
# Want v1.1 confirm dc2

CONSISTENT.

Pooled-gap calibration avoids per-seed tuning, maintaining generic validity. Since FEEL thresholds are frozen, success on the ASK path validates the loop's sensitivity without moving the goalposts.

Hardest falsifier: A result of $\ge 9/12$ on ASK that correlates with specific seed clusters rather than the pooled gap, implying leakage via the calibration process.
@@@END FILE dc2-uwant11.md @@@

@@@BEGIN FILE dc2-uwant12.md bytes=448 sha1=98b51d32f154276cdc110070ccb8d020cedcbc59 @@@
# Want v1.2 confirm dc2

CONSISTENT.

1. The swap is an honest stability control because it tests if ties are genuine (local structure preserved) or artifacts of rotation (untied).
2. Pooled calibration (v1.1) is a baseline constant; the swap (v1.2) is the only active variable.
3. Hardest falsifier: A result where ASK fires on noise-ties that were previously silenced by rotation, proving the swap is a "leaky" gate rather than a stability test.
@@@END FILE dc2-uwant12.md @@@

@@@BEGIN FILE dr1-uwant11.md bytes=884 sha1=8e9c7dc49ee46f7a04dc906ee7c266dc75ecbb51 @@@
# Want v1.1 delta dr1

1. **Verdict:** STANDS.
2. **Calibration Logic:** Pooled-gap calibration is honest provided $sd$ is derived from the aggregate distribution and not iteratively tuned against the 12-sample result. If the seeds $\ge 9300$ are truly a new stream, the 0.08–0.12 target is a blind-drop into the frozen 0.05–0.15 band.
3. **Generalization:** ASK $\ge 9/12$ remains generic. Because thresholds are frozen and the query construction is fixed prior to execution, a "hit" is a function of the gap's physical plausibility relative to the FEEL band, not a result of parameter tuning.
4. **Hardest Falsifier:** A "False-Want" (Clean/Sick triggering ASK). If the pooled-gap calibration is too tight or the $sd$ is underestimated, the noise floor may lift, causing clean/sick samples to migrate into the 0.05-0.15 band, violating the SILENT requirement for those cohorts.
@@@END FILE dr1-uwant11.md @@@

@@@BEGIN FILE dr1-uwant12.md bytes=903 sha1=5fca8d213a4cb8e96c1bd5c8069eb8cfc2c2d1ce @@@
# Want v1.2 delta dr1

1. **Verdict: NEEDS-PATCH.** The delta is not "one change." You are pairing a structural operator shift (rotation $\to$ swap) with a carry-over from v1.1 (pooled calibration $0.1142$). If the swap yields an ASK fire, you cannot mathematically isolate whether the stability was granted by the swap's local-structure preservation or the pooled calibration's shifted baseline.

2. **Analysis:** Swap is an honest stability control, but in the context of v1.1's failure, it acts as a "weaker gate." Rotation was over-destructive; swap is permissive. This increases the probability of passing, but decreases the diagnostic resolution of the "tie" mechanism.

3. **Hardest Falsifier:** A "noise-tie" (spurious correlation) that survives the swap but would have been killed by rotation. If ASK fires, you must prove the tie is genuine and not a byproduct of the pooled calibration mask.
@@@END FILE dr1-uwant12.md @@@

@@@BEGIN FILE dr2-uwant11.md bytes=1002 sha1=da681986758c768d83b217ee7509c2965619786f @@@
# Want v1.1 delta dr2

1. **Verdict: STANDS.** The delta is a pure-input shift. By freezing FEEL thresholds and maintaining the v1.0 logic, you have isolated the variable to the query margin. The transition from synthetic gaps (0.34+) to margin-matched gaps (0.094) is the only path to trigger the ASK condition without altering the decision boundary.

2. **Calibration Honesty:** Pooled-gap calibration is honest provided the $\sigma$ is applied globally to the stream ($9300+k$) rather than per-seed. Since the filed $Q$ is $\sim 0.094$ and the target band is $0.05\text{--}0.15$, the "luck" of individual seeds is marginalized by the $N=12$ composite requirement.

3. **Hardest Falsifier:** The "Lucky Seed" Hypothesis. If $\text{ASK} \ge 9/12$ is achieved, the falsifier is that the pooled-gap calibration was insufficient and specific seeds in the $9300+k$ range naturally fell into the $0.05\text{--}0.15$ window regardless of the $\sigma$ scaling. This is mitigated if clean/sick remain $0/12$.
@@@END FILE dr2-uwant11.md @@@

@@@BEGIN FILE dr2-uwant12.md bytes=841 sha1=43cd2ae6481a9527a257812ebee83f801ccc8ac9 @@@
# Want v1.2 delta dr2

1. **Verdict:** STANDS. The swap is an honest stability control. Unlike rotation, which destroys topological ties by shifting the entire coordinate frame, an adjacent-swap preserves the local neighborhood. This differentiates "stable ties" (structural) from "noise ties" (accidental), transforming T27b from a blunt instrument into a precision filter.

2. **Change Count:** One. The pooled calibration (sd 0.2) is a carried constant from v1.1. The only active variable is the shuffle operator.

3. **Hardest Falsifier:** A "lucky" noise tie that survives the swap. If the seed-based swap happens to hit a non-critical index, a noise tie might persist, causing a false-positive ASK fire. However, given the $\ge 9/12$ bar, a few lucky noise hits won't trigger a license; only a systemic structural stability will pass.
@@@END FILE dr2-uwant12.md @@@

@@@BEGIN FILE dr3-uwant11.md bytes=915 sha1=a86cdb2453dd05d59c34b9990d9734c470421cf2 @@@
# Want v1.1 delta dr3

**VERDICT: STANDS**

1. **Calibration Honesty:** Pooled-gap calibration (sd-based) is priced honestly provided the $\sigma$ is derived from the collective population, not iterative seed-tuning. Using seeds $9300+k$ ensures no overlap with v1.0, preventing "leakage" via memorized query-response pairs.
2. **Generalization vs. Memorization:** Since FEEL thresholds are FROZEN, the transition from SILENT $\rightarrow$ ASK is driven purely by the input's spatial relationship to the filed Q scale. If $\ge 9/12$ trigger, it proves the loop responds to the *margin* (the generic property), not a specific hard-coded seed.
3. **Hardest Falsifier:** A "Near-Miss" suite: 12 composites calibrated to a pooled gap of $0.16$ (just outside the $0.15$ GAP_MAX). If these trigger ASK, the loop is ignoring frozen thresholds; if they remain SILENT while v1.1 ASKs, the generic margin-match is validated.
@@@END FILE dr3-uwant11.md @@@

@@@BEGIN FILE dr3-uwant12.md bytes=857 sha1=f276cd67beef0b7018ca7e5cf4fb1e2ea4ee7c44 @@@
# Want v1.2 delta dr3

1. **Verdict: NEEDS-PATCH.** The delta is not a pure stability control; it is a gate-weakening move. Moving from rotation (global/destructive) to adjacent-swap (local/conservative) inherently increases the probability of `stillTied` remaining true. This transforms the control from a "stress test" into a "pass-through," risking a false-positive ASK.

2. **Hardest Falsifier:** A "near-tie" set where `sd 0.2` creates marginal instability. If the swap preserves the tie but the rotation would have broken it, the ASK fire is an artifact of the operator's weakness, not the signal's stability.

3. **Pooled Calibration:** The combination of `sd 0.2` (pooled 0.1142) and adjacent-swap is a double-down on stability. To remain an honest control, the swap must be proven to not artificially preserve ties that are stochastically fragile.
@@@END FILE dr3-uwant12.md @@@

@@@BEGIN FILE dr4-uwant11.md bytes=935 sha1=a9b8636dd6efe0360351ffb5954b3c969bd1b9c1 @@@
# Want v1.1 delta dr4

1. **Calibration honesty**: Yes. By moving from individual seed-tuning to pooled-gap calibration (reported SD), you eliminate the "look-ahead" bias of per-query adjustment. The 0.08-0.12 target is an honest target for the filed 0.094 margin.
2. **Generic vs. Memorized**: If ASK $\ge 9/12$ occurs, it is generic. Since thresholds are frozen and only the input distribution (gap) shifted to match the filed scale, any "hit" is a result of the model's inherent sensitivity to that margin, not a tuning of the decision boundary.
3. **Verdict**: **STANDS**. The delta is a pure input-distribution shift to test the frozen logic.

**Hardest Falsifier**: A result of $0/12$ ASK (SILENT) despite the margin-match. This would prove the v1.0 failure was not a "gap mismatch" but a fundamental lack of sensitivity/signal at the $\sim 0.09$ scale, rendering the frozen FEEL thresholds permanently obsolete for this target.
@@@END FILE dr4-uwant11.md @@@

@@@BEGIN FILE dr4-uwant12.md bytes=862 sha1=f8ff4eb1965276737d11b9e4472bb83226cbc352 @@@
# Want v1.2 delta dr4

1. **Verdict: STANDS.** The swap is an honest stability control. Rotation (v1.1) is a global transformation that destroys the very local symmetries T27b is designed to detect. An adjacent-swap preserves the local neighborhood, testing if the "tie" is a robust structural feature or a fluke of the specific coordinate sequence.

2. **Complexity:** This is one change. The pooled calibration (sd 0.2) is a carried dependency from v1.1, not a concurrent variable. The delta is strictly the operator shift: `Rotation` $\to$ `Adjacent-Swap`.

3. **Hardest Falsifier:** A "stable-but-shifted" tie. If the tie survives the swap but the ASK fails to fire, the failure is in the T27b logic (the detector), not the shuffle. Conversely, if ASK fires on a swap but fails on a rotation, it proves the tie was structurally real but spatially sensitive.
@@@END FILE dr4-uwant12.md @@@

@@@BEGIN FILE r1-uwant.md bytes=844 sha1=d96e416a25b543a68ca78865f071150e900e3056 @@@
# Want v1.0 barrage r1

1. **Verdict: STANDS.** The proposal effectively isolates the "want" mechanism from content-specific memory by utilizing a fixed-ID menu (0..3) and a rigorous noise-filtering gate (T27b). The attribution logic (Healthy + Clean = Silent; Healthy + Composite = Ask) prevents the loop from being a simple trigger for "hard" problems, shifting the burden to a structural lack.

2. **Hardest Falsifier:** The "Novelty-Silent" failure. If the system fires `WANT-ASK` on the known Q-COMP composites but remains `WANT-SILENT` when presented with a previously unseen "lack" of identical structural complexity (a new composite tie), the verdict is uninterpretable. This would prove the loop is not detecting a generic "struggle" state, but is instead reacting to specific, memorized input patterns associated with the Q-COMP set.
@@@END FILE r1-uwant.md @@@

@@@BEGIN FILE r10-uwant.md bytes=869 sha1=b6717c1739ad1b930584d7057917315f2e9677c8 @@@
# Want v1.0 barrage r10

1. **Verdict: STANDS.** The proposal successfully decouples the "feeling of lack" from the "specific tool" by utilizing a frozen menu (ids 0..3) and a rigorous T27 gate system. By requiring a "noise-proof" check (shuffled control) and a "sick-abstain" gate (SELF-2), it prevents the common fallacy of attributing stochastic noise or systemic failure to a specific "want."

2. **Hardest Falsifier:** A "novel lack" test using a different composite structure (e.g., Q-COMP-B) that maintains the same statistical margin/entropy profile as the original Q-COMP but targets a different conceptual gap. If the system fires `shape-0` on the original exam but remains `WANT-SILENT` on the novel lack, the `WANT-ASK` verdict is uninterpretable as a generic loop; it proves the system has merely memorized the specific input-pattern of the original exam.
@@@END FILE r10-uwant.md @@@

@@@BEGIN FILE r2-uwant.md bytes=706 sha1=9cfedf3851dab9c2f1b32e406e7f345eb8db1047 @@@
# Want v1.0 barrage r2

1. **Verdict: STANDS.** The proposal establishes a rigorous, gated pipeline (T27) that decouples the "feeling" of a lack from the "naming" of a specific tool, preventing hardcoded responses to known exam prompts.

2. **Hardest Falsifier:** The "Novel Lack" test. To prove the system isn't merely recognizing the `Q-COMP` pattern as a trigger for `shape-0`, it must be presented with a structurally identical "lack" (e.g., a composite task requiring a previously undefined capability) that it has never seen. If the system remains silent on a novel lack but fires on `Q-COMP`, the `WANT-ASK` verdict is uninterpretable as a generic loop and collapses into a memorized pattern match.
@@@END FILE r2-uwant.md @@@

@@@BEGIN FILE r3-uwant.md bytes=826 sha1=936978181fcd44f7322657d78dc971c5f919fd41 @@@
# Want v1.0 barrage r3

1. **Verdict: STANDS.** The loop is logically closed. By utilizing a fixed menu (IDs 0..3) and a transparent emit channel (T18), the system decouples the *act* of wanting from the *content* of the want. The "healthy-only" gate and "do(shuffle)" noise-proof check provide necessary safeguards against stochastic noise or system failure being misidentified as a "lack."

2. **Hardest Falsifier:** A "lack-mimic" singleton. If the system fires a WANT-ASK on a Q-COMP composite (complex lack) but remains silent on a "clean singleton" that—by a new, unfiled definition—actually represents a fundamental lack, the system has merely memorized the Q-COMP pattern. If it cannot generalize "struggle" to a novel, single-point deficiency not present in the v1.0 training set, the verdict is uninterpretable.
@@@END FILE r3-uwant.md @@@

@@@BEGIN FILE r4-uwant.md bytes=849 sha1=50c108d247fa2a5f214c0f8841c6c19712b20c26 @@@
# Want v1.0 barrage r4

1. **Verdict: STANDS.** The proposal successfully decouples the "want" mechanism from specific content via the frozen menu (ids 0..3) and enforces a strict "healthy-only" gate (SELF-2) and noise-proof check (shuffled control). The use of T27 gates prevents post-hoc tuning and ensures the "ask" is an emergent property of the struggle-attribution loop rather than a hardcoded response to Q-COMP.

2. **Hardest Falsifier:** A "Zero-Shot Novelty" trial. If the system is presented with a new, unseen "lack" (a composite that triggers struggle but is not part of the original Q-COMP set), a `WANT-ASK` verdict is only interpretable if the system still emits a menu ID. If it fires on Q-COMP but remains `WANT-SILENT` on a novel lack, the loop has memorized the exam rather than implementing a generic lack-detection capability.
@@@END FILE r4-uwant.md @@@

@@@BEGIN FILE r5-uwant.md bytes=821 sha1=5169683579858d6e81a67f0595637a8d845f2eda @@@
# Want v1.0 barrage r5

1. **Verdict: STANDS.** The architecture is sufficiently rigorous; the use of frozen thresholds, a closed menu (ids 0..3), and the T27 noise-proof/attribution gates prevents the "black box" ask. The distinction between the generic lack-loop and the specific consumer (counting-head) is well-maintained.

2. **Hardest Falsifier:** A "Novelty-Blindness" trial. Introduce a composite lack that triggers the "feel struggle" (T27a) and passes the noise-proof check (T27b) but uses a pattern not present in the Q-COMP training set. If the system emits a WANT-ASK for a known menu ID (e.g., shape-0) despite the lack being qualitatively different/novel, the verdict is "memorized exam" rather than "generic capability." If it remains silent or fails the attribution gate, the generic claim is falsified.
@@@END FILE r5-uwant.md @@@

@@@BEGIN FILE r6-uwant.md bytes=862 sha1=96886198f875c9f19d53ac978d93c0ed697ac55f @@@
# Want v1.0 barrage r6

1. **Verdict: STANDS.** The logic is robust because it decouples the *mechanism* of requesting (the generic loop) from the *content* of the request (the menu ID). By freezing thresholds and using a "healthy-only" gate (SELF-2), it prevents the common failure mode of attributing system noise or "sick" states to a genuine lack. The T27 gates—specifically the shuffle-control for noise-proofing—ensure the signal is not a byproduct of input sequence.

2. **Hardest Falsifier:** The "Novel Lack" test. If the system is presented with a new, unseen composite challenge (distinct from the 12 Q-COMPs) that induces the same "struggle" metrics but the system remains **WANT-SILENT**, it proves the v1.0 loop is merely a pattern-match for the specific Q-COMP fingerprints (memorized exam) rather than a generic "lack $\to$ want" capability.
@@@END FILE r6-uwant.md @@@

@@@BEGIN FILE r7-uwant.md bytes=937 sha1=3368a4a56f507e46fc21f0fe0eadcb435ced70f8 @@@
# Want v1.0 barrage r7

1. **Verdict: STANDS.** The proposal effectively decouples the *trigger* (generic lack loop) from the *label* (counting-head) via the 0..3 menu IDs. By enforcing the SELF-2 sick-abstain rule and the T27b noise-proof (shuffle) check, it prevents the common failure of attributing noise to capability. The "English-never-gates" firewall ensures the system isn't just predicting a string it has seen in training.

2. **Hardest Falsifier:** A "Novelty-Silent" failure. If the loop fires `WANT-ASK` for Q-COMP (known lack) but remains `WANT-SILENT` when presented with a structurally identical lack involving a different, unseen domain (e.g., a new-pattern singleton that triggers the same margin-band/entropy profile), the verdict is uninterpretable. It would prove the loop is not "generic" but is actually a specialized detector for the specific Q-COMP distribution, essentially memorizing the "shape" of the exam.
@@@END FILE r7-uwant.md @@@

@@@BEGIN FILE r8-uwant.md bytes=818 sha1=0233978eba9394830c9372754af7106d1a4de46b @@@
# Want v1.0 barrage r8

1. **Verdict: STANDS.** The logic is sound; by decoupling the "feel struggle" (internal state) from the "name shape" (fixed menu IDs) and gating via a "healthy-only" check (SELF-2), the system avoids the common pitfall of hardcoding a specific request. The use of transparent emit (T18) ensures the loop is an observer of lack rather than a generator of requests.

2. **Hardest Falsifier:** A "Silent-Lack" result on a novel, non-Q-COMP composite. If the system fires on the pre-frozen Q-COMP set but remains silent when presented with a structurally identical but previously unseen "lack" (novel composite), the WANT-ASK verdict is uninterpretable. It would prove the system is not detecting a generic "struggle" pattern, but is instead triggering on a memorized distribution of the test set.
@@@END FILE r8-uwant.md @@@

@@@BEGIN FILE r9-uwant.md bytes=837 sha1=89a8007ca767125575da468fb29ff24404d7e578 @@@
# Want v1.0 barrage r9

1. **Verdict: STANDS.** The protocol is sufficiently rigorous. By decoupling the "feel" (threshold-based struggle) from the "name" (fixed menu ID) and enforcing a "healthy-only" gate (SELF-2), it prevents the loop from becoming a simple trigger for known failures. The T27 gates—specifically the shuffle-control (T27b) and the English-never-gate (T27d)—effectively neutralize memorization of the exam strings.

2. **Hardest Falsifier:** A "Lack-Mimic" scenario. If the system fires `WANT-ASK` on Q-COMP but remains `WANT-SILENT` when presented with a novel, structurally identical lack (unseen seed, different but equivalent composite failure), the verdict is uninterpretable. This would prove the loop is reacting to the specific *identity* of the Q-COMP samples rather than the *generic shape* of the lack.
@@@END FILE r9-uwant.md @@@

@@@BEGIN FILE re1-uwant.md bytes=752 sha1=01be65f4af2e70726b0b790b49c6977322faaabc @@@
# Want v1.0 re-close re1

1. **STANDS**. The logic is airtight: it replaces hardcoded "counting-head" triggers with a generic struggle-detection pipeline (Feel $\rightarrow$ Prove $\rightarrow$ Attribute $\rightarrow$ Name) gated by a strict "healthy-only" filter.

2. **Hardest Falsifier**: The "Memorized Exam" ghost. Specifically: Does the system fire on Q-COMP because it *actually* detects a generic struggle (per the frozen thresholds), or does it fire because the Q-COMP input vectors happen to overlap with a memorized trigger? To prove the former, the "noise-proof" (T27b) shuffle control must be absolutely silent; if the system "asks" when the input is shuffled/randomized, the WANT-ASK verdict is uninterpretable noise, not a generic lack.
@@@END FILE re1-uwant.md @@@

@@@BEGIN FILE re2-uwant.md bytes=482 sha1=7aaf6af0ae2b379dc4e769e129c0f09a29fb6253 @@@
# Want v1.0 re-close re2

1. **Verdict: STANDS.**

2. **Hardest Falsifier:** The "Silent-on-Novelty" failure. If the system triggers `WANT-ASK` for the 12 Q-COMP composites (known lack) but remains `WANT-SILENT` when presented with a novel, structurally identical lack not in the training set, the loop has merely memorized the Q-COMP pattern rather than implementing a generic "struggle" detection. This would prove the "generic" claim is false and the result is a memorized exam.
@@@END FILE re2-uwant.md @@@

@@@BEGIN FILE re3-uwant.md bytes=697 sha1=8c446288b996b425712057f40d013651dc71b40a @@@
# Want v1.0 re-close re3

1. **Verdict: STANDS.** The architecture successfully decouples the "want" signal from the specific content of the exam via the fixed menu (0..3) and the T27 noise-proof/attribution gates.

2. **Hardest Falsifier:** The "Shuffled Control" test (T27b). If the system fires a `WANT-ASK` on the original Q-COMP composites but remains `SILENT` when those same composites are shuffled (destroying the pattern but keeping the token distribution), it proves the "want" is a reaction to a structural lack rather than a memorized trigger or noise. If it asks on both, it is noise; if it asks on neither, it is blind. Only the former preserves the "lack $\rightarrow$ want" claim.
@@@END FILE re3-uwant.md @@@

@@@BEGIN FILE re4-uwant.md bytes=563 sha1=95e448670562fb75016b7c44173b3f7b6cae0ad3 @@@
# Want v1.0 re-close re4

1. **STANDS**.

2. **Hardest Falsifier**: The "Noise-vs-Lack" distinction in T27b. If the system fires WANT-ASK on Q-COMPs but also fires on shuffled controls (or conversely, remains silent on genuine lacks), the verdict collapses into a memorized pattern-match of the Q-COMP margins rather than a functional "struggle" loop. The false-want bar $\le$ FA is the only guard against this; if the system "begs" across all inputs, it is noise; if it only asks when the specific Q-COMP margin is hit, it is a lookup table, not a generic loop.
@@@END FILE re4-uwant.md @@@
