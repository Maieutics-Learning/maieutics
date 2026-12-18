# Stage 1.5 — v0.3 rig/bar diagnosis and v0.4 options (2026-12-17)

**Status: DIAGNOSTIC ONLY. Licenses no compute.** The countersigned v0.3 text, ledger (hash `c308fda1`), and verdict (H1 VALIDITY FAIL rig; H2 VOID report-only — `stage1.5-closeout-v03.md`) stand unchanged. Any retry is a rerun under `src/RETIRED.md` ("rerun = new prereg"; a retired/closed verdict re-opens only with a fresh countersigned mini-prereg naming the verdict it overturns): new prereg version naming the v0.3 VALIDITY FAIL, fresh disjoint confirmatory seeds, battery, countersign, parse-checked driver, separate fire order.

## 1. What failed, in power terms

Primary graph, seeds 7–26 (ledger `stage1.5-wave1-v03.json`):

| Contrast | Mean diff | SD diff | dz | Wins | Exact perm p | Bar |
|---|---|---|---|---|---|---|
| nav>nb (H1 gate) | +0.03917 | 0.0943 | 0.415 | 14/20 | 0.039806365966796875 | p<.01 AND ≥16/20 |
| nb>rand (rig) | +0.02013 | 0.1083 | 0.186 | 10/20 | 0.20759868621826172 | p<.01 AND ≥16/20 |

Absolute accuracy means were ordered (.9038/.8647/.8445) and all validity controls passed, so this was not a broken run. It was an underpowered/inconsistent instrument against a deliberately high sign bar:

- If the true per-seed win probability equals the observed rate, an identical next wave passes with probability ≈23.8% (nav>nb at p_win=.70, ≥16/20) and ≈0.6% (nb>rand at p_win=.50).
- ~83% power at ≥16/20 needs p_win≈.85. Keeping the 80% proportion bar at n=40 does not rescue a .70 win rate (P(≥32/40 | p=.70) ≈ 11.1%).
- Conclusion: **more seeds alone cannot clear this bar, and lowering the bar after seeing v0.3 would be post-hoc. The per-seed consistency (effect ÷ SD) must rise.**

## 2. Seed-level diagnosis (filed ledger only; no new compute run)

1. **Probe-set composition differs per arm — prime suspect.** Each arm is scored on its *own* visited×frontier pairs (counts range 246–546 per seed/arm). Nav visits more rooms (distinct means: nav 39.4, nb 29.25, rand 23.0), so its frontier set is smaller and differently composed. In all 6 nav>nb losing seeds nav visited *more* distinct rooms yet lost (e.g. seed 21: 39 vs 32 distinct, diff −0.124, pairs 312 vs 480). The paired diff mixes "evidence quality" with "which pairs happened to be probed" — composition variance the policy effect must overcome.
2. **Ceiling/luck coupling.** corr(diff_nav−nb, nb accuracy) = −0.670; corr(diff_nb−rand, rand accuracy) = −0.751. When the comparator lucks high on a seed, the diff collapses. Diff SDs (.094/.108) dwarf the means (.039/.020).
3. **Already-filed alternatives do not rescue (and must not be cherry-picked).** ARI diffs: nav>nb wins 15/20 (mean +0.11059), nb>rand wins 9/20 (mean +0.06478) — both fail the same bars. Second-graph accuracies: nav>nb 14/20 (p=0.038095), nb>rand 11/20 (p=0.02949) — also fail. Swapping metric or graph *because* these looked better on wave seeds would be selection on confirmatory outcomes; barred.
4. **Calibration never measured the gated contrasts.** calibration-v2 (seeds 401–420, hash `63450440`) verified feasibility (60/60), donor bands, and the H2 margin, but its ledger stores only counts (cases/empty/degenerate) — no per-case accuracies, hence no win-rate/dz potency estimate. The wave was fired on an instrument whose calibration measured everything *except* whether the two gated contrasts can pass. That gap is fixable by design (potency gate, §5).

## 3. Fixing the rig

A rig's job: prove the instrument detects a known evidence-quality difference; if it cannot, void the trial. Options:

