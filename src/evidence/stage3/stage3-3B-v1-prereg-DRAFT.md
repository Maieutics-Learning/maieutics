# Stage 3B version 1 prereg DRAFT (2026-12-29) — UNCOUNTERSIGNED, NO COMPUTE

Owner order (2026-12-29): "up to you whether you want 3a or move onto 3b".
Stage 3A is complete at claim grade (scoped, calib5 PASS 98f32fa6 / conf5 PASS
c5605796); no further 3A runs are implied. This is the first draft for the
3B Transfer sub-claim, under the Stage 3 prereg v0.2 claim structure. 3C
Novelty remains not started. **This draft licenses nothing.** No seed in
119001-121040 has been scored.

## What 3B claims (plain English)

Can the learned *machinery* carry to a fresh G1 graph with a different number
of clusters? The frozen Stage 1–3A graph GM0 has 3 clusters of 16 rooms, so the
builder's k=3 assumption is right there by construction. G1 instead has
**4 clusters of 16 rooms** with a different master seed, so k=3 is wrong.
FULL picks k on G1's own evidence by a predeclared rule; FROZEN-k3 keeps k=3.
If FULL wins, the claim is that the explorer + regularised spectral builder
recipe (with k chosen from evidence) transfers to G1, while the fixed k=3
assumption does not. What crosses between graphs is the machinery, **not** GM0's
stored theory, labels, or weights — G1 evidence is gathered by the mouse on G1
itself. Frozen hyperparameters carried over unchanged: p_in .22, p_out .022,
tau regularisation, candidate K set {2,3,4,5}, and the 48-step evidence phase.

Limits stated before firing: G1 is still an SBM graph from the same generator
with a different master seed and 4 clusters (not an arbitrary task family). A
PASS certifies cross-graph machinery transfer on G1 door-prediction probes
only — not physical navigation, not creativity, and not transfer to arbitrary
non-SBM task families. The FULL vs nb+B13 gate is a **bundled machinery
control** (different explorer AND different builder), not an isolated explorer
or builder ablation; only FULL vs FROZEN-k3 isolates the K assumption.

## Frozen substrate

- GM0 (for the identity assert only): 48 rooms, 3×16, p_in .22 / p_out .022,
  masterSeed 20261214, adjHash `068a7f88`. Every 3B driver must reproduce all
  120 frozen Stage 1 rows and assert GM0 `068a7f88` before scoring anything.
- G1 (new graph instance): N=64 rooms, 4×16 clusters, p_in .22 / p_out .022,
  masterSeed `20261215` (distinct from GM0), connected-graph check identical
  in form to `buildGraph`. Its adjHash is **computed and filed at scan** and
  then frozen unchanged for calib and conf. Same p_in/p_out and 16-room cluster
  size are deliberate: the named assumption on trial is K, not density.
- Explorer policy: wfB salt `12`, with the stay-put crash fix inherited from
  patched scan5 driver `907eb46e` (if a room has no doors, the walker stays in
  place that step). 48-step evidence phase; no intervention and no
  agent-facing cluster flag.

## Builder K-selection rule (frozen verbatim here, no implementer discretion)

For the visited-room graph (the subgraph induced by rooms the agent entered;
eigenvalues computed on the full induced subgraph's normalized Laplacian, NOT
per connected component), form L = I - D^(-1/2) A D^(-1/2) (degree 0 => 0
entry), compute its eigenvalues with the frozen `jacobiEigen` routine, sorted
ascending. Keep the strictly positive nontrivial eigenvalues
`mu_1 <= mu_2 <= ... <= mu_m` (eigenvalues <= 1e-9 treated as zero and
dropped), up to m=5. Evaluate candidates strictly in ascending order
K in {2,3,4,5} with K <= m. For each K define the relative eigengap
`g(K) = (mu_K - mu_(K-1)) / mu_K` with `mu_0 := 0`. Maintain `best_K` and
`best_g`; update `best_K = K, best_g = g(K)` **iff** `g(K) - best_g > 1e-12`
(tie-break smallest K). If m < 2 (degenerate visited graph), this selection
rule is suspended and K=3 is used as fallback. The builder uses the frozen
tau-regularised spectral recipe with `dims = K - 1` and `kmeansMultiK(pts, K)`
defined verbatim as: the 7 deterministic starts
`[0, n-1, floor(n/2), floor(n/3), floor(2n/3), farC, nearC]` (farC/nearC by
distance to centroid), `farthestGreedy(pts, st, K)`, frozen `kmeansRun` (200
iterations), lowest inertia, earliest start on tie. At K=3 this is identical
to the frozen `kmeansMulti`. Frontier rooms are assigned by the frozen
plurality rule unchanged: `clusterOrder = [...new Set(groups.values())]` and
`reduce((best, group) => votes.get(group) > votes.get(best) ? group : best)`,
so ties keep the first label in `clusterOrder`; a room with no visited
neighbours stays unlabelled. Per-seed selected K and its g(K) values are filed
in the ledger.

