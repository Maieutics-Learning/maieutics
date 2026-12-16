# Stage 1 mini-prereg v1.2.4 — navigation gate bench probe (PROPOSED DRAFT, no compute)

Status: DRAFT 2026-12-16, erratum-fix of v1.2.3 (item 12). v1.2.3 was
countersigned and fired 2026-12-16; its sweep transform sliced prefixes
at (moves) entries instead of (moves+1), so the gated horizon ran 47
moves and b4 failed on trace length — full disclosure in
`stage1-v123-closeout.md`. That run stands VOID as a defective run; no
PASS/FAIL was entered from it. v1.2.4 changes ONLY the prefix slicing
semantics (item 12). Licenses NOTHING. Fire needs: countersign of THIS
version + frozen driver + explicit fire order. Retired verdicts
untouched (T1/T3/T4, staircase/breeding, relational — none reopened).

Why v1.2.2 exists (measured, not reviewer opinion): at v1.2.1's
rand-calibrated T*=287 the actual v1.2 wave 1 saturated — nav coverage
48/48 on all 20 seeds, rig nb>rand 15/20 -> VOID (`stage1-wave1.json`).
The v1.3 amendment (calibrate to NAV cover) resolved the rig in wave 2:
nav>nb 20/20, nav>rand 20/20, rig 18/20, b1 p=9.54e-07
(`stage1-wave2.json`). v1.2.2 carries that single amendment into the
v1.2.1 corrected spec. Everything else is v1.2.1 byte-identical.
v1.2.3 adds item 11 only: a report-only multi-horizon sensitivity sweep
(owner order 2026-12-16: measure at time limits below, at, and above
what nav needs — the gate stays at T*).

## What changed vs v1.2 (and only this)

1. **Graph generation written out** (Gemini v1.1-F5, v1.2-F1 ACCEPT):
   stochastic block model, 48 nodes = 3 planted clusters × 16 (nodes
   0–15, 16–31, 32–47), edge probability p_in = 0.22 within cluster,
   p_out = 0.022 between clusters, undirected, generated pair-by-pair
   (a<b) from mulberry32(masterSeed); connectivity enforced by rejection:
   candidates masterSeed = MASTER_BASE, MASTER_BASE+1, … (max 1000
   attempts, then STOP and re-version) until the candidate is connected;
   chosen master seed, attempt count, edge count, degree stats, and full
   adjacency + cluster ids dumped verbatim in the ledger. Values are the
   ones the frozen v1.2 driver actually used (`stage1-driver-v1.2.js`
   ll.10, 32–55) — now specified instead of silent.
2. **nb edge cases defined** (Gemini v1.1-F4, v1.2-F2 ACCEPT): at step 0
   there is no predecessor, so nb chooses uniformly over ALL neighbors of
   the start node; if the walk is at a degree-1 node, the
   exclude-predecessor set is empty and nb backtracks to the predecessor
   (its only neighbor). (Driver actual, ll.93–95 — now specified.)
3. **Sign-test ties defined** (Gemini v1.1-F6-partial, v1.2-F3 ACCEPT):
   an exact tie (nav == nb, nav == rand, or nb == rand) counts as a
   FAILURE against the ≥16/20 threshold; the denominator is always 20.
   No seed is ever discarded.
4. **ARI degenerate cases defined** (Gemini v1.2-F4 ACCEPT-the-gap):
   if |V_vis| < 2, ARI ≡ 1; if the ARI denominator (maxIdx − expected)
   evaluates to 0, ARI ≡ 1 (both partitions are a single cluster — the
   degenerate-agreement convention). (Driver actual, ll.105, 118–119 —
   now specified; the alternative convention ARI ≡ 0 was REJECTED because
   identical single-cluster partitions are agreement, not disagreement.)
5. **Permutation test: exact only** (Gemini v1.2-F5 ACCEPT): b1/b3 use
   the exact paired sign-permutation over all 2^20 sign flips. The
   Monte Carlo B=100,000 alternative is STRUCK — no driver discretion.
