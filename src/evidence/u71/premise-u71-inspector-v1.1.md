# Premise — U71-INSPECTOR v1.1 repair (delta, NOT licensed)

Status: v1.1 DELTA-DRAFT, NOT licensed. No compute, no driver edit. Next: delta battery (4) → confirm (2) → countersign exact v1.1 → retry local build.
Depends on: v1.0 BLOCKED closeout (T26d spec bug, T26a/b/c green, trace live).

## One change (nothing else moves)
T26d repaired only:
- shuffle = pre-distance displacement perm (rotate query vector by seed, as proven in want-v1.js), NOT post-sort reorder. Must flip ≥1 grave.
- Per-op clean expectations (frozen here): shuffle-intact (clean 12/12 under shuffle), zero-break-expected (clean may break; baseline 12/12 proves competence), cut4-break-expected (clean class-4 2/12 may flip; other 10/12 intact), forceduo-constructive (grave flips by construction; clean baseline reported separately).
- T26d v1.1 PASS iff: each op flips ≥1 grave AND shuffle-clean 12/12 AND baseline clean 12/12 AND zero/cut break only on expected classes (reported, not gated beyond that).
- T26a/b/c unchanged. Bars unchanged (INSPECTOR-OPEN / BLOCKED). No new arms, no Kaggle, no Big Monty.

## Verified (carried, unchanged)
- v1.0 ledger: hook 72 = rows 72, determinism 50/50, no-English strict PASS, graves 12/12 label-4, clean baseline 12/12.
- Numbers sacred, no re-tuning.

## Done / Next
Done: v1.1 delta drafts (premise + proposal). Next: delta 4/4 → confirm 2/2 → countersign exact v1.1 → retry. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this delta only (does v1.1 T26d settle theatre without smuggling a pass? are per-op clean expectations priced honestly?). Verdict STANDS / NEEDS-PATCH + hardest falsifier. <=150 words, numbered. No ELI5.
