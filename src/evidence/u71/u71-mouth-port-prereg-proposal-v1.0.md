# U71-MOUTH-PORT prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: transparent mouth + base-self feel port to Big Monty. Base: filed stub mouth/self behavior as spec (not source); Big repo at filed SHA a82d8a08; Kaggle lane only for Big-side.

## Diagnosis
Stub proves mouth points (TRUTH 12/12) and base-self stops when sick (72/72 vs 0/12), but both live outside Big Monty today — upstream tbp.monty has no mouth/self diagnostics. Direct copy impossible: stub prototypes/weights != YCB assets, stub graphs != NumpyGraph/EvidenceGraphLM. Open question: can the same readout+feel logic live *inside* the Big loop where the updater can read it, without sim/asset dependence?

## Change (spec + gates + one feasibility arm, each gated)
- **P0 fragment spec (filed before code):** readout = linear argmax over 8 label-ids from evidence vector (ids 0..7, no English in loop); health = [margin,hash,sep]->feelers w12/w13 with same L=2 clean / L=0 sick rule (sentinel -1 baseline from SELF-1 v1.2); lie-catch/revert = hash-mismatch → abstain + revert to filed snapshot. Exact signatures + RNG threading + retention filed. JSON log = human receipt only (keys like "sphere"/"sick" are English we chose; loop inputs are ids/vectors).
- **T18 transparency tests (HALT):** T18a no-English-in-loop (grep loop inputs for "sphere"/"sick"/"clean"/JSON keys — must be NONE, ids only); T18b readback (updater/motor code path reads label-id+health from graph memory in same step, asserted by hook log, not by JSON existence); T18c determinism (same seed → bit-identical label-id+health, 50 repeats); T18d no-dependency proof (fragment imports numpy only locally; Big-side diff lists torch/MuJoCo call sites, none in fragment). Fail = HALT.
- **P1 one feasibility arm (Kaggle CPU first):** stock benchmark slice (quickest surface-agent subset, CPU-runnable import+graph path, no GPU) with fragment wired in vs fragment-out control, same seeds. Locked verdicts on frozen Big-task bars (filed in spec, absolute only): MOUTH-PORT-OPEN (readout+feel live, T18 all green, no loop regression vs filed K2b slice baseline) else BLOCKED. GPU full-slice only if CPU OPEN (separate prereg).

## Design
Single wiring diff (fragment module + EvidenceGraphLM hook + health store + T18 + spec), Big training/weights unchanged (pretrained surf_agent weights read-only). Local CPU property tests first (numpy-only), then Kaggle CPU kernel (0 GPU planned). 20-seed max for feasibility. Firewall: absolute bars only; stub numbers never bench Big; F14/WISH verdicts immutable; K3 stands (loop ruling unchanged).

## Outcomes (FIREWALL)
- MOUTH-PORT-OPEN or BLOCKED (feasibility, locked) + descriptives (latency, abstain rate, revert count).
- OPEN licenses follow-up: transparent self-diagnose wave (small-Monty proven CARRY/ACT re-proven on Big graphs) + later locus-repair port; nothing else. BLOCKED retires this wiring (filed grave).
- Neither moves PORT/SELF-2/TWIN-2/WISH verdicts nor flips K3.

## Provenance
New files: fragment spec + module + T18 + gates + Kaggle CPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree (clean-room wiring). No stub weights transfer.

Next (nothing licensed): MOUTH-PORT battery → countersign (covers spec + CPU feasibility) → execute → closeout. NO compute, NO Kaggle submit until countersign. NO PUSH without order + PAT.
