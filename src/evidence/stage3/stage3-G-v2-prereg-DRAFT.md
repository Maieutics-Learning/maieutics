# Stage 3 G-v2 — mechanism-upgraded generalization suite for G-3A, G-3B, G-3C(i) — prereg DRAFT (2027-01-02; UNCOUNTERSIGNED, NO COMPUTE)

Status: **DRAFT — UNCOUNTERSIGNED, ZERO FRESH SEEDS SCORED.** Fires only after owner countersign naming this draft hash + the driver hash, then a separate fire order. This file alone licenses no compute. SCAN is report-only and sets no bar. All bars, gates, controls and verdict rules are **verbatim frozen** from the G-v1 draft (`65e0fa26`); nothing is tuned after seeing fresh data. No claim about 3C (ii) revision or (iii) exploration-shift is reopened; their v1 STOP/FAIL verdicts stand permanently with bars unmoved.

## Why this exists: what G-v1 taught us
G-v1 SCAN (`83f1c194`, driver `84d47efe`) fired on G2 (80 rooms, 5×16 planted clusters, adjHash `aaced5e0`) and **all three challenges failed their frozen bars**:
- G-3A: pooled FULL−FROZEN `+42/480` (bar `≥+100`); sign `W22/L9/T9`, exact p `0.0147247` (bar `≤4.182292e-6`, `W≥28`); permutation `0.0055802` PASS; retention `+0.10625` PASS; rig `651>618` PASS.
- G-3B: K `{3:2,4:32,5:6}`; primary FULL−nb `+91/960` PASS, perm `0.0000376` PASS, sign `W28/L7/T5` p `0.0002541` FAIL; secondary FULL−FROZEN `+36/960` FAIL (bar `≥+40`), perm `0.0129953` FAIL; rig `+20` PASS.
- G-3C(i): `matchedRooms=0`, `novelSupply=0` on 40/40 seeds, `eligibleSeeds=0`, flagGap `0`, rigGap `−0.070652`.

Three concrete mechanism defects were isolated by inspection and spent-seed diagnostics:
1. **Static-world observation interface (M1).** Both the explorer's `doorsObserved[node]` and the evidence builder's `evidenceTimed` (`if (counts[room] !== 1) return;`) write a room's door list only on its **first** visit. Revisiting a room can never reveal a newly added door or notice a removed one. On a changing graph, the mouse is structurally blind after first discovery.
2. **Frontier-coverage explorer (M2).** wfB maximizes distinct rooms entered (44/48 steps); it has no re-observation and no response to door deltas. In G-3C(i) the 16-room novel cluster is attached by only 3 doors to 3 of 80 base rooms; after step 24 the walker spends all 24 steps chasing old base frontier rooms and never reaches the novel cluster (0/40 seeds). A further array-sizing defect (`counts`/`disc` allocated to `N1=80` on a `N3=96` world) made unvisited novel rooms invisible to the `counts[x]===0` test; the G-v2 walker sizes its arrays to the full `adj.length`.
3. **Inference sensitivity to partial observations (M3).** The 3B v4 BIC K∈{3,4,5,6} + 4-start missing-data soft SBM EM (λ=10, R=8) is retained: exp-recency weighting, held-out predictive K selection, hard freshness cutoffs, BIC model averaging, K-penalty relaxation and changepoint row upweighting were all priced on spent seeds and **rejected** (table below). An oracle re-observation ceiling check showed that even if all 12 rewired doors of G-3A were re-observed, a pure cluster-partition model gains only `+37/480` — 12 edge flips do not move a 5×16 planted partition. This is why M1/M2 must be upgraded first; G-3A's frozen `+100` bar remains a genuine, disclosed challenge.

**The generalization hypothesis of G-v2 is mechanistic, not a bar move:** this draft *proposes* that replacing write-once door memory with time-stamped re-observation on every entry, and replacing the pure frontier walker with a change-directed explorer (periodic stale-room recheck + changed-door chase + immediate follow of newly observed unvisited doors), while holding the builder, probes, controls and every frozen bar verbatim, will improve generalization to G2. Empirical validation is pending; as the spent-pricing table below shows, the chosen candidate still falls short of several frozen bars on the spent seeds, so no PASS is presumed.

