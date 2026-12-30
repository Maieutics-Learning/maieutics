# Stage 3B version 3 prereg DRAFT (2026-12-30) — UNCOUNTERSIGNED, NO COMPUTE

Owner standing order (2026-12-30): "Lets continue on 3B until we get a working variant."
This is a new 3B version after 3B v2 scan FAIL (`4817c5c1`, v2 rests STOP with
every bar unmoved). This draft licenses nothing. No seed >= 125001 has been
scored; v1 (119001–119040) and v2 (122001–122040) spent diagnostic blocks, and
the unscored reserved blocks 120001–121040 / 123001–124001, are untouched by
v3's reserved blocks. Stage 3A standing (3A5 ESTABLISHED claim-grade scoped)
is untouched; 3C Novelty not started.

## What 3B v3 claims (plain English)

Can the mouse-side machinery carry to G1 when the v2 majority-refinement pass is
replaced by **missing-data soft EM for an SBM over the door rows the mouse
actually observed**? A visited room's door list is complete over all 64 rooms,
so a 48-step walk observes ~75% of the unordered room pairs; the visited-induced
spectral embedding uses only a fraction of that evidence and discards the rest.
A likelihood-based classifier that treats unobserved pairs as missing (not
absent) can use those extra rows to label frontier and visited rooms alike.
What crosses between graphs is the frozen machinery (explorer + builder code
and hyperparameters); no GM0-derived theory, labels, or weights are loaded or
fed into G1 (the driver asserts GM0 identity as an integrity check only). A PASS
would certify transfer on G1 door-prediction probes only, not across arbitrary
graph topologies.

## Honest post-hoc disclosure (spent-block pricing only)

All design exploration below used **only already-spent diagnostic blocks**
119001–119040 (3B v1 scan) and 122001–122040 (3B v2 scan); no fresh seed was
scored, and no earlier verdict was altered. Every exhausted alternative below is
filed, not hidden:

- **Pricing 1 (spectral variants):** tau-regularised eigengap (+12/+87 pooled
  vs FROZEN-k3 on [v1spent, v2spent]), relative tau eigengap (+5/+98), fixed
  K=4 (+16/+7), R=0 much worse; v2's unregularised absolute eigengap + R=2
  majority smoothing remained best (+33/+108).
- **Pricing 2 (K=3,4,5 spectral co-cluster ensembles):** `ENS3Q1_R2` best on
  v2 primary sign (W33/L4/T3, exact-p 5.42e-7) but missed v2 secondary perm
  (.0104 > .01) and v1 vs F3 perm (.041). `ENS3Q2_R2` passed v1 but failed v2.
  Fixed K=3 + R=2 passed v2 both gates but failed v1 perm (.145).
- **Pricing 3 (embedding all discovered rooms):** −89 to −100 pooled vs
  FROZEN-k3 — catastrophic, rejected.
- **Pricing 4 (modularity-style local moving on observed doors, γ∈{.5,1,1.5,2},
  R∈{2,4,6}):** best v1spent pooled vs F3 −13 to +25 and vs v2 −13 to +36;
  never beat v2 on the primary sign gate. Rejected.
- **Pricing 5 (missing-data SBM EM, hard and soft):** hard EM (ICM) reached
  +23/+28 vs F3 for K=3 but failed v1 perm; **soft EM with v2's adaptive K
  initialization cleared both gates on both spent blocks with wide margins.**
  Crucially, the first pricing harness accidentally read true adjacency rows
  for unvisited rooms; this was caught and fixed before any decision: the
  final harness computes every observed edge indicator solely from visited
  rooms' `ev.doors` lists, and bit-identical results were reconfirmed (JSON
  hash `45522fb1` before/after the fix, because the observed rows are
  symmetric and already equivalent).
- **Pricing 6 (robustness grid, 144 variants):** for v2's adaptive-K
  initialization with K=selK, **all 16 combinations** of prior strength
  λ∈{2,5,10,20} and iterations R∈{4,6,8,12} passed both v2 gates on both
  spent blocks (primary FULL−nb+B13 pooled ≥+125, sign-v4 PASS, perm <.001;
  secondary FULL−FROZEN-k3 pooled ≥+48, perm ≤.001). **λ=10, R=8** is a
  mid-plateau, fixed pre-compute choice (not tuned on any fresh seed).
  On the two spent blocks, λ=10/R=8 gives:
  v1spent FULL−FROZEN +56 (perm 0.00029) / FULL−nb +131 (perm 4.9e-8,
  sign-v4 W32/L3/T5 exact-p 4.9e-8 PASS); v2spent +62 (perm 2.4e-7) /
  +155 (perm 2.0e-10, W36/L2/T2 PASS). Rig nb>rand PASS on both.

