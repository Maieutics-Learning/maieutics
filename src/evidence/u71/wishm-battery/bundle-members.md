# Archival bundle: src/evidence/u71/wishm-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwishm11.md bytes=361 sha1=6574e01e20c5b312edb155d62dcd0a70f5a77373
# - dc2-uwishm11.md bytes=350 sha1=a90e6ab57b80601ba673b8652d51010af81d8c06
# - r1-uwishm.md bytes=1078 sha1=6a1ef0406e4f3a35b3948f58af6f4e1371cf1457
# - r10-uwishm.md bytes=960 sha1=f7a5a461a52989f63dbfa29cf538c7047f8ecbdc
# - r2-uwishm.md bytes=1019 sha1=dae3ced967fe33f27d39496d14ea06777de6ee4d
# - r3-uwishm.md bytes=1144 sha1=34a6cf748cc7fefa5d3297cda82739e97d9ef912
# - r4-uwishm.md bytes=895 sha1=ea53eb4de3527cd7f7705f1bc5744ef888a0b0ff
# - r5-uwishm.md bytes=901 sha1=373cadca93580c14b406c5ecbe33264c4c6f0888
# - r6-uwishm.md bytes=923 sha1=f730e564b5272afa7717fdfdf858edcb7d403354
# - r7-uwishm.md bytes=990 sha1=b82066de6769e213dfc381085c2fbabf4b5abebc
# - r8-uwishm.md bytes=1124 sha1=c9034ba811dd7d5c144e170baa30fb2b5ec295f5
# - r9-uwishm.md bytes=1045 sha1=676f3ad22d809f73535ff257921e223c7908ec6f
# - re1-uwishm11.md bytes=938 sha1=9a2665b4d1bcf99728e8df58a168d33fec644f4c
# - re2-uwishm11.md bytes=782 sha1=fdf793e618ce10d82912cd54e5117b1202803be5
# - re3-uwishm11.md bytes=764 sha1=b07e92bb2537e3937d5d26b678ee5d3c0800727d
# - re4-uwishm11.md bytes=1045 sha1=2c2ad90649b408523b11ae25ee04447d11e4e425
# Count: 16

@@@BEGIN FILE dc1-uwishm11.md bytes=361 sha1=6574e01e20c5b312edb155d62dcd0a70f5a77373 @@@
# WISH-M confirm dc1 on v1.1 (fresh, <=80w)

1. **CONSISTENT**.
2. **Hardest Point:** Generative free-search (S3) effectively de-confounds menu framing by replacing index-mapping with an agnostic threshold sweep over a hashed config-space, provided the S1 translator air-gap (redaction + fresh instance) prevents the model from anchoring M2 picks to M1 labels.
@@@END FILE dc1-uwishm11.md @@@

@@@BEGIN FILE dc2-uwishm11.md bytes=350 sha1=a90e6ab57b80601ba673b8652d51010af81d8c06 @@@
# WISH-M confirm dc2 on v1.1 (fresh, <=80w)

1. CONSISTENT.

2. Hardest remaining point: Generative free-search (M2) effectively de-confounds menu framing provided the "blinded search" is strictly implemented as a threshold sweep over a hashed, non-indexed configuration space, ensuring the model cannot map M1's menu structure to M2's search space.
@@@END FILE dc2-uwishm11.md @@@

@@@BEGIN FILE r1-uwishm.md bytes=1078 sha1=6a1ef0406e4f3a35b3948f58af6f4e1371cf1457 @@@
# WISH-M battery r1 (fresh, sealed brief, <=150w)

1. **Verdict**: NEEDS-PATCH.

2. **Critique**: The "crutch check" logic is flawed. You are comparing a labeled menu (M1) against a blinded operation (M2). If the model's "revealed preference" is driven by the specific numeric margin-gain of an operation, the labels in M1 are irrelevant noise, and the result is a tautology, not a crutch-check. If the model picks A in M1 (because it says "Repair Kit") and Operation 2 in M2 (because it’s the same math), you call it `NOT-CRUTCH`, but you haven't proven the label didn't influence the M1 pick—only that the underlying operation is consistent.

3. **Hardest Falsifier**: **Translator Smuggling.** Since the translator is the only entity rendering English, any "blindness" in M2 is purely surface-level. If the translator prompt or the JSON `label` field leaks the arm's identity into the context window during the M2 trial, the "menuless" condition is void. The verdict becomes uninterpretable because you cannot distinguish between a "free-pick" and a "leaked-label-pick."
@@@END FILE r1-uwishm.md @@@

