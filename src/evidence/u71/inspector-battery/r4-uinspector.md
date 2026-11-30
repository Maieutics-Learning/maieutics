# Inspector v1.0 barrage r4

1. Verdict: STANDS.
2. Falsifier: The "Post-Hoc Ghost." If the `do()` interventions trigger label flips but the `T26a` hook logs show the trace was generated *after* the intervention (via a separate rendering pass) rather than *during* the loop's decision gate, the verdict is theater. Specifically: if `T26d` (intervention-causality) is satisfied but `T26a` (loop-wrote-it) fails a timestamp/sequence audit, the INSPECTOR-OPEN verdict is uninterpretable as it proves the UI can change a label without the loop ever seeing the evidence change.
