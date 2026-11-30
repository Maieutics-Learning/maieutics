# MOUTH-LIVE-DETAILED v1.1 analysis

Verdict: MOUTH-LIVE-MISSING

- Kernel 148431461 COMPLETE, RUN_EXIT=0, 100/100, steps 29.00, rot 5.686673, 38 cols (observer filed).
- Patch receipt: graph_matching.py:425 False->True, git diff 1 file 1 insertion 1 deletion, SED_EXIT=0
- Hook: detailCandidates 0, fabOk true, dry-run SILENT.
- Reason: Flag flip applied and verified (grep True>=1) yet detailed_run_stats.json absent (detailCandidates 0, 8th MISSING replicate). EvidenceGraphLM inherits GraphLM init (no own flag), so True reached LM, but writer gated elsewhere (logging_utils only reads detailed_run_stats.json; writer is experiment-level, not LM flag alone). Next: find writer of detailed_run_stats.json + experiment logging config, patch that.