## Arms on G1

- **FULL** — wfB explorer + K-selected tau-regularised spectral builder on
  G1 evidence (K chosen per seed on G1 visited-room graph).
- **FROZEN-k3** — same wfB explorer + B13 verbatim (K=3, dims=2), the frozen
  assumption placed on trial.
- **nb+B13** — non-backtracking explorer + B13 on G1 (direct rival control).
- **rand+B13** — random explorer + B13 on G1 (rig control).

## Predeclared probes and scoring

Balanced 24-pair probe set per seed, chosen deterministically before and
independently of the agent's walk. Candidate lists are all valid pairs
`(u, v)` with `u < v`, sorted lexicographically, then sampled with the frozen
`pickK(mulberry32(777000 + seed), list, n)` helper:
- 12 positive pairs: 3 intra-cluster pairs from each of the 4 clusters;
- 12 negative pairs: 2 cross-cluster pairs from each of the 6 cluster pairs.
24 probes × 40 seeds = 960 scored predictions per block. Prediction is
"same cluster" iff both endpoints have the same builder label (unobserved or
unlabelled rooms are assigned no label, so predict false — same rule as 3A).
Accuracy is the fraction of correct predictions on the 24 pairs. The walk can
change label coverage, but it cannot bias which pairs are probed.

## Gates (frozen before compute; scan is report-only and sets NO bar)

All gates must pass at BOTH calib and conf (conf = same values, full size,
fresh seeds):

1. **Carrying (FULL vs FROZEN-k3):** pooled correct-probe gap >= **+40 of 960**
   (average >= +1 probe per seed) AND sign gate: W >= 28 decided seeds and
   exact one-sided binomial p <= `4598479/2^40` (approximately 4.182292e-6;
   ties excluded; same alpha as 3A v5, required-wins table n'=28..40
   unchanged).
2. **Transfer control (FULL vs nb+B13):** pooled gap >= **+40 of 960** AND the
   same sign-v4 gate.
3. **Exact permutation check:** one-sided sign-flip permutation test (exact
   dynamic program) p < .01 for **both** comparisons (FULL-FROZEN-k3 and
   FULL-nb+B13).
4. **Rig:** pooled nb+B13 > rand+B13 on the 24 probes (fail voids the block,
   bars unmoved).
5. **Integrity:** ×2 bit-identical JSON output; identity assert 120/120 and
   GM0 `068a7f88`; G1 adjHash asserted; all seed blocks (scan, calib, conf)
   mutually disjoint.

Why +40 and not a scan-derived bar: the scan-to-calibration swings in 3A v1-v4
(+9/+18/+41/-12) showed a single scan draw is too noisy to set a bar. The
+40 floor is a pre-compute minimum effect size (+1 extra correct probe per seed
on average, ~+4.2% accuracy), intentionally modest; the significance and
permutation gates carry the statistical burden. Honest disclosure: no G1 pilot
data were used to choose +40, and the K-selection rule is stated here before
any G1 seed is scored.

## Seeds (all fresh, UNSCORED at this draft)

Max spent seed across all 51 filed ledgers is 118040. All 3B blocks below are
strictly greater than 118040, so there is no overlap. No reuse.
- scan: 119001-119040 (report-only; files G1 adjHash and selected-K diagnostics)
- calib: 120001-120040
- conf: 121001-121040

## Chain

Battery R1 (Leg1 exact reconstruction + Groq + Gemini ladder, raws verbatim)
-> adjudication -> 3B v1 scan driver built from frozen components (parse-checked
and smoke-tested on NON-RESERVED diagnostic seeds 1-3 only, never fired on
reserved seeds) -> owner countersign naming draft + driver hashes -> separate
fire order -> scan x1 report-only -> calib draft (same gates, G1 adjHash frozen)
-> battery -> driver -> countersign -> fire x2 -> conf draft (same values) ->
battery -> driver -> countersign -> fire x2 = 3B v1 verdict. Any FAIL rests
STOP, bars unmoved. No v2 without a new owner order + new draft judged only on
fresh seeds >= 122001. All prior verdicts (Stages 0-2, 3A v1-v5) stand
permanently and are never erased or retroactively rescued.
