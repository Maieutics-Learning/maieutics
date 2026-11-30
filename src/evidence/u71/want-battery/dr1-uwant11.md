# Want v1.1 delta dr1

1. **Verdict:** STANDS.
2. **Calibration Logic:** Pooled-gap calibration is honest provided $sd$ is derived from the aggregate distribution and not iteratively tuned against the 12-sample result. If the seeds $\ge 9300$ are truly a new stream, the 0.08–0.12 target is a blind-drop into the frozen 0.05–0.15 band.
3. **Generalization:** ASK $\ge 9/12$ remains generic. Because thresholds are frozen and the query construction is fixed prior to execution, a "hit" is a function of the gap's physical plausibility relative to the FEEL band, not a result of parameter tuning.
4. **Hardest Falsifier:** A "False-Want" (Clean/Sick triggering ASK). If the pooled-gap calibration is too tight or the $sd$ is underestimated, the noise floor may lift, causing clean/sick samples to migrate into the 0.05-0.15 band, violating the SILENT requirement for those cohorts.
