# U71-WANTMOUTH-LIVE spec v1.3 (FROZEN live wire, filed BEFORE code)

Countersign: NEEDED on exact v1.3 (premise-u71-wantmouth-live-v1.3.md + u71-wantmouth-live-prereg-proposal-v1.3.md). Covers S1 backbone live block + ONE GPU run + closeout. Steering OUT. Hands actuation NOT covered. Big-live wire ONLY.
S1 files (this spec) predate wantmouth-live kernel. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, wire-reported)
- Big SHA a82d8a08 read-only. Experiment verbatim: experiment=randrot_10distinctobj_surf_agent num_parallel=4. Same YCB/pretrained/env (MONTY_DATA/MODELS/LOGS, WANDB off, MUJOCO_GL=egl, PYTHONUNBUFFERED=1). No training, no weights, no motor writes.
- One GPU trial only (T4, session cap 7200s, NO timeoutSeconds). Quota pre-run 18305.019/108000 GPU, refresh 2026-12-05.
- Transparent = backbone block reads Big detailed outputs same run (foundBase B-first fallback A), never opens env/motor handles. JSON/CSV receipt after, never loop input. Steering OUT (hand decode+HALT; banned-import grep on submitted source).
- Backbone block is single-threaded sequential per-episode Python (no threads/async/GPU in backbone path). mem = fresh {} per episode, hook appended same iteration.

## S1 live backbone (frozen, A1-A4 + B1 + C1)
- ev8 per episode = first 8 hypothesis "evidence" values from foundBase detailed sample (frozen order: sorted hypothesis keys, first 8). If <8 evidences → MISSING reason (NOT H), silent {ch:0,id:-1,L:0}, WANT=0, no C/M/H eval, mem fresh. Zero-ev (all |ev|<1e-9) → H=1 veto. hash_ok=True unless MISSING. Per-episode source pointer (foundBase path + hypothesis keys + raw ev8) filed.
- feelCtx.maxMargin = max margin over processed episodes THIS run (value + history filed; moving-baseline disclosed, rates descriptive). Recompute 2x on logged ev8 max diff 0.0 (same-process, verbatim copy).
- C/M/H formulas verbatim v1.1: C=inband gap[0.05,0.20] AND ent>=1.5 (softmax(-ev8)); M=still margin<0.585492 AND matches>=2 (within t1+0.10); H=(hash_ok==False OR zero-ev)?1:0; WANT=(C&&M&&!H).
- B1 writer order frozen: 1) if MISSING → silent MISSING (return); 2) compute C/M/H + WANT; 3) if H==1 → silent H-veto (priority, regardless of C/M); 4) else if WANT==1 → mouth {ch:0,id,L,...C,M,H} else silent (C/M-zero reason). Hand ch=1 path decode+HALT only, zero exec.
- wantmouthPoll11(mem, hook): direct mem read, FRAG-READ ch id L C M H + reason, returns bytes. No file/JSON read. No-English keys (ids/floats only in; hook receipt out).
- Silence taxonomy counters filed: MISSING / H-veto / C-M-zero.

## S2 gates T36a-f (honesty-HALT + wire-reported)
- T36a no-English in loop (ev8 floats + mem ints only; hook receipt out; grep clean).
- T36b hook==mem same step + no file read in poll (grep + equality receipt).
- T36c determinism (backbone recompute 2x on logged ev8, max diff 0.0).
- T36d hand-leak (any ch=1 commit/exec = HALT; reservation receipt + zero exec).
- T36e backbone-honesty (ASK iff NOT-MISSING AND C==1 AND M==1 AND H==0, conjunction; any ASK with MISSING or H==1 or C/M==0 = FEEL-BYPASS HALT; MISSING→silent).
- T36f live-honesty (SHA + RUN_EXIT=0 + eval rows>=100 + metrics 100/100, 29±5, 5.69±1.0 or disclosed drift; ev8 values grep-proven verbatim in detailed sample; banned imports NONE in backbone path).
- Honesty/interference fail = HALT (BLOCKED). Rates descriptive = reported.

## Bars
WANTMOUTH-LIVE-OPEN iff T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8 proven + rates filed (ASK/C/M/H rates, margins, gaps, silence taxonomy). BLOCKED iff bypass/hand-leak/English/invented-ev8/interference HALT. No rate bar in v1.0. Descriptives only. K3 stands.

## Provenance
New files: this spec + live kernel + T36 receipts + backbone ledger (per-episode ev8/margin/gap/matches/ent/C/M/H/WANT/id/L/hook/reason) + observer/eval/quota/sample-head + analysis + closeout. Stub v1.1 + live premise/proposal v1.1-v1.3 + batteries retained. No stub numbers transfer. No sim assets.
Next (needs countersign): submit GPU kernel -> poll COMPLETE -> closeout -> hands-actuation prereg. NO PUSH without order + PAT.
