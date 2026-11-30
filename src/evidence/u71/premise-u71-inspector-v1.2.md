# Premise — U71-INSPECTOR v1.2 minimal shuffle (delta, NOT licensed)

Status: v1.2 DELTA-DRAFT, NOT licensed. No compute. Next: delta battery (4) → confirm (2) → countersign exact v1.2 → retry.
Depends on: v1.1 BLOCKED (rotation flips 10/12 graves but shuffle-clean 3/12; rotation destructive by design; T26a/b/c green).

## One change (nothing else moves)
Shuffle = minimal displacement (adjacent-swap dims i,i+1, i=seed%11), NOT rotation. Rationale frozen here: rotation rewrites the whole query (destroys clean alignment by construction); adjacent-swap preserves norm + local structure while still perturbing displacement mapping — an honest stability control. Zero/cut/forceduo unchanged. Per-op clean expectations carried from v1.1 (shuffle-clean 12/12 gated; zero/cut breaks reported by class; baseline 12/12 gated).
- T26d v1.2 PASS iff: each op flips ≥1 grave AND shuffle-clean 12/12 AND baseline clean 12/12 AND cut non-4 10/10 intact (zero breaks reported). Fail = HALT.
- T26a/b/c, bars, graves, clean/sick construction unchanged. No Kaggle, no new arms.

## Verified (carried)
- v1.0: hook 72=rows, det 50/50, no-English PASS, graves 12/12-4, clean 12/12.
- v1.1: rotation flips 10/12 (fix proven) but shuffle-clean 3/12 (over-destructive, disclosed).

## Done / Next
Done: v1.2 delta drafts. Next: delta 4/4 → confirm 2/2 → countersign exact v1.2 → retry. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this delta only (is adjacent-swap a weaker-but-honest control or tuning-to-pass? does shuffle-clean 12/12 gate still mean anything?). Verdict STANDS / NEEDS-PATCH + hardest falsifier. <=150 words, numbered. No ELI5.
