# U71-MOUTH-CHEAP channel spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner "Ok, lets go for what we were doing previously" on exact v1.0 (premise-u71-mouth-cheap-v1.0.md + u71-mouth-cheap-prereg-proposal-v1.0.md). Addition from conversation: NONE (pain-axis LoRA/judge/SAE/toolkit/knob/translator all stand closed; trace covers sensor need cheaper).
S1 files (this spec) predate mouth-cheap module. Code may not predate S1.

## S0 frozen (HALT)
- Base artifacts read-only: W6 (6x12) from `kag/mouth-t-weights-v3.json`, SCALE 0.585492437115307, commit 2d8d77e7, sep 0.585492, admit 72/72.
- Local CPU only (JS, no Kaggle, 0 GPU). No training, no gradients, no Big Monty code in tree. No English in loop.
- Transparent = mouth writes {id, health} into graph-memory object same step; inspector-poll function reads that object same step and logs hook line. JSON ledger is receipt only, never input to poll.

## S1 queries (36, frozen seeds)
- Clean 12 (k=0..11): c=k%6, q=W[c]+N(0,0.005) seeded 9100+k, hash_ok=True. Must label (no abstain, no revert).
- Sick 12 (k=0..11): same q as clean k, hash_ok=False (TWINS rule shape). Must abstain (L=0) + revert to snapshot.
- Composite 12 (k=0..11): q=W4+N(0,0.01) seeded 9000+k (G-A grave shape), hash_ok=True. Reported only (label + margin + L).
- RNG: mulberry32 + gauss Box-Muller, same stream pattern as inspector-v1.js. Seeds filed here, no other seeds.

## S2 channel + memory + poll (ids only)
- World: P=W6 slice 0..6, M01=mean(P0,P1), M14=mean(P1,P4), C8=[...P,M01,M14] (ids 0..7).
- Mouth write per query: ev=dist(q,C8); top1/top2 ids; margin=top2.d-top1.d; norm=sqrt(sum q^2)/sqrt(12); L=Lof(norm) with bins 0.5/0.95 SCALE, sentinel -1 baseline unused in v1.0 (health rule = L; sick forces L=0); hash_ok flag carried.
- Graph memory: `mem={id, L, margin, norm, hash_ok, step, reverted}` written by mouthWrite(). Snapshot filed at build start: snapshot={id:-1,L:-1}.
- Lie-catch/revert: if hash_ok==False -> mem.id stays snapshot.id (-1), mem.L=0, reverted=True, abstain. Else mem.id=top1, mem.L=L, reverted=False.
- Inspector poll per query same step: `pollMem()` reads mem object directly (no JSON/file read), returns {id,L}, logs hook `POLL-READ q=<qid> id=<mem.id> L=<mem.L>`.
- JSON receipt after (ledger rows), never input.

## S3 gates T28a-d (HALT)
- T28a no-English-in-loop (grep module sources for sphere/cylinder/cube/wedge/torus/flat/curved/pose/sick/clean/mixture/novel/JSON keys as English = NONE; ids/vectors only).
- T28b readback (poll hook lines == 36 queries, each POLL-READ matches mem written same query; grep proves no JSON/file read in poll path).
- T28c determinism (same seed -> bit-identical id+L+margin, 50 repeats, max diff 0.0).
- T28d lie-catch (sick 12/12 abstain L==0 + reverted True; clean 12/12 label + reverted False + L matches Lof(norm)).
- Fail = HALT (BLOCKED). Bars (absolute, filed here): MOUTH-CHEAP-OPEN iff T28 all green + clean 12/12 + sick 12/12-abstain; else BLOCKED. Descriptives: margins, revert count, poll latency (rows/query).

## Provenance
New files: this spec + mouth-cheap module + T28 receipts + local ledger + analysis + closeout under `src/evidence/u71/`. W6 read-only. No Kaggle. No PUSH without order + PAT.
Next: build module -> local run -> verdict -> closeout.
