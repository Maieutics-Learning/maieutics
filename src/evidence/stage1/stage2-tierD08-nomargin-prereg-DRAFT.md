# Stage 2 Tier D0.8 — no-margin (D0.4 firing verbatim) feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.7 calibration STOP; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 rests at calibration PASS (`acbe2883`, conf STOP `cf2d2256`); D0.5 rests at scan PASS (calib STOP `b13c2cf1` +5 vs +6); D0.6 scan PASS-degraded (calib not recommended); D0.7 rests at scan PASS (`f79e3b95`) after calibration STOP (`024231de` x2: margin +2 vs +6, CHGW 93 vs 99 — WRONG collapse 17, CHANGE losses 3; closeout `stage2-tierD07-calibration-closeout.md`). **Realized claim-form ordering on fresh blocks reverses the pooled pricing that motivated the margin additions: no-margin (D0.4 rule) PASS +7 → margin≥2 STOP +5 → margin≥3 STOP +2, with WRONG pace 37→25→17 as threshold rises.** Pooled ±2–3 differences (1080 eps) were pricing noise and did not replicate. D0.8 removes both margin additions: firing = D0.4 verbatim. Battery to attack the revert directly.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (competence degraded); D0.7 scan PASS calib STOP.

## The D0.8 change (verbatim; the only change from D0.7)

**Trav margin removed.** Firing (D0.4 verbatim): relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition). No mass-margin condition. Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms, RESET identical — verbatim D0.7/D0.5 otherwise (driver lineage `bcdf494c` minus the margin clause; scan driver build base same).

**Rationale (stated openly):** the trav margin was introduced (D0.5) to suppress margin-1 WRONG fires; measured consequence at claim gates: WRONG correct pace falls (calib blocks 37→25→17), CHANGE losses appear under margin≥3 (PRESERVE-where-RESET-revises, evolved-L divergence), and realized margins fall (+7→+5→+2) while NOISE mechanism stays intact in all versions (losses 0). D0.4 rule is the ONLY policy with a realized PASS at the exact calib gates. Fresh full-size chain arbitrates; D0.4's 20-seed confirmatory STOP (+1, underpowered scaled gates) is counter-evidence priced below, and the full-size confirmatory design (92001) exists precisely to settle it.

**Priced risks (battery to attack):** (a) Policy reverted on spent claim blocks — selection from spent data, fresh seeds arbitrate; bars unchanged. Block-luck reading: D0.4 calib +7 may itself be a favourable draw (its conf block measured +1@120ep). (b) No margin → marginal fires return: WRONG neighbour-poisoning losses priced from D0.4 blocks (WRONG −1 on calib block; pooled D0.4-rule WRONG pace highest of the family). (c) CHANGE losses (evolved-L divergence) exist under D0.4 rule too (calib CHANGE −1) — D0.8 does not claim to fix them; NOISE advantage must carry the margin. (d) If D0.8 scan/calib merely re-measures D0.4-rule variance, expect ±: the scan's job is to measure, gates stay frozen.

## Everything else (unchanged from D0.7, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.7 except margin removal. Diagnostics as D0.7 (strictWinners, rulerDetail incl trav masses, genesisCoalition/Strict, per-seed counts). Fencing: picker-conditioned; paired FULL−RESET; GM0 scope.

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 90001–90040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Plus closeout competence table (FULL vs TIERD2) required before any calib recommendation (D0.7 battery kernel, standing). Failure → draft returns unsigned, D0.9 design fresh seeds 93001+; bars frozen.

**Seed blocks (fresh; spent through 88001–88040; untouched reserves: 83001 D0.5-conf, 85001/86001 D0.6, 89001–89040 D0.7-conf):** scan **90001–90040**; calibration **91001–91040 reserved unscored**; confirmatory **92001–92040 reserved unscored** (full 40-seed design if reached).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `bcdf494c`: margin clause removed + seeds 90001/91001/92001) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 91001…

**PASS licenses:** calib draft 91001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** D0.9 fresh seeds; D0.4 calib PASS stands. Bars never move.
