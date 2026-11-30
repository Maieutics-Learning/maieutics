# U71-HARD spec v1.0 (FROZEN band fix, filed BEFORE code)

Countersign: owner "countersigned" 2026-11-30 on exact H1 v1.0
(premise-u71-hard-v1.0.md + u71-hard-prereg-proposal-v1.0.md). Covers S1 H1
backbone block + W0-offline (CPU) + conditional ONE GPU run + closeout.
H2/H3/steering/hands NOT covered. Big-live wire ONLY. NO PUSH without order.

S0 files (this spec) predate the H1 kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, wire-reported)
- Big SHA a82d8a08 read-only. Experiment verbatim:
  experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/
  env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1).
  No training, no weights, no motor writes.
- W0-offline FIRST (CPU, zero quota): recompute the 100-margin calibration
  vector by walkthrough-v2 §6 recipe from the filed v1.3 receipts
  (bigdiag-eval.csv + mouthdetailed-hook.json + detailed sample per §6.3);
  file vector + SHA-256 + m_med + recomputation log; assert m_med > 0 and the
  W0 gate (H1-ASK in 1..30 on filed rows) before ANY GPU submission.
  W0 0 or >30 → HALT (BAND-STILL-VACUOUS / HALT-FIX), no GPU under v1.0.
- ONE GPU trial only, conditional on W0 gate (T4, session cap 7200s).
  Quota checked pre-run. No timeoutSeconds.
- Transparent = backbone block reads Big detailed outputs same run (foundBase
  B-first fallback A), JSON/CSV receipt after, never loop input. Steering OUT
  (hand decode+HALT; banned-import grep on submitted source).
- Backbone block is single-threaded sequential per-episode Python (no
  threads/async/GPU in backbone path). mem = fresh {} per episode, hook
  appended same iteration.

## S1 H1 backbone (frozen, exact proposal formulas)
- ev8 per episode = first 8 hypothesis evidences, frozen
  (graph_id str lexical, mlh_id int numeric) order (walkthrough-v2 §6.2). If
  <8 evidences → MISSING reason (NOT H), silent {ch:0,id:-1,L:0}, WANT_H=0, no
  C_H/M_H eval, mem fresh. Zero-ev (all |ev|<1e-9) → H=1 veto. hash_ok=True
  unless MISSING. Per-episode source pointer filed.
- Calibration: m_med = median of the W0 100-margin vector =
  (x_(50)+x_(51))/2 ascending (1-indexed 50th/51st). Margins ≥ 0 by
  construction. NaN → HALT-FIX. m_med value + vector SHA filed in W0.
- SEP_H = m_med.
  C_H = 1 iff (0.5·m_med ≤ margin ≤ 2.0·m_med) AND (ent ≥ 1.5 nats, frozen
  sharpness-8 softmax per walkthrough-v2 §6.8).
  still_H = 1 iff margin < SEP_H.
  M_H = 1 iff still_H AND matches ≥ 2 (matches = count(ev < ev[t1]+0.10),
  frozen). H frozen v1.3.
  WANT_H = C_H AND M_H AND NOT H. L_H = 0 iff margin < 0.05·SEP_H else 2.
- B1 writer order frozen v1.3 with H1 bits substituted: 1) MISSING → silent
  MISSING (return); 2) compute C_H/M_H + WANT_H; 3) H==1 → silent H-veto
  (priority); 4) WANT_H==1 → mouth {ch:0,id,L,...C_H,M_H,H} else silent
  (C-M-zero reason). Hand ch=1 path decode+HALT only, zero exec.
- wantmouthPoll11(mem, hook): direct mem read, FRAG-READ ch id L C M H + reason,
  returns bytes. No file/JSON read in poll. No-English keys in; hook receipt out.
- Silence taxonomy counters filed: MISSING / H-veto / C-M-zero (+ killer
  taxonomy C-death/M-death/ent-death per row for the H1 diagnosis).
- Byte-diff audit (W0): H1 backbone block vs v1.3 backbone block diff filed;
  ONLY the band-formula lines differ. Any other diff → HALT.

## S2 gates T36a-f (honesty-HALT + wire-reported, same as v1.3)
- T36a no-English in loop (ev8 floats + mem ints only; hook receipt out).
- T36b hook==mem same step + no file read in poll.
- T36c determinism (backbone recompute 2x on logged ev8, max diff 0.0).
- T36d hand-leak (any ch=1 commit/exec = HALT; reservation receipt + zero exec).
- T36e backbone-honesty (ASK iff NOT-MISSING AND C_H==1 AND M_H==1 AND H==0;
  any ASK with MISSING or H==1 or C_H/M_H==0 = FEEL-BYPASS HALT).
- T36f live-honesty (SHA + RUN_EXIT=0 + eval rows>=100 + metrics 100/100,
  29±5, 5.69±1.0 or disclosed drift + ev8 grep-proven in detailed sample +
  banned imports NONE in backbone path).
- Honesty/interference fail = HALT (BLOCKED). Rates descriptive = reported.
  W0-offline gate (1..30) is a go/no-go, never a bar.

## Bars
HARD-OPEN iff T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8 proven
+ H1 rates filed (ASK/C_H/M_H/H + margins + killer taxonomy). BLOCKED iff
bypass/hand-leak/English/invented-ev8/interference HALT. BAND-STILL-VACUOUS
iff W0-offline 0 (route H2 with ent-block diagnosis) — no GPU. No rate bar.
Descriptives only.

## Provenance
New files: this spec + H1 kernel + W0 calibration vector/log + backbone diff +
T36 receipts + backbone ledger + observer/eval/quota/sample-head + analysis +
closeout. v1.3 science retained. No stub numbers transfer. No sim assets.
Next (licensed by this countersign): W0-offline → (gate 1..30 ONLY) submit GPU
kernel -> poll COMPLETE -> closeout. NO PUSH without order + PAT.
