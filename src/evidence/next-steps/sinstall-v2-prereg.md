# S-install detector-fix probe prereg v2.0 — PROPOSED (2026-12-08 user order "figure out what is wrong and then continue")

Status: PROPOSED v2.0. Fire needs pre-review + battery addendum + explicit fire order
(this order covers the order once pre-review/battery file; pool open, 1 CPU kernel).
Spawn: v1.x CLOSED STILL-BROKEN (diagnosis: sinstall-diagnosis.md — sparse gate
|Δrq|≥100·B0 blind to smooth sine; S baseline rode on %256 minima-wrap artifacts;
variance irrelevant). Close-out rule: v1.x stands (filed numbers unchanged); v2.0
repairs the detector and re-earns install.

## Why (one paragraph)
The v1 probe proved the band is not the variable: 0 dots in both bands, variance
matched, roster false both. The gate is the variable: train+infer share one
nullBright/nullThresh sparse stream whose only open channel needs consecutive raw
jumps no smooth signal makes. V2.0 turns the one knob that matters (gate 0.50 →
candidate thresholds) and re-gates the entire pipeline in the same kernel — if the
fix breaks P0/E0, the battery says so and the fix is priced, not hidden.

## Design (Kaggle CPU kernel, surgery on kaggle-sinstall-v11.py)
- Reproduce arm (in-pipeline confirmation): dots/roster on orig-sine-teach (expect
  ~12–20 dots/window clustered at minima = wrap artifacts), U_old (0), U_matched (0)
  with gate 0.50. Must reproduce filed numbers or VOID (diagnosis wrong).
- Fix arms (install-only, 12 windows each, disjoint fail-closed): gate 0.10 ×
  (orig-sine, U_old, U_matched) + gate 0.05 × U_matched (sensitivity slope; overrun
  risk priced by graph-size/P0 gates). Same seeds/RNG as v1.2 (es3320/3330/3340),
  same bands — ONLY the gate varies.
- Re-gate: full P0/E0 battery runs under EACH candidate gate (kernel already does);
  P0 cosmetics pair may shift — filed, not patched. Graph-size guard: max 20000,
  wall-clock filed; any OOM/timeout = arm VOID (fix too expensive, filed).
- Metrics: dots/window per arm, roster True/False n=12, resub descriptive on fixed
  arm (U_matched 0.10-gate, 12 obs runs — mechanism still not claimed, install only),
  P0/E0 pass table per gate,Delta dots/door per threshold step.
- Calibration arm (pre-review patch): no-wrap LINEAR ramp (slope 7, same family as
  baseRamp, wrap-free by construction, 12 windows, gate 0.10 only) — separates "sine
  fixed" from "everything installs". If it installs too, the gate is lax (decided by
  the null-discrimination battery, filed).

## Verdict rule
- FIXED = reproduce arm matches filed numbers AND some gate gives U_matched roster
  True 12/12 + dots>0 AND P0/E0 hold under that gate (cosmetics pair excepted as
  filed). Qualifies that gate+band for a future wrap re-run (new version).
- STILL-BROKEN = no gate installs U_matched with P0/E0 holding (filed with the
  breakage: which gates failed install vs which failed P0/E0).
- VOID = reproduce arm misses filed numbers (diagnosis wrong — back to code reading,
  no retry here) OR any battery B1–B3 fails OR overlap fail-closed fires.
- Claim ceiling: install diagnostic + gate repair; no mechanism/relational/learner
  claim (weak_license none, as v1.x).

## Doubt instruments
- Expectation: gate 0.10 installs all sine bands (0.65), P0/E0 hold except dot-count
  shifts (0.7). Priced risk: dense graphs slow infer past timeout (then 0.05 arm
  VOIDs on cost — filed, and 0.10 stands or falls on its own numbers).
- Pre-mortem: strongest — 0.10 installs everything INCLUDING nulls (gate too lax,
  WITHHELD/null discrimination dies → the fix trades blindness for deafness; the
  B3/silence battery decides); most likely — 0.10 works, 0.05 OOMs (filed split).
- What would prove this prereg wrong: reproduce arm matches AND 0.10 installs
  U_matched with P0/E0 holding twice running (then the fix is real and v2.0
  under-claimed by calling it a probe).

## Firewall / bars / cost
- Blocked (9)/(10)/(11) untouched; no policy/sensor/memory-write teeth; one CPU
  kernel, same timeout 7200. New gate values = new version (this one); new bands or
  threshold schedules = newer version + new order.
- Bar: PASS = results + note filed either way (dots + roster + resub + P0/E0 per
  gate + battery + verdict). Version-bound: v2.0 (detector-fix lane).

## Fresh-eyes pre-review single on this design
- CLOSED 2026-12-08: LICENSE-AS-PATCHED (add linear-ramp-no-wrap calibration arm at
  0.10 gate; reviewer's covariance/replication/math points REJECTED with reason —
  same-seeds is the control, threshold math recomputed ~13 at 0.10 which sine steps
  cross, reproduce arm anchors identity; B0-shift experiment rejected as
  normalization-breaking). Ruling: fresh-eyes-sinstall-v2-pre-v1-results.md.
  Execution: LICENSED-as-patched v2.0. Fire covered by user order "continue with the
  new stuff" (pool open, 1 CPU kernel).
