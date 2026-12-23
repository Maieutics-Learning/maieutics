# Stage 2 Tier D0.7 — trav-margin≥3 feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.6 scan PASS-with-degraded-competence; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 rests at calibration PASS (`acbe2883`); D0.5 rests at scan PASS (`bc97f50d`) after calib STOP (`b13c2cf1`, +5 vs +6); D0.6 scan PASS (`2c29d21f`, 84001–84040: +5 margin, NOISE 68) with degraded absolute competence (FULL 159 < TIERD2 163; WRONG correct 12 — anchored contest discarded correct-neighbour signal; closeout `stage2-tierD06-anchoredcontest-feasibility-scan-closeout.md`, calib not recommended from D0.6). Pooled episode-local pricing across all 1,080 anchored-family episodes (frame reproduces actuals): **margin≥3 on the D0.5 base is the best variant measured** (pooled margin +30, NOISE FULL 334 pooled-best, WRONG 85, CHANGE 354) vs margin≥2 +29 and D0.4 rule +27. D0.7 = D0.5 policy (genesis-anchored trav-sole, margin≥2) with margin threshold raised 2→3 — ONE numeric change; unanchored contest verbatim D0.5 (driver lineage `efd3c075` calib driver / `936bee77` scan driver). Battery to attack the fitted-threshold concern directly.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (competence degraded, calib not recommended).

## The D0.7 change (verbatim; the only change from D0.5)

**Trav margin threshold 2 → 3.** Firing (D0.5 verbatim otherwise): relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition) AND **mass_t(u,q_t(u)) − mass_t(u,L(u)) ≥ 3** (was ≥2 in D0.5). Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms, RESET identical — verbatim D0.5.

**Rationale (stated openly):** pooled pricing (1,080 eps): margin≥3 → margin +30 (best), NOISE FULL 334 (vs 333 margin2 — margin-2 NOISE fires are ~neutral), WRONG 85 (vs 96 margin2 — cost priced), CHANGE identical 354 (foreign path). Mechanism as D0.5 plus: fewer marginal edits (pooled fires drop further) → less neighbour poisoning; NOISE precision at its pooled maximum. Fresh scan arbitrates with knock-ons included.

**Priced risks (battery to attack):** (a) Threshold fitted to pooled slices of spent blocks — fresh seeds arbitrate; bars unchanged. (b) WRONG starvation deeper (pooled pace ~19/240 WRONG correct): CHANGE+WRONG at calib would need gate ≤~95 declared from scan pace (predeclared-before-claim process, as D0.5 calib gate-100 basis) — scan criteria below carry no CHG+WRONG bar (216/+4/64 lineage). (c) Margin-3 cliff: trav integer drift ±1 chatters boundary rooms (diagnostics record margins). (d) Pooled +30 vs +29 (margin2) is within pricing noise — D0.7 may simply re-measure D0.5; that is the scan's job.

## Everything else (unchanged from D0.5, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.5 except margin threshold. Diagnostics as D0.5 (strictWinners, rulerDetail incl trav masses, genesisCoalition/Strict, per-seed counts). Fencing: picker-conditioned; paired FULL−RESET; GM0 scope.

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 87001–87040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Failure → draft returns unsigned, D0.8 design fresh seeds 90001+ from pooled flags incl. this block; bars frozen.

**Seed blocks (fresh; spent through 84001–84040; untouched reserves: 83001–83040 D0.5-conf, 85001–85040 D0.6-calib, 86001–86040 D0.6-conf):** scan **87001–87040**; calibration **88001–88040 reserved unscored**; confirmatory **89001–89040 reserved unscored** (full 40-seed design if reached).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `efd3c075`: margin≥3 + seeds 87001 only) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 88001…

**PASS licenses:** calib draft 88001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** D0.8 fresh seeds; D0.4 calib PASS stands. Bars never move.
