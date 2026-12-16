# Stage 1 v1.2.4 wave closeout — VERDICT: VOID (literal, twin-via-b3); substance: coverage PASS, ARI FAIL at every horizon

Ledger: `stage1-wave1-v124.json`; driver `stage1-driver-v1.2.4.js`
(frozen); countersign+fire: `stage1-v124-countersign.md`.
Two runs bit-identical (canonical rows+sensitivity+summary+bars hash
`75f65ae2`; walls 515/539ms; filed ledger = run 2). Seed-7 traces all
49 entries (48 moves + start) — item-12 erratum verified in the filed
ledger itself. Gated metrics reproduce wave 2 exactly (same core):
covMeans nav .820833 / nb .609375 / rand .479167 (twin identical),
ARI means nav .365189 / nb .368230 (twin identical).

## Gated bars at T* = 48 moves
- b1 coverage perm p = 9.5367431640625e-07 PASS (<.01)
- b2 signs nav>nb 20/20, nav>rand 20/20 PASS
- b3 ARI perm p = 0.5148086547851562 FAIL (≥.01)
- b4 seed-7 bit-identical PASS
- Rig: nb>rand 18/20 — resolved, no rig VOID.
- Twin: b1twin p identical, signs identical, b3twin p identical
  (0.5148...) — twin VOID trips ONLY because twin must pass b3, and
  b3 fails identically on G'. Metric is twin-invariant (proven);
  the VOID is the literal conjunctive rule, not a label artifact.
- Report-only ARI-vs-rand p = 0.417755126953125 (never gated).
- Literal verdict: VOID. Substance (pre-registered reading, same as
  wave-2 closeout): coverage half PASS clean; ARI-proxy half FAIL.
  Conjunctive claim NOT PASS. No reclassification post-hoc.

## Multi-horizon curve (item 11, report-only; moves, correct slices)
| Horizon | cov nav/nb/rand | nav>nb signs | cov perm p | ARI nav/nb | ARI perm p |
|---|---|---|---|---|---|
| 12 (starved) | .257291/.223958/.182292 | 15/20 | 0.0005645751953125 | .267987/.376255 | 0.8062896728515625 |
| 24 | .486458/.38125/.292708 | 19/20 | 1.9073486328125e-06 | .32431/.34489 | 0.5934619903564453 |
| 48 (gated) | .820833/.609375/.479167 | 20/20 | 9.5367431640625e-07 | .365189/.36823 | 0.5148086547851562 |
| 96 (ample) | .982292/.821875/.705208 | 20/20 | 9.5367431640625e-07 | .324489/.488417 | 0.9525012969970703 |
| 192 | 1/.934375/.859375 | 17/20 | 7.62939453125e-06 | .396489/.421536 | 0.6345500946044922 |
| 768 (saturation) | 1/.995833/.992708 | 3/20 | 0.125 | .396489/.452942 | 0.759735107421875 |

Reading (pre-written rule, item 11): coverage advantage holds at
every horizon 12–192 -> T* choice is NOT load-bearing for coverage
(calibration-circularity objection answered empirically for the
coverage half). At 768 everyone saturates (expected ceiling).
ARI mean favors nb at EVERY horizon and perm p never approaches
.01 -> the ARI-proxy failure is not a horizon artifact either; it
is a metric/claim failure across the whole curve.

## Disposition
- Stage 1 claim: coverage half PASS, ARI-proxy half FAIL, literal
  verdict VOID (twin-via-b3). Stage 1 is NOT PASS; Stage 2/B1 remain
  gated. No third same-spec retune: metric replacement is the parked
  v2 track (own prereg + countersign + fire order).
- v1.2.3 defective run (`stage1-v123-closeout.md`) remains the record
  of the slice bug; this run supersedes it as the valid measurement.
- Gemini legs remain owed (429 quota, 2026-12-16); post-fire
  diff-check recommended when quota recovers.
