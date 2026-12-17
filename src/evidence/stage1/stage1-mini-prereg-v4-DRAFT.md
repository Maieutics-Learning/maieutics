# Stage 1 v4.0 mini-prereg — DISCOVERY track, detector-repair (2026-12-17, DRAFT pending countersign)

Status: DRAFT for owner countersign. Licenses NOTHING until countersigned
+ fired. Owner order 2026-12-17: "Lets go ahead and do another stage 1
run, this time with the new name prereg" (recorded in countersign file).

## Named prior verdicts (stand; v4 repairs design, never relabels)
- v1.2.4 ARI/LPA proxy FAIL (b3 p = 0.5148086547851562) — stands.
- v3.0 discovery VOID literal (twin-via-b2-sign): coverage PASS,
  ARI_all48 perm p = 0.00036525726318359375 PASS, sign 15/20 FAIL vs
  >=16 bar (one seed short), rig PASS, twin identical
  (`stage1-v3-closeout.md`, hash `9a16bd5c`). The bar does NOT move.
- Owner premise on record: success believed achievable without changing
  the bar; a v3-style fail indicts design choices. v4 names ONE design
  repair (detector k-means robustness) and changes nothing else.

## Arm-blind detector calibration (filed BEFORE this draft; no nav/nb traces used)
`stage1-v4-detector-calibration.json` (script frozen in
`stage1-v4-detector-calibration.js`; selection criterion predeclared
in the script before any candidate ran): full graph + 20 random-82%
+ 20 random-61% induced subsets (seeds 91000+) + 20 rand-walk-T48
visited sets (rand arm, seeds 2001-2020, disjoint from wave seeds).
Winner = highest mean ARI_all48 over the 60 subset sets with
full-graph ARI >= 0.80 required; tie -> simpler detector.
- D1 unnorm-Laplacian NJW + single farthest k-means (v3 frozen):
  full .936809, subsets mean .253198 — qualified, 2nd.
- D2 D1 embedding + multi-restart deterministic k-means: full
  .936809, subsets mean .258124 — WINNER (margin +.004926).
- D3 normalized-Laplacian NJW + multi-restart: full 1.0, subsets
  mean .230499 — qualified, 3rd.
- D4 Bethe-Hessian + multi-restart: subsets mean .308518 (best) but
  full .427197 < 0.80 — DISQUALIFIED by the predeclared gate; not
  rescued/tweaked post-hoc in v4.
Hypothesis for the repair: single-start k-means occasionally lands in
a bad local optimum on scattered visited sets (v3 losing seeds had
subsetARI .34-.55 for nav vs .81-1.0 nb); best-of-restarts by inertia
is the arm-blind fix. Margin is small — no outcome promised.

## Claim (identical to v3, same scope sentence)
On the same fixed G (48 nodes, 3x16, p_in .22 / p_out .022), wave
seeds 7-26 exactly as v1.2.4/v3.0, T* = 48: nav's gathered evidence
reveals the planted partition better than nb's, measured by the FIXED
external decoder below on each arm's visited induced subgraph.
Scope: decoder-side recovery; the mouse remains tabular counts and
never sees detector labels.

## ONLY change vs v3.0 (single named repair)
Detector k-means: v3 single farthest-point start -> D2 multi-restart:
deterministic starts {0, n-1, n/2, n/3, 2n/3, farthest-from-centroid,
nearest-to-centroid} (deduped, visited first-arrival order), each
farthest-greedy seeded at that start, <=200 iterations, best final
inertia wins (tie -> earliest start). Embedding unchanged
(unnormalized Laplacian, Jacobi ascending, NJW row-normalized
eigenvectors 1..3, k=3). Everything else byte-identical claim:
graph, arms, salts, streams, twin, T*, horizons report-only.

## Metric + bars (identical numbers to v3; nothing moves)
- Primary: ARI_all48 (visited detector labels; unvisited unique
  singletons; ARI vs planted over all 48). Report-only: subsetARI,
  coverage, per-cluster coverage, horizons {12,24,48,96,192,768}.
- b1 coverage: perm nav-vs-nb p<.01 + signs nav>nb>=16/20,
  nav>rand>=16/20 at T*=48.
- b2 discovery: perm nav-vs-nb on ARI_all48 p<.01 + sign >=16/20.
- b3 seed-7 rerun bit-identical (trace hashes + gated metrics).
- Rig nb>rand on ARI_all48 (failure = VOID). Twin G' must pass b1+b2.
- PASS requires b1 AND b2 AND b3 on G and G'. Two full driver runs
  must give identical canonical hash (walls reported).
Seed reuse note: wave seeds 7-26 unchanged from v1.2.4/v3.0 for
comparability (precedent: v1.2.x waves); detector selection used
only disjoint calibration seeds/sets, never nav/nb wave outcomes.

## Risks stated before firing
- Winner margin over D1 is small (.258124 vs .253198 subsets mean);
  D2 may not flip the one-seed sign gap. A repeat 15/20 is a
  legitimate VOID outcome under identical bars — next suspects
  (detector input weighting, horizon calibration) would need their
  own named prereg, not a v4 patch.
- Multi-restart determinism/twin-invariance: starts defined on
  visited first-arrival order (twin-isomorphic positionwise), all
  arithmetic deterministic; driver self-asserts full-graph ARI
  .936809 + coverage parity vs v1.2.4 before the wave.

## Countersign checklist
1. D2 detector frozen exactly as calibrated (multi-restart spec above).
2. ARI_all48 primary + b1 conjunctive + twin/rig carried from v3.
3. Wave seeds/T*/graph unchanged; single-variable repair only.
4. Explicit FIRE order (owner order 2026-12-17 recorded in countersign).
