# Archival bundle: src/evidence/u70/f16-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-consistency.md bytes=761 sha1=a8f1f3a89b98741b4ae36b472df318dc9ce8df9a
# - dc2-close.md bytes=918 sha1=533a006c77730c17d713aa3cc11fc430583c272a
# - index.json bytes=483 sha1=d16ed160ec39360ca9aa4e87f5e1c5ff7c3b41a3
# - r1-isolation.md bytes=1135 sha1=2baa121332282732f8dc7523c2186b7a64dae889
# - r10-ledger.md bytes=1045 sha1=3b443086ed95210fc6947dd2e645090ed3b64db9
# - r2-interaction.md bytes=967 sha1=43f0038d7177d122f00f079832d97ff1040dcea3
# - r3-evalbound.md bytes=1066 sha1=41f7d1249dc6dd5c70c7f389feade202cd0409c0
# - r4-unfamiliar.md bytes=1195 sha1=25aada86e7c3b12b0e0c6e303462f1b1b08aa484
# - r5-ablation.md bytes=1002 sha1=9c7663efcfc61dda81ceba1593c49154d0aedc76
# - r6-calibtrace.md bytes=833 sha1=1580fddeddc4e3a8c9d2a855a6cf8f07f86ced54
# - r7-steps.md bytes=1066 sha1=4c54425e0be08666c5fdee811d179c421c2f91d5
# - r8-bars.md bytes=1120 sha1=ed21c75d16d2b45bc9d93563cf7e2fdb05bd88f5
# - r9-confound.md bytes=890 sha1=8a0279244c48d830766fdd860ff438bfc9eb0303
# - re1-ordering.md bytes=958 sha1=383edea34e772872cb0c8dc75deac91ec8b9c393
# - re2-symext.md bytes=1113 sha1=ba6c50e7b1732b5d9e27ce4b92bd932bf7524bf4
# - re3-firewall.md bytes=1078 sha1=5a717c86f1c6af19122b6e957325bb0684ccf187
# - re4-implementability.md bytes=1261 sha1=ad47e1808e88dd9680a2ba0d3b758cd75dab6e88
# Count: 17

@@@BEGIN FILE dc1-consistency.md bytes=761 sha1=a8f1f3a89b98741b4ae36b472df318dc9ce8df9a @@@
# F16 v1.2 confirm dc1 (CONSISTENT)

**Verdict: CONSISTENT**

1. **Hardening (re4):** G4 (RNG index/fan/scale logging) and T10e (pre/post-extra weight hash parity) provide sufficient mechanistic verification of "eval-only" and "isolation" without expanding the training scope or altering the baseline.
2. **Symext Rejection (re2):** Rejection is correct. Zero-padding as an initialization bias is a structural change; treating it as a neutral extension is mathematically unsound.
3. **Forced Patches:** None. The v1.2 micro-patches are checkable assertions, not design changes.
4. **Scope:** Training arms (A0, A1, A2, B) are isolated. Eval-only extras are bounded to frozen weights. Oracle disjointness (seeds 2000+) is pre-registered.

**Battery may close.**
@@@END FILE dc1-consistency.md @@@

@@@BEGIN FILE dc2-close.md bytes=918 sha1=533a006c77730c17d713aa3cc11fc430583c272a @@@
# F16 v1.2 confirm dc2 (CONSISTENT)

**Verdict: CONSISTENT (battery may close)**

1. **Enforceability:** v1.2 is a closed-loop specification. The "smoke" phase (T10a-f) acts as a hard gate for structural integrity (flag isolation, step-count, weight-hash stability) before any metrics are recorded.
2. **Isolation:** The "Four Arm" design (A0, A1, A2, B) prevents scope creep. Attribution is preserved via separate arms; interaction is captured via the folded arm (B), but explicitly relegated to a "descriptive" readout, preventing verdict contamination.
3. **Verification:** The use of `u70nF14ConfigSpec()` as the A0 baseline and the requirement for identical step counts (200/1200) across all arms ensures physical plausibility.
4. **Extras:** Unfamiliar/ablation/calibration metrics are strictly read-only on frozen weights (T10e), ensuring they remain descriptive and cannot shift the primary F14-verbatim bars.
@@@END FILE dc2-close.md @@@

