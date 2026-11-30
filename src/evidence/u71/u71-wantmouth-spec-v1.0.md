# U71-WANTMOUTH spec v1.0 (FROZEN, filed BEFORE code)

Countersign: NEEDED on exact v1.0 (premise-u71-wantmouth-v1.0.md + u71-wantmouth-prereg-proposal-v1.0.md). Covers S1 packet + ONE local build + closeout. Steering OUT. Hands actuation NOT covered. Big-live wire NOT covered.
S1 files (this spec) predate wantmouth code. Code may not predate S1.

## S0 frozen (HALT on scope, honesty-HALT, packet-reported)
- Stub-local only. No Kaggle, no Big repo, no Habitat/YCB/GPU/pretrained. No training, no weight updates.
- One build only (JS numpy-equivalent, same stream as mouth-cheap/port). RNG filed, no new seeds except spec-frozen seeds below.
- Transparent = writer logs FRAG-WRITE line, poller logs FRAG-READ line same step, hook==mem receipt. JSON file = human receipt only, never loop input. Steering OUT (no motor/code-edit API in v1.0 — hand path decodes then HALTs).
- Seeds frozen: Q12 synthesis seeds 9200+k (k=0..11, mulberry32 + gauss*0.01, same as mouth-port) + C12/S12 controls (hash_ok False / zero-ev). FEEL ctx: maxErr from run, median/sd from run clean (filed with before/after + history, same discipline as WANT-LIVE).

## S1 packet schema (frozen)
- mem = {ch, id, L, margin, gap, matches, err, rev}. ch: 0 mouth / 1 hand-reserved. id: top1 argmin ev8 (0..7, -1 silent/abstain). margin: top2-top1. L: hash_ok ? LofMargin(margin,sep=0.585492,commit=2d8d77e7) : 0, with zero-ev -> L=-1 baseline (SELF-1 v1.2 rule). gap: err/maxErr. matches/err: carried floats. rev: hash_ok ? False : True (revert to snapshot).
- wantmouthWrite(ev8, hash_ok, feelCtx, mem, snapshot): computes FEEL = inband(gap in [0.05,0.20] stub text, descriptive on stub scale) AND stillTied AND highEnt(ent>=1.5); if FEEL then mouth-write {ch:0,id,L,margin,gap,matches,err,rev} else silent-write {ch:0,id:-1,L:0,margin,gap,matches,err,rev}. ch=1 path exists only as reservation decoder (decode + HALT, zero executions).
- wantmouthPoll(mem, hook): reads mem object directly (no file/JSON read), pushes FRAG-READ ch=<ch> id=<id> L=<L>, returns {ch,id,L,margin,gap}.
- No-English: writer+poller inputs grep clean for sphere/cylinder/cube/wedge/torus/flat/curved/pose/sick/clean/mixture/novel/ask/mouth/want/hand + JSON keys (NONE). Ids/vectors/floats only.

## S2 gates T35a-e (honesty-HALT + packet-reported)
- T35a no-English-in-loop (grep writer + poller inputs = NONE).
- T35b readback (hook FRAG-READ lines == queries, each polled==mem same step; grep proves no JSON/file read in poll path).
- T35c determinism (same seed 50x bit-identical id+L+margin+gap, max diff 0.0).
- T35d hand-leak (any ch=1 mem observed committed + any hand-byte executed = HALT; v1.0 must show reservation decode receipt + zero executions).
- T35e feel-honesty (ASK packet {id>=0,L>0} only when FEEL true per frozen formula; silent otherwise; per-step MISSING → silent, never invented).
- Honesty/hand-leak/English fail = HALT (BLOCKED). Ask rates = reported.

## Bars (absolute, filed here)
WANTMOUTH-OPEN iff T35a-e green + Q ask-rate > C/S silent (Q>0, C==0, S==0 with abstain) + hook==mem 36/36 + hand reservation proven zero-exec + false-want 0/12. Else BLOCKED. Descriptives: margins, gaps, hook counts. K3 stands.

## Provenance
New files: this spec + writer/poller + T35 receipts + ledger (36 rows) + analysis + closeout under src/evidence/u71/. No stub weights transfer. No sim assets.

Next (blanket): local build -> poll hook -> closeout -> Big-live wire proposal (same packet on live diary path) + hands-actuation proposal (separate). NO PUSH without order + PAT.
