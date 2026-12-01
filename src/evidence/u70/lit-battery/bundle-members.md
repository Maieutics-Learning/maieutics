# Archival bundle: src/evidence/u70/lit-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - index.json bytes=3646 sha1=2427176c00b0667d4de579e425511b34917831a2
# - r1-bio-fidelity.md bytes=773 sha1=c02f45877f9e0f4d251c74c06e4cbc966b15b8dc
# - r10-internal-coherence.md bytes=911 sha1=16f5ee36b950a1367eb9cbfd2d54c94d73576faa
# - r2-ML-architecture.md bytes=931 sha1=493733fed0e111fb5c641a4c9dac2dd94d9ab9f9
# - r3-memory-systems.md bytes=920 sha1=cc617062c56304e745b310fbbeb5d3d487bd9f1b
# - r4-experimental-design.md bytes=896 sha1=bfb635bca3b20af57de8e980cedcb3bc8a9d8d22
# - r5-statistics-metrology.md bytes=794 sha1=145abcedd0a5a42bb953c5325ee8bd9e24485b3d
# - r6-causality-integration.md bytes=909 sha1=413ca2e5701eeffc5460413e51053705a1e3f400
# - r7-scope-thresholds.md bytes=752 sha1=075ef30d153f7b60e3495ed93859b72c7f1df064
# - r8-simpler-explanations.md bytes=925 sha1=f52a3b452efd2ea324b5a598eeec6dfd565f850b
# - r9-missing-literature.md bytes=946 sha1=5678f55c2f7056d2d017c3a48ea4afe824f76915
# Count: 11

@@@BEGIN FILE index.json bytes=3646 sha1=2427176c00b0667d4de579e425511b34917831a2 @@@
[{"i":1,"disc":"bio-fidelity","chars":735,"preview":"1. Overclaimed: B4 (Zheng et al. 2024). The jump from PFC-MD Hebbian plasticity to \"CUSUM/studentized shifts\" is a category error. B4 describes rapid associative mapping, not the formal statistical change-point detection (CUSUM) implied in the U70 F1 fast-statistic direction. \n\n2. Downgrade trigger:"},{"i":2,"disc":"ML-architecture","chars":890,"preview":"1. Most overclaimed: A1-adopt-(b) regarding \"dynamics-vs-representation KL separation.\" The claim that this specific structural split licenses \"predictability pressure without collapse\" in the U70 context is an over-extrapolation. DreamerV3's KL balancing prevents posterior collapse in a generative "},{"i":3,"disc":"memory-systems","chars":878,"preview":"1. Most overclaimed: A2 (Memora) and A3 (Hindsight). The draft adopts \"retrieval-with-termination\" and \"confidence-scored beliefs\" as architectural patterns, but these are LLM-scale RAG/graph orchestrations, not latent-state memory systems. They do not validate the U70 POMDP requirement for calibrat"},{"i":4,"disc":"experimental-design","chars":851,"preview":"1. Overclaim: B2. The claim that U70's switch-detection metrics (delay, FA, grace period) are a \"correct operationalization\" of hidden-state inference is an overreach. B2 (Sanders et al.) provides a theoretical framework for remapping, but it does not validate a specific set of hyperparameters (e.g."},{"i":5,"disc":"statistics/metrology","chars":748,"preview":"1. Overclaimed: B2's operationalization of \"what counts as a change.\" Mapping hippocampal remapping (a biological process) to specific U70 metrics (delay median 2, FA 0.7/100) is a category error. The metrics describe *performance* of a detector, not the *mechanism* of inference.\n\n2. Kill-shot: A co"},{"i":6,"disc":"causality/integration","chars":862,"preview":"1. Overclaimed: B2-Causal upgrade. Attributing \"causal necessity\" for hidden-state inference in U70 based on Mishchanchuk et al. (2024) is a category error. The paper establishes a biological requirement in mice; it does not validate the architectural sufficiency or the \"correctness\" of U70's operat"},{"i":7,"disc":"scope/thresholds","chars":710,"preview":"1. Overclaimed: B2's \"operationalization.\" The jump from \"hidden-state inference\" (theory) to \"10-trial grace + FA separation\" (specific metric) is an unsupported leap. No verified source provides the mathematical or empirical basis for these exact thresholds; they are arbitrary U70 hyperparameters "},{"i":8,"disc":"simpler-explanations","chars":879,"preview":"1. Overclaimed: B2 (Remapping as hidden-state inference). The \"lesson\" that U70's switch-detection metrics (delay, FA, grace) are the \"correct operationalization\" of hidden-state inference is an overreach. B2 provides a theoretical framework for *what* is happening, but it does not validate the *met"},{"i":9,"disc":"missing-literature","chars":902,"preview":"1. **Overclaimed:** A1-adopt-(b) [Dynamics-vs-representation KL separation]. The draft claims this pattern provides \"predictability pressure without collapse,\" but it fails to acknowledge that in POMDP-style context inference, this specific separation often leads to \"posterior collapse\" where the la"},{"i":10,"disc":"internal-coherence","chars":864,"preview":"1. **Overclaimed Lesson:** A2 (Memora) \"Adopt as pattern: retrieval-with-termination ≈ detection with FA control.\" \n2. **Critique:** This is a categorical leap. Memora's policy-guided retrieval is an efficiency/accuracy trade-off for LLM memory access. U70's False Alarm (FA) control is a signal-dete"}]
@@@END FILE index.json @@@

