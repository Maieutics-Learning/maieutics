# U71-WANTMOUTH-LIVE — plain-English + contextless walkthrough (v2, 2026-11-30)

Status: durable explainer + rebuild recipe for the live-wire run. Science frozen in spec v1.3; this file explains it, it does not change it. If this file and spec v1.3 conflict on substance, spec v1.3 wins. v2 patches walkthrough-v1 per fresh-eyes `fresh-eyes-u71-wantmouth-live-walkthrough-v1-results.md` (4/4 NEEDS-PATCH, all adopted: frozen order gloss, exact parser, receipt-gap scoping, log base).

**Always read src/agents-augment.md first, every session.**

## 0. One sentence

We gave Big Monty (the Thousand Brains Project model, git SHA `a82d8a087240d03723a64c981187ec5cee6d556e`) a read-only "mouth" that reports what it sees each episode, plus a tiny "want" rule that decides *whether* the mouth should speak — and on the first live run the rule honestly stayed silent 100/100 times because Big's numbers were far outside the stub's talk-range.

## 1. ELI5 (hard concepts only; mechanics stay plain)

You know basic programming, so code mechanics below are normal voice. ELI5 is only for the hard-AI bits:

- **Evidence (ev8).** Imagine Big looks at an object and writes down scores, one per guess ("how much does what I feel match guess #3?"). Low score = good match (less surprise). We take 8 scores per episode: the first 8 in FROZEN order = `(graph_id lexical string sort, mlh_id numeric sort)`. "Name order" in older glosses = graph_id. No cherry-picking; same tuple every run.
- **Entropy (ent, nats).** Turn the 8 scores into 8 slices of pie: `p[i] = exp(-(ev[i]-min(ev))*8) / sum`, then `ent = -sum(p*ln(p))` with NATURAL log (`math.log`, nats — NOT base-2 bits). If one slice owns the pie, ent near 0 = "very sure". If even, ent high = "torn". Talk-rule wants ent >= 1.5 nats. Big was always ≈0 nats, so this half never fired.
- **Margin / gap.** Best score minus second-best = margin (how far ahead is the winner?). Divide by the biggest margin seen *this run* (maxMargin) = gap (0-to-1 rescaling). Talk-rule wants gap in [0.05, 0.20] — "close race but not a tie". Big's maxMargin was 32.997763; its margins were nowhere near the stub's inband window.
- **C / M / H / WANT.** C = "curious?" (gap inband AND torn). M = "memory-tied?" (margin small AND at least 2 guesses close to winner). H = "sick?" (veto: zero evidence or hash broken). WANT = (C AND M) AND NOT H. Mouth speaks only if WANT = 1.
- **Hook == mem.** The mouth writes a one-line receipt (`FRAG-READ ch=0 id=...`) the same instant it decides. `hook == mem` means the receipt exactly matches the decision — no editing after the fact. 100/100 = every episode receipted (see section 4 for what backs this claim and what does NOT).
- **Determinism (det 2x).** Recompute the margins twice from the saved scores; max difference 0.0 = no randomness, no drift.
- **Honesty-HALT / bypass.** If the code ever spoke when the rule said "stay silent" (or spoke with missing/sick inputs), the run HALTs as BLOCKED. 0 bypass = it never cheated.
- **Hands reserved.** Channel 0 = mouth (report only). Channel 1 = hands (act on the world). Hands code exists but is forced to decode-then-HALT with zero execution. This run proves reporting without touching anything.

## 2. What ran, exactly

