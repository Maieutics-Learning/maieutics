# Archival bundle: src/evidence/u71/inspectorlive-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-uinspectorlive.md bytes=214 sha1=bfb6401ca7f9ef43487b95c9d2d7c4416a6a802f
# - dc2-uinspectorlive.md bytes=182 sha1=7e04183a20bcc2400de050fbc013ae75fe1d08c1
# - r1-uinspectorlive.md bytes=790 sha1=e94dc791677c1640cea06bd089f8045b88c9e518
# - r10-uinspectorlive.md bytes=472 sha1=fc3966d7a28aff9a21df472093d26a6f189d2a23
# - r2-uinspectorlive.md bytes=771 sha1=6f43ef3be555e48e3c7460d850c9e5269f97615c
# - r3-uinspectorlive.md bytes=506 sha1=06c00bde9d32fbfa1077f0e5e95e79ebc240d1cb
# - r4-uinspectorlive.md bytes=409 sha1=b3c495705ffba83d964549afca184823e6fff5cf
# - r5-uinspectorlive.md bytes=423 sha1=9947105d34863a4a5fb1645ee2dbce88a8982591
# - r6-uinspectorlive.md bytes=474 sha1=47b58d921cc2313f05999332df8c70b75994b8e5
# - r7-uinspectorlive.md bytes=662 sha1=8022a3c2fe65cab6c8cf1645426c70378393c7bb
# - r8-uinspectorlive.md bytes=768 sha1=95fc95556719e1b0cec7536e1dfe1d524dcc26e8
# - r9-uinspectorlive.md bytes=643 sha1=f6ba25d964c9b343e8bf4401aea683a568fd5591
# - re1-uinspectorlive.md bytes=299 sha1=8ea021d897444b077a93b8161e7d0112c49f5651
# - re2-uinspectorlive.md bytes=211 sha1=c76c9ddbf4e528a29929f7bd55ae4c43d79d276a
# - re3-uinspectorlive.md bytes=277 sha1=63e30350946f7b832015d3d5f18d689daf5a2caf
# - re4-uinspectorlive.md bytes=207 sha1=1f45ba6c632ab6991295281dfd98c4249917e3cb
# Count: 16

@@@BEGIN FILE dc1-uinspectorlive.md bytes=214 sha1=bfb6401ca7f9ef43487b95c9d2d7c4416a6a802f @@@
# dc 1 (verbatim)

1. Verdict: STANDS.
2. Hardest falsifier: A non-zero delta between the `INSPECTOR-LIVE-TRACE` rows and the source `Big` CSV rows (Trace Row $\neq$ CSV Row), triggering an immediate honesty-HALT.
@@@END FILE dc1-uinspectorlive.md @@@

@@@BEGIN FILE dc2-uinspectorlive.md bytes=182 sha1=7e04183a20bcc2400de050fbc013ae75fe1d08c1 @@@
# dc 2 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A non-zero delta between the `INSPECTOR-LIVE-TRACE` row count/values and the source Big CSV rows (Honesty-HALT trigger).
@@@END FILE dc2-uinspectorlive.md @@@

@@@BEGIN FILE r1-uinspectorlive.md bytes=790 sha1=e94dc791677c1640cea06bd089f8045b88c9e518 @@@
# r 1 (verbatim)

1. **Verdict:** STANDS. 
The proposal maintains a strict read-only boundary, adheres to the T26-method (trace == CSV), and correctly isolates the "Big Monty" environment from synthetic perturbations by utilizing natural across-episode variation. The firewall between stub-side references and live GPU execution is well-defined.

2. **Hardest Falsifier:** A non-deterministic trace generation where `trace_rows` (calculated via inspector) diverge from the source `CSV_rows` (recorded by the environment) despite identical inputs. If the inspector logic introduces any floating-point drift or row-index mismatch—rendering the `hook == trace` check false—the honesty-HALT triggers, making the stability trace uninterpretable as a faithful representation of the live run.
@@@END FILE r1-uinspectorlive.md @@@

