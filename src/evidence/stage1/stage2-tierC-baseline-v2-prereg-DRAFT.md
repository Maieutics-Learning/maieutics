# Stage 2 Tier C — multi-label membership prereg DRAFT (BASELINE phase) **v2.0** (2026-12-22, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v2.0 (new version after Tier C v1.3 calibration STOP; see `stage2-tierC-closeout.md`). Nothing countersigned, nothing built, nothing run.** Sequenced per owner order: **Tier C baseline now → bigger → harder.** Baseline = Tier B difficulty with the representation change only (multi-label membership), so representation is the single manipulated variable vs Tier B. Bigger (larger blocks/subsets) and Harder (borderline crossFrac band + compound challenges) are later phases with their own drafts; nothing here pre-registers them beyond naming.

**Standing record (unchanged):** Tier A v1 STOP (`52a2a0ca`); Tier A v2 PASSes (calib `1cf4a843`, conf `78c7b863`, clean-room scope); Tier B calibration PASS (`3cc6b791`, FULL-B perfect on eligible, +5 over Tier A control) + Tier B confirmatory STOP (`8b006aed`, +1 vs required +2 margin — trap-density sampling in a 7-seed subset). **Tier C v1.3 calibration STOP (`d163bfe3`, 2026-12-21): FULL-C 34/40 < 37 — sole cause WRONG eligibility 7/13 (FULL-C perfect on all 34 eligible).** Tier C v2 is a new version on fresh seeds, never a rescore or rescue of v1.3 (seeds 51001–51040 spent; 52001–52020 remain reserved unscored for the stopped v1.3 line and are NOT reused here).

**v2.0 change (owner-approved 2026-12-22, option (a) fresh-seed v-next):** generation-side WRONG-supply fix only. Post-fire supply diagnosis (picker analysis on spent blocks): of the 6 ineligible WRONG calib seeds, **2 had a qualifying misPrimary room only at ladder position 34–35** (beyond the 30-draw cap; candidate rooms per seed run 38–43) and **4 had no misPrimary room anywhere in the visited distObs≤10 set** (scan blocks: 1/13 each, both also zero-misPrimary). The v2 picker therefore **exhausts the full candidate-room ladder for WRONG** (all visited distObs≤10 rooms, no 30-draw cap); NOISE/CHANGE ladders unchanged at ≤30 draws. Residual zero-misPrimary supply risk is real and fenced below — the feasibility scan re-measures it; no gate, decide rule, or claim structure changes in v2.0. (v1.3 lineage retained unchanged: NOISE trap-seeking picker and the picker-conditioned +2 margin fenced below.)

## Representation change (the Tier C manipulation)

Tier B stored one hard label per room + tension edges. Tier C stores **graded multi-label membership** derived mouse-side from notebook+T0:

- **Primary label** p(u) = B13/T0 label (as before).
- **Membership set** M(u) = { p(u) } ∪ { labels0[x] : x ∈ notebook(u), labels0[x] ≠ 'u' } — every cluster the room demonstrably touches via known doors. Membership edges carry door-count weights (provenance: counts + first-seen step).
- **Plurality label** q(u) = cluster with the most labelled notebook doors from u (ties → smallest cluster id; no labelled doors → q=p). **misPrimary(u)** ⟺ q(u) ≠ p(u): the room's own door traffic majority-disagrees with its filed primary label. **Theorem (battery-proven, v1.1): misPrimary ⟹ crossFrac ≥ 0.5** (crossFrac<0.5 ⟹ p strict majority of labelled doors ⟹ q=p). The converse is false: split opposition across two clusters can make crossFrac≥0.5 while primary remains plurality (e.g. counts A3 B2 C2) — that cell is where Tier B and Tier C diverge.
- **Foreign door:** (u,x) with labels0[x] ∉ M(u). Known doors are footprint by construction (never foreign); foreign doors are necessarily NEW. This is intentional: under multi-label membership, "known tension" is absorbed into membership, and contradiction must be defined against the set.

