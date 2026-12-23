# Stage 2 Tier C — multi-label membership prereg DRAFT (BASELINE phase) v1.3 (2026-12-21, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.3 (R1+R2 battery-iterated v1.2 + scan-conditioned picker amendment; see `stage2tierC-battery-adjudication.md`, R2 addendum + scan addendum therein, and scan ledger `stage2-tierC-feasibility-scan.json` hash `f8b79bdc`). Nothing countersigned, nothing fired.** Sequenced per owner order: **Tier C baseline now → bigger → harder.** Baseline = Tier B difficulty with the representation change only (multi-label membership), so representation is the single manipulated variable vs Tier B. Bigger (larger blocks/subsets) and Harder (borderline crossFrac band + compound challenges) are later phases with their own drafts; nothing here pre-registers them beyond naming.

**v1.3 change (owner-approved 2026-12-21 after scan R1):** the v1.2 feasibility scan (throwaway 48001–48040) passed eligibility (39/40) but produced **zero NOISE rescues** — the drawn NOISE rooms had crossFrac ≤ 0.25, so the split-opposition divergence cell never occurred in 14 NOISE seeds. The v1.3 picker amendment (below) makes the NOISE picker **seek split-opposition trap rooms** within its ladder. This conditions the +2 margin on the picker for the NOISE cell; that conditioning is stated openly in the fencing paragraph and is the explicit subject of the v1.3 re-battery. No claim gate, decide rule, or claim seed changes in v1.3.

**Standing record (unchanged):** Tier A v1 STOP (`52a2a0ca`); Tier A v2 PASSes (calib `1cf4a843`, conf `78c7b863`, clean-room scope); Tier B calibration PASS (`3cc6b791`, FULL-B perfect on eligible, +5 over Tier A control) + Tier B confirmatory STOP (`8b006aed`, +1 vs required +2 margin — trap-density sampling in a 7-seed subset). Tier C is a new version on fresh seeds, never a rescore or rescue of Tier B.

## Representation change (the Tier C manipulation)

Tier B stored one hard label per room + tension edges. Tier C stores **graded multi-label membership** derived mouse-side from notebook+T0:

- **Primary label** p(u) = B13/T0 label (as before).
- **Membership set** M(u) = { p(u) } ∪ { labels0[x] : x ∈ notebook(u), labels0[x] ≠ 'u' } — every cluster the room demonstrably touches via known doors. Membership edges carry door-count weights (provenance: counts + first-seen step).
- **Plurality label** q(u) = cluster with the most labelled notebook doors from u (ties → smallest cluster id; no labelled doors → q=p). **misPrimary(u)** ⟺ q(u) ≠ p(u): the room's own door traffic majority-disagrees with its filed primary label. **Theorem (battery-proven, v1.1): misPrimary ⟹ crossFrac ≥ 0.5** (crossFrac<0.5 ⟹ p strict majority of labelled doors ⟹ q=p). The converse is false: split opposition across two clusters can make crossFrac≥0.5 while primary remains plurality (e.g. counts A3 B2 C2) — that cell is where Tier B and Tier C diverge.
- **Foreign door:** (u,x) with labels0[x] ∉ M(u). Known doors are footprint by construction (never foreign); foreign doors are necessarily NEW. This is intentional: under multi-label membership, "known tension" is absorbed into membership, and contradiction must be defined against the set.

## Episode (substrate unchanged)

GM0 48-room graph (`068a7f88`); wfB(salt12) 48 steps; notebook = entered rooms' complete doors; T0 = B13. Challenge seedIdx%3 (NOISE transient / CHANGE new true door / WRONG mis-primary room), probe obs1/obs2 at u (NOISE removed between), correct actions NOISE→PRESERVE, CHANGE/WRONG→REVISE.

## Picker (all rooms; eligibility by membership profile)

Ladder: rng-shuffled visited rooms distObs≤10, ≤30 draws, door candidates rng-shuffled distTrue(endpoint,v)≤8, labels0[v]≠'u'. Ineligible = incorrect all arms, reason-coded (no-candidate / profile-unmet).

- **NOISE (v1.3 trap-seeking):** within the ≤30-draw ladder, a NOISE-eligible room is labelled, ¬misPrimary(u), and has a foreign door candidate (rules below). A **split-opposition trap room** is a NOISE-eligible room with **crossFrac(u) ≥ 0.5** (primary still plurality by the ¬misPrimary condition; split opposition across clusters is what makes crossFrac ≥ 0.5 compatible with plurality — see theorem paragraph). The picker chooses the **first trap room in draw order**; if no trap room with a foreign door candidate appears in the ladder, it falls back to the **first NOISE-eligible room in draw order**. (v1.2 took the first eligible room outright; scan R1 measured that this draws trap rooms at rate 0/14.)
- **CHANGE:** candidate door is foreign to u (labels0[v] ∉ M(u)), a true non-edge with truth3[v]≠truth3[u], AND **¬misPrimary(u)** (primary is plurality — bridge rooms included whenever their home label still leads their door traffic). NOISE door candidates use the same foreign + true-non-edge rules (the transient door).
- **WRONG:** **misPrimary(u)** AND challenged door is a KNOWN notebook door to a room v with labels0[v] = q(u) (the plurality cluster the room actually traffics with).

