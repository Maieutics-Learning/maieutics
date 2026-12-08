# S-install diagnostic probe mini-prereg v1.0 — PROPOSED (2026-12-08 logpush-continue order)

Status: LICENSED v1.1-as-patched (pre-review 2026-12-08: 1x single LICENSE-AS-PATCHED, adjudicated; ruling: fresh-eyes-logpush-v1-results.md). Fire still needs battery-countersign + sandbox/Phase7 + explicit fire order. Fire needs:
battery-countersign (install-gate) + explicit fire order (1 CPU kernel, same lane as sres-v11).
Spawn: sres-v11 note §Unresolved — U (unwrapped-sine 64..192, es3320) roster False,
so U 0/12 is install failure, not taught-but-not-resubstituted. W tested cleanly
(installed + held 12/12). Close-out rule: sres wave stands VOID (BATTERY-FAIL);
this probe fixes the install, makes NO wrap/structure claim.

## Why (one paragraph)
S-resub replicated the asymmetry (R 11/12 vs S 0/12, B2 PASS) but B1 FALSE:
U never installed (roster lacks clean es3320..3331), W installed AND resubstituted
(12/12, steep-slope wrap crossings did not hurt ramp). Numbers match STRUCTURE-LOSS
shape but the battery bars the claim. Hypotheses for U non-install (filed, not
decided): compressed-band low variance → few dots; merged exemplars; band too
self-similar. This probe measures install per arm (dots + roster-n + variance) and
tests ONE variance-matched band designed to install. Outcome is install-only;
wrap-vs-structure re-run needs a new version + new order.

## Design (surgery on kaggle-sresub-probe-v11.py; same ctor/seeds/pipeline/kill-switch/
E5-48/Stage-3; one variable: teach lists + bands; NO mechanism verdict in this version)
- Arms (same kernel, fail-closed disjoint windows, fresh es disjoint from 2000/2100/3300–3331):
  R (ramp es2000, reference), S (sine es2100, reference),
  U-old (unwrapped-sine 64..192, same RNG 20261235 / es3320 — install-failure control),
  U-matched (same sine rule, variance-matched band, e.g. 32..224 linear-rescaled to
  match R per-window variance ±20%, fresh seed es3340, disjoint windows),
  W (wrapped-ramp slope 23, es3330 — install-positive control).
- Per arm (12 windows each): dots per window (mean + range), roster inclusion
  (True/False per window), roster-n (count), per-window byte variance (mean),
  resub accuracy (descriptive only, NOT a mechanism claim here).
- Controls (same kernel): WITHHELD arm (0/72 expected — readout check);
  random-byte anchor (sets not indiscriminate); roster-inclusion gate per arm
  (taught ids present or BLOCKED).
- Battery: B1 install-report completeness (dots+roster-n+variance filed for all 5
  arms or VOID); B2 replication gate (R ≥ 10/12 AND S ≤ 2/12 — asymmetry must
  replicate or VOID); B3 WITHHELD silence (readout check). Any fail → VOID.

## Verdict rule
- INSTALL-FIXED = battery holds AND U-matched roster True (12/12 present) AND
  U-matched dots+verse within ±30% of R (pre-registered tolerance) — qualifies
  U-matched as the install-fixed band for a future wrap re-run (new version).
- INSTALL-STILL-BROKEN = battery holds but U-matched roster False or dots gap
  persists — filed with numbers, new band needed (new version, not a retry here).
- No WRAP-CONFOUNDED / STRUCTURE-LOSS claim follows either way (install-only
  version by construction).
- Replication gate is asymmetry-replication (R≥10 AND S≤2), not zero-proof vs
  1/12 anchor (sres constraint carried; CIs for every contrast).

## Doubt instruments
- Expectation: install-fixed 0.55 (variance-match is the obvious miss; dots are
  the cheapest install sensor we have).
- Pre-mortem: strongest — U-matched installs but resub still 0/12 (then the
  future wrap re-run is licensed but starts 0-1 against structure-loss); most
  likely — dots match but roster still False (merged exemplars, not variance —
  then the next band must vary exemplar separation, not amplitude).
- Nearest-failure: sres B1 (roster gate caught the install failure post-hoc) —
  this probe moves the gate pre-claim (install measured FIRST, mechanism later).
- What would prove this prereg wrong: U-old installs on recount (dots+roster
  present — then sres B1 was a roster-bug, not an install failure; VOID with
  lesson filed).

## Firewall / bars / cost
- Same lane as sres-v11 (CPU, timeout 7200, enableInternet only if repo lane;
  fail-closed disjoint; no ctor/seed/pipeline changes except teach lists/bands).
- Bar: PASS = results + note filed either way (dots+roster-n+variance+resub per
  arm + battery + verdict). Claim ceiling: install diagnostic, no mechanism,
  no relational/learner claim. Blocked-list untouched.
- Version-bound: v1.0 + sres-v11 baselines; new bands/code = new version + new order.

## Fresh-eyes pre-review single on this design
- CLOSED 2026-12-08: LICENSE-AS-PATCHED (hygiene/reporting only, zero design change). Ruling: fresh-eyes-logpush-v1-results.md. Run single LICENSE-AS-IS check → adjudicate ACCEPT/REJECT/PARTIAL →
  LICENSED-as-design. Fire NOT licensed (needs battery-countersign + fire order).

Execution: LICENSED-as-design v1.1. Fire NOT licensed (needs battery-countersign + sandbox/Phase7 + fire order).

## v1.0 -> v1.1 patch (2026-12-08, pre-review adjudication, no design change)
- WITHHELD arm named explicitly as the blank/zero-install control (reviewer missed it).
- Fire request must file per-window variance + dots + roster-n for all 5 arms (already required; made explicit that ±30% dots tolerance is checked against R measured, not assumed).
- CIs for every contrast (Newcombe) + replication-gate reading (not zero-proof) restated. Version-bound: v1.1.
