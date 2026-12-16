# Stage 1 closeout — waves 1-2 (2026-12-16): VOID / VOID, coverage PASS, ARI FAIL

Owner order 2026-12-16: countersign v1.2 + "go ahead and run it. Take a fresh
crack at it" (`stage1-v12-countersign.md`). Two waves filed; neither CHANGES
the other. Verdicts per prereg precedence (VOID > PASS/FAIL) as frozen in the
drivers. **Always read src/agents-augment.md first, every session.**

## Wave 1 — driver v1.2, T*=287 (`stage1-wave1.json`): VOID
- Rig VOID: nb>rand coverage 15 wins / 4 losses / 1 tie (<16/20).
- Twin VOID: twin coverage/signs identical to G, but ARI diverged under the
  v1.2 lowest-id LPA tie (navPrime ARI mean 0.390 vs nav 0.219).
- nav saturated the ceiling: 48/48 distinct on all 20 seeds
  (nav>nb 13/0/7, nav>rand 17 wins; b1 perm p=0.000122 PASS, b2 nav>nb FAIL,
  b3 ARI p=0.147 FAIL, b4 bit-identical PASS).
- Calibration: median rand cover M=574 (5 seeds 1001-1005), T*=floor(0.5M)=287.

## Wave 2 — driver v1.3 rig fix, T*=48 (`stage1-wave2.json`): VOID
Changes (prereg v1.3, filed before firing): T* = floor(0.5 x median NAV cover)
on fresh probe seeds 2001-2010 (median nav 97, median rand 564.5 -> T*=48);
LPA modal tie label-free (earliest origin first-arrival rank). Bars, arms,
graph, n, VOIDs byte-identical.
- Coverage: nav>nb 20/20, nav>rand 20/20, rig nb>rand 18/20 (rig RESOLVES);
  b1 perm p=9.54e-07 PASS; means nav 0.820833 / nb 0.609375 / rand 0.479167.
- Clustering proxy: b3 perm p=0.514809 FAIL; ARI means nav 0.365189 vs
  nb 0.368230 (no separation; nb fractionally higher).
- Twin: coverage identical; ARI now bit-identical means/p on G' (navPrime
  0.365189, nbPrime 0.368230) — metric label-invariance FIXED, proven.
  Twin still trips its VOID because twin must pass b1-b3 and b3 fails
  identically on G' (same failure replicated, not an artifact).
- b4 seed-7 bit-identical PASS. Verdict: VOID (twin), substance: coverage
  claim passes every coverage bar; ARI-proxy claim fails.

## Substance (split verdict, both ledgers stand)
- Map-guided exploration beats BOTH uniform random AND the non-backtracking
  local-memory trick on coverage, 20/20 paired seeds, exact p~1e-6, on the
  resolving v1.3 rig. That half of the claim is as strong as this bench gets.
- The disclosed ARI-on-LPA proxy does NOT show nav recovering planted clusters
  better than nb (wave1 p=0.147; wave2 p=0.515, means tied). The conjunctive
  claim as countersigned is therefore NOT PASS. Literal prereg verdict stands
  VOID (twin rule); reclassifying to FAIL post-hoc would move the frozen
  precedence — not done.
- No third same-day retune: dropping/replacing the ARI bar after seeing it
  fail would be a goalpost move. A direct planted-cluster coverage-evenness
  metric (no LPA) is the already-parked v2 metric track: new prereg +
  countersign + fire order required.

## Gate consequences
Stage 1 box rule: tie/fail -> navigation claim not established, neoRL parked
as mapping record. Stages 2-3 and B1 remain gated (Stage 0->1->2->3, no step
inherits approval; B1 gated on Stages 0-2 green). Nothing here licenses
Stage 2 compute. Files: stage1-calibration.json, stage1-calibration-v13.json,
stage1-driver-v1.2.js, stage1-driver-v1.3.js, stage1-wave1.json,
stage1-wave2.json, stage1-mini-prereg-v1.3.md, stage1-v12-countersign.md.
