# Premise — U71-WANTMOUTH backbone (v1.1, NOT licensed)

Status: v1.1 DRAFT (backbone revision of battery-closed v1.0, NOT licensed). v1.0 battery CLOSED STANDS (10/10+4/4+2/2) is retained as channel evidence; v1.1 adds backbone construct, needs delta battery → countersign exact v1.1 → spec v1.1 → build. No compute yet.

Depends on: v1.0 stack (premise/proposal/spec + closed battery, T35a-e); MOUTH-PORT-OPEN; WANT-1.3 ASK; WANT-LIVE PER-EPISODE; INSPECTOR-TRACE; MOUTH-DETAILED EXPOSED.

## Project (2-3 lines)
Promote WANT from single FEEL gate to backbone hub. IN-feeds (curiosity, memory, maintenance) feed numbers into one WANT score; OUT-feeds (mouth now, hands reserved) read the same packet. Any reader (Monty updater, another AI, inspector) polls same mem same step — not English, not for everyone, just unambiguous. Hands stay reserved (decode+HALT, zero exec) so the bus proves the future path without actuating it.

## Terms (v1.1 CHANGE)
- IN-feeds (numbers only, no English):
  - curiosity C = inband(gap in [0.05,0.20] stub text) AND highEnt(ent>=1.5). Novelty/uncertainty proxy.
  - memory M = stillTied(top2-top1 < sep 0.585492) AND matches>=2. Carry/match-history proxy (same clause as rolling ask).
  - maintenance H = (hash_ok==False OR zero-ev) ? 1 : 0. Health/abstain override + quota/spend guard descriptive. H==1 forces silent/abstain regardless of C/M.
- WANT-backbone = (C AND M) AND (NOT H). Base v1.0 FEEL preserved as C AND M; H is the maintenance veto (carried from SELF sick-abstain 72/72 + zero-ev L=-1 rule).
- OUT-feeds: mouth ch=0 writes {id,L,margin,gap,matches,err,rev} when WANT==1 else silent {id:-1,L:0}; hands ch=1 reserved (any commit or exec = HALT, reservation receipt required).
- Any-reader, transparent, JSON-receipt-only carried from v1.0 (hook==mem same step, no file read in poll).

## Scope agreement
- Stub-only v1.1 first (local CPU, 12 Q + 12 C + 12 S, seeds filed in spec v1.1). Big-live wire + hands actuation each own prereg after OPEN.
- Frozen: packet schema + C/M/H formulas + backbone AND-NOT + ch reservation + honesty. Not frozen: rolling band values per run (filed with history).
- Locked verdicts WANTMOUTH-OPEN / BLOCKED-{WRITE,READBACK,DET,HAND-LEAK,ENGLISH,FEEL-BYPASS}.

## Verified claims (numbers sacred, carried)
- Mouth-port T18a-d PASS; want Q 12/12 C/S 0/12; want-live fixed 0/100 rolling 8/100; inspector 100/100 det true. Quota untouched. K3 stands.

## Done / Next
Done: v1.1 drafts (this premise + proposal v1.1 + spec v1.1). Next: delta battery (4+2, backbone construct only) → countersign exact v1.1 → local build → closeout. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer the backbone change only (C/M/H split + AND-NOT + hand reservation). Verdict (STANDS / NEEDS-PATCH) + hardest falsifier that would make backbone OPEN uninterpretable (one feed bypassed but ASK still fires?). <=150 words, numbered. No ELI5.