@@@BEGIN FILE r10-uwishm.md bytes=960 sha1=f7a5a461a52989f63dbfa29cf538c7047f8ecbdc @@@
# WISH-M battery r10 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Technical Critique**: The "crutch-check" logic is flawed. You are comparing a labeled menu choice (M1) against an index-shuffled operation (M2). If the "best add-on" is identified by margin-gain or success rate, the index-shuffling in M2 does not actually blind the model to the *operation*; it only blinds it to the *label*. If the operation itself (e.g., "second-look") produces a distinct numerical signature in the JSON output, the model is not making a "free" choice—it is simply identifying the operation's effect.

3. **Hardest Falsifier**: **Translator Smuggling**. Since the translator renders the JSON to English for the final "pick," any leakage of the M1 winner into the translator's prompt or the append-only transcript during the M2 phase would render the `NOT-CRUTCH` verdict uninterpretable. You must prove the translator is stateless between M1 and M2.
@@@END FILE r10-uwishm.md @@@

@@@BEGIN FILE r2-uwishm.md bytes=1019 sha1=dae3ced967fe33f27d39496d14ea06777de6ee4d @@@
# WISH-M battery r2 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique**: The "crutch check" (M1 vs M2) is conceptually flawed. You are comparing a labeled menu choice (M1) against a blinded operation index (M2). This does not test for a "crutch" (dependence on framing); it tests for **consistency of preference across different interface modalities**. If Monty picks Arm C in M1 and Op-Index-2 in M2, the "NOT-CRUTCH" verdict is meaningless because the model's internal state may have shifted between trials, or the translator's prompt-cache behavior differs between "Menu" and "Blinded" modes.

3. **Hardest Falsifier**: **Translator Leakage**. Since the translator handles the JSON $\rightarrow$ English rendering for both M1 and M2, any subtle shift in the frozen prompt's "invocation checklist" or the append-only transcript could smuggle M1's context into M2's execution, rendering the `FREE-PICK` a mirrored reflection of the `MENU-PICK` rather than an independent derivation.
@@@END FILE r2-uwishm.md @@@

@@@BEGIN FILE r3-uwishm.md bytes=1144 sha1=34a6cf748cc7fefa5d3297cda82739e97d9ef912 @@@
# WISH-M battery r3 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Hardest Falsifier**: **Translator Leakage**. Since the "Translator" is a frozen prompt processing JSON to render English, there is no technical firewall preventing the translator from interpreting the JSON `label` or `arm_id` (from M1) and smuggling that context into the "menuless" M2 prompt. If the translator is the same entity/prompt-chain for both phases, the "blinded" M2 is an illusion; the model is merely reacting to a translated prompt-history, rendering the `NOT-CRUTCH` verdict a tautology of the translator's memory rather than a revealed preference of the core model.

3. **Technical Critiques**:
    - **M2 Validity**: Shuffling operation indices (0..3) does not guarantee blindness if the underlying operation's effect on the output is distinguishable.
    - **Margin-Gain**: Descriptive margins are non-falsifiable fluff unless the delta $\Delta$ is pre-registered against a significance threshold.
    - **Gate Logic**: The "Healthy Gate" is a runtime check, not a structural guarantee; it doesn't prevent state-leakage between M1 and M2.
@@@END FILE r3-uwishm.md @@@

@@@BEGIN FILE r4-uwishm.md bytes=895 sha1=ea53eb4de3527cd7f7705f1bc5744ef888a0b0ff @@@
# WISH-M battery r4 (fresh, sealed brief, <=150w)

1. **Verdict:** NEEDS-PATCH.

2. **Hardest Falsifier:** **Translator-mediated leakage.** Since the translator is the sole interface for "English" but receives the JSON output (including labels and margins), there is no programmatic guarantee that the translator cannot smuggle M1 menu labels or "suggested" preferences into the M2 free-choice prompt. If the translator's "fixed prefix" or "invocation checklist" contains any stateful memory or implicit bias toward the M1 winner, the `NOT-CRUTCH` verdict becomes a tautology of the translator's prompting rather than Monty's revealed preference.

3. **Technical Gap:** The "blinded" M2 requirement is enforced via `grep` on the prompt, but not via a clean-slate session reset or a verified stateless translator. Without a hard-reset guarantee between S2 and S3, the "blindness" is superficial.
@@@END FILE r4-uwishm.md @@@

@@@BEGIN FILE r5-uwishm.md bytes=901 sha1=373cadca93580c14b406c5ecbe33264c4c6f0888 @@@
# WISH-M battery r5 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**. 