6. **LPA tie-break made label-free** (Gemini v1.2-F6 ACCEPT — internal
   contradiction in v1.2): modal-label ties in LPA no longer break to
   "lowest integer node id". Tie-break: among tied modal labels, pick the
   label whose origin node (initial labels are node identities,
   c_v^(0)=v, so each label's origin is a specific node) has the smallest
   LOCAL discovery index in the trace. Discovery indices are assigned in
   trace order (start node first, then newly seen neighbors in adjacency
   order as encountered) and never read global node ids numerically.
   Everywhere else in §LPA spec unchanged (async sweeps in filed-seed
   order on V_vis, max 50 sweeps, stop early when a full sweep changes
   no label — stopping rule now written, per Gemini v1.1-F2).
7. **Calibration walks capped** (Gemini v1.2-F7 ACCEPT, minor): each
   Step-0 cover-time walk has a hard ceiling of 20,000 steps; exceeding
   it aborts that candidate graph and advances to the next master-seed
   candidate (item 1 rejection loop). M<40 STOP unchanged.
8. **Claim/bar match on clustering** (Groq v1.1-F1 ACCEPT, resolved by
   narrowing — my ruling, reversible at countersign). **Owner ruling
   2026-12-16: CONFIRMED** — "all of them should be measured and tested
   but the only one that matters is the over-baseline one and the passing
   of the one we are genuinely testing": every comparison is measured
   and reported; the GATE is over-baseline only (nav vs nb, the genuine
   test). The claim below
   now asserts the ARI-proxy advantage only against nb (that is what b3
   gates). An ARI nav-vs-rand paired permutation p is computed at
   verdict time and REPORTED in the ledger but is GATE-INVISIBLE (never
   consulted for PASS/FAIL/VOID) — adding it as a bar would be a bar
   change, and bars do not move in a spec-only patch. The countersigner
   may instead order the added bar as a new version.
9. **|V_vis| reported beside ARI** (Groq v1.1-F5-partial, Groq
   v1.2-F2-partial ACCEPT-reporting): the ledger dumps, per seed × arm,
   the integer visited count |V_vis| next to every ARI value, so any
   ARI comparison can be read against the sizes of the sets it was
   computed on. Normalizing ARI by coverage is NOT adopted (would change
   the metric); it parks in the v2 metric track with the memwalk rival
   arm (Groq v1.2-F1/F2, PARKED).

10. **Horizon calibrated to NAV cover** (the v1.2.2 amendment; source
   `stage1-mini-prereg-v1.3.md` change 1, filed calibration
   `stage1-calibration-v13.json`): T* = floor(0.5 x median NAV cover
   time) on 10 fresh probe seeds 2001–2010 (disjoint from wave seeds
   7–26 and calibration-1 seeds 1001–1005), instead of 0.5 x median
   RAND cover. Filed probe: median nav cover 97, median rand cover
   564.5 (reported, not gated) -> T* = 48. STOP guard: if median nav
   cover < 80 (T* < 40), STOP and regenerate under a new version — do
   not tune upward. Rationale: calibrating to the slow arm saturates
   the fast arm at ceiling and voids the rig (measured wave 1);
   calibrating to nav puts T* on nav's steep curve with nb/rand below
   it (measured wave 2). Bars, VOIDs, arms, graph, n unchanged.

11. **Multi-horizon sensitivity sweep (REPORT-ONLY, gate-invisible)**
   (owner order 2026-12-16; answers the calibration-circularity
   objection filed in `stage1-v122-battery-adjudication.md`): arms are
   walked once to T_MAX = 768 steps (above the filed median rand cover
   564.5, so at the longest horizon every arm has ample time); metrics
   are computed on trace PREFIXES at horizons H = {12, 24, 48, 96, 192,
   768} — starved (12, 24), gated (48 = T*), ample (96, 192), saturation
   (768). Prefix computation is exact: per-step RNG streams are
   step-indexed, so the first t steps of a long walk are bit-identical
   to a walk stopped at t. The GATE reads only t = T* (b1–b4, rig, twin
   unchanged); at every horizon the ledger reports coverage + ARI
   means, nav>nb / nav>rand sign counts, and paired-permutation p for
   coverage and ARI (nav vs nb), on G and G'. Reading rule (pre-written,
   not gated): if the over-baseline advantage holds across horizons,
   the T* choice is not load-bearing; if it holds only at T*, the claim
   stays scoped to the calibrated horizon and that limitation is
   reported as-is. At 768 all arms are expected at/near coverage
   ceiling — a coverage tie there is the anticipated saturation
   signature, reported, never gated.

