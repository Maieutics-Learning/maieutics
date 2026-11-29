# U71-1 M-arm age-correction memo (2026-11-28, append-only, verdicts stand)

## Finding
Filed `d-u71-1-wave.json`: M-member m=0 (intended AGE1) trainHash == N (AGE0) trainHash for 20/20 seeds
(e.g. s0 `6b7220ad...`, ctxAcc 0.8733 both). F s0 trunk hash identical too. M m=0 is bit-identical to N:
the dwell-age ref-frame (U71N_AGE one-hot) never reached the model in the U71-1 wave.

## Mechanism (filed bug-class (a))
`let U71N_AGE` (u71-neural.js) binding does not cross separate eval boundaries. The wave loaded
sources in separate evals: neural closures kept their own env's `U71N_AGE=0`, while driver flag
writes (`U71N_AGE=1`) landed on globalThis. Driver-side T11a flag checks read globalThis and passed;
model-side wiring stayed AGE0. Same mechanism as filed U58/U61 const-invisibility precedent.
B-COMB uses a SINGLE concatenated eval so the binding is shared (verified: B smoke trunk hash
`edc892f5...` != `6b7220ad...`, i.e. DIN=33 geometry engaged).

## What stands
- U71-1 verdicts PERSISTS/DEGRADES (absolute freeze bars — unaffected by mechanism attribution).
- Vote +0.012 over members (vote over N-lineage members with varied init bases — stands as a vote effect).
- F arm entirely unaffected (AGE0 intended; linker is driver-level with explicit age features).
- N arm unaffected (AGE0 intended).

## What is retracted
- "M adds +0.012 ctx over members" as an AGE effect — it is init-base variation (m=1,2 bases differ; m=0 identical).
- "M hurts probe (0.593 vs N 0.674)" as an AGE effect — same confound; probe path never saw age.
- B-COMB proposal's "M-single lineage" expectation of hash-continuity: B trunk (true AGE) will NOT match
  M-single filed hashes (DIN 33 vs 7 by construction). T12b lineage holds at SPEC level (initBase 90000
  flat, samp 91000+s, F4-exact), not hash level. B-vs-M readout is re-interpreted: B-1hop vs N/M-filed
  is the FIRST true age-effect test; B-2hop vs B-1hop is the linker-on-age-trunk test (within-harness);
  B-2hop vs F-2hop is age-trunk-linker vs plain-trunk-linker (F unaffected by the bug).