@@@BEGIN FILE r10-uinspectorlive.md bytes=472 sha1=fc3966d7a28aff9a21df472093d26a6f189d2a23 @@@
# r 10 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A discrepancy between the `INSPECTOR-LIVE-TRACE` rows and the source `Big CSV` rows. Because the inspector is strictly read-only and the T34e gate mandates a HALT if any trace row is not equal to a CSV row, any divergence proves the data was either invented or corrupted during introspection. This would render the stability trace uninterpretable as a "verbatim" record, triggering an immediate BLOCKED status.
@@@END FILE r10-uinspectorlive.md @@@

@@@BEGIN FILE r2-uinspectorlive.md bytes=771 sha1=6f43ef3be555e48e3c7460d850c9e5269f97615c @@@
# r 2 (verbatim)

1. **Verdict:** STANDS. The proposal establishes a rigorous, read-only extraction pipeline with a hard-coded honesty gate (T34e) and clear boundary conditions (no motor API, no weights, T4 GPU cap). The shift from synthetic swaps to natural across-episode variation correctly mitigates Heisenbug risks for v1.0.

2. **Hardest Falsifier:** A non-deterministic trace generation where the inspector logic introduces off-by-one errors or floating-point drift during the aggregation of `detected_location/rotation/scale` relative to the source Big CSV. If the trace rows diverge from the CSV rows—even by a negligible epsilon—T34e triggers a HALT, rendering the verdict "BLOCKED" rather than "COMPLETE," thus making any stability claims uninterpretable.
@@@END FILE r2-uinspectorlive.md @@@

@@@BEGIN FILE r3-uinspectorlive.md bytes=506 sha1=06c00bde9d32fbfa1077f0e5e95e79ebc240d1cb @@@
# r 3 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A non-deterministic logging artifact or asynchronous write in the Big Monty environment that causes the inspector's read-only trace to deviate from the primary CSV output by a single row or value. If `trace_rows != csv_rows` (per T34e), the honesty-HALT triggers, rendering the stability trace uninterpretable as it fails the "no-invention" requirement, regardless of whether the divergence was an actual data error or a benign telemetry glitch.
@@@END FILE r3-uinspectorlive.md @@@

@@@BEGIN FILE r4-uinspectorlive.md bytes=409 sha1=b3c495705ffba83d964549afca184823e6fff5cf @@@
# r 4 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A "ghost-row" discrepancy where the `INSPECTOR-LIVE-TRACE` contains data points (e.g., a 101st episode or a modified rotation-error value) not present in the original Big CSV, triggering the T34e honesty-HALT. If trace rows diverge from CSV rows, the integrity of the read-only constraint is voided, rendering the stability verdict uninterpretable.
@@@END FILE r4-uinspectorlive.md @@@

@@@BEGIN FILE r5-uinspectorlive.md bytes=423 sha1=9947105d34863a4a5fb1645ee2dbce88a8982591 @@@
# r 5 (verbatim)

1. Verdict: STANDS.
2. Hardest Falsifier: A mismatch between the `INSPECTOR-LIVE-TRACE` rows and the source `Big CSV` rows (T34e Honesty-HALT). If a single row in the trace is synthesized or modified relative to the read-only CSV, the integrity of the "read-only" claim is voided, rendering the stability trace an invention rather than an observation. Any divergence triggers an immediate BLOCKED status.
@@@END FILE r5-uinspectorlive.md @@@

@@@BEGIN FILE r6-uinspectorlive.md bytes=474 sha1=47b58d921cc2313f05999332df8c70b75994b8e5 @@@
# r 6 (verbatim)

1. Verdict: STANDS.
2. Falsifier: A non-zero delta between the `INSPECTOR-LIVE-TRACE` rows and the source `Big CSV` rows. If the inspector reports any value (location, rotation, scale, or step count) not explicitly present in the verbatim CSV, the honesty-HALT triggers, rendering the trace an invention rather than an observation. This divergence makes the verdict uninterpretable as it violates the read-only constraint and the T26-method (hook==trace).
@@@END FILE r6-uinspectorlive.md @@@

@@@BEGIN FILE r7-uinspectorlive.md bytes=662 sha1=8022a3c2fe65cab6c8cf1645426c70378393c7bb @@@
# r 7 (verbatim)

1. **Verdict:** STANDS. The protocol enforces strict read-only introspection and honesty-HALT gates (T34e), ensuring the inspector acts as a transparent mirror of the Big Monty CSV without introducing synthetic perturbations or motor interference.

