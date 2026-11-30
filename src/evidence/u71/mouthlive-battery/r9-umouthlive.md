# Mouth-live barrage r9 (verbatim)

1. **Verdict:** STANDS. The constraints (read-only hooks, no motor/weight writes, T4 cap) are logically sound and the firewall prevents regression of K3/BIGDIAG.

2. **Hardest Falsifier:** A "phantom log" scenario where the hook captures indices from a cached or parallel buffer rather than the active inference pass. If the logged `top1_id` and `margin` are consistent with the model's weights but diverge from the actual live trajectory of the agent (verified via offline replay of the same seed), the `MOUTH-LIVE-EXPOSED` verdict becomes uninterpretable noise. The log would be "mathematically correct" but "temporally decoupled" from the live run.
