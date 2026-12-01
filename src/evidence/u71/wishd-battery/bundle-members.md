# Archival bundle: src/evidence/u71/wishd-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uwishd11.md bytes=166 sha1=64cd0e78a38975033b01ed697530afc16cfd69fb
# - dc1-uwishd12.md bytes=402 sha1=427104c4f990d71593906c82f15aab534ec4871c
# - dc2-uwishd11.md bytes=255 sha1=cb57442d564022861206055ba3ed9db4a6fef8bb
# - dc2-uwishd12.md bytes=366 sha1=9808fa2fffa8b737e9c8be6b946759282720ae8c
# - dr1-uwishd12.md bytes=497 sha1=457365e54bbf0c0bc9a4f043037b4b89dfaf35d4
# - dr2-uwishd12.md bytes=538 sha1=ef9f1e6bbbc0f6fef673620bca2211a115860e87
# - dr3-uwishd12.md bytes=415 sha1=9451ef3224e6842a78977f8efbde8ebdb25b747d
# - dr4-uwishd12.md bytes=450 sha1=bb8092efa592e0978066052384567b165664ad92
# - r1-uwishd.md bytes=740 sha1=03eb038abc4893a1724f1becfc7bec096e377f80
# - r10-uwishd.md bytes=571 sha1=ee5583e6051d49a752986aabb567db085f91d7b1
# - r2-uwishd.md bytes=652 sha1=ed2deeec852ee85a64b2d86fb2ceaf7d06869468
# - r3-uwishd.md bytes=592 sha1=e4a1f614d2b59239452bff6234ede94fe418f545
# - r4-uwishd.md bytes=666 sha1=87aeed430a89f3747c0a03e782faced18f7ba5ae
# - r5-uwishd.md bytes=524 sha1=2943e121307d3b05e8a86ab7c668d40d174fcd22
# - r6-uwishd.md bytes=657 sha1=bad36daf90191c7772056e5ac466d58ce377bdb0
# - r7-uwishd.md bytes=560 sha1=d399de47b75a02e9fa7fbe1c071a7f0564046e1e
# - r8-uwishd.md bytes=630 sha1=ce180b83ae247ab37a66238d29410dad10eeb558
# - r9-uwishd.md bytes=590 sha1=e37db855504bfcb158c8b6c1a49ec56def5f1b94
# - re1-uwishd11.md bytes=277 sha1=7515c5cd2fdb0c0d21edefbefd56b352a94b873e
# - re2-uwishd11.md bytes=326 sha1=0d655d65aa316b6fdd562d2878385436b6c76d99
# - re3-uwishd11.md bytes=254 sha1=afd92836d4dd75e72368bd2e3d41c5295a687d55
# - re4-uwishd11.md bytes=206 sha1=380e067bb57848d54b1ce52f1eb3245e2d225023
# Count: 22

@@@BEGIN FILE dc1-uwishd11.md bytes=166 sha1=64cd0e78a38975033b01ed697530afc16cfd69fb @@@
1. CONSISTENT.
2. No detectable hole; the disjoint seed/class constraint prevents leakage, and frozen thresholds prior to battery evaluation negate optimistic tuning.
@@@END FILE dc1-uwishd11.md @@@

@@@BEGIN FILE dc1-uwishd12.md bytes=402 sha1=427104c4f990d71593906c82f15aab534ec4871c @@@
1. CONSISTENT.
2. The closed-loop definition of sG as a population standard deviation derived strictly from clean-held gains — filed prior to battery query scoring — effectively eliminates data leakage and parameter overfitting. By anchoring the sensitivity to a pre-computed descriptive statistic rather than a tunable variable, the delta thrust is mathematically grounded. Proceed to countersign.
@@@END FILE dc1-uwishd12.md @@@

@@@BEGIN FILE dc2-uwishd11.md bytes=255 sha1=cb57442d564022861206055ba3ed9db4a6fef8bb @@@
1. CONSISTENT.

2. Hole: None identified. The disjoint seed/class construction prevents leakage, gate-free k-NN reporting eliminates inflation, and frozen thresholds preclude cross-kind tuning. The logic closes the previously cited leakage/optimism holes.
@@@END FILE dc2-uwishd11.md @@@

