# Stage 3B version 2 prereg DRAFT (2026-12-29) — UNCOUNTERSIGNED, NO COMPUTE

Owner order (2026-12-29): "Go for more 3B?" — a new 3B version on fresh seeds
after 3B v1 scan FAIL (`ed098762`, 3B v1 rests STOP with every bar unmoved).
This draft licenses nothing. No seed >= 122001 has been scored; v1's reserved
blocks 120001–121040 remain unscored and are not reused. Stage 3A standing
(3A5 ESTABLISHED claim-grade scoped) is untouched; 3C Novelty not started.

## What 3B v2 claims (plain English)

Can the mouse-side machinery (frontier-directed explorer + tau-regularised
spectral builder) carry to a fresh 4-cluster graph G1 when the builder is
allowed to (a) choose its cluster count K from evidence instead of freezing
k=3, and (b) denoise its labels with a short majority-refinement pass over the
doors it actually saw? What crosses between graphs is the frozen machinery
(explorer + builder code and hyperparameters); no GM0-derived theory, labels,
or weights are loaded or fed into G1 (the driver asserts GM0 identity as an
integrity check only). A PASS would certify transfer on G1 door-prediction
probes only, not across arbitrary graph topologies.

Why v2 exists (diagnosis of the spent v1 scan block, 119001–119040, no fresh
seed touched):
- v1's relative-eigengap rule `g(K)=(mu_K-mu_(K-1))/mu_K` over K in {2,3,4,5}
  picked K=2 on 20/40 seeds, K=3 on 12, K=4 on 8; K=2 lost −36 pooled to
  FROZEN-k3, K=3 tied by construction, K=4 gained +13. Overall pooled
  FULL−FROZEN −23, sign-v4 exact-p 0.962 → FAIL. The disclosed diagnostic risk
  (K != 4) realized.
- Spent-block pricing of four principled selectors (all mouse-side, no G1
  labels used): v1 relative K∈{2,3,4,5} −23; relative K∈{3,4,5} (never fewer
  than frozen k=3) +24; **absolute eigengap K∈{3,4,5}** +23 (K distribution
  {3:22, 4:16, 5:2}); fixed K=4 −6. Fixed K=4 fixes false cross-cluster merges
  (neg accuracy 9.25→10.4/12) but introduces false within-cluster splits (pos
  9.0→7.7/12) because spectral labels on a partially visited graph are noisy.
- Coverage is not the bottleneck: visited+frontier labels cover 62.15/64 rooms
  on average (min 57), so a farther-reaching frontier rule is not the fix.
- Adding **R=2 synchronous majority-refinement sweeps** over observed doors
  denoises the spectral labels: on the spent block, absolute-eigengap K∈{3,4,5}
  + R=2 reached mean accuracy 0.7948 (vs FROZEN-k3 0.7604, nb+B13 0.6823,
  rand+B13 0.6521), pooled FULL−FROZEN +33, FULL−nb+B13 +108, perm p 0.00324
  and 5.90e-7 respectively; FULL−nb+B13 sign-v4 W32/L3/T5 exact-p 2.09e-7 PASS.
  R=1 gave +31/+106 and R=3 +35/+110 — R=2 is the modest fixed pre-compute
  choice. Full priced table is in `stage3-3B-v2-battery-adjudication.md`.

Honest scope and structural disclosure (before any v2 seed scores):
1. An adaptive-K rule that defaults to K=3 on weak evidence **ties FROZEN-k3 on
   those seeds by construction**, so the v1 sign-v4 requirement (W >= 28
   decided of 40) against FROZEN-k3 is structurally unreachable whenever K=3
   is selected on more than 12 seeds (spent pricing: 22/40 K=3 → at most 18
   decided). Therefore v2's **primary carrying gate is FULL vs nb+B13** (the
   full frozen-machinery control: non-backtracking explorer + B13), with the
   same v1 pooled + sign-v4 + permutation bars; **FULL vs FROZEN-k3** becomes a
   **secondary K-transfer gate** with the same pooled +40 and permutation <.01
   bars but WITHOUT the sign-v4 W>=28 requirement, explicitly because of ties.
    This is a redesigned v2 test, not a bar move on v1: v1's FAIL stands, and
    v2 is judged only on fresh seeds >= 122001.
    Consequently, if Gate 2 passes while sign-v4 vs FROZEN-k3 would not, the
    certified claim is a distributional K-transfer gain (pooled + permutation)
    plus the bundled-system result of Gate 1, **not** per-seed sign dominance
    over FROZEN-k3. Any headline must state that scope explicitly.