- **R1 — Correspondence rig (recommended).** Same nb explorer and evidence; builder fed real evidence vs correspondence-destroyed evidence (the §5 E3 room-permuted donor assignment), paired per seed under the same bars (p<.01 AND ≥80% wins). The manipulation is known-large by construction (permuted ≈.56–.57 vs real ≈.86 in v0.3) and holds the explorer constant, isolating builder sensitivity. nb>rand is demoted to a report-only diagnostic. Prereg must state the rationale: the v0.3 rig conflated a policy-ordering *claim* (nb beats rand — itself empirical, win prob ≈.5 here) with instrument *validity*.
- **R2 — Keep nb>rand rig, earn it in calibration.** Legitimate only if fresh-seed calibration under the new instrument demonstrates rig potency (≥34/40 wins, §5) *before* countersign; otherwise stop and do not fire. Most conservative; may be unfixable at T*=48 if the nb/rand policy contrast is intrinsically a coin flip for frontier prediction.
- **R3 — Degraded-evidence rig.** nb-real vs nb with doors shuffled/truncated, paired. Similar logic to R1 but harder to define cleanly; not recommended over R1.

Owner choice required: R1 (redefine what the rig tests, with reasons preregistered) or R2 (retain original rig under a hard calibration stop-gate).

## 4. Clearing the higher bar (nav>nb): instrument fixes to test in calibration only

- **A. Common-support probing (top priority).** Per seed, score every arm on the *identical* probe set: frontier rooms observed by all three arms, visited endpoints visited by all three (fallback/min-support rules predeclared in the draft). Removes composition variance (§2.1). Claim wording narrows honestly to commonly-observed frontier rooms.
- **B. Builder variants (mouse-side, disclosed).** B1 visited-only spectral (frontier leaves excluded from the Laplacian embedding; plurality rule only assigns frontier rooms — frontier leaves currently enter the builder subgraph and may distort visited clusters). B2 consensus multi-restart (aggregate restarts rather than winner-take-all) for stability. B3 edge-count-weighted observed graph (door seen k times weighs k).
- **C. Support conditioning.** Primary-score (or report) frontier rooms with ≥2 observed visited neighbours, where plurality ties/single-door noise are worst. Explicit scope change if primary.
- **D. Horizon sweep (calibration only).** T ∈ {24, 48, 96}: longer horizons gather more evidence but may saturate/converge arms (all ≈.95+ → diffs shrink); shorter may accentuate nav's coverage edge. Freeze the chosen T in the confirmatory prereg; claim is scoped to that T.
- **E. Seed count.** n=20 keeps exact 2^20 enumeration. n=40 with the same ≥80% proportion needs a preregistered seeded Monte-Carlo permutation (e.g. 200,000 draws, fixed RNG) since exact 2^40 is infeasible. Decide after calibration potency is measured (at p_win≈.85, n=20 already gives ≈83% power).

**Not allowed:** lowering the 80% bar because v0.3 missed it; reusing seeds 7–26 as confirmatory; promoting second-graph/ARI results seen on wave seeds; pooling graphs; rerunning v0.3 hoping for a different roll (two runs were bit-identical).

## 5. Recommended v0.4 path (two-stage, potency-gated)

- **Stage A — instrument calibration (needs owner order; selection-rule draft first).** Fresh seeds 601–640 (40, never scored). Grid ≤6 configs: builder {v0.3 D2-relocated, visited-only (B1), visited-only+consensus (B2)} × probing {own-frontier, common-support (A)} at T*=48 (optional T=96 arm for the best pair). The v0.4A draft preregisters the selection rule *before* the sweep: choose the config maximising min(nav>nb wins, rig wins) subject to 0 degenerate cases and recomputed donor bands; **STOP (no countersign, no fire) if the best config shows <34/40 wins on nav>nb or on the rig.** All grid configs filed, losers included.
- **Stage B — confirmatory (fresh text, fresh seeds).** Freeze v0.4 with the selected config; recalibrate donor bands (and H2 margin only if H2 stays gated — recommendation: H2 report-only in v0.4, one gated claim). Battery → countersign → driver parse-checked (not run) → separate fire order → seeds 1001–1020 (never scored), bars unchanged (exact p<.01 AND ≥16/20; or the preregistered n=40 equivalent), two bit-identical runs, closeout either way.

## 6. Decisions needed from the owner

1. Rig: adopt **R1** correspondence rig, or retain nb>rand under **R2**'s hard potency stop-gate?
2. Approve drafting the v0.4A selection-rule draft (still no compute), then a Stage-A calibration-sweep order?
3. Confirmatory n=20 (exact) vs n=40 (Monte-Carlo perm); H2 gated vs report-only in v0.4?

Until ordered: no calibration sweep, no driver, no wave, nothing pushed.

Sources: `stage1.5-wave1-v03.json` (hash `c308fda1`), `stage1.5-closeout-v03.md`, `stage1.5-mini-prereg-v0.3-DRAFT.md`, `stage1.5-calibration-v2.json` (hash `63450440`), `src/RETIRED.md`. All seed-level statistics above were computed from the filed v0.3 ledger in this session.
