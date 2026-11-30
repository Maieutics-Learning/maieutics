# U71-INSPECTOR prereg PROPOSAL v1.1 (delta — NOT licensed, needs delta battery + confirm + fresh countersign)

Track: same infra feasibility as v1.0, T26d repaired only. Base: filed v1.0 ledger + spec; local CPU; no Kaggle.

## Diagnosis (carried)
v1.0 trace live (T26a/b/c green) but T26d unsatisfiable as locked: post-sort shuffle inert (0/12 flips), destructive ops cannot leave clean intact.

## Change (delta only, each gated)
- **P0 spec v1.1 (filed before code):** `u71-inspector-spec-v1.1.md` — T26d v1.1 text only (shuffle pre-distance; per-op clean expectations above). T26a/b/c verbatim. No other edits.
- **T26d v1.1 (HALT):** each op flips ≥1 grave AND shuffle-clean 12/12 AND baseline clean 12/12 AND zero/cut breaks confined to expected classes (zero: any; cut4: class-4 only). Fail = HALT (BLOCKED).
- **P1 same feasibility build** (3 graves + clean control, 72 rows). Locked verdicts INSPECTOR-OPEN / BLOCKED on frozen bars. Descriptives unchanged.

## Design / Outcomes / Provenance (unchanged from v1.0 except T26d v1.1)
- Local CPU, 0 GPU, no training, firewall identical (absolute bars; F14/WISH/KAG immutable; K3 stands).
- OPEN licenses want-retry + locus targeting; BLOCKED retires this wiring.
- New files: spec v1.1 + module patch (shuffle pre-distance only) + ledger + analysis + closeout.

Next (nothing licensed): delta battery 4/4 → confirm 2/2 → countersign exact v1.1 → retry. NO compute until countersign. NO PUSH without order + PAT.
