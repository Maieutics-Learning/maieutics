# U71-INSPECTOR prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: hypothesis-trace + intervention inspector (dev infra, not a science claim). Base: filed stub graphs/seeds only; local CPU numpy; no Kaggle in v1.0.

## Diagnosis
End tallies blind us: MODE 30/42, LOCUS 18/42, USEFUL 0/12, gap ~0 tell us mixture lands on W4 and locus says {1,4} never {0,1} but not why. We have post-hoc ledgers (SICKDETAIL singles, KNN preds, confusion [12,0,0,0,0]) with no step-by-step: which pose, which evidence add, which hypothesis died when. F10 proved guessing sensors fails (split-rate NEGATIVE). WISH-D has TRIG counts but no cascade trace per query. No live Monty-state inspector exists in harness (execute_js + fs + page_eval + fetch_url + skills, none state-aware).

## Change (spec + gates + one feasibility build, each gated)
- **P0 inspector spec (filed before code):** trace schema (step, pose, displacement, evidence vector per hypothesis 0..7, per-gate gain/FAR, top-2 + margin + entropy, final argmax + health L), graph-view schema (query point + 8 prototypes + pair-means, same space, ids only), 4 intervention ops (shuffle displacement / zero evidence / cut graph edge / force-duo vs single, same RNG stream), sensor channel (disagreement / entropy / margin over time). Exact function signatures + RNG threading + retention filed. JSON = human receipt only.
- **T26 infra gates (HALT):** T26a loop-wrote-it (hook log proves trace rows were written by loop code path same step, not by post-hoc renderer — grep renderer imports loop = NONE); T26b no-English-in-loop (grep loop inputs for label names/JSON keys = NONE, ids/vectors only); T26c determinism (same seed → bit-identical trace + view coords, 50 repeats); T26d intervention-causality (each do() flips at least one filed grave label AND leaves clean singletons 12/12 intact — proves buttons steer the loop, not the renderer). Fail = HALT.
- **P1 one feasibility build (local CPU only):** trace+view+4 buttons live on 3 filed graves: (a) mixture→novel ordering, (b) locus {1,4} collapse, (c) sick-repels-to-true. Locked verdicts on frozen bars (filed in spec, absolute only): INSPECTOR-OPEN (trace live on all 3, T26 all green, clean singletons still 12/12) else BLOCKED. No wave beyond feasibility in v1.0.

## Design
Single local diff (trace hooks + view data builder + 4 do() ops + T26 + spec), stub training/graphs unchanged (filed seeds rerun). No Kaggle, 0 GPU planned. 3-grave max for feasibility. Firewall: absolute bars only; F14/WISH/KAG verdicts immutable; stub numbers never bench anything new; K3 stands.

## Outcomes (FIREWALL)
- INSPECTOR-OPEN or BLOCKED (feasibility, locked) + descriptives (trace rows/query, render latency, flip rates per button, sensor curves).
- OPEN licenses follow-up: generic WANT-loop wave (uses trace schema, own prereg) + later locus-repair targeting; nothing else. BLOCKED retires this wiring (filed grave).
- Neither moves PORT/SELF/TWIN/WISH verdicts nor flips K3. Infra verdict is not a science fix.

## Provenance
New files: inspector spec + module + T26 + local ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No stub weights transfer. No Big-side work in v1.0.

Next (nothing licensed): INSPECTOR battery → countersign (covers spec + local build) → execute → closeout. NO compute until countersign. NO PUSH without order + PAT.
