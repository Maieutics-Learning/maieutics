# U71-WANT-1.3 prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: generic lack->want loop on real filed vectors (breaks synthetic-tie deadlock). Kaggle CPU lane for provenance; local replay allowed. No training, no gradients.

## Diagnosis
WANT v1.0/v1.1/v1.2 are all SILENT on synthetic shapes: v1.0 gaps outside band, v1.1 rotation unties every tie, v1.2 swap gentler but synthetic sd-0.2 ties still fragile (felt 5/12, still 0/12). Silence is uninterpretable (loop dead vs shapes wrong). Filed real struggles exist (Q-COMP composites abstain 12/12 with ~0.09 margins) and were never fed to the WANT loop. Test the loop where struggle is filed, not synthesized.

## Change (spec + gates + one trial, each gated)
- **P0 want-1.3 spec (filed before code):** 6 steps verbatim v1.2 (FEEL thresholds FROZEN, swap control pre-distance i=seed%11, same RNG stream). Queries = filed real vectors only: 12 Q-COMP composites (WISH-Q ledger ids/margins), 12 clean singletons (9100+k family), 12 sick TWINS (hash-mismatch, 12 sampled from 72). Exact ids/seeds/retention filed. No synthesis, no threshold/bar/menu moves.
- **T27 1.3 gates (HALT):** T27a/b/d/e/f verbatim v1.2 (T27b control = swap on real vectors; still-tied real ties -> not noise; untied -> noise, no ask). T27c attribution (sick silent + clean silent + composite ask-rate separate). Fail = HALT.
- **P1 one trial (Kaggle CPU, 0 GPU planned):** 36 queries, same locked verdicts/bars v1.2 (ASK >=9/12 + silent + false-want <=1/12 else SILENT; BLOCKED on gate fail). Transparent emit via MOUTH-CHEAP channel (poll hook, JSON-after). No wave beyond trial in v1.0.

## Design
Single diff (real-Q loader + feel/attribute/emit module + T27 + spec), stub training/graphs unchanged, W6 read-only. Kaggle CPU kernel (or local replay for audit), 0 GPU. 36-query max. Firewall: absolute bars only; WISH-Q/WISH-D/WANT v1.x/INSPECTOR/MOUTH-CHEAP verdicts immutable; shape-0 = counting-head mapping descriptive only; K3 stands.

## Outcomes (FIREWALL)
- WANT-ASK or WANT-SILENT (+ BLOCKED) with descriptives (ask-rate per kind, confidence histogram, false-want rate, still-tied rate on real vectors).
- ASK licenses counting-head proposal (shape-0 consumer, own prereg); SILENT retires real-Q loop (filed grave, mechanism study only). Neither moves filed verdicts nor flips K3.
- Big-rewire (MOUTH-PORT) runs in parallel track (own battery/countersign); neither blocks the other.

## Provenance
New files: premise + proposal v1.0 (this track) + spec + module + T27 receipts + Kaggle CPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer.

Next (nothing licensed): WANT-1.3 battery → countersign exact v1.0 (covers spec + trial) → execute → closeout. NO compute, NO Kaggle submit until countersign. NO PUSH without order + PAT.
