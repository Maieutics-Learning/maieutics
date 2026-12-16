# Stage 1 mini-prereg v1.0 — navigation gate bench probe (PROPOSED, no compute)

Status: PROPOSED by assistant 2026-12-14 on user order "Go for the Stage 1".
Licenses NOTHING to fire. SUPERSEDED by v1.1 (same folder) per fresh-eyes REJECT:
T=1000 saturates coverage on 48 nodes (both arms hit ceiling), clustering input
unspecified, non-backtracking control missing. v1.0 kept as record.
This is a NEW gate (st1, live program), not a reopening: it names and overturns no
retired verdict (T1/T3/T4, staircase/breeding, relational SIGNAL-ABSENT all stand).

## Claim (exact sentence to prove)
On a fixed graph with planted concept clusters, a tabular cognitive-map navigator
(visited-count map + greedy least-visited-neighbor) covers more ground AND recovers
the planted clusters better than a uniform random walk over 1000 steps, on the same
20 seeds, by comparison-only bars.

## Why this shape (one paragraph)
The st1 box demands navigator-vs-coin-flips on one map, scored on ground covered
and rooms grouped, tie → claim FALSE. Source: Leikanger neoRL (arXiv:2202.09646 —
Tolman-style cognitive map, latent learning, purposive navigation; NRES generality
+ compositionality). v1 does NOT implement NRES or Monty frames: it tests the
cheapest load-bearing shape (map-guided exploration beats wandering) the same way
Stage 0 tested the cheapest learning shape. TBT/Monty reference frames are the
named v2 scaling hypothesis, not v1 machinery. Bare loop, no helpers, no model.

## Environment (frozen in driver, dumped in ledger)
- Fixed connected graph G: 48 nodes = 3 planted concept clusters × 16, degree ~4.
  Generated once from master seed via mulberry32; adjacency + cluster ids dumped
  verbatim in ledger (topology is evidence, not code).
- Twin graph G': node-relabeled isomorphism of G (same structure, permuted labels).
- Agent state: current node + visited-count map only (no global coordinates, no
  cluster labels visible). Start node fixed per seed (seed table filed).

## Arms (per seed, T=1000 steps)
- nav: greedy least-visited neighbor (ties → seeded RNG); map = visited counts.
- rand: uniform random neighbor (the coin-flips control).
- Twin diagnostics (no bars): nav' + rand' on G'. A label-invariant navigator must
  win on both graphs; if nav beats rand on G but loses on G', the wave VOIDS
  (shape/label artifact — teeth, disclosed here, not decided later).

## Metrics (computed from ledger, deterministic given trace)
- coverage: fraction of distinct nodes visited by step 1000.
- clustering: ARI between planted concept ids and communities from deterministic
  label propagation (seeded, order-fixed) on the visited subgraph. Labeled a
  convenience proxy (premise hygiene): it measures whether exploration covered
  clusters evenly enough to recover them, not conceptual understanding.

## Frozen bars (comparison-only, distribution-free, no tunable constants)
- b1 coverage permutation p<.01, nav vs rand over 20 seeds.
- b2 coverage sign test ≥16/20 seeds nav>rand (one-sided p≈0.006 boundary, not fit).
- b3 clustering permutation p<.01, nav vs rand over 20 seeds.
- b4 seed-7 rerun bit-identical (full trace hash + final metrics match).
- Verdict rule: ALL of b1–b4 must pass. Any miss → wave FAIL → navigation claim
  FALSE for this rig (box rule). Twin VOID rule above overrides PASS.
- Anticipated, not gated: rand coverage has a nonzero floor (random walks cover
  ground); the floor is reported, never barred (Stage-0 lesson, closeout v2).

## n, streams, determinism (Stage-0 pattern)
- n = 20 seeds (seed table filed in driver). Streams: per-seed RNG for ties/starts;
  graph from master seed. Seed-7 full 1000-step trace filed. Reruns bit-identical
  (b4); anything else = void wave, new version.

## Fire template (exact run command, not run yet)
File-eval `src/evidence/stage1/stage1-driver-v1.js` verbatim (frozen at countersign),
ledger `src/evidence/stage1/stage1-wave1.json` (20 seeds × nav/rand/nav'/rand' +
seed-7 trace + adjacency dump). No pool, no Kaggle, no network. Wall clock reported.

## Scope label (not a general navigation claim)
Bench graph, tabular map, 48 nodes. Proves only: map-guided exploration beats
wandering here. Nothing about continuous space, POMDPs, Monty frames, or scale
follows. v2 (if licensed) adds: richer graphs, frame-based states, NRES-shaped
navigator — each its own prereg.
