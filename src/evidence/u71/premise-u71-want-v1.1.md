# Premise — U71-WANT v1.1 margin-matched retry (delta, NOT licensed)

Status: v1.1 DELTA-DRAFT, NOT licensed. No compute. Next: delta battery (4) → confirm (2) → countersign exact v1.1 → retry local trial.
Depends on: v1.0 SILENT closeout (gates green, ask 0/12, synthetic gaps 0.34-0.37 outside frozen 0.05-0.15 band; loop honest).

## One change (nothing else moves)
Queries margin-matched to filed Q scale only:
- 12 composites rebuilt as W4 + scaled noise (sd calibrated so gaps land 0.08-0.12, filed Q ~0.094) + d0 in (0.05,1.0); seeds 9300+k (new stream, no tuning to individual seeds — calibration on pooled gap only, reported).
- 12 clean + 12 sick unchanged (same seeds/construction as v1.0).
- FEEL thresholds FROZEN (GAP_MAX 0.15, BAND 0.05-0.20, ENT_MIN 1.5). No bar moves, no new menu, no gate changes. Tests ASK path the v1.0 shapes could not reach.
- Expectation (not a bar change): composites ask shape-0 ≥9/12 if loop works; clean/sick stay silent.

## Verified (carried)
- v1.0 ledger: ask 0/12/0/12/0/12, clean intact 12/12, false-want 0, T27a/b/c/d/e green.
- Filed Q: labels 12x[4], margins ~0.0944, top2 0/12.

## Done / Next
Done: v1.1 delta drafts. Next: delta 4/4 → confirm 2/2 → countersign exact v1.1 → retry. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this delta only (does margin-matched calibration tune to the answer? is pooled-gap calibration priced honestly? does ASK ≥9/12 still mean generic, not memorized?). Verdict STANDS / NEEDS-PATCH + hardest falsifier. <=150 words, numbered. No ELI5.
