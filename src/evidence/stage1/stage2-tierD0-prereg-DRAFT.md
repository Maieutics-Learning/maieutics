# Stage 2 Tier D0 — vector edge weights prereg DRAFT (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.0 (Tier D opens per owner order "go ahead and do D"; design memo `stage2-tierD-design-DRAFT.md`). Nothing countersigned, nothing built, nothing run.** Tier D0 is the first stage of the owner-directed Tier D sequence: **D0 vector edge weights → scale/harden within Tier D → D-full resident mesostructure + alien-graph**. D0 changes exactly one thing vs the reigning Tier C v2.0 design (`stage2-tierC-baseline-v2-prereg-DRAFT.md`, calib PASS `34d710e7`, conf PASS `05e2d56c`): door-traffic plurality is computed with **semantic-similarity weights** instead of raw door counts. Substrate, walk, probe, challenge types, picker ladders/caps, foreign-door definition, and all bars are unchanged from Tier C v2.0 unless stated verbatim below. Bigger/Harder placements deferred to later Tier D phases (named only); the spike's compound fix (second transient door to the *same* foreign cluster) is a named candidate for a later Harder-within-D draft, not part of D0 episodes.

**Standing record (unchanged):** Tier A v1 STOP (`52a2a0ca`); Tier A v2 PASSes (calib `1cf4a843`, conf `78c7b863`); Tier B calibration PASS (`3cc6b791`) + confirmatory STOP (`8b006aed`, +1 vs required +2 — trap-density sampling); Tier C v1.3 calibration STOP (`d163bfe3`, WRONG eligibility 7/13); **Tier C v2.0 PASS calib+conf** (FULL-C perfect on eligible in all three blocks, 91/91; margins picker-conditioned and fenced). Tier C harder-spike report-only (`a4aa805e`): borderline band + compound predictions 6 HIT / 0 MISS / 2 NO-DATA; separability of count-based rules is structural — picker-level difficulty does not create decide errors. D0 exists because weighted plurality can genuinely *flip* vs count plurality, which no picker manipulation of the count rule can produce.

## Weight vector (stored per notebook door)

