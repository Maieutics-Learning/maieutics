# Stage 2 Tier D-full — resident mesostructure (alien-graph) prereg DRAFT (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.0 (owner order 2026-12-22: build the full mesostructure/alien-graph system to test — lab-filing tooling excluded, mouse-side only). Nothing countersigned, nothing built, nothing run.** D-full is the end state named in `stage2-tierD-design-DRAFT.md`: the stored theory **lives** in a mesostructure — room/cluster theory nodes with provenance edges, kill-condition edges, membership edges carrying weight vectors — **maintained across episodes**, and the decide step **queries** it (lineage and dependents/blast-radius of the contradicted claim) instead of tallying votes. Revise means *editing the graph*; later episodes inherit the edited theory. This is a different claim class from Tiers A–D0.1 (within-episode decisions over a fresh T0). Predecessors on record: Tier A v1 STOP; Tier A v2 PASSes; Tier B calibration PASS + confirmatory STOP (lineage *classification* only — the shadow of querying); **Tier C v2.0 PASS calib+conf** (reigning within-episode champion); D0 v1.0 semantic-ruler scan FAIL (`a4e09372`); D0.1 majority-ruler scan SPLIT (`a941d129`: margin +5 PASS, eligibility 36/40 FAIL on mis_maj scarcity) — D0.1 draft returns unsigned, its claim seeds 61001–61040 unscored/reserved for that line. D-full needs no ruler quorum: a single consequential, cheap-to-check dissent triggers action (below).

## Episode sequence (the persistence change)

Per seed, one **run** = genesis + 6 episodes:

- **Genesis (episode 0 setup):** wfB(salt12) 48 steps on GM0 (`068a7f88`) → notebook book0 → B13 T0 (labels0) → embedding points, per-door weights (w_hop/w_sem/w_trav/w_cost, definitions verbatim from D0/D0.1), genesis mesostructure built (below).
- **Episodes ep = 0..5:** type = (seedIdx + ep) % 3 (NOISE/CHANGE/WRONG; exactly 80 episodes per type per 40-seed block). Each episode: picker presents room u + door v (arm-independent track, below); probe stages obs1, neighbour step, obs2 at u (NOISE door removed between obs1/obs2); arms decide; FULL-MESO may **investigate** (below); graph edits apply to the acting arm's own resident state and persist into its next episode. Correct actions: NOISE→PRESERVE, CHANGE/WRONG→REVISE. 240 episodes per 40-seed block. Ineligible episode (picker finds no room) = incorrect all arms, no state change, reason-coded.

