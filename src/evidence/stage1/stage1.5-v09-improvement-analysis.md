# Stage 1.5 improvement analysis — where is the remaining lever? (2026-12-17)

Status: ANALYSIS ONLY (ledger-only recomputation over stored traces in `stage1.5-wave1-v07conf.json` + `stage1.5-v08-calibration-sweep.json`; evidence-shape features recomputed deterministically from the frozen graph `068a7f88` via `buildGraph` in `stage1-driver-v4.0.js` and the stored traces — no new maze compute, no new seeds scored). Companion draft: `stage1.5-mini-prereg-v0.9-DRAFT.md`. Nothing here moves any bar.

Owner order: "Lets figure out where to improve, draft a new prereg".

## The binding constraint, in numbers

- The frozen confirmatory bar (≥16/20 wins AND exact perm p<.01, on H1 and rig R1) needs per-seed win consistency ≈85%+ to pass reliably: binomial pass probability at true win rate p — p=.75 → 41.5%, p=.80 → 63.0%, p=.85 → 83.0%, p=.87 → 89.2%. The calibration potency gate (≥34/40) is stricter still: p=.75 → 9.6%, p=.80 → 28.6%, p=.85 → 60.7% (binomial, computed this turn).
- Every builder family measured since v0.4A sits at true win rate ≈70–77% on fresh blocks (v0.8 same-block cluster: B13 31/40, B11 30/40, B15 29/40, dz 0.73–0.80; confirmatory B11 dz 0.558). The lever must add roughly **+10 points of per-seed consistency** to matter. Anything that only adds mean effect without consistency will stop out at the same gate.
- Sample size is not the lever (diagnosis `stage1.5-v08-diagnosis-and-path.md` finding 1: at fixed proportion, bigger n at the confirmatory bar passes *less* often when p<bar proportion).

## Builder side: seven rounds exhausted

v0.4A best 27/40 (`d8d059b2`) · v0.4B 31/40 (`edcbb01c`) · v0.4C 26/40 (`ea1ece76`, traversal-weighted B3 actively harmful: 18/40 and 15/40, negative diffs — closeout: "Dead end") · v0.5 SBM-EM/modularity 23–24/40 < B1 anchor 30/40 (`fceaf13a`) · v0.6 normalized d3 32/40, greedy refinement hurts (`1f2b0633`) · v0.7 normalized d2 36/40 on its selection block (`fcebf673`) → confirmatory 15/20 (`96c00fde`, winner's curse) · v0.8 tau-regularized d2 31/40 vs B11 anchor 30/40 same block (`c3307583`). Untested builder mechanisms left are thin: likelihood frontier was tested (v0.6 B7, dz-up/wins-down), full-observed-graph scope tested twice and hurts (v0.3 B0; v0.8 B14 21/40), consensus tested d2/d3 (≈anchor), weighting tested and harmful. A genuinely new builder mechanism is not identifiable from the ledgers with any confidence; another spectral variant is round 8 of the same tournament.

## Explorer side: what the ledgers actually say (correcting two simplifications)

Recomputed from v07conf traces (n=20, B11): nav visits more distinct rooms than nb in 19/20 seeds (mean 38.60 vs 29.15; frontier 7.70 vs 14.50 rooms; probe pairs 292.3 vs 418.8). Evidence is the true induced subgraph on the visited set (doors recorded at first visit — `evidence()` in the frozen sweep), so the explorer's *only* lever is which vertex subset gets visited in 48 steps.

Correlations with diffNavNb: distinct-count advantage **r=0.343** (weak); induced edges r=0.363; visited mean-degree advantage r=0.166; density advantage r=−0.236; frontier-size advantage r=−0.134; nav's minimum true-cluster visited count r=0.453 (strongest, still moderate; explorer cannot observe clusters — balance is a by-product of spread). **Breadth does not predict winning.** A frontier explorer that merely visits more rooms is not ledger-supported as a consistency lever.

Loss taxonomy (5 losses): 3 ceiling losses (1004/1005/1009: nbAcc .943–.967, wins 13/15 when nbAcc<.9), 1 genuine nav-side builder failure (1003: nav .678 vs nb .699 despite 37v28 distinct; nav frontier cluster counts [2,7,1] vs nb [6,2,4]), 1 near-tie (1014: −0.00042). The oft-cited corr(diff, nbAcc)=−0.666 is *weaker* than the −0.886 mechanical floor implied by the arm SDs (sd navAcc 0.0858, nbAcc 0.0978, diff 0.1104) under independence — ceiling coupling is real but not the whole story; navAcc itself drops in losses (mean .814 losses vs .928 wins).

## Conclusion

Neither side has a ledger-proven lever. The builder tournament is exhausted (7 rounds, fresh-block plateau 29–32/40). The explorer remains the only *untested mechanism half* — but the honest hypothesis is narrow: systematic BFS-to-frontier traversal changes the visited subset's *shape* (more induced edges, faster saturation, frontier exhausted sooner, more regular degree distribution for the tau-regularized embedding), not merely its size. Whether that shape change moves true win rate from ~75% toward ~85% is unknown a priori; most prior rounds said no to their variant. The calibration gate exists precisely to measure this before any confirmatory spend, and a STOP costs one calibration block and nothing else. Parking (option E) remains the honest alternative and is named in the draft.

Risks named upfront: (1) near-saturated visited sets shrink the frontier → degenerate-seed risk (positive===0 pairs) may make wf configs ineligible — a measured failure, not fixable post-hoc; (2) B14's lesson (more nodes in the embedding hurt) could repeat via subset shape; (3) a PASS licenses a *new system claim* (frontier-directed explorer + builder), not the Stage-1-verbatim nav claim of v0.3/v07conf — the draft labels it so.
