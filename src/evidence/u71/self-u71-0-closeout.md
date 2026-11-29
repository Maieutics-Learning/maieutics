# U71-0 closeout — U71-0-PASS (2026-11-28, countersigned v1.1 EXACT)

Execution authorized by owner "lets go ahead and do this ... lets run our rooms" on exact v1.1
(`u71-0-prereg-proposal-v1.1.md` + `premise-u71-0-v1.1.md`). Battery CLOSED STANDS v1.1 pre-compute.
Driver edits post-battery/pre-compute match v1.1 exactly (generator/oracle/test code only; no neural code touched).

## What was built (correction only, no neural training)
- `u71-generator.js` (new): canonical `u71GenPath`/`u71GenObs`/`u71Archive`. One switch draw per trial,
  dwell-25 in exactly one place + `blockCount`, locked 6-step event order, lagged cue + filed t=0 rule
  (`cueCtx = t==0 ? ctx[0] : ctx[t-1]`), new RNG bases 71000/73000, FNV-1a archive hashes.
- `u71-oracle.js` (new): dwell-aware `(context, dwell-age)` semi-Markov filter (156 states, age cap 25),
  derived from the generator law; hypothesis-internal lagged cue (no ground-truth peek); constant-hazard forbidden.
- `u71-task-spec.md` (new): locked params/order/t0/archive schema/oracle equations/valid-calibration verbatim/F12.
- Ledgers: `d-u71-0-oracle.json` (20 per-seed rows + pooled) + `d-u71-0-gates.json` (T0 lines + T0f + pooled).

## Gates (G0-HALT, all green, 0 invalid)
T0a dwell (0 violations, blockCounts match, ages match recompute) / T0b lag (cueCtx lagged everywhere,
t=0=c0, pinned s7) / T0c determinism (20/20 byte-identical, hashes stable; grep clean: no U70 path-gen,
no memoryless hazard, no fixed-reference ECE) / T0d manifest (20/20 identical) / T0e brute-force
(6-trial enumeration strict-12dp + age law) / T0f headroom (oracle-act 0.9445 > cue-act 0.7182) /
T0g retention (300-length, no NaN, switches==ctx-diffs, bins-sum-T, trace-length-T). 20/20 rows, 0 invalid.

## Oracle recompute (descriptive, no bars, no verdict weight)
Pooled (20 seeds): ctxAcc 0.9445 / valid ECE 0.0288 / MCE 0.300185 / meanConf 0.9581 /
detDelay med 3 mean 4.13 censored 0 / FA/100 g10 0.6 g5 1.25 g15 0.333 /
rhoAcc 0.6452 rhoMAE 0.094 / masked 0.9444 / mislead 0.8694 / low-rho 0.9375 /
post-switch (stale-cue) 0.0435 / oracle-act 0.9445 vs cue-act 0.7182 gap +0.2263 /
79 switches, 37 dwell-blocked draws logged.

## Reading (descriptive only)
A/B/C closed in-code: single-draw paths (B) remove the U70 double-draw desync; age-augmented filter (A)
replaces the constant-hazard misspecification; lagged cue (C) matches the specified 1-trial lag.
Consequences vs U70 oracle (0.9498/0.0614-fixed/delay-med-2/FA-0.7): corrected ctxAcc 0.9445,
valid ECE 0.0288 (same family as F12 valid 0.0208), delay med 3 (stale cue fights the reward at switches —
post-switch accuracy 4%: the filter is wrong ON the switch trial, then recovers), FA 0.6.
Headroom is large (+0.226 act gap), so the corrected task is solvable and worth freezing thresholds for.
No neural consequence is licensed here.

## Verdict: U71-0-PASS
G0 holds (all tests green, archives identical, table complete, spec/derivation filed).
Licenses the threshold/power-freeze step ONLY. No neural training licensed.
Next (each own prereg + battery + countersign; nothing licensed): threshold/power freeze (needs owner order)
→ U71-1 neural arms → U71-2 interventions/transfer → gated U71-3. Monty ideas stay parked as analogy-only.

NO PUSH without explicit owner order + PAT.
