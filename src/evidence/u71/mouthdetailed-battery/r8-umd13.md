# r8 umd13 (fresh, contextless)

VERDICT: STANDS

1. **Logic:** The shift from `monty_runs` to `evidence_eval_runs/logs` directly addresses the v1.2 VOID status. By implementing a dual-base search and requiring a `git diff` empty receipt, the proposal ensures the observer is finally aligned with the actual write-path of the `detailed_info_evidence_eval_runs` override.

2. **Falsifier:** The "Detailed-Ghost" scenario. If the `detailed_run_stats*` files are found but contain only header rows or zeros—despite the `RUN_EXIT=0` and `DETAILED` handler presence—it proves the Hydra switch was registered but the actual data-collection logic in the underlying source (which you cannot edit) is decoupled from the logging config. In this case, an EXPOSED verdict would be uninterpretable because the "detailed" rows were never actually computed by the engine, rendering the hook a success on a null set.
