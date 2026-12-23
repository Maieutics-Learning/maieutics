# Stage 2 Tier B — CONFIRMATORY closeout (2026-12-21, FIRED under owner finish-the-chain order)

**Ledger:** `stage2-tierB-confirmatory.json`, canonicalHash **`8b006aed`**, sourceHash `abde4681`, graphAdjHash `068a7f88` (verified). Two runs bit-identical (walls 66ms / 53ms). Countersigned spec `stage2-tierBconf-countersign.md` (draft SHA-256 `eeed91e3…`, adjudication `stage2tierBconf-battery-adjudication.md`). Eligibility **20/20** (all 6 WRONG seeds eligible this block; no fallbacks).

## Verdict: STOP — confirmatory FAIL on gate 4 only (FULL-B ≥ TIERA+2)

Gate-by-gate:
1. FULL-B ≥18/20: **20/20** ✓ (perfect; zero errors on any seed, eligible or otherwise)
2. NOISE ≥6/7: **7/7** ✓
3. CHANGE+WRONG ≥11/13: **13/13** ✓
4. FULL-B ≥ TIERA+2: 20 vs 19 = **+1 < +2 ✗ FAIL** · ≥EF+3: 20 vs 14 ✓ · ≥INCORRECT+3: 20 vs 12 ✓
5. Sign-flip descriptive: p = 1.0 (only 1 nonzero diff)
6. Donor bands: TIERA 0.950 ∈ [0.570,1.000] ✓ · EF 0.700 ∈ [0.405,0.945] ✓ · INCORRECT 0.600 ∈ [0.290,0.860] ✓ (validity stands)
7. Twin identity: isomorphic ✓ (`89d17730`)

Per-type FULLB/TIERA/EF/INCORRECT: NOISE 7/6/7/0 · CHANGE 7/7/7/7 · WRONG 6/6/**0**/5. The single rescue (seed 42004, NOISE) is the only seed in the block where a persisting known-tension door at u trapped the flat Tier A rule. FULL-B was never wrong anywhere (calibration 37/37 eligible + confirmatory 20/20 = 57/57 eligible correct across both blocks); it simply had only one opportunity to differ.

## Interpretation (frozen bars, no post-hoc moves)

The +2 count gate was the O1-preregistered replacement for an unattainable sign-flip gate, sized at P≈0.78 under the calibration rescue rate (5/14 NOISE seeds). This block drew 1/7 rescues (calibration: 5/14) — within sampling variation of the paving rate, and the TIERA donor proportion (0.950) sat high in its band for the same reason (few trap seeds). Under house rules the verdict is STOP: the Tier B confirmatory claim (margin over Tier A control at n=20) is **not established**. Rescoring with a +1 bar post-hoc would be exactly the bar-moving this programme forbids. What stands: Tier B **calibration PASS** (`3cc6b791`, FULL-B perfect on eligible seeds, +5 margin at n=40) and Tier A v2 PASSes; Stage 1/1.5 untouched.

**Design note for Tier C:** the confirmatory margin gate is hostage to trap-seed density in a 7-seed NOISE subset. A Tier C (multi-label membership) design should either (a) size the NOISE subset / rescue gate from the *combined* calib+conf trap rate with the attainability computation done at draft time (as O1 attempted), or (b) gate on the mechanism cell directly (rescue-subset accuracy: FULL-B correct on every seed where TIERA-FULL revises on a KNOWN-TENSION door) rather than a margin count. Either way: fresh seeds, new prereg, battery first.

Spent seeds add 42001–42020 (confirmatory scored). Chain complete: battery → adjudication → countersign → driver conf + parse → FIRE ×2 → this closeout.