## Decide rule — arm FULL-C (membership query)

Persisting = door in obs1∩obs2 at u.
- **REVISE** iff ∃ persisting **foreign** door (labels0[x] ∉ M(u)), **or** (misPrimary(u) AND ∃ persisting known door to a q(u)-labelled room).
- Else **PRESERVE** (transient only, or any persisting known tension at a primary-plurality room — absorbed by membership, however large crossFrac is).

**Arms:** FULL-C · **TIERB** (Tier B lineage rule verbatim: persisting labels0-crossing door NEW→revise, KNOWN-TENSION+crossFrac≥0.5→revise; the reigning calibration champion as paired control) · TIERA (flat) · EF · INCORRECT · NONE · PARTIAL. Rig: FULL-C under shuffled labels0+p(u)/M/q recomputed thereunder, reported.

**Predeclared divergence cell (FULL-C vs TIERB) — battery-verified enumeration (v1.1), picker-conditioned as of v1.3:** on eligible seeds the arms differ in exactly one cell: NOISE seeds at split-opposition rooms (p plurality, crossFrac≥0.5) where another known-tension door persists — TIERB revises ✗, FULL-C preserves ✓. CHANGE (foreign new door persists, ¬misPrimary): both revise — tie. WRONG (misPrimary + known q-door): both revise (TIERB via theorem crossFrac≥0.5) — tie. Ineligible: both incorrect — tie. Hence FULL-C ≥ TIERB structurally on this population; gate 4's +2 is exactly "≥2 split-opposition NOISE rescues among 14". **Under v1.3 the NOISE picker seeks trap rooms, so trap-present NOISE episodes are picker-conditioned by construction (first trap room in the ladder; fallback first-eligible otherwise); rescues then occur on every trap-chosen NOISE seed — the remaining empirical content of that cell is trap supply within the 30-draw ladder (scan-measured) and FULL-C's correct absorption behaviour on those episodes. Unconditioned trap prevalence is on record: 0/14 in scan R1 (v1.2 picker, seeds 48001–48040).**

**Tautology fencing (v1.1, extended v1.3, Tier B precedent):** the WRONG cell is picker-conditioned (warrant mouse-accessible: plurality traffic contradicts primary filing); known doors are footprint by construction so the misPrimary clause is the only WRONG trigger — stated openly, not hidden. **As of v1.3 the NOISE trap cell is likewise picker-conditioned** (warrant mouse-accessible: split-opposition door counts are computed from notebook+T0; the picker seeks rooms where Tier B's lineage rule false-alarms on a persisting known tension). Non-tautological claim content = FULL-C's membership-absorption behaviour executed correctly on trap episodes + CHANGE foreign adoptions under the single membership rule + paired contrasts (EF fails WRONG known doors; TIERB fails split-opposition NOISE traps when presented) + eligibility/supply rates measured, not assumed. **Negative scope (v1.3, battery R3 kernel): no claim of unconditioned superiority in natural exploratory walks is made or implied by gate 4; the +2 margin is measured only on picker-presented trap episodes, and unconditioned trap prevalence (0/14 under the v1.2 picker, scan R1) is reported wherever the margin is quoted.** No cell scored by its picker condition beyond what is fenced here.

## Calibration gates (baseline, conjunctive; seeds 51001–51040, N14/C13/W13)

1. FULL-C ≥37/40.
2. NOISE ≥12/14.
3. CHANGE+WRONG ≥22/26.
4. FULL-C ≥ TIERB+2 AND ≥ EF+4 AND ≥ INCORRECT+4.
5. Sign-flip FULL-C−TIERB reported descriptive (conf threshold set at conf-draft stage from calib diff distribution — Tier B O1 lesson: attainability computed, never assumed).
6. Rig ≤29 reported-collapsed. Route reported only.

**Feasibility scan (pre-countersign):** scan R1 (v1.2 picker, throwaway 48001–48040, ledger `stage2-tierC-feasibility-scan.json` `f8b79bdc`) — eligible 39/40 PASS, FULL-C = TIERB = 39, rescues 0 → criterion 2 FAIL; preserved as the v1.2 record. **Scan R2 (v1.3 picker, fresh throwaway 49001–49040):** eligible **≥37/40** AND FULL-C ≥ TIERB+2 (report-only decisions) — else draft returns to owner, bars unchanged. Scan R2 ledger reports per-type eligibility counts + trap-chosen NOISE count + rescue-cell count. Driver amended + parse-checked before scan R2 (Tier B chain order).

## Phases after baseline (named only)

- **Bigger:** scale NOISE subset and block sizes from baseline trap-rate measurements (conf subset sizing fixed by attainability computation at conf-draft time, mechanism-cell gating per Tier B closeout note).
- **Harder:** borderline-band cases (crossFrac/plurality margins near the decision boundary), compound challenges (transient NEW + persisting tension simultaneously), sparser notebook and/or tighter probe budget — each a separate draft+battery+countersign.

Confirmatory seeds **52001–52020 reserved unscored** (drafted after calib PASS). Chain: owner review → battery (attainability recomputed; Gemini multiple-id protocol) → driver build+parse NOT run → scan → countersign → FIRE order → ×2 → ledger `stage2-tierC-calibration.json` + closeout.
