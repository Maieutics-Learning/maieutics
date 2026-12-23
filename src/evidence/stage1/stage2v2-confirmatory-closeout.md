# Stage 2 Tier A v2 — CONFIRMATORY closeout (2026-12-21, FIRED on owner order "go for it")

**Ledger:** `stage2v2-confirmatory.json`, canonicalHash **`78c7b863`**, sourceHash `abde4681`, graphAdjHash `068a7f88` (verified). Two runs bit-identical (walls 366ms / 345ms). Countersigned spec: draft v1.1 SHA-256 `b652fdd9…` + R2 battery reaffirmation (`stage2v2conf-countersign.md` Addendum 2; adjudications `stage2v2conf-battery-adjudication.md`, `stage2v2conf-battery2-adjudication.md`). Eligibility 20/20 seeds, zero ineligible.

## Verdict: CONFIRMATORY PASS — Stage 2 Tier A v2 claim established at clean-room scope

All 7 conjunctive gates pass:

1. FULL decision-correct **20/20** (bar ≥18) ✓
2. NOISE subset **7/7** (bar ≥6) ✓
3. CHANGE+WRONG subset **13/13** (bar ≥11) ✓
4. FULL ≥ EF+3 (20 vs 14, +6) and ≥ INCORRECT+3 (20 vs 16, +4) ✓
5. Sign-flip FULL−EF **p = 0.03125 < 0.05** ✓ — exactly the predicted minimum (6 same-signed diffs, 2/64)
6. Donor bands: EF 0.700 ∈ [0.405, 0.945] ✓; INCORRECT 0.800 ∈ [0.606, 1.000] ✓ (validity stands)
7. Twin-graph identity: isomorphic ✓ (twinAdjHash `89d17730`, bijection + neighbourhood preservation)

Per-type FULL/EF/INCORRECT/NONE/PARTIAL — NOISE 7/7/3/0/7 · CHANGE 7/7/7/7/0 · WRONG **6/0**/6/6/0. The isolation signature replicated exactly on fresh seeds: every WRONG case is a seed where FULL (theory-as-notebook + mis-assignment flag) is correct and the evidence-only control (EF) necessarily fails, because the contradicting door was already in the notebook the theory was built from.

Controls: NONE 13/20, PARTIAL 7/20, rig-permuted FULL 7/20 (collapse as required). Calibration→confirmatory consistency: FULL 40/40 → 20/20; EF 0.675 → 0.700; INCORRECT 0.825 → 0.800 — all inside the frozen predictive bands, no drift.

**Reported non-gate observation:** route success FULL 19/20. Seed 34001 (NOISE): decision PRESERVE correct, but the route to target exhausted the 144-step walk cap (oracle 6 steps). Route success is not a confirmatory gate in the countersigned spec (gates are decision-based); recorded here for Tier B design — routing on the observed/predicted edge graph can fail even when the memory-use decision is right.

**Scope (unchanged):** clean/non-bridge rooms only (C1/C2 picker population restriction). No generalisation to bridge rooms claimed. Tier A v1 STOP (`52a2a0ca`) stands permanently; v2 PASS is a fresh-seed result for the revised picker/test version. Stage 1 PASS (`ed548662`) and Stage 1.5 PASS (`3068a86d`) untouched.

**Sequence:** per owner order, Tier B (integrated alien-graph mesostructure memory with lineage classification at bridge rooms) is drafted next — its own prereg → battery → countersign → fire chain, seeds 41001+ fresh block to be named in that draft.