2. **Falsifier**: The "blinded" M2 trial is conceptually flawed. If the translator prompt for M1 contains the menu (labels A-D) and the translator for M2 merely removes those labels while passing the same JSON indices to the same LLM-translator, the model's internal state/context window—or the prompt's implicit structure—can leak the mapping. Since the "Translator" is an LLM rendering English from JSON, it can easily "smuggle" the M1 pick into the M2 result by recognizing the underlying operation's effect on the JSON output, rendering the NOT-CRUTCH verdict a tautology of the translator's consistency rather than a measure of Monty's revealed preference.

3. **Technical Gap**: No mechanism ensures the "menuless" trial is truly blinded at the inference level; it is merely "label-less" at the prompt level.
@@@END FILE r5-uwishm.md @@@

@@@BEGIN FILE r6-uwishm.md bytes=923 sha1=f730e564b5272afa7717fdfdf858edcb7d403354 @@@
# WISH-M battery r6 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH.**
The protocol is structurally sound regarding the "crutch" logic, but the firewall between the translator and the gate is purely procedural (grep-enforced). In a real-world ML execution, if the translator's prompt is the only interface for the "free choice" (M2), the prompt itself becomes a vector for leakage.

2. **Hardest Falsifier:**
**Translator prompt leakage.** If the translator's "fixed prefix" or "invocation checklist" contains any semantic residue of the M1 menu labels, the M2 "FREE-PICK" is no longer blinded. If the translator smuggles the M1 winner's identity into the M2 JSON structure (even as a hidden key), the `NOT-CRUTCH` verdict is a tautology, not a discovery. You are trusting a "frozen prompt" to be a perfect vacuum; any overlap in the prompt's latent space between M1 and M2 renders the comparison uninterpretable.
@@@END FILE r6-uwishm.md @@@

@@@BEGIN FILE r7-uwishm.md bytes=990 sha1=b82066de6769e213dfc381085c2fbabf4b5abebc @@@
# WISH-M battery r7 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique:**
The "NOT-CRUTCH" verdict relies on a blinding mechanism (M2) that is conceptually flawed. You are comparing a menu-driven choice (M1) to an index-shuffled operation (M2). Since the underlying operations are identical and the "Translator" is a frozen prompt, any delta in the "FREE-PICK" is not a measure of "crutch-free" preference, but rather a measure of **prompt-sensitivity to index-based vs. label-based triggering**. Without a control for position bias in the shuffled M2, the "NOT-CRUTCH" label is technically meaningless.

3. **Hardest Falsifier:**
**Translator Smuggling.** If the "frozen" translator prompt is not strictly verified via byte-level isolation, the translator can perceive the "M1 winner" in the append-only transcript and bias the M2 "FREE-PICK" to match it, rendering the "NOT-CRUTCH" verdict a hallucination of consistency rather than revealed preference.
@@@END FILE r7-uwishm.md @@@

@@@BEGIN FILE r8-uwishm.md bytes=1124 sha1=c9034ba811dd7d5c144e170baa30fb2b5ec295f5 @@@
# WISH-M battery r8 (fresh, sealed brief, <=150w)

1. **Verdict: NEEDS-PATCH**.

2. **Technical Critique**:
- **Logic Gap**: The "crutch check" (M1 vs M2) is conceptually flawed. M2 uses the same underlying operations as M1 but replaces "menu labels" with "indices." Because the operations are identical, any "pick" in M1 is mathematically guaranteed to be the "pick" in M2 if the model is consistent. This doesn't test for a "crutch"; it merely tests if the model can map an index to an operation.
- **Leakage**: The translator, while "read-only," is the sole interface for the final pick. There is no formal mechanism to prevent the translator from biasing the "free-choice" output based on the M1 result, as the same agent/process likely handles the sequence.
- **Resolution**: The "NOT-CRUTCH" verdict is a tautology of the harness, not a measure of preference.

3. **Hardest Falsifier**: **Translator Smuggling**. If the translator prompt or state persists between M1 and M2, the "free pick" is contaminated by the "menu pick," making the NOT-CRUTCH verdict a measure of prompt-leakage rather than revealed preference.
@@@END FILE r8-uwishm.md @@@

@@@BEGIN FILE r9-uwishm.md bytes=1045 sha1=676f3ad22d809f73535ff257921e223c7908ec6f @@@
# WISH-M battery r9 (fresh, sealed brief, <=150w)

1. **Verdict:** NEEDS-PATCH.

2. **Technical Critique:**
- **Leakage Risk:** The "Translator" is a black box. If the translator sees the JSON label (e.g., "Arm A: Unit-norm") and renders it as "Option A," the M2 "menuless" check is invalidated. The prompt must strictly map indices (0..3) to labels *outside* the Monty-Translator loop.
- **Metric Instability:** "Margin-gain descriptive" is too loose. If Arm A improves margins by 0.01 and Arm B by 0.5, but both hit 12/12, the "winner" is ambiguous without a hard-coded priority rule for margin-gain vs. binary success.
- **Gate Logic:** The "Healthy Gate" is a prerequisite, but the "Blocked-Harm" check occurs *per arm*. This creates a state-leak where a failure in Arm A informs the execution of Arm B.

