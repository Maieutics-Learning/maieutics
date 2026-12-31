# Stage 3B version 4 prereg DRAFT (2026-12-31) — UNCOUNTERSIGNED, NO COMPUTE

Standing owner order (2026-12-30): "Lets continue with things until we pass 3B."
This is a new 3B version after 3B v3 scan FAIL (`2ec6f07e`, v3 rests STOP with
every bar unmoved). This draft licenses nothing. **No seed >= 128001 has been
scored.** Countersign naming this draft + its scan driver hash, and then a
separate fire order, are still required before the scan fires. Every gate bar
is unchanged from v1/v2/v3; no bar is moved, no prior verdict is erased.

## Claim and mechanism under trial

Can the frozen explorer + builder machinery carry to a fresh graph G1 with a
different number of clusters (4×16 rooms versus GM0's 3×16) without being told
the cluster count? The named assumption on trial is the builder's cluster count
k=3. GM0 identity is asserted inside every driver as an integrity check only;
G1 is a new graph.

v3 failed on fresh seeds (`2ec6f07e`: FULL−FROZEN-k3 +30 vs +40, perm 0.0333;
FULL−nb+B13 +130 but sign-v4 exact-p 5.81e-5 vs 4.18e-6) despite passing both
gates on both spent pricing blocks. Spent-block diagnosis of v3 showed two
distinct defects in FULL's inference, both visible without any ground-truth
cluster labels or unvisited-room adjacency:

1. **Unstable K selection.** v2/v3 picked K by absolute eigengap of the
   normalized Laplacian on the *induced visited subgraph*. On v3's fresh scan it
   chose K=3 on 19/40 seeds and K=5 on 5/40; whenever K=3 is chosen, FULL is
   structurally identical to FROZEN-k3 on those seeds, capping the K-transfer
   gate. The spectral eigengap on a partially observed ~44-node induced subgraph
   is noisy.
2. **Local optima in the soft SBM EM.** v3 ran a single EM start from spectral
   kmeans + 2 majority-smoothing sweeps. On spent seeds with known-K diagnostics
   (pricing only, never a v4 rule), 3/40 seeds converged to a scrambled
   partition with near-uniform block probabilities (θ diagonal ≈ off-diagonal),
   costing ~4–10 correct probes/seed. Maximum-likelihood multi-start EM
   escapes those local optima using only the observed door rows.

**v4 FULL-side change (the only change from v3):** replace the single-start EM
with **BIC model selection over K∈{3,4,5} using multi-start missing-data soft
SBM EM**. For each candidate K, fit the same missing-data soft SBM as v3 by
running **4 deterministic initializations** and keeping the fit with maximum
observed-door log-likelihood; then choose K minimizing
`BIC(K) = -2*LL(K) + (K*(K+1)/2) * ln(nObs)` where `nObs` is the **total
count of unique evaluated room pairs in `v3ObsPairs`** (the number of observed
pair rows with at least one visited endpoint, not the number of visited rooms) (`v3ObsPairs`: all room pairs with at least one visited
endpoint; pairs with *both* endpoints unvisited are excluded entirely, never
treated as absent; no ground-truth adjacency, cluster IDs, or room-ID prior is
used). The selected K's best fit is FULL's final group map.

The 4 deterministic initializations for each K (all derived only from
`ev.doors` of visited rooms):
- **S1 (v3 init):** spectral kmeans on the induced visited subgraph with
  dims=K−1 + R=2 synchronous majority-refinement sweeps over observed doors
  (`smoothLabels`), then label compaction to K groups.
- **S2 (observed-adjacency spectral):** normalized tau-regularized Laplacian
  spectral embedding (K−1 nontrivial eigenvectors, tau = mean degree) of the
  symmetric observed-door adjacency over all 64 rooms, kmeans K clusters with 9
  fixed starts and lowest-inertia selection.
- **S3 (raw induced spectral):** spectral kmeans on the induced visited
  subgraph with dims=K−1, no smoothing, then label compaction to K groups.
- **S4 (compacted S2):** `v3NormalizeLabels(S2, K)` — deterministic
  compaction safeguard (identical to S2 when S2 already has exactly K groups).

Every start runs the **unchanged v3 `v3SoftSbmEM`**: 8 iterations, symmetric
block probabilities with prior strength λ=10 and prior mean pbar = observed
edge density, hard label updates from soft responsibilities. Deterministic
lowest-label tie-breaks inherited verbatim from v3. Existing complete preregs,
drivers, and closeouts for v1/v2/v3 remain the record of their versions; this
draft does not retroactively modify any rule, hash, or verdict.

## Frozen substrate, arms, probes, gates (UNCHANGED from v1/v2/v3)

- **GM0 (identity assert only):** 48 rooms 3×16, p_in .22 / p_out .022,
  masterSeed 20261214, adjHash `068a7f88`; Stage-1 official 120 trace hashes
  reproduced inside every driver or the driver stops.
- **G1 (test graph):** 64 rooms 4×16, p_in .22 / p_out .022, masterSeed
  20261215, adjHash `16762d35`, connected. Start node per seed fixed
  `startNode1(seed)`.
- **Explorer (frozen):** wfB frontier-biased policy, salt 12, 48 steps,
  stay-put crash fix inherited verbatim. Evidence = exact door lists of rooms
  entered (visited rooms); discovered-but-unentered frontier rooms are never
  given a door row.
- **Arms:** FULL (v4 method above), FROZEN-k3 (B13 spectral K=3 dims=2, R=0 on
  the FULL walker's evidence),
  nb+B13 (near-Bayes explorer + B13 K=3 on its own trace), rand+B13 (random
  explorer + B13 K=3). Only FULL is changed; FROZEN-k3, nb+B13, rand+B13,
  probes, and all score functions are byte-for-byte inherited from v3.
- **Probes:** predeclared balanced 24-pair set/seed (3 intra × 4 clusters = 12
  positive; 2 cross × 6 cluster pairs = 12 negative) = 960 answers per 40-seed
  block, independent of the agent's walk. `pairAcc` scores
  `(same predicted group) === (same true cluster)`.
- **Gates (frozen before any v4 seed scored; scan report-only sets NO bar):**
  all must pass at BOTH calib and conf (same values, full size, fresh seeds).
  Pass/fail is judged only on fresh seeds; every prior FAIL stands.
  1. **Primary carrying (FULL vs nb+B13):** pooled gap >= **+40 of 960** AND
     sign-v4 exact one-sided binomial `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}`
     over the observed decided seeds `n' = W + L`, compared against the FIXED
     alpha `4598479/2^40` = `4.182292286714073e-6` (the 40-trial tail
     inherited from 3A v4), AND W >= 28 decided seeds AND exact sign-flip
     permutation p < .01.
  2. **Secondary K-transfer (FULL vs FROZEN-k3):** pooled >= **+40 of 960**
     AND exact sign-flip permutation p < .01. Sign-v4 W>=28 intentionally not
     gated here (K=3 choices tie FROZEN-k3 structurally); W/L/T still filed.
  3. **Exact permutation check:** exact sign-flip DP over all 2^40 sign flips
     (one-sided, stored 1e9-scale DP corroborated by exact-rational DP at
     closeout).
  4. **Rig:** pooled nb+B13 − rand+B13 > 0 over the same 960 probes (fail voids
     the block).
  5. **Replication:** calib and conf each fired **×2 bit-identical**; scan ×1
     report-only. No bar is scan-derived.
- **Fresh seed blocks:** scan **128001–128040**, calib **129001–129040**, conf
  **130001–130040**. All strictly above max spent seed **125040** (15 filed
  Stage 3 ledgers) and above v1/v2/v3 reserved 120001–121040, 123001–124040,
  126001–127040. Zero overlap, zero reuse.

## Full spent-block pricing (POST-HOC, disclosures in full)

All variants below were priced ONLY on already-spent diagnostic blocks
119001–119040 (3B v1 scan), 122001–122040 (3B v2 scan), and 125001–125040
(3B v3 scan, 120 spent seeds total). No seed >= 128001 has been scored. Every
priced variant is a FULL-side change only; frozen components, probes, controls,
and gate bars are untouched. **Spent-block PASS is not evidence about fresh
seeds** — v3 passed its priced spent blocks with wide margins and then FAILED
on fresh seeds; v4 may do the same.

Algorithms priced with the same leak-free observation rule (`v3ObsPairs`,
observed door rows of visited rooms only; an initial v3 pricing harness leak of
unvisited-room true adjacency was caught and fixed before any decision):
- v3 single-start EM with eigengap K (baseline; reproduced v3's filed numbers
  on all three blocks).
- Oracle-K4 diagnostic (K=4 hard-fixed — **NOT eligible** as a rule because
  the transfer claim requires data-driven K; used only to check the EM ceiling).
- BIC K selection with spectral init, BIC with smooth init, observed-adjacency
  spectral init with eigengap K, dual-start with eigengap K, multi-start EM
  with eigengap K, and **multi-start EM + BIC K selection (chosen v4 rule)**.
- λ and R sensitivity on the oracle-K4 diagnostic (λ 0.1..20 × R 8..40):
  mean accuracy plateau 0.809–0.819, showing local optima rather than prior
  strength or iteration count was the remaining bottleneck.

Chosen v4 rule (BIC K + 4-start EM, λ=10, R=8) on all three spent blocks:

| Spent block | K chosen (of 40) | FULL−FROZEN pooled / exact perm | FULL−nb+B13 pooled / exact perm | sign-v4 vs NB (W/L/T, exact-p) | sign-v4 vs FROZEN (W/L/T, diagnostic) | Rig |
|---|---|---|---|---|---|---|
| v1spent 119001–119040 | {3:3, 4:37} | **+71** / 1.354e-5 | **+146** / 2.743e-9 | **34/3/3, 6.166e-8 PASS** | 28/7/5, 2.541e-4 | PASS |
| v2spent 122001–122040 | {3:2, 4:38} | **+81** / 2.290e-7 | **+174** / 4.366e-11 | **35/1/4, 5.384e-10 PASS** | 33/3/4, 1.136e-7 | PASS |
| v3spent 125001–125040 | {3:4, 4:36} | **+79** / 1.281e-7 | **+179** / 4.948e-10 | **35/3/2, 3.339e-8 PASS** | 28/3/9, 2.325e-6 | PASS |

Comparison alternatives on the same three blocks (pooled FF / FN; sign-v4 vs
NB): v3 baseline +56/+131 p2.09e-7 (119001), +62/+155 p2.70e-9 (122001),
+30/+130 p5.81e-5 FAIL (125001); multi-start with eigengap K +67/+142
p9.71e-9, +60/+153 p5.38e-10, +56/+156 p2.13e-6; BIC with smooth-only init
+60/+135 p9.71e-9 (119001); BIC with spectral-only init +51/+126 p1.14e-7
(119001); observed-adjacency spectral with eigengap K +59/+134 p6.17e-8
(119001); oracle-K4 single-start +52/+127 p1.14e-7 (119001, ~0.815 mean
accuracy), showing prior strength and iteration count alone do not fix the
local-optimum problem. Chosen v4 is the only
priced design with wide margins on all three spent blocks, and it selects K
from observed data rather than assuming 4 (the oracle-K4 diagnostic was
explicitly rejected as a rule). Full priced tables are retained in private
working notes (`scratch/v4-spent-pricing.json`) for reconstruction; the
summary above discloses every design family and its outcome.

## Exact reconstruction checks (Leg 1)

- Probes: 12 positive + 12 negative = 24/seed; 24 × 40 = 960/block; pooled +40
  = +1 correct probe/seed average.
- sign-v4 alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, plus W >= 28; required wins for
  n'=28..40 = `26,27,28,28,29,30,30,31,32,32,33,34,34` (computed exactly).
- All 15 filed Stage 3 scan/calib/conf ledgers parsed: max spent seed
  **125040**, min 105001. Reserved 128001/129001/130001 are absent from all
  15 ledgers and disjoint from all earlier reserved blocks.
- GM0 adjHash `068a7f88`; G1 adjHash `16762d35`, masterSeed 20261215.

## Limitations, scope, and what would falsify

A scan PASS (if it occurs) only licenses the predeclared calib draft at the
same bars; it is report-only and sets no bar. A PASS at calib licenses conf at
the same bars on fresh seeds. Only a PASS at both calib ×2 and conf ×2 on
fresh seeds with all frozen gates, identity 120/120, and no driver defect would
establish 3B Transfer at the corresponding grade, scoped to this one frozen 64-
room 4-cluster G1 family and the 48-step walk / 24-pair probe protocol — not a
claim about arbitrary graphs, arbitrary cluster counts, or arbitrary task
transfers. A scan FAIL terminates the version (no calib or conf fires); any FAIL at
any step rests STOP with every bar unmoved and no tuning;
prior v1/v2/v3 FAILs and 3A5 ESTABLISHED claim-grade scoped stand untouched.
The strongest falsification of the v4 mechanism is a fresh-seed scan where BIC
selects K=3 on many seeds or multi-start EM still lands in scrambled
partitions, reproducing the v3 failure mode.
