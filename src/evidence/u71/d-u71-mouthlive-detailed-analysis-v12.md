# MOUTH-LIVE-DETAILED v1.2 analysis

Verdict: MOUTH-LIVE-BLOCKED-OBSERVER (my path bug, disclosed; no science verdict).

- Kernel 148437430 COMPLETE, RUN_EXIT=0 (`kag/mouthdetailed-v12-run-hits.txt:36132`).
- T32a PASS: `git diff` empty + source grep still False (`graph_matching.py:425`) + compose shows DETAILED handlers (`DetailedGraphMatchingLogger` + `DetailedJSONHandler`, log lines 191-194) + SHA a82d8a08.
- T32b VOID: observer searched `projects/monty_runs/...` (nCsvs 0, nData 0) but the override writes `projects/evidence_eval_runs/logs/...` (yaml `output_dir`, run lines 189/3971/36132). CSV>=100 unproven in searched dir; sim output exists elsewhere unexamined.
- T32c VOID: detailed walk searched wrong dir (detailCandidates 0 in `monty_runs`); `evidence_eval_runs` tree never listed. MISSING (9th replicate) NOT licensed — wrong socket, not measured gap.
- T32d VOID: no-interference metrics unproven (acc/steps/rot unknown — eval CSV not copied); no writes by hooks proven (source has no habitat/mujoco/motor/weight-write imports, comment-only hits).
- T32e PASS: honesty green — hook reported 0 honestly, dry-run SILENT (`mouthdetailed-hook.json`: detailCandidates 0, liveAskDry 0, fabOk true). No fabrication.
- Spend +1840.232s (13484.823→15325.055/108000). Failure is mine (verbatim path carried while override moves output_dir). Next: v1.3 path-fix (search BOTH dirs + copy eval CSV + `detailed_run_stats*` from `evidence_eval_runs` + LOGS tree both), new prereg+battery+countersign. No verdicts moved. K3 stands.
