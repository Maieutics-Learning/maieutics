# Premise — U71 threshold/power freeze (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute. Next: battery → patch → re-close → countersign exact version → execute freeze only.

## Project (2-3 lines)
U71-0 PASS fixed the world + referee (canonical single-draw dwell-25 gen, age-augmented 156-state filter, lagged cue + t=0, archives hash-equal, oracle 0.9445/0.0288/delay-med-3/FA-0.6/gap-+0.2263). Freeze locks the neural bars + power + seeds that all U71-1 arms (N/M/F) must meet, so later wins can't move the goalposts.

## Scope agreement
- Ability-not-drive, no bio-mechanism claims. Freeze sets numbers + N + verdict boundaries ONLY. No training, no weight updates, no Monty mechanism taken.
- U71-0 numbers are descriptive input, not bars to beat by construction. Bars below are proposed from oracle headroom + U70 precedent (F14 probe 0.70 / gap 0.05 / ctx 0.85), tightened where U71 oracle headroom allows.
- Monty full-size stays parked as conditional fallback (see U71-1 premise). Nothing in freeze licenses it.

## Verified claims (numbers sacred, regime-bound)
- U71-0-PASS 20/20: ctxAcc 0.9445 / valid ECE 0.0288 / MCE 0.300185 / meanConf 0.9581 / detDelay med 3 mean 4.13 cens 0 / FA g10 0.6 g5 1.25 g15 0.333 / rhoAcc 0.6452 rhoMAE 0.094 / masked 0.9444 / mislead 0.8694 / low-rho 0.9375 / post-switch 0.0435 / oracle-act 0.9445 vs cue-act 0.7182 gap +0.2263 / 79 switches, 37 blocked (`d-u71-0-oracle.json`, `self-u71-0-closeout.md`).
- F12 valid-calibration precedent: 10 bins max-prob, empty 0, ECE sum, MCE max, calBins + calTrace[conf,hit], bins-sum-T, trace-length-T, 1e-4, fixed-0.95 forbidden.
- U70 F14 bars precedent: probe >=0.70 + TRUE-gap >=0.05 + ctx >=0.85 (TRAIN/HELDOUT). F10 vote rescue 0.8832 vs single 0.7183 (independent vote, NOT displacement-aware).

## Done / Next
Done: U71-0 correction + Monty intake analogy-only. Next: this freeze (v1.0), then U71-1N/M/F (separate prereg, same frozen bars). Parked: full-Monty conditional, U71-2, U65–U69, emergence-doc, Phase-2.

## The ask
Hammer this premise + attached freeze proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make the frozen bars uninterpretable or unpowered. <=150 words, numbered. No ELI5.
