# Mid-gate 0.25 mini-prereg v1.1 — PROPOSED (2026-12-10, design only, licenses NOTHING)

Status: PROPOSED v1.1. NOT licensed. Supersedes v1.0 (v1.0 thin single + content gap now closed by fresh-eyes v2 + Gemini 02, but fire bar raised, not lowered). Fire needs ALL FOUR, in order: (P0) wrap-filter control PASS as filed below + battery-countersign + explicit per-kernel fire order + policy waiver (see Conflict). Version-bound: no v1.0 approval covers this v1.1. Silence = no fire.

## Question (unchanged)
Does the S-install gate curve interpolate monotonically across 0.50 → 0.25 → 0.10 → 0.05, or is there a knee? g50 (0.50) and g10e (0.10) and g05i (0.05) are CLOSED; 0.25 is the unfilled interpolation point. Expected value is LOW (curve shape is already determined by three points); the honest motive is curve-completeness, stated openly.

## P0 pre-condition (new, adopted from fresh-eyes v2 + Gemini 02 — reads-only, zero Kaggle)
Before any 0.25 kernel may be built, run a wrap-filter control on FILED ledgers only (no new trains):
- Strip %256 wrap-corrupted dots (wraps==dots proof filed in sinstall-diagnosis) from S/U traces and recompute historical R-rates for g50/g10e/g05i.
- Pass criterion to unlock fire-eligibility (not a fire license): report only — does the R 11-12→7→6/12 trajectory survive filtering, shrink, or invert? File the table. If filtering inverts the ordering, 0.25 is withdrawn (no waiver can revive it).
- Cost: in-worker reads-only, zero pool submissions. Needs its own one-line order to run, but no battery-countersign (diagnostic, not a claim).

## Design (surgery on src/tools/kernels/kaggle-sinstall-v2-g05.py, 133097B verified)
- ONE change: _SPARSE_GATE = 0.25. Same ctor/seeds/pipeline/kill-switch/E5-48/Stage-3/XF/rel battery, same U-matched + rampflat + sine arms. Fresh slug, title-only, CPU, enableInternet, timeout 21600 (g05h proved 0.05 needs >4h; 0.25 costs the same class).
- Non-severable joint gate (Gemini 01 Q3 + hardened per v2): the run is scored on S/U install AND R-retention AND P0/E0 battery in ONE pass. If R drops below 10/12 at any point, verdict = VOID = hard-fail (not "fixed with caveats", not a soft note). Tuning the gate on S/U alone is the exact failure mode the secondary named; this prereg forbids it by construction.
- Wrap-artifact hygiene: the 0.25 kernel (if ever fired) must log wrap-flagged dots separately so the joint R>=10/12 score can be recomputed with and without wrap-corrupted evaluations. No post-hoc threshold moves.

## Verdict rule (descriptive, frozen)
- P0 table filed + R >= 10/12 held + U installs: SUPPORTS-monotone (fills the curve point).
- R < 10/12: VOID under the inherited battery bar (same as g05i), curve stays as-filed. VOID is terminal for this point, not a re-tune license.
- No claim above tier earned regardless of outcome. Post-review + probe + countersign owed at close, same as g10e/g05i.

## Conflict (disclosed, blocks fire until waived)
- Pipeline policy §5 (T1-fail stops the pipeline: no T1–T4 spend) argues this probe should not fire at all: the temporal architecture failed upstream, so gate-tuning is hyperparameter hunting on a dead architecture.
- Gemini 01 Q3 + Gemini 02 + fresh-eyes v2 (3x REJECT-as-fire-now) independently return NOT-WORTH-IT / KILL-as-fire-now on this exact probe for the same reason + wrap-corrupted baseline risk (false-monotone via over-sensitivity).
- Therefore fire additionally requires an explicit policy waiver from the user IN the fire order (one line suffices) PLUS P0 PASS PLUS battery-countersign, or this prereg is withdrawn. Silence = no fire.

## Cost / infra
- P0: ~minutes in-worker, zero Kaggle. 0.25 kernel (if ever licensed): ~4h CPU on primary (queue-starvation risk owned: g10d/g05e precedent; 21600 window). Pool: +1 submission only on fire. Zero GPU (CPU wheels, no machineShape).

## Deliberation record (why v1.1 is "a good place before running")
- v1.0 thin single (5x bare ACCEPT) → superseded.
- Fresh-eyes v2 3x sealed REJECT-as-fire-now (verbatim in midgate-025-fresh-eyes-v2-3x-results.md) → adjudicated: agree-with-Conflict, adopt wrap-filter + hard-fail wording, reject arch-pivot/re-open-closed-gates as out-of-scope.
- Gemini 02 (9/10, false-monotone risk, KILL-as-fire-now unless wrap pre-filter, instead = wrap-filter control) → adopted as P0.
- Net: the question stays open, the bar to run it is now explicit and higher, and the next step costs zero compute. No fire licensed.