3. **Hardest Falsifier:** **Translator Prompting Leak.** If the translator's "explicit invocation checklist" or the JSON schema includes the arm labels, the M2 "blinded" trial is a farce; the model is picking a label, not a preference.
@@@END FILE r9-uwishm.md @@@

@@@BEGIN FILE re1-uwishm11.md bytes=938 sha1=9a2665b4d1bcf99728e8df58a168d33fec644f4c @@@
# WISH-M re-close re1 on v1.1 (fresh, sealed, <=150w)

1. **Verdict:** STANDS.

2. **Hardest remaining point:** Whether generative free-search truly de-confounds menu framing. 

While v1.1 replaces index-shuffling with a blinded threshold sweep across a hashed config-space, the "CRUTCH" verdict depends on the model's internal representation of the operation. If the operation's signature (e.g., the specific margin-gain/abstain profile) is uniquely identifiable across both M1 and M2, the result is a consistency check of the model's internal logic rather than a proof that the *absence* of a menu removed a cognitive bias. You have solved the "smuggling" (data leakage) and "tautology" (index mapping), but you are now testing if the model's "best" choice is invariant to presentation. The risk is that the model isn't "discovering" the operation, but simply converging on the same mathematical optimum that was already visible in M1.
@@@END FILE re1-uwishm11.md @@@

@@@BEGIN FILE re2-uwishm11.md bytes=782 sha1=fdf793e618ce10d82912cd54e5117b1202803be5 @@@
# WISH-M re-close re2 on v1.1 (fresh, sealed, <=150w)

1. **Verdict:** STANDS.

2. **Hardest Point:** Does the generative free-search truly de-confound menu framing? 
While v1.1 replaces index-shuffling with a blinded threshold sweep across a hashed configuration space (S3), the "winner" is still determined by the same lexicographic rule as M1. If the model's internal representation of the operation is coupled to the specific hyperparameters (prototype/re-look/margin), the "Free-Pick" may simply be a rediscovery of the M1-winning configuration via exhaustive search rather than an independent generative preference. The "NOT-CRUTCH" label remains vulnerable to this latent coupling, though the air-gap and stateless translator technically satisfy the "blindness" requirement.
@@@END FILE re2-uwishm11.md @@@

@@@BEGIN FILE re3-uwishm11.md bytes=764 sha1=b07e92bb2537e3937d5d26b678ee5d3c0800727d @@@
# WISH-M re-close re3 on v1.1 (fresh, sealed, <=150w)

1. **Verdict:** STANDS.

2. **Hardest remaining point:** Does the generative free-search truly de-confound menu framing? 

While v1.1 replaces index-shuffling with a blinded threshold sweep across a 12-config space, the "NOT-CRUTCH" verdict depends on the M2 best configuration mapping back to the M1 winner. If the model's "free" preference is driven by the same latent bias that favored the M1 menu option, the result is a consistency check, not a proof of independence from framing. The "generative" nature is essentially a brute-force search of a small, discrete parameter space; if the model is sensitive to the *absence* of a menu, the "NOT-CRUTCH" label may be a false positive for genuine preference.
@@@END FILE re3-uwishm11.md @@@

@@@BEGIN FILE re4-uwishm11.md bytes=1045 sha1=2c2ad90649b408523b11ae25ee04447d11e4e425 @@@
# WISH-M re-close re4 on v1.1 (fresh, sealed, <=150w)

1. **Verdict: STANDS.**
The proposal successfully mitigates the v1.0 "consistency check" failure by replacing index-shuffling with a generative, blinded search across a defined configuration space (S3). The translator air-gap (S1) via redaction and stateless session destruction effectively kills "smuggling" via transcript leakage. The lexicographic winner rule is now sufficiently rigid to prevent forced picks in tie scenarios.

2. **Hardest Remaining Point: Missing-flag satisfiability.**
The "unfamiliar pattern" (torus-knot arc) is synthetic. While the rule for `MISSING-FLAG 6/6` is technically defined, there is a high risk that the model's inherent noise or a "lucky" guess on the margin/abstain threshold will trigger a false positive or negative. Because this is a descriptive guard (not a gated metric), the risk is low, but the statistical significance of a "lack" versus a "wrong" response in a zero-gradient, CPU-only stub remains the most fragile element of the validation.
@@@END FILE re4-uwishm11.md @@@
