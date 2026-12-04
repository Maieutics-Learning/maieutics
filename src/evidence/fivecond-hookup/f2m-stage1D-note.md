# F2M Stage-1D (v1.4, re-licensed): kernel ERROR — crash SOLVED (own JSON bug, not infra)

Kernel: `/code/maieuticsai/fivecond-f2m-stage1d-fixed` (kernelId 149605177, CPU, enableInternet:true).
Status ERROR after ~16.5 min RUNNING, failureMessage empty. The v1.4 hardening (per-arm snapshots
+ VmRSS) worked as designed: the evidence survived and the cause is IDENTIFIED, not inferred.

## MEASURED (from session-output files: 3 arm snapshots + results.json, all partial mid-write)
- ES FIX VERIFIED: all 3 arms roster PASS (30 IDs: blip/stale/switch), census PASS (med=159.0),
  e1_complete PASS (n=60). train=30/test=60 splits green. The v1.3 es-scheme bug is fixed.
- E0 all green (op point: switch elev 0.2395). s1_arms PASS (all 3 arms ran to completion).
- All 3 arms then `_block` FAIL with the SAME caught exception:
  `TypeError: keys must be str, int, float, bool or None` in `json/encoder.py _iterencode_dict`.
- Culprit: `NB['confusion']=dict(Counter((true, pred) ...))` — TUPLE dict keys, which json
  cannot serialize. The per-arm snapshot `json.dump` raised on first contact with it (file left
  truncated at 1832/2661/3500 B); the final dump died the same way (4245 B). Kernel-level ERROR
  with empty message = uncaught TypeError at module scope after all compute finished.

## Correction to the Stage-1C closure note (owned misdiagnosis, filed here not hidden)
The 1C note attributed its identical death (mid-write truncation, empty failureMessage) to
"teardown segfault / OOM, undetermined". Stage-1D proves it was THIS SAME TypeError: 1C had
the identical confusion builder and a single end-of-run dump, i.e. the identical crash
signature. No Monty/torch instability was involved in EITHER death. The synthetic-arc
segfaults (mid-learn, torch warning, deterministic seed pattern) remain real and separate —
different regime, different signature, unaffected by this correction.

## Consequence
- No E1 confusion/accuracy numbers exist yet (the table never serialized once). Roster/census/
  completion gates are green and filed above; per-class accuracy awaits a run that can write.
- v1.5 (staged, UNLICENSED): confusion keys stringified at construction + recursive `_clean`
  key-sanitizer fallback on every dump (arm snapshots + final). Science unchanged. Needs an
  explicit user go (the v1.4 license covered exactly one run, which is spent).
