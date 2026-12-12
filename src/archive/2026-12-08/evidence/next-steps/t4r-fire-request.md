# T4-redesign fire request — QUEUED (2026-12-08 logpush-continue countersigned order)

Order: countersigned logpush-continue + pool open covers local-executor fire
(battery-countersign + sandbox/Phase7 filed, prereg v1.1 LICENSED-as-patched).
Zero Kaggle pool spend (local page_eval executor).

## Build (surgery on src/tinynn/t4contest.js)
- Harness: src/tinynn/t4rcontest.js (new file). Fresh bed + frozen final BEFORE
  first C call (hashes + freeze<first-call in ledger); T1 store audit (no final
  strings); probe = train-distribution; B skip-rule; mimic replay; B-counterfactual.
- Pilot-calibration (filed at build): hard-300 random≈base (0.27–0.35) AND B≤0.65
  (headroom≥0.30) or bed redesigns (no δ move). Variant-400 + xlong-200 transfer
  carried. Equal budget, 6+ runs/arm.
- Arms: A / B / C / Cperm / D / mimic / random / base-rate×2 / null HOLD /
  fixed-length-token control (length-matched shuffled-history).
- Variation metric (pre-registered at build): config Shannon entropy across C calls
  H≥1.0 bit AND ≥2 distinct configs AND ≥1 exploration beating modal on probe;
  else verdict caps at RETRIEVAL even if C−B hits δ (filed).
- Metrics: means + Newcombe CIs (C−B, C−random, C−mimic, C−Cperm) + choice/gain
  splits + transfer + HOLD + provenance + metered ledger + D-audit (order/blindness/
  planning) + power filing.

## Executor lines (local)
- build t4rcontest.js → pilot hard-300 (random+base+B only; gate bed) → freeze →
  run full contest (trains + ≤40 allocator calls metered + D-audit + reviewer labor) →
  file t4r-contest-results.json + t4r-contest-note.md → post-review + probe →
  countersign → push on order.

## Pilot CLOSED 2026-12-08 (24 trains, 0 allocator calls, frozen bed, pre-contender)
- Ledger: frozenAt 2026-12-07T16:38:06.757Z, hard-8 pairs, seeds 95xxx/96xxx, hashes
  hard 7e1b0358e05d0b74 / variant b452be1bc9b2a203 / xlong 3335cfa2c57b7cd8 /
  foreign 8ed2ed6bdba6d0a9, storeAudit PASS, allocatorFirstCallAt null (0 calls).
  Full numbers: t4r-pilot-results.json.
- B spread-12 (8): mean 0.4167, runs
  [0.4733,0.4733,0.4767,0.4733,0.4233,0.2433,0.3,0.47]. Gate B<=0.65 PASS.
- random 36-draws (8, seeds 96000+i): mean 0.4104, runs
  [0.4733,0.3933,0.37,0.4733,0.43,0.4467,0.2933,0.4033]. Gate random≈base MISS:
  base-rate 0.0867 (margMaj 0), random beats base by +0.324. Bed compresses
  everything-reasonable to ~0.41, discriminates only base from rest.
- A modal-hold + expansion ceiling (8): mean 0.4313; modal {1,0,T} x lrs
  2e-3/5e-3/1e-2 = [0.3967,0.47,0.4733]; expansion corners (aw 1.5/2, dw 1) =
  [0.4467,0.44,0.4733,0.28,0.47]. Best overall 0.4767 (B run 2).
- Ceiling: best−Bmean = 0.4767−0.4167 = +0.06 < 0.25. δ=0.25 UNACHIEVABLE by
  construction (same class as T3v1 0.137 and T3v2 0.11). Per handoff instruction
  file v1.2 amendment with measured ceiling (pre-contender, no allocator data),
  do NOT redesign the bed again.
- DEVIATION filed: A arm doubled as ceiling probe — 5/8 A runs use expansion
  dims (aw 1.5/2, dw 1) outside the harness-doc 12-space. A is descriptive-only
  (not a bar arm); numbers filed exactly. No silent patch.
