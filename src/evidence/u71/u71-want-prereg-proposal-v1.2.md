# U71-WANT prereg PROPOSAL v1.2 (delta — NOT licensed, needs delta battery + confirm + fresh countersign)

Track: same loop as v1.1, shuffle operator only. Local CPU; no Kaggle.

## Diagnosis (carried)
v1.1 silence is T27b working on an over-destructive control: rotation unties every tie, so ASK can never fire on any shape. Control, not loop, blocks ASK.

## Change (delta only, each gated)
- **P0 spec v1.2 (filed before code):** `u71-want-spec-v1.2.md` — shuffQ = adjacent-swap definition + T27b control = swap. Queries v1.1 verbatim (sd 0.2, seeds frozen). FEEL/T27a/d/e/f verbatim. No threshold/bar/menu moves.
- **T27b v1.2 (HALT):** same text with swap control (same seed stream, still tied → not noise; untied → noise, no ask).
- **P1 same 36-query trial.** Bars unchanged: ASK ≥9/12 + silent + false-want ≤1/12; else SILENT; BLOCKED on gate fail.

## Design / Outcomes / Provenance (unchanged except shuffle)
- Local CPU, 0 GPU, firewall identical. ASK licenses counting-head; SILENT retires loop; BLOCKED on gate fail.
- New files: spec v1.2 + module patch (swap only) + ledger + analysis + closeout.

Next (nothing licensed): delta battery 4/4 → confirm 2/2 → countersign exact v1.2 → retry. NO compute until countersign. NO PUSH without order + PAT.
