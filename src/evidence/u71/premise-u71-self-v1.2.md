# Premise — U71-SELF-1 carry wave (v1.2, NOT licensed)

Status: v1.2 PATCHED (one-change gate-repair on battery-closed v1.1: zero-health baseline (w12=w13=0) → sentinel baseline (w12=w13=-1); no bar moves, no new arms), NOT licensed. No compute, no driver edit, no submit.
Next: delta battery → confirm → countersign exact version → execute.
Depends on: MOUTH-TRUTH closeout (kernel 148184142; verdict MOUTH-TRUTH; 72/72 trials green loc==lie-row; separation 0.5855; 0 GPU); SELF-1 v1.1 BLOCKED-SENS filed artifact (kernel 148190769; carry 84/84 + noharm True proven, sens False BY SPEC BUG); specs v1.1; weights lesson (all versions filed + hashed).

## Project (2-3 lines)
MOUTH-TRUTH proved an external mouth can report truthfully and catch tampering. SELF-1 asks the smallest ingestible step: can the same brain carry its own health — a cheap heartbeat (margin + hash-stable + separation) appended as two more features on its next touch — such that the channel provably reaches Monty-side structure without hijacking its decision? Carry + sensitivity first, no behavior change, no learning claims. Still CPU-only.

## Terms (this draft only)
- Health vector (vS1.0, unchanged): per-query [margin_norm, hash_ok, sep_ok] quantized 0/1/2 by a filed rule, computed from the frozen MOUTH-TRUTH weights (read-only). Real health values are NEVER negative (w12 in {0,1,2}, w13 in {0,1}).
- Carry: appending the quantized health as extra features (w12+w13, filed values) to the NEXT observation's feats before GraphObjectModel.build_model — same brain, same call, no new LM.
- Sick: a filed single-weight lie from the MOUTH-TRUTH admitted set (moves ≥1 held label).
- Baseline (v1.2 CHANGE — the only change): sentinel health (w12=w13=-1), a value no real query can produce. v1.1's zero baseline (0,0) COLLIDED with sick health: all 72 lied queries quantize to (0,0), so the sensitivity gate compared identical graphs and was unsatisfiable BY CONSTRUCTION (filed BLOCKED-SENS, kernel 148190769). The sentinel restores satisfiability without moving any bar.
- Carry+SENSITIVITY: (a) the health-augmented graph reads back byte-identical via SELF walk; (b) sentinel-health vs computed-health graphs hash-differ on every query (channel reaches Monty-side structure); (c) clean held labeling is unchanged vs no-health baseline (channel doesn't hijack the decision). Separation sick<healthy is DISCLOSED rule-measured (external), not brain-measured.

## Scope agreement
- Monty side = repo at filed SHA a82d8a08, CPU-only, same 6 synthetic patterns + seeds as MOUTH-T spec v1.1 (no Habitat/YCB/GPU).
- Health rule filed BEFORE code (quantization bins, normalization, tie-breaks exact). Sentinel (-1,-1) filed in the same spec; out-of-range values HALT (no silent acceptance).
- Same-brain only: no child brain, no code rewrite, no gradient training in v1.2. (Twin/offline-copy rival QUEUED as separate SELF-TWIN proposal, not folded here.)
- Locked verdicts SELF-CARRY (carry + sensitivity + no-harm all pass) / BLOCKED-{CARRY,SENS,HARM} with named blocker. Same bars as v1.1: 84/84 + 84/84 + 12/12.
- Firewall: carry numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH verdict immutable; this verdict moves nothing except licensing a diagnose/act follow-up (parked, needs own prereg).

## Verified claims (numbers sacred)
- MOUTH-TRUTH: separation 0.5855>0.001 PASS; truth 12/12 held correct margins>0 (min 0.5708); admit 72/72; trials 72/72 green loc==lie-row (kernel 148184142, 0 GPU).
- MOUTH-OPEN: UP 8/24 exact cross-run SHA-identical; DOWN live True; SELF 7/7 (kernel 148176300, 0 GPU).
- SELF-1 v1.1 EXECUTED BLOCKED-SENS (kernel 148190769, 0 GPU): base byte-exact (sep 0.5855, 12/12, commit 2d8d77e7, admit 72/72); carry readback+rebuild-stable 84/84 True; noharm clean-labels 12/12 True; sens False — SPEC bug (all 72 lied levels quantize to L=0/w13=0, identical to (0,0) zero baseline). No science beyond the filed artifact is claimed.
- FULL v1.1: stub displacement gaps ≈0 — health must come from prototype separation + hash, not displacement; filed as rival.

## Done / Next
Done: v1.0 barrage 7/3 (ingestion-paradox thrust adopted) → v1.1 re-close 4/4 STANDS + confirm 2/2 CONSISTENT (battery CLOSED STANDS v1.1) → v1.1 EXECUTED BLOCKED-SENS (spec bug filed, no new battery owed on the bug — this v1.2 is the repair). Next: v1.2 delta battery → confirm → countersign → carry spec + health rule + ingestion trial → verdict → closeout. NO compute until countersign; CPU-only.

## The ask
Hammer this premise + attached SELF-1 proposal v1.2. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a SELF-CARRY verdict uninterpretable (does the sentinel repair restore meaning or just make a weak gate pass? gate trivial? readback passes but graphs identical?).
<=150 words, numbered. No ELI5.
