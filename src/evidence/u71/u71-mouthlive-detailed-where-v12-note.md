# Where detailed_run_stats.json comes from (code walk, a82d8a08)

Found by reading the repo (no GPU spent):

1. Writer: `DetailedJSONHandler` in `src/tbp/monty/frameworks/loggers/monty_handlers.py:63` (`log_level()="DETAILED"`). `report_episode` appends each episode to `<output_dir>/detailed_run_stats.json` (or per-episode files). Reader: `logging_utils.load_stats(..., load_detailed=True)` reads that same file (`logging-utils-a82d8a08.py:66`).

2. Logger: `DetailedGraphMatchingLogger` in `src/tbp/monty/frameworks/loggers/graph_matching_loggers.py:522` fills `self.data["DETAILED"][episode]` with per-LM `buffer.locations/features/displacements/stats` + per-SM + motor (lines 572-607). Per-step evidences/locations only land in `buffer.stats` if `lm.has_detailed_logger=True` (`evidence_lm:386,845-846`, `_add_detailed_stats` at `:1366` saves evidences/possible_locations/possible_rotations/symmetry).

3. Switch: `MontyExperiment.init_monty_data_loggers` in `src/tbp/monty/frameworks/experiments/monty_experiment.py:334-354` sets `lm.has_detailed_logger=True` iff ANY handler `log_level()=="DETAILED"` (lines 342-351), then assigns to all LMs (353-354). `EvidenceGraphLM` has no own flag init (grep: only `__init__` at :232, flag uses inherited `GraphLM`), so it follows this switch.

4. Why v1.1 still MISSING: our sed flipped `graph_matching.py:425` False→True (verified in log), but `run.py` then called `init_monty_data_loggers` which OVERWROTE it to False because the run used `logging=basic_warning_wandb_monty_runs` (from `randrot_10distinctobj_surf_agent.yaml:13`, BASIC only, no DETAILED handler). Sed before run cannot survive runtime overwrite. Correct tap is hydra override, not sed.

5. Correct v1.2: run verbatim experiment + `logging=detailed_info_evidence_eval_runs` (config at `src/tbp/monty/conf/logging/detailed_info_evidence_eval_runs.yaml`: `DetailedGraphMatchingLogger` + `BasicCSVStatsHandler` + `DetailedJSONHandler`). This sets flag True at runtime AND writes the JSON. Proven by `detailed_logging_config_test.py` (compose `logging=detailed_info_evidence_eval_runs`, run 1 episode, JSON created).

Risk: 100 episodes x ~29 steps detailed JSON size unknown (locations+features+displacements+evidences per step). Mitigation in v1.2: keep `detailed_save_per_episode=False` (single JSONL) but walk `detailed_run_stats*` + copy sample + file size receipt; if artifact cap hit, v1.3 narrows to `detailed_episodes_to_save=[first 40]` (>=1000 steps) via handler args override.

No verdicts moved. K3 stands.