- Kernel: `/code/maieuticsai/u71-wantmouth-live-v1-wire`, kernelId `148486398`, version v1, status COMPLETE, `RUN_EXIT=0`.
- Code: `src/evidence/u71/kag/wantmouth-live-kernel-v1.py` (24393 bytes filed; dual-base v13 verbatim Big run + T36 backbone block, zero source edits to Big). Backbone block lines 233–397; Big run + observer + detailed expose lines 1–231 (unchanged v13 precedent).
- Big experiment (verbatim): `experiment=randrot_10distinctobj_surf_agent num_parallel=4`, `logging=detailed_info_evidence_eval_runs`, env `MONTY_DATA/MODELS/LOGS`, `WANDB_MODE=disabled`, `MUJOCO_GL=egl`, `PYTHONUNBUFFERED=1`.
- Quota: pre `18305.019` → post `19919.012` / `108000` GPU-seconds, spent `+1613.993`s, refresh `2026-12-05T00:00:00Z`. One T4 GPU trial, cap 2h.
- Big result (observer verbatim): 100 eval rows, 100/100 correct, stepsMean 29.00 (bar 29±5), rotMean 5.686673 (bar 5.69±1.0). Found base: `$MONTY_LOGS/projects/evidence_eval_runs/logs/randrot_10distinctobj_surf_agent` (BASE_B; BASE_A `monty_runs/...` had 0 CSVs). 1 eval CSV copied to `bigdiag-eval.csv`. Detail candidates 2 (hook file).
- Backbone detail: `detailed_run_stats.json` 1877286698 bytes this run (v13 filed 1877286801 bytes; −103 bytes run variation, disclosed — same 100-episode structure). Stream scan: bytes=1877286698, episodes=100, triples=3710 (~37/ep). Rows=100, missing=0.
- Per-episode ev8 (FROZEN): first 8 hypothesis evidences sorted by `(graph_id str lexical, mlh_id int numeric)`. Spec phrase "sorted hypothesis keys" MEANS this tuple — there is no other order. If <8 evidences → MISSING (silent, reason MISSING, NOT H, no C/M/H eval). If all |ev|<1e-9 → H=1 veto. hash_ok=True unless MISSING.
- feelCtx.maxMargin = max margin over processed episodes THIS run = 32.997763 over 100 eps (value + history filed; moving baseline, rates descriptive by design).
- Wire verdict (stdout verbatim): `WANTMOUTH-LIVE-VERDICT missing=0 hveto=0 cmzero=100 ask=0 hook=100/100 det=True bypass=0 honest=True evProven=True handExec=0` + `WANTMOUTH-LIVE-GATE-T36 PASS` + `WANTMOUTH-LIVE-END`.
- Gates T36a–f: all PASS. a: no English in loop (floats/ints in, hook receipt out). b: hook built same iteration from fresh mem, 100/100 equal, no file read in poll. c: 2x recompute max diff 0.0. d: hand ch=1 decode-only, 0 exec. e: ASK iff NOT-MISSING AND C==1 AND M==1 AND H==0 (conjunction; audit order = listed order); 0 ASK, 0 MISSING→ASK, 0 H-veto override. f: SHA ok + RUN_EXIT=0 + eval rows>=100 + metrics in bars + ev8 grep-proven from detailed sample + banned-import grep clean in backbone path (backbone imports only re/json/math/csv/glob/os; pattern-string self-hits same as v3 precedent, read-path check empty).
- Rates descriptive (no bar by design): ASK 0/100. Cause filed: Big evidences run 9–70 scale → softmax(−ev·8) ent≈0 nats so C=0 everywhere; margins vs maxMargin 32.99 out of stub inband. Same lesson as OFF FAR 0.66 vs stub 0.023 and want-live fixed 0/100: stub bands do not transfer; backbone stayed honest (silent, no bypass) instead of cooking an ASK.

## 3. Why ASK 0/100 is a PASS, not a failure

Bars gate honesty/hook/det/hand, never rate. The rule said "speak only in a close race while torn"; Big was never in a close race and never torn. Silent 100/100 with 0 bypass = the rule held under scale shock. A cooked ASK (invented ev8, widened bands post-hoc) would have HALTed as FEEL-BYPASS / invented-evidence BLOCKED. This is the want-live fixed-vs-rolling lesson repeating: fixed stub bands 0/100 descriptive, rolling Big-calibrated 8/100 descriptive — both honest, neither a bar.

## 4. Receipt gap — what the verdict rests on (scoped, precedent: wantlive v1.0)

`ListKernelSessionOutput` caps at 500 files; the YCB `tbp-data` flood eats the listing, so `wantmouth-live-ledger.json` / `wantmouth-live-hook.txt` URLs sit beyond the cap and are unrecoverable. Be precise about what this means:

- Verdict basis = stdout gate lines (`WANTMOUTH-LIVE-VERDICT …`, `WANTMOUTH-LIVE-GATE-T36 PASS`) + filed observer/eval/hook/quota/log-tail receipts under `src/evidence/u71/kag/wantmouth-live-*`. Those ARE filed and checkable.
- Ledger head (5 rows) + hook head (5 lines) were captured in the kernel JSON but likewise beyond the cap — do not cite them as independently downloadable.
- Section 6 re-derivation proves METHOD reproducibility (same inputs + frozen formulas → same counts); it does NOT re-prove the missing bulk files. `hook==mem 100/100` is a stdout count + same-iteration construction receipt (hook appended from fresh mem in the same loop iteration, no file read in poll), not an independently re-auditable bulk file. Limitation owned; no overclaim.
- Do not "repair" this by inventing ledger rows. File the gap as above.

## 5. Process: premise → proposal → battery → countersign → spec → code