@@@BEGIN FILE r1-bio-fidelity.md bytes=773 sha1=c02f45877f9e0f4d251c74c06e4cbc966b15b8dc @@@
# Lit-lessons scout 1 (bio-fidelity)

1. Overclaimed: B4 (Zheng et al. 2024). The jump from PFC-MD Hebbian plasticity to "CUSUM/studentized shifts" is a category error. B4 describes rapid associative mapping, not the formal statistical change-point detection (CUSUM) implied in the U70 F1 fast-statistic direction. 

2. Downgrade trigger: Compare the "rapid online context inference" in B4 (associative weight updates) against the mathematical definition of a CUSUM detector (cumulative sum of deviations from a mean). A simple check of the B4 methods section will show no implementation of sequential analysis or cumulative-sum statistics; it is Hebbian learning, not a formal statistical test. B4 supports "fast learning," but it does not license "CUSUM-style detection."
@@@END FILE r1-bio-fidelity.md @@@

@@@BEGIN FILE r10-internal-coherence.md bytes=911 sha1=16f5ee36b950a1367eb9cbfd2d54c94d73576faa @@@
# Lit-lessons scout 10 (internal-coherence)

1. **Overclaimed Lesson:** A2 (Memora) "Adopt as pattern: retrieval-with-termination ≈ detection with FA control." 
2. **Critique:** This is a categorical leap. Memora's policy-guided retrieval is an efficiency/accuracy trade-off for LLM memory access. U70's False Alarm (FA) control is a signal-detection requirement for discrete state-switch inference in a POMDP. Equating a "terminate" token in a RAG chain to a rigorous FA budget for context-switching is a coherence failure; the former manages computational cost, the latter manages epistemological risk.
3. **Cheapest Verifying Check:** Compare the loss function of Memora (likely cross-entropy on retrieval tokens) against the U70 oracle's FA 0.7/100 metric. The absence of a penalty term for "false positive retrieval" in Memora's architecture forces a downgrade of A2 from a "pattern" to a mere "analogy."
@@@END FILE r10-internal-coherence.md @@@

@@@BEGIN FILE r2-ML-architecture.md bytes=931 sha1=493733fed0e111fb5c641a4c9dac2dd94d9ab9f9 @@@
# Lit-lessons scout 2 (ML-architecture)