@@@BEGIN FILE dc2-uwishd12.md bytes=366 sha1=9808fa2fffa8b737e9c8be6b946759282720ae8c @@@
1. CONSISTENT.
2. The derivation binds sG as a population statistic derived from clean-held gains prior to battery scoring, eliminating leakage and parameter-tuning as degrees of freedom. By constraining +-sG to a descriptive sensitivity measure rather than a tunable hyperparameter, the data-fitting critique is neutralized. The logic holds; proceed to countersign.
@@@END FILE dc2-uwishd12.md @@@

@@@BEGIN FILE dr1-uwishd12.md bytes=497 sha1=457365e54bbf0c0bc9a4f043037b4b89dfaf35d4 @@@
1. Verdict: NEEDS-PATCH
2. Hardest Hole: multiplicative (1.2x) to additive (+sG) is a heuristic pivot to bypass a broken bound. Since pair-gain is non-positive by construction on clean, the additive term is a manual override to force positive GAIN. Smells like data-fitting to avoid BLOCKED-THRESH rather than principled shift. If sG is tuned to the current validation set's sigma, no generalizability. Prove sG is derived from the noise distribution, not just the number that makes the gate open.
@@@END FILE dr1-uwishd12.md @@@

@@@BEGIN FILE dr2-uwishd12.md bytes=538 sha1=ef9f1e6bbbc0f6fef673620bca2211a115860e87 @@@
1. VERDICT: NEEDS-PATCH.
2. HOLE: transition from multiplicative (1.2x) to additive (sG) margin is a heuristic patch for a sign-flip error in the pair-gain definition. Since pair-gain is non-positive by construction on clean, you swapped scaling for constant offset to bypass BLOCKED-THRESH. Empirical data-fitting, not principled bound. Without formal proof sG maintains separation across the distribution (not just current clean set), merely shifted the failure point.
3. GATE-DROP: Valid, provided sparsity doesn't bias d(single-best).
@@@END FILE dr2-uwishd12.md @@@

@@@BEGIN FILE dr3-uwishd12.md bytes=415 sha1=9451ef3224e6842a78977f8efbde8ebdb25b747d @@@
1. Verdict: NEEDS-PATCH.
2. Hardest Hole: transition lacks theoretical basis for the scale of sG. Since max(clean pair-gain) is non-positive by construction, replaced relative bound with static offset. Without adaptive sigma or distribution-aware scaling, arbitrary constant to bypass BLOCKED-THRESH. Empirical data-fitting. If sG tuned to training set noise floor, collapses on OOD where additive gap insufficient.
@@@END FILE dr3-uwishd12.md @@@

@@@BEGIN FILE dr4-uwishd12.md bytes=450 sha1=bb8092efa592e0978066052384567b165664ad92 @@@
1. Verdict: NEEDS-PATCH.
2. Hardest Hole: shift from multiplicative to additive is heuristic patch for sign-flip, not principled optimization. If max_cg < 0, additive sG becomes sole driver of GAIN, decoupling gate from relative pair-gain magnitude. Replaced scaled bound with constant offset to bypass BLOCKED-THRESH. Data-fitting to restore throughput. Validate if sG is tuned to max_cg distribution or drifting threshold to force non-zero queries.
@@@END FILE dr4-uwishd12.md @@@

@@@BEGIN FILE r1-uwishd.md bytes=740 sha1=03eb038abc4893a1724f1becfc7bec096e377f80 @@@
1. Confounds: TWINS lies implies data leakage or synthetic mirroring. If twins are used for sick-baseline, the model is learning identity, not pathology.
2. Numerical Failure: Mixture accuracy (9/12) is barely above random chance for 5 classes. Novelty detection (5/6) is statistically insignificant (N=6).
3. Missing Controls: No baseline comparison against a simple k-NN or random forest using the same 6-dist features. No ablation on the mode rule order.
4. Cheap Killer: Permute labels of the novel set. If min-dist > FAR still triggers novel regardless of topology, the diagnostic is a distance-metric fluke.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validate FAR/GAIN thresholds on a blind hold-out set; frozen S1 is overfitting trap.
@@@END FILE r1-uwishd.md @@@

@@@BEGIN FILE r10-uwishd.md bytes=571 sha1=ee5583e6051d49a752986aabb567db085f91d7b1 @@@
1. Confounds: TWINS lies uncontrolled variance in sick cohort; novel torus-knot N=6 too small.
2. Numerical Failure: Mixture 9/12 negligible. Base rate 25% (12/48); random/bised prior similar.
3. Missing Controls: No baseline mislocated vs mixture. No ablation of hash-rule. No sensitivity on FAR/GAIN.
4. Logic Gap: Mode rule heuristic chain, not learned model. Best-single wrong is circular definition of mislocated.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validation on independent non-twin sick cohort with N>=100 to determine if mixture detection is noise-fitting.
@@@END FILE r10-uwishd.md @@@

