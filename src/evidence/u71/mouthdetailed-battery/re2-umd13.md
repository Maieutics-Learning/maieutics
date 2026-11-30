# re2 umd13 (re-close)

VERDICT: STANDS

1. **Falsifier**: The "Detailed-Data-Vacuum" scenario. If the dual-base search (`projects/evidence_eval_runs/logs` AND `projects/monty_runs`) returns `nCsvs 0 / nData 0` despite `RUN_EXIT=0`, it proves that while the Hydra switch (DETAILED) was active, the actual logging backend failed to commit bytes to disk or wrote to a third, undisclosed path. In this case, an EXPOSED verdict would be uninterpretable because the "detailed rows" would have to be fabricated (HALT) or the observer failed again (BLOCKED). Since the proposal mandates a file-bytes receipt and a sample copy from the *found* base, any claim of EXPOSED without a verifiable file path and byte-count in those specific directories is a falsification.