1. Most overclaimed: A1-adopt-(b) regarding "dynamics-vs-representation KL separation." The claim that this specific structural split licenses "predictability pressure without collapse" in the U70 context is an over-extrapolation. DreamerV3's KL balancing prevents posterior collapse in a generative world-model; U70 is a discriminative POMDP task. Applying this logic to a representation-learning objective without a generative decoder is a category error.

2. Cheapest verifying check: Examine the DreamerV3 loss function $\mathcal{L}_{rep}$. The "free bits" and "small rep weight" are hyperparameters for a Variational Autoencoder (VAE) bottleneck. If U70 lacks a generative decoder to ground the latent $z$, the "anti-collapse" mechanism is mathematically undefined. A check of the U70 loss architecture for a symmetric decoder would force a downgrade of A1-(b) to "unverified analogy."
@@@END FILE r2-ML-architecture.md @@@

@@@BEGIN FILE r3-memory-systems.md bytes=920 sha1=cc617062c56304e745b310fbbeb5d3d487bd9f1b @@@
# Lit-lessons scout 3 (memory-systems)

1. Most overclaimed: A2 (Memora) and A3 (Hindsight). The draft adopts "retrieval-with-termination" and "confidence-scored beliefs" as architectural patterns, but these are LLM-scale RAG/graph orchestrations, not latent-state memory systems. They do not validate the U70 POMDP requirement for calibrated posterior density or state-transition identifiability.

2. Cheapest verifying check: Compare Memora’s "policy-guided retrieval" to U70's required "switch-detection metrics." A paper passage check on Memora's retrieval mechanism will show it relies on semantic similarity/token-matching, not the latent-state inference of a hidden-state model (B2). If the retrieval isn't gated by a latent state variable, the "termination policy" is just a heuristic, not a solution to the context-inference problem. Downgrade A2/A3 to "LLM-specific heuristics," not "Memory-System Patterns."
@@@END FILE r3-memory-systems.md @@@

@@@BEGIN FILE r4-experimental-design.md bytes=896 sha1=bfb635bca3b20af57de8e980cedcb3bc8a9d8d22 @@@
# Lit-lessons scout 4 (experimental-design)

1. Overclaim: B2. The claim that U70's switch-detection metrics (delay, FA, grace period) are a "correct operationalization" of hidden-state inference is an overreach. B2 (Sanders et al.) provides a theoretical framework for remapping, but it does not validate a specific set of hyperparameters (e.g., 10-trial grace) as "correct." This is an arbitrary design choice, not a derived necessity.

2. Kill-shot: The "10-trial grace" period. 
Verification: A control trial where the grace period is shifted (e.g., 2 vs 20 trials). If the "correctness" of the operationalization holds, the system's ability to distinguish true state-shifts from noise should not be fragile to this specific window. If the oracle's 0.95 ctxAcc relies on this arbitrary grace period to suppress FAs, the "inference" is a byproduct of the windowing, not the latent-state logic.
@@@END FILE r4-experimental-design.md @@@

@@@BEGIN FILE r5-statistics-metrology.md bytes=794 sha1=145abcedd0a5a42bb953c5325ee8bd9e24485b3d @@@
# Lit-lessons scout 5 (statistics/metrology)

1. Overclaimed: B2's operationalization of "what counts as a change." Mapping hippocampal remapping (a biological process) to specific U70 metrics (delay median 2, FA 0.7/100) is a category error. The metrics describe *performance* of a detector, not the *mechanism* of inference.

2. Kill-shot: A control run varying the `p_sw` (switch probability) and `dwell` time. If the "operationalization" is valid, the FA rate should scale linearly with the noise floor of the cue reliability ($\rho$), not just stay below an arbitrary $0.7/100$ threshold. If FA is independent of cue reliability, the metric is a measure of the oracle's precision, not a biological proxy for hidden-state inference. Downgrade B2 from "operationalization" to "benchmarking."
@@@END FILE r5-statistics-metrology.md @@@

@@@BEGIN FILE r6-causality-integration.md bytes=909 sha1=413ca2e5701eeffc5460413e51053705a1e3f400 @@@
# Lit-lessons scout 6 (causality/integration)

