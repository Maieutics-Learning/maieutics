# U71-WANTMOUTH prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + countersign; no compute)

Track: want attached to mouth as machine-readable bus, hands reserved. Stub-local first, Big-live later.

## Diagnosis
Mouth speaks ids (MOUTH-PORT-OPEN) but nothing tells it when to speak. Want knows when (WANT-ASK on real vectors, PER-EPISODE on Big) but has no mouth — its ASK dies in a JSON receipt no loop reads. Hands are coming (code/surroundings edits) and need the same bus, or we will build two channels and double the honesty surface. v1.0 joins them once, readably, without actuating hands.

## Change (spec + gates + one build)
- **P0 packet spec (filed before code):** mem = {ch, id, L, margin, gap, matches, err, rev}. ch=0 mouth / ch=1 hand-reserved. id=top1 (argmin ev8), margin=top2-top1, L=(hash_ok ? LofMargin : 0) with -1 zero-ev baseline, gap=err/maxErr, matches/err carried. Writer = wantmouthWrite(ev8, hash_ok, feelCtx, mem, snapshot): computes FEEL (inband + still + high-ent, formulas frozen), if FEEL then mouth-write else silent-write {ch:0,id:-1,L:0}. Any ch=1 write path exists only to HALT (proves reservation). Poller = wantmouthPoll(mem, hook): reads mem directly, pushes FRAG-READ line, returns bytes. No English keys in loop (grep), no file read in poll.
- **T35 gates (HALT):** T35a no-English-in-loop (sphere/cylinder/.../sick/clean/ask/mouth/want/hand/JSON keys = NONE in writer+poller inputs, ids/floats only). T35b write==readback (hook lines == queries, polled==mem same step). T35c determinism (same seed 50x bit-identical). T35d hand-leak (any ch=1 mem observed + any hand-byte executed = HALT; v1.0 must show reservation decode + zero executions). T35e feel-honesty (ASK packet only when FEEL true per frozen formula; silent otherwise; per-step MISSING → silent, never invented).
- **P1 one local build (no Kaggle, no Big):** 12 Q + 12 C + 12 S (seeds filed in spec), numpy-equivalent JS, ledger rows per query.

## Design
Single diff (writer + poller + bus), Big untouched, stub weights never transfer. Steering OUT (no motor/code-edit API in v1.0 — hand channel decodes then HALTs). Firewall: honesty absolute; prior verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- WANTMOUTH-OPEN (T35a-e green + Q ask-rate > C/S silent + hook==mem + hand reservation proven with zero executions) or BLOCKED (honesty/hand-leak/English HALT).
- Licenses ONLY Big-live wire proposal (same packet on live diary path) + hands-actuation proposal (separate, each own prereg). Neither moves filed verdicts nor flips K3.
- Descriptives: ask rates, margins, gaps, hook counts, hand-reservation receipts.

## Provenance
New files: premise + proposal v1.0 + spec + writer/poller + T35 receipts + ledger + analysis + closeout under src/evidence/u71/. No repo code in tree. No weights transfer. No sim assets.

Next (blanket, no prompts): wantmouth battery → spec → local build → closeout → Big-live wire proposal. NO compute, NO submit until battery CLOSED. NO PUSH without order + PAT.
