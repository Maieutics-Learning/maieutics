# Stage 2 Tier D0.1 — multi-ruler vector weights prereg DRAFT (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.0 (supersedes the stopped D0 v1.0 semantic-ruler draft `stage2-tierD0-prereg-DRAFT.md`, whose feasibility scan FAILed both criteria — see `stage2-tierD0-feasibility-scan-closeout.md`; D0 v1.0 remains UNCOUNTERSIGNED, claim seeds 59001–59040 unscored and reserved for that stopped line, never reused here). Nothing countersigned, nothing built, nothing run.** Owner direction 2026-12-22 ("Go ahead" to the vector-faithful next step): D0.1 restores the original premise — every notebook door stores a **length vector**, and the decide rule **combines rulers** instead of crowning one. Substrate, walk, probe, challenge types, picker ladders/caps, membership set and foreign-door definition, arms structure, and all bars are unchanged from Tier C v2.0 / D0 v1.0 unless stated verbatim below.

**Standing record (unchanged):** Tier A v1 STOP (`52a2a0ca`); Tier A v2 PASSes (calib `1cf4a843`, conf `78c7b863`); Tier B calibration PASS (`3cc6b791`) + confirmatory STOP (`8b006aed`); **Tier C v2.0 PASS calib+conf** (FULL-C perfect on eligible, 91/91; picker-conditioned margins fenced); Tier C harder-spike report-only (`a4aa805e`, separability structural under count rules); Tier D0 v1.0 scan FAIL (`a4e09372`: eligible 35/40, FULL-D0−TIERD2 +1, weighted traps 0/14, flips 2/35 presented, unconditioned flip-labelled rooms 33/1632).

