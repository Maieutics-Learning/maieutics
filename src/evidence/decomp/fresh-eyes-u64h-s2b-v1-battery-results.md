# Fresh-eyes S2B prereg v1.0 battery — 10+4+2 (CLOSED, 2 adoptions + 3 clarifications → v1.1)

Premise: src/evidence/decomp/self-u64h-s2b-prereg-v1.0.md.
Date: 2026-12-01. Reviewers: stateless root.generateText, sealed, parallel,
plain-string + anti-fiction. Raw: scratch/logs/s2b-battery-16.json.
Score: 14 STANDS + 2 NEEDS-PATCH (B10, C2), both adopted; plus 3 clarifications
(B8 floor, B6 verbatim, B4 no-unscorable) frozen pre-W0.

## Barrage 10
B1-B9 STANDS. B10 NEEDS-PATCH — ledgers must carry B0 per signal + trailingStd
for reproducibility of z/delta.
## Re-close 4 / Confirm 2
R1,R2,R3,R4,C1 STANDS. C2 NEEDS-PATCH — graft needs dtype/shape/window-combine
for gated + LLR.

## Adjudication: ADOPT all → v1.1 canonical
- B10: per-cell ledger carries B0_X per component signal + trailingStd where used.
- C2: graft appendix frozen — dtypes/shapes: s:float64[6], n:float64[6], pi:int,
  scr:float64; sigHist:float64[150]; winHit:bool[3]; triggers:int[].
  Window-combine: gated AND = winHit_A[w] && winHit_B[w] per window (triggers kept
  = primary triggers in coincident windows); LLR = sum(llrHit/llrMiss per member
  per window), fire iff >0. No other combine exists.
- B8 clarification: trailingStdFloor = 1e-3 frozen (trailingStd = max(raw,1e-3)).
- B6: LLR member lists + llrHit/llrMiss copied VERBATIM from
  scratch/sib-math-table.json rates into W0 file (hash-covered); any recompute = HALT.
- B4: S2B has NO unscorable windows (all signals compute every slot; no abstention
  policy); denominators fixed 60 switch / 60 stable.
- R4/B7: ALL B0s are current-run pass-slot aggregates (slots 0..7 of the SAME exam);
  nothing carried across seed sets except the filed LLR weight tables (explicit).
- Twins: determinism on EXISTING s120 trunks (no new train for W0); s140 trains in W1.
Canonical: src/evidence/decomp/self-u64h-s2b-prereg-v1.1.md (version-bound).
Next: W0 (audit + canned + twins s120 + examHash), then W1 (40 trains s140-159 + 880 exams).
Limitation: one-provider correlated errors; code-checks at W0.
