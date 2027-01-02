# Stage 3 G-v1 — generalized suite for 3A, 3B and 3C(i) — prereg DRAFT (2027-01-02; UNCOUNTERSIGNED, NO COMPUTE)

Status: **DRAFT — UNCOUNTERSIGNED, ZERO FRESH SEEDS SCORED.** Fires only after owner countersign naming this draft hash + the driver hash, then a separate fire order. This file alone licenses no compute. SCAN is report-only and sets no bar. No claim about 3C (ii) revision or (iii) exploration-shift is reopened; their v1 STOP/FAIL verdicts stand permanently with bars unmoved.

## Why this exists
3A v5 (`c566d3da`, calib `98f32fa6` + conf `c5605796`), 3B v4 (`583ff46a`, scan `d726caa0` + calib `2b9ceba4` + conf `583ff46a`) and 3C v1 (i) (`7fc6608a`, scan `a7fd565e` + calib `a6e4a699` + conf `7fc6608a`) are ESTABLISHED at claim grade **scoped** to their original graph families (GM0 48 rooms 3×16, G1 64 rooms 4×16, GM0+16-room 4th cluster). This wave asks the single generalized question: do those three established capabilities survive on a **new, larger graph family G2** with one shared generalized builder, at their **exact frozen bars**? It does not move a bar, relax a control, tune a rule after seeing fresh data, or license build stages B1–B5.

## Frozen substrate (unchanged where possible, declared where generalized)
- GM0 frozen prefix verbatim: `N=48`, `PER_CLUSTER=16`, `P_IN=.22`, `P_OUT=.022`, `MASTER_BASE=20261214`, `SIGMA_SALT=12`, identity assert 120/120 Stage-1 rows + GM0 adjHash `068a7f88` inside every run; stay-put crash fix inherited from 3A v5 scan5.
- **New generalized family G2:** `N1=80` rooms, `C1=5` planted clusters × 16, `P_IN1=.22`, `P_OUT1=.022`, `MASTER_BASE1=20261220` with first connected attempt 2 ⇒ `masterSeedUsed=20261221` (adjHash `aaced5e0`, 181 edges, mean degree 4.525). Different cluster count and size from both GM0 (3×16) and G1 (4×16); no room-ID, ground-truth adjacency, or cluster label is ever given to the agent; observed doors are the agent's only evidence.
- **One generalized builder for FULL / all arms:** BIC model selection over `K ∈ {3,4,5,6}` with 4 deterministic starts of missing-data soft SBM EM (`λ=10`, `R=8`) on observed-door rows of visited rooms only; pairs with both endpoints unvisited are excluded (never treated as absent). This is the 3B v4 FULL builder with its K ceiling extended from 5 to 6 for G2's 5 true clusters; λ, R, starts, BIC formula and missing-data rule are verbatim unchanged.
- Walker: wfB salt 12, 48 steps (24 pre-change + 24 post-change for intervention arms); nb (salt 2) and rand (salt 3) controls; pair prediction = same-cluster iff same inferred group, with missing group ⇒ false (verbatim from 3A v5 / 3B v4).

## The three challenges and their frozen bars

### G-3A — Adaptation on G2
At step 24, exactly 12 doors rewire on G2: 3 intra-cluster-A doors removed, 3 non-doors inside A added, 3 A–B doors removed, 3 A–B non-doors added (`A = floor(rand(5))`, `B = (A+1+floor(rand(4))) % 5`, `mulberry32(555000+seed)`). No agent-facing flag. Probes: all 12 changed pairs plus 12 unchanged doors (surviving original G2 edges not removed at step 24, verbatim from 3A v5) sampled by `pickK(mulberry32(444000+seed), unchanged, 12)` (480 + 480 answers per 40-seed block). Arms: FULL (timed evidence over all 48 steps across the rewiring), FROZEN (pre-change steps 0–24 evidence only), RESET (post-change-only evidence), NONE (nb explorer, G2 adj1), rig (rand explorer, G2 adj1); all arms use the generalized BIC builder.
**Frozen 3A v5 bars (unchanged):** pooled FULL−FROZEN changed gap ≥ +100 of 480; sign-v4 exact one-sided binomial p ≤ 4598479/2^40 = 4.182292e-6 AND W ≥ 28 on decided mazes; exact sign-flip DP permutation p < .01; retention FULL−FROZEN unchanged ≥ −0.05; rig pooled nb > rand on 24 probes/seed; ×2 bit-identical. Here W = per-seed FULL wins over FROZEN on decided mazes, 4598479/2^40 = P(Bin(40, 1/2) ≥ 34) is the frozen worst-case exact sign-test alpha paired with the W ≥ 28 floor, "exact sign-flip DP permutation" is exact dynamic-programming enumeration over all 2^(W+L) sign flips of per-seed differences (not Monte Carlo), "rig" is the control-arm comparison (nb vs rand), and "×2-internal" means two full runs of the 40-seed block producing bit-identical results. Generalization delta disclosed: the B13 K=3 builder in 3A v5 becomes the BIC K∈{3,4,5,6} builder here so that one builder serves all three challenges; FROZEN/RESET still differ only by evidence window and the numerical bars above are fixed regardless of evidence window.