## Frozen substrate (verbatim from G-v1)
- GM0 frozen prefix verbatim: `N=48`, `PER_CLUSTER=16`, `P_IN=.22`, `P_OUT=.022`, `MASTER_BASE=20261214`, `SIGMA_SALT=12`, identity assert 120/120 Stage-1 rows + GM0 adjHash `068a7f88` inside every run; stay-put crash fix inherited.
- **Family G2 unchanged:** `N1=80`, `C1=5` clusters ×16, `P_IN1=.22`, `P_OUT1=.022`, `MASTER_BASE1=20261220`, first connected attempt 2 ⇒ `masterSeedUsed=20261221`, adjHash `aaced5e0`, 181 edges, mean degree 4.525. For 3C(i), `N3=96`, `C3=5` (6th/novel cluster IDs 80–95, `P_IN=.22`, attached by 3 seed-chosen doors, `NOVEL_START=80`, `NOVEL_SIZE=16`). No room-ID, ground-truth adjacency, cluster label or intervention flag is ever given to the agent.
- **Builder unchanged:** BIC model selection over `K∈{3,4,5,6}` with 4 deterministic starts of missing-data soft SBM EM (`λ=10`, `R=8`) on observed-door rows of visited rooms only; both-unvisited pairs excluded (never treated as absent). FROZEN-k3, nb+B13 and rand+B13 controls unchanged.
- Walk/probe/control structure unchanged: 48 steps, wfB salt 12; nb salt 2, rand salt 3; 3A 12 rewired + 12 unchanged door probes/seed; 3B 24 balanced pairs/seed; 3C(i) 3D(i) detection with `SURPRISE_CUT=1` and same-seed sham; ×2-internal bit-identical replication.

