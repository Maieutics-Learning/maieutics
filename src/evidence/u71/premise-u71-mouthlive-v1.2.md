# Premise — U71-MOUTH-LIVE-DETAILED hydra override (v1.2, NOT licensed)

Status: v1.2 DRAFT, NOT licensed (needs battery → re-close → confirm → spec filed BEFORE code → countersign exact v1.2 → ONE GPU before compute). No compute, no driver edit, no Kaggle submit yet.
Depends on: v1.1 MOUTH-LIVE-MISSING (kernel 148431461 COMPLETE, 100/100, 29.00, 5.686673, detailCandidates 0, 8th MISSING); WHERE note u71-mouthlive-detailed-where-v12-note.md; quota 13484.823/108000 GPU refresh 2026-12-05; K3 stands.

## Project
Turn on Big's own detailed diary with its own switch, then read it. v1.1 sed flipped `has_detailed_logger=False→True` in `graph_matching.py:425` (receipt logged) but `MontyExperiment.init_monty_data_loggers` (`monty_experiment.py:334-354`) overwrote it to False at runtime because the run used `logging=basic_warning_wandb_monty_runs` (BASIC, no DETAILED handler). v1.2 uses the proven hydra override `logging=detailed_info_evidence_eval_runs` (config: `DetailedGraphMatchingLogger` + `BasicCSVStatsHandler` + `DetailedJSONHandler`), no source edit. Writer is `DetailedJSONHandler` (`monty_handlers.py:63`, DETAILED) writing `detailed_run_stats.json`; filler is `DetailedGraphMatchingLogger` (`graph_matching_loggers.py:522`, buffer locations/features/displacements/stats + per-step evidences/locations/rotations/symmetry when flag True).

## Scope agreement
- Big SHA a82d8a08 read-only, ZERO source edits. `git diff` must be empty. Proof of runtime switch is hydra compose log + `init_monty_data_loggers` handler list (DETAILED present), not grep True.
- Experiment verbatim: `randrot_10distinctobj_surf_agent`, same YCB/pretrained/env. ONE GPU T4 run, cap <=2h, no timeoutSeconds.
- Read-only hooks after run: per-step rows {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived} via `load_stats(..., load_detailed=True)` + detailed JSON walk + LOGS listing. Target >=1000 steps (100 eps x ~29). Size unknown — receipt file bytes + sample copy; if cap hit, v1.3 narrows to `detailed_episodes_to_save=[first 40]`.
- Steering OUT (no motor writes, no sensor moves, no weight updates).

## Verified claims (numbers sacred)
- v1.1 MISSING: 100/100, 29.00, 5.686673, detailCandidates 0, fabOk true, dry-run SILENT (8th MISSING incl K2b/BIGDIAG/ON/OFF/mouth-live/want v1/v2).
- Config paths: `src/tbp/monty/conf/logging/detailed_info_evidence_eval_runs.yaml` exists; `detailed_logging_config_test.py` composes `logging=detailed_info_evidence_eval_runs`, runs 1 episode, JSON created.
- Stub numbers (W6/C8/SCALE/FAR) do NOT transfer. Big per-episode FAR 0.66 descriptive only.

## Done / Next
Done: v1.2 drafts (this premise + proposal). Next: battery 10+4+2 → spec S1 filed BEFORE code → countersign exact v1.2 → ONE GPU submit → poll COMPLETE → EXPOSED-or-MISSING closeout. NO compute until battery CLOSED + countersigned. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.2. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make an EXPOSED verdict uninterpretable (detailed rows Big never computed). <=150 words, numbered. No ELI5.
