# U71-MOUTH-LIVE-DETAILED spec v1.1 (FROZEN, filed BEFORE code)

Countersign: owner "Lets open it and turn the logger to true?" interpreted as countersign exact v1.1 (premise-u71-mouthlive-v1.1.md + u71-mouthlive-prereg-proposal-v1.1.md). Covers S1 flag flip + ONE GPU run (T4, cap <=2h) + closeout. Steering OUT.
S1 files (this spec) predate detailed kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, never science-gated on success)
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only except ONE flag flip: `has_detailed_logger=False` → `True` in `src/tbp/monty/frameworks/models/graph_matching.py:425` (and same base in Evidence path if present), sed-patched in-kernel after checkout before run. `git diff` logged, exactly 1-2 lines, no other source change — grep proves.
- Experiment bytes verbatim K2b/BIGDIAG/ON/OFF/mouth-live: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weight updates, no motor writes from hooks.
- One GPU trial only (T4 NvidiaTeslaT4, session cap 7200s, NO timeoutSeconds param). Quota pre-run 12006.152/108000 GPU, refresh 2026-12-05.
- Transparent = flag flip + hooks read Big outputs same run, never open env/motor handles. JSON/CSV receipt after, never loop input. Steering OUT (no motor API in hook path — grep proves).

## S1 flag flip + hook schema (frozen)
- Patch receipt: `sed -i 's/has_detailed_logger = False/has_detailed_logger = True/'` on both `graph_matching.py` + `learning_module.py` base if present; `git diff --stat + git diff` logged; `grep -rn has_detailed_logger` logged True count >=1.
- Per-episode rows: all bigdiag-eval.csv columns verbatim (38 cols).
- Per-step detailed attempt: `load_stats(..., load_detailed=True)` on same LOGS dir + detailed JSON walk (`**/*detailed*.json` + `**/detailed_stats*` + buffer stats) + LOGS tree listing; each sampled step {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived}. Target >=1000 steps. MISSING with reason = measured gap, not HALT.
- Frag dry-run OFFLINE on logged rows only (mouthWrite→pollMem ids-only, hook proof, JSON receipt-only). If per-step MISSING, dry-run ASK 0 SILENT (never invented).
- Retention: RUNFILE + CSV copy + detailed JSON copy + LOGS listing + patch diff + hook JSON retained. RNG filed, no new seeds.

## S2 gates T32d (honesty-HALT + success-reported)
- T32a patch receipt + SHA+import ok (rev-parse == SHA, import tbp.monty ok, grep True>=1).
- T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows + detailed attempt logged).
- T32c hook attempt logged (sample file exists; MISSING allowed with reason — success reported as EXPOSED vs MISSING, never BLOCKED on MISSING).
- T32d no-interference (hook never imports habitat/mujoco/motor/weight-write except flag flip — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift).
- T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK must be 0 SILENT).
- T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated).
- Honesty/interference fail = HALT (BLOCKED). MISSING = reported (EXPOSED vs MISSING).

## Bars (absolute, filed here)
MOUTH-LIVE-DETAILED-EXPOSED iff detailed JSON exists + >=1000 per-step rows with T32a/b/d/e green + frag dry-run ids-only proven. MOUTH-LIVE-MISSING iff flag flip + attempt complete with MISSING reason + dry-run SILENT proven (honesty green). BLOCKED iff any honesty/interference HALT. Descriptives: availability rate, margin histogram on exposed steps (offline FEEL, no ASK), latency/rows. No ASK/move of prior verdicts. K3 stands.

## Provenance
New files: this spec + detailed kernel + T32d receipts + GPU ledger + analysis + closeout under src/evidence/u71/. No stub transfer. No sim assets. K2b/BIGDIAG/ON/OFF/mouth-live bytes verbatim + 1 flag flip.
Next (covered by this countersign): submit GPU kernel → poll COMPLETE → closeout. NO PUSH without order + PAT.
