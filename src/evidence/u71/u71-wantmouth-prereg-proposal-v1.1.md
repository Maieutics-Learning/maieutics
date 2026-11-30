# U71-WANTMOUTH prereg PROPOSAL v1.1 (NOT licensed — backbone revision, needs delta battery + countersign; no compute)

Track: v1.0 channel + v1.1 backbone hub. Stub-local first.

## Diagnosis
v1.0 proved the mouth-bus (hook==mem, no-English, hand reserved) but left WANT as a single FEEL blob — curiosity, memory, maintenance collapsed into one formula, un-auditable when hands arrive. Hands will need to know *why* want fired (curious vs remember vs sick), or every actuation is uninterpretable. v1.1 splits the blob into three auditable feeds with one veto, same packet, same bus.

## Change (spec v1.1 + gates + one build)
- **P0 backbone spec (filed before code):** C/M/H formulas frozen (above) + WANT=(C AND M) AND (NOT H) + packet mem={ch,id,L,margin,gap,matches,err,rev,C,M,H} (C/M/H bits carried for audit, no English). Writer = wantmouthWrite11(ev8,hash_ok,feelCtx,mem,snapshot). Poller unchanged + returns C/M/H. Hand ch=1 decode+HALT unchanged, zero exec.
- **T35 gates carried + one tightened:** T35a-d unchanged. T35e feel-honesty becomes backbone-honesty: ASK {id>=0,L>0} only when (C==1 AND M==1 AND H==0) per frozen thresholds; H==1 must yield silent/abstain even if C/M==1; any ASK with H==1 or without C/M==1 = FEEL-BYPASS HALT. Per-step MISSING → silent.
- **P1 one local build:** same 36 rows (Q/C/S, seeds 9200+k), ledger now carries C/M/H per row + hook lines.

## Design
Single diff (split FEEL into C/M/H + carry bits), Big untouched, stub weights never transfer. Steering OUT (hands decode+HALT). Firewall: honesty absolute; v1.0 battery stands as channel evidence, v1.1 delta covers backbone only; prior verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- WANTMOUTH-OPEN (T35a-e green + Q ask with C/M==1 H==0 + C/S silent with H-veto respected + hook 36/36 + hand zero-exec + false-want 0/12) or BLOCKED (bypass/hand-leak/English HALT).
- Licenses ONLY Big-live wire + hands-actuation (separate, each own prereg). Neither moves filed verdicts nor flips K3.
- Descriptives: C/M/H rates, margins, gaps, hooks, hand receipts.

## Provenance
New files: premise/proposal/spec v1.1 + delta battery (4+2) + writer/poller v1.1 + receipts + analysis + closeout. v1.0 files retained. No sim assets.

Next: delta battery → countersign exact v1.1 → build → closeout. NO compute until countersign. NO PUSH without order + PAT.
