# Stage 1 reconstruction — step by step from the v1.2 baseline (2026-12-16)

Status: RECONSTRUCTION PASS. Owner order: start back from the baseline quote
("Stage 1: v1.1 battery closed PARTIAL; v1.2 proposed, not cleared to fire… No
Stage-1 compute has been burned yet") and redo it step by step, prerequisites
first, with contextless fresh-eyes + contextless Gemini + all legs, pretending
first time through. All reviewer legs this pass were NEW sealed calls,
artifact-only, outcomes withheld (raws: `stage1-reconstruction-raw-2026-12-16.md`).
No compute was fired in this pass; frozen drivers/ledgers untouched. The
reconciliation-with-actual-history appendix (§9) is post-hoc and was NOT shown
to any leg.

## Step 0 — prerequisites (nothing fires before these exist)

- **Step 0 skills**: `src/tools` listed + `src/tools/README.md` read; skills
  used: memory (reconcile/log), fresh-eyes (sealed battery). Blocking per
  `src/agents-augment.md` §1.
- **Stage 0 GREEN** (`src/evidence/stage0/stage0-closeout-v3.md`): wave-3 PASS
  4/4; tdMean 1.145607 bit-identical ×3 waves, rewshuf 0.296492, 20/20,
  p=0.0001. Its lessons became binding house rules (`agents-augment.md` §8):
  shuffle rewards never actions; comparison-only bars (perm p + sign test,
  effect sizes reported never gated); bit-identical reruns + seed trace filed.
- **Stage-1 box** (`index.html` st1): navigator vs coin-flips on one map,
  scored on ground covered + rooms grouped; tie → claim FALSE. Stage chain
  0→1→2→3+, no step inherits approval; every wave: mini-prereg → countersign →
  fire order → run → post-review. Base rate filed on page: Stage 1 ≈ 0.30.
- **Retired check** (`src/RETIRED.md`): Stage 1 (st1) is a NEW gate, names and
  overturns no retired verdict (T1/T3/T4, staircase/breeding, relational
  SIGNAL-ABSENT stand). No-compute-on-uncountersigned-text rule in force.

## Step 1 — v1.0 design (cheapest load-bearing shape, Stage-0 pattern)

Filed: `stage1-mini-prereg-v1.md`. Claim: tabular cognitive-map navigator
(visited-count map + greedy least-visited neighbor) covers more AND recovers
planted clusters better than uniform random walk, 48 nodes (3×16 planted),
T=1000, 20 seeds, comparison-only bars b1 perm p<.01, b2 sign ≥16/20,
b3 clustering perm p<.01, b4 seed-7 bit-identical; twin G′ diagnostic VOID.
Why this shape: source is Leikanger neoRL (arXiv:2202.09646) Tolman-map idea,
but v1 deliberately does NOT implement NRES/Monty frames — cheapest shape
first, same as Stage 0 tested the cheapest learning shape. Scope-labeled.

## Step 2 — fresh single on v1.0 (new sealed leg this pass)

**VERDICT: REJECT.** Saturation at T=1000 on 48 nodes called fatal
spontaneously ("random walk covers in ~200–500 steps; ceiling effect renders
b1/b2 meaningless"), plus ARI-on-visited-subgraph invalidity (at saturation
the subgraph IS G, so ARI grades LPA-on-G, not the agent), triviality of
greedy-vs-random, and map-update underspecification. Cheapest next: T=100,
then 50 if still saturated.

Adjudication (mine): saturation ACCEPT (identical to original Round-1 F1);
ARI-invalidity PARTIAL (true conditional on saturation — fix the horizon, not
the metric); triviality REJECT as a blocker (the checklist gate IS
navigator-vs-wandering; triviality is already the scope label); impl-gap
PARTIAL (twin order-independence is the real content). Blind-test datum: this
leg did NOT spontaneously raise the missing non-backtracking control (the
original 2026-12-14 single reviewer did) — reviewer variance is real; a
single check is a sample, not a census.

## Step 3 — v1.1 patches (derived from Step 2 adjudication)

Filed: `stage1-mini-prereg-v1.1.md`. (1) Calibrated horizon: disjoint 5-seed
probe, median rand cover M, T*=⌊0.5M⌋, M<40 STOP. (2) Clustering input fixed:
unweighted induced subgraph of visited nodes, ARI proxy disclosed as
convenience metric. (3) nb arm added (1-step tabu, no map); primary
comparison nav vs nb, nav vs rand kept. (4) Twin distributional with
local-info-only driver rule. Bars unchanged in form; rig-void (nb>rand
≥16/20 resolves or wave VOIDs) and twin-void added with teeth.

## Step 4 — 3-leg sealed battery on v1.1 (new legs this pass)

- **Leg 1 generateText: PASS.** Endorses calibration, nb, twin/local-info,
  n=20-as-bench-probe, ARI-as-proxy. Cheapest next: ER no-cluster graph
  (parked v2, same ruling as original Leg-1 F4). Note divergence from the
  original Leg 1 (PARTIAL, ARI-confound fatal): this sample of the same
  reviewer class grades the disclosed proxy valid. Variance again.
- **Leg 2 Gemini (math/implementation): REJECT.** F1 perm spec underspec
  (paired? statistic? tail? exact-vs-MC) — ACCEPT. F2 LPA parameters missing
  (init/order/stopping/ties, disconnected components) — ACCEPT. F3 ARI
  denominator undefined for unvisited nodes — ACCEPT. F4 nb step-0 undefined
  (no predecessor) — ACCEPT spec-sliver. F5 graph generation underspecified
  (no SBM probabilities, no connectivity mechanism) — ACCEPT spec-sliver.
  F6 sign ties / two-sided resolution — PARTIAL: ties-as-failures ACCEPT
  (write it); two-sided subpoint REJECT (bars are one-sided by claim
  direction). F1–F3 independently reproduce the original Leg-2 ACCEPTs.
- **Leg 3 Groq (alternative-explanation): PARTIAL.** F1 no ARI-vs-rand bar
  while claim says "better than both" — ACCEPT (new catch, missed originally;
  fix by narrowing claim or adding a bar — owner choice, bars must not move
  silently). F2 least-visited-random rival arm — REJECT: nav already IS
  uniform-over-least-visited-slice; the rival redescribes the mechanism
  (identity, not a rival). F3 twin omits rand clustering — REJECT (misread:
  twin must pass b1–b3 incl. b3 on G′). F4 calibration sensitivity — PARK v2
  robustness reporting. F5 ARI size-sensitivity — PARTIAL: report |V_vis|
  per arm alongside ARI (cheap accept); deeper normalization parks in v2
  metric track.

Battery score: adoptions 3 full + 2 slivers + 1 claim-fix + 1 reporting
sliver; real gaps all in spec-implementability, none against claim shape,
bars, or calibration. Same layer pattern as original Round 2.

## Step 5 — adjudication → v1.2 (spec-only patch set)

Filed baseline: `stage1-mini-prereg-v1.2.md` (the user's restart anchor).
Patches: (1) paired sign-permutation spec (one-sided, mean-difference,
exact 2^20 or MC B=100k filed seed); (2) LPA spec (init c=v, async seeded
order, max 50, modal ties → lowest id) + ARI strictly on V_vis; (3) label-free
tie-break (visit-count → discovery order → per-(seed,step) RNG index; global
ids never read); (4) claim tightened to "scores higher on the disclosed ARI
proxy". Everything else byte-identical. This pass's fresh adjudication
reproduces patches 1–4 and adds candidates below (§7) — mostly slivers the
original battery's Gemini also implied but the original adjudication filed
only as driver conventions.

## Step 6 — battery on v1.2 (the originally-owed diff check, run full)

Original adjudication recommended "one capped single-check on the v1.1→v1.2
diff only" — never filed. This pass runs the full 3 legs on v1.2 as the
current artifact (owner: "fresh eyes and gemini and all"):

- **Leg 1 generateText: PASS** — endorses ARI-on-V_vis, calibration+kill
  switch, label-free tie-break, nb/rand rig, twin, 16/20. Cheapest next:
  120-node scale probe (v2 scaling, parked).
- **Leg 2 Gemini: REJECT**, 7 findings: graph generation unspecified
  (still); nb step-0 + degree-1 dead-end undefined (still); sign-tie
  handling omitted (still); ARI degenerate 0/0 unhandled (new); perm
  exact-OR-MC discretion (new — mandate exact); **LPA lowest-id tie
  contradicts the label-free constraint (new, internal contradiction)**;
  calibration walk uncapped (new, minor).
- **Leg 3 Groq: PARTIAL**, 10 points: memwalk (global-avoidance) rival;
  ARI-coverage confound; tie-break bias; fixed start; single graph;
  calibration bias; rig strictness; twin strictness; perm robustness;
  reproducibility. Rulings: memwalk PARTIAL/PARK-v2 (binary visited-set ≠
  graded counts, and claim scope is vs wandering+tabu — converges with
  original Leg-1 F3); ARI-coverage PARTIAL (real interpretation limit of
  V_vis-ARI, paired design + disclosure mitigate; v2 metric track — note
  the tension with Leg-2's computability patch, different layers);
  tie-bias REJECT (arm definitions differ by design); fixed-start REJECT
  (misread: per-seed filed starts); single-graph PARK (scope label);
  calibration-bias REJECT (disjoint/frozen, original ruling stands);
  rig+twin strictness REJECT softening (deliberate teeth; no
  tuning-to-reviewers); perm-robustness REJECT (exact dominates);
  reproducibility REJECT (misread: ledger mandates seeds/dumps/trace).

## Step 7 — reconstruction verdict

**v1.2 is NOT cleared to fire as written.** The v1.2 battery found one
internal contradiction (LPA lowest-id vs label-free) and five unwritten
driver conventions. A spec-only v1.2.1 patch set (no bar/arm/graph/n
changes except the owner-choice item): (1) graph generation written out
(SBM p_in/p_out + connectivity restart rule); (2) nb step-0 = uniform over
all neighbors, degree-1 = backtrack; (3) sign ties count as failures
(denominator stays 20); (4) ARI degenerate convention written (driver
actual: n<2 → 1, denom 0 → 1 — `stage1-driver-v1.2.js` ll.105,119);
(5) permutation = exact 2^20 only, MC option struck; (6) LPA modal ties
label-free (discovery-order/seeded, NOT lowest id); (7) calibration cap
(e.g. 20,000 steps → regenerate); (8) claim/bar match on clustering:
either narrow claim to nav-vs-nb for ARI or add ARI-vs-rand bar
(owner choice — adding a bar is a bar change, narrowing is wording);
(9) report |V_vis| per arm beside ARI. Items 2–5 were in fact implemented
silently in the frozen driver (`stage1-driver-v1.2.js` ll.93–95, 105,
118–119) — the reconstruction's point is they were never *specified*, so a
fresh driver writer could choose differently and void comparability.

Firing still needs the unchanged chain: countersign of the patched version
+ frozen driver + explicit fire order. This pass fired nothing.

## §9 Appendix — reconciliation vs actual filed history (post-hoc; withheld from legs)

Scoring the blind legs against what actually happened later (waves filed
2026-12-16, closeout `stage1-closeout-v12-v13.md`):

- **Gemini v1.2 F6 (LPA lowest-id contradiction) PREDICTED wave-1's twin
  artifact**: twin ARI diverged under lowest-id ties (navPrime ARI mean
  0.390 vs nav 0.219) while coverage/signs were identical — the eventual
  v1.3 fix (label-free modal tie) is exactly the patch Gemini demanded,
  reached blind. Strongest validation in this battery.
- **Rig VOID wave 1 (nb>rand 15/20 <16)** landed inside the original
  Leg-2-F4 power math (P(X≥16|20,0.75)≈0.415): the conservative rig did
  void once, as priced. v1.3's T* recalibration (not bar-softening)
  resolved it (18/20) — the adjudicated route, not tuning-to-reviewers.
- **ARI proxy FAIL in both waves (p=0.147; p=0.514809, nav .365189 vs nb
  .368230)** directionally backs the ARI-confound family (original Leg-1
  F1, Groq v1.2 F2): coverage separated cleanly, the ARI proxy did not.
  The proxy remains disclosed-as-proxy; metric replacement stays the
  parked v2 track needing its own prereg+countersign.
- **Coverage half**: every leg's design endorsements held up (wave 2
  nav>nb 20/20, nav>rand 20/20, rig 18/20, b1 p=9.54e-07, twin
  bit-invariant after the label-free fix). The claim shape was sound;
  the spec holes were real. Both halves of that sentence matter.
- Cheese/frontier pilots (v1–v5, exploratory reconstructions) sit outside
  this chain: they postdate the baseline and were never premises here.
  Whether the lost session ended at the frontier pilot remains UNKNOWN
  (no artifact); nothing in this reconstruction depends on it.

## Score

Rounds this pass: v1.0 single (REJECT, 2 fatal-correct), v1.1 battery
(PASS/REJECT/PARTIAL), v1.2 battery (PASS/REJECT/PARTIAL). Adoptions into
the v1.2.1 patch list: 6 spec fixes + 1 internal-contradiction fix + 1
claim/bar match + 1 reporting sliver. Diminishing returns? No — the v1.2
round found a genuine internal contradiction the v1.1 round could not
(see §9). Next reviewer step after a v1.2.1 is filed: one capped
single-check on the diff (the original owed step, now properly scoped).
