# U71-HARD spec v1.1 (FROZEN split-half calibration, filed BEFORE code)

Countersign: up-to-porting pre-countersign 2026-11-30, version-bound on exact H1 v1.1 (premise-u71-hard-v1.1.md + u71-hard-prereg-proposal-v1.1.md). Covers S1 H1 backbone block + W0 (CPU) + conditional ONE GPU run + closeout. v1.0 stays HALTED (W0 assumed 100 filed margins; only maxMargin filed). H2/H3/steering/hands NOT covered. Big-live wire ONLY. NO PUSH without order + PAT.

S0 files (this spec) predate the H1 kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, wire-reported)
- Big SHA a82d8a08 read-only. Experiment verbatim: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weights, no motor writes.
- W0 FIRST (CPU, zero quota): H1 backbone code block + backbone diff vs v1.3 (ONLY band-calibration lines differ; any other diff = HALT) + determinism recompute on walkthrough-v2 §6 logged ev8 (max diff 0.0) + banned-import grep + reservation receipt. NO calibration vector in W0 (v1.0 W0 1..30 gate is DEAD — its input never existed). W0 gate: code/diff/determinism/grep green, else HALT, no GPU under v1.1.
- ONE GPU trial only, conditional on W0 gate (T4, session cap 7200s). Quota checked pre-run. No timeoutSeconds.
- Transparent = backbone block reads Big detailed outputs same run (foundBase B-first fallback A), JSON/CSV receipt after, never loop input. Steering OUT (hand decode+HALT; banned-import grep on submitted source).
- Backbone block is single-threaded sequential per-episode Python (no threads/async/GPU in backbone path). mem = fresh {} per episode, hook appended same iteration.

## S1 H1 backbone (frozen, exact v1.1 split-half calibration; formulas UNCHANGED v1.0)
- ev8 per episode = first 8 hypothesis evidences, frozen (graph_id str lexical, mlh_id int numeric) order (walkthrough-v2 §6.2). If <8 evidences → MISSING reason (NOT H), silent {ch:0,id:-1,L:0}, WANT_H=0, no C_H/M_H eval, mem fresh. Zero-ev (all |ev|<1e-9) → H=1 veto. hash_ok=True unless MISSING. Per-episode source pointer filed.
- Split-half calibration (designated, frozen in-run): eps 0-49 are the calibration distribution. Backbone records per-episode margins for eps 0-49 and stays SILENT on all of them (reason CALIB — recorded, never ASK, so calibration rates cannot be mistaken for held-out rates). After ep 49, backbone freezes: m_med = median of the 50 calibration margins = (x_(25)+x_(26))/2 ascending (1-indexed 25th/26th). Assert m_med > 0 in-run else CALIB-DEGENERATE HALT (no held-out eval). SEP_H = m_med. m_med value + calibration vector SHA filed in-run in the hook receipt.
- Formulas UNCHANGED v1.0 (frozen): SEP_H = m_med. C_H = 1 iff (0.5·m_med ≤ margin ≤ 2.0·m_med) AND (ent ≥ 1.5 nats, frozen sharpness-8 softmax per walkthrough-v2 §6.8). still_H = 1 iff margin < SEP_H. M_H = 1 iff still_H AND matches ≥ 2 (matches = count(ev < ev[t1]+0.10), frozen). H frozen v1.3. WANT_H = C_H AND M_H AND NOT H. L_H = 0 iff margin < 0.05·SEP_H else 2.
- Held-out: eps 50-99 evaluated with frozen bands. Held-out episodes are unseen at freeze: no peeking (calibration SILENT guarantees it; hook receipt proves no ASK in eps 0-49).
- B1 writer order frozen v1.3 with H1 bits substituted: 1) MISSING → silent MISSING (return); 2) CALIB (ep < 50) → record margin, silent CALIB (return); 3) compute C_H/M_H + WANT_H; 4) H==1 → silent H-veto (priority); 5) WANT_H==1 → mouth {ch:0,id,L,...C_H,M_H,H} else silent (C-M-zero reason). Hand ch=1 path decode+HALT only, zero exec.
- wantmouthPoll11(mem, hook): direct mem read, FRAG-READ ch id L C M H + reason, returns bytes. No file/JSON read in poll. No-English keys in; hook receipt out.
- Silence taxonomy counters filed: MISSING / CALIB / H-veto / C-M-zero (+ killer taxonomy C-death/M-death/ent-death per row for the H1 diagnosis).
- Byte-diff audit (W0): H1 backbone block vs v1.3 backbone block diff filed; ONLY the band-calibration lines differ. Any other diff → HALT.

## S2 gates T36a-f (honesty-HALT + wire-reported, same as v1.3 + CALIB)
- T36a no-English in loop (ev8 floats + mem ints only; hook receipt out).
- T36b hook==mem same step + no file read in poll.
- T36c determinism (backbone recompute 2x on logged ev8, max diff 0.0).
- T36d hand-leak (any ch=1 commit/exec = HALT; reservation receipt + zero exec).
- T36e backbone-honesty (ASK iff ep ≥ 50 AND NOT-MISSING AND C_H==1 AND M_H==1 AND H==0; any ASK with ep < 50 (CALIB) or MISSING or H==1 or C_H/M_H==0 = FEEL-BYPASS HALT).
- T36f live-honesty (SHA + RUN_EXIT=0 + eval rows>=100 + metrics 100/100, 29±5, 5.69±1.0 or disclosed drift + ev8 grep-proven in detailed sample + banned imports NONE in backbone path).
- Honesty/interference fail = HALT (BLOCKED). Rates descriptive = reported. CALIB silence is a gate (any ASK in eps 0-49 = BYPASS HALT).

## Bars
HARD-OPEN iff T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8 proven + calibration frozen in-run (m_med > 0 filed) + H1 rates filed (CALIB counts + held-out ASK/C_H/M_H/H + margins + killer taxonomy). BLOCKED iff bypass/hand-leak/English/invented-ev8/interference/CALIB-ASK HALT. CALIB-DEGENERATE iff m_med ≤ 0 (no held-out eval, no GPU spend beyond the calibration eps — run halts in-run). No rate bar. Descriptives only.

## Provenance
New files: this spec + H1 kernel + W0 code/diff/determinism receipts + backbone ledger + observer/eval/quota/sample-head + analysis + closeout. v1.3 science retained. No stub numbers transfer. No sim assets.
Next (licensed by this countersign): W0 → (gate ONLY) submit GPU kernel -> poll COMPLETE -> closeout. NO PUSH without order + PAT.
