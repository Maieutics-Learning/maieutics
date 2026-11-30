# U71-INSPECTOR prereg PROPOSAL v1.3 (delta — NOT licensed, needs delta battery + confirm + fresh countersign)

Track: same build as v1.2, gate text only. Local CPU; no Kaggle.

## Diagnosis (carried)
v1.1 + v1.2 prove the clause fails operator-independently (3/12, 4/12) while steering holds (10/12 both) and competence holds (baseline 12/12 twice). The gate, not the tool, blocks OPEN.

## Change (delta only, each gated)
- **P0 spec v1.3 (filed before code):** `u71-inspector-spec-v1.3.md` — T26d v1.3 text only. Everything else verbatim v1.2.
- **T26d v1.3 (HALT):** each op flips ≥1 grave AND baseline clean 12/12 AND cut non-4 10/10; shuffle/zero clean reported by class. Fail = HALT.
- **P1 same build** (swap operator, 3 graves + clean, 72 rows). Locked verdicts OPEN / BLOCKED. Descriptives unchanged.

## Design / Outcomes / Provenance (unchanged except T26d v1.3)
- Local CPU, 0 GPU, firewall identical. OPEN finishes the microscope (licenses want/locus work as infra); BLOCKED retires wiring.
- New files: spec v1.3 + ledger + analysis + closeout (module unchanged v1.2 swap).

Next (nothing licensed): delta battery 4/4 → confirm 2/2 → countersign exact v1.3 → retry. NO compute until countersign. NO PUSH without order + PAT.
