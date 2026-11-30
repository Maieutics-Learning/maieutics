# U71-WANTMOUTH spec v1.1 (FROZEN backbone, filed BEFORE code)

Countersign: NEEDED on exact v1.1 (premise-u71-wantmouth-v1.1.md + u71-wantmouth-prereg-proposal-v1.1.md). Covers S1 backbone packet + ONE local build + closeout. Steering OUT. Hands actuation NOT covered. Big-live wire NOT covered.
S1 files (this spec) predate wantmouth v1.1 code. Code may not predate S1. v1.0 spec retained.

## S0 frozen (HALT on scope, honesty-HALT, packet-reported)
- Stub-local only. No Kaggle, no Big repo, no Habitat/YCB/GPU. No training, no weight updates.
- One build only (JS, same stream as mouth-cheap/port). RNG filed. Seeds: Q12 9200+k (mulberry32 + gauss*0.01) + C12/S12 controls (hash_ok False / zero-ev). FEEL ctx maxErr/median/sd from run, filed with before/after + history.
- Transparent = FRAG-WRITE + FRAG-READ same step, hook==mem. JSON receipt-only, never loop input. Steering OUT (hand decode+HALT).

## S1 backbone packet (frozen)
- mem = {ch, id, L, margin, gap, matches, err, rev, C, M, H}. ch 0 mouth / 1 hand-reserved. C/M/H 0/1 audit bits. id/margin/L/gap/matches/err/rev as v1.0 (sep 0.585492, commit 2d8d77e7, L 2/0/-1 rule).
- wantmouthWrite11(ev8, hash_ok, feelCtx, mem, snapshot): C=inband AND highEnt; M=stillTied AND matches>=2; H=(hash_ok==False OR zero-ev)?1:0; WANT=(C&&M&&!H); if WANT mouth-write {ch:0,id,L,...C,M,H} else silent {ch:0,id:-1,L:0,...C,M,H}. ch=1 path decode+HALT only.
- wantmouthPoll11(mem, hook): direct mem read, FRAG-READ ch id L C M H, returns bytes. No file/JSON read. No-English grep clean (same list + curiosity/memory/maintenance words, ids/floats only).

## S2 gates T35a-e (v1.1 backbone-honesty)
- T35a no-English-in-loop. T35b hook==mem same step + no file read. T35c 50x det. T35d hand-leak (any ch=1 commit/exec = HALT, reservation receipt + zero exec). T35e backbone-honesty (ASK only when C==1&&M==1&&H==0; H==1 forces silent even if C/M==1; else FEEL-BYPASS HALT; MISSING→silent).
- Fail = HALT (BLOCKED). Rates reported.

## Bars
WANTMOUTH-OPEN iff T35a-e green + Q: C/M==1 H==0 with ask-rate>0 + C: silent (C==0) + S: silent with H==1 veto respected + hook 36/36 + hand zero-exec + false-want 0/12. Else BLOCKED. K3 stands.

## Provenance
New files: this spec + v1.1 writer/poller + receipts + 36-row ledger (with C/M/H) + analysis + closeout. v1.0 retained.

Next: delta battery → countersign → build → closeout → Big-live wire + hands-actuation preregs. NO PUSH without order + PAT.
