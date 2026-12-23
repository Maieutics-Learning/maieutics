# Stage 2 Tier B — calibration closeout (2026-12-21, FIRED on owner order "fire")

**Ledger:** `stage2-tierB-calibration.json`, canonicalHash **`3cc6b791`**, sourceHash `abde4681`, graphAdjHash `068a7f88` (verified). Two runs bit-identical (walls 331ms / 252ms). Driver `stage2-tierB-driver.js` (SHA-256 `367f8447…` per countersign; countersigned draft v1.2 `a645a1bf…`, `stage2-tierB-countersign.md`). Eligibility **37/40** (3 ineligible, all WRONG-type crossFrac-unmet); FULL-B correct on **37/37 eligible seeds**.

## Verdict: CALIBRATION GATE PASS (Tier B)

- FULL-B decision-correct **37/40** (gate ≥37) — PASS, exactly at bar; **zero errors on eligible seeds** (all 3 losses are ineligible-seed fallbacks, logged crossFrac-unmet)
- NOISE subset **14/14** (gate ≥12) — PASS
- CHANGE+WRONG subset **23/26** (gate ≥22) — PASS (losses = the 3 ineligible WRONG)
- FULL-B ≥ TIERA+2: 37 vs 32 (**+5**) — PASS
- FULL-B ≥ EF+4: 37 vs 27 (+10) — PASS
- FULL-B ≥ INCORRECT+4: 37 vs 23 (+14) — PASS
- Rig ≤29: permuted FULL-B correct 26/40 — PASS (reported-collapsed)
- Sign-flip FULL-B−TIERA (descriptive at calib): p = 0.0625 (5 rescues, 2/32) — as enumerated, diffs are NOISE-only
- Route FULL-B 37/37 eligible (reported only)

Per-type FULLB/TIERA/EF/INCORRECT (eligible): NOISE 14/9/14/1 (14/14 eligible) · CHANGE 13/13/13/13 · WRONG 10/10/**0**/9 (10/13 eligible). The 5 rescues (seeds 41001, 41004, 41010, 41013, 41019 — all NOISE) are exactly the predeclared cell: persisting known-tension doors at majority-consistent (bridge) rooms. EF's WRONG zero replicates the Tier A isolation signature inside Tier B.

**Honest costs:** (1) WRONG eligibility 10/13 — majority-crossing rooms are the scarce resource; ineligible seeds score incorrect for all arms per spec (no void games). (2) FULL-B total sits exactly at the ≥37 bar *because* of those 3 fallbacks; on eligible seeds the rule was perfect. Confirmatory total bar ≥18/20 inherits the same arithmetic (see conf draft).

**Scope:** all-rooms picker population (bridges included) as tendered — eligibility fraction 37/40 reported here and in every ledger. Tier A v1 STOP and Tier A v2 PASSes untouched; Stage 1/1.5 PASSes untouched.

## Next: confirmatory draft chain (predeclared on PASS)

Companion draft `stage2-tierB-confirmatory-prereg-DRAFT.md`: seeds **42001–42020 reserved unscored**; O1 resolved with numbers — sign-flip FULL-B−TIERA replaced by exact count gate (≥+2) because attainable min p at expected rescue counts (NOISE subset = 7 conf seeds, calib rescue rate 5/14 → expected k≈2–3, min p≥0.25) cannot reach <.05 except in the extreme tail (k≥6); permP reported descriptive. Donor bands frozen from calib: TIERA 0.800→[0.570,1.000], EF 0.675→[0.405,0.945], INCORRECT 0.575→[0.290,0.860]. Chain: battery → countersign (+election; Gemini multiple-id lesson applies) → driver conf-mode completion + parse-check NOT run → FIRE order. **No confirmatory compute before that chain.**

Spent seeds add 41001–41040 (calibration scored); scan seeds 45001–45040 spent throwaway (R1+R2). Conf reserved 42001–42020 unscored.
