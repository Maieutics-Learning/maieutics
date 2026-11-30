# r6 umd13 (fresh, contextless)

VERDICT: STANDS

1. **Logic**: The shift from a single-base search (`monty_runs`) to a dual-base search including `evidence_eval_runs/logs` directly addresses the v1.2 "VOID" failure (where the switch worked but the observer looked in the wrong directory). The "Steering OUT" constraint is maintained via read-only hooks and zero source edits.

2. **Falsifier**: The "Ghost-Log" scenario. If `detailed_run_stats*` files exist in `evidence_eval_runs` but contain only header rows or zeros—meaning the `logging` override was accepted by Hydra but the underlying simulation engine failed to populate the detailed buffers—an "EXPOSED" verdict based on file existence alone would be uninterpretable. The requirement for $\ge 1000$ steps with derived margins is the necessary guard against this.
