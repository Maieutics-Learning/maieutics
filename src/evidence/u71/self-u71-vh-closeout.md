# U71-VH closeout — verdict HALT at R0 (2026-11-28, precountersigned v1.1 EXACT)

Execution: u71-vh-driver.js (filed), 60 member-regenerations (4x5-seed chunks, T10c-identical) + R0 gate.
Ledgers: src/evidence/u71/d-u71-vh-vh-c1..c4.json (regen rows filed).

## Gate trail
- T16b PASS (train 0..19 / held 20..39 / unfam 2000..2019, disjoint, artifact filed).
- T16c PASS (eval phase training-free, runtime grep).
- R0 FAIL: 60/60 rows mismatch vs filed F10 ledger (all seeds x members). HALT declared, no held evals run (gate order respected — no unverdictable numbers produced).

## Mechanism (diagnosed, not speculated)
- Sample (s0 m0): filed probe 0.9167/gap 0.17/ctx 0.9167 vs regen probe 0.91/gap 0.1967/ctx 0.91 — 13/22 shared fields differ. Training trajectory genuinely differs, not a comparison bug (key-order and ms excluded; onlyFiled=[ms], onlyRegen=[mce/meanConf/calBins/calTrace/meanEnt/hashes]).
- Cause: code drift since F10. F11 ST-forward repair (one-hot zoh) changed the training forward pass; F12 valid-ECE changed eval metrics. Filed F10 member weights were never persisted — only metrics — so regeneration under current code cannot reproduce them.
- Diagnostic (1-seed, disclosed, not a verdict input): pre-F11 forward revert (oh+q) under current code reproduces filed probe/ctx/usage/action but leaves 3 fields differing (gap 0.17->0.2034, ece, v4actionAcc) — consistent with F12 eval-metric drift on top. Confirms BOTH training drift (F11) and eval drift (F12); F10 is unrecoverable from filed artifacts.

## Ruling
R0 did its job: it caught that the thing VH was built to evaluate (filed F10 weights) no longer exists in reproducible form. Verdict HALT (R0), no vote verdict (neither GENERALIZES nor DEGRADES — the question was not asked, so it is not answered).

## Next (NOT licensed — needs owner order)
VH v1.2 direction: re-baseline — current-code vote as the new filed baseline (train evals under current code become the ledger of record), then held evals. New prereg version + battery + countersign required (precounsersign covered exact v1.1 only; a HALT override is not execution). Queued behind owner decision; DISTILL D0 shares the blocker (separate note).
