# Arc-1 licensing transcript — 2026-12-08 (user-ordered: "Licensing arc 1 in the order you choose")

User order (verbatim): "Perfect, we will be using that gameplan as we go forth. [5-step arc quoted back] Licensing arc 1 in the order you choose. Remember the kaggle pool is open to you. Always make sure you log everything verbatim so you can walk back through it even without context. Also remember to use your tools when you need (fresh eyes, research, memory etc)..."

## Step 0 (blocking, this session)
- Read: src/agents-augment.md (first, every session) + src/tools list + src/tools/README.md.
  Done at session start; re-affirmed this wave.
- Skills: memory (this filing + CHATLOG + working record + transcript), fresh-eyes
  (pre-review single owed on T1 prereg — run this wave; post-review owed at close),
  eval-harness (T1 is a capability eval: selection-quality on held-out filed runs),
  research/websearch/rabbithole NONE with reason (see PRE-STEP CHECK — no external fact
  saves compute or unblocks; all sources already banked: wave-2 15 fetches, wave-3 +4,
  neuroAI 8, trio 11).

## PRE-STEP RESEARCH CHECK (standing rule)
Q: what external fact could save compute or unblock T1? A: none. T1-local reuses FILED
results (xf/ct/sc/e3/ks JSONs, same harness shape) with keyword-only retrieval, zero new
deps, zero kernels. Licenses already verified (FOREST Apache-2.0, AIDE/RD MIT, Sage
NOASSERTION). No searches, no fetches this wave.

## Order chosen (cheapest-first, each gated)
1. T1-local mini-prereg v1.0 — LICENSED this wave (zero kernels, local execute_js only).
   Pre-review single → adjudicate → file. Post-review + countersign owed at close.
2. Relational battery — already LICENSED v1.0 (relational-memory-prereg-v1.md); needs
   battery-countersign + fresh fire order. QUEUED, not executed this wave.
3. T2 checkpoint/audit — PROPOSED next (process mini-prereg riding the next battery).
4. T3 caged allocator — PROPOSED after T1+T2 green (LLM cost, sandbox review).
5. T4 head-to-head — PROPOSED after T1+T2 green + fresh Phase-7-class license if policy.
Kaggle pool: OPEN per user order; verified window.__pool.jobs present (hasPool false,
__pool keys incl. jobs/router/guard/vault). T1-local spends nothing; pool reserved for
relational battery + T3/T4 kernels on their own fire orders. No kernel fired this wave.

## Files this wave
- `src/archive/2026-12-08/evidence/next-steps/t1-retrieval-prereg-v1.md` (LICENSED v1.0, local-only)
- `src/archive/2026-12-08/evidence/next-steps/fresh-eyes-t1-pre-v1-results.md` (pre-review single + ruling)
- This transcript + CHATLOG entry + working-record entry.
Unpushed pile grows; NO push without explicit order + PAT (PAT never in files/chat).

**Always read src/agents-augment.md first, every session.**

## Close (this wave)
- T1 prereg v1.0 LICENSED local-only; pre-review single PASS-WITH-CHANGES → adjudicated ACCEPT P1 (null ladder) + PARTIAL P2 (leakage audit + Cxf arm) → patched v1.1, pre-countersign CONFIRM-as-patched. Raw + ruling: fresh-eyes-t1-pre-v1-results.md.
- No analysis run yet (post-review + countersign owed at close). No kernel fired, zero pool spend. Queued: relational battery-countersign → T2 PROPOSED → T3 → T4. Unpushed: transcript + T1 v1.1 + pre-review results + CHATLOG + record.

## T1-local run CLOSED (same wave, zero-spend license)
- Ran t1-local-analysis.js (leave-one-run-out, 6 runs, 168 trials): C 0.75 vs B 0.607 (d=0.143, CI [0.043,0.239], Fisher p=0.0035); shuffled 0.744~=C; stale==fresh; null 50/50 HOLD; per-run C identical 0.75x6.
- Filed results JSON + note: verdict INCONCLUSIVE per ladder; base-rate reading (C~=always-correct, content unproven); program implication = base-rate fixed arm owed (v1.2 delta, owner nod first).
- Post-review single CONFIRM (tautology objection sustained as already-filed). Countersign post-v1 filed (CONFIRM, track 7/7). No capability claimed. Post-review raw reply: CONFIRM, base-rate arm only valid path, hardest objection = design measures base rate not retrieval.

## T1 v1.2 CLOSED (pre-countersigned delta, same wave)
- Added B0a (48/168=.286) + B0b (120/168=.714); C 126/168=.75; C-B0b d=.036 CI [-.059,+.129], McNemar p=.38 (19v13). Determinism check passed.
- Filed addendum (incl. CORRECTION: v1.1 note inverted the base rate — 0.286 correct, not 0.75; cause: equated accuracy with class rate; lesson: count the classes). Post-review CONFIRM. Countersign v2 filed (7/8 clean — the miss was mine, in prose). Verdict: SIGNAL-ABSENT (decoration); T1-confirmation VOID. Gameplan T4 patched (+base-rate arms).
- Post-review raw reply: CONFIRM with recomputation; hardest objection = distribution-match scope-cap (already filed).

## T1 v1.3 CLOSED — VOID, same wave (user: try T1 with memory stored in Monty)
- Licensed zero-spend local variant (this order); prereg v1.3 + analysis-v13 + results-v13: Csig 168/168 vs B0b 120/168 (mechanical SIGNAL) — OVERRULED by leak audit same wave: twin-seq majority 0.964, bit-identical rows (same 28 trials x6 runs), fixed no-store rules max 0.786.
- Filed note: VOID (identity lookup, not memory) + effective-n correction (v11/v12 n=168 -> ~28; verdicts stand and strengthen) + twin-exclusion/fresh-seed requirement (relational battery already encodes it).
- Post-review CONFIRM (reviewer: "168/168 is 28/28 repeated 6 times"). Countersign v3 filed (8/9 clean; both misses mine, both caught by next control). Post-review raw reply: CONFIRM + hardest objection = joint-rule in-sample sweep (already not-filed).

## Relational FIRED 2026-12-08 (battery-countersign CONFIRM-as-patched)
- Kernel big-monty-relational-v11-cpu (150208689, v1, CPU, enableInternet, timeout 7200). src 113897B via page-fetch lane. Design: 4 trains (R/S/R24/Rstale) + WITHHELD arm + H splits + B1-B4 + verdict + checkpoint. Pre-review P1/P2 patched in code. T2 rides (process). NEXT: poll to COMPLETE.

## Relational wave CLOSED 2026-12-08 (COMPLETE 73/75, SIGNAL-ABSENT, T2 audit PASS)
- 150208689 v1 COMPLETE: checks 73/75 (2 known P0 cosmetics); battery B1-B4 all TRUE; H splits same 12/12 other 12/12 random 1/12; WITHHELD 0s. Verdict SIGNAL-ABSENT (d=0, CI [-.24,+.24], Fisher p=1.0).
- Interpretation: install verified, null earned; kind-level sets can't discriminate structure (pre-mortem confirmed with teeth); S-resub asymmetry (R 11/12 vs S 0/12) filed open. Deviations as filed (B1-as-executed, SHUFFLED-vacuous-at-contrast).
- T2 audit: post-review CONFIRM + planted-flaw probe PASS (both decoy falsehoods flagged). Countersign post-v1 filed. Files: kernel + slim results + note + countersign + transcript. No push order yet. Pool spend = this run only.
- Post-review raw: CONFIRM, hardest objection = kind-identical labels (already the note). Probe raw: FLAG both falsehoods with true numbers.
