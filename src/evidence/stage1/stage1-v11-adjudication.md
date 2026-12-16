# Stage 1 v1.1 review — adjudication (3 sealed legs, 2026-12-14)

Battery: 3 sealed artifact-only legs on frozen `stage1-mini-prereg-v1.1.md` (no compute licensed or run).
- Leg 1: generateText (perchance ai-text-plugin), fresh-eyes single-check pattern → PARTIAL.
- Leg 2: gemini-flash-latest via pool vault, math/implementation audit → REJECT.
- Leg 3: groq gpt-oss-20b via pool vault (maxTokens 2400), alternative-explanation → PARTIAL.
Raws verbatim beside this file (`stage1-v11-leg1/2/3-*-raw.md`). Sealed briefs (no leg saw another verdict).

## Rulings (ACCEPT = patch v1.2; REJECT = reason recorded; PARTIAL = split)

### Leg 1 (generateText)
- F1 ARI-as-recovery confound → PARTIAL. The proxy status is already disclosed in v1.1 ("Convenience proxy, disclosed: measures cluster-even exploration, not understanding"), so metric replacement is REJECTED (scope change, would need its own design + countersign; parked as v2 metric track). ACCEPTED sliver: tighten the claim sentence from "recovers the planted clusters better" to "scores higher on the disclosed ARI proxy" so the claim cannot be read as understanding. Wording-only, no bar change.
- F2 n=20 fragile, wants n≥100/Bayes → REJECT. n=20 + 16/20 sign (one-sided p≈0.0059, verified) + paired permutation resolving p<.01 via 2^20 (verified attainable) is the pre-registered cost/stringency tradeoff, consistent with Stage 0 wave n=20. Fragility noted as filed limitation, not a license blocker. No new compute to re-litigate cost.
- F3 wants global-avoidance arm (memory without greed) → REJECT for v1.1 (beyond claim scope). The claim is "map-guided beats wandering AND local tabu"; a global-avoidance random IS map-guided (global memory), so beating it is not required to prove map beats non-map. Recorded as v2 control track, not a v1.1 hole.
- F4 ER-graph no-cluster twin diagnostic → REJECT for v1.1 (new graph = unlicensed scope/compute), PARKED as v2 stress probe alongside Leg 3's regular-graph variant (one of the two suffices; do not run both without a new prereg).

### Leg 2 (gemini — all four are implementability gaps; three accepted)
- F1 paired-permutation underspec → ACCEPT. v1.1 names p<.01 but not paired-vs-independent, statistic, or tail; an independent two-sample permutation on paired seeds would break pairing. v1.2 patch (bars unchanged, spec only): paired-difference sign-permutation, one-sided H1 nav>nb, statistic = mean paired difference, exact over 2^20 sign flips or Monte Carlo B=100,000 with filed seed; b3 identical with clustering differences.
- F2 LPA underspec + disconnected + ARI denominator → ACCEPT. v1.1 "deterministic seeded LPA" cannot be enforced as written. v1.2 patch: ARI strictly on visited set V_vis vs planted ids restricted to V_vis (unvisited nodes excluded, never a dummy cluster); LPA init c_v^(0)=v, async updates in vault-seeded order (seed filed), max 50 sweeps, modal-label ties → lowest integer node id; disconnected components keep their labels (no cross-component merge rule by hand). Deterministic given trace + filed seed.
- F3 tie-break label-leak → ACCEPT. "Seeded RNG over neighbor SETS" is unenforceable without an ordering rule, and node-ID sort breaks twin distributionality. v1.2 driver rule: primary sort by visit-count ascending; tie slice built in LOCAL discovery order (first-arrival index, never global node id); draw index via per-(seed,step) RNG `tied[rng.nextInt(tied.length)]`; global node ids never read for ordering or hashing. Twin stays distributional (same bars on G', b1–b3 must pass there too).
- F4 joint-power bottleneck (3× 16/20; rig P≈0.41 at θ=0.75, verified) → PARTIAL: math ACCEPTED and filed (16/20 one-sided p≈0.0059; P(X≥16|20,0.75)≈0.415; P(X≥16|20,0.88)≈0.917), threshold-move to 14/20 REJECTED. The rig void is deliberately conservative: a resolving-rig requirement that voids often costs reruns, while a softened rig risks false FAIL verdicts. Keep nb>rand ≥16/20 for v1.1/v1.2; if the wave VOIDs on a resolving rig, v1.3 may soften with wave data in hand — not on reviewer opinion alone (no tuning-to-reviewers).

### Leg 3 (groq)
- Rival "degree-biased frontier" + regular-graph killer → REJECT as a v1.1 blocker, PARKED as v2 stress. Reasons: (a) visited-count memory IS the tabular map — the rival redescribes the mechanism rather than rivaling it; (b) the killer prediction is wrong on its own terms (greedy least-visited with memory ≠ random walk even on regular graphs — it still avoids revisits while nb/rand do not); (c) new graph = new prereg + new calibration, unlicensed here. One regular/ER probe (not both) may enter a v2 stress version.
- Calibration-probe "hole" (T* tuned to same graph) → REJECT. Disjoint 5-seed calibration, frozen before driver, never reused as wave seeds, is standard difficulty calibration, not arm-difference tuning; M<40 STOP guards saturation without tuning upward. No patch.
- Twin/label-leak "none" → AGREED, with Leg 2-F3's explicit rule as the enforcement (concordant legs).

## Score
Adoptions: 3 full (perm spec, LPA spec, tie-break rule) + 2 slivers (claim-wording tighten; power math filed). Real gaps: 3 (all implementability, none against claim/bars/calibration). Diminishing? No — v1.0 round found design holes (calibration, nb arm); this round found spec holes on the new design. Different layer, so re-review of v1.2 is earned (one capped single-check on the patch diff, not a full re-battery).

## Verdict: PARTIAL — v1.1 NOT cleared to fire; v1.2 minor required (spec-only, no bar/arm/graph changes)
- v1.2 patches (exact): (1) paired sign-perm spec for b1/b3; (2) LPA + ARI-denominator spec; (3) label-free tie-break driver rule; (4) claim-wording tighten to ARI-proxy. Everything else byte-identical to v1.1 (bars, n=20, T* rule, M<40 STOP, rig/twin VOID, b4, scope label).
- v1.2 licenses nothing on filing; firing needs: countersign of v1.2 + frozen driver + explicit fire order (unchanged rule). Next reviewer step after v1.2 is filed: one capped single-check on the v1.1→v1.2 diff only.