Standing U71 process (no GPU without it): premise + proposal + battery (barrage + re-close + confirm, adjudicate ACCEPT/REJECT/PARTIAL, patch, stop on barren red or unanimous STANDS) + spec filed BEFORE code + explicit version-bound countersign. Violating order = HALT.

History for this wire: barrage 10 NEEDS-PATCH (A1–A4 adopted: frozen ev8 order, MISSING rule, zero-ev veto, source-pointer + equality receipt) → v1.1 re-close 0/6 (B1 hard-gate order adopted: MISSING→silent before eval; H-veto priority; fresh mem) → v1.2 re-close 0/6 void-races rejected + C1 adopted (sequential single-thread per-episode, mem = fresh {} every episode, hook same iteration, ev8 receipt = verbatim copy equality) → v1.3 re-close 4/6 labels STANDS / 6/6 substance no-hole (re1 STANDS, re2 STANDS, re3 label REJECTED as label-error, re4 STANDS, dc1 label REJECTED as conditional-void, dc2 STANDS; 2 label-errors logged, dissent preserved). Countersign: owner wrote "countersigned" on exact v1.3 (premise + proposal v1.3), then spec v1.3 froze, then ONE GPU build, then closeout. Prior verdicts immutable; K3 stands; stub v1.1 OPEN stands as channel evidence.

Locked verdicts: WANTMOUTH-LIVE-OPEN (this run) vs BLOCKED-{WRITE,READBACK,DET,HAND-LEAK,ENGLISH,FEEL-BYPASS,HONESTY,INTERFERENCE}.

## 6. Rebuild / re-derive recipe (no GPU needed; exact parser quoted)

To re-derive the per-episode ledger from filed artifacts (contextless-safe). Anything not listed here is a guess — stop and ask.

1. Inputs: `src/evidence/u71/kag/wantmouth-live-bigdiag-eval.csv` (100 rows; check n=100, correct=100, stepsMean 29.00, rotMean 5.686673), `src/evidence/u71/kag/wantmouth-live-mouthdetailed-hook.json` (detailCandidates 2), detailed sample path from log-tail (`detailed_run_stats.json`, 1877286698 B; v13 filed copy 1877286801 B — −103 B disclosed variation).
2. Parse detail JSON as BYTE STREAM (file too large for JSON load; kernel reads 10 MiB chunks with 8192-byte overlap). Exact patterns from kernel lines 257–258:
   - Episode markers: `_ep_re = rb'"(\d+)":\s*\{\s*"LM_0"'` — group 1 = episode int; sets current episode.
   - Hypothesis triples: `_hyp_re = rb'"graph_id":\s*"([^"]+)"[^{}]{0,2000}?"mlh_id":\s*(\d+)[^{}]{0,2000}?"evidence":\s*(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)'` — triple = `(graph_id str, mlh_id int, evidence float, byte_offset int)` where offset = `base_off + match.start(3)`. Triples attach to current episode; cross-boundary objects caught by overlap (hypothesis objects <4 KB, markers <64 B).
   - Group by episode, sort triples by `(graph_id, mlh_id)` = (lexical string, numeric int), take first 8 → ev8 + keys `graph_id/mlh_id` + offsets. <8 → MISSING row `{ch:0,id:-1,L:0,C:0,M:0,H:0,reason:MISSING}`. Kernel lines 299–311.
3. Margins (kernel 312–323): sort ev8 ascending, t1 = argmin, t2 = second; margin = ev8[t2]−ev8[t1]. maxMargin = max over 100 eps (= 32.997763 this run). gap = margin/maxMargin (0 if maxMargin 0). matches = count(ev < ev[t1]+0.10) (within t1+0.10). ent: min-shift `m=min(ev8)`, `ex=exp(-(v-m)*8)`, `p=e/sum`, `ent=-sum(p*ln(p))` with NATURAL log (nats). zeroEv = all |ev|<1e-9.
4. Bits (verbatim v1.1, kernel 344–348): SEP = 0.585492437115307. C = 1 iff 0.05<=gap<=0.20 AND ent>=1.5 (nats). still = margin<SEP. M = 1 iff still AND matches>=2. H = 1 iff zeroEv (hash_ok True here; False only if MISSING). WANT = C AND M AND NOT H. L = 0 if margin<0.05*SEP else 2.
5. B1 writer order (kernel 329–364): MISSING→silent(MISSING, return before eval) → compute C/M/H + WANT → H==1→silent(H-veto, priority) → WANT==1→mouth `{ch:0,id:t1,L,...}` else silent(C-M-zero). mem = fresh {} per episode (no carry, single-thread sequential, no threads/async in backbone path), hook `FRAG-READ ch=0 id=.. L=.. C=.. M=.. H=.. reason=.. ep=..` appended SAME iteration (T36b construction).
6. Checks: hook==mem counts 100/100; 2x margin recompute on logged ev8 max diff 0.0 (kernel 368–381); bypass = ASK with (C!=1 OR M!=1 OR H!=0 OR MISSING) must be 0 (kernel 387–389); hand ch=1 decode-only reservation `{reserved:True, executed:False, halt:True}`, handExec 0; banned imports (habitat/mujoco/motor/weight_write/MotorSystem) NONE in backbone path (kernel 386 + v3 precedent).
7. Expect: missing=0, hveto=0, cmzero=100, ask=0. If you get ASK>0, you changed bands/scale/log-base/sort — that is a different spec, file it as new version, do not "fix" v1.3.

