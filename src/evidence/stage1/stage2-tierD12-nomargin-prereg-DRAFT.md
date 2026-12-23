# Stage 2 Tier D0.12 — no-margin pricing-validated feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.11 scan FAIL; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 no-margin rests at calibration PASS (`acbe2883`, conf STOP `cf2d2256`); D0.9 no-margin scan PASS (`1df1da6d`) / calib STOP (`4b40ade8` +5 by1); D0.10 no-margin scan FAIL (`8a2b20aa`, −5); D0.11 no-margin scan FAIL (`050f739d`: +3 vs +4 by1, NOISE losses-0 streak intact at 11/11 blocks; closeout `stage2-tierD11-nomargin-feasibility-scan-closeout.md`). Pricing over 2160 spent episodes / 25 variants (shared frame, frame-validated; `stage2-tierD09-variant-pricing.json`) ranks no-margin full-persistence first (+48 pooled on the 9-block frame); eleven no-margin blocks pooled +46/2640 ≈ +4.2/240 (8/7/6/2/6/5/0/9/5/−5/3; scan bar +4 drawn 7/11). D0.12 is the fifth identical-policy draw (D0.8:0, D0.9:+9/+5, D0.10:−5, D0.11:+3), stated openly.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (degraded); D0.7 scan PASS calib STOP; D0.8 scan FAIL; D0.9 scan PASS calib STOP; D0.10 scan FAIL; D0.11 scan FAIL.

## The D0.12 policy (verbatim; identical firing to D0.4/D0.8–D0.11)

Firing: relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition). No mass-margin condition. FULL persistence horizon 6. Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms identical. Driver lineage `e93d911a` (seeds/scope only).

**Rationale (stated openly):** no priced variant (25, shared-frame counterfactuals on 2160 spent episodes) beats no-margin full-persistence; the NOISE mechanism (losses 0 on 11/11 blocks) is intact and its magnitude varies block to block (+6…+13 on the eleven no-margin blocks), with friction (CHANGE/WRONG drift) deciding each draw. Pooled pace +4.2/240 sits at the scan bar and below the +6 calib gate — draws remain priced variance propositions with bars frozen and FAILs preserved.

**Priced risks (battery to attack):** (a) Fifth identical-policy draw — seed-shopping optics maximal; defence: pricing basis, fresh predeclared seeds, frozen bars, preserved FAILs, owner directive; redraw bound/escalation is owner's call (standing kernel). (b) Pace below calib gate (coin-flip conditional on scan PASS). (c) Full-size confirmatory never run for this policy (only 20-seed scaled STOP). (d) CHANGE/WRONG friction unaddressed by any priced variant incl. horizons.

## Everything else (unchanged, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.11. Diagnostics as D0.11. Fencing: picker-conditioned; paired FULL−RESET; GM0 scope. Closeout competence table (FULL vs TIERD2) required before any calib recommendation (standing).

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 102001–102040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Failure → draft returns unsigned; D0.13 fresh draw or escalation per owner directive; bars frozen.

**Seed blocks (fresh; spent through 99001–99040):** scan **102001–102040**; calibration **103001–103040 reserved unscored**; confirmatory **104001–104040 reserved unscored** (full 40-seed design if reached). Untouched stopped-line reserves remain unscored (83001, 85001/86001, 89001, 91001/92001, 95001, 97001/98001, 100001/101001).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `e93d911a`: seeds 102001/103001/104001 + scope) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 103001…

**PASS licenses:** calib draft 103001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** D0.13 or escalation; D0.4 calib PASS stands. Bars never move.
