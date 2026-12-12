# F2M Stage-1C (real-dot-diets, ONE-RUN): kernel ERROR → F2M CLOSES TERMINALLY per commitment

Kernel: `/code/maieuticsai/fivecond-f2m-stage1c-realdot` (kernelId 149566377, CPU, enableInternet:true,
source `scratch/kaggle-f2m-stage1C.py`, 37.7 KB). Status ERROR (RUNNING ~9 min, then terminal;
failureMessage empty). This was the single licensed run (Amendment C + bridge ratification);
the binding commitment now executes: NO further F2M kernels, NO amendments, NO seed shopping.

Results file: `f2m-stage1C-results.json` (2536 B, promoted byte-exact from session output —
PARTIAL, truncated mid-write inside M1 S1-numbers; the checks section is complete, 24/24 checks
present; everything past M1's numbers block is missing). The truncation itself is evidence
(worker death during/just after json.dump — see below).

## MEASURED (checks section, complete in the partial file)
- clone / checkout / editable / monty_import: ok. dataset_load ok (90 trials: 25/25/25/15).
- E0 battery ALL GREEN: bright_varies sd=0.1663; nullT flat (M2/M3); gain moves h0 (dials-ON vs
  nulled); op_point elev_frac switch=0.2395 (reachable by construction) / blip=0.0035 /
  stale=0.0 / clean=0.0, collapse_fracs 0.12–0.20. Operating point KNOWN — the v1.2 failure mode
  (unreachable thresholds) did NOT recur.
- train_split FAIL n=10 (expected 30). test_split FAIL n=80 (expected 60).
- All 3 arms: lm_shape_weights PASS (grid 32/200); roster FAIL (10 switch-e* IDs only, all arms);
  census FAIL (med=168.0 nodes, all arms); e1_complete FAIL (n=80, all arms).
- s1_arms PASS (all 3 arms ran to completion). NO _block FAILs (no Python exceptions in any arm).

## Root cause 1 (owned design bug, caught by the kernel's own gates): es-scheme vs split collision
`_mkd` assigns learn-exemplar es as `_ci*1000+_k` (switch 0–9, blip 1000–1009, stale 2000–2009),
but the train/test split predicates on `es<1000` vs `es>=1000`. So train captured ONLY the 10
switch exemplars; the 20 blip/stale learn-exemplars fell into the test pool (tests=80: 20
learn-substrates + 45 familiar + 15 clean). Learn set wrong by construction (switch-only);
roster/census/e1 all off-design. The E1 science is VOID on this run regardless of status —
no per-class accuracy is claimable (the partial M1 numbers block in the file, acc_switch 1.0 /
acc others 0.0, is QUARANTINED: off-design learn set + truncated file → not evidence of anything).
My pre-fire structural check verified the *counts* (30/60 in the builder text) but never
reconciled the es *values* against the split predicate — owned miss, filed.

## Root cause 2 (pipeline): worker death at write-out, no traceback
All compute finished (3/3 arms, 30 learns... 10 effective + 240 infers, S1 export reached since
s1_arms is recorded PASS and M1 numbers were serializing). The process then died mid-flush of
results.json (2536 B stored, cut inside `"confusion": {`) with empty failureMessage — the same
traceless-death signature as the synthetic crash arc, here striking at teardown rather than
mid-learn. No segfault warning is visible in the accessible log window (8000-char wrapper cap;
bulk is pip noise + "less than max_nodes voxels" warnings). Whether OOM (census med 168 nodes ×
graphs + 240 routes with per-5th-message streams held in memory is the pressure candidate) or
torch-teardown segfault is UNDETERMINED from available evidence — and under the commitment it
does not matter: the run is spent.

## Verdict: F2M CLOSES TERMINALLY (binding)
1. The ONE licensed run errored → commitment executes. No re-fire (a fixed es-scheme would be
   another amendment: forbidden), no seed shopping, no further diagnosis kernels.
2. Monty-limitation finding (descriptive): tbp.monty 0.58.0's torch-sparse pipeline cannot be
   shepherded to a COMPLETE green E1 run inside a one-shot envelope on this substrate — the
   synthetic regime dies mid-learn (deterministic, seed/position-independent), the real-dot
   regime dies at write-out (this run). Bridge (11/11) stands as the positive control: learns
   and infers DO execute on real-dot; it is run-completion, not computation, that fails.
3. E1 descriptive science: NONE obtained (no valid learn set ever ran to a COMPLETE file).
   Nothing about fivecond diets, channel ablations, or Monty hookup mechanics is decided by
   this run. The W13/N/D1 results stand untouched.
4. Program impact: the "full Monty with sensors" terminus is NOT reached via this path. The
   full-run order's remaining deliverable is the composition report (written separately):
   W13a/b collapse, N null, D1 NO-GO, F2M terminal — the honest full-Monty record.

## Addendum 2026-12-04 (cause identified by Stage-1D — supersedes the attribution above)
The 'traceless worker death at write-out (teardown segfault / OOM, undetermined)' verdict above
is WRONG. Stage-1D's caught _block detail proves the identical death is a `TypeError: keys must
be str, int, float, bool or None` from tuple-keyed `confusion` dicts hitting json.dump — a
deterministic driver serialization bug in OUR code, not Monty's (see f2m-stage1D-note.md).
Stage-1C had the identical builder and single end-dump: same cause. The synthetic-arc segfaults
stay as filed (different regime/signature). Owned misdiagnosis, corrected on the record.