A spent-block PASS is **not** evidence about fresh seeds; v2 also passed its
priced spent block and then FAILED on its fresh scan (`4817c5c1`). All prior
verdicts stand permanently: 3B v1 FAIL `ed098762`, 3B v2 FAIL `4817c5c1`,
3A v1–v4 FAILs, 3A5 ESTABLISHED claim-grade scoped.

## Frozen substrate (verbatim from v1/v2, unchanged)

- GM0 (identity assert only): 48 rooms, 3×16, p_in .22 / p_out .022,
  masterSeed 20261214, adjHash `068a7f88`. Every v3 driver must reproduce all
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

## Builder v3 (frozen verbatim here, no implementer discretion)

Base builder is v2 verbatim: B13 tau-regularised normalized Laplacian embedding
on the induced visited-room subgraph (`tau = mean degree`), `dims = K - 1`,
`kmeansMultiK` (7 deterministic starts, `farthestGreedy`, 200 iterations,
lowest inertia, earliest start on tie), frontier plurality rule, absolute
eigengap K∈{3,4,5} on the unregularised visited-induced Laplacian
(`jacobiEigen`, eigenvalues <= 1e-9 discarded, `mu_0 := 0`, `d(K)=mu_K−mu_(K−1)`,
strict ascending update tie-break smallest K, floor K=3), then v2's R=2
synchronous majority refinement over observed-door adjacency
(`obsAdjacency` + `smoothLabels`), giving `initGroups`. Any of the 64 rooms
absent from `initGroups` starts with label 0.

**Missing-data soft SBM EM (FULL model only, K = selected K, λ = 10, R = 8):**
1. Observed pair set `O = {(u,v) : 0<=u<v<64, u or v is visited}`. The
   indicator `y_uv` is 1 iff `(v in ev.doors[u])` for visited `u` or
   `(u in ev.doors[v])` for visited `v`; pairs with both endpoints unvisited
   are unobserved and excluded entirely (never treated as absent). Only the
   visited rooms' observed door lists are consulted — no true adjacency row of
   an unvisited room is ever read.
2. Initial hard labels `z_u` from `initGroups`, compacted/expanded
   deterministically to exactly K classes 0..K−1 (if fewer than K classes:
   split largest class by odd/even ascending room index; if more: merge
   smallest into largest by count), tie-break smallest class id. Global
   observed edge density `pbar = mean(y_uv)` over `O`.
3. Initial symmetric edge-probability matrix `theta[a][b]=theta[b][a] =
   clamp((e_ab + lambda*pbar)/(n_ab + lambda), 1e-4, 1-1e-4)` where `n_ab` is
   the number of observed pairs assigned (a,b) and `e_ab` the number with
   y=1; `lambda = 10`.
4. Repeat exactly **8** synchronous soft-EM iterations (all posterior
   responsibilities read from immutable `z` and `theta`, then labels replaced):
   - For each room u in ascending order 0..63: score
     `s_u(a) = sum_{(u,v) in O} [ y_uv * log(theta[a][z_v]) +
     (1-y_uv) * log(1 - theta[a][z_v]) ]` (using precomputed log tables over
     incident observed pairs); set posterior
     `w_u(a) = exp(s_u(a) - max_a s_u(a)) / sum_a exp(...)`.
   - Expected edge counts over `O`:
     `num[a][b] = sum w_u(a) w_v(b) y_uv`,
     `den[a][b] = sum w_u(a) w_v(b)`.
     Symmetrized M-step:
     `theta[a][b]=theta[b][a] = clamp((num[a][b]+num[b][a]+lambda*pbar) /
     (den[a][b]+den[b][a]+lambda), 1e-4, 1-1e-4)`.
   - New hard label `z_u = argmax_a w_u(a)` (ties: smallest class id).
