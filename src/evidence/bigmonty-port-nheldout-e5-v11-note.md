# E5 v1.1 run note — VOID on builder plan-bugs (2026-12-06), all three owned

Kernel: `big-monty-e5-calibration-v11-cpu` → COMPLETE, 47 checks, 5 fails. Infra fully green (clone, checkout v0.58.0, pip, killswitch `5df603eb…`, learn 12, E0/S0/dials, determinism 50x — new Chennai bytes + new es bases all working).

## The three bugs (all in the v1.1 surgery, none in the prereg)
1. `_wwiki` listed 16 windows (`[6,7,8,9]+range(28,40)`) instead of 12 → `e5_fresh_48` ran 52 exams. FAILs: `e5_window_plan`, `e5_fresh_48`.
2. `e5_readout` kept the template's `==60` instead of 48 → FAIL (cosmetic, count wrong, data complete).
3. Kind threshold moved to `>=628` emptied the base-suite late bucket → `p0_wilson`/`p0_newcombe_gap` CIs None → FAILs (descriptive stats only).

## Descriptive signal (NOT counted — plan violated, gate void)
`e5_gate`: clean_abst = 1.0, chess_covered = 4/24, met = false. Same shape as N3 (coverage collapse, silence everywhere). Filed as observation only; v1.2 decides.

## Disposition
VOID for the gate. Fixed in v1.2 (wwiki 12 via `range(28,36)`, readout 48, threshold back to `>=120`): `src/tools/kernels/kaggle-nheldout-e5-v12.py` (79,625 B). Same license, same prereg intent — mechanical bugfix, no new science.
