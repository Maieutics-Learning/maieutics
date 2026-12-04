# F2M prereg v1.5 — Stage-1E serialization-fixed re-run (LICENSED by user order 2026-12-04 "Ok, lets go fix it. This is perfectly fine.")

Supersedes the v1.4 run (kernel 149605177, ERROR: tuple-keyed `confusion` dict killed every
`json.dump`; see `f2m-stage1D-note.md`). The v1.4 license covered exactly one run (spent).
This v1.5 fires ONLY on an explicit user order. One run: COMPLETE → file E1 + countersign.
ERROR → F2M closes (third terminal, no further runs).

Twin deltas vs Stage-1D kernel (science UNCHANGED — diets, es-scheme fix, arms, grid, seeds,
gates, hardening, telemetry all stand):
1. `NB['confusion']` keys stringified at construction (`str((true,pred))` keys).
2. Recursive `_clean` key-sanitizer fallback on EVERY dump (per-arm snapshots + final
   results.json), so no serialization regression can ever again take the evidence with it.

E0 gates re-confirmed in-kernel (standing rule). Kernel: `scratch/kaggle-f2m-stage1E.py`.
Prediction (filed pre-run): all green, COMPLETE, first E1 confusion/accuracy tables for
fivecond diets through the Monty pipeline.
