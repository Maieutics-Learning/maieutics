# Premise — U71-INSPECTOR v1.3 gate fix (delta, NOT licensed)

Status: v1.3 DELTA-DRAFT, NOT licensed. No compute. Next: delta battery (4) → confirm (2) → countersign exact v1.3 → retry.
Depends on: v1.1 BLOCKED (rotation, shuffle-clean 3/12) + v1.2 BLOCKED (swap, shuffle-clean 4/12, flips 10/12/12/12, baseline 12/12, cut non-4 10/10, T26a/b/c green twice).

## One change (nothing else moves)
T26d repaired to match what two operators proved: steering necessarily moves some cleans.
- T26d v1.3 PASS iff: each op flips ≥1 grave AND baseline clean 12/12 (no intervention) AND cut non-4 10/10 intact; shuffle-clean + zero-clean reported by class (descriptive, never gated).
- T26a/b/c, graves, queries, swap operator (adjacent-swap v1.2), bars (OPEN / BLOCKED) unchanged. No new arms, no Kaggle.
- Rationale frozen: baseline-clean proves competence; per-class reports prove specificity; intactness-under-intervention demanded the impossible (rotation 3/12, swap 4/12 — operator-independent failure).

## Verified (carried)
- v1.2 ledger: flips 10/12/12/12, baseline 12/12, T26a/b/c green. Numbers sacred.

## Done / Next
Done: v1.3 delta drafts. Next: delta 4/4 → confirm 2/2 → countersign exact v1.3 → spec v1.3 → retry. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this delta only (does dropping intactness-to-report smuggle a pass, or does baseline + per-class reporting settle specificity? is there any steering operator that COULD keep 12/12?). Verdict STANDS / NEEDS-PATCH + hardest falsifier. <=150 words, numbered. No ELI5.
