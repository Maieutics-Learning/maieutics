# U71-MOUTH-LIVE-DETAILED spec v1.2 (FROZEN, filed BEFORE code)

Countersign: owner "Countersigned" on exact v1.2 (premise-u71-mouthlive-v1.2.md + u71-mouthlive-prereg-proposal-v1.2.md). Covers S1 hydra override + ONE GPU run (T4, cap <=2h, no timeoutSeconds) + closeout. Steering OUT.
S1 files (this spec) predate detailed kernel v2. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, never science-gated on success)
- Big repo SHA a82d8a08 read-only, ZERO source edits. `git diff --stat` must be empty; `grep -rn 'has_detailed_logger = '` still False in source (proves no edit). Runtime switch is hydra compose: `logging=detailed_info_evidence_eval_runs` (config: DetailedGraphMatchingLogger + BasicCSVStatsHandler + DetailedJSONHandler). Compose log + handler list (DETAILED present) is the switch receipt.
- Experiment bytes verbatim K2b/BIGDIAG/ON/OFF/mouth-live: `experiment=randrot_10distinctobj_surf_agent num_parallel=4` + `logging=detailed_info_evidence_eval_runs`. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from hooks.
- One GPU trial only (T4 NvidiaTeslaT4, session cap 7200s, NO timeoutSeconds param). Quota pre-run 13484.823/108000 GPU, refresh 2026-12-05.
- Transparent = hydra override + hooks read Big outputs same run, never open env/motor handles. Steering OUT (no motor API in hook path — grep proves).

## S1 hydra override + hook schema (frozen)
- Config receipt: `git diff --stat` empty + source grep False retained + `hydra.compose(logging=detailed_info_evidence_eval_runs)` log shows DETAILED handlers + `init_monty_data_loggers` handler list contains Detailed (logged).
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols).
- Per-step detailed attempt: `load_stats(..., load_detailed=True)` on same LOGS dir + detailed JSON walk (`**/detailed_run_stats*` + `**/*detailed*.json` + `**/detailed_stats*` + buffer stats) + LOGS tree listing + file-bytes receipt + sample copy; each sampled step {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived}. Target >=1000 steps. Size guard: if artifact cap hit, file bytes + first-40-episode sample, v1.3 narrows to `detailed_episodes_to_save=[first 40]`. MISSING with reason = measured gap, not HALT.
- Frag dry-run OFFLINE on logged rows only (mouthWrite→pollMem ids-only, hook proof, JSON receipt-only). If per-step MISSING, dry-run ASK 0 SILENT (never invented).
- Retention: RUNFILE + CSV copy + detailed JSON copy + LOGS listing + compose log + empty-diff log + hook JSON retained. RNG filed, no new seeds.

## S2 gates T32g (honesty-HALT + success-reported)
- T32a config receipt + SHA+import ok (rev-parse == SHA, import tbp.monty ok, diff empty, DETAILED in compose).
- T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows + detailed attempt logged).
- T32c hook attempt logged (sample file exists; MISSING allowed with reason — success reported as EXPOSED vs MISSING, never BLOCKED on MISSING).
- T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK must be 0 SILENT).
- T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). MISSING = reported (EXPOSED vs MISSING).

## Bars (absolute, filed here)
MOUTH-LIVE-DETAILED-EXPOSED iff detailed JSON exists + >=1000 per-step rows with T32a/b/d/e green + frag dry-run ids-only proven. MOUTH-LIVE-MISSING iff config receipt + attempt complete with MISSING reason + dry-run SILENT proven (honesty green). BLOCKED iff any honesty/interference HALT. Descriptives: availability rate, margin histogram on exposed steps (offline FEEL, no ASK), latency/rows, detailed bytes. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + detailed kernel v2 + T32g receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub transfer. No sim assets. K2b/BIGDIAG/ON/OFF/mouth-live bytes verbatim + hydra override only.
Next (covered by this countersign): submit GPU kernel → poll COMPLETE → closeout. NO PUSH without order + PAT.