2. FULL vs nb+B13 remains a **bundled machinery control** (different explorer
    AND different builder + smoothing), not an isolated ablation; only FULL vs
    FROZEN-k3 isolates the cluster-count/refinement change.
3. G1 is still an SBM graph from the same generator with 4×16 rooms and a
   different master seed — not an arbitrary task family. A PASS certifies
   cross-graph machinery transfer on G1 door-prediction probes only.

## Frozen substrate (verbatim from v1, unchanged)

- GM0 (identity assert only): 48 rooms, 3×16, p_in .22 / p_out .022,
  masterSeed 20261214, adjHash `068a7f88`. Every v2 driver must reproduce all
  120 frozen Stage 1 rows and assert GM0 `068a7f88` before scoring anything.
- G1: N=64 rooms, C=4, PER_CLUSTER=16, p_in .22 / p_out .022, masterSeed
  `20261215`, adjHash `16762d35` (filed at v1 scan, frozen unchanged).
- Explorer policy: wfB salt `12`, stay-put crash fix inherited from `907eb46e`
  (no doors => stay in place that step), 48-step evidence phase, no
  agent-facing cluster flag.
- Probes: balanced 24-pair set/seed (960/block), 12 positive (3 intra per
  cluster) + 12 negative (2 cross per cluster pair), lexicographic (u<v)
  candidate lists sampled with frozen `pickK(mulberry32(777000 + seed), ...)`,
  independent of the walk; unlabelled endpoints predict false.

## Builder v2 (frozen verbatim here, no implementer discretion)

Base builder is B13 verbatim: tau-regularised normalized Laplacian embedding on
the induced visited-room subgraph (`tau = mean degree`), `dims = K - 1`,
`kmeansMultiK` (7 deterministic starts `[0, n-1, floor(n/2), floor(n/3),
floor(2n/3), farC, nearC]`, `farthestGreedy`, frozen `kmeansRun` 200
iterations, lowest inertia, earliest start on tie), then the frozen frontier
plurality rule (`clusterOrder = [...new Set(groups.values())]`, strict `>`,
ties keep first label; unvisited frontier rooms labelled by plurality of their
observed visited neighbours).