@@@BEGIN FILE r2-uwishd.md bytes=652 sha1=ed2deeec852ee85a64b2d86fb2ceaf7d06869468 @@@
1. Confounds: Mode rule is a priority cascade, not a probabilistic model. Novel depends entirely on min-dist > FAR; drift in base S1 triggers false positives or masks sick.
2. Numbers: N=48 insignificant for 5-class diagnostic. Mixture 9/12 barely above random (25%); p-value nonexistent.
3. Missing Controls: No Healthy-but-Novel control. No baseline for Mislocated vs Sick overlap.
4. Killer Test: Permutation test on FAR/GAIN. If shifting constants by 1 sigma collapses Novel/Mixture, diagnostic is overfit artifact.

Verdict: NEEDS-PATCH
Hardest Falsifier: Cross-validation with shifted-centroid torus-knot set to prove min-dist > FAR is not noise.
@@@END FILE r2-uwishd.md @@@

@@@BEGIN FILE r3-uwishd.md bytes=592 sha1=e4a1f614d2b59239452bff6234ede94fe418f545 @@@
1. Confounds: Twin-sick controls contaminated by lies (label noise/adversarial drift), rendering 12/12 sick baseline void.
2. Numerical Failure: 9/12 USEFUL mixture@4 is 75% on n=12. Margin of error dwarfs effect. Coincidence, not proof.
3. Missing Controls: No baseline k-NN or random-forest locus classifier. Frozen S1 implies overfitting.
4. Logical Gap: Mode rule prioritizes hash->sick; if hash corrupted, whole chain collapses.

Verdict: NEEDS-PATCH
Killer Test: Permutation test on novel set. If mode maintains ~83% on randomized coordinates, novel detection is FAR-threshold artifact.
@@@END FILE r3-uwishd.md @@@

@@@BEGIN FILE r4-uwishd.md bytes=666 sha1=87aeed430a89f3747c0a03e782faced18f7ba5ae @@@
1. Confounds: TWINS lies implies label leakage/bias in sick set. Novelty based on frozen S1; drift renders FAR/GAIN meaningless.
2. Numerical Failure: Mixture 9/12 insignificant. N=48 pilot, not validation. USEFUL mixture@4 vanity metric without random-shuffle baseline.
3. Missing Controls: No blind validation. No k-NN/GMM baseline. No false-positive mixture-vs-novel analysis.
4. Killer Test: Permutation test on torus-knot. If model cannot distinguish novel from mislocated under locus shuffling, diagnostic is lookup table.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validation against non-twin non-correlated sick cohort to prove mode rule is not TWINS overfit.
@@@END FILE r4-uwishd.md @@@

@@@BEGIN FILE r5-uwishd.md bytes=524 sha1=2943e121307d3b05e8a86ab7c668d40d174fcd22 @@@
1. Confounds: TWINS lies uncharacterized bias in sick set. N=48 toy; power nonexistent.
2. Numbers: 9/12 USEFUL anecdotal. 5/6 novel is noise.
3. Controls: No baseline for mode rule order. Heuristic cascade masks performance; just decision tree of priors.
4. Killer Test: Blinded cross-validation on novel mixture set where pair-gain marginally below GAIN. If collapses, logic overfit to S1.

Verdict: NEEDS-PATCH
Hardest Test: OOD locus shift — verify mode triggers novel/mislocated when locus shifted epsilon beyond FAR.
@@@END FILE r5-uwishd.md @@@

@@@BEGIN FILE r6-uwishd.md bytes=657 sha1=bad36daf90191c7772056e5ac466d58ce377bdb0 @@@
1. Confounds: TWINS lies systemic bias; sick derived from clean via known transforms = memorizing transform, not diagnosing pathology.
2. Numbers: Mixture 9/12 insignificant (n=12). One misclassification swings 8.3%. Margin massive.
3. Missing Controls: No baseline k-NN/Random Forest on same distance metrics. Frozen S1 suggests leakage between training and evaluation of FAR/GAIN.
4. Killer Test: Cross-validation on independent non-twin cohort with different-topology novelties (non-torus).

Verdict: NEEDS-PATCH
Hardest Falsifier: Permutation test on novel set; if random noise classified novel via min-dist > FAR, diagnostic is trivial distance filter.
@@@END FILE r6-uwishd.md @@@

