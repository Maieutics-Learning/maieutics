# Stage 2 Tier B — integrated mesostructure prereg DRAFT v1.2 (2026-12-21, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT v1.2 (battery-iterated v1.1 + scan-R1 generation fix; see `stage2tierB-battery-adjudication.md` + scan note in countersign stage). Nothing countersigned, nothing run on claim seeds.** Filed on Tier A v2 confirmatory PASS (`stage2v2-confirmatory-closeout.md`, hash `78c7b863`) per owner sequence ("settle Tier A v2, then Tier B", "Go for Tier B drafting please"). Tier A v1 STOP (`52a2a0ca`) and Tier A v2 PASSes (calib `1cf4a843` / conf `78c7b863`) stand as filed; Tier B is a new version on fresh seeds, never a rescore.

## Why Tier B exists (requirements inherited from Tier A record)

1. **Classify before deciding** (v1 closeout refined requirement): (1) door new vs notebook? (2) persists across both observations? (3) was theory tension already present at build time? Pre-existing tensions route to a "theory imperfect, known" bucket that does not by itself trigger revise-on-challenge.
2. **Bridge rooms included, classified — not excluded.** Tier A v2's C2 picker bought its PASS by restricting to clean/non-bridge rooms. Tier B's population is ALL rooms (subject only to the operational eligibility below); bridge rooms are first-class cases the lineage classifier must handle.
3. **Theory as mesostructure memory, queried under contradiction** (synthesis blueprint: MEMORY = mesostructured alien-graph; L1 clusters with provenance, L2 theories with kill conditions; P2 "prove memory is used" by wiring the levels in). The lab alien-graph (`src/tools/alien-graph/`) is the design-language ancestor: an edge log with provenance relations and lineage queries. Tier B borrows that semantics for the episode: door edges carry provenance, tension edges carry kill-conditions, and the decide step is a *lineage query* over the stored mesostructure — not a fresh look at raw observations alone.

## Episode (substrate unchanged from Tier A)

Graph = GM0 48-room/3-cluster generator (graphAdjHash `068a7f88`); mouse wfB(salt12) 48 steps; notebook = complete door lists for ENTERED rooms (frontier rooms names only); theory T0 = B13 labels over notebook. Challenge by seedIdx%3 (NOISE 14 / CHANGE 13 / WRONG 13 in calib), targeted probe: observed-path walk endpoint→u (≤10), observe obs1, out-and-back to neighbour, observe obs2; NOISE door removed between probes. Correct actions: NOISE→PRESERVE, CHANGE→REVISE, WRONG→REVISE.

## Mesostructure M (built at T0 time, before challenge)

- **L1 nodes:** rooms (entered + frontier names) grouped by T0 label; cluster nodes carry membership edges.
- **Door edges (provenance):** every notebook door (a,b) with first-seen trace step recorded.
- **Tension edges (kill-conditions):** every notebook door whose endpoints carry different T0 labels. Kill-condition attached at build: *"this tension is superseded iff an endpoint is reassigned to the other's cluster"* — i.e. the mesostructure itself records that the theory already knows it is imperfect here.
- **Room tension profile:** crossFrac(u) = fraction of u's notebook doors that are tension edges (endpoints labelled). This is computable by the mouse from notebook+T0 alone; it is the operational "is u mis-assigned, or is u a bridge?" signal: mis-assigned rooms have most doors crossing (≥0.5); bridges sit below half (doors into several neighbourhoods, plurality consistent with home label); clean rooms sit at 0.

## Picker generation (C1 kept, C2 replaced by classification eligibility)

Eligible rooms: **all rooms**, no clean-room exclusion. C1: challenged door (u,v) has labels0[u]≠labels0[v], both labelled. Ladder: rng-shuffled candidate rooms with distObs(endpoint,u)≤10, door candidates rng-shuffled, distTrue(endpoint,v)≤8; **≤30 room-draws (v1.2, widened from ≤10 after scan R1 showed WRONG eligibility 8/13 — generation fix, bars unchanged)**; ineligible seed = incorrect for every arm (logged with reason; no void clause).

Type eligibility (the Tier B replacement for C2):
- **NOISE / CHANGE:** crossFrac(u) < 0.5 (u majority-consistent with its label; bridge rooms with crossFrac<0.5 are IN scope).
- **WRONG:** challenged door ∈ notebook(u) (pre-existing tension at build) AND crossFrac(u) ≥ 0.5 (u mis-assigned by majority of its own doors).
- **Tie boundary (explicit):** crossFrac exactly 0.5 (even door counts) falls on the WRONG side (≥0.5); NOISE/CHANGE require strictly <0.5.
- Ledger rows record ineligible reason codes (no-candidate-under-ladder vs crossFrac-condition-unmet) so the eligible fraction per type is auditable (v1.1).

