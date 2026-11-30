# Premise — U71-MOUTH-LIVE-DETAILED path-fix (v1.3, NOT licensed)

Status: v1.3 DRAFT, NOT licensed (needs battery → re-close → confirm → spec filed BEFORE code → countersign exact v1.3 → ONE GPU before compute). No compute, no driver edit, no Kaggle submit yet.
Depends on: v1.2 BLOCKED-OBSERVER (kernel 148437430 COMPLETE, RUN_EXIT=0, T32a PASS, T32b/c/d VOID, T32e PASS; quota 15325.055/108000 GPU refresh 2026-12-05); WHERE note; analysis v12; K3 stands.

## Project
Same hydra switch as v1.2 (proven: diff empty, source grep still False, DETAILED compose lines 191-194, RUN_EXIT=0), but look where the override writes. v1.2 observer searched `projects/monty_runs/...` (nCsvs 0/nData 0/detailCandidates 0) while `logging=detailed_info_evidence_eval_runs` sets `output_dir: projects/evidence_eval_runs/logs/...` (yaml line 189, run lines 3971/36132). v1.3 searches BOTH dirs, copies eval CSV + `detailed_run_stats*` from `evidence_eval_runs`, lists LOGS trees both, and calls `load_stats` on the evidence_eval_runs base (fallback monty_runs). No source edits. Steering OUT.

## Scope agreement
- Big SHA a82d8a08 read-only, ZERO source edits. `git diff` empty. Switch receipt = hydra compose + handler list (DETAILED present).
- Experiment verbatim + `logging=detailed_info_evidence_eval_runs`. ONE GPU T4 run, cap <=2h, no timeoutSeconds.
- Read-only hooks: dual-base search {monty_runs, evidence_eval_runs/logs}, per-step rows {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived} via `load_stats(..., load_detailed=True)` on evidence_eval_runs base + `**/detailed_run_stats*` walk both bases + LOGS tree both + file-bytes receipt + sample copy. Target >=1000 steps. Size guard + v1.3-narrow fallback `detailed_episodes_to_save=[first 40]` if cap hit (disclosed, separate prereg only if needed — not folded silently).
- Steering OUT (no motor writes, sensor moves, weight updates).

## Verified claims (numbers sacred)
- v1.2 VOID (not MISSING): RUN_EXIT=0, diff empty, grep False retained, DETAILED handlers present, nCsvs 0/nData 0/detailCandidates 0 all in wrong dir, hook honest 0 SILENT fabOk true. 9th-MISSING NOT licensed.
- Override output_dir: `src/tbp/monty/conf/logging/detailed_info_evidence_eval_runs.yaml` (`output_dir: .../projects/evidence_eval_runs/logs`); run.txt 189/3971/36132.
- Stub numbers do NOT transfer. Big per-episode FAR 0.66 descriptive only.

## Done / Next
Done: v1.3 drafts (this premise + proposal). Next: battery 10+4+2 → spec S1 filed BEFORE code → countersign exact v1.3 → ONE GPU submit → poll COMPLETE → EXPOSED-or-MISSING-or-BLOCKED closeout. NO compute until battery CLOSED + countersigned. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.3. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make an EXPOSED verdict uninterpretable (detailed rows Big never computed). <=150 words, numbered. No ELI5.