12. **Prefix semantics erratum** (v1.2.4; the v1.2.3 defect): a horizon
   of t MOVES is the first t+1 trace entries (start node + t steps).
   Gated prefix = slice(0, TSTAR+1); sensitivity prefix at horizon hh =
   slice(0, hh+1). The v1.2.3 driver sliced slice(0, TSTAR), running
   the gate at 47 moves and failing b4 on trace length (filed seed-7
   traces: 48 entries vs rerun 49). Nothing else changes: horizons,
   gate, bars, plumbing identical to v1.2.3.

Parked, unchanged from prior adjudications: ER/regular-graph stress
probe (v2), global-avoidance/memwalk control (v2), ARI metric replacement
(v2 metric track, own design + countersign), 120-node scale probe (v2),
n≥100 (rejected: n=20 + 16/20 at one-sided p≈0.0059 is the filed
cost/stringency tradeoff, consistent with Stage 0).

## Claim (exact sentence to prove)

On a fixed 48-node graph with 3 planted concept clusters, over a calibrated
horizon T* (calibrated to nav cover time, item 10), a tabular cognitive-map navigator
(visited-count map + greedy least-visited-neighbor) covers more ground than
both a uniform random walk and a non-backtracking random walk AND scores
higher on the disclosed ARI proxy than the non-backtracking walk, on the
same 20 wave seeds, by comparison-only bars. (ARI vs rand is reported,
not gated — item 8.)

## Environment (frozen in driver, dumped in ledger)

- Fixed connected graph G per item 1 (SBM p_in=0.22/p_out=0.022,
  mulberry32, connectivity rejection with filed master seed); adjacency +
  cluster ids dumped verbatim in ledger.
- Twin G': node-relabeled isomorphism (Fisher–Yates permutation from a
  filed twin seed; adjacency order preserved under relabeling).
- Agent state: current node + visited-count map only. Start node per seed:
  ⌊mulberry32(seed×131+7)() × 48⌋, seed table filed (starts vary by seed;
  "fixed" means fixed-per-seed and filed, never reused across arms —
  Groq v1.2-F4 was a misread, no change needed).
- Tie-breaking (nav): visit-count ascending, tie slice in LOCAL discovery
  order (first-arrival index, never global node id), draw
  `tied[rng.nextInt(tied.length)]` with per-(seed,step,arm-salt) RNG;
  global node ids never read for ordering or hashing.

## Step 0 — calibration probe (pre-registered, disjoint seeds, part of this license)

- On 10 probe seeds 2001–2010 (never reused as wave seeds; disjoint from
  calibration-1 seeds 1001–1005): measure NAV cover time and RAND cover
  time (steps to visit all 48 nodes, ceiling 20,000 per walk — item 7).
  Filed probe (`stage1-calibration-v13.json`): median nav cover 97,
  median rand cover 564.5.
- Frozen horizon T* = floor(0.5 × median nav cover) = 48 on the filed
  probe. Rationale on record: item 10 (measured rig failure at the
  rand-calibrated horizon; measured resolution at the nav-calibrated
  horizon). T* computed, filed, then frozen before the driver is
  written. If median nav cover < 80 (T* < 40), STOP — regenerate under a
  new version, do not tune T* upward to compensate.
- Gate inputs enumerated: the gate reads ONLY wave-seed coverage counts
  at T*, wave-seed ARI values at T* (b3 arm), and the seed-7 trace hash.
  The report-only ARI-vs-rand p, |V_vis| dumps, and the item-11
  multi-horizon sweep are computed at verdict time and never consulted
  earlier (fresh-eyes firewall rule).

