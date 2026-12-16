# Stage 1 mini-prereg v1.1 — navigation gate bench probe (PROPOSED, no compute)

Status: PROPOSED 2026-12-14, amends v1.0 per fresh-eyes single check
(Round 1: REJECT with 4 findings, all adjudicated below — 3 ACCEPTED, 1 PARTIAL).
Licenses NOTHING. Fire needs: countersign of THIS version + frozen driver +
explicit fire order. v1.0 stands SUPERSEDED (record, not deleted).
Retired verdicts untouched (T1/T3/T4, staircase/breeding, relational — none
reopened, none overturned).

## Adjudication of the v1.0 review (why v1.1 differs)
- F1 cover-time saturation (T=1000 on 48 nodes saturates BOTH arms; bars
  degenerate) → ACCEPTED. Fatal as written; fixed by calibration-set horizon.
- F2 clustering input unspecified (subgraph vs traversed multigraph) → ACCEPTED.
  Fixed: unweighted node-induced subgraph of visited nodes (discovered structure,
  not step frequency), deterministic seeded label propagation, ARI vs planted ids.
- F3 missing non-backtracking control (1-step tabu beats uniform random with no
  map; nav must beat the local trick, not just coin-flips) → ACCEPTED. nb arm added;
  primary comparison is nav vs nb, box control nav vs rand kept and gated too.
- F4 twin triviality (isomorphism holds iff tie-breaking is order-independent;
  otherwise label leak) → PARTIAL. Fixed: driver MUST decide from local info only
  (visited counts + seeded RNG over neighbor sets — no global label reads; driver
  review asserts this), twin compared DISTRIBUTIONALLY (same bars on G', not trace
  equality). Twin loss still VOIDS (label-cheating proof).

## Claim (exact sentence to prove)
On a fixed 48-node graph with 3 planted concept clusters, over a calibrated
horizon T* (below random-walk cover time), a tabular cognitive-map navigator
(visited-count map + greedy least-visited-neighbor) covers more ground AND recovers
the planted clusters better than both a uniform random walk and a non-backtracking
random walk, on the same 20 wave seeds, by comparison-only bars.

## Environment (frozen in driver, dumped in ledger)
- Fixed connected graph G: 48 nodes = 3 planted clusters × 16, degree ~4,
  generated once from master seed (mulberry32); adjacency + cluster ids dumped
  verbatim in ledger.
- Twin G': node-relabeled isomorphism (same structure, permuted labels).
- Agent state: current node + visited-count map only. Start node fixed per seed
  (wave seed table filed). Tie-breaking: seeded RNG over neighbor SETS only.

## Step 0 — calibration probe (pre-registered, disjoint seeds, part of this license)
- On 5 calibration seeds (never reused as wave seeds): measure rand cover time
  (steps to visit all 48 nodes), take median M.
- Frozen horizon T* = floor(0.5 × M). Rationale on record: half the median rand
  cover time puts the horizon on the steep part of both learning curves (reviewer
  prescription; avoids ceiling AND floor effects). T* computed, filed, then frozen
  before the driver is written. If M < 40 (graph too easy: saturation before any
  separation is measurable), STOP — regenerate a sparser graph under a new version,
  do not tune T* upward to compensate.

## Arms (per wave seed, T* steps)
- nav: greedy least-visited neighbor (ties → seeded RNG over neighbor set).
- nb: uniform random over neighbors EXCLUDING immediate predecessor (1-step tabu;
  the local-memory trick with no map).
- rand: uniform random neighbor (box control, coin flips).
- Twin diagnostics (no separate bars): nav' + nb' + rand' on G', same 20 seeds.

## Metrics (deterministic given trace)
- coverage: fraction of distinct nodes visited by step T*.
- clustering: ARI(planted ids, deterministic seeded label propagation on the
  UNWEIGHTED node-induced subgraph of visited nodes). Convenience proxy, disclosed:
  measures cluster-even exploration, not understanding.

## Frozen bars (comparison-only, distribution-free, no tunable constants)
- b1 coverage permutation p<.01, nav vs nb over 20 seeds.
- b2 coverage sign tests: nav>nb ≥16/20 AND nav>rand ≥16/20 (both must hold;
  one-sided p≈0.006 boundary each, not fit).
- b3 clustering permutation p<.01, nav vs nb over 20 seeds.
- b4 seed-7 rerun bit-identical (full trace hash + final metrics match).
- Rig check (VOID, not FALSE): nb must beat rand on coverage sign test ≥16/20.
  If the rig cannot resolve exploration differences, the wave VOIDS (fix rig under
  a new version) — a FALSE verdict is only entered by a resolving rig.
- Twin VOID: nav' must pass b1–b3 on G' too; else VOID (label/shape artifact).
- Verdict: all bars pass + no void → PASS (claim holds for this rig). Any bar
  missed on a resolving rig → FAIL → navigation claim FALSE (box rule).
- Anticipated, not gated: both arms' coverage floors are nonzero; floors reported,
  never barred (Stage-0 lesson).

## n, streams, determinism (Stage-0 pattern)
- Wave n = 20 seeds (table filed); calibration 5 disjoint seeds. Streams:
  per-seed RNG for ties/starts; graph from master seed. Seed-7 full trace filed.
  Reruns bit-identical (b4) or wave voids, new version.

## Fire template (exact run command, not run yet)
Step 0 probe, then file-eval `src/evidence/stage1/stage1-driver-v1.1.js` verbatim
(frozen at countersign), ledger `src/evidence/stage1/stage1-wave1.json` (5 calib
rows + 20 seeds × nav/nb/rand/nav'/nb'/rand' + seed-7 trace + adjacency dumps).
No pool, no Kaggle, no network. Wall clock reported.

## Scope label (not a general navigation claim)
Bench graph, tabular map, 48 nodes, calibrated horizon. Proves only: map-guided
exploration beats wandering AND the local tabu trick here. Nothing about continuous
space, POMDPs, Monty frames, NRES, or scale follows. TBT/Monty reference frames
remain the named v2 scaling hypothesis, not v1 machinery.
