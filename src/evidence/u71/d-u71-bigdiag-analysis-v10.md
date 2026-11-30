# Analysis — U71-BIGDIAG GPU kernel v2 (BIGDIAG-OPEN)

Live ref /code/maieuticsai/u71-bigdiag-gpu-v2 (kernelId 148282862), COMPLETE, T4 GPU. Spend 1192.37s (4133.287039 - 2940.918), cap <=7200s respected. Dead v1 (148272247, timeoutSeconds-7200 scheduler UNKNOWN, zero spend) abandoned, disclosed.

## Measured (observer JSON verbatim + CSV recount)
- SHA a82d8a08 ok, RUN_EXIT=0, nCsvs=1, nData=100, nCorrect=100/100 accOk=True
- stepsMean 29.00 stepsOk=True (24..34), rotMean 5.6867 rotOk=True (4.69..6.69)
- headerCols 38 (per-episode contract holds), detailCandidates=0 (no per-step detail files)
- T29a PASS / T29b PASS / T29c PASS (100/100 episodes + sample file exists, MISSING-tagged per spec) / T29d PASS (100/100 + 29 + 5.69 vs K2b 100/100 + 29 + 5.69, exact) / T29e PASS
- BIGDIAG-VERDICT BIGDIAG-OPEN

## Isolation note (battery thrust answered by construction)
Battery's convergent falsifier was Heisenbug latency (observer perturbs loop timing). Observer ran POST-HOC SEQUENTIAL (after sim COMPLETE, same process, log-tail + CSV copy only, no env/motor imports, no shared handles) — timing perturbation impossible by construction, stronger than concurrent sidecar in proposal. Metrics match K2b exactly (100/100, 29.00, 5.6867 vs 5.69), confirming zero drift.

## Reading
Big's loop works and is now measured: episode-level signals are rich (evidence, matches, location, prediction_error), per-step vectors are MISSING (detail 0). Littles cannot be ported blind — NEEDS list (u71-bigdiag-needs-v1.0.md) names the three exposures in dependency order (mouth-live evidence+hash -> want-live gap/ent+swap -> inspector-live stability). No thresholds moved, no ASK claimed on Big, no K3 flip.
