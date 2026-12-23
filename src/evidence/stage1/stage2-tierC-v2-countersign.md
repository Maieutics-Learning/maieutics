# Stage 2 Tier C v2.0 — countersign (EXECUTED 2026-12-22)

**Draft frozen for countersign:** `stage2-tierC-baseline-v2-prereg-DRAFT.md` **v2.0**, SHA-256 `c608dbe8885339293a4a048ebfb39eaa19d5ad201728b85353c73892106a94dc` (10,826 chars). Driver: `stage2-tierC-v2-driver.js` SHA-256 `d51aa552bebe655da29978b9251afa10c3d83b846a69d69f18d5a77bbf167fcf` (57,125 chars), parse PASS constructed-only; executed ONLY on throwaway scan seeds 53001–53040 (R1) and 56001–56040 (R2 rescan, seed-offset copy — driver file itself unmodified for R2).

**Lineage:** Tier C v1.3 calibration STOP (`d163bfe3`, FULL-C 34/40, WRONG elig 7/13; seeds 51001–51040 spent, 52001–52020 reserved for the stopped line, not reused). v2.0 = fresh-seed new version per owner option (a): generation-side fix only — WRONG ladder exhausts all candidate rooms (diagnosis: 2 calib failures at draws 34–35 + 4 zero-misPrimary). No gates/decide change vs v1.3.

**Battery (v2.0 R1):** `stage2tierCv2-battery-adjudication.md` — Leg1 FAITHFUL/NONE; Leg3 PARTIAL ACCEPT (residual zero-misPrimary lottery priced); Gemini PASS WITH RESERVATION (fix principled, residual bounded); Groq REJECT rejected (spent-block outcomes treated as fixed for fresh block + invented ≥11/13 WRONG gate; gate-relaxation recommendation refused). **0 spec changes.** Election COMPLETE 4/4, no waiver.

**Feasibility scans (throwaway, spent, never claim):** R1 (53001–53040, hash `71e68be7`): eligible 37/40 ✓ but traps 1/14, FULL-C +1 → criterion 2 FAIL (preserved). R2 rescan (56001–56040, owner-directed rescan-before-v2.1 sequence, hash `eec17986`): **eligible 39/40 (WRONG 12/13) ✓, FULL-C 39 vs TIERB 36 (+3) ✓, traps 3/14, rescues 3, losses 0.** Pooled supply: trap-within30 18/56 NOISE seeds (~32%), zero-misPrimary 7/52 WRONG seeds (~13%). Calib block supply remains an independent draw — fenced in draft.

**Frozen claim (v2.0):** calibration seeds 54001–54040; gates FULL-C ≥37/40, NOISE ≥12/14, CHANGE+WRONG ≥22/26, FULL-C ≥TIERB+2 / ≥EF+4 / ≥INCORRECT+4, rig ≤29 reported, sign-flip descriptive. Picker-conditioned margins fenced as in v1.3 (no unconditioned-superiority claim). Confirmatory seeds 55001–55020 reserved unscored. **Claim seeds 54001–54040 UNSCORED; calib FIRE requires separate explicit order after countersign.**

**COUNTERSIGNED (owner word "countersigned", 2026-12-22, in chat).** Draft frozen at SHA-256 `c608dbe8…`; election COMPLETE. NEXT: separate calib FIRE order (seeds 54001–54040) → ×2 bit-identical → ledger `stage2-tierC-v2-calibration.json` + closeout.
