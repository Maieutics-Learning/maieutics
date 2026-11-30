# U71-WANT prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: generic lack→want loop (science claim about asking, not a tool request). Base: filed stub Q-COMP + singletons + sick TWINS; local CPU; no Kaggle in v1.0.

## Diagnosis
WISH proved the mouth can flag (Q-FLAG) but never ask: Q-COMP 0/12 set-match, E-FAIL 0.0 < null, FREE-NONE everywhere. Missing piece is attribution: WISH-Q/C lacked sick-vs-healthy gating and noise-vs-lack proof, so silence was uninterpretable (sick? noise? missing tool?). Hardcoding `if mixture → ask counting` memorizes this exam. Need a generic 6-step loop with frozen thresholds that would fire on a new lack unseen.

## Change (spec + gates + one trial, each gated)
- **P0 want spec (filed before code):** 6 steps, all ids/vectors: (a) FEEL struggle — evidence flatline + top-2 tie + margin band + entropy high + motor revisit, thresholds frozen; (b) PROVE not noise — same struggle across seeds/moves, retention check + do(shuffle) still stuck (if shuffle fixes it = noise, no ask); (c) ATTRIBUTE — sick? → abstain no ask (SELF-2 rule); healthy + clean singletons 12/12 but composites 0/12 → input-ok tool-missing; (d) NAME — fixed menu ids 0..3 (0 second-label / 1 new-pattern / 2 move-again / 3 finer-pose), confidence = margin gap to threshold; (e) EMIT — want-id + confidence into graph memory polled in code (T18 pattern), JSON after; (f) GATE — healthy-only L=2, sensitivity-checked, English-never-gates. Exact signatures + RNG + retention filed.
- **T27 want gates (HALT):** T27a struggle-defined (each threshold bound to filed Q-COMP numbers, no post-hoc tuning); T27b noise-proof (shuffled control silent where unshuffled asks — grep shuffle path = same RNG stream); T27c attribution (sick 72/72 silent + clean 12/12 silent + composite ask-rate reported separately); T27d menu-closed (emit path accepts ids 0..3 only, grep English want-strings in loop = NONE); T27e transparent-emit (hook log proves graph-memory write same step, JSON-after); T27f false-want (clean+novel false-ask rate filed like FA, begs-everything = BLOCKED). Fail = HALT.
- **P1 one trial (local CPU only):** 12 Q-COMP + 12 clean + 12 sick, same seeds. Locked verdicts on frozen bars (filed in spec, absolute only): WANT-ASK (composites ask shape-0 at pre-frozen rate, clean+sick silent, T27 all green, false-want ≤ filed FA bar) else WANT-SILENT; BLOCKED on any T27 fail. No wave beyond trial in v1.0.

## Design
Single local diff (feel/attribute/emit module + T27 + spec), stub training/graphs unchanged. No Kaggle, 0 GPU. 36-query max. Firewall: absolute bars only; WISH/F14/KAG verdicts immutable; menu mapping (shape-0 = counting-head today) is descriptive, not a verdict move; K3 stands.

## Outcomes (FIREWALL)
- WANT-ASK or WANT-SILENT (+ BLOCKED) with descriptives (ask-rate per kind, confidence histogram, false-want rate, latency).
- ASK licenses follow-up: counting-head proposal (shape-0 consumer, own prereg); nothing else. SILENT retires this loop (filed grave).
- Neither moves INSPECTOR/PORT/SELF/TWIN/WISH verdicts nor flips K3.

## Provenance
New files: want spec + module + T27 + local ledger + analysis + closeout under `src/evidence/u71/`. No repo code. No weights transfer. Inspector trace schema reused as format only (v1.0 runs without INSPECTOR-OPEN).

Next (nothing licensed): WANT battery → countersign (covers spec + local trial) → execute → closeout. NO compute until countersign. NO PUSH without order + PAT.
