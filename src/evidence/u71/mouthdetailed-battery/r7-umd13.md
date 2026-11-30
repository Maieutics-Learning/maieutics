# r7 umd13 (fresh, contextless)

VERDICT: STANDS

1. **Logic**: The shift from `monty_runs` to `evidence_eval_runs/logs` directly addresses the v1.2 failure mode (wrong-base search) without modifying the read-only SHA. The dual-base fallback and `detailed_run_stats` walk are physically plausible given the Hydra override.
2. **Falsifier**: A successful `EXPOSED` verdict becomes uninterpretable if the recovered CSVs contain only "summary" aggregates (e.g., episode-level means) rather than the raw, per-step $\text{top1}/\text{top2}/\text{margin}$ tensors. If the `detailed_info_evidence_eval_runs` logger only persists final episode results, the "detailed" rows are conceptually empty despite the file existing. The requirement for $\ge 1000$ steps is the necessary guard here to ensure the data is actually granular and not just a collection of episode summaries.