@@@BEGIN FILE r7-uwishd.md bytes=560 sha1=d399de47b75a02e9fa7fbe1c071a7f0564046e1e @@@
1. Confounds: TWINS lies suggests leakage/synthetic labels; novel torus-knot N=6 too small.
2. Numbers: Mixture 9/12 barely above chance for 5 classes. USEFUL mixture@4 vanity; no random-shuffle control renders 9/12 meaningless.
3. Missing Controls: No ablation on Mode rule order. No sensitivity analysis on FAR/GAIN.
4. Killer Test: Permutation test on mixture set. If random labels yield ~9/12, logic hallucination.

Verdict: NEEDS-PATCH
Hardest Test: Cross-validate Mode rule order against shuffled-label control to prove classification is not S1 artifact.
@@@END FILE r7-uwishd.md @@@

@@@BEGIN FILE r8-uwishd.md bytes=630 sha1=ce180b83ae247ab37a66238d29410dad10eeb558 @@@
1. Confounds: TWINS lies implies data leakage/synthetic mirroring. Sick = perturbed clean => novelty detection trivial distance check, not diagnostic.
2. Numbers: Mixture 9/12 (75%) insignificant for N=12. USEFUL arbitrary label.
3. Missing Controls: No baseline k-NN/Random Forest on same 6 dists. No ablation of Mode rule order (hash-priority massive bias).
4. Killer Test: Permutation test on 6 dists. If shuffling labels maintains mode-rule success, diagnostic overfit to S1.

Verdict: NEEDS-PATCH
Hardest Falsifier: Cross-validate with independent non-twin sick cohort + shifted base to prove FAR/GAIN not overfit static set.
@@@END FILE r8-uwishd.md @@@

@@@BEGIN FILE r9-uwishd.md bytes=590 sha1=e37db855504bfcb158c8b6c1a49ec56def5f1b94 @@@
1. Confounds: TWINS lies suggests synthetic bias. Frozen S1 FAR/GAIN on novel torus-knot circular; baseline moving target.
2. Numbers: 9/12 USEFUL insignificant (p>0.05 vs random for 5-class mode). 11/12 clean trivial.
3. Missing Controls: No baseline k-NN/Random Forest on same 6-dist features. No ablation of hash->sick priority.
4. Killer Test: Permutation test on 6 novel samples. If novel trigger is just distance threshold from frozen S1, cannot generalize.

Verdict: NEEDS-PATCH
Hardest Test: OOD shift in novel torus-knot geometry to see if min-dist > FAR collapses into mislocated.
@@@END FILE r9-uwishd.md @@@

@@@BEGIN FILE re1-uwishd11.md bytes=277 sha1=7515c5cd2fdb0c0d21edefbefd56b352a94b873e @@@
1. VERDICT: NEEDS-PATCH.
2. HOLE: Data leakage via k-NN k=3 reporting without gating. Reporting distance distributions on same-class neighbors without structural firewall between distance-metric and classification head risks overestimating precision via implicit label leakage.
@@@END FILE re1-uwishd11.md @@@

@@@BEGIN FILE re2-uwishd11.md bytes=326 sha1=0d655d65aa316b6fdd562d2878385436b6c76d99 @@@
1. NEEDS-PATCH.
2. Leakage vulnerability: Reporting FAR/GAIN from clean-held ONLY while utilizing 4-way battery with mixture/novel suggests failure to isolate test distribution. If clean-held used for tuning, sensitivity optimistic. Without strict blind hold-out for final metric, descriptive observation, not validated claim.
@@@END FILE re2-uwishd11.md @@@

@@@BEGIN FILE re3-uwishd11.md bytes=254 sha1=afd92836d4dd75e72368bd2e3d41c5295a687d55 @@@
1. NEEDS-PATCH.
2. Data leakage: Using clean-held ONLY for FAR/GAIN while reporting mixture/TWINS-sick in same battery without rigorous cross-validation firewall creates high contamination probability between clean baseline and noisy/novel distributions.
@@@END FILE re3-uwishd11.md @@@

@@@BEGIN FILE re4-uwishd11.md bytes=206 sha1=380e067bb57848d54b1ce52f1eb3245e2d225023 @@@
1. NEEDS-PATCH.
2. Leakage risk: Reporting k-NN distance distributions without hard-gate on 6 novel samples allows implicit overfit to novelty threshold, rendering clean-held FAR/GAIN optimistic/fraudulent.
@@@END FILE re4-uwishd11.md @@@
