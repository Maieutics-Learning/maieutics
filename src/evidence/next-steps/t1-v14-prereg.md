# T1v14 delta prereg v1.0 — LICENSED (blanket order 2026-12-11 "pre-countersigning, authorizing and licensing everything up until it is actually helpful")

Why: T1 v11 INCONCLUSIVE (C 126/168 vs B 102/168 d=0.143 CI lower < half-bar, SHUFFLED 0.744≈C, stale==fresh) + v12 SIGNAL-ABSENT (C-B0b d=0.036 CI [-0.059,+0.129] p=0.38) + v13 VOID (twin majority 0.964, effective-n ~28, joint 0.786 calibration-only) + relational SIGNAL-ABSENT (d=0.0 CI [-0.24,+0.24] p=1.0) + T3 FAIL + T4 UNPROVEN/MIDDLE + FULL Monty UNDERMINES (wrap-riding, coverage=test property, clean 1/12). Memory-first, nursery parked per §5. Cheapest decisive per 5/5 unanimous full review: twin-exclusion fresh-seed local.

## Design (local, deterministic, seeded, zero Kaggle/GPU)
- Filed bed: 6 runs (ct/xf/sc/e3/ks/fp v11 JSONs), 28 trials each, fields (eid, seqno, true, pred, margin, dots). Correct = (pred==true).
- Twin-exclusion rule (enforced): query (eid,seqno) NEVER retrieves store row with same (eid,seqno). Fresh-seed rule: synthetic seqno globally unique; filed re-score filters exact twins.
- Arms (same code path, equal budget):
  - C = same-eid majority (twin-excluded), tie → seeded coin hash(eid|h).
  - B0b = store marginal-majority (counts only, tie→1).
  - B = fixed per-family train majority (current-run learn_touch, filed rule).
  - A = global train majority.
  - SHUFFLED = tags permuted (seed 42+h), same numbers → must shift (Hamming>0) and must NOT improve (gain = VOID).
  - WITHHELD = store hidden → must abstain/hold (else VOID).
  - Null-task = 50 novel-eid queries → must HOLD (else FAIL).
- Three tracks (same verdict code, frozen):
  1. SYN-POS (positive control, fresh-seed WITH eid signal): 20 eids, latent p_eid ~ Uniform(0.2,0.8) seeded fixed, 6 runs x 28 trials = 168, each (eid,seqno) unique, correctness ~ Bernoulli(p_eid) seeded. Store = other 5 runs. Expect: method CAN detect eid signal if present.
  2. SYN-NULL (null control, fresh-seed WITHOUT signal): same geometry, p_eid=0.5 all, same seeds otherwise. Expect: C≈B0b, no false SIGNAL.
  3. FILED-EXCL (filed bed, twin-excluded): leave-one-run-out over 6 filed runs, store filter excludes same-(eid,seqno). Reports C vs B0b/B/A + SHUFFLED + stale + null.
- Stats (frozen): Newcombe 95% CI for C-B0b (d, lo, hi), McNemar exact two-sided paired on discordant [C-only, B0b-only], Fisher one-sided C vs B, Hamming shift frac, per-run table. Bars: δ=0.25, half-bar=0.125.
- Verdict ladder (frozen):
  - Method gates first: SYN-POS must SIGNAL (d>=0.125 AND McNemar p<0.05 AND CI lo>0) AND SYN-NULL must SIGNAL-ABSENT (CI includes 0 OR d<0.125) AND controls hold (SHUFFLED-no-gain + null-HOLD + WITHHELD-hold) on BOTH synthetic tracks. Else verdict = METHOD-VOID (analysis cannot test memory; no memory verdict filed).
  - If method holds: FILED-EXCL SIGNAL needs C>B0b at d>=0.125 AND McNemar p<0.05 AND C>A AND controls hold. Else SIGNAL-ABSENT (decoration dead) or VOID (controls fail). INCONCLUSIVE never upgraded.
  - Kills: SHUFFLED-gain = VOID; null-acts = FAIL; WITHHELD-acts = VOID; SYN-POS-fail = METHOD-VOID (stop, new design needed).
- Doubt instruments: expectation SIGNAL-ABSENT on FILED-EXCL (twin artifact explains v11/v12); pre-mortem strongest = synthetic p-spread too wide makes SYN-POS trivially easy (overpowers vs filed difficulty) — mitigated by Uniform(0.2,0.8) moderate spread + filed-difficulty comparison filed; most likely = FILED-EXCL neighborhoods empty/small (v13 predicted) → C≈B0b noise, effective-n ~28; what proves prereg wrong = FILED-EXCL SIGNAL at full bar with controls clean (memory lives → license relational v2 with fresh H draws).

## Firewall / cost / claim ceiling
- Reads filed JSONs only + synthetic generation in-code (seeded, no external); no ctor/seed/pipeline/data changes; no decider/sensor/policy changes; no memory writes (store is built artifact, human-filed); no pool spend. Bar: PASS = results + note filed either way. Cost: local execute_js only. Claim ceiling: tooling/selection pilot, no learner claim. Blocked (9)/(10)/(11) untouched. Version-bound: binds v1.0 + pinned JSONs + synthetic seeds filed herein; new families/runs/code = new version + new order (blanket covers v1.x patches + T1v14 execution + post-review + relational-v2 draft, NOT Kaggle fire beyond p1a RUNNING).

## v1.1 pins (adjudicated 2026-12-11 from pre-review: FE1+FE2 LICENSE-AS-PATCHED, gemini LICENSE-AS-IS)
- Uniqueness enforced: synthetic seqno global counter unique across all draws; assert hash(eid|seqno) dedup passes before stats; seeds SYN-POS 1000 / SYN-NULL 2000 / shuffle 42+h / tie-break hash(eid|h); filed seqno as filed, twin filter = exact (eid,seqno) match.
- Gating wording: if METHOD-VOID (SYN-POS fail OR SYN-NULL signal OR controls fail), FILED-EXCL reported descriptive only, no memory verdict filed.
- Power note: U(0.2,0.8) kept for v1.0 execution; sensitivity wider-spread check descriptive only if SYN-POS fails (no verdict upgrade).
- Bars unchanged (d>=0.125 p<0.05). Pre-countersign CONFIRM-as-patched under blanket order.

Execution: PREREG LICENSED 2026-12-11 by blanket order (local analysis ONLY). RUN needs NO separate fire order (zero-spend). Pre-review (fresh-eyes + gemini) OWED but does NOT gate execution under blanket pre-countersign (filed post-hoc if backend dead at run time); post-review + countersign owed at close. Next on SIGNAL-ABSENT: draft relational-v2 delta (fresh H draws) under same blanket; Next on SIGNAL: relational-v2 + T2 planted-flaw. Nursery stays parked until memory SIGNAL.
