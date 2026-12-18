# Stage 1.5 mini-prereg — v0.2 DRAFT (battery-amended) (UNCOUNTERSIGNED / NOT FIRED / NO COMPUTE LICENSED)

Status: DRAFT filed 2026-12-17 on owner order ("draft tests to test this").
Owner decisions 2026-12-17: D1 = observed door lists (§3); D2 = D2-relocated
builder for wave 1 (§4); D4 = YES second-graph report-only sensitivity arm.
Battery review DONE 2026-12-17 (stage1.5-battery-adjudication.md: Leg1
reconstruction faithful/truncated at output cap; rival leg 6 findings —
4 adopted as spec tightenings, 1 adopted report-only, 1 adopted in
calibrated convention form; Gemini leg quota-owed, disclosed).
v0.2 below is the battery-amended draft. Nothing in this file
authorises running anything. Next steps if the owner
wishes: battery → owner amendments → countersign (names exact version) →
separate fire order. Stage 1 PASS (v4.0 discovery track) is not re-opened,
not retro-changed, and does not license this.

Spawn: Stage 1 box reality check in index.html ("the checker sits OUTSIDE
the mouse; it never groups rooms itself") + external review
`src/evidence/stage1/external-review-stage1-2026-12-17.txt` Parts VI–VII.

## 0. The problem this draft must solve honestly

The Stage 1 mice (frozen driver `stage1-driver-v4.0.js:88-100`) are
exploration policies only:

- `nav`: move to the least-visited neighbour (visit counts only).
- `nb`: random neighbour except straight-back (no counts at all).
- `rand`: uniform random neighbour.

None of them builds, stores, or could report a representation. Stage 1.5
therefore cannot be "ask nav what it thinks". It must add a model-forming
component ("builder") to the mouse and test the *combined* system, while
keeping the three explorers as evidence-gatherers and comparators. The
builder sees ONLY mouse-side evidence (see §3) — never the adjacency
matrix, never cluster labels. The evaluator (scorer side) may use ground
truth to score and to select probes, exactly as Stage 1 scoring did; the
agent never sees the selection rule's answers.

Single-variable discipline vs Stage 1: graph, seeds, salts, T*, and the
three exploration policies are reused verbatim (identity asserts below).
What changes is (a) the grouping now happens mouse-side, and (b) the
primary claim is prediction on unobserved structure, not reconstruction.

## 1. Standard evidence table (all ten rows)

| Row | Stage 1.5 draft content |
|---|---|
| Hypothesis | H1 (formation): a mouse that builds its own grouping from its own 48-step evidence can predict cluster relationships for FRONTIER rooms it has never entered, better than the same builder fed nb's evidence. H2 (update, separate claim): after one contradicting observation, the updated representation improves predictions about the affected rooms without degrading predictions about unaffected rooms, vs a frozen (no-update) representation. |
| Mechanism | nav's balanced coverage gathers evidence from all 3 neighbourhoods (Stage 1 coverage means .820833/.609375/.479167), so a builder working only on that evidence has signal about borders and frontier rooms; nb/rand evidence is thinner/one-sided, so the same builder does worse — the comparison isolates "exploration quality → internal model quality", which Stage 1 (external decoder) could not test. |
| Baseline | Same frozen builder fed nb evidence (primary comparator, paired per seed); rand-fed builder (rig: must lose to nb-fed); Stage 1 external D2 decoder (report-only ceiling bridge, NOT a subject and NOT gated on). |
| Controls | (i) Shuffled-evidence control: builder fed a trace/counts from a DIFFERENT seed (mismatched evidence) — must fall to chance, else leakage. (ii) No-update control for H2 (frozen representation, same extra steps). (iii) Full-rebuild control for H2 (refit from all evidence incl. surprise; bounds what "appropriate update" can claim). (iv) Twin G' (permuted labels; builder must be label-invariant). (v) Builder-input audit: builder receives only the frozen evidence object (§3); code asserts no adj/label access. Controls (i) is a validity/rig check; (ii)/(iii) are H2 comparators. |
| Primary metric | H1: frontier pairwise prediction accuracy — for every (visited v, frontier u) pair, predicted same-cluster/not vs truth. Frontier u = never entered but observed as a neighbour of ≥1 visited room. Paired per seed (20 seeds); gate on the COMPARISON only (house rule). Report-only bridges: absolute accuracy, ARI_all48 of the agent's visited+frontier assignment vs Stage 1's .658973 (nav, external D2). H2: two gates (battery A5) — G1 targeted-accuracy gain vs frozen, G2 unaffected non-degradation vs calibration band (see §5); the single Δtargeted−Δunaffected number is report-only. |
| Failure criteria | H1 FAIL if permutation p ≥ .01 OR sign wins ≤ 15/20 (bar mirrors Stage 1: p<.01 AND ≥16/20 — proposed, to be confirmed at countersign; bar never moves post-hoc). Rig FAIL (rand-fed ≥ nb-fed, or shuffled ≈ real) ⇒ VALIDITY FAIL, claim void regardless of H1 numbers. H2 judged only if H1's rig passes; H2 FAIL voids H2 only. Twin/bit-identical failures ⇒ VOID (Stage 1 convention). |
| Replication | Two full runs bit-identical (canonical hash); seed-7 rerun slice identical; full seed trace filed. Driver frozen at countersign; ledgers read-only after fire. |
| Generalisation | Single bench graph (adjHash `068a7f88`) as in Stage 1 — a stated limitation, not a claim. ADOPTED (owner 2026-12-17): a second-graph report-only sensitivity arm (different master seed, same recipe, same frozen rules) is included; it cannot rescue a FAIL on the primary graph. All gated statistics (perm/sign) are computed on the primary graph ONLY; the second graph is a separate report-only table, never pooled (battery A8). |
| Limitations | (1) Builder algorithm is supplied by us (see §4 decision) — passing shows the *system* (explorer+builder) forms predictive internal structure; it does NOT show the mouse invented grouping itself. (2) One graph, 20 seeds, tabular evidence only. (3) Frontier prediction uses observed incident doors; predicting structure with zero observed doors is untestable here and is not claimed. (4) H2 surprise is evaluator-selected (scorer-side rule, §5); agent sees only the observation. |
| Next-stage permission | If H1 PASS: licensed to *draft* strengthened Stage 2 prereg (acquire→…→verify + ablations) — Stage 2 itself still needs its own prereg+countersign+fire. If H1+H2 PASS: same, with H2 as Stage 2's update-probe precedent. A FAIL licenses nothing and is filed with equal prominence. B1 remains gated on Stages 0–2 regardless. |

## 2. Bench and mice (reused verbatim from Stage 1 v4.0)

- Graph: 48 nodes, 3×16 planted clusters, SBM p_in .22 / p_out .022,
  connectivity rejection, masterSeedUsed 20261214, adjHash `068a7f88`
  (asserted in driver; any mismatch = abort).
- Seeds 7–26 (20, paired); salts nav=1/nb=2/rand=3; startNode/choiceIndex
  formulas verbatim. Explore phase T* = 48 moves (Stage 1 calibration).
- Identity asserts (must pass pre-gate): nav/nb/rand traces at T*=48 and
  coverage means .820833/.609375/.479167 reproduce Stage 1 v4.0 exactly;
  twin G' (TWIN_SEED 20261216) traces reproduce v4.0 prime arms.
- Subjects: **nav+builder (primary subject)**, nb+builder (primary
  comparator), rand+builder (rig). The external Stage 1 D2 decoder runs
  scorer-side, report-only (bridge number .658973 nav ARI_all48).

## 3. Evidence object (what the builder may see — freeze at countersign)

Mouse-side evidence E, built only from the traversal:
trace (ordered visited rooms), visit counts, discovery order, and the
door lists the mouse observed at rooms it entered (adjacency of visited
rooms only — this is what the Stage 1 mouse already "sees" when choosing
a step; no door list of any unvisited room).

OPEN DECISION D1 — DECIDED by owner 2026-12-17: observed door lists
(matches what the mouse physically saw; traversed-only throws away seen
doors and would make frontier prediction near-impossible). Frozen for
battery/countersign unless battery+adjudication amends it pre-countersign.
Builder input is exactly the sparse observed-edge structure of E: rooms =
visited rooms plus frontier rooms as observed neighbour IDs only; the
builder computes on that observed subgraph ONLY and assumes no unobserved
rooms or edges. The union of observed door lists IS the mouse's own
evidence by design (the disclosed "assisted" in §4) — not leakage —
provided the §5/E3 audit asserts no input beyond E. (Battery A1.)

## 4. Builder (the model-forming component — OPEN DECISION D2)

Candidates, in draft-recommendation order:

1. **D2-relocated (DECIDED by owner 2026-12-17 as the wave-1 builder):** the frozen Stage 1 v4.0 D2
   spectral grouping (multi-restart k-means, arm-blind winner .258124),
   reimplemented to consume ONLY evidence object E and run inside the
   mouse. Single-variable logic: the only change vs Stage 1 is *where*
   the grouping happens and *what it is asked to do* (predict frontier).
   k=3 is supplied by design (as the algorithm itself is; disclosed in
   Limitations, not discovered by the mouse).
   Honest label: "assisted internal formation" — the algorithm is ours;
   the representation is the mouse's own product from its own evidence.
2. **Agent-native local builder (later wave candidate):** a simple local
   rule using only counts/common-door overlap gathered en route. Stronger
   autonomy claim, weaker/unknown performance; needs its own calibration.

D2 must be label-invariant (twin PASS is a gate, not a hope): deterministic
starts and tie-breaking derived from discovery order only, asserted on G'.

## 5. Experiments

### E1 — Frontier prediction (H1, primary gated claim)

1. Explore 48 steps (policies verbatim). Freeze E and representation R
   (builder output: grouping of visited rooms + a same-cluster prediction
   rule for frontier rooms derived from R and observed doors). FROZEN
   prediction rule (battery A2): for frontier room u, look at its observed
   visited neighbours; predict u belongs to the plurality builder-cluster
   among them (ties: the cluster whose earliest-discovered member is
   earliest in discovery order); predict same-cluster(v,u) iff v's
   builder-cluster is that plurality cluster.
2. Probe (scorer-side): all (visited, frontier) pairs; truth from planted
   clusters. Metric per §1. Pairs are enumerated by a frozen rule, not
   sampled by hand.
3. Calibration gate BEFORE countersign (arm-blind, disjoint seeds
   e.g. 401–420, pattern follows Stage 1 v4 detector calibration): verify
   every seed yields a non-degenerate probe set (frontier rooms exist and
   both same- and cross-cluster pairs occur). If some seeds are degenerate,
   the probe definition must be amended in this draft BEFORE countersign —
   never handled ad-hoc after seeing results. Wave seeds 7–26 are FIXED
   and never discarded: if a wave seed's probe set is empty or single-class,
   its H1 paired diff is DEFINED as 0 and counts as a non-win in the sign
   test (conservative; Stage 1 ties=failures convention) — predeclared
   here, never chosen post-hoc (battery A3). Calibration must also report
   the degeneracy rate on 401–420; a high rate is grounds for the owner to
   amend T* BEFORE countersign, not after firing. (Stage 1 v4 experience:
   subset ARI was defined for all seeds; do not repeat a silent hole.)
4. Bars (proposed): perm p<.01 AND sign ≥16/20 on nav+builder vs
   nb+builder frontier accuracy; rig nb+builder > rand+builder same bars;
   shuffled-evidence ≈ chance (pre-set band from calibration).

### E2 — Surprise-update probe (H2, separate gated claim, runs only in the same wave's second phase)

1. After E1 probing, ONE surprise observation per seed, selected by a
   FROZEN scorer-side rule (battery A4): among frontier rooms the builder
   mispredicts (plurality cluster ≠ true cluster), pick the one with the
   most observed doors in E; ties → earliest in discovery order (never
   node index — label invariance). If NO frontier room is mispredicted on
   a seed, that seed's H2 paired diff is DEFINED as 0 (non-win; counted
   and reported) — no substitute surprise is invented. Selection uses
   truth, agent sees only the revealed door/traversal. The agent is
   forced to traverse that door (ONE forced observation, counted
   separately), then gets a fixed update budget (+24 explore steps under
   its own policy; +25 moves total).