**K-selection (absolute eigengap, floor k=3):** on the induced visited-room
subgraph form L = I - D^(-1/2) A D^(-1/2) with `jacobiEigen` (the same
unregularised Laplacian spectrum as v1's selector, NOT the tau-regularised
builder matrix; kept identical to v1's selector convention deliberately, so
v2's only changes are the K rule and refinement), sort eigenvalues ascending,
**discard all eigenvalues <= 1e-9** (including the trivial zero eigenvalue of
a connected component), and keep the first m = min(5, count) strictly positive
eigenvalues as `mu_1..mu_m`. `mu_0 := 0` is a synthetic gap baseline, not an
eigenvalue. If m < 3, fallback K=3. Otherwise evaluate candidates strictly in
ascending order K in {3,4,5} with K <= m, absolute eigengap
`d(K) = mu_K - mu_(K-1)`; update `bestK = K, bestD = d(K)`
**iff** `d(K) - bestD > 1e-12` (tie-break smallest K). The selected K is used
for dims = K−1 and kmeansMultiK(., K).

**R=2 majority refinement:** after the B13 visited labels and frontier
plurality labels are assigned, build the observed-edge adjacency from
`evidence.doors` (door lists of visited rooms only — no unobserved edges): an
edge `(u, v)` exists iff `v` was visited and `u` appears in `doors[v]` (symmetric
union). Let `lab` start as the builder's `groups` map. Perform exactly **2**
synchronous sweeps: read all votes strictly from an immutable copy `lab_old`,
write results into `lab_new`, then swap. For each room u (iterated in ascending
room-index order, irrelevant under synchronous semantics), count votes of its
observed neighbours' labels in `lab_old`; let `bestV` be the maximum vote count
(`bestV = 0` if u has no observed neighbours, since the symmetric observed-edge
adjacency has degree 0 at u); if u's current label has `bestV` votes, keep it;
otherwise pick the smallest label id with `bestV` votes. The resulting `lab` is
the model's `groups` for probe scoring.
No ground-truth labels or unobserved edges are ever used.

Arms on G1: FULL (wfB + v2 builder), FROZEN-k3 (wfB + B13 verbatim, K=3,
R=0), nb+B13 (non-backtracking + B13), rand+B13 (random + B13, rig control).

## Gates (frozen before compute; scan is report-only and sets NO bar)

All gates must pass at BOTH calib and conf (conf = same values, full size,
fresh seeds). Glosses: **pooled** = sum of per-seed correct-probe counts over
all 40 seeds (24 probes/seed × 40 = 960); **W** = number of decided seeds
(per-seed gap != 0) where FULL beats the named comparator; **sign-v4** = exact
one-sided binomial test of W successes in n' = W+L decided trials under H0
p = 1/2, with W >= 28 and p <= 4598479/2^40; **exact sign-flip permutation**
= exact dynamic program over the 40 per-seed gaps (1e9-scaled integer counts,
exact-rational recomputation at closeout) giving P(sum of a random-sign subset
>= observed pooled gap) under uniform independent sign flips.
1. **Primary carrying (FULL vs nb+B13):** pooled correct-probe gap >= **+40 of
    960** (average >= +1/seed, unchanged floor from v1) AND sign-v4 exact
    one-sided binomial p <= `4598479/2^40` = 4.182292286714073e-6 AND W >= 28
    decided seeds (ties excluded; exact required wins n'=28..40 =
    `26,27,28,28,29,30,30,31,32,32,33,34,34`; W>=28 is redundant for n'>=30
    but carried unchanged as an explicit floor) AND exact sign-flip permutation
    p < .01 (see Gate 3).
2. **Secondary K-transfer (FULL vs FROZEN-k3):** pooled >= **+40 of 960** AND
    exact sign-flip permutation p < .01. Sign-v4 W>=28 intentionally not applied
    here (structural ties when K=3 is selected, disclosed above); ties and W/L
    counts are still filed.
3. **Exact permutation check:** the exact sign-flip permutation p < .01 bar
    from Gates 1 and 2 applies to BOTH comparisons (restated here so no
    implementer treats it as secondary-only).
4. **Rig:** pooled nb+B13 > rand+B13 over the same 24 probes/seed × 40 =
    960 probes (fail voids the block, bars unmoved).
5. **Integrity:** x2 bit-identical JSON output; identity assert 120/120 and
   GM0 `068a7f88`; G1 adjHash `16762d35`; all seed blocks mutually disjoint.

+40 is the same pre-compute minimum effect size as v1 (+1 probe/seed average,
~+4.2% accuracy), NOT scan-derived and NOT raised or lowered after pricing.

## Seeds (all fresh, UNSCORED at this draft)

Max v1 spent seed = 119040; v1 reserved (unscored) = 120001–121040. All v2
blocks start strictly above both, with no overlap or reuse:
- scan: 122001–122040 (report-only; files selected-K distribution and R=2
  diagnostics; sets no bar)
- calib: 123001–123040
- conf: 124001–124040

## Chain

Battery R1 (Leg1 exact reconstruction + Groq + Gemini ladder, raws verbatim)
-> adjudication -> 3B v2 scan driver derived from v1 scan driver (frozen GM0
prefix verbatim, minimal diffs = K-selector + R=2 refinement + seeds/scope)
parse-checked and smoke-tested on NON-RESERVED diagnostic seeds 1-3 only,
never fired on reserved seeds -> owner countersign naming draft + driver
hashes -> separate fire order -> scan x1 report-only -> calib draft (same bars,
G1 adjHash frozen) -> battery -> driver -> countersign -> fire x2 -> conf draft
(same values) -> battery -> driver -> countersign -> fire x2 = 3B v2 verdict.
Any FAIL rests STOP with bars unmoved. Prior verdicts stand permanently:
3B v1 scan FAIL `ed098762`, 3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped.
