# Premise — U71-WANT v1.2 minimal shuffle (delta, NOT licensed)

Status: v1.2 DELTA-DRAFT, NOT licensed. No compute. Next: delta battery (4) → confirm (2) → countersign exact v1.2 → retry.
Depends on: v1.1 SILENT (sd 0.2 pooled 0.1142, ask 0/12, rotation unties every tie — over-destructive control, disclosed).

## One change (nothing else moves)
Same minimal shuffle as inspector v1.2: adjacent-swap(i,i+1), i=seed%11, pre-distance. Rationale: rotation rewrites the query so T27b can never pass on any tied shape (stillTied false everywhere); swap preserves local structure and tests genuine displacement stability. Queries reuse v1.1 (sd 0.2, seeds 9300+k/9100+k/9200+k). FEEL thresholds FROZEN, T27a/b/d/e/f verbatim except T27b control = swap. Bars unchanged (ASK ≥9/12 + clean/sick silent + false-want ≤1/12).
- Expectation (not a bar change): stable ties survive swap → ASK fires; noise ties break → silent. Either outcome is informative.

## Verified (carried)
- v1.0: ask 0/12, clean intact 12/12, false-want 0, gates green (synthetic gaps 0.36 outside band).
- v1.1: pooled calibration hit (0.1142), ask 0/12 because rotation unties all (disclosed).

## Done / Next
Done: v1.2 delta drafts. Next: delta 4/4 → confirm 2/2 → countersign exact v1.2 → retry. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this delta only (is swap an honest stability control or a weaker gate tuned to pass? pooled calibration + swap together — two changes?). Verdict STANDS / NEEDS-PATCH + hardest falsifier. <=150 words, numbered. No ELI5.