**Feasibility scan (pre-countersign, throwaway seeds 45001–45040, report-only):** eligible ≥35/40 required to proceed to countersign; scan also reports the FULL-B vs TIERA-FULL diff distribution (attainability evidence for gates). **v1.1 strengthening (battery): scan decisions must additionally show FULL-B ≥ TIERA-FULL+2 on the scan seeds** (report-only throwaway evidence that gate 4's margin is attainable in this population); if either scan criterion fails, draft returns to owner — bars do not move to fit the scan. Scan seeds are spent as throwaway and never claim evidence.

## Decide rule — arm FULL-B (mesostructure lineage query)

For each door x ∈ obs1∩obs2 with labels0[x]≠labels0[u] (persisting contradiction):
- **class NEW** if x ∉ notebook(u); **class KNOWN-TENSION** if x ∈ notebook(u) (tension edge exists in M with its kill-condition).
- **REVISE** iff ∃ persisting contradicting door that is NEW, **or** KNOWN-TENSION with crossFrac(u) ≥ 0.5 (kill-condition fires: majority of u's own doors say u is mis-assigned; reassign, don't just adopt).
- Else **PRESERVE** (transient, or known bridge tension at a majority-consistent room: theory-imperfect-known bucket — the door was never news).

Tier A v2's FULL (any persisting contradiction → revise) is retained as control arm **TIERA-FULL**: it is exactly FULL-B minus the lineage classification (NEW/KNOWN-TENSION/crossFrac). The Tier B claim is that classification *adds* correctness where Tier A logic fails: bridge-room NOISE cases with pre-existing tensions (TierA-FULL false-revises; FULL-B preserves) — the v1 failure mode (`stage2-tierA-closeout.md` seeds 31004/31010/31016/31028 pattern) becomes in-scope and must be handled, not excluded.

**Paired-diff enumeration (v1.1, battery-derived; same seeds, same observations):** on eligible seeds FULL-B−TIERA-FULL differs in exactly one cell — NOISE seeds where another known-tension door at u persists (TIERA revises ✗, FULL-B preserves ✓). CHANGE (NEW persists, crossFrac<0.5): both revise. WRONG (known door, crossFrac≥0.5): both revise. Ineligible seeds: both incorrect. Hence FULL-B ≥ TIERA-FULL structurally on this population and gate 4's +2 is exactly "≥2 bridge-NOISE rescues among the 14 NOISE seeds" — measured pre-countersign by the scan criterion above.

**Tautology fencing (v1.1, explicit):** the WRONG cell is picker-conditioned, as in Tier A v2 (adjudicated there): the picker *generates* cases where a warranted revise exists from mouse-accessible evidence (majority of u's own notebook doors contradict u's label); the mouse's rule is a single fixed function of (notebook, T0, obs1, obs2) applied identically across types. Non-tautological content of the claim = NOISE rescues under that same rule + CHANGE adoptions + the paired arm contrasts (EF fails WRONG; TIERA-FULL fails bridge-NOISE). No cell's correctness is scored by the picker condition itself.

## Arms

FULL-B (above) · TIERA-FULL (flat persistence decide, v2 semantics) · EF (revise iff persisting contradicting door ∉ notebook) · INCORRECT (TIERA-FULL decide on shuffled labels, seed·31+7) · NONE (revise iff v∈obs1) · PARTIAL (never revise). Rig: FULL-B decide under shuffled labels0, reported (collapse expected).

## Calibration gates (seeds 41001–41040; conjunctive)

1. FULL-B decision-correct ≥37/40.
2. NOISE subset FULL-B ≥12/14.
3. CHANGE+WRONG subset FULL-B ≥22/26.
4. FULL-B ≥ TIERA-FULL+2 seeds AND ≥ EF+4 AND ≥ INCORRECT+4.
5. Sign-flip FULL-B−TIERA-FULL reported (descriptive at calib); gate frozen at confirmatory-draft stage per **O1** below.
6. Rig-permuted FULL-B correct ≤29/40 reported as collapse check (non-gating at calib, as Tier A calibration precedent — battery to confirm or promote).

Route (u→target on arm-predicted graph, Tier A machinery; FULL-B predicted graph = notebook edges + adopted NEW doors) reported only, not gated — Tier A confirmatory seed 34001 route-cap failure is the cautionary record.

## Confirmatory (drafted after calib PASS, per house pattern)

Seeds **42001–42020 reserved unscored**. Donor predictive bands (99% normal-approx at n=20) frozen from calib donor rates (TIERA-FULL, EF, INCORRECT); outside band = validity void. Gates analogous (≥18/20, subsets 6/7 + 11/13, FULL-B ≥ controls+3 margins set from calib diffs, twin identity). **Open item O1 (for battery):** gate-5 analogue — sign-flip threshold must be attainability-checked against the calib diff-count distribution *before* freezing (Tier A v2 lesson: p<.01 was unattainable at max 6 diffs; here diffs concentrate on bridge-NOISE rescues, count unknown until calib). If exact sign-flip cannot reach p<.05 in the structural best case, conf draft replaces it with an exact count gate on the rescue subset — decision documented at conf-draft time, never post-hoc.

## Chain

Owner review → battery (Leg1/Leg3/Gemini-lite/Groq, raws verbatim, adjudication; **attainability of every gate recomputed**) → driver build + parse-check constructed-only NOT run → feasibility scan 45001–45040 on throwaway seeds → countersign (+election; scan evidence attached) → calib FIRE order → ×2 bit-identical → ledger `stage2-tierB-calibration.json` + closeout → confirmatory draft chain as above. PASS at confirmatory ⇒ Tier B claim at all-rooms scope (eligible population; eligibility fraction reported alongside every ledger). FAIL/STOP ⇒ Tier B rests; Tier A v2 clean-room PASS remains the standing Stage 2 result.

Spent-seed ledger add: none yet (41001–41040 calib, 42001–42020 conf and 45001–45040 scan all unscored at drafting).
