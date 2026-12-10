# Mid-gate 0.25 mini-prereg v1.0 — PROPOSED (2026-12-10, design only, licenses NOTHING)

Status: PROPOSED v1.0. NOT licensed. Fire needs ALL THREE: battery-countersign +
explicit per-kernel fire order + policy waiver (see Conflict below). Version-bound:
no v1.0 approval covers any amended v1.1+.

## Question
Does the S-install gate curve interpolate monotonically across 0.50 → 0.25 → 0.10 → 0.05,
or is there a knee? g50 (0.50) and g10e (0.10) and g05i (0.05) are CLOSED; 0.25 is the
unfilled interpolation point. Expected value is LOW (curve shape is already determined
by three points); the honest motive is curve-completeness, stated openly.

## Design (surgery on src/tools/kernels/kaggle-sinstall-v2-g05.py, 133097B verified)
- ONE change: _SPARSE_GATE = 0.25. Same ctor/seeds/pipeline/kill-switch/E5-48/Stage-3/XF/rel
  battery, same U-matched + rampflat + sine arms. Fresh slug, title-only, CPU,
  enableInternet, timeout 21600 (g05h proved 0.05 needs >4h; 0.25 costs the same class).
- Non-severable joint gate (adopted from Gemini secondary review 01 Q3): the run is scored
  on S/U install AND R-retention AND P0/E0 battery in ONE pass. If R drops below 10/12 at
  any point, verdict = VOID (not "fixed with caveats"). Tuning the gate on S/U alone is
  the exact failure mode the secondary named; this prereg forbids it by construction.

## Verdict rule (descriptive, frozen)
- R >= 10/12 held + U installs: SUPPORTS-monotone (fills the curve point).
- R < 10/12: VOID under the inherited battery bar (same as g05i), curve stays as-filed.
- No claim above tier earned regardless of outcome. Post-review + probe + countersign owed
  at close, same as g10e/g05i.

## Conflict (disclosed, blocks fire until waived)
- Pipeline policy §5 (T1-fail stops the pipeline: no T1–T4 spend) argues this probe should
  not fire at all: the temporal architecture failed upstream, so gate-tuning is
  hyperparameter hunting on a dead architecture.
- Gemini secondary review 01 Q3 independently returned NOT-WORTH-IT on this exact probe.
- Therefore fire additionally requires an explicit policy waiver from the user IN the fire
  order (one line suffices), or this prereg is withdrawn. Silence = no fire.

## Cost / infra
- ~4h CPU on primary (queue-starvation risk owned: g10d/g05e precedent; 21600 window).
  Pool: +1 submission on fire. Zero GPU (CPU wheels, no machineShape).
