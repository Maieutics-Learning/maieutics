# Stage 2 Tier A v2 — calibration closeout (2026-12-21, FIRED on owner order "fire 33001-1030" = calibration block 33001–33040)

**Ledger:** `stage2v2-tierA-calibration.json`, canonicalHash **`1cf4a843`**, sourceHash `abde4681`, graphAdjHash `068a7f88` (verified). Two runs bit-identical (walls 520ms / 466ms). Driver `stage2v2-driver-tierA.js` (SHA-256 `684b613e…`, countersigned stage in `stage2v2-countersign.md` incl. post-countersign scan addendum). Eligibility 40/40 seeds under C1+C2 ladder — zero ineligible-seed fallbacks needed on claim seeds.

## Verdict: CALIBRATION GATE PASS (Tier A v2)

- FULL decision-correct **40/40** (gate ≥37) — PASS, zero errors
- NOISE subset **14/14** (gate ≥12) — PASS (v1: 10/14)
- CHANGE+WRONG subset **26/26** (gate ≥22) — PASS (v1: 25/26)
- FULL ≥ EF+4: 40 vs 27 (+13) — PASS
- FULL ≥ INCORRECT+4: 40 vs 33 (+7) — PASS
- Rig ≤29: permuted-truth FULL correct 13/40 — PASS (collapse)
- Route success FULL 40/40; mean route steps 2.1 = mean oracle steps 2.1 (no regret on this block)

Per-type FULL/EF/INCORRECT/NONE/PARTIAL: NOISE 14/14/7/0/14 · CHANGE 13/13/13/13/0 · WRONG 13/13/**0**/13/13. The EF zero on WRONG remains the representation-isolation signature: where the contradicting door is already in the notebook, only the theory's mis-assignment flags it.

**Scope (unchanged, restated):** clean/non-bridge rooms only (C2 population restriction); no generalisation to bridge rooms is claimed. v1 STOP (`52a2a0ca`) stands permanently; v2 PASS is a new-version calibration result on fresh seeds, not a re-score of v1.

## Next: confirmatory draft chain (predeclared on PASS)

Confirmatory seeds 34001–34020 reserved unscored. Donor validity bands frozen from this calibration (sample-size-matched predictive, normal-approx 99% at n=20 around calibration rates): EF p̂=27/40=0.675 → band [0.405, 0.945]; INCORRECT p̂=33/40=0.825 → band [0.606, 1.000]. Confirmatory draft (`stage2v2-confirmatory-prereg-DRAFT.md`, companion file): gates ≥18/20 total, NOISE ≥6/7, CHANGE+WRONG ≥11/13, FULL ≥EF+3 and ≥INCORRECT+3, exact sign-flip FULL−EF p<.01, twin identity check. Chain: owner review → battery → countersign (+election) → driver parse-check (conf mode already in driver; parse-check the conf path) → separate FIRE order. **No confirmatory compute before that chain completes.**

Spent seeds add 33001–33040 (calibration scored); 35001–35040 spent as throwaway scan seeds (never claim); 34001–34020 reserved unscored. Stage 1 PASS (`ed548662`) and Stage 1.5 PASS (`3068a86d`) untouched.
