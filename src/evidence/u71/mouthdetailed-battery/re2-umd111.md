# re2 mouth-detailed v1.1 re-close

1. **Verdict: STANDS.** The transition from v1.0 (passive observation) to v1.1 (active flag-flip via `sed` patch) correctly identifies the causal bottleneck: the `has_detailed_logger` hard-coding. The proposal is surgically limited to a read-only state post-patch, maintaining the "steering OUT" requirement and preventing weight/motor contamination.

2. **Hardest Falsifier:** A "Ghost-Log" scenario. If the `_add_detailed_stats` function is called but relies on an upstream object (e.g., `self.detailed_buffer`) that is only instantiated if `has_detailed_logger=True` *during* `__init__`, flipping the flag in the source may not retroactively populate the buffers for the duration of the run, or may result in empty files despite a `True` flag. An `EXPOSED` verdict is uninterpretable if the resulting CSVs contain zeros or nulls for `evidences` despite the flag being `True`.