@@@BEGIN FILE index.json bytes=483 sha1=d16ed160ec39360ca9aa4e87f5e1c5ff7c3b41a3 @@@
{"battery":"F16 v1.0->v1.1->v1.2","barrage":{"n":10,"stands":6,"needsPatch":4},"reclose":{"n":4,"stands":2,"needsPatch":2},"confirm":{"n":2,"consistent":2},"standing":"CLOSED STANDS v1.2","files":["r1-isolation.md","r2-interaction.md","r3-evalbound.md","r4-unfamiliar.md","r5-ablation.md","r6-calibtrace.md","r7-steps.md","r8-bars.md","r9-confound.md","r10-ledger.md","re1-ordering.md","re2-symext.md","re3-firewall.md","re4-implementability.md","dc1-consistency.md","dc2-close.md"]}
@@@END FILE index.json @@@

@@@BEGIN FILE r1-isolation.md bytes=1135 sha1=2baa121332282732f8dc7523c2186b7a64dae889 @@@
# F16 v1.0 barrage r1 — isolation (STANDS)

1. **Verdict: STANDS.**

The protocol successfully isolates the causal variables (ZREC, H128) while capturing non-linear interactions via the folded arm (B).

2. **Analysis:**
- **Isolation:** Arms A1 and A2 are strictly single-variable changes relative to A0 (F14-exact).
- **Symmetry:** Step-counts, epochs, and initialization sources are locked across all arms, preventing temporal or stochastic leakage.
- **Interaction:** Arm B captures synergy/interference without polluting the attribution of A1/A2, as the interaction readout is strictly descriptive and decoupled from the binaryH-Generalizes/Train-Repaired verdicts.
- **Scope:** Eval-only extras (unfamiliar/ablation) are correctly bounded to frozen weights, ensuring no "stealth training" occurs during diagnostic probes.

3. **Hardest Falsifier:**
**T10b (Step-Count Variance).** If any seed in any arm deviates from 200 epochs/1200 chunks, the isolation is void. A single "convergence-based" early stop in Arm B would smuggle a training-duration variable into the interaction analysis, invalidating the "composition" premise.
@@@END FILE r1-isolation.md @@@

@@@BEGIN FILE r10-ledger.md bytes=1045 sha1=3b443086ed95210fc6947dd2e645090ed3b64db9 @@@
# F16 v1.0 barrage r10 — ledger (STANDS)

1. **Verdict: STANDS.**
The composition successfully isolates attribution (A1, A2) while capturing non-linear interactions (B) without scope creep. The "eval-only" restriction on extras (A0, B) using weight-hash verification prevents training-phase contamination.

2. **Hardest Falsifier: T10b (Step-Count Determinism).**
Because the "folded" arm (B) involves two architectural changes (z-recurrence + H128), any implicit change in compute overhead or gradient stepping—even by a single batch—would break the "identical steps" requirement. If B shows improvement, but T10b reveals a discrepancy in chunk passes or optimizer steps compared to A1/A2, the "synergy" claim is falsified as a confounding variable of compute/duration.

3. **Technical Note:** The reuse of F13/F14 bars for the "unfamiliar" distribution is valid only because it's labeled descriptive; since the oracle is different (d-u70-oracle-f16-unfam.json), the resulting "GENERALIZES" tag is a relative metric, not an absolute one.
@@@END FILE r10-ledger.md @@@

@@@BEGIN FILE r2-interaction.md bytes=967 sha1=43f0038d7177d122f00f079832d97ff1040dcea3 @@@
# F16 v1.0 barrage r2 — interaction (STANDS)

1. **Verdict: STANDS.**

The "folded-arm firewall" is logically sound. By anchoring the verdict to absolute F14 bars and treating the B-arm interaction (synergy/interference) as strictly descriptive, you prevent "result leakage." The separate arms (A1, A2) are judged in isolation; the combined arm (B) is judged in isolation. The delta (B - A_n) is a metadata layer that cannot retroactively alter a pass/fail status.

2. **Hardest Falsifier:**
**Cross-Arm Variance Contamination.** Since you are using 20 seeds across 4 arms, the only way this fails is if the "descriptive" interaction is used to justify a *post-hoc* adjustment of the A1/A2 bars (e.g., "A1 failed, but since B showed synergy, A1 is actually a partial success").

**The Test:** A blind audit of the verdict assignments *before* the interaction table is generated. If the verdict for A1 changes after seeing the result of B, the firewall is breached.
@@@END FILE r2-interaction.md @@@

@@@BEGIN FILE r3-evalbound.md bytes=1066 sha1=41f7d1249dc6dd5c70c7f389feade202cd0409c0 @@@
# F16 v1.0 barrage r3 — evalbound (STANDS)

1. **Verdict**: STANDS.

