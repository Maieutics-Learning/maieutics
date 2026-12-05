# F2M Stage-3 prereg v1.0 — novel diets H1–H6 (LICENSED by user order 2026-12-04 "pre-countersigning all three")

License: user forward-order 2026-12-04 (third track: Stage-3 novel). User countersign = license. Trio pre-review CLOSED backend-live (below) → v1.1. No compute fired by this file.

Background (Observed, filed): Stage-2 RUN PASS descriptive (kernel 149634718, 29/29): fam acc M1 17/45, M2 21/45, M3 26/45; M2−M1 margin NOT met; switch recall M2 .87/M3 .93, no collapse, halt=false → Stage-3 not halted, still needs this license. Substrate: W12 real-dot trials; diets switch ×2.5 step pt 20–79 / blip mirror 25–32 / stale whole-exam mirror; learn substrates _L (10C+10W), test _FAM/_TST splits; es schemes frozen.

## Stage-3 (novel H1–H6, familiar-first per s11)
- Same substrate pipeline, arms M1/M2/M3 frozen, grid 32/200, seeds frozen (learn 5101+ai; infer 6100+ai*100+i; novel eseeds 30000+hi*100+k fresh).
- Phase F (familiar-first gate): re-run Stage-2 familiar battery (30 learn + 45 familiar + 15 clean, frozen eseeds). GATE: E0 green AND per-arm fam acc Wilson-overlaps Stage-2 reference (M1 17/45, M2 21/45, M3 26/45 — baked). Gate fails → novel blocked (HALT, filed).
- Phase N (novel, fresh substrates only): spare-pool substrates (chess windows 25–30, wiki 25–30 — never used in learn/test), 6 novel diets (parameters disjoint from 1E):
  H1 switch-early: ×2.5 step pt 90–149 (same gain, disjoint window)
  H2 switch-weak: ×1.5 step pt 20–79 (same window, different gain — gain-invariance probe, covers the logged linear-transform candidate)
  H3 blip-late: mirror pt 100–107 (disjoint window)
  H4 blip-wide: mirror pt 25–40 (wider window)
  H5 stale-partial: mirror pt 0–74 only (half-exam)
  H6 switch+blip composite: switch ×2.0 pt 20–79 then blip mirror 100–107
  5 substrates × 6 diets = 30 novel tests (+ 45 fam + 15 clean = 90 infers/arm).
- Analysis (descriptive, pilot-scale): per-diet parent-class routing rate per arm with Wilson CIs (routed to parent = generalization signal; chance 1/3); forced distribution; margins. Memorization rival: weakened iff novel variants route to parent above chance — filed as rates, no grand claims. No significance claims; discrimination language needs margins AND this gate.
- Frozen bars: Stage-3 PASS = E0 green + familiar gate met + 6 routing tables filed. Familiar-collapse on the gate (same ≤1/3 rule) = HALT, filed.

Cost: one Kaggle CPU kernel (~25–35 min: 270 infers). CPU, enableInternet:true, fresh slug.

## v1.1 patch (staff trio 2026-12-05: MATH PARTIAL + IMPL REJECT-as-error + RIVAL PARTIAL)
- MATH (n=5 fragility, PARTIAL): clarified — the familiar-first gate runs on the 45-exam familiar battery (not n=5); routing rates are 5/diet and their Wilson CIs WILL span ~0.35 (filed as wide/descriptive, pilot-scale; no routing claim on CI overlap alone).
- IMPL ("30,000 eseeds", REJECTED as reviewer error): 30000+hi*100+k is an es LABEL scheme (30 novel exams total), not 30k exams; total load 90 infers/arm x 3 arms (~25-35 min CPU, inside the 2h timeout). Labels clarified in-kernel header.
- RIVAL (parent-routing as template-indexing, PARTIAL): fresh substrates decide the strong form (spare-pool windows never learned); shared-substrate structure disclosed as the residual. Adopted: per-substrate routing consistency filed alongside rates (5/5 vs split decisions).
