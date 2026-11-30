# U71-MOUTH-LIVE-DETAILED spec v1.3 (FROZEN, filed BEFORE code)

Countersign: owner "pre-countersigning everything until this is fixed" on exact v1.3 (premise-u71-mouthlive-v1.3.md + u71-mouthlive-prereg-proposal-v1.3.md + this spec). Covers S1 hydra override + ONE GPU run (T4, cap <=2h, no timeoutSeconds) + closeout. Steering OUT.
S1 files (this spec) predate detailed kernel v3. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, never science-gated on success)
- Big repo SHA a82d8a08 read-only, ZERO source edits. `git diff --stat` must be empty; `grep -rn 'has_detailed_logger = '` still False in source (proves no edit). Runtime switch is hydra compose: `logging=detailed_info_evidence_eval_runs` (config: DetailedGraphMatchingLogger + BasicCSVStatsHandler + DetailedJSONHandler). Compose log + handler list (DETAILED present) is the switch receipt.
- Experiment bytes verbatim K2b/BIGDIAG/ON/OFF/mouth-live: `experiment=randrot_10distinctobj_surf_agent num_parallel=4` + `logging=detailed_info_evidence_eval_runs`. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from hooks.
- One GPU trial only (T4 NvidiaTeslaT4, session cap 7200s, NO timeoutSeconds param, enableInternet true). Quota pre-run 15325.055/108000 GPU, refresh 2026-12-05.
- Transparent = hydra override + hooks read Big outputs same run, never open env/motor handles. Steering OUT (no motor API in hook path — grep proves).

## S1 hydra override + DUAL-BASE hook schema (frozen)
- Config receipt: `git diff --stat` empty + source grep False retained + `hydra.compose(logging=detailed_info_evidence_eval_runs)` log shows DETAILED handlers + `init_monty_data_loggers` handler list contains Detailed (logged).
- DUAL-BASE attempt (v1.2 fix): search BOTH `BASE_A=projects/monty_runs/randrot_10distinctobj_surf_agent` AND `BASE_B=projects/evidence_eval_runs/logs/randrot_10distinctobj_surf_agent` under $MONTY_LOGS. Log both base paths. `**/detailed_run_stats*` + `**/*detailed*.json` + `**/detailed_stats*` + buffer stats walks on BOTH bases + LOGS tree listings BOTH bases + file-bytes receipts.
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols) copied from whichever base holds >=100 data rows (FOUND base logged; fallback base logged).
- Per-step detailed attempt: `load_stats(..., load_detailed=True)` on BASE_B first (fallback BASE_A logged) + detailed JSON walk both bases + sample copy (`mouthdetailed-sample.json` from found base) + file-bytes receipt; each sampled step {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived}. Target >=1000 steps. Size guard: file bytes + first-40-episode sample if artifact cap hit (v1.3-narrow `detailed_episodes_to_save=[first 40]` disclosed, not folded silently).
- Frag dry-run OFFLINE on logged rows only (mouthWrite→pollMem ids-only on logged rows, JSON receipt-only). If per-step MISSING, dry-run ASK 0 SILENT (never invented).
- Retention: RUNFILE + CSV copy + detailed JSON copy + LOGS listings both + compose log + empty-diff log + dual-base attempt log + hook JSON retained. RNG filed, no new seeds.

## S2 gates T32h (honesty-HALT + success-reported)
- T32a config receipt + SHA/import ok (rev-parse == a82d8a08, import tbp.monty ok, diff empty, DETAILED in compose).
- T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows in FOUND base + dual-base attempt logged with both base paths).
- T32c hook attempt logged (sample file exists in found base; MISSING allowed with reason — success reported as EXPOSED vs MISSING, never BLOCKED on MISSING). Wrong-base-again = BLOCKED-OBSERVER (disclosed), not MISSING.
- T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK must be 0 SILENT).
- T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). MISSING = reported (EXPOSED vs MISSING).

## Bars (absolute, filed here)
MOUTH-LIVE-DETAILED-EXPOSED iff detailed JSON exists in FOUND base + >=1000 per-step rows with T32a/b/d/e green + frag dry-run ids-only proven. MOUTH-LIVE-MISSING iff dual-base attempt complete with MISSING reason filed, dry-run SILENT proven (honesty green). BLOCKED iff any honesty/interference HALT, or wrong-base-again with disclosed reason. Descriptives: found base path, availability rate, margin histogram on exposed steps (offline FEEL, no ASK), hook latency/rows, frag dry-run det, detailed bytes. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + detailed kernel v3 + T32h receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub transfer. No sim assets. K2b/BIGDIAG/ON/OFF/mouth-live bytes verbatim + hydra override only.
Next (covered by this countersign): submit GPU kernel → poll COMPLETE → closeout. NO PUSH without order + PAT.