5. Final `groups` map is `z` over all 64 rooms; used directly for probe
   scoring (24 probes/seed). No ground-truth labels, no unobserved edges, and
   no GM0 state are used.

Arms on G1: FULL (wfB + v3 builder), FROZEN-k3 (wfB + B13 verbatim, K=3,
R=0), nb+B13 (non-backtracking + B13), rand+B13 (random + B13, rig control).

## Gates (UNCHANGED from v1/v2; frozen before compute; scan report-only sets NO bar)

All gates must pass at BOTH calib and conf (conf = same values, full size,
fresh seeds); scan is x1 report-only. Glosses: **pooled** = sum of per-seed
correct-probe counts over all 40 seeds (24 probes/seed × 40 = 960); **W** =
number of decided seeds (per-seed gap != 0) where FULL beats the named
comparator; **sign-v4** = exact one-sided binomial test of W successes in
n' = W+L decided trials under H0 p = 1/2, with W >= 28 and
p <= 4598479/2^40 = 4.182292286714073e-6; **exact sign-flip permutation** =
exact dynamic program over the 40 per-seed gaps (1e9-scaled integer counts,
exact-rational recomputation at closeout) giving P(sum of a random-sign subset
>= observed pooled gap) under uniform independent sign flips.
1. **Primary carrying (FULL vs nb+B13):** pooled correct-probe gap >= **+40 of
     960** AND sign-v4 exact one-sided binomial p <= `4598479/2^40` AND
     W >= 28 decided seeds AND exact sign-flip permutation p < .01.
2. **Secondary K-transfer (FULL vs FROZEN-k3):** pooled >= **+40 of 960** AND
     exact sign-flip permutation p < .01. Sign-v4 W>=28 intentionally not
     applied here because adaptive K still picks K=3 on some seeds, tying
     FROZEN-k3 by construction (spent pricing: 22/40 K=3 → at most 18
     decided); ties and W/L counts are still filed. Passing Gate 2 without
     sign-v4 vs FROZEN certifies distributional K-transfer plus the bundled
     system result of Gate 1, not per-seed sign dominance over FROZEN-k3.
3. **Exact permutation check:** the exact sign-flip permutation p < .01 bar
     applies to BOTH comparisons.
4. **Rig:** pooled nb+B13 > rand+B13 over the same 960 probes (fail voids the
   block, bars unmoved).
5. **Integrity:** x2 bit-identical JSON output; identity assert 120/120 and
   GM0 `068a7f88`; G1 adjHash `16762d35`; all seed blocks mutually disjoint.

+40 is the same pre-compute minimum effect size as v1/v2 (+1 probe/seed
average, ~+4.2% accuracy), NOT scan-derived and NOT raised or lowered after
pricing. FULL vs nb+B13 remains a bundled machinery control (different
explorer AND different builder), not an isolated ablation. G1 is still an SBM
graph from the same generator with 4×16 rooms and a different master seed — a
PASS certifies cross-graph machinery transfer on G1 door-prediction probes
only.

## Seeds (all fresh, UNSCORED at this draft)

Max spent seed = 122040; max v2 reserved = 124040. All v3 blocks start
strictly above both, with no overlap or reuse:
- scan: 125001–125040 (report-only; files K distribution and EM diagnostics;
  sets no bar)
- calib: 126001–126040
- conf: 127001–127040

## Chain

Battery R1 (Leg1 exact reconstruction + Groq + Gemini ladder, raws verbatim)
-> adjudication -> 3B v3 scan driver derived from v2 scan driver (frozen GM0
prefix verbatim, minimal diffs = missing-data soft SBM EM replacing R=2
majority smoothing + seeds/scope/EM diagnostics) parse-checked and smoke-tested
on NON-RESERVED diagnostic seeds 1–3 only, never fired on reserved seeds ->
owner countersign naming draft + driver hashes -> separate fire order -> scan
x1 report-only -> calib draft (same bars, G1 adjHash frozen) -> battery ->
driver -> countersign -> fire x2 -> conf draft (same values) -> battery ->
driver -> countersign -> fire x2 = 3B v3 verdict. Any FAIL rests STOP with bars
unmoved. Prior verdicts stand permanently: 3B v1 FAIL `ed098762`, 3B v2 FAIL
`4817c5c1`, 3A5 ESTABLISHED claim-grade scoped.