## Episode (substrate unchanged)

GM0 48-room graph (`068a7f88`); wfB(salt12) 48 steps; notebook = entered rooms' complete doors; T0 = B13. Challenge seedIdx%3 (NOISE transient / CHANGE new true door / WRONG mis-primary room), probe obs1/obs2 at u (NOISE removed between), correct actions NOISE→PRESERVE, CHANGE/WRONG→REVISE.

## Picker (all rooms; eligibility by membership profile)

Ladder: rng-shuffled visited rooms distObs≤10, door candidates rng-shuffled distTrue(endpoint,v)≤8, labels0[v] labelled. Draw caps are per-type: **NOISE/CHANGE ≤30 draws; WRONG exhausts the full candidate list** (v2.0 fix; candidate rooms per seed typically 38–43). Ineligible = incorrect all arms, reason-coded (no-candidate / profile-unmet).

- **NOISE (v1.3 trap-seeking):** within the ≤30-draw ladder, a NOISE-eligible room is labelled, ¬misPrimary(u), and has a foreign door candidate (rules below). A **split-opposition trap room** is a NOISE-eligible room with **crossFrac(u) ≥ 0.5** (primary still plurality by the ¬misPrimary condition; split opposition across clusters is what makes crossFrac ≥ 0.5 compatible with plurality — see theorem paragraph). The picker chooses the **first trap room in draw order**; if no trap room with a foreign door candidate appears in the ladder, it falls back to the **first NOISE-eligible room in draw order**. (v1.2 took the first eligible room outright; scan R1 measured that this draws trap rooms at rate 0/14.)
- **CHANGE:** candidate door is foreign to u (labels0[v] ∉ M(u)), a true non-edge with truth3[v]≠truth3[u], AND **¬misPrimary(u)** (primary is plurality — bridge rooms included whenever their home label still leads their door traffic). NOISE door candidates use the same foreign + true-non-edge rules (the transient door).
- **WRONG:** **misPrimary(u)** AND challenged door is a KNOWN notebook door to a room v with labels0[v] = q(u) (the plurality cluster the room actually traffics with). Ladder exhausts all candidate rooms (v2.0); first qualifying room in draw order. Residual risk fenced: seeds whose visited distObs≤10 set contains no misPrimary room at all (measured 4/13 on the v1.3 calib block, 1/13 on each scan block) remain ineligible profile-unmet — no generation rule in v2.0 manufactures misPrimary rooms; scan re-measures supply.

## Decide rule — arm FULL-C (membership query)

Persisting = door in obs1∩obs2 at u.
- **REVISE** iff ∃ persisting **foreign** door (labels0[x] ∉ M(u)), **or** (misPrimary(u) AND ∃ persisting known door to a q(u)-labelled room).
- Else **PRESERVE** (transient only, or any persisting known tension at a primary-plurality room — absorbed by membership, however large crossFrac is).

**Arms:** FULL-C · **TIERB** (Tier B lineage rule verbatim: persisting labels0-crossing door NEW→revise, KNOWN-TENSION+crossFrac≥0.5→revise; the reigning calibration champion as paired control) · TIERA (flat) · EF · INCORRECT · NONE · PARTIAL. Rig: FULL-C under shuffled labels0+p(u)/M/q recomputed thereunder, reported.

