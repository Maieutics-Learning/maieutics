# Stage 2 Tier D-full v2 — resident mesostructure (per-ruler contest) prereg DRAFT (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v2.0 (owner-ordered fix of the two generation-side faults found by the v1.0 scan; see `stage2-tierDfull-feasibility-scan-closeout.md`). Nothing countersigned, nothing built, nothing run.** v1.0 scan (throwaway 63001–63040, hash `8d5841b9`) built the machinery (77 investigations, 32 supersedes fired mouse-side) but failed both criteria: eligible 199/240 (WRONG 39/80; 11/40 seeds had zero eligible WRONG episodes) and FULL-MESO−RESET −5. Diagnosis filed there: (1) combined-mass relabel trigger is incumbent-biased (preserved on 21/39 eligible WRONG); (2) presentation track's no-room-reuse rule starves WRONG slots when mis_maj rooms are scarce. v2.0 changes exactly those two generation-side components; everything else (mesostructure state, kill-conditions, investigation rule, masses' raw components, arms, RESET/RIG, gates) is unchanged from v1.0 (`stage2-tierDfull-prereg-DRAFT.md`). Claim seeds 64001–64040 remain reserved unscored for the stopped v1.0 line; v2.0 uses fresh blocks below.

**Standing record (unchanged):** Tier A v1 STOP; Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf** (reigning within-episode champion); D0 scan FAIL; D0.1 scan SPLIT (returned unsigned); D-full v1.0 scan FAIL (this draft's parent).

## The two v2.0 changes (verbatim)

**Change 1 — per-ruler relabel contest (replaces combined-mass contest).** For room u under arm labels L, ruler r ∈ {c,s,t}, cluster γ: mass_r(u,γ) = Σ_{x∈doors(u), L(x)=γ} w_r(u,x), with w_c=1 (count), w_s=s(u,x) (semantic similarity), w_t=trav(u,x) (dynamic traversal count). Coalition C(u) = {r : q_r(u) ≠ L(u)} as v1.0 (q_r plurality under ruler r's own weights; ties smallest id; all-zero mass → q_r=L(u)). **Relabel fires iff ∃ r ∈ C(u) with mass_r(u, q_r(u)) > mass_r(u, L(u))** (strict, under ruler r's own weights). Among firing rulers, r* = first in fixed order (c, s, t); new label = q_{r*}(u). Tie under every dissenting ruler → PRESERVE (incumbent inertia, unchanged). Note (stated openly): mis_r(u) already means q_r maximises mass_r, so firing ⟺ the plurality win is strict rather than an id-tiebreak. Combined support/challenger masses from v1.0 are retired as policy inputs (reported descriptives only if at all).

**Change 2 — presentation supply fix (room reuse with different door).** The presentation track no longer excludes already-presented **rooms**; it excludes already-presented **(u,v) door pairs**. A room may be presented again in a later episode provided a different qualifying door v exists (all other picker rules unchanged: majority profile on genesis labels0, current-position distObs≤10/distTrue≤8, NOISE trap-first cf_c≥0.5 ≤30 draws fallback first-eligible, WRONG exhausts, rng stream mulberry32(seed*7919+31337)). A seed with one mis_maj room bearing ≥2 qualifying doors can now fill both its WRONG slots; seeds with zero mis_maj rooms remain ineligible on those slots (measured, fenced). Budget note (battery R1 Leg3 kernel, owned): at v1.0-like zero-room rates (~11/40 seeds ⇒ ~22 locked WRONG slots against Gate 1's 24-episode ineligibility budget) eligibility fails by construction and the draft returns — the scan measures exactly this; bars unchanged.

## Everything else (unchanged from v1.0, restated for self-containment)

**Run/episodes:** per seed genesis (wfB(salt12) 48 steps on GM0 `068a7f88` → book0 → B13 labels0 → embedding/weights as D0/D0.1) + 6 episodes, type=(seedIdx+ep)%3 (80/type per 40-seed block, 240 total). Arm-independent presentation track fixed in advance from genesis book/labels0 (distances from current position: genesis endpoint ep0, previous presented room thereafter). Arms run as separate simulations with own resident states over the shared sequence.

**Mesostructure state:** {L[48]; doors[u] notebooks; entered set; dynamic trav; genesis-fixed semSim maps + on-demand s for adopted doors; genesis costDist0; tensions[]; superseded[]; investigations}. Theory nodes = membership claims member(u→L(u)); provenance edges = supporting door observations (lineage queryable); kill-conditions: (i) persisting foreign door (investigation-confirmed when cheap, else obs1∩obs2), (ii) per-ruler contest loss (Change 1). Dependents/blast(u) = count of entered labelled v≠u whose doors include u (descriptive in v2.0 as v1.0). M_L(u) = membership under current L. Tensions recorded per dissent (resolved iff edit follows); unresolved tensions persist (descriptive).

**Decide — FULL-MESO:** persisting = obs1∩obs2 at u; foreign = persisting labelled x with L(x)∉M_L(u).
1. Foreign present: cheapest x* (min costDist0, ties smallest id); if costDist0[x*]≤3 INVESTIGATE (walk u→x*→u, trav recorded, doors(x*) observed into notebook, x* entered; step total ≤14 asserted). REVISE-adopt: add (u,x*) to doors[u] if absent; tension recorded resolved. Action REVISE.
2. No foreign, C(u)≠∅: per-ruler contest (Change 1) → REVISE-relabel with supersede edit (member(u→L(u)) replaced by member(u→q_{r*}), old retained), else PRESERVE (tensions unresolved).
3. No foreign, no dissent (or L(u)='u'): PRESERVE.

**Arms:** FULL-MESO (champion) · RESET (identical policy/investigations/book-retained; L/tensions/superseded reset to genesis every episode — isolates claim-edit persistence) · TIERD2 (count decide episode-local genesis) · TIERB · TIERA · EF · INCORRECT · NONE · PARTIAL · RIG (FULL-MESO on shuffled genesis labels). Route (FULL-MESO) reported only.

**Empirical content / fencing (as v1.0):** presentation is majority-profile picker-conditioned (fenced); FULL-MESO−RESET contrast is paired on shared presentations (persistence net of both directions — wrong early edits hurt, Leg3/Battery-R1-v1 risk owned). Negative scope: GM0/wfB(salt12)/B13-genesis scope only. If FULL-MESO≡RESET or margins fail, negative result returns draft, bars unchanged. Per-type expectations from v1.0 diagnosis (battery to attack): WRONG relabel rate should rise (per-ruler strict wins align with picker mis_r definitions); NOISE false-revise risk rises symmetrically (single-ruler strict dissent now fires) — measured, not assumed.

## Calibration gates (conjunctive; seeds 67001–67040; 240 episodes)

1. Eligible episodes ≥216/240.
2. FULL-MESO ≥205/240.
3. NOISE ≥66/80.
4. CHANGE+WRONG ≥137/160.
5. FULL-MESO ≥ RESET+6 AND ≥ TIERD2+6.
6. Sign-flip FULL-MESO−RESET descriptive. Rig ≤200/240 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign):** fresh throwaway **66001–66040**: eligible ≥216/240 AND FULL-MESO ≥ RESET+4 (report-only) — else returns, bars unchanged. Driver built (from v1.0 driver + the two changes only) + parse-checked constructed-only before scan; genesis asserts as before.

Confirmatory seeds **68001–68020 reserved unscored** (drafted after calib PASS). Chain: owner review → battery (3 legs, full draft in-prompt) → driver build+parse NOT run → scan 66001–66040 → countersign → separate FIRE order → ×2 bit-identical → ledger `stage2-tierDfull-v2-calibration.json` + closeout.
