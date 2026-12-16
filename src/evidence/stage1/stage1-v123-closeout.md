# Stage 1 v1.2.3 wave closeout — VERDICT: VOID (driver slice bug; gated horizon ran 47 moves, not 48)

Ledger: `stage1-wave1-v123.json`; driver `stage1-driver-v1.2.3.js`
(frozen as fired); countersign+fire: `stage1-v123-countersign.md`.
Two full runs, canonical rows+sensitivity+summary+bars identical
(hash `eada834c` both runs); filed ledger = run 2 (wallMs 549; run 1
547). Deterministic — the defect below is in my sweep transform, not
in randomness.

## Defect (found post-run, diagnosed from filed ledger)
Gated traces were `trFull.slice(0, TSTAR)` = 48 entries = start node +
47 moves. The countersigned gate is 48 MOVES (49 entries), as in
v1.2/v1.3 drivers. Consequences:
- b4 seed-7 bit-identical FALSE on all 6 arms purely from the length
  mismatch (filed seed7trace lengths all 48; rerun traces 49; hashes
  in ledger `rerun` section).
- Gated metrics are at 47 moves, not 48. Therefore NO PASS/FAIL is
  entered from this run: the countersigned gate was not the gate run.
  Verdict recorded VOID (literal driver verdict also VOID via twin-b3).

## Numbers as run (47-move gated prefix — record, not a verdict basis)
- Coverage: nav>nb 20/20, nav>rand 20/20, rig nb>rand 18/20 (rig
  resolved). b1 perm p = 9.5367e-07 PASS. covMeans nav .814583 /
  nb .604167 / rand .46875 (twin identical — label-free confirmed).
- ARI: b3 p = 0.14451980590820312 FAIL (nav .382426 vs nb .309938;
  twin identical means/p — metric now twin-invariant, fails on G and
  G' alike). Report-only ARI-vs-rand p = 0.1960296630859375.
- Sensitivity (horizons shifted by the same one move: 11/23/47/95/191/
  767 moves): coverage advantage nav>nb at every horizon
  23–191 moves (signs 17–20/20, perm p ≤ 7.6e-06), saturation at 767
  (covMeans 1 / .995833 / .992708, signs 3/20, p=0.125). ARI never
  separates at ANY horizon (p 0.145–0.865; nav ARI mean ≤ nb at
  23/95/191/767). Substantive answer to the owner's multi-horizon
  question survives the off-by-one: coverage robust across horizons,
  ARI proxy separates nowhere.

## Disposition
- v1.2.3 run stands as a disclosed defective run (VOID). Not counted
  as the gated test; not hidden.
- Correction drafted as v1.2.4: prefix semantics = first (moves+1)
  entries including start; slice(0, TSTAR+1) / slice(0, hh+1).
  Requires fresh countersign + fire order (owner word), then refire
  (wall ~0.55s per run). Stage 2/B1 remain gated.
