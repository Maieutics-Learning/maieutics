# U71-INSPECTOR prereg PROPOSAL v1.2 (delta — NOT licensed, needs delta battery + confirm + fresh countersign)

Track: same feasibility as v1.1, shuffle operator only. Local CPU; no Kaggle.

## Diagnosis (carried)
v1.1 rotation proves steering (10/12 flips) but is over-destructive (shuffle-clean 3/12). Gate, not tool, blocks OPEN.

## Change (delta only, each gated)
- **P0 spec v1.2 (filed before code):** `u71-inspector-spec-v1.2.md` — shuffle = adjacent-swap(i,i+1) definition + T26d v1.2 text. T26a/b/c verbatim. No other edits.
- **T26d v1.2 (HALT):** each op flips ≥1 grave AND shuffle-clean 12/12 AND baseline clean 12/12 AND cut non-4 10/10 (zero reported). Fail = HALT.
- **P1 same build** (3 graves + clean, 72 rows). Locked verdicts OPEN / BLOCKED. Descriptives unchanged.

## Design / Outcomes / Provenance (unchanged except shuffle + T26d v1.2)
- Local CPU, 0 GPU, firewall identical. OPEN licenses want work + locus targeting; BLOCKED retires wiring.
- New files: spec v1.2 + module patch (swap only) + ledger + analysis + closeout.

Next (nothing licensed): delta battery 4/4 → confirm 2/2 → countersign exact v1.2 → retry. NO compute until countersign. NO PUSH without order + PAT.
