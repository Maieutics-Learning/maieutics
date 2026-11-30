# U71-MOUTH-LIVE spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner blanket pre-countersign 2026-11-29 on exact v1.0 (premise-u71-mouthlive-v1.0.md + u71-mouthlive-prereg-proposal-v1.0.md). Covers S1 hooks + ONE GPU run (T4, cap <=2h) + dry-run + closeout. Steering OUT. Want-live/inspector-live NOT covered.
S1 files (this spec) predate mouthlive kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, never science-gated on success)
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only. Experiment bytes verbatim K2b/BIGDIAG/ON/OFF: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from hooks/dry-run.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds param). Quota pre-run 7573.142/108000 GPU, refresh 2026-12-05.
- Transparent = hooks read Big outputs same run, never open env/motor handles. JSON/CSV receipt after, never loop input. Steering OUT (no motor API in hook path — grep proves).

## S1 hook + dry-run schema (frozen)
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols).
- Per-step expose attempt (BEST-EFFORT, MISSING-tag allowed): (a) detailed-stats load attempt (load_detailed=True on same LOGS dir; fail with reason = measured gap); (b) LOGS tree walk (find .../monty_runs/... -type f, list detailed candidates); (c) RUNFILE evidence grep (grep -a -c 'highest_evidence|num_possible_matches|evidence_vector|hypothes' RUNFILE); (d) import-only API introspection (import tbp.monty WITHOUT running sim; pkgutil walk frameworks/models for classes containing 'Evidence' or 'Graph'; inspect.getmembers list attrs containing 'evidence|hypothes|graph' — read-only, no env/motor/weight instantiation; print-only). Target >=1000 steps; each sampled step {episode, step, lm_id, top1_id, top2_id, margin, evidence_vector|MISSING, graph_hash|MISSING}. MISSING with reason = measured gap, not HALT.
- Frag dry-run OFFLINE on logged rows only (mouthWrite->pollMem ids-only, hook proof, JSON receipt-only). If per-step MISSING, dry-run ASK 0 SILENT (never invented).
- Retention: RUNFILE + CSV copy + LOGS listing + detailed attempt log + introspection listing + hook JSON retained. RNG filed, no new seeds.

## S2 gates T32a-f (honesty-HALT + success-reported)
- T32a SHA+import ok (rev-parse == SHA, import tbp.monty ok).
- T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows).
- T32c hook attempt logged (sample file exists; MISSING allowed with reason — success reported as EXPOSED vs MISSING, never BLOCKED on MISSING).
- T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T32e honesty-HALT (any logged per-step id/vector not present in Big outputs = invented = HALT; if MISSING, dry-run ASK 0 SILENT).
- T32f frag dry-run report (ids-only, hook proof, no English — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). MISSING = reported (EXPOSED vs MISSING).

## Bars (absolute, filed here)
MOUTH-LIVE-EXPOSED iff per-step ids+margin+hash logged >=1000 steps with T32a/b/d/e green + frag dry-run ids-only proven. MOUTH-LIVE-MISSING iff hook attempt complete with MISSING reason + dry-run SILENT proven (honesty green). BLOCKED iff any honesty/interference HALT. Descriptives: availability rate, margin histogram on exposed steps (offline FEEL, no ASK), latency/rows. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + mouthlive kernel + T32 receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub transfer. No sim assets. K2b/BIGDIAG/ON/OFF bytes verbatim.
Next (covered by blanket): submit GPU kernel -> poll COMPLETE -> closeout -> then want-live drafts (same pipeline, no prompts). NO PUSH without order + PAT.
