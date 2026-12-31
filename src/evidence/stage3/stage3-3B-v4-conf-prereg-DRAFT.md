# Stage 3B version 4 CONFIRMATORY prereg DRAFT (2026-12-31) — UNCOUNTERSIGNED, NO COMPUTE

Standing owner order (2026-12-30/31): "Lets continue with things until we pass
3B." Filed after the report-only 3B v4 scan **met all frozen gate criteria**
(ledger `d726caa0`, `stage3-3B-v4-scan-closeout.md`) and the independent
**calib PASS ×2 bit-identical** (ledger `2b9ceba4`,
`stage3-3B-v4-calib-closeout.md`), which together license this predeclared
confirmatory draft at the **same frozen bars**. This draft licenses nothing.
**No conf seed (130001–130040) has been scored.** Owner countersign naming this draft +
its conf driver hash, and then a separate fire order, are required before conf
fires (×2 bit-identical on fresh seeds **130001–130040**). No bar is moved, no
prior verdict is erased: 3B v1 `ed098762`, v2 `4817c5c1`, v3 `2ec6f07e` scan
FAILs stand STOP with bars unmoved, 3A v1–v4 FAILs stand, 3A5 ESTABLISHED
claim-grade scoped. Stage 3C Novelty not started.

## Claim, mechanism, and frozen bars (verbatim from v4 scan/calib preregs)