2. Rebuild/update per the frozen rule → R'. Re-probe: targeted pairs
   (involving the surprised room's true cluster) and unaffected pairs.
3. Comparators on identical extra evidence: frozen R (no-update), full
   rebuild from all evidence. H2 gates — TWO separate gates, never one
   subtraction (battery A5): (G1 targeted) updated beats frozen on
   targeted accuracy, perm p<.01 AND sign ≥16/20; (G2 non-degradation)
   unaffected accuracy does not degrade vs frozen beyond the
   calibration-set non-inferiority band (pre-set from 401–420 calibration,
   sign + diff reported). H2 PASS requires G1 AND G2. The single
   Δtargeted−Δunaffected number is report-only. If R' ≈ rebuild, wording
   must say "rebuild-equivalent", not "revision" — the label is decided
   by the numbers, pre-written here. Any E1 rig FAIL voids the ENTIRE
   trial including E2 (battery A6): E2 numbers are then filed
   report-only with no H2 verdict.

### E3 — Validity controls (not optional, not report-only)

- Shuffled-evidence (mismatched seed) accuracy ≈ chance band.
- Builder-input audit: static check + runtime assert that builder input
  is E only; any adj/label read aborts the run (VOID).
- Twin G': identical gated means/signs/perm to G (Stage 1 convention).
- Size-matched decomposition (REPORT-ONLY, battery A7): builder fed a
  deterministic subsample of nav's E truncated to nb's visited-room count
  (first-k in discovery order, k = nb's count that seed). This decomposes
  "how much discovered" vs "where discovered"; it cannot gate, rescue, or
  overturn H1 — it prices the rival's confound honestly. (Claim wording
  already counts balanced coverage quantity as part of the mechanism —
  Stage 1's gated coverage win.)

## 6. What this draft deliberately does NOT claim

- Not self-direction: task, maze, builder, probe, and surprise are all
  externally set. Blocked items (9)/(10)/(11) unchanged (no live decider,
  no sensor-to-rule loop, no memory/policy/budget writes beyond this
  bench's frozen protocol).
- Not a Stage 1 re-test: Stage 1 PASS (v4.0 discovery, decoder-side)
  stands as scoped; E1's bridge ARI is report-only.
- No TD/neural learner is required for wave 1 (bonus pilots v9b/v9c showed
  a learned field can carry content, but 1.5 wave 1 isolates the
  formation/prediction question with the cheapest frozen builder; a
  TD-field builder is a later candidate, cf. bonus synthesis).

## 7. Open decisions for owner / countersign

- D1 evidence object: DECIDED — observed door lists (owner 2026-12-17).
- D2 builder: DECIDED — D2-relocated wave 1 (owner 2026-12-17);
  agent-native local builder parked as later-wave candidate.
- D3 bars: perm p<.01 + sign ≥16/20 for H1/H2 (mirror Stage 1) — proposed,
  to be confirmed at countersign.
- D4 second-graph sensitivity: DECIDED YES, report-only (owner 2026-12-17).
- D5 H2 update budget (+24 proposed) and surprise-selection rule freeze —
  proposed, to be confirmed at countersign.

## 8. Fire chain (unchanged house rule)

Battery (fresh-eyes legs; Gemini leg still quota-owed — disclosed, needs
owner waiver or completion) → adjudication → THIS draft amended/frozen →
countersign naming exact version → driver written + parse-checked + NOT
run → separate explicit fire order → two bit-identical runs → ledger +
closeout with equal-prominence failure branch → index box update → push
only on order+PAT.