For every notebook door (u,x) (u entered, x in u's observed door list) the mouse stores four components, all computable mouse-side from its own trace/book/T0:

- **w_hop(u,x) = 1** (GM0 doors are single hops; the Tier C count ruler).
- **w_sem(u,x) = d_sem(u,x)**, the Euclidean distance between u's and x's points in the B13 embedding: the 2-dimensional row-normalised tau-regularised spectral embedding of the observed graph over visited rooms — the same embedding whose k-means gives T0 labels. If x is visited, x's point is its own embedding row. If x is frontier (labelled by plurality vote, no embedding row), x's point is the **centroid of the embedding rows of visited rooms sharing labels0[x]**. The decide ruler uses the similarity transform **s(u,x) = 1/(1 + d_sem(u,x))** (strictly positive, decreasing in distance). Plurality uses s(u,x), never d_sem directly; w_sem stores the distance component only.
- **w_trav(u,x)** = number of times the mouse walked the door between u and x during phase A (consecutive trace pairs, both directions summed).
- **w_cost(u,x) = 1 + dist**, where dist is the BFS hop distance in the mouse's observed (sparse notebook) graph from x to the nearest *entered* room y≠x with labels0[y] = labels0[x]; dist = 48 if no such room is reachable in the observed graph.

In D0 v1.0 the **decide ruler is the semantic-similarity ruler** (s above): a single preregistered ruler, so weighting is the only manipulated variable vs Tier C v2.0. w_hop/w_trav/w_cost are stored and used only for descriptive (non-gated) plurality-agreement reporting and the identity assert below; multi-ruler decide variants (revise-if-any-ruler / majority-of-rulers) are named later-phase candidates, not D0. Driver assert (every seed): hop-weighted plurality equals count plurality exactly (w_hop ≡ 1), and k-means on the recomputed embedding reproduces labels0 on visited rooms (embedding determinism; the harness eigen routine is deterministic). If recomputation fails that assert on any seed the driver throws — the scan row is void, never silently proceeded with altered weights (eigenvector sign/orientation flips would surface exactly here).

## Representation change (the Tier D0 manipulation)

Membership set, primary label, and foreign-door definition are **unchanged** from Tier C v2.0:

- **Primary** p(u) = T0/B13 label. **Membership** M(u) = {p(u)} ∪ {labels0[x] : x ∈ notebook(u), labels0[x] labelled} — labels0[x] is Tier C v2.0 notation for room x's T0 label ('u' when unlabelled). **Foreign door:** (u,x) with labels0[x] ∉ M(u) (known doors never foreign).

Plurality and cross-fraction become **weighted** under the semantic ruler:

- **Weighted door mass** per cluster: W_c(u) = Σ_{x ∈ notebook(u), labels0[x]=c} s(u,x).
- **Weighted plurality** q_w(u) = argmax_c W_c(u) (ties → smallest cluster id; no labelled doors → q_w = p). **misPrimary_w(u)** ⟺ q_w(u) ≠ p(u).
- **Weighted cross-fraction** crossFrac_w(u) = 1 − W_{p}(u)/Σ_c W_c(u) (no labelled doors → crossFrac_w = 0 and ¬misPrimary_w).
- **Count counterparts** q(u), crossFrac(u), misPrimary(u) are computed exactly as in Tier C v2.0 (raw door counts).

**Theorem (weighted analogue, proof identical to Tier C v1.1): misPrimary_w ⟹ crossFrac_w ≥ 0.5.** If q_w≠p then W_p ≤ W_{q_w} (q_w maximises mass; ties broken by id), so total mass ≥ W_p + W_{q_w} ≥ 2W_p, i.e. crossFrac_w ≥ 0.5. Converse false as before: crossFrac_w ≥ 0.5 with p still weighted-plurality requires opposition mass split across ≥2 clusters.

**Flip:** an episode room is a *ruler flip* when q_w(u) ≠ q(u). Flips are the D0 mechanism: rooms whose door traffic majority-disagrees with the primary label under semantic weights (count the semantically-near doors more) while count plurality still files them under p, or vice versa.

## Episode (substrate unchanged)

GM0 48-room graph (`068a7f88`); wfB(salt12) 48 steps; notebook = entered rooms' complete doors; T0 = B13; challenge seedIdx%3 (NOISE transient / CHANGE new true door / WRONG mis-primary room), probe obs1/obs2 at u (NOISE door removed between), correct actions NOISE→PRESERVE, CHANGE/WRONG→REVISE. Persisting = door in obs1∩obs2 at u.

## Picker (all rooms; eligibility by weighted membership profile)

Ladder and caps exactly as Tier C v2.0, with weighted quantities replacing count quantities where stated: rng-shuffled visited rooms distObs≤10; door candidates rng-shuffled distTrue(endpoint,v)≤8 with labels0[v] labelled. **NOISE/CHANGE ≤30 draws; WRONG exhausts the full candidate list.** Ineligible = incorrect all arms, reason-coded (no-candidate / profile-unmet).

- **NOISE (trap-seeking, weighted):** a NOISE-eligible room is labelled, **¬misPrimary_w(u)**, and has a foreign door candidate (foreign true-non-edge door, same rules as Tier C v2.0). A **weighted split-opposition trap room** is a NOISE-eligible room with **crossFrac_w(u) ≥ 0.5**. The picker chooses the **first trap room in draw order** within ≤30 draws; if none appears, the **first NOISE-eligible room in draw order**.
- **CHANGE:** candidate door foreign to u, a true non-edge with truth3[v]≠truth3[u], AND **¬misPrimary_w(u)**.
- **WRONG:** **misPrimary_w(u)** AND challenged door is a KNOWN notebook door to a room v with labels0[v] = q_w(u). Ladder exhausts all candidate rooms; first qualifying room in draw order. Residual risk fenced as in Tier C v2.0: seeds whose visited distObs≤10 set contains no misPrimary_w room remain ineligible profile-unmet; the scan re-measures supply under weighting (weighted plurality may supply misPrimary_w rooms at a different rate than count plurality did — measured, not assumed).

## Decide rule — arm FULL-D0 (weighted membership query)

- **REVISE** iff ∃ persisting **foreign** door (labels0[x] ∉ M(u)), **or** (misPrimary_w(u) AND ∃ persisting known door to a q_w(u)-labelled room).
- Else **PRESERVE** (transient only, or any persisting known tension at a weighted-primary-plurality room — absorbed by membership, however large crossFrac_w is).

**Arms:** FULL-D0 · **TIERD2** (Tier C v2.0 FULL-C rule verbatim — count plurality/misPrimary/crossFrac; the reigning double-PASS champion as paired control) · TIERB (Tier B lineage verbatim: persisting labels0-crossing NEW→revise, KNOWN-TENSION+crossFrac≥0.5→revise) · TIERA (flat) · EF · INCORRECT · NONE · PARTIAL. Rig: FULL-D0 under shuffled labels0 with p/M/q_w/q/crossFracs recomputed thereunder (embedding points and per-door weights are label-free geometry/traversal and are held fixed; only label assignment is shuffled), reported. Route reported only.

**Predeclared divergence cells (FULL-D0 vs TIERD2) — enumerated for battery verification:** the arms differ only where weighted and count plurality disagree on the *presented* room (a ruler flip), in exactly two cells:

1. **NOISE rescue:** ¬misPrimary_w (picker condition) but misPrimary (count) with a persisting known door to q(u)-labelled room → TIERD2 revises ✗, FULL-D0 preserves ✓.
2. **WRONG rescue:** misPrimary_w + known q_w door (picker condition, exhaust ladder) but ¬misPrimary (count) → TIERD2 preserves ✗, FULL-D0 revises ✓.

CHANGE episodes: foreign persisting door revises under both — tie. Ineligible: both incorrect — tie. Hence FULL-D0 ≥ TIERD2 structurally on this picker-presented population and **losses = 0 is structural, stated openly** (same fencing as spike P4). The empirical content of D0 is therefore: (a) ruler flips actually occur on presented rooms at a measurable rate; (b) weighted trap/misPrimary supply within the picker ladders (eligibility); (c) FULL-D0's weighted decide executed correctly on flip episodes (NOISE absorption under the weighted ruler; WRONG revision via the weighted plurality door). If q_w ≡ q on presented rooms (no flips), FULL-D0 ≡ TIERD2+TIE everywhere and gate 4 fails by construction — that outcome kills the semantic ruler in this form, returns the draft to the owner with bars unchanged, and is a legitimate negative result, not a tuning opportunity.

**Tautology fencing (Tier C v1.3/v2.0 precedent, extended):** both rescue cells are picker-conditioned (FULL-D0's margin is measured only on picker-presented weighted-trap / weighted-misPrimary episodes; warrant mouse-accessible: weights are computed from notebook+T0+trace). **Negative scope: no claim of unconditioned superiority in natural exploratory walks is made or implied by gate 4; unconditioned flip prevalence on unpresented rooms (descriptive, scan-measured) is reported wherever the margin is quoted.** No cell scored by its picker condition beyond what is fenced here.

**Descriptive (non-gated, reported every run):** per-episode q_w vs q agreement and flip counts by challenge type; eligibility by type; weighted-trap-chosen NOISE count; rescue/loss counts FULL-D0 vs TIERD2 and vs TIERB; trav-ruler and cost-ruler plurality agreement rates with count plurality (stored vectors, no decide role in v1.0); unconditioned flip prevalence over all visited distObs≤10 rooms.

## Calibration gates (conjunctive; seeds 59001–59040, N14/C13/W13)

1. FULL-D0 ≥37/40.
2. NOISE ≥12/14 (correct actions correct; ineligible seeds incorrect — counts, not rates over eligible).
3. CHANGE+WRONG ≥22/26.
4. FULL-D0 ≥ TIERD2+2 **AND** ≥ EF+4 **AND** ≥ INCORRECT+4. (Correctness counts over all 40 seeds; the +2 vs TIERD2 is the count of net rescues minus losses on this block — losses are structurally 0 per the enumeration above, rescues are exactly the flip-cell episodes won.)
5. Sign-flip FULL-D0−TIERD2 reported descriptive (conf threshold set at conf-draft stage from calib diff distribution — attainability computed, never assumed).
6. Rig ≤29 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign):** fresh throwaway **58001–58040** under the D0 picker: eligible **≥37/40** AND FULL-D0 ≥ TIERD2+2 (both report-only decisions) — else the draft returns to the owner with bars unchanged (incl. the no-flips dead-ruler outcome). Scan ledger reports per-type eligibility, weighted-trap count, flip counts, rescue counts. Driver built + parse-checked (constructed-only, NOT run on claim seeds) before the scan, per programme chain order.

Confirmatory seeds **60001–60020 reserved unscored** (drafted after calib PASS). Chain: owner review → battery (Leg1 comprehension / Leg3 rival / Gemini multiple-id protocol; briefs quote picker/gates verbatim) → driver build+parse NOT run → scan 58001–58040 → countersign → separate FIRE order → ×2 bit-identical → ledger `stage2-tierD0-calibration.json` + closeout. Countersign and FIRE each need their own owner word.
