# U71-WANTMOUTH-LIVE prereg PROPOSAL v1.3 (CLARIFIED A1-A4+B1+C1 sequential, NOT licensed — live wire, needs battery + countersign; no compute)

Track: v1.1 stub backbone (OPEN) → v1.0 live wire (Big detailed ev8, same packet, hands reserved).

## Diagnosis
Stub proved the backbone interprets (C/M/H bits + H-veto respected + no bypass) but on synthetic ev8; Big has never carried a want packet. v13 exposed the per-step detailed evidences; want-live showed stub bands don't transfer (fixed 0/100 vs rolling 8/100). Live wire must derive ev8 honestly from Big detailed (never invent) and keep rates descriptive, or a cooked ASK repeats the stub-band error on Big scale.

## Change (spec v1.0 + gates + one GPU build)
- **P0 live spec (filed before code, A1-A4):** ev8 derivation frozen (top-8 hypothesis "evidence" per episode from foundBase detailed, sorted keys first 8; <8 → MISSING reason silent (NOT H); zero-ev → H=1 veto). Source pointer + raw ev8 + equality grep receipt (T36f). C/M/H/WANT + packet + writer/poller verbatim v1.1 (wantmouthWrite11/Poll11 + reason code, hand ch=1 decode+HALT). feelCtx.maxMargin from THIS run (value+history filed; recompute 2x diff 0.0). Silence taxonomy counters (MISSING/H-veto/C-M-zero) filed. B1: writer order frozen (MISSING->silent before eval; H-veto priority before ASK; mem = fresh {} per episode (no carry, sequential single-thread, no concurrency in backbone path); hook carries reason). T36e tightened: ASK iff NOT-MISSING AND C==1 AND M==1 AND H==0 (conjunction; listed order = audit precedence); any other ASK = FEEL-BYPASS HALT. T36c/T36f receipts = verbatim copy equality + same-process recompute (no cross-process float bar).
- **T36 gates (carry T35 + live honesty):** T36a no-English in loop (ev8 floats + mem ints only; hook receipt out). T36b hook==mem same step + no file read in poll. T36c determinism (backbone recompute 2x on logged ev8, max diff 0.0). T36d hand-leak (any ch=1 commit/exec = HALT + reservation receipt, zero exec). T36e backbone-honesty (ASK only when C==1&&M==1&&H==0; H==1 or C/M==0 with ASK = FEEL-BYPASS HALT; MISSING→silent). T36f live-honesty (SHA a82d8a08 + RUN_EXIT=0 + eval rows>=100 + metrics 100/100, 29±5, 5.69±1.0 or disclosed drift; ev8 grep-proven from detailed sample, no invented vectors; banned imports NONE in backbone path).
- **P1 one GPU build:** dual-base v13 verbatim run + backbone block on foundBase (B-first fallback A) + eval CSV copy + observer/hook/eval/quota + 1MB sample head + backbone ledger (per-episode ev8/margin/gap/matches/ent/C/M/H/WANT/id/L/hook).

## Design
Single diff (stub ev8 → Big detailed ev8 + MISSING rule), stub weights never transfer. Steering OUT (hands decode+HALT). Firewall: honesty absolute; v1.1 OPEN stands as channel evidence; prior verdicts immutable; K3 stands. Quota pre 18305.019/108000, one T4 cap 2h.

## Outcomes (FIREWALL)
- WANTMOUTH-LIVE-OPEN (T36a-f green + hook==mem + det 0.0 + hand zero-exec + ev8 proven from detailed + rates filed) or BLOCKED (bypass/hand-leak/English/invented-ev8/interference HALT).
- Rates descriptive: ASK rate + C/M/H rates + margins/gaps/histogram + false-want proxy. No rate bar in v1.0.
- Licenses ONLY hands-actuation (separate prereg). Neither moves filed verdicts nor flips K3.

## Provenance
New files: premise/proposal/spec live-v1.0 + live battery (10+4+2) + kernel + T36 receipts + backbone ledger + analysis + closeout. v1.0/v1.1 stub files retained. No sim assets.

Next: battery → countersign exact v1.0 → spec → ONE GPU build → closeout. NO compute until countersign. NO PUSH without order + PAT.