1. Overclaimed: B2-Causal upgrade. Attributing "causal necessity" for hidden-state inference in U70 based on Mishchanchuk et al. (2024) is a category error. The paper establishes a biological requirement in mice; it does not validate the architectural sufficiency or the "correctness" of U70's operationalization (grace/FA separation). This is an inductive leap, not a causal verification of the system's logic.

2. Downgrade check: Compare the "hidden-state inference" mechanism in Mishchanchuk (ventral hippocampus projections) against U70's specific switch-detection metrics. If U70 achieves $\text{ctxAcc } 0.95$ via a simple heuristic or different latent structure, the biological "necessity" in mice provides zero evidence for the "correctness" of the U70 metric. The link is analogical, not causal. Downgrade from "Causal upgrade" to "Biological analogy."
@@@END FILE r6-causality-integration.md @@@

@@@BEGIN FILE r7-scope-thresholds.md bytes=752 sha1=075ef30d153f7b60e3495ed93859b72c7f1df064 @@@
# Lit-lessons scout 7 (scope/thresholds)

1. Overclaimed: B2's "operationalization." The jump from "hidden-state inference" (theory) to "10-trial grace + FA separation" (specific metric) is an unsupported leap. No verified source provides the mathematical or empirical basis for these exact thresholds; they are arbitrary U70 hyperparameters masquerading as literature-derived constraints.

2. Kill-shot: Comparison of the "10-trial grace" period against a control group with 0 or 5-trial grace. If the $\rho$Acc (0.66) does not significantly shift or if the action gap (+0.20) vanishes without this specific grace period, the "lesson" from B2 is an unfounded post-hoc justification of a tuning parameter, not a biological or architectural requirement.
@@@END FILE r7-scope-thresholds.md @@@

@@@BEGIN FILE r8-simpler-explanations.md bytes=925 sha1=f52a3b452efd2ea324b5a598eeec6dfd565f850b @@@
# Lit-lessons scout 8 (simpler-explanations)

1. Overclaimed: B2 (Remapping as hidden-state inference). The "lesson" that U70's switch-detection metrics (delay, FA, grace) are the "correct operationalization" of hidden-state inference is an overreach. B2 provides a theoretical framework for *what* is happening, but it does not validate the *metrics* used to measure it.

2. Kill-shot: The "Grace + FA separation" is an arbitrary experimental design choice for U70, not a derived property of the Sanders et al. (2020) model.

3. Verifying check: Compare the "10-trial grace" in the U70 spec against the latent-state transition dynamics in B2. B2 describes the *mechanism* of inference; it does not prescribe a specific trial-count window for "correct" detection. If the grace period is changed to 5 or 15 trials, the B2 logic remains unchanged, proving the metric is an implementation detail, not a bio-fidelity requirement.
@@@END FILE r8-simpler-explanations.md @@@

@@@BEGIN FILE r9-missing-literature.md bytes=946 sha1=5678f55c2f7056d2d017c3a48ea4afe824f76915 @@@
# Lit-lessons scout 9 (missing-literature)

1. **Overclaimed:** A1-adopt-(b) [Dynamics-vs-representation KL separation]. The draft claims this pattern provides "predictability pressure without collapse," but it fails to acknowledge that in POMDP-style context inference, this specific separation often leads to "posterior collapse" where the latent state ignores the input stream in favor of the prior, especially under the high masking (0.94) and misleading (0.90) rates reported by the U70 oracle.

2. **Kill-shot:** Contrast the DreamerV3 loss $L_{rep}$ (weight 0.1) with the **"Information Bottleneck"** or **"Variational Information Bottleneck" (Tishby et al.)** literature. A simple check of the $\beta$-VAE or $\beta$-VAE-style KL-divergence terms in the presence of high-noise inputs would force a downgrade: the "free bits" approach is a heuristic for stability, not a theoretical guarantee of identifiability in non-stationary contexts.
@@@END FILE r9-missing-literature.md @@@