2. **Hardest Falsifier:** A non-deterministic logging failure or pointer-aliasing bug in the trace-code that causes the `INSPECTOR-LIVE-TRACE` rows to diverge from the source `Big CSV` rows. If the trace reports values not present in the original CSV, the honesty-HALT is triggered, rendering the verdict "BLOCKED" and the stability trace uninterpretable as a factual representation of the run.
@@@END FILE r7-uinspectorlive.md @@@

@@@BEGIN FILE r8-uinspectorlive.md bytes=768 sha1=95fc95556719e1b0cec7536e1dfe1d524dcc26e8 @@@
# r 8 (verbatim)

1. **Verdict:** STANDS. 
The proposal is logically sound: it maintains a read-only boundary, utilizes natural variation instead of risky synthetic swaps to avoid Heisenbugs, and implements a strict honesty-HALT (T34e) to prevent data fabrication. The "Steering OUT" constraint is verifiable via grep, ensuring no motor interference.

2. **Hardest Falsifier:** A discrepancy between the `INSPECTOR-LIVE-TRACE` rows and the source `Big CSV` rows. If a single trace value differs from the raw CSV output, the "honesty-HALT" triggers, rendering the stability trace uninterpretable and the entire run invalid. This effectively tests whether the inspector is a transparent observer or an active (and potentially corrupting) participant in the environment.
@@@END FILE r8-uinspectorlive.md @@@

@@@BEGIN FILE r9-uinspectorlive.md bytes=643 sha1=f6ba25d964c9b343e8bf4401aea683a568fd5591 @@@
# r 9 (verbatim)

1. **Verdict:** STANDS. The proposal establishes a rigorous read-only boundary, replaces the synthetic swap with natural across-episode variation to avoid Heisenbugs, and implements a binary honesty-HALT (T34e) that prevents invented data.

2. **Hardest Falsifier:** A discrepancy where `trace_row[i] != csv_row[i]` for any episode $i \in [0, 99]$. Because the inspector is read-only and the environment is verbatim, any divergence between the trace output and the raw CSV logs indicates either an unstable hook or an invented metric, rendering the stability trace uninterpretable and triggering an immediate BLOCKED status.
@@@END FILE r9-uinspectorlive.md @@@

@@@BEGIN FILE re1-uinspectorlive.md bytes=299 sha1=8ea021d897444b077a93b8161e7d0112c49f5651 @@@
# re 1 (verbatim)

1. Verdict: STANDS.

2. Hardest Falsifier: A non-zero count of `trace_rows` not matching `csv_rows` (Row-Level Divergence), which would trigger T34e honesty-HALT and render the stability trace an "invented" artifact rather than a read-only reflection of the Big Monty experiment.
@@@END FILE re1-uinspectorlive.md @@@

@@@BEGIN FILE re2-uinspectorlive.md bytes=211 sha1=c76c9ddbf4e528a29929f7bd55ae4c43d79d276a @@@
# re 2 (verbatim)

1. VERDICT: STANDS.

2. FALSIFIER: A non-zero count of trace rows that cannot be mapped 1:1 to the raw Big CSV rows via grep/hash, indicating invented data or an unstable extraction pipeline.
@@@END FILE re2-uinspectorlive.md @@@

@@@BEGIN FILE re3-uinspectorlive.md bytes=277 sha1=63e30350946f7b832015d3d5f18d689daf5a2caf @@@
# re 3 (verbatim)

1. VERDICT: STANDS.

2. FALSIFIER: Any single row in the `INSPECTOR-LIVE-TRACE` output that cannot be mapped 1:1 to a corresponding row in the Big Monty `results.csv` (i.e., the inspector reports a state or metric that the environment did not actually log).
@@@END FILE re3-uinspectorlive.md @@@

@@@BEGIN FILE re4-uinspectorlive.md bytes=207 sha1=1f45ba6c632ab6991295281dfd98c4249917e3cb @@@
# re 4 (verbatim)

1. STANDS.
2. Hardest falsifier: Any discrepancy between the `INSPECTOR-LIVE-TRACE` rows and the original Big CSV rows (row-level inequality), which would trigger the `T34e` honesty-HALT.
@@@END FILE re4-uinspectorlive.md @@@