### G-3B — Transfer to G2
Fresh G2 with no intervention, 48-step wfB walk. Probes: 24 balanced pairs/seed (12 sampled from all intra-cluster pairs + 12 from all cross-cluster pairs of G2 via `pickK(mulberry32(777000+seed), ...)`, independent of the walk; 960 answers per 40-seed block). Arms: FULL (generalized BIC builder), FROZEN-k3 (B13 K=3 on full evidence), nb+B13, rand+B13.
**Frozen 3B v4 bars (unchanged):** primary FULL−nb+B13 pooled ≥ +40 of 960, sign-v4 exact-p ≤ 4.182292e-6 & W ≥ 28, exact permutation < .01; secondary FULL−FROZEN-k3 pooled ≥ +40 & permutation < .01; rig nb > rand (pooled); ×2 bit-identical. Builder split is verbatim from 3B v4: FULL uses the generalized BIC K∈{3,4,5,6} builder, while FROZEN-k3, nb+B13 and rand+B13 deliberately hold K=3 fixed (B13); no frozen numerical bar changes with this split.

### G-3C (i) — Novelty detection on G2
G2 gains a 16-room **6th** cluster (rooms 80–95, `P_IN=.22`) at step 24, attached by exactly 3 seed-chosen doors to one of G2's 5 existing clusters, with no agent-facing flag (`N3=96`, `C3=5` is the 0-based cluster label of that 6th/novel cluster — base G2 keeps `C1=5` clusters labeled 0–4, so the post-novel cluster count is 6, `NOVEL_START=80`, `NOVEL_SIZE=16`). Detector verbatim from 3C v1 (i): mouse-side structural surprise `s = seenNew − seenOld` over the symmetric closure of observed doors, flag iff `s ≥ 1`, evaluated on entered post-intervention rooms at step 48, matched novel vs familiar rooms with `pickK(mulberry32(811000+seed))`, against the same seed's no-novel sham walk on plain G2.
**Frozen 3C (i) bars (unchanged):** flagGap ≥ +0.20, eligible seeds ≥ 10, sign W ≥ 8 & dynamic exact binomial p ≤ .01, exact sign-flip permutation < .01, rigGap ≥ +0.20, ×2 bit-identical.
**3C (ii) revision and (iii) exploration-shift:** computed only as non-evaluative telemetry (mean FULL−FROZEN / FULL−RESET probe accuracy on the 24 post-novel probes); no gate, no verdict, no license. Their v1 scan FAILs (revision rig −14, exploration-shift pooled −1 of 320 vs +48) stand permanently STOP with bars unmoved.

## Seed allocation (all fresh, strictly above max spent 133040)
| Block | G-3A | G-3B | G-3C | Replication | Status |
|---|---|---|---|---|---|
| SCAN | 134001–134040 | 135001–135040 | 136001–136040 | ×2-internal | report-only, sets no bar |
| CALIB | 137001–137040 | 138001–138040 | 139001–139040 | ×2-internal | licensed only by that challenge's scan PASS |
| CONF | 140001–140040 | 141001–141040 | 142001–142040 | ×2-internal | licensed only by that challenge's calib PASS |

No seed range above is spent; all 21 filed ledgers (840 unique seeds, max spent 133040) are disjoint. Blocks are disjoint across challenges and stages, never reused.

## Ruling rule
- Each challenge's gates are evaluated independently on its own 40-seed block with the identical frozen bars at scan, calib and conf.
- SCAN PASS (report-only) licenses **only** a calib draft at the same bars for that challenge; SCAN FAIL rests that challenge's version STOP with bars unmoved and no calib/conf licensed.
- CALIB PASS (×2-internal) licenses **only** a conf draft at the same bars; CALIB FAIL rests STOP.
- CONF PASS (×2-internal) establishes the generalized capability at **claim grade, scoped strictly to the instantiated G2 graph** (`masterSeedUsed=20261221`, adjHash `aaced5e0`) and the frozen protocols above, not to all possible 5×16 graphs or an untested G2 distribution. CONF FAIL rests STOP with bars unmoved.
- A verdict for one challenge never licenses another; 3A v5 / 3B v4 / 3C (i) original-scope PASSes and every prior FAIL stand untouched. No build stage (B1–B5, P0–P5) is licensed by this wave.

## Build-time verification (zero reserved seeds scored)
- Source drivers reproduce canonical hashes exactly: 3A conf5 `c566d3da`, 3B v4 conf `583ff46a`, 3C v1 (i) conf `7fc6608a`.
- Unified G-v1 builder equivalence check on legacy G1 parameters + legacy probes: all 9 G-3B summary numbers and selected-K distribution `{3:2, 4:38}` match `583ff46a` exactly (zero diffs).
- G2 driver parse PASS; non-reserved diagnostic smoke seeds 1–3 ×2 bit-identical, identity 120/120, G2 adjHash `aaced5e0`, masterSeed 20261221; zero reserved seeds scored.