2. **Technical Justification**: The protocol successfully isolates attribution via a 4-arm training matrix (Anchor, A1, A2, B-Combined) while preventing "scope creep" by restricting complex evaluations (unfamiliar distribution, ablations) to frozen weights of A0 and B. The T10e hash-proof is the critical mechanism here; by asserting weight-identity before and after ablation/unfamiliar runs, it mathematically precludes training-time leakage or "smuggling" of results into the attribution phase. The use of a separate, pre-registered oracle for the unfamiliar distribution prevents ceiling-contamination with the held-out set.

3. **Hardest Falsifier**: **T10b (Step-Count Rigidity)**. If any training arm exhibits a variance in optimizer steps or chunk passes (e.g., due to a silent crash, skip, or dynamic scheduling), the entire wave is BROKEN. This is the single point of failure that prevents the "distribution is not the fix" claim from being undermined by accidental compute-imbalance.
@@@END FILE r3-evalbound.md @@@

@@@BEGIN FILE r4-unfamiliar.md bytes=1195 sha1=25aada86e7c3b12b0e0c6e303462f1b1b08aa484 @@@
# F16 v1.0 barrage r4 — unfamiliar (NEEDS-PATCH)

1. **Verdict: NEEDS-PATCH.**
2. **Hardest Falsifier:** The "Unfamiliar" distribution oracle.
3. **Technical Critique:**
    - **Distribution Leak:** You define the unfamiliar distribution as U(s)=2000+s, which is spatially disjoint from training (0..39 and 1000..1159). However, you fail to specify if the *timing-unfamiliar* nature is purely a shift in s (scalar offset) or a change in the stochastic process of s itself. If it is a simple linear shift, the model may simply extrapolate the s trend, rendering the "unfamiliar" label a trivial shift rather than a distribution test.
    - **Oracle Validity:** You provide a 20-row oracle for seeds 2000..2019. This is a statistically insignificant sample size to establish a "ceiling" for a distribution intended to test generalization.
    - **Symmetry:** The "B-COMB" arm introduces two variables (ZREC + H128). Without a 2x2 factorial design (including a "neither" and "each" arm), the "interaction readout" is purely anecdotal, not statistical.

**Patch required:** Define the exact mathematical transformation of s for the unfamiliar set to prove it isn't a trivial linear extrapolation.
@@@END FILE r4-unfamiliar.md @@@

@@@BEGIN FILE r5-ablation.md bytes=1002 sha1=9c7663efcfc61dda81ceba1593c49154d0aedc76 @@@
# F16 v1.0 barrage r5 — ablation (NEEDS-PATCH)

1. **Verdict: NEEDS-PATCH.**

2. **Critique:** The "read-only" claim for ablations (z-zero/h-cut) is logically sound via weight-hash verification (T10e), but the "causal meaning" objective is under-specified. You are treating these as descriptive readouts, yet the premise asks if they "separate h-locus vs z-locus." Without a pre-registered quantitative delta (e.g., Delta_clean-zzero > tau), the "discovery" of a locus is merely qualitative storytelling, not a technical proof.

3. **Hardest Falsifier:** **The Cross-Arm Leak.** Since A1 (z-recurrence) and A2 (GRU-128) are tested against A0 (F14-base), any "synergy" found in arm B (Combined) is confounded if the "unfamiliar-context" eval (which is only run on A0 and B) reveals that the model's ability to generalize to unfamiliar timing is tied to capacity (H128) rather than wiring (z-recurrence). If B generalizes but A2 (capacity only) also generalizes, the "z-recurrence" claim is falsified.
@@@END FILE r5-ablation.md @@@

@@@BEGIN FILE r6-calibtrace.md bytes=833 sha1=1580fddeddc4e3a8c9d2a855a6cf8f07f86ced54 @@@
# F16 v1.0 barrage r6 — calibtrace (STANDS)

1. **Verdict: STANDS.**
The composition successfully isolates attribution (A1, A2) and interaction (B) without scope creep. The use of a "folded" arm for emergence, paired with frozen-weight evaluations for ablations/unfamiliar distributions, prevents the training of the "extra" variables from contaminating the core verdict.

2. **Hardest Falsifier: T10b/T10c (Step-Count & Determinism).**
The entire validity of the "separate attribution" claim rests on the assumption that A0, A1, A2, B are identical in every dimension except the flagged flags. If the optimizer step count deviates by +-1 or the weight-hash of A0 diverges from the F14 baseline, the "single-variable" claim is falsified. Any drift in A0 renders the comparative deltas between A1, A2, B mathematically meaningless.
@@@END FILE r6-calibtrace.md @@@