Can the frozen explorer + builder machinery carry to this fresh graph G1 with
a different number of clusters (4×16 rooms versus GM0's 3×16) without being
told the cluster count (scoped to this one frozen G1 family)? The named assumption on trial is the builder's cluster count
k=3; FULL's BIC K selection is explicitly allowed to override that starting
hypothesis from the mouse's own observed evidence. GM0 identity is asserted
inside every driver as an integrity check only; G1 is a new graph.

v4 FULL-side change (the only change from v3): replace single-start EM with
**BIC model selection over K∈{3,4,5} using multi-start missing-data soft SBM
EM**. For each candidate K, fit the unchanged v3 missing-data soft SBM
(`v3SoftSbmEM`, λ=10, R=8, prior mean pbar = observed edge density) from **4
deterministic initializations** derived only from observed doors of visited
rooms (S1 v3 spectral+smooth2; S2 observed-adjacency normalized Laplacian
spectral; S3 raw induced spectral; S4 compaction of S2), keeping the fit with
maximum observed-door log-likelihood. Here `LL` is the sum over observed pair
rows of `y*log(theta[a][b]) + (1-y)*log(1-theta[a][b])`, with symmetric block
probabilities `theta[a][b] = theta[b][a]` smoothed by prior strength λ=10 and
prior mean pbar = observed edge density (`v4SbmLL` in the countersigned driver).
Then choose K minimizing `BIC(K) = -2*LL(K) + (K*(K+1)/2) * ln(nObs)` where the
parameter count `p = K*(K+1)/2` parameterizes the symmetric block probability
matrix, with cluster mixture priors omitted from the BIC penalty by design, and
`nObs` is the total count of unique evaluated room pairs in `v3ObsPairs` (all
room pairs with at least one visited endpoint; pairs with *both* endpoints
unvisited are excluded entirely, never treated as absent; no ground-truth
adjacency, cluster IDs, or room-ID prior). Ties are broken deterministically
by order: iterating K ascending in {3,4,5}, a candidate replaces the current
best only on strictly lower BIC (`bic < best.bic`), so the smaller K is kept on
a tie; iterating starts S1..S4, a start replaces the best only on strictly
higher LL (`ll > best.ll`), so the earlier start is kept on a tie. S1–S4 are
defined by the frozen code identifiers `smoothLabels`+`buildModelForK` (S1),
`v4ObsSpectralInit` (S2), `buildModelForK` (S3) and `v3NormalizeLabels` (S4)
in the countersigned v4 scan driver `77e0c066…`. The selected K's best fit
forms FULL's final partition estimate for probe evaluation; a probe pair (u,v)
is scored correct iff `(same predicted group) === (same true cluster)`. FROZEN-k3 (B13 spectral
K=3 dims=2 R=0 on the FULL walker's evidence), nb+B13 (near-Bayes explorer +
the same B13 K=3 on its own trace) and rand+B13 (random explorer + the same
B13 K=3 on its own trace) are unchanged verbatim.

Frozen substrate: GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`
(120 Stage-1 trace hashes asserted inside every driver); G1 64 rooms 4×16
p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`; wfB explorer
salt 12, 48 steps, stay-put fix inherited; balanced predeclared 24-pair
probe set/seed (12 positive + 12 negative) = 960/block independent of the walk.
The frozen wfB explorer (salt 12, 48 steps, stay-put fix) is deterministic per
seed and cannot be altered by the agent; the probe set is fixed before the
walk and does not depend on it.

**Gates (frozen before any v4 seed scored; identical at scan, calib and conf):**
1. **Primary carrying (FULL vs nb+B13):** pooled gap >= **+40 of 960** AND
   sign-v4 exact one-sided binomial `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}`
   over observed decided seeds `n' = W + L` (W = number of seeds where FULL
   beats the arm on the 24-pair probe score, L = opposite, T = ties) under the
   fair-coin null on decided-seed signs, against FIXED alpha
   `4598479/2^40 = 4.182292286714073e-6`, AND W >= 28, AND exact sign-flip
   permutation p < .01.
2. **Secondary K-transfer (FULL vs FROZEN-k3):** pooled >= **+40 of 960** AND
   exact sign-flip permutation p < .01. No sign-v4 floor on this arm by
   predesign (K=3 choices tie FROZEN-k3 structurally); W/L/T still filed.
3. **Exact permutation check:** one-sided exact sign-flip DP over all 2^40
   sign flips, whose test statistic is the sum of per-seed probe-score
   differences `sum_i s_i (FULL_i - Baseline_i)` with `s_i in {-1,+1}`
   (stored 1e9-scale DP corroborated by exact-rational DP at closeout).
4. **Rig:** pooled nb+B13 − rand+B13 > 0 over the same 960 probes (fail voids
   the block).
5. **Replication:** conf fired **×2 bit-identical** on fresh seeds
   **130001–130040**, meaning the full ledger JSON including its canonical
   hash is byte-for-byte identical across the two fires of the same
   deterministic driver with no state carryover (the driver also asserts
   row-by-row equality internally). CONF never alters a bar; any bar change
   voids the block. No bar is scan-derived.

## What scan and calib licensed, and what conf would establish

- Scan (128001–128040, ×1 report-only, ledger `d726caa0`): met all frozen gate
  criteria (FULL−nb +170, sign-v4 5.122e-9, perm 4.220e-10 exact; FULL−FROZEN
  +95, perm 1.184e-6 exact; rig +42; BIC K {3:3, 4:37}). Set **no bar**;
  licensed only the calib draft at the same bars.
- Calib (129001–129040, ×2 bit-identical, ledger `2b9ceba4`): **PASS** at the
  same frozen bars (FULL−nb +141, sign-v4 W33/L3/T4 exact-p 1.136e-7, perm
  9.110e-9 exact; FULL−FROZEN +67, perm 1.075e-5 exact; rig +47; BIC K
  {3:2, 4:38}). Calib grade only.
- Conf (130001–130040, ×2 bit-identical): **PASS establishes 3B Transfer at
  claim grade**, scoped to this one frozen 64-room 4-cluster G1 family and
  the 48-step walk / 24-pair probe protocol — not arbitrary graphs, cluster
  counts, or task transfers. Any FAIL rests v4 STOP with every bar unmoved and
  no tuning; no seed is reused.

## Spent-block pricing and fresh-seed disclosure (post-hoc, unchanged)

All pricing was performed only on spent blocks 119001/122001/125001 (120 seeds)
before any fresh seed scored; alternatives priced and rejected included v3
baseline, oracle-K4 diagnostic (rejected as a rule), BIC spectral-only /
smooth-only, observed-adjacency spectral with eigengap K, and multi-start EM
with eigengap K. Full disclosure in `stage3-3B-v4-prereg-DRAFT.md` and
`stage3-3B-v4-battery-adjudication.md`. Spent-block PASS is not evidence about
fresh seeds: v2 and v3 both passed spent pricing and then FAILED on their fresh
scans. Only fresh-seed scan + calib + conf count.

## Exact reconstruction checks (Leg 1)

- Probes: 12 positive + 12 negative = 24/seed; 24 × 40 = 960/block; pooled +40
  = +1 correct probe/seed average.
- sign-v4 alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, W >= 28; required wins for
  n'=28..40 = `26,27,28,28,29,30,30,31,32,32,33,34,34` (exact).
- All 17 filed Stage 3 scan/calib/conf ledgers parsed: min 105001, max spent
  **129040** (v4 calib). Conf 130001–130040 is absent from every filed ledger,
  strictly above 129040, and disjoint from all earlier blocks (including
  v4 scan 128001–128040 spent and v4 calib 129001–129040 spent).
- GM0 adjHash `068a7f88`; G1 adjHash `16762d35`, masterSeed 20261215.

## Limitations, scope, and what would falsify

A FAIL at conf terminates v4 with every bar unmoved (calib PASS stands at calib
grade; no claim). The strongest falsification of the v4 mechanism is that BIC
K selection or multi-start EM passed one scan and one calib block but fails on
independent ×2 confirmation seeds, reproducing the earlier v1–v3 failure mode.