## G-v2 mechanism changes (exact, predeclared)
- **M1 `evidenceTimedV2`:** `doors[room]` is refreshed on **every** entry using `adjOf(idx)` for that step — `adjPre` for pre-intervention steps and `adjPost` for post-intervention steps (for FROZEN, pre-change-only `adj1`; for RESET, post-change-only `adj2`); `order` = entered ∪ current observed neighbors; `trace`, `counts`, `order`, `doors` remain the 4 frozen keys required by the frozen `buildModel` assert. FROZEN and sham evidence builders stay verbatim G-v1 (`evidenceTimed`).
- **M2c `runArmWFG2V3` / `continuePolicyG2V3`:** mouse state `counts`, `disc`, `doorsObserved` (refreshed every entry), `doorChecks`, `lastCheck`, `doorDelta`, `newDoors`, `chaseRooms`, `doorDeltaCount`. Fixed configuration `{cadence:3, maxChecks:1, chaseNew:true, staleRandom:false, noChase:false}`. The agent receives **no explicit intervention flag**: navigation decisions consult only mouse-visible state (current room's doors and previously observed door lists). `INTERVENTION_STEP` is used solely by the harness to switch the environment's adjacency and by `continuePolicyG2V3` to splice the pre-change trace; it is never consulted by the navigation decision. Step order:
  1. If a newly observed door leads to an unvisited room adjacent to `cur`, enter it immediately.
  2. Else if a door delta was seen, BFS through `doorsObserved` toward endpoints of changed doors.
  3. Else every 3rd step, BFS toward the oldest-entered room whose doors have been checked only once (standing stale-room recheck).
  4. Else verbatim wfB frontier policy; if any door delta has ever been seen, prefer most-recently-discovered unvisited neighbors (`chaseNew`).
  Pre-change trace replay uses `adjPre` only; post-change continuation uses `adjPost` only for `discover` and current neighbors. At every step the policy may access only the adjacency history available at that step; future adjacency is never consulted during pre-change steps.
- **M3:** unchanged (see rejected alternatives below).

## Frozen bars (verbatim from G-v1; ZERO numerical changes)
Glosses inherited verbatim from G-v1: `4598479/2^40 = P(Bin(40, 1/2) ≥ 34)` is the frozen worst-case exact sign-test alpha paired with `W ≥ 28` (W = per-seed FULL wins over the specified control on decided mazes); "exact sign-flip DP permutation" is exact dynamic-programming enumeration over all `2^(W+L)` sign flips of per-seed differences, **not** Monte Carlo sampling; "rig" is the control-arm comparison (nb vs rand); "×2-internal" means two full runs of the 40-seed block producing bit-identical results, and a mismatch rests that run STOP without moving any bar.
### G-3A — Adaptation on G2
At step 24, 12 doors rewire (3 intra-A removed, 3 intra-A added, 3 A–B removed, 3 A–B added; `A=floor(rand(5))`, `B=(A+1+floor(rand(4)))%5`, `mulberry32(555000+seed)`). Probes: 12 changed + `pickK(mulberry32(444000+seed), unchanged, 12)` unchanged doors = 480+480 answers. Arms: FULL (M1 evidence across all 48 steps), FROZEN (pre-change steps 0–24 only, verbatim G-v1 evidence), RESET (post-change only, M1 evidence), NONE (nb on adj1), rig (rand on adj1).
**Frozen 3A v5 bars:** pooled FULL−FROZEN changed ≥ `+100/480`; sign-v4 exact one-sided binomial p `≤ 4598479/2^40 = 4.182292e-6` AND `W≥28` on decided mazes; exact sign-flip DP permutation `p<.01`; retention `≥ −0.05`; pooled rig nb > rand; ×2 bit-identical.

### G-3B — Transfer to G2
Fresh G2, no intervention; 24 balanced probes/seed via `pickK(mulberry32(777000+seed))` = 960 answers. Arms: FULL (M1 evidence + M2c walk + unchanged BIC builder), FROZEN-k3, nb+B13, rand+B13.
**Frozen 3B v4 bars:** primary FULL−nb+B13 pooled `≥+40/960`, sign-v4 exact-p `≤4.182292e-6` & `W≥28`, exact permutation `<.01`; secondary FULL−FROZEN-k3 pooled `≥+40` & permutation `<.01`; rig nb > rand; ×2 bit-identical.

### G-3C (i) — Novelty detection on G2
16-room 6th cluster attached by 3 doors at step 24; detector verbatim 3C v1 (i): mouse-side structural surprise `s = seenNew − seenOld ≥ 1`, evaluated on entered post-intervention rooms at step 48, matched novel vs familiar with `pickK(mulberry32(811000+seed))`, against the same seed's no-novel sham walk (M1 evidence + M2c walk on both novel and sham).
**Frozen 3C (i) bars:** `flagGap ≥ +0.20`, `eligibleSeeds ≥ 10`, sign `W ≥ 8` & dynamic exact binomial `p ≤ .01`, exact sign-flip permutation `<.01`, `rigGap ≥ +0.20`, ×2 bit-identical.

**3C (ii) revision and (iii) exploration-shift:** non-evaluative telemetry only; no gate, no verdict, no license; their v1 FAILs stand permanently STOP with bars unmoved.

## Spent-seed pricing (all on 134001–136040; ZERO fresh seeds, ZERO bars moved)
Exact G-v1 baseline (`83f1c194`, driver `84d47efe`) reproduced for reference: G-3A `+42`, sign p `0.014725`, perm `0.005580`, ret `+0.1063`; G-3B K `{3:2,4:32,5:6}`, primary `+91`/perm `0.0000376`/sign p `0.000254`, secondary `+36`/perm `0.012995`; G-3C(i) `0` eligible, novelSupply `0/40`, flagGap `0`, rigGap `−0.070652`.

| Candidate / alternative (spent seeds only) | G-3A pooledFF / sign p / perm | G-3B sec pooled / perm ; primary sign p | G-3C(i) eligible / novelSupply>0 / flagGap / rigGap | Disposition |
|---|---|---|---|---|
| **V3 cad3_mc1_chaseNew + M1 + frozen BIC (CHOSEN)** | **+55 / 0.001967 (W27,L9,T4) / 0.000325** ; ret +0.0875, rig 651>618 | **+72 / 0.000459** ; primary +60, perm 0.00520, sign p 0.0288 (W23,L11,T6), K {3:8,4:26,5:6}, rig +20 | **5 / 8 / +0.50 / +0.375** ; matchedRooms 10, sign p 0.0625, perm 0.0625 | **Chosen:** best coherent mechanism; improves every challenge on spent seeds but does **not** meet all frozen bars there (3A pooled short, 3B sign short, 3C eligibility short). Fresh outcome genuinely uncertain; bars frozen. |
| G-v1 baseline (recount `83f1c194`) | +42 / 0.014725 / 0.005580 | +36 / 0.012995 ; sign p 0.000254 | 0 / 0 / 0 / −0.070652 | Reference; SCAN all FAIL. |
| V1: M1 re-observation only, flat BIC | +30 / 0.049369 / 0.027268 | +38 / 0.014254 ; sign p 0.000156 | 1 / 3 / 0 / −0.070652 | Rejected: too weak alone. |
| V2a: M1 + M2a cadence-3 recheck/chase, flat BIC | +22 / 0.148103 / 0.099103 | +45 / 0.009001 ; sign p 0.014408 | 1 / 6 / +1.00 (n=1) / +0.9417 | Rejected: V3's new-door follow dominates. |
| V3 cad3_mc1 no chaseNew | +45 / 0.008337 / 0.001018 | +72 / 0.000459 ; sign p 0.028806 | 6 / 8 / +0.333 / +0.208 | Rejected: weaker 3C detection and 3A sign. |
| V3 cad4_mc1 chaseNew | +24 / 0.371415 / 0.097644 | +42 / 0.010245 ; sign p 0.066249 | 4 / 6 / +0.625 / +0.761 | Rejected: weaker 3A/3B. |
| V3 cad2_mc1 | +19 / 0.010635 / 0.007568 | +33 / 0.019864 ; sign p 0.996184 | 0 / 3 / 0 / 0 | Rejected: over-rechecking traps walker. |
| V3 cad3_mc1 chaseNew + R16/λ5 | +37 / 0.020480 / 0.007513 | +68 / 0.000290 ; sign p 0.087733 | 5 / 8 / +0.50 / +0.375 | Rejected: R8/λ10 better on 3A/3B. |
| V3 cad3_mc1 noChase (G-3C only) | — | — | 5 / 8 / +0.455 / +0.511 | Rejected: fewer gains than chosen. |
| V3 cad3_mc1 noCN noChase (G-3C only) | — | — | 8 / 8 / +0.357 / +0.232 | Rejected: lower flagGap/rigGap. |
| V3 cad3_mc1 staleRandom (G-3C only) | — | — | 4 / 6 / +0.20 / +0.338 | Rejected: one-room BFS target wastes travel. |
| V3 cad3_mc1 staleNeighborFirst (G-3C only) | — | — | 4 / 6 / +0.429 / +0.587 | Rejected. |
| V4 reactive-only (recheck/chase triggered after first delta) | +28 / 0.100244 / 0.035340 | +38 / 0.014254 ; sign p 0.000156 | 1 / 3 / 0 / −0.070652 | Rejected: proactive recheck is required to find the first delta. |
| M3a held-out predictive K (pen 0..6) | — | best sign p 0.00197, pooledFF 19–29 (all worse than baseline); pen0 K {3:1,4:8,5:13,6:18}, pooledFF +23 | — | Rejected: over-selects K; flat BIC not the bottleneck. |
| M3′ exp-recency BIC, τ=16/24 (after clamp fix; τ=∞ reproduces baseline exactly) | τ16 +10 p0.432; τ24 +39 p0.025 | τ16 −92 perm 0.99994, K3 40/40; τ24 −49 perm 0.99572, K3 35/40 | — | Rejected: effective sample collapse. |
| M3″ hard freshness cutoff W=12..36 | best +32 (W24), sign p 0.1405 | — | — | Rejected: no gain. |
| K-penalty c=0.75 / K5-only | +50 p0.002276 / +48 p0.002994 | sec +16 perm 0.138 / +22 perm 0.052 | — | Rejected: improves 3A marginally, destroys 3B. |
| EM grid R16/λ5 (baseline explorer) | +45 p0.025051 | sec +42 perm 0.004488 ; sign p 0.000156 | — | Rejected alone; V3 + R8/λ10 better. |
| EM extra starts (6 starts) | +44 p0.006765 | sec +44 perm 0.003804 ; sign p 0.000156 | — | Rejected: sign still FAIL. |
| BIC-weighted K ensemble | +42 p0.014725 | +36 perm 0.012995 | — | Rejected: weights collapse to single K. |
| M4 direct-door predictor override (`door OR group`) | −10 / 0.885 / 0.753 | sec +30 perm 0.017788 | — | Rejected: frozen target is cluster relation, not link existence. |
| M5 changepoint row upweighting w=4/12 | +42 / 0.014725 | unchanged | — | Rejected: too few changed rows to move partition. |
| Oracle re-observation ceiling (all 12 rewired doors re-observed, pure BIC) | +37 (retention +0.675) | — | — | Diagnostic only: proves partition inertia on 5×16 G2. |

All alternatives above were priced **only** on spent G-v1 SCAN seeds; none licenses a fresh seed or bar change.

## Seed allocation (all fresh, strictly above max spent 136040 and G-v1 reserved 142040)
| Block | G-3A | G-3B | G-3C | Replication | Status |
|---|---|---|---|---|---|
| SCAN | 143001–143040 | 144001–144040 | 145001–145040 | ×2-internal | report-only, sets no bar |
| CALIB | 146001–146040 | 147001–147040 | 148001–148040 | ×2-internal | licensed only by that challenge's scan PASS |
| CONF | 149001–149040 | 150001–150040 | 151001–151040 | ×2-internal | licensed only by that challenge's calib PASS |

## Ruling rule (verbatim G-v1)
Each challenge's gates are evaluated independently on its own 40-seed block at the identical frozen bars. SCAN PASS (report-only) licenses **only** a calib draft at the same bars; SCAN FAIL rests that version STOP with bars unmoved and no calib/conf licensed. CALIB PASS (×2-internal) licenses **only** a conf draft; CALIB FAIL rests STOP. CONF PASS (×2-internal) establishes the upgraded capability at **claim grade, scoped strictly to the instantiated G2 graph** (`masterSeedUsed=20261221`, adjHash `aaced5e0`) and the protocols above, not to all possible 5×16 graphs or an untested G2 distribution; CONF FAIL rests STOP with bars unmoved. A verdict for one challenge never licenses another; all original-scope and G-v1 verdicts stand untouched. No build stage (B1–B5, P0–P5) is licensed.

## Build-time verification (zero reserved seeds scored)
- G-v2 SCAN driver `src/evidence/stage3/stage3-G-v2-scan-driver.js`, sha256 `2d3c67905d3738588f7f3afda3a236e21e167e619ae0220c10c094deb3aab5e9` (101861 bytes), derived from verbatim G-v1 frozen prefix + declared M1/M2c diff; parse PASS; identity 120/120 + GM0 adjHash `068a7f88` + G2 `aaced5e0` (`masterSeedUsed=20261221`, attempts 2, edges 181) asserted inside every run.
- Non-reserved diagnostic smoke seeds 1–3 ×2 bit-identical, canonicalHash `0aa5d175`, zero reserved seeds scored.
- Leg1 exact recount: 22 Stage-3 ledgers, 960 unique seeds, min `105001`, max spent `136040`; canonical hashes `878ad51a,663e63f7,a49116cb,f021bb34,16c5e3c6,a8a457cf,c566d3da,4a6118b5,c62a2fcf,ba35a8e5,2f2a1a3e,e973d1ab,ed098762,4817c5c1,2ec6f07e,2b9ceba4,583ff46a,d726caa0,a6e4a699,7fc6608a,a7fd565e,83f1c194` (exact, no duplicates, no overlap with any G-v2 fresh block `143001–151040`).
