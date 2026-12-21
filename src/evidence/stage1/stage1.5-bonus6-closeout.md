# Bonus 1.5-6 understanding pilot — closeout (2026-12-21, REPORT-ONLY)

Fired on owner approval (2026-12-21) after index reformat. Driver `stage1.5-bonus6-understanding-pilot.js` (55,810 chars; parse PASS constructed-only; two pre-run wiring fixes — choiceIndex/runArm per-config — applied before any scoring, no scored run restarted). Ledger `stage1.5-bonus6-understanding-pilot.json`, canonicalHash **`664d1a09`**, two runs bit-identical (walls 192675/198388ms), sourceHash `abde4681`. 1080 seat-rows (3 configs × 3 partials × 3 explorers × 40 seeds), 1050 surgery records (B13 subset: seeds 1–10/cell, one-shot + 3 deletions each). Report-only: no gate, no claim, bars untouched (fused v1 VF + v2 STOP stand).

## Graphs (degree flag confirmed)

A: 48r/6×8, adjHash `45eb5113`, 69 edges, degMean 2.875, 11 articulation points. B: 96r/3×32, `6b1ea66f`, 393 edges, degMean 8.19, 1 articulation. C: 192r/6×32, `54bb93a5`, 974 edges, degMean 10.15, 1 articulation. Holding P_IN=0.22 fixed raised degree with cluster size (as flagged in memo) → B/C saturate: at B@1N wfA grouping accuracy 0.9727; at 2N wfA covers all rooms in every config (frontier pairs empty → groupFrontierAcc/U1 null — saturation, not missing data).

## Headline answers (BVOTE unless noted; means over seeds)

**Grouping (manipulation check):** A 0.65–0.72 (6 hoods genuinely harder); B@0.5N ~0.79, B@1N wfA 0.973 / nb 0.909 / rand 0.899; C 0.68–0.71. wfA ≥ nb mainly at B@1N and C@1N; at A-fired configs nb/rand match or beat wfA grouping.

**Lesion gaps exist but evidence-only wins the face-value tasks.** U1 edge prediction intact − shuffled: positive everywhere (+0.02…+0.14; e.g. A@1N wfA 0.751 vs 0.640 shuffled; C@1N wfA 0.617 vs 0.619 ≈ 0). BUT evidence-only predictor (share an observed neighbour, no grouping) beats intact almost everywhere (A@1N wfA 0.913; C@1N 0.732 vs 0.617). U2 route regret: intact < shuffled everywhere (grouping carries real signal), but evidence-only regret ≈ 0 at 1N/2N — completing the map with same-cluster cliques *hurts* navigation vs just using observed doors. Plainly: labels at face value are a worse instrument than raw observed structure for these two tasks; the grouping is not the best "use" available to the system.

**Understanding probes (N1–N4): weak-to-moderate, mostly not targeted.** N1 2-hop compositional: 0.47–0.66 (C hardest ~0.47–0.59). N2 coherence: 0.49–0.92, tracks evidence density (highest A@0.5 rand 0.9185; C@0.5 ~0.49). N3 one-shot (B13 subset): targeted flip rates 0.00–0.17 vs spurious 0.00–0.06 — targeted incorporation exists in some cells (A@0.5 nb 0.171 vs 0.029 spurious) but is small and inconsistent; B@1 wfA exactly 0. N4 surgery sensitivity: 0.001–0.11 — predictions barely move when evidence is deleted (stable, but not surgically targeted; at high coverage ≈ 0).

**U5 dangerous node:** hub score ≥ bridge score in most cells (Spearman vs true betweenness: hub 0.33–0.69, bridge 0.31–0.65). B/C have a single articulation point each (dense graphs) so top-1 hit metrics there are near-uninformative; A (11 articulations) is the only config where Q2 discriminates well — and there hub also leads.

**U4/N6 transfer:** twin U1 ≈ intact U1 (isomorphic transfer sanity ✓); 10%-remap drop ≈ 0.01 overall (localisation analysis not separated in this pilot's aggregates — recorded limitation).

**N7 metacognition analog: real.** BVOTE unanimous-total verdicts correct 0.7883 vs split verdicts 0.5247 (all seats pooled) — member agreement genuinely predicts correctness. The system's "knows what it knows" signal exists even where its answers are mediocre.

## Verdict in one paragraph

The mouse builds groupings that are causally better than scrambled ones on every probe family — representation exists and carries signal. But *flexible use/understanding* in the strong senses (targeted one-shot incorporation, evidence-surgery specificity, compositional novelty well above chance, grouping beating raw evidence at prediction/planning) is **not demonstrated**: evidence-only baselines dominate U1/U2, N3/N4 responsiveness is weak, N1 hovers 0.47–0.66. Owner's prior ("chances are we fail — no working brain yet, step 1.5 measurement") is borne out on use, with N7 calibration and lesion gaps as the positive signals. Exactly the predeclared informative outcome. Any future gated design must (a) fix degree/saturation (scale P_IN with cluster size), (b) beat evidence-only baselines, not just shuffled lesions, (c) use probes with demonstrated headroom (N7-style agreement, A-config Q2) — frozen on fresh seeds 21001+ under its own prereg. Nothing promoted automatically.

Artifacts: draft+memos (`stage1.5-understanding-pilot-DRAFT.md`, addenda), driver, ledger above, index Bonus 1.5-6 box updated.
