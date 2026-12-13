# Fresh-eyes W12 v1 single check (2026-12-04, this session)
Reviewer verdict: REJECT (small-n replication, CPU-bottleneck, selection bias, evmean w/o variance, census-1 insensitivity, missing shuffled baseline / cross-version / ablation scaling).
Adjudication (owner):
- Small-n ACCEPT as scope (bars descriptive, no acc pass/fail; census is deterministic geometry 12/12, not accuracy).
- CPU-interrupt artifact REJECT (reviewer error; voxel math deterministic; P0 determinism-50x proves).
- Selection-bias/O-perfect REJECT (misread; O is collapse control, predicted).
- evmean w/o variance ACCEPT (W12 files per-exam margins + per-kind medians + Wilson CIs on acc).
- Census-1 insensitivity PARTIAL (that IS the control).
- Shuffled baseline ACCEPT-queued (boundary 399/401 + phase sweep from R12 cover mechanism; W12 keeps grid-only isolation).
- Cross-version REJECT (v0.58.0 pinned by design).
- Ablation scaling ACCEPT (A/B/C IS the scaling ablation; monotonicity reported).
Round: 0 halts stand; proceed to build. Reviewer errors logged (3).
