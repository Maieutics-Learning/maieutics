# Stage 1 v2.0 mini-prereg — DRAFT (2026-12-17, UNCOUNTERSIGNED, NOT FIRED)

Status: DRAFT for owner countersign. Licenses NOTHING. No compute until
countersigned + explicit fire order (RETIRED.md rules). Driver not written.

## What this replaces (named verdict, per RETIRED.md)
v1.2.4 ARI-proxy half: FAIL, b3 perm p = 0.5148086547851562,
ARI means nav .365189 / nb .368230 (`stage1-v124-closeout.md`, ledger
hash `75f65ae2`). Literal v1.2.4 verdict VOID (twin-via-b3); coverage
half PASS (b1 p = 9.5367431640625e-07; covMeans nav .820833 /
nb .609375 / rand .479167). This draft does NOT overturn the ARI
failure and does NOT retroactively pass v1.2.4. It proposes a NEW
claim (v2) with a direct metric, to be judged only by a fresh wave.
If v2 passes, the wording is "Stage 1 PASS (v2 evenness track)",
never "v1.2.4 passed".

## Claim (narrowed, v2)
On the same fixed 48-node SBM graph G as v1.2.4 (3 planted clusters
of 16: nodes 0-15, 16-31, 32-47; p_in = 0.22, p_out = 0.022,
connectivity rejection, same master-seed generation), over T* = 48
moves, the nav arm (least-visited greedy; step-0/tie rules identical
to frozen v1.2.4 driver) covers the planted clusters more EVENLY
than the nb control, paired over seeds 301-320 (n = 20).

## Metric (frozen in this draft; the countersigner may amend BEFORE firing)
No LPA, no ARI. For each arm/seed at horizon T, let
c_k = (distinct visited nodes in cluster k) / 16, k = 1..3.
- PRIMARY: minCov = min(c_1, c_2, c_3) — worst-cluster coverage.
  Higher = more even. (Directly the disclosed intended quantity:
  "visits every concept region, not just most of the map".)
- Report-only: imbalance = max(c_k) - min(c_k); mean coverage
  (sanity vs v1.2.4 b1); per-cluster c_k for seed-7 trace.
minCov alone is gated (single primary; no metric fishing).

## Arms / controls (unchanged from v1.2.4)
nav vs nb (gated pair) + rand (rig). Twin graph G' (randPrime)
must pass the same bars, else literal VOID. Rig nb > rand on
minCov reported; rig failure = VOID (same convention as v1.2.4).

## Bars (house methods, agents-augment §8: comparisons only)
At T* = 48 only:
- b1 coverage (carried, conjunctive): exact paired sign-flip perm
  (all 2^20) nav-vs-nb p < .01 AND signs nav>nb >= 16/20 AND
  nav>rand >= 16/20. (Keeps v1.2.4's passed half inside v2 so
  even-but-shallow coverage cannot pass.)
- b2 evenness (NEW primary): exact paired sign-flip perm nav-vs-nb
  on minCov p < .01 AND signs nav>nb >= 16/20 on minCov.
- b3 bit-identical reruns + full seed trace filed (Stage 0 rule).
Horizons {12, 24, 48, 96, 192, 768} report-only (v1.2.4 item 11
convention). PASS requires b1 AND b2 AND b3 on G and G'.

## Why this might pass where ARI failed (hypothesis, NOT a result)
ARI asked an LPA guesser to recover planted labels from the visited
subset — a proxy that favored nb at every horizon 12-768
(filed table, closeout) despite nav's coverage lead. minCov asks the
direct question. Prior filed evidence is consistent with nav
spreading (cov .820833 vs .609375 at T=48) and nb wandering locally
(non-backtracking trap) — but nb could still win minCov if nav
neglects one cluster. That is exactly what the wave measures.
No outcome is claimed here.

## Feasibility note (filed ledgers cannot be re-scored for free)
`stage1-wave1-v124.json` rows carry coverage/ARI/traceHash per
seed; only seed-7 traces are filed in full. Per-seed c_k/minCov for
all 20 seeds therefore cannot be recomputed from the ledger alone.
v2 needs one fresh wave (same graph/seeds/arms/driver core + minCov
column; v1.2.4 walls were 515/539ms, so cost is trivial) — but it
still needs countersign + fire order like any gated wave.

## Countersign checklist (owner rulings needed before firing)
1. minCov as single primary (vs imbalance-primary alternative).
2. Conjunctive carry of b1 coverage bars inside v2 (recommended).
3. Sign threshold >= 16/20 carried from v1.2.4 (one-sided p~0.0059).
4. Twin/rig VOID conventions carried unchanged.
5. Explicit FIRE order after countersign (separate act).

## Explicitly NOT in v2
No arm changes (stronger navigator = separate future track; never
change arm AND metric in one fire). No graph/reseed changes. No
neoRL/TD-GVF claims (parked behind Stage 1). Stage 2/B1 stay gated
until a countersigned wave passes all bars.
