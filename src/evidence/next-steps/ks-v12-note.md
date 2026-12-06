# K-sweep + roster-shuffle — COMPLETE 62/64, FLAT (2026-12-06, pre-licensed)

Kernel: `big-monty-ksweep-shuffle-v12-cpu` (149957245, CPU, COMPLETE; v11 ERROR on teachW type, owned, fresh slug v12). 4 arms in one kernel: K4/K8/K16 + shuffle control (SH), same ctor/seeds/pipeline, recalibrated sets per arm.

## Numbers (all arms identical)
- K4 (16 roster): clean 1/12, chess 4/12, support -241.97
- K8 (20): clean 1/12, chess 4/12, support -241.92
- K16 (28): clean 1/12, chess 4/12, support -241.92
- SH (24, full label rotation): clean 1/12, chess 4/12, support -241.92
- Base 62/64 (2 known p0 cosmetics). qhat 148.7879 all arms (cal unchanged).

## Verdicts
- K-sweep FLAT: 4→8→12→16 exemplars, same 1/12. More random noise doesn't cover new random noise (expected — each exemplar distinct, no shared structure).
- Shuffle NULL: full content→label rotation, same 1/12. Kind-level readout is label-insensitive here (threshold noise, not learned content) — strengthens structural reading: the 1/12 is not learned clean knowledge.
- Pseudo-clean satisfied (again): K-arms + SH all agree.

Claim ceiling: computational demonstration. Cross-family + structured-clean remain (see controls-portback note + next).
