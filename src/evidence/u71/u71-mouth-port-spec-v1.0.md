# U71-MOUTH-PORT fragment spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner "countersigned" on exact v1.0 (premise-u71-mouth-port-v1.0.md + u71-mouth-port-prereg-proposal-v1.0.md) + MOUTH-CHEAP-OPEN channel pattern carried (ids-only poll, JSON receipt-only).
S1 files (this spec) predate fragment module + Kaggle kernel. Code may not predate S1.

## S0 frozen (HALT)
- Big repo SHA a82d8a08 read-only. Stub weights/prototypes NEVER transfer (clean-room wiring, not copy). Fragment imports numpy only locally; Big-side diff lists torch/MuJoCo/LLM call sites (none in fragment).
- Kaggle CPU only for v1.0 feasibility. 0 GPU. No training, no weight updates. Local numpy property tests first, then one Kaggle CPU kernel.
- Transparent = Big loop reads label-id + health from graph memory same step (hook proof). JSON log = human receipt only, never loop input.

## S1 fragment interface (frozen signatures)
- `fragWrite(ev8, hash_ok, mem, snapshot)`: ev8 = 8-dim evidence vector (floats, ids 0..7 implied by index, no English). Computes top1/top2 ids (argmin), margin=top2-top1, L = (hash_ok? LofMargin(margin,sep): 0) with L=2 clean / L=0 sick rule + sentinel -1 baseline (SELF-1 v1.2 rule carried: zero-evidence -> L=-1 baseline, no ask). If hash_ok==False -> mem={id:-1,L:0,reverted:True} (abstain + revert to snapshot). Else mem={id:top1,L:L,margin:margin,reverted:False}. Returns {id,L,margin}.
- `fragPoll(mem, hook)`: reads mem object directly (no file/JSON read), pushes `FRAG-READ id=<mem.id> L=<mem.L>`, returns {id,L}.
- RNG: mulberry32(seed) + gauss Box-Muller, same stream as mouth-cheap-v1.js. Retention: mem + snapshot + hook arrays retained per query; ledger rows per query.
- Health feelers: w12/w13 bins from SELF-2 (sick 72/72 abstain, clean 0/12) carried as rule, not weights. Margin/sep from filed sep 0.585492, commit 2d8d77e7.

## S2 feasibility arm (Kaggle CPU, one slice)
- Slice = quickest CPU-runnable import+graph path (no Habitat/MuJoCo sim, no GPU): import GraphObjectModel + EvidenceGraphLM (or NumpyGraph fallback filed in kernel), build 8-object graph (ids 0..7, locs [[s,0,0]] s in 0..7), run fragWrite/fragPoll on 12 seeded ev8 (seeds 9200+k, sd filed in kernel) + 12 hash-mismatch controls. Fragment-in vs fragment-out control (same graph path, fragment bypassed) must match on Big-task outputs (import ok + graph nodes/edges + evidence query) = no regression.
- Seeds frozen: 9200+k (k=0..11) for ev8 synthesis (mulberry32 9200+k, gauss*0.01 + base), 12 controls hash_ok=False same ev8.

## S3 gates T18a-d (HALT)
- T18a no-English-in-loop (grep fragment + hook inputs for sphere/cylinder/cube/wedge/torus/flat/curved/pose/sick/clean/mixture/novel/JSON keys = NONE, ids/vectors only).
- T18b readback (hook FRAG-READ lines == queries, each matches mem same step; grep proves no JSON/file read in poll path).
- T18c determinism (same seed -> bit-identical id+L+margin, 50 repeats, max diff 0.0).
- T18d no-dependency proof (fragment imports numpy only locally; Big-side kernel lists torch/MuJoCo/LLM import sites, none inside fragment file).
- Fail = HALT (BLOCKED).

## Bars (absolute, filed here)
MOUTH-PORT-OPEN iff T18a/b/c/d all green + readout+feel live (12/12 label + 12/12 abstain-revert) + no loop regression vs fragment-out baseline on import+graph path. Else BLOCKED. Descriptives: latency, abstain rate, revert count. GPU full-slice only if CPU OPEN (separate prereg, not licensed here).

## Provenance
New files: this spec + fragment module + T18 receipts + local property ledger + Kaggle CPU ledger + analysis + closeout under `src/evidence/u71/`. No stub weights transfer. No sim assets in tree.
Next: local property tests -> Kaggle CPU kernel -> verdict -> closeout. NO GPU, NO PUSH without order + PAT.
