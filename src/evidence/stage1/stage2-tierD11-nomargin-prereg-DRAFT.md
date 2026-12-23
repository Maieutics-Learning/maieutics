# Stage 2 Tier D0.11 — no-margin pricing-validated feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.10 scan FAIL; owner directive: iterate until working). Nothing countersigned, nothing built, nothing run.** Parents: D0.4 no-margin rests at calibration PASS (`acbe2883`, conf STOP `cf2d2256`); D0.9 no-margin scan PASS (`1df1da6d` +9) / calib STOP (`4b40ade8` +5 by1); D0.10 no-margin scan FAIL (`8a2b20aa`: margin −5, CHANGE losses 7; closeout `stage2-tierD10-nomargin-feasibility-scan-closeout.md`). Pricing now covers 25 firing/persistence variants over 2160 spent episodes (frame reproduces every actual; `stage2-tierD09-variant-pricing.json` incl. blocks9 + horizons): **no-margin full-persistence remains pooled-best (+48/2160; blocks +8/+7/+6/+2/+6/+5/0/+9/+5; NOISE +88, WRONG −27, CHANGE −13)**; margins +42/+43, multi-winner +31…+35, compensation/current-coalition/anchored ≤ no-margin, persistence horizons H2+19/H3+10/H4+17/H5+32 (RESET totals invariant 1616 across horizons — frame intact). D0.11 is the fourth identical-policy draw (D0.8:0, D0.9:+9/+5, D0.10:−5), stated openly.

**Standing record (unchanged):** Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf**; D0–D0.3 scans FAIL; D0.4 scan+calib PASS conf STOP; D0.5 scan PASS calib STOP; D0.6 scan PASS (degraded); D0.7 scan PASS calib STOP; D0.8 scan FAIL; D0.9 scan PASS calib STOP; D0.10 scan FAIL.

## The D0.11 policy (verbatim; identical firing to D0.4/D0.8/D0.9/D0.10)

Firing: relabel fires iff strictWinners(u)=={t} (sole trav strict-winner under current L) AND |C0(u)|≥1 (genesis coalition). No mass-margin condition. FULL persistence horizon 6 (L/tensions/superseded persist across all 6 episodes; RESET resets per episode). Foreign-adopt unchanged. Picker ANY, distinct-room WRONG, tier ladder, arms identical. Driver lineage `aa320f66` (seeds/scope only).

**Rationale (stated openly):** 25-variant validated pricing leaves no-margin full-persistence first; horizons test showed drift friction is the price of the NOISE advantage, not separable waste. Ten no-margin blocks now: 8/7/6/2/6/5/0/9/5/−5, pooled +43/2400 ≈ +4.3/240 vs calib gate +6 (scan bar +4 drawn 7/10). Fresh full-size chain arbitrates; FAILs preserved.

**Priced risks (battery to attack):** (a) Fourth identical-policy draw — maximal seed-shopping optics; defence: pricing basis (2160 eps, 25 variants, frame-validated), fresh predeclared seeds, frozen bars, preserved FAILs, owner directive to iterate until working; redraw bound/escalation is owner's call (D0.10 battery kernel). (b) Pooled pace below gate — coin-flip calib conditional on scan PASS. (c) Full-size confirmatory never run for this policy (only 20-seed scaled STOP). (d) CHANGE/WRONG friction pooled −13/−27 unaddressed by any priced variant incl. horizons.

## Everything else (unchanged, restated for self-containment)

Run: wfB(salt12) 48 genesis → B13 labels0 → 6 eps/seed, ANY picker, distinct-room WRONG, tier ladder (inert 5 blocks). State/decide/arms as D0.10. Diagnostics as D0.10. Fencing: picker-conditioned; paired FULL−RESET; GM0 scope. Closeout competence table (FULL vs TIERD2) required before any calib recommendation (standing).

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 99001–99040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80. Same bars. Failure → draft returns unsigned; D0.12 fresh draw or escalation per owner directive; bars frozen.

**Seed blocks (fresh; spent through 96001–96040):** scan **99001–99040**; calibration **100001–100040 reserved unscored**; confirmatory **101001–101040 reserved unscored** (full 40-seed design if reached). Untouched stopped-line reserves remain unscored (83001, 85001/86001, 89001, 91001/92001, 95001, 97001/98001).

**Chain:** battery (3 legs, full draft, raws verbatim-first) → driver (from `aa320f66`: seeds 99001/100001/101001 + scope) parse NOT run → scan ×1 under owner standing directive → closeout → countersign decision → calib draft 100001…

**PASS licenses:** calib draft 100001 (gates redeclared there from scan pace, predeclared before claim seeds). **FAIL licenses:** D0.12 or escalation; D0.4 calib PASS stands. Bars never move.
