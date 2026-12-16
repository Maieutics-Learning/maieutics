# Stage 1 mini-prereg v1.2 — navigation gate bench probe (PROPOSED, no compute)

Status: PROPOSED 2026-12-14, amends v1.1 per 3-leg sealed review
(Leg 1 generateText PARTIAL, Leg 2 gemini REJECT-on-spec, Leg 3 groq PARTIAL;
adjudication `stage1-v11-adjudication.md` — 3 spec ACCEPTs + 1 wording sliver,
all else REJECTED with reasons). Diff vs v1.1 is SPEC-ONLY: no bar, arm, graph,
n, T*, VOID, or scope change. Licenses NOTHING. Fire needs: countersign of THIS
version + frozen driver + explicit fire order. v1.1 stands SUPERSEDED on
countersign (record, not deleted). Retired verdicts untouched (T1/T3/T4,
staircase/breeding, relational — none reopened, none overturned).

## What changed vs v1.1 (and only this)
1. b1/b3 permutation fully specified: paired-difference sign-permutation,
   one-sided H1 nav>nb, statistic = mean paired difference over 20 seeds,
   exact over all 2^20 sign flips or Monte Carlo B=100,000 with filed seed.
2. Clustering pipeline fully specified: ARI strictly on visited set V_vis vs
   planted ids restricted to V_vis (unvisited excluded, never a dummy cluster);
   LPA init c_v^(0)=v, async updates in filed-seed order, max 50 sweeps,
   modal-label ties → lowest integer node id; disconnected components keep labels.
3. Tie-break driver rule made label-free and enforceable: primary sort by
   visit-count ascending; tie slice in LOCAL discovery order (first-arrival
   index, never global node id); draw `tied[rng.nextInt(tied.length)]` with
   per-(seed,step) RNG; global node ids never read for ordering or hashing.
4. Claim sentence tightened to the disclosed proxy (was "recovers the planted
   clusters better", now "scores higher on the disclosed ARI proxy").

## Claim (exact sentence to prove)
On a fixed 48-node graph with 3 planted concept clusters, over a calibrated
horizon T* (below random-walk cover time), a tabular cognitive-map navigator
(visited-count map + greedy least-visited-neighbor) covers more ground AND scores
higher on the disclosed ARI proxy than both a uniform random walk and a
non-backtracking random walk, on the same 20 wave seeds, by comparison-only bars.

## Environment (frozen in driver, dumped in ledger)
- Fixed connected graph G: 48 nodes = 3 planted clusters × 16, degree ~4,
  generated once from master seed (mulberry32); adjacency + cluster ids dumped
  verbatim in ledger.
- Twin G': node-relabeled isomorphism (same structure, permuted labels).
- Agent state: current node + visited-count map only. Start node fixed per seed
  (wave seed table filed). Tie-breaking: label-free rule above (visit-count,
  then seeded RNG over discovery-ordered tie slice — no global label reads;
  driver review asserts this).

## Step 0 — calibration probe (pre-registered, disjoint seeds, part of this license)
- On 5 calibration seeds (never reused as wave seeds): measure rand cover time
  (steps to visit all 48 nodes), take median M.
- Frozen horizon T* = floor(0.5 × M). Rationale on record: half the median rand
  cover time puts the horizon on the steep part of both learning curves
  (reviewer prescription; avoids ceiling AND floor effects). T* computed, filed,
  then frozen before the driver is written. If M < 40 (graph too easy: saturation
  before any separation is measurable), STOP — regenerate a sparser graph under
  a new version, do not tune T* upward to compensate.

## Arms (per wave seed, T* steps)
- nav: greedy least-visited neighbor (ties → label-free rule above).
- nb: uniform random over neighbors EXCLUDING immediate predecessor (1-step tabu;
  the local-memory trick with no map).
- rand: uniform random neighbor (box control, coin flips).
- Twin diagnostics (no separate bars): nav' + nb' + rand' on G', same 20 seeds.

## Metrics (deterministic given trace)
- coverage: fraction of distinct nodes visited by step T*.
- clustering: ARI(planted ids restricted to V_vis, deterministic seeded label
  propagation per §LPA spec on the UNWEIGHTED node-induced subgraph of visited
  nodes V_vis). Convenience proxy, disclosed: measures cluster-even exploration,
  not understanding.

## Frozen bars (comparison-only, distribution-free, no tunable constants)
- b1 coverage paired sign-permutation p<.01, nav vs nb over 20 seeds (spec §1).
- b2 coverage sign tests: nav>nb ≥16/20 AND nav>rand ≥16/20 (both must hold;
  one-sided p≈0.0059 boundary each, not fit).
- b3 clustering paired sign-permutation p<.01, nav vs nb over 20 seeds (spec §1,
  differences = per-seed ARI gaps, pipeline §2).
- b4 seed-7 rerun bit-identical (full trace hash + final metrics match).
- Rig check (VOID, not FALSE): nb must beat rand on coverage sign test ≥16/20.
  If the rig cannot resolve exploration differences, the wave VOIDS (fix rig
  under a new version) — a FALSE verdict is only entered by a resolving rig.
  Power math filed (adjudication): P(X≥16|20,0.75)≈0.415 — conservative by
  design; no softening on reviewer opinion alone.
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
Step 0 probe, then file-eval `src/evidence/stage1/stage1-driver-v1.2.js` verbatim
(frozen at countersign), ledger `src/evidence/stage1/stage1-wave1.json` (5 calib
rows + 20 seeds × nav/nb/rand/nav'/nb'/rand' + seed-7 trace + adjacency dumps).
No pool, no Kaggle, no network. Wall clock reported.

## Scope label (not a general navigation claim)
Bench graph, tabular map, 48 nodes, calibrated horizon. Proves only: map-guided
exploration beats wandering AND the local tabu trick here. Nothing about
continuous space, POMDPs, Monty frames, NRES, or scale follows. TBT/Monty
reference frames remain the named v2 scaling hypothesis, not v1 machinery.
