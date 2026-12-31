# Stage 3B version 4 CALIBRATION prereg DRAFT (2026-12-31) — UNCOUNTERSIGNED, NO COMPUTE

Standing owner order (2026-12-30/31): "Lets continue with things until we pass
3B." Filed after the report-only 3B v4 scan **met all frozen gate criteria** (ledger
`d726caa0`, `stage3-3B-v4-scan-closeout.md`; report-only sets no bar), which
licensed this predeclared calib draft at the **same frozen bars**. This draft licenses nothing. **No seed >= 129001 has
been scored.** Owner countersign naming this draft + its calib driver hash, and
then a separate fire order, are required before calib fires (×2 bit-identical).
No bar is moved, no prior verdict is erased: 3B v1 `ed098762`, v2 `4817c5c1`,
v3 `2ec6f07e` scan FAILs stand STOP with bars unmoved, 3A v1–v4 FAILs stand,
3A5 ESTABLISHED claim-grade scoped. Stage 3C Novelty not started.

## Claim, mechanism, and frozen bars (verbatim from v4 scan prereg)

Can the frozen explorer + builder machinery carry to a fresh graph G1 with a
different number of clusters (4×16 rooms versus GM0's 3×16) without being told
the cluster count? The named assumption on trial is the builder's cluster count
k=3. GM0 identity is asserted inside every driver as an integrity check only;
G1 is a new graph.

v4 FULL-side change (the only change from v3): replace single-start EM with
**BIC model selection over K∈{3,4,5} using multi-start missing-data soft SBM
EM**. For each candidate K, fit the unchanged v3 missing-data soft SBM
(`v3SoftSbmEM`, λ=10, R=8, prior mean pbar = observed edge density) from **4
deterministic initializations** derived only from observed doors of visited
rooms (S1 v3 spectral+smooth2; S2 observed-adjacency normalized Laplacian
spectral; S3 raw induced spectral; S4 compaction of S2), keeping the fit with
maximum observed-door log-likelihood; then choose K minimizing
`BIC(K) = -2*LL(K) + (K*(K+1)/2) * ln(nObs)` where `nObs` is the total count
of unique evaluated room pairs in `v3ObsPairs` (rows with at least one visited
endpoint; pairs with *both* endpoints unvisited are excluded entirely, never
treated as absent; no ground-truth adjacency, cluster IDs, or room-ID prior).
The selected K's best fit forms FULL's final partition estimate for probe
evaluation. Ties are broken deterministically by order: for equal BIC, the
smaller K in {3,4,5} wins (`bic < best.bic`); for equal observed-door
log-likelihood among starts, the earlier start in S1..S4 wins (`ll > best.ll`).
`nObs` is the number of rows in `v3ObsPairs`. FROZEN-k3 (B13 spectral K=3
dims=2 R=0 on the FULL walker's evidence), nb+B13 (near-Bayes explorer +
the same B13 K=3 on its own trace) and rand+B13 (random explorer + the same
B13 K=3 on its own trace) are unchanged verbatim.

Frozen substrate: GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`
(120 Stage-1 trace hashes asserted inside every driver); G1 64 rooms 4×16
p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`; wfB explorer
salt 12, 48 steps, stay-put fix inherited; balanced predeclared 24-pair
probe set/seed (12 positive + 12 negative) = 960/block independent of the walk.

**Gates (frozen before any v4 seed scored; identical at scan, calib and conf):**
1. **Primary carrying (FULL vs nb+B13):** pooled gap >= **+40 of 960** AND
   sign-v4 exact one-sided binomial `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}`
   over observed decided seeds `n' = W + L` against FIXED alpha
   `4598479/2^40 = 4.182292286714073e-6`, AND W >= 28, AND exact sign-flip
   permutation p < .01.
2. **Secondary K-transfer (FULL vs FROZEN-k3):** pooled >= **+40 of 960** AND
   exact sign-flip permutation p < .01. No sign-v4 floor on this arm by
   predesign (K=3 choices tie FROZEN-k3 structurally); W/L/T still filed.
3. **Exact permutation check:** exact sign-flip DP over all 2^40 sign flips
   (one-sided; stored 1e9-scale DP corroborated by exact-rational DP at
   closeout).
4. **Rig:** pooled nb+B13 − rand+B13 > 0 over the same 960 probes (fail voids
   the block).
5. **Replication:** calib fired **×2 bit-identical** on fresh seeds
   **129001–129040**; conf later fires ×2 bit-identical on fresh seeds
   **130001–130040**. Bit-identical means the full ledger JSON, including its
   canonical hash, is byte-for-byte identical across the two fires (the driver
   also asserts row-by-row equality internally). No bar is scan-derived and
   gate evaluation never alters a bar.

## What the scan PASS does and does not license

The scan (128001–128040, ×1 report-only, ledger `d726caa0`) met all frozen
gate criteria: FULL−nb+B13 pooled +170, sign-v4 W35/L2/T3 exact-p 5.12227e-9,
permutation 4.22006e-10 exact-rational; FULL−FROZEN-k3 pooled +95, permutation
1.18399e-6 exact-rational; rig +42; BIC selected K {3:3, 4:37}. That scan set
**no bar** and **licenses only this calib draft** at the same frozen bars. A
calib PASS (×2) licenses a conf draft at the same bars on fresh seeds
130001–130040 (×2). **Only PASS at both calib ×2 and conf ×2 establishes 3B
Transfer at claim grade**, scoped to this one frozen 64-room 4-cluster G1
family and the 48-step walk / 24-pair probe protocol — not arbitrary graphs,
cluster counts, or task transfers. Any FAIL rests STOP with every bar unmoved
and no tuning; no seed is reused.

## Spent-block pricing and fresh-seed disclosure (post-hoc, unchanged from scan draft)

All pricing was performed only on spent blocks 119001/122001/125001 (120 seeds)
before any fresh seed scored; alternatives priced and rejected included v3
baseline, oracle-K4 diagnostic (rejected as a rule), BIC spectral-only /
smooth-only, observed-adjacency spectral with eigengap K, and multi-start EM
with eigengap K. Chosen v4 rule gave FULL−FROZEN +71/+81/+79 and FULL−nb
+146/+174/+179 with sign-v4 PASS on all three spent blocks. Full disclosure is
in `stage3-3B-v4-prereg-DRAFT.md` and
`stage3-3B-v4-battery-adjudication.md`. Spent-block PASS is not evidence about
fresh seeds: v2 and v3 both passed spent pricing and then FAILED on their fresh
scans; v4's own scan PASS is report-only.

## Exact reconstruction checks (Leg 1)

- Probes: 12 positive + 12 negative = 24/seed; 24 × 40 = 960/block; pooled +40
  = +1 correct probe/seed average.
- sign-v4 alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, W >= 28; required wins for
  n'=28..40 = `26,27,28,28,29,30,30,31,32,32,33,34,34` (exact).
- All 16 filed Stage 3 scan/calib/conf ledgers parsed: min 105001, max spent
  **128040** (v4 scan). Calib 129001–129040 and conf 130001–130040 are absent
  from every filed ledger, mutually disjoint, strictly above 128040, and above
  all earlier unscored reserved blocks (120001–121040, 123001–124040,
  126001–127040, 128001–128040 spent).
- GM0 adjHash `068a7f88`; G1 adjHash `16762d35`, masterSeed 20261215.

## Limitations, scope, and what would falsify

A FAIL at calib terminates v4 with every bar unmoved and no conf fire. A PASS
at calib alone is calib grade, not claim grade. The strongest falsification of
the v4 mechanism is that BIC K selection or multi-start EM transfers on one
fresh scan block but not on independent ×2 calibration seeds, reproducing the
v3 failure mode.
