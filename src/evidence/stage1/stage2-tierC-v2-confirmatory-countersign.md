# Stage 2 Tier C v2.0 confirmatory — countersign (EXECUTED 2026-12-22)

**Draft frozen for countersign:** `stage2-tierC-v2-confirmatory-prereg-DRAFT.md`, SHA-256 `72da5baa0ecc22eb5757bc53fadbe838bbd24718b4d567e8237d56f4d91ae1d1` (4,013 chars, incl. battery-R1 clarity patches: fixed denominators, bands sd rationale, rig ≤16, Gate 2/4 wording — no numeric claim-gate changes from first conf draft except rig validity gate ≤15→≤16 pre-countersign). Driver: `stage2-tierC-v2-driver.js` SHA-256 `c4d15f16259502dce15c915d2707e54b86945fce046c2b24544ea7da38f91625` (58,425 chars; conf mode added, parse PASS constructed-only, **not run on claim seeds 55001–55020**).

**Parent claim:** Tier C v2.0 calibration PASS (`34d710e7`, FULL-C 38/40 perfect eligible, +7 vs TIERB; closeout `stage2-tierC-v2-closeout.md`). Confirmatory block 55001–55020 reserved since v2.0 draft, unscored.

**Battery (conf R1):** `stage2tierCv2conf-battery-adjudication.md` — Leg1 FAITHFUL/NONE; Leg3 PARTIAL (arithmetic slip rejected, heterogeneity kernel owned); Gemini PARTIAL (denominator + rig kernels patched); Groq REJECT rejected with recomputation, then owner-directed rerun with full draft in prompt (attempt 3, PARTIAL): Gate 2/Gate 4 wording-ambiguity kernels accepted → clarity patches above; redundancy charge rejected. Election COMPLETE 4/4, no waiver.

**Frozen claim (conf):** seeds 55001–55020 (NOISE7/CHANGE7/WRONG6); gates FULL-C ≥18/20, NOISE correct ≥6/7, CHANGE+WRONG ≥11/13, FULL-C ≥ TIERB+2 / ≥ EF+3 / ≥ INCORRECT+3 (counts), donor bands TIERA [0.475,0.975] / EF [0.425,0.925] / INCORRECT [0.350,0.850], rig ≤16. Sign-flip descriptive (attainability computed in draft; ≥2-rescue count gate at pooled trap rate ~0.36/seed, block-variance caveat on record — bars will not move if the draw is short). Denominators fixed; ineligible = incorrect. **Seeds 55001–55020 UNSCORED; conf FIRE requires separate explicit order after countersign.**

**COUNTERSIGNED (owner word "countersign", 2026-12-22, in chat).** NEXT: separate conf FIRE order → ×2 bit-identical → ledger `stage2-tierC-v2-confirmatory.json` + closeout.