@@@BEGIN FILE r7-steps.md bytes=1066 sha1=4c54425e0be08666c5fdee811d179c421c2f91d5 @@@
# F16 v1.0 barrage r7 — steps (NEEDS-PATCH)

1. **Verdict:** NEEDS-PATCH.

2. **Critique:** The isolation mechanism is logically sound but computationally fragile. While T10b/c attempt to enforce determinism and step-counts, the "folded" arm (B) introduces a capacity/wiring confound that is only descriptively handled. You are claiming "one-change attribution" while simultaneously running a combined arm that lacks a proper ablation baseline *during training* (only during eval). If B outperforms A1/A2, you cannot distinguish between additive linear gains and non-linear synergy without a training-time ablation of the interaction term.

3. **Hardest Falsifier:** **The Seed-Cross Hash.**
Since A2 (GRU-128) requires "fresh draws" from the same initBase, you must provide a bit-identical mapping of where A0's weights reside within A2's expanded matrix. If you cannot prove the A0-submatrix in A2 is bit-identical to the standalone A0 weights across all 20 seeds, your "single change" is actually a "global weight redistribution," invalidating the attribution.
@@@END FILE r7-steps.md @@@

@@@BEGIN FILE r8-bars.md bytes=1120 sha1=ed21c75d16d2b45bc9d93563cf7e2fdb05bd88f5 @@@
# F16 v1.0 barrage r8 — bars (STANDS)

1. **Verdict:** STANDS.

2. **Analysis:**
The design successfully isolates causal variables (A1, A2) while accounting for non-linear interaction via the B-COMB folded arm. The "Firewall" is robust: it prohibits cross-arm deltas or descriptive results (unfamiliar/ablation/calibration) from leaking into the binary verdict gates.

Physical and spatial validity is maintained via the T10-f (retention) and T10e (weight-hash) checks, ensuring that "read-only" ablations do not mutate the model state. The use of a disjoint unfamiliar oracle (seeds 2000..2019) prevents data leakage between the held-out and unfamiliar distributions. The step-count (T10b) and config-spec (T10a) constraints enforce a strict replication of the F14 baseline, preventing "stealth" hyperparameter tuning.

3. **Hardest Falsifier:**
A "Pass" on T10e (weight hash identity) that nonetheless shows a delta in z-zero ablation performance. This would prove a leak in the "read-only" implementation (e.g., a hidden state update during evaluation), invalidating the claim that evaluations are non-destructive.
@@@END FILE r8-bars.md @@@

@@@BEGIN FILE r9-confound.md bytes=890 sha1=8a0279244c48d830766fdd860ff438bfc9eb0303 @@@
# F16 v1.0 barrage r9 — confound (NEEDS-PATCH)

1. **Verdict: NEEDS-PATCH.**
2. **Critical Failure:** The premise for A2 (GRU-128) and B-COMB (Folded) relies on "regrowth from the same bases... NOT same births." This is a fundamental capacity confound. By using different weight initializations for the widened columns (even with the same RNG stream), you introduce a variance shift that is indistinguishable from a capacity gain. You cannot claim to isolate "wiring" vs "capacity" if the weight distribution of the 128-unit layer is not a strict superset of the 64-unit layer's initialization.
3. **Hardest Falsifier:** **Symmetry-Break Test.** Initialize a GRU-64 and GRU-128 using the exact same seed; the first 64 units of the GRU-128 must be bit-identical to the GRU-64. If the "regrowth" process disrupts this identity, the A2/B-COMB results are noise, not capacity/wiring signals.
@@@END FILE r9-confound.md @@@

@@@BEGIN FILE re1-ordering.md bytes=958 sha1=383edea34e772872cb0c8dc75deac91ec8b9c393 @@@
# F16 v1.1 re-close re1 (STANDS)

1. **Verdict: STANDS.**
2. **Analysis:**
    - **G1 (Ordering):** Properly isolates training arm verdicts from interaction analysis. Prevents "result-driven" verdict shifting.
    - **G2 (Unfamiliar Math):** Correctly defines unfamiliarity as a generator-parameter shift (timing/distribution) rather than a seed-shuffle. Use of a disjoint seed range (2000+) and a dedicated oracle prevents ceiling-leakage between held and unfamiliar sets.
    - **G3 (Init Logging):** Explicitly acknowledges that H128 cannot be bit-identical to H64 due to structural scale differences. Logging fan/scale/first-draw provides sufficient transparency for procedure-identity without claiming impossible bit-parity.
