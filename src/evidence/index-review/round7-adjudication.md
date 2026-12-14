# Round 7 adjudication — Gemini+Groq on current page, 2026-12-14 (check-only, NO patch)

Artifact: `frozen-index-2026-12-14b.html` (byte-verified identical to live page at fire time).
Leg G: gemini-flash full-file correctness → NEEDS-PATCH (4 findings).
Leg H: groq new-blocks comprehension → vault MOSTLY-CLEAR, prereg CONFUSING, methods MOSTLY-CLEAR, run log CONFUSING, 15 ambiguity items.

## Leg G rulings

1. Client-side token exposure / hermetic-isolation violation → REJECT on facts.
   Keys live in browser IndexedDB (kv-plugin, per-origin), never in files/chat/logs/DOM;
   test buttons call only the provider's own documented endpoint with standard bearer
   auth. "Side-channel capture" asserted, not demonstrated. Category error: the page
   is a checklist UI, not the rig — compute runs on pool/Kaggle lanes.
2. Post-hoc goalpost moving (v2 20% bar → v3 reported-only) → REJECT, same record as
   round-5 finding 2 (bar pre-registered in prereg v3, fresh-eyes-checked, countersigned
   pre-fire). New sub-claim (nonzero rewshuf floor = reward leakage / autocorrelated
   termination) → PARTIAL as hypothesis: v2 closeout already files a quantitative
   mechanism (visitation-count asymmetry, signed null margin +0.60 CI [0.49,0.71])
   the reviewer didn't engage. Leakage/autocorrelation untested — Wave-4/P1
   discriminator, not a defect in wave 3's verdict.
3. Methods gaps (occupancy controls for reward-shuffle; P1 entropy divergence =
   distinct-dynamics-not-representation; P3 permutation baseline for isomorphic
   graphs) → ACCEPT as future-prereg inputs, REJECT as artifact defects (ungated
   future stages, already scoped). The entropy caution is genuinely useful for the P1 bar.
4. Cheapest-next (decoupled zero-reward MDP × 100k steps, reinstate 20% × 50 seeds)
   → REJECT as specified: absolute-bar reinstatement repeats the evidenced v2 error;
   pure-drift already covered by the zero-LR arm (identical env/stream, LR=0).
   PARTIAL: keep the termination-autocorrelation version (finding 2's sub-claim).

## Leg H rulings

- Summary accurate (rules i–iv correct, scope limits correct). One imprecision: says
  wave-3 comparison was "shuffled-action" — it was reward-shuffled (v1→v3 blur);
  substance unaffected (its own rule statement says shuffle rewards).
- 15 ambiguity items: known residue class (house jargon), mostly priced — the brief
  gave isolated blocks, so several flagged terms ARE defined in the withheld full
  page (legend, ELI5 definitions, vault paragraph). Downgraded to signal-only.
- Genuine catches (glosses owed, next wording pass): "reviewer battery" (my own new
  coinage in the vault explainer, undefined — self-catch), "license-pile rule"
  (house coinage), and the mechanism behind "random actions still pick up rewards"
  (the off-policy subtlety is stated as fact, never explained — one clause owed).
  "seed-7-class artifact" gloss already owed from round 5.

## Score

Adoptions 0 (check-only). New inputs: P1 entropy-divergence caution, termination-
autocorrelation discriminator, 3 wording glosses (reviewer-battery, random-rewards
mechanism, license-pile). No round-5/6 ruling overturned (G2 = already-rejected repeat).
Three rounds, three legs, zero sustained charges against the filed record.
