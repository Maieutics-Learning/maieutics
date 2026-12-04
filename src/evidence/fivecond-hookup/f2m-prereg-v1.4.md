# F2M prereg v1.4 — Stage-1C fixed re-run (re-licensed by user order 2026-12-04 "Yes please")

Supersedes the v1.3/Amendment-C run (kernel 149566377, ERROR: owned es-scheme bug + traceless
worker death at write-out; see `f2m-stage1C-note.md`). The v1.3 commitment barred amendments;
this v1.4 exists SOLELY because the user explicitly re-licensed a fixed retry. One run only:
COMPLETE → file E1 + countersign. ERROR → F2M closes (second terminal, no further runs).

Twin deltas vs the Stage-1C kernel (science UNCHANGED — diets, arms M1/M2/M3, grid 32/200,
learn seeds 5101+ai, infer seeds, E0/E1 gates, novel gated per s11):
1. ES-SCHEME FIX (the owned bug): learn-exemplar es was `_ci*1000+_k` (blip/stale LEX es≥1000
   fell into the `es>=1000` test pool → train=10 switch-only). Now `_ci*10+_k` (switch 0–9,
   blip 10–19, stale 20–29; familiar ≥10000, clean ≥20000 unchanged). Split predicates
   (`es<1000` train / `es>=1000` test) unchanged → train 30 / tests 60 by construction.
2. WRITE-HARDENING (anti evidence-loss): per-arm snapshot files (`results-arm-<TAG>.json`,
   flush+fsync) written as each arm completes; final `results.json` with flush+fsync; `DONE`
   sentinel file on clean exit. A teardown death can no longer take all evidence with it.
3. VmRSS TELEMETRY (non-gating, into `numbers`): RSS sampled after each arm + pre-dump, to
   distinguish OOM trajectory from sudden teardown segfault if it dies again. No new gates.

E0 gates re-confirmed in-kernel (standing rule). Kernel: `scratch/kaggle-f2m-stage1D.py`.
