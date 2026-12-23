# Stage 2 Tier D0.10 — no-margin pricing-validated feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.9 calibration STOP; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 no-margin rests at calibration PASS (`acbe2883`, conf STOP `cf2d2256` 20-seed scaled); D0.5 margin≥2 scan PASS/calib STOP; D0.6 scan PASS-degraded; D0.7 margin≥3 scan PASS/calib STOP; D0.8 no-margin scan FAIL (`048082f8`, margin 0); D0.9 no-margin scan PASS (`1df1da6d`, +9) / calibration STOP (`4b40ade8` x2: +5 vs +6 by 1, all other gates PASS; closeout `stage2-tierD09-calibration-closeout.md`). Updated pricing over ALL 9 spent anchored blocks (2160 episodes, frame reproduces every actual incl. new blocks; `stage2-tierD09-variant-pricing.json` blocks9): **no-margin pooled-best +48** (per-block +8/+7/+6/+2/+6/+5/0/+9/+5; NOISE +88, WRONG −27, CHANGE −13 pooled); margin≥2 +42, margin≥3 +43, multi-winner trav-any variants +31…+35, anchored/compensation/current-coalition ≤ no-margin (21 variants priced in total across both pricing rounds). Mechanism space in this family is exhausted by validated pricing; D0.10 re-runs the pooled-best policy on a fresh full-size chain — stated openly as the third identical-policy draw (D0.8 drew 0, D0.9 drew +9/+5), not a new mechanism.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (degraded); D0.7 scan PASS calib STOP; D0.8 scan FAIL; D0.9 scan PASS calib STOP.

## The D0.10 policy (verbatim; identical firing to D0.8/D0.9/D0.4)

Firing: relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition). No mass-margin condition. Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms, RESET identical. Driver lineage `9d9d539e` (seeds/scope only).

**Rationale (stated openly):** pricing v2 over 2160 episodes keeps no-margin first (+48) and closes the last untested axes (multi-winner firing worse). Cumulative no-margin claim-form record: calib PASS +7 (79001), calib STOP +5-by-1 (94001), conf STOP +1@120ep scaled (80001). Pooled pace +5.3/240 remains below the +6 calib gate — passage needs an ordinary favourable draw (spent-block margins 0…+9; scan bar +4 drawn 7/9, calib bar +6 drawn 5/9). Fresh full-size chain is the predeclared arbiter; every prior FAIL preserved.

**Priced risks (battery to attack):** (a) Third identical-policy draw — seed-shopping optics maximal; defence is pricing basis + fresh predeclared seeds + frozen bars + preserved FAILs, all stated here. If 96001 draws low, expected establishment odds still require further draws/escalation decision. (b) Pace below gate (coin-flip calib conditional on scan PASS). (c) Full-size confirmatory for this policy has never been run (only 20-seed scaled STOP +1); conf draft will declare calib-strength gates — unproven step. (d) CHANGE structural −13 pooled and WRONG −27 pooled unaddressed by any priced variant; NOISE +88 must carry them.

## Everything else (unchanged, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.9. Diagnostics as D0.9. Fencing: picker-conditioned; paired FULL−RESET; GM0 scope. Closeout competence table (FULL vs TIERD2) required before any calib recommendation (standing).

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 96001–96040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Failure → draft returns unsigned; D0.11 decision (further fresh draw vs escalation memo) per owner directive; bars frozen.

**Seed blocks (fresh; spent through 94001–94040):** scan **96001–96040**; calibration **97001–97040 reserved unscored**; confirmatory **98001–98040 reserved unscored** (full 40-seed design if reached). Untouched stopped-line reserves remain unscored (83001, 85001/86001, 89001, 91001/92001, 95001).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `9d9d539e`: seeds 96001/97001/98001 + scope) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 97001…

**PASS licenses:** calib draft 97001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** D0.11 fresh draw or escalation; D0.4 calib PASS stands. Bars never move.
