# re3 umd13 (re-close)

VERDICT: STANDS

1. **Hardest Falsifier:** The discovery of `detailed_run_stats` files in the dual-base search that contain zero actual per-step row data (e.g., only header/metadata) or whose internal structure is incompatible with `load_stats(..., load_detailed=True)`, rendering the "Exposed" verdict uninterpretable as the target $\ge 1000$ steps were never physically computed/written by the engine, only "pointed to" by the logging override.