**Predeclared divergence cell (FULL-C vs TIERB) — battery-verified enumeration (v1.1), picker-conditioned as of v1.3:** on eligible seeds the arms differ in exactly one cell: NOISE seeds at split-opposition rooms (p plurality, crossFrac≥0.5) where another known-tension door persists — TIERB revises ✗, FULL-C preserves ✓. CHANGE (foreign new door persists, ¬misPrimary): both revise — tie. WRONG (misPrimary + known q-door): both revise (TIERB via theorem crossFrac≥0.5) — tie. Ineligible: both incorrect — tie. Hence FULL-C ≥ TIERB structurally on this population; gate 4's +2 is exactly "≥2 split-opposition NOISE rescues among 14". **Under v1.3 the NOISE picker seeks trap rooms, so trap-present NOISE episodes are picker-conditioned by construction (first trap room in the ladder; fallback first-eligible otherwise); rescues then occur on every trap-chosen NOISE seed — the remaining empirical content of that cell is trap supply within the 30-draw ladder (scan-measured) and FULL-C's correct absorption behaviour on those episodes. Unconditioned trap prevalence is on record: 0/14 in scan R1 (v1.2 picker, seeds 48001–48040).**

**Tautology fencing (v1.1, extended v1.3, Tier B precedent):** the WRONG cell is picker-conditioned (warrant mouse-accessible: plurality traffic contradicts primary filing); known doors are footprint by construction so the misPrimary clause is the only WRONG trigger — stated openly, not hidden. **As of v1.3 the NOISE trap cell is likewise picker-conditioned** (warrant mouse-accessible: split-opposition door counts are computed from notebook+T0; the picker seeks rooms where Tier B's lineage rule false-alarms on a persisting known tension). Non-tautological claim content = FULL-C's membership-absorption behaviour executed correctly on trap episodes + CHANGE foreign adoptions under the single membership rule + paired contrasts (EF fails WRONG known doors; TIERB fails split-opposition NOISE traps when presented) + eligibility/supply rates measured, not assumed. **Negative scope (v1.3, battery R3 kernel): no claim of unconditioned superiority in natural exploratory walks is made or implied by gate 4; the +2 margin is measured only on picker-presented trap episodes, and unconditioned trap prevalence (0/14 under the v1.2 picker, scan R1) is reported wherever the margin is quoted.** No cell scored by its picker condition beyond what is fenced here.

## Calibration gates (baseline, conjunctive; seeds 54001–54040, N14/C13/W13)

1. FULL-C ≥37/40.
2. NOISE ≥12/14.
3. CHANGE+WRONG ≥22/26.
4. FULL-C ≥ TIERB+2 AND ≥ EF+4 AND ≥ INCORRECT+4.
5. Sign-flip FULL-C−TIERB reported descriptive (conf threshold set at conf-draft stage from calib diff distribution — Tier B O1 lesson: attainability computed, never assumed).
6. Rig ≤29 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign, v2.0):** fresh throwaway **53001–53040** under the v2.0 picker: eligible **≥37/40** AND FULL-C ≥ TIERB+2 (report-only decisions) — else draft returns to owner, bars unchanged. Scan ledger reports per-type eligibility counts (WRONG eligibility singled out) + trap-chosen NOISE count + rescue-cell count. (Prior scans preserved: v1.2-picker R1 48001–48040 `f8b79bdc` criterion-2 FAIL; v1.3-picker R2 49001–49040 `91e1468b` both PASS.) Driver amended + parse-checked before scan (Tier B chain order).

## Phases after baseline (named only)

- **Bigger:** scale NOISE subset and block sizes from baseline trap-rate measurements (conf subset sizing fixed by attainability computation at conf-draft time, mechanism-cell gating per Tier B closeout note).
- **Harder:** borderline-band cases (crossFrac/plurality margins near the decision boundary), compound challenges (transient NEW + persisting tension simultaneously), sparser notebook and/or tighter probe budget — each a separate draft+battery+countersign.

Confirmatory seeds **55001–55020 reserved unscored** (drafted after calib PASS; 52001–52020 remain reserved for the stopped v1.3 line, not reused). Chain: owner review → battery (attainability recomputed; Gemini multiple-id protocol) → driver amend+parse NOT run → scan 53001–53040 → countersign → FIRE order → ×2 → ledger `stage2-tierC-v2-calibration.json` + closeout.