**Arm-independent presentation track:** episode (u_ep, v_ep, type_ep) for all arms is fixed in advance from the **genesis** book/labels0 only (D0.1 majority-profile picker: ¬mis_maj for NOISE/CHANGE, mis_maj + coalition door for WRONG, ladder distObs≤10 from the mouse's current position (genesis endpoint at ep0, previous presented room thereafter — probe path therefore ≤10 by construction), door candidates distTrue≤8 from current position, NOISE trap-first (count cf≥0.5) within ≤30 draws, WRONG exhausts; rooms already presented in this seed are excluded from later episodes; rng = mulberry32(seed*7919+31337) continuing stream). Arms then run as separate simulations with own resident states over the same presented sequence — divergence of state across episodes is the persistence being measured, presentation is shared so episodes stay paired.

## Mesostructure (per arm state; mouse-side only)

State = { L[48] current labels ('u' unlabelled); doors[u] current notebook door lists (entered rooms); entered set; trav counts (dynamic, updated by every walked pair); semSim maps (genesis-fixed per door); costDist (genesis-fixed per room); tensions[]; superseded[]; investigations count }.

- **Theory nodes:** membership claims `member(u → L(u))` per labelled room. **Provenance edges:** the door observations supporting a claim (door (u,x) sightings with their weight components), queryable as lineage: `lineage(u)` = supporting doors with trav/sem masses per cluster.
- **Hosts/kill-conditions (preregistered, per claim):** claim member(u→c) is **killed** by (i) a persisting foreign door at u (confirmed by investigation when cheap, else by double observation obs1∩obs2), or (ii) a challenger cluster whose combined provenance mass at u strictly exceeds the incumbent's (below). Kill = supersede edge recorded, claim replaced; the old edge is retained as superseded history, never deleted.
- **Dependents / blast radius:** `dependents(u)` = entered rooms v≠u (v≠u, L(v) labelled) whose notebook doors include u — claims whose provenance cites u's neighbourhood. blast(u) = |dependents(u)| under current state. Reported per episode (descriptive); used in policy tie-breaks only as preregistered (none in v1.0 champion policy — blast is measured, not yet causal; stated openly so the battery can attack).
- **Tension edges:** every ruler dissent at decision time is recorded {u, ruler, q_r, episode, resolved-by-edit?}. Unresolved tensions persist in the graph and are queryable later (descriptive in v1.0; policy does not bonus them — stated openly).

**Masses (policy inputs, all mouse-side):** M_L(u) is the membership set of u under the arm's current labels L; C(u) = {r∈{c,s,t} : q_r(u)≠L(u)} computed under L. s(u,x) for a door adopted mid-run (absent from the genesis book) is computed on demand from the genesis embedding (frontier endpoint via its genesis-label centroid). For arm labels L at room u:
 support(u) = Σ_{x∈doors(u), L(x)=L(u)} ( trav(u,x) + s(u,x) );
 challenger_r(u) = Σ_{x∈doors(u), L(x)=q_r(u)} ( trav(u,x) + s(u,x) ) for ruler r ∈ C(u) (coalition under L, rulers {c,s,t} as D0.1; q_r computed under L with genesis-fixed s maps and dynamic trav).
Travelling provenance and geometric similarity are summed with unit weight each — preregistered exactly, battery bait acknowledged.

## Decide rule — arm FULL-MESO (query, then act)

Persisting = obs1∩obs2 at u. Foreign/counterevidence computed under the arm's **current** L and doors.

1. **Foreign door present** (persisting x, L(x) labelled, L(x) ∉ M_L(u)):
   a. Cheapest such door x* = argmin costDist0[x] (genesis verification distance; ties → smallest room id). If costDist0[x*] ≤ 3 → **INVESTIGATE**: walk u→x*→u (trav pairs recorded), observe doors(x*) into the arm's notebook (x* entered; its L preset from genesis labels0, or plurality vote of entered labelled neighbours if 'u'). Probe-step total asserted ≤14.
   b. **REVISE-adopt** (any foreign persisting, investigated or not): add door (u,x*) to doors[u] if absent (graph edit), record provenance obs + resolve tensions citing it. Action REVISE.
2. **No foreign; dissent present** (C(u) nonempty under L): **REVISE-relabel** iff max_r challenger_r(u) > support(u) (strict; tie → PRESERVE, incumbent inertia). Edit: supersede member(u→L(u)) by member(u→q_r*) (r* = argmax challenger; ties → smallest cluster id), record superseded edge + resolved tensions. Else **PRESERVE** (tensions recorded unresolved).
3. **No foreign, no dissent:** PRESERVE.

**Arms:** FULL-MESO (champion, gated) · **RESET** (identical policy incl. investigations/book growth, but L/tensions/superseded reset to genesis at every episode start — isolates claim-edit persistence; book/trav/entered retained) · **TIERD2** (Tier C v2.0 count decide, episode-local on genesis labels0/book0; paired control) · TIERB · TIERA · EF · INCORRECT · NONE · PARTIAL (episode-local on genesis labels0, D0.1 forms) · **RIG** = FULL-MESO track on shuffled genesis labels (own resident state, investigations on), reported. Route reported only (FULL-MESO predicted graph = current doors + observed u doors iff revise).

**What persistence would show (the D-full empirical content):** FULL-MESO − RESET on later episodes (ep≥1): edits/book made in episode k change decisions in k+1…; an episode-local rule cannot express this at all. Persistence cuts both ways: a wrong early edit is likewise inherited by later episodes (RESET is immune to that specific failure); the FULL-MESO−RESET contrast measures **net** persistence, positive or negative. Also recorded: investigations count, edits count, unresolved tensions carried, blast(u) distribution. If FULL-MESO ≡ RESET (edits never change a later decision), persistence contributes nothing on this population — legitimate negative result, draft returns with bars unchanged.

**Tautology fencing:** presentation track is majority-profile picker-conditioned (as D0.1, fenced there); FULL-MESO's margin vs RESET is *not* picker-conditioned in the same way (presentation shared across arms; the contrast is state persistence, measured paired). Negative scope: no claim beyond GM0/wfB(salt12)/B13-genesis scope; no claim that query policy beats vote policy on unpresented rooms (unconditioned prevalence descriptive).

## Calibration gates (conjunctive; seeds 64001–64040; 240 episodes, 80/type)

1. Eligible episodes ≥216/240.
2. FULL-MESO correct ≥205/240 (all episodes; ineligible incorrect).
3. NOISE correct ≥66/80.
4. CHANGE+WRONG correct ≥137/160.
5. FULL-MESO ≥ RESET+6 **AND** ≥ TIERD2+6 (episode counts; persistence + champion margins).
6. Sign-flip FULL-MESO−RESET reported descriptive. Rig ≤200/240 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign):** fresh throwaway **63001–63040**: eligible ≥216/240 AND FULL-MESO ≥ RESET+4 (report-only; +4 scan bar vs +6 claim bar = supply headroom, stated) — else draft returns to owner, bars unchanged. Driver built + parse-checked (constructed-only, NOT run on claim seeds) before scan; driver asserts as D0/D0.1 (embedding reproduction, hop≡count) at genesis every seed.

Confirmatory seeds **65001–65020 reserved unscored** (drafted after calib PASS). Chain: owner review → battery (Leg1/Leg3/Gemini multi-id; full draft in-prompt, picker/gates quoted verbatim) → driver build+parse NOT run → scan 63001–63040 → countersign → separate FIRE order → ×2 bit-identical → ledger `stage2-tierDfull-calibration.json` + closeout. Countersign and FIRE each need their own owner word.