3. **Scope Check:** No smuggling of design, bars, or compute. Training arms are strictly limited to A0, A1, A2, and B-COMB. Eval extras are read-only on frozen weights. T10 provides necessary hard-stops for execution integrity.
@@@END FILE re1-ordering.md @@@

@@@BEGIN FILE re2-symext.md bytes=1113 sha1=ba6c50e7b1732b5d9e27ce4b92bd932bf7524bf4 @@@
# F16 v1.1 re-close re2 (NEEDS-PATCH — symmetric extension demand)

1. **Verdict: NEEDS-PATCH.**
2. **Blocking flaw:** The "Procedure-Identity" gloss (G3) admits a critical failure in the A2 (GRU-128) and B (Combined) arms. By stating they are "NOT bit-identical" to the baseline (H64) because they are "fresh draws" from the same RNG base, you have introduced a confounding variable: **Initialization Variance**.
3. **Technical failure:** To isolate the effect of capacity (H128) vs. wiring (ZREC), the weights must be derived from a deterministic mapping (e.g., padding the H64 tensor with zeros or specific constants) rather than fresh stochastic draws. As currently designed, any delta in A2 or B cannot be uniquely attributed to architecture; it is entangled with the specific random seed's interaction with the larger weight matrix.
4. **Cheapest forced patch:** Implement **Symmetric Extension** for H128. Define W_128 as [W_64 | constant/zero] or a deterministic expansion of the F14 seed. This ensures the 64-unit subspace is identical across arms, isolating the "extra" capacity as the sole variable.
@@@END FILE re2-symext.md @@@

@@@BEGIN FILE re3-firewall.md bytes=1078 sha1=5a717c86f1c6af19122b6e957325bb0684ccf187 @@@
# F16 v1.1 re-close re3 (STANDS)

1. **Verdict: STANDS.**
2. **Firewall Analysis:** The "G1 ordering" gloss effectively decouples the interaction readout from the individual arm verdicts. By mandating that absolute bars are applied *before* the combined-vs-separates delta is computed, the interaction table is rendered a post-hoc descriptive artifact. It cannot retroactively shift a TRAIN-REGRESSED or HELDOUT-DEGRADES status.
3. **HALT Table:** Exhaustive. T10 (a-f) covers the critical failure modes: flag leakage, step-count drift, non-determinism, oracle disjointness, and weight-hash stability for ablations.
4. **Technical Validity:**
    - **Unfamiliarity:** Correctly isolated via generator-parameter shifts and a dedicated oracle (d-u70-oracle-f16-unfam.json), preventing ceiling contamination.
    - **Initialization:** Acknowledging non-bit-identity for H128 while maintaining formulaic consistency (sqrt(1/fan)) is physically plausible.
    - **Ablations:** Read-only status is enforced by T10e hash-checks, preventing "leakage" of ablation results into training.
@@@END FILE re3-firewall.md @@@

@@@BEGIN FILE re4-implementability.md bytes=1261 sha1=ad47e1808e88dd9680a2ba0d3b758cd75dab6e88 @@@
# F16 v1.1 re-close re4 (NEEDS-PATCH — implementability)

**Verdict: NEEDS-PATCH**

**Blocking Issues:**
1. **Non-Enforceable "Procedure-Identity":** G3 and Section 6(c) claim "same inits" via RNG seeds (90000+s), but explicitly state H128 is "NOT bit-identical" to H64. A reviewer cannot verify "procedure-identity" via driver logs if the resulting weight hashes are expected to differ. This is an assertion, not a checkable constraint.
2. **Unfamiliar Oracle Dependency:** The "unfamiliar-context" eval relies on a new oracle (d-u70-oracle-f16-unfam.json). The proposal does not specify the verification method for this oracle's ground truth, making the UNFAM-GENERALIZES verdict uncheckable by an external reviewer.
3. **Ablation Proof Gap:** T10e asserts weight hashes are identical pre/post ablation. However, "z-zero" and "h-cut" are described as "read-only branches." If these are implemented as runtime masks/overrides rather than weight modifications, the hash check is trivial/redundant and does not prove the weights remained frozen.

**Implementability:**
- **Enforceable:** Flag isolation (grep), per-arm config specs, T10b (step-count), T10f (retention).
- **Non-Enforceable:** G3 "procedure-identity" (since bit-identity is explicitly waived).
@@@END FILE re4-implementability.md @@@