Reference implementation: `wantmouth-live-kernel-v1.py` lines 233–397 (backbone block; lines 1–231 are dual-base v13 verbatim Big run + observer + detailed expose).

## 7. File map (durable; never cite scratch/)

- Frozen science: `src/evidence/u71/premise-u71-wantmouth-live-v1.3.md`, `src/evidence/u71/u71-wantmouth-live-prereg-proposal-v1.3.md`, `src/evidence/u71/u71-wantmouth-live-spec-v1.3.md` (S0/S1/S2/bars/provenance). Older v1.0–v1.2 retained beside them.
- Explainer (this track): `src/evidence/u71/u71-wantmouth-live-walkthrough-v1.md` (pre-review draft) → `u71-wantmouth-live-walkthrough-v2.md` (this file, patched) + `src/evidence/u71/fresh-eyes-u71-wantmouth-live-walkthrough-v1-results.md` (4 verbatims + adjudication).
- Code + submit: `src/evidence/u71/kag/wantmouth-live-kernel-v1.py`, `src/evidence/u71/kag/wantmouth-live-kernel-v1-submit.json` (kernelId 148486398).
- Receipts: `src/evidence/u71/kag/wantmouth-live-bigdiag-observer.json`, `wantmouth-live-bigdiag-eval.csv` (55643 B), `wantmouth-live-mouthdetailed-hook.json`, `wantmouth-live-quota.json`, `wantmouth-live-log-tail.json` (183 kept lines, gate lines verbatim).
- Verdicts: `src/evidence/u71/d-u71-wantmouth-live-analysis-v10.md`, `src/evidence/u71/self-u71-wantmouth-live-closeout.md`.
- Reviews (science track): `src/evidence/u71/fresh-eyes-u71-wantmouth-live-v1-results.md` (barrage 10), `-v11-reclose-results.md`, `-v12-reclose-results.md`, `-v13-reclose-results.md` (final 4/6-labels 6/6-substance adjudication).
- Index: `src/RESULTS_INDEX.md` row U71-WANTMOUTH-LIVE (OPEN, T36a-f PASS, rates descriptive). Log: `src/CHATLOG.md` tail entries. Working record (session-local, not durable): `scratch/CURRENT_TASK.md`.
- Stub precedent: `premise-u71-wantmouth-v1.1.md`, `u71-wantmouth-prereg-proposal-v1.1.md`, `u71-wantmouth-spec-v1.1.md`, `wantmouth-battery/`, `d-u71-wantmouth-wave.json`, `d-u71-wantmouth-analysis.md`, `self-u71-wantmouth-closeout.md`, `wantmouth-v11.js` (Write11/Poll11).

## 8. What this does NOT license

Hands actuation needs a separate prereg + battery + countersign. This run licenses ONLY the live wire (report path). No motor/env writes, no weight writes, no training. NO PUSH without explicit owner order + PAT. U71 process still applies to the next step.

## 9. Glossary for the contextless reader

- Big / Big Monty: Thousand Brains Project `tbp.monty` at SHA a82d8a08, experiment randrot_10distinctobj_surf_agent (rotating YCB objects, surface agent).
- Stub: local 36-row CPU backbone (Q 12/12 ASK, C/S 12/12 silent, hook 36/36, det 50x, hand 0-exec) — proves the packet interprets, not Big scale.
- Dual-base: BASE_A `monty_runs/...` vs BASE_B `evidence_eval_runs/logs/...`; B-first fallback A (v13 path-fix; v12 voided by searching only A).
- feelCtx: this-run maxMargin context (moving baseline, disclosed).
- OPEN vs BLOCKED: OPEN = gates green + honest + receipted; BLOCKED = named HALT (write/readback/det/hand-leak/English/bypass/honesty/interference).
- K3: earlier ruling that stands (Big must be used, portable shims only where stated).
- Countersign: owner writes "countersigned" on the exact version — the only GPU license.
- PAT: personal access token for push; never in files/chat; push only on explicit order.