## Arms (per wave seed, T* steps)

- nav: greedy least-visited neighbor (ties → label-free rule above).
- nb: uniform random over neighbors EXCLUDING immediate predecessor
  (1-step tabu; step-0 and degree-1 rules per item 2).
- rand: uniform random neighbor (box control, coin flips).
- Twin diagnostics (no separate bars): nav' + nb' + rand' on G', same 20
  seeds.

## Metrics (deterministic given trace)

- coverage: fraction of distinct nodes visited by step T* (integer
  |V_vis| dumped beside it — item 9).
- clustering: ARI(planted ids restricted to V_vis, deterministic seeded
  label propagation per §item 6 on the UNWEIGHTED node-induced subgraph
  of visited nodes V_vis; degenerate conventions per item 4).
  Convenience proxy, disclosed: measures cluster-even exploration, not
  understanding.

## Frozen bars (comparison-only, distribution-free, no tunable constants)

- b1 coverage paired sign-permutation p<.01, nav vs nb over 20 seeds:
  one-sided H1 nav>nb, statistic = mean paired difference, EXACT over
  all 2^20 sign flips (item 5).
- b2 coverage sign tests: nav>nb ≥16/20 AND nav>rand ≥16/20 (both must
  hold; ties count as failures, denominator 20 — item 3; one-sided
  p≈0.0059 boundary each, not fit).
- b3 clustering paired sign-permutation p<.01, nav vs nb over 20 seeds
  (same exact spec; differences = per-seed ARI gaps, pipeline items 4+6).
- b4 seed-7 rerun bit-identical (full trace hash + final metrics match).
- Rig check (VOID, not FALSE): nb must beat rand on coverage sign test
  ≥16/20 (ties = failures). If the rig cannot resolve exploration
  differences, the wave VOIDS (fix rig under a new version) — a FALSE
  verdict is only entered by a resolving rig. Power math filed
  (adjudications): P(X≥16|20,0.75)≈0.415 — conservative by design; no
  softening on reviewer opinion alone.
- Twin VOID: nav' must pass b1–b3 on G' too; else VOID (label/shape
  artifact).
- Verdict: all bars pass + no void → PASS (claim holds for this rig).
  Any gated bar missed on a resolving rig → FAIL → navigation claim
  FALSE (box rule).
- Anticipated, not gated: both arms' coverage floors are nonzero;
  floors reported, never barred (Stage-0 lesson). ARI-vs-rand p and
  |V_vis| reported, never gated (items 8–9).

## n, streams, determinism (Stage-0 pattern)

- Wave n = 20 seeds (table filed); calibration probe 10 disjoint seeds
  2001–2010. Streams:
  per-seed RNG for starts; per-(seed,step,arm) RNG for choices; graph
  from master seed (item 1); LPA sweep order from its filed seed.
  Seed-7 full trace filed. Reruns bit-identical (b4) or wave voids, new
  version.

## Fire template (exact run command, not run yet)

Step 0 probe (filed: stage1-calibration-v13.json), then file-eval
`src/evidence/stage1/stage1-driver-v1.2.4.js` verbatim (frozen at
countersign), ledger `src/evidence/stage1/stage1-wave1-v124.json`
(20 seeds × nav/nb/rand/nav'/nb'/rand' gated rows at T* with integer
|V_vis| + ARI + seed-7 trace + adjacency dumps + report-only
ARI-vs-rand p + item-11 sensitivity rows/summary at H = {12, 24, 48,
96, 192, 768}; new ledger name — filed stage1-wave1.json /
stage1-wave2.json preserved). No pool, no Kaggle, no network. Wall
clock reported.

## Scope label (not a general navigation claim)

Bench graph, tabular map, 48 nodes, calibrated horizon. Proves only:
map-guided exploration beats wandering AND the local tabu trick here.
Nothing about continuous space, POMDPs, Monty frames, NRES, or scale
follows. TBT/Monty reference frames remain the named v2 scaling
hypothesis, not v1 machinery.
