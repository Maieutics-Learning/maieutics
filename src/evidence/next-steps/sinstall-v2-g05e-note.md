# S-install v2 g05e note (gate 0.05, timeout 14400) — INFRA-KILLED, no science verdict

Kernel: maieuticsai/big-monty-sinstall-v2-g05e-cpu (150443478, v1, fresh slug, CPU,
enableInternet, timeoutSeconds=14400). Source: src/tools/kernels/kaggle-sinstall-v2-g05.py
(133097B, in-page fetch byte-equal, parens balanced, _SPARSE_GATE=0.05).

Course: RUNNING ~4h with zero execution output (empty log, no files), then
CANCEL_ACKNOWLEDGED at the 14400s session expiry. Fifth confirmation of the queue
pattern (g10/g05 pair, b-pair, g10c, g10d at 7200s; g05e at 14400s): heavy ~55-min
pipelines cannot get an execution slot; the session clock (queue wait included) kills
them. g10e survived at ~2.5-3h under the same window — slot luck, not a regime change.

Verdict: NONE (no results, nothing to probe or review). The 0.05 end of the gate curve
(R>=10 replication? S-resub? U recovery?) is unmeasured. Options: re-fire at 14400+
(cheap, no quota burn without execution), alt-account fire (kaggle2-6 in vault),
slim v2-only kernel (minutes, fits any slot — new version), or read 0.05 off the
0.50->0.10 trend (0/12 -> 12/12 install, discrimination weakening) without running.

Pool total: 15 submissions.