**Why multi-ruler, and the selection-bias ownership:** D0 v1.0 tested a single semantic ruler and found it near-inert (semantic mass amplifies the primary cluster, since a room's embedding point sits inside the cluster most of its doors touch). D0 v1.0's scan descriptives (throwaway seeds 58001–58040) showed the **traversal ruler flips plurality on 7/35 presented eligible rooms** vs semantic 2/35, and the **cost ruler on 0/35**. D0.1's rulerset and champion were chosen with those descriptives visible — that is generation-side design iteration on spent throwaway data (programme precedent: Tier C v1.3→v2.0 picker fix), **not** claim-seed evidence; the selection is owned here, all claim seeds below are fresh, and confirmatory remains the guard against winner's-curse. Cost weights stay stored + descriptive (inert as a plurality ruler in the D0 scan); the decide rulerset is {count, semantic, traversal}.

## Weight vector (stored per notebook door — unchanged from D0 v1.0)

For every notebook door (u,x) the mouse stores, all computable mouse-side from its trace/book/T0:

- **w_hop(u,x) = 1** (the count ruler).
- **w_sem(u,x) = d_sem(u,x)**, Euclidean distance in the B13 2-dimensional row-normalised tau-regularised spectral embedding over visited rooms; frontier x uses the centroid of visited rooms sharing labels0[x]. Decide uses similarity **s(u,x) = 1/(1+d_sem)**; plurality uses s, never d_sem directly.
- **w_trav(u,x)** = phase-A traversals of the door between u and x (consecutive trace pairs, both directions summed).
- **w_cost(u,x) = 1 + dist** to the nearest entered room y≠x with labels0[y]=labels0[x] in the observed graph (48 if none). Stored, descriptive only in D0.1.

Driver asserts as D0 v1.0 (every seed): hop-weighted plurality ≡ count plurality; k-means on the recomputed embedding reproduces labels0 on visited rooms, else the driver throws (scan row void, never silent).

## Representation (rulers over the vector)

Membership M(u), primary p(u), foreign door (labels0[x] ∉ M(u)), labels0 notation — all unchanged from Tier C v2.0/D0 v1.0. Inline notation: labels0[x] = room x's T0 label ('u' when unlabelled); distObs = BFS hops in the observed notebook graph from the walk endpoint; distTrue = BFS hops in the true graph likewise. Under each decide ruler r ∈ {c (count), s (semantic), t (traversal)} define per room u:

- **Plurality** q_c(u) = most labelled notebook doors (Tier C v2.0); q_s(u) = argmax_c Σ s(u,x) over labelled doors with labels0[x]=c; q_t(u) = argmax_c Σ w_trav(u,x) over labelled doors with labels0[x]=c. Ties → smallest cluster id everywhere; no labelled doors (or, for t, all-zero traversal mass) → q_r = p.
- **mis_r(u)** ⟺ q_r(u) ≠ p(u). **crossFrac_r(u)** = 1 − (mass_r(p)/total mass_r) (0 when total mass is 0).
- **Coalition** C(u) = {r : mis_r(u)}; **mis_maj(u)** ⟺ |C(u)| ≥ 2 (majority of the three decide rulers); **mis_any(u)** ⟺ |C(u)| ≥ 1. Coalition rulers need **not agree on the same alternative label** (q_s and q_t may differ, both ≠ p): the coalition is dissent *against* the primary, not consensus on a successor label — stated openly, decide/picker door clauses use "some r ∈ C(u)" accordingly. No weighted theorem is claimed for majority (mis_maj does not imply any single crossFrac_r ≥ 0.5 — stated openly; the Tier C/D0 per-ruler implication mis_r ⟹ crossFrac_r ≥ 0.5 holds ruler-by-ruler as before).

A room is a **ruler dissent** when the rulers disagree on misPrimary (coalition size 1 or 2 of 3 with mixed sign); dissent rooms are the D0.1 mechanism — doors whose verdict depends on which ruler the mouse trusts.

## Episode (substrate unchanged)

GM0 48-room graph (`068a7f88`); wfB(salt12) 48 steps; notebook = entered rooms' complete doors; T0 = B13; challenge seedIdx%3 (NOISE transient / CHANGE new true door / WRONG mis-primary room), probe obs1/obs2 at u (NOISE door removed between), correct actions NOISE→PRESERVE, CHANGE/WRONG→REVISE. Persisting = door in obs1∩obs2 at u.

## Picker (all rooms; majority profile)

Ladder/caps exactly as Tier C v2.0/D0 v1.0: rng-shuffled visited rooms distObs≤10; door candidates rng-shuffled distTrue(endpoint,v)≤8, labels0[v] labelled; **NOISE/CHANGE ≤30 draws; WRONG exhausts the full candidate list.** Ineligible = incorrect all arms, reason-coded (no-candidate / profile-unmet).

- **NOISE (trap-seeking, majority):** eligible iff labelled, **¬mis_maj(u)**, and a foreign door candidate exists (foreign true-non-edge, Tier C v2.0 rules). A **trap room** is a NOISE-eligible room with **crossFrac_c(u) ≥ 0.5** (count split-opposition — the zone where Tier B's lineage rule and, when mis_c alone holds, the count control false-alarm). Picker: **first trap room in draw order** within ≤30 draws; fallback **first NOISE-eligible room**.
- **CHANGE:** foreign true-non-edge door truth-crossing AND **¬mis_maj(u)**.
- **WRONG:** **mis_maj(u)** AND challenged door is a KNOWN notebook door to a room v with labels0[v] = q_r(u) for **some r ∈ C(u)** (a majority-coalition ruler's plurality cluster). Ladder exhausts; first qualifying room. Supply risk fenced: seeds with no mis_maj room in the visited distObs≤10 set remain profile-unmet; scan re-measures under the majority profile.

## Decide rule — arm FULL-D1 (majority-of-rulers query; champion)

- **REVISE** iff ∃ persisting **foreign** door, **or** (mis_maj(u) AND ∃ persisting known door to a room labelled q_r(u) for some r ∈ C(u)).
- Else **PRESERVE** (transient only, or any persisting known tension at a room where at most one ruler dissents — absorbed, however large any single crossFrac_r is).

**Arms:** FULL-D1 (champion, gated) · **TIERD2** (Tier C v2.0 FULL-C count rule verbatim; paired control) · TIERB (lineage verbatim) · TIERA · EF · INCORRECT · NONE · PARTIAL · **descriptive non-gated:** ANY-D1 (revise iff foreign, or mis_any + persisting known door to q_r for some r∈C(u)), TRAV-D1 (single traversal ruler, D0-form decide under t), SEM-D1 (single semantic ruler, D0 v1.0 decide verbatim under s). Rig: FULL-D1 under shuffled labels0 with p/M/all q_r/crossFracs recomputed thereunder (per-door weight components label-free once computed — embedding points, s values, trav counts held fixed; only label assignment shuffled), reported. Route (FULL-D1 graph) reported only.

**Predeclared divergence cells (FULL-D1 vs TIERD2) — for battery verification:** arms differ only on ruler-dissent presented rooms, in exactly two cells:

1. **NOISE dissent rescue:** mis_c alone (mis_s, mis_t false → ¬mis_maj, picker condition holds) with a persisting known door to q_c(u)-labelled room → TIERD2 revises ✗, FULL-D1 preserves ✓.
2. **WRONG consensus rescue:** mis_maj via {s,t} with mis_c false, challenged/persisting known door to q_s- or q_t-labelled room → TIERD2 preserves ✗, FULL-D1 revises ✓.

WRONG ties when mis_c ∈ C(u) (count control also revises). CHANGE ties (foreign persisting door revises under both; picker requires ¬mis_maj at a foreign door). Ineligible ties (all arms incorrect). Hence FULL-D1 ≥ TIERD2 structurally on this picker-presented population; **losses = 0 structural, stated openly** (NOISE: champion revision needs mis_maj — picker-excluded — or a persisting foreign door, which the transient construction forbids; WRONG/CHANGE correct action is always REVISE). Empirical content: (a) dissent/consensus rooms actually presented at rate (scan-measured eligibility + trap supply under majority profile); (b) majority decide executed correctly on dissent cells (absorption under single-ruler dissent; revision under two-ruler consensus); (c) descriptive ANY/TRAV/SEM arms show whether combination beats its best single ruler on the same episodes (reported, never gated in v1.0). If rulers never dissent on presented rooms, FULL-D1 ≡ TIERD2 and gate 4 fails by construction — legitimate negative result returning the draft to the owner, bars unchanged.

**Tautology fencing (Tier C precedent):** both rescue cells are picker-conditioned (majority profile presented by construction; warrant mouse-accessible: all ruler quantities computed from notebook+T0+trace). **Negative scope: no claim of unconditioned superiority in natural walks is made or implied by gate 4; unconditioned dissent prevalence over all visited distObs≤10 rooms is reported (descriptive) wherever the margin is quoted.** No cell scored by its picker condition beyond what is fenced here.

**Descriptive (non-gated, every run):** per-type eligibility; coalition-size distribution on presented rooms; trap-chosen NOISE count; rescues/losses FULL-D1 vs TIERD2 and vs TIERB; ANY/TRAV/SEM arm scores; unconditioned mis_maj / mis_any / dissent prevalence over visited distObs≤10 rooms; cost-ruler plurality agreement with count.

## Calibration gates (conjunctive; seeds 61001–61040, N14/C13/W13)

1. FULL-D1 ≥37/40.
2. NOISE ≥12/14 (counts over all NOISE seeds; ineligible incorrect).
3. CHANGE+WRONG ≥22/26.
4. FULL-D1 ≥ TIERD2+2 **AND** ≥ EF+4 **AND** ≥ INCORRECT+4 (correctness counts over all 40 seeds; +2 = net rescues−losses vs control on this block).
5. Sign-flip FULL-D1−TIERD2 reported descriptive (conf threshold from calib diff distribution at conf-draft time — attainability computed, never assumed).
6. Rig ≤29 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign):** fresh throwaway **60001–60040** under the D0.1 picker: eligible **≥37/40** AND FULL-D1 ≥ TIERD2+2 (both report-only) — else draft returns to owner, bars unchanged. (60001–60020 supersedes D0 v1.0's never-drafted confirmatory reservation for the stopped line; 59001–59040 remain reserved unscored for D0 v1.0.) Driver built + parse-checked (constructed-only, NOT run on claim seeds) before scan.

Confirmatory seeds **62001–62020 reserved unscored** (drafted after calib PASS). Chain: owner review → battery (Leg1/Leg3/Gemini multiple-id; briefs quote picker/gates verbatim, full draft in-prompt) → driver build+parse NOT run → scan 60001–60040 → countersign → separate FIRE order → ×2 bit-identical → ledger `stage2-tierD1-calibration.json` + closeout. Countersign and FIRE each need their own owner word.
