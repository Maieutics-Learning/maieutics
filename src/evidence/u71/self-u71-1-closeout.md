# U71-1 closeout — N/M/F all PERSISTS/DEGRADES (2026-11-28, countersigned v1.0 EXACT)

Execution authorized by owner "go for it" on exact v1.0
(`premise-u71-1-v1.0.md` + `u71-1-prereg-proposal-v1.0.md`, freeze PASS filed). Battery CLOSED STANDS v1.0 pre-compute.
Driver: `u71-neural.js` (AGE-aware GRU, F4-exact) + `u71-1-driver.js` (N/M/F flags, displacement vote, linker-only).

## Wave (disclosed: 100 retrains, not 60 — vote members are F10-precedent infrastructure)
- N: 20 seeds x 200 epochs (init 90000+s, samp 91000+s, F4 forcing CTXW3.0/floor0.05/repw0.1, GRU64, BPTT50, clip1.0, Adam3e-4). 80 evals (4/seed).
- M: 60 members (20 seeds x 3 inits 90000/94000/98000+s, samp 91000+s+m*5000, AGE26 ref-frame) x 200 epochs + 20 displacement votes (w=1+0.5*agree, same-order shuffle off=0). 60 member-clean + 80 vote (4/seed).
- F: 20 trunks (N retrained, hash-proof) + 20 linkers (H+26->2, trunk frozen, Adam3e-4, 200 epochs). 80 evals (1hop/2hop x train/held).
- Total rows filed: 300 (80 N + 60 M-member + 80 M-vote + 80 F) in `d-u71-1-wave.json`. Held oracle 20 rows 20..39 in `d-u71-1-held-oracle.json` (pooled ctx 0.9475, shift +0.003, no qualifier).

## T11 gates (all green, 0 invalid unless noted)
T11a PASS (N AGE0, M AGE1+VOTE, F LINK+frozen; specs distinct) / T11b PASS (vote double-run identical per seed; member hashes distinct per seed) / T11c PASS (200 epochs + 1200 chunk passes every training seed; 100 retrains) / T11d PASS (F 1hop 0.821665 == N 0.821665 bit-identical replication; M/N deterministic streams) / T11e PASS (20/20 F trunk hashes stable pre/post) / T11f PASS (all rows bins-sum-300, trace-300; verified in analysis).

## Pooled (frozen bars: ctx>=0.85 / probe>=0.70 / gap>=0.05 / ECE<=0.12 / delay-med<=4 / FA<=2.0)
- N TRAIN: ctx 0.8217 (FAIL) / probe 0.6742 (FAIL) / gap 0.2727 (PASS) / ECE 0.1995 (FAIL) / delay 0 (PASS) / FA 0.367 (PASS) → TRAIN-PERSISTS
- N HELD: ctx 0.7457 (FAIL) / probe 0.6338 (FAIL) / gap 0.1993 (PASS) / ECE 0.1516 (FAIL) → HELDOUT-DEGRADES
- M-vote TRAIN: ctx 0.8342 (FAIL by 0.016) / gap 0.2775 (PASS) / ECE 0.2226 (FAIL) / probe null (FAIL, no probe head) / delay null / FA 0 → TRAIN-PERSISTS
- M-vote HELD: ctx 0.7418 (FAIL) / gap 0.1888 (PASS) / ECE 0.1619 (FAIL) → HELDOUT-DEGRADES
- M members pooled: ctx 0.8222 / probe 0.5928 (descriptive; vote +0.012 over members)
- F TRAIN: 1hop 0.8217 → 2hop 0.9070 (lift +0.0853, S1 +0.15 FAIL; S0 <0.35 FAIL with 0.8217) / 2hop ECE 0.0378 (PASS) / trunk probe 0.6742 (FAIL) → TRAIN-PERSISTS (probe fails; ctx/ECE pass)
- F HELD: 1hop 0.7457 → 2hop 0.7578 (lift +0.012, no transfer) → HELDOUT-DEGRADES

## Reading (descriptive, firewall holds)
N replicates U70-F14 shape on corrected rooms (probe/gap in family) but misses frozen ctx/probe/ECE. M age+vote adds +0.012 ctx over members, no probe/ECE rescue. F linker fixes train ctx (+0.085) + ECE (0.038) with trunk frozen, but held lift +0.012 only and probe still fails — composition helps fitting, not transfer. Triple-fail condition MET (no FIXED, no GENERALIZES).

## Verdicts (locked, absolute-only)
N TRAIN-PERSISTS + HELDOUT-DEGRADES / M TRAIN-PERSISTS + HELDOUT-DEGRADES / F TRAIN-PERSISTS (S0/S1 fail) + HELDOUT-DEGRADES. Interaction: additive (F lifts train, nothing transfers).

## Conditional fallback (NOT licensed, needs owner order)
Triple-fail met → U71-2M-FULL (full-size Monty) MAY be drafted as new prereg + battery + countersign. No full-Monty spend in U71-1. Awaiting owner order to open U71-2M-FULL.

NO PUSH without order + PAT. UNPUSHED backlog grows (freeze + U71-1 batteries/executions/receipts; last push 8a5d8c84).
