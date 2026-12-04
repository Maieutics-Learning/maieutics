# N router-redesign prereg v1.0 — rival routers vs frozen Idea2 baseline (LICENSED by user order 2026-12-04 "All countersigned to go forward")

License: user forward-order 2026-12-04 (N → redesigned router; Idea2 verbatim exhausted). User countersign = license. Fresh-eyes pre-countersign OWED (backend dead, see working record). No compute fired by this file; kernel needs per-submit order before firing.

Background (Observed, filed): N fine-grid RUN PASS descriptive (kernel 149546809, 46/46): route-acc A 0.3889 / B 0.6111 / C 0.4444, all inside 1000-shuffle null (src/evidence/n-finegrid/n-note.md, spec src/evidence/n-finegrid/n-spec-v1.1.md). Idea2@O route-acc 10/18 = 0.5556 (router worse than shared-grid on fam). Verdict: grids move acc but still ≈chance; NO fix-routing claim.

Redesign (isolation: ONLY router changes):
- Same 12 real-dot exemplars + same 28 tests + same 3 grids (A 32/50, B 32/200, C 32/500) + frozen LMs + frozen seeds. Three router arms in one CPU kernel: R0 Idea2-verbatim baseline (argmax-margin, U-gap, −1.0 rule) vs R1 length-normalized margin (margin/dots, U-gap kept) vs R2 per-sensor majority (route per sensor = argmax margin, exam route = majority, ties → larger U).
- E0 gates: 12/12 learns per LM per arm, rosters green, 28×2 infers complete per arm (same as N-spec).
- Frozen bars (descriptive + comparative, no fix claims): per-arm route-acc / U-gap / confusion tables + 1000-shuffle null per arm (same post-hoc as N-spec) + paired R1−R0 / R2−R0 deltas with 95% Wilson difference-CIs. Any "redesign fixes routing" claim requires CIs excluding 0 on FROZEN familiar + a held-out confirmation run (separately licensed).

## v1.1 patch (single MATH review 2026-12-04, NEEDS-PATCH → adopted as framing; no isolation change)
- Pilot-scale framing (adopted): n=28 tests/arm is thin — paired deltas with Wilson difference-CIs quantify, they do not prove. CIs overlapping zero is an expected fileable outcome (RUN PASS either way). Any "rival wins" language needs the separately-licensed held-out confirm (gate unchanged).
- R1 assumption stated (adopted): length-normalized margin assumes margin scales with dots; checked descriptively via margin-vs-dots scatter from filed tables (no new compute; 5x-n rejected as scope-breaking). No scale → R1 reported mis-specified heuristic, not failed fix.

Verdict: RUN PASS = E0 green all arms + 3 route tables + deltas filed. Rival wins descriptively or not — recorded either way. Cost: one Kaggle CPU kernel (≈N timing, 0 GPU).
