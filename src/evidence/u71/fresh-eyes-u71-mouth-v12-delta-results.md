# Fresh-eyes — U71-MOUTH v1.2 delta results (4/4 STANDS, tuning-to-pass cleared, 2026-11-28)

Gloss: v1.1 -> v1.2 = float32/C-order canon on T20c (MESH spec v1.3 precedent). No bars moved, no arms, no training.
Trigger: kernel v1 BLOCKED-DOWN on live_equal False + rowsum False (diffs ~1e-7 = float32 store vs float64 compare, disclosed check bug; UP perfect 8/24).

## Verdicts
DR1 STANDS / DR2 STANDS / DR3 STANDS / DR4 STANDS — 4/4 STANDS. Tuning-to-pass explicitly ruled on and cleared: gloss matches the filed precedent, not a moved bar.

## Residuals (all already-enforced by v1.1 SELF five)
Shadow-ledger / pointer-identity / cached-view (DR1-DR4 falsifiers): covered by ledger-hidden query phase (kernel never downloads the JSONs; ledger_opens=0 filed) + edge-following + row-sum-via-traversal + perturbation-dynamic + live-weight. No v1.3 patch. DR4 node_id->row_index note filed as explicit reading of check (iv), not new code.

## Confirm 2/2 CONSISTENT (dc1-dc2)
v1.2 = canon gloss only; BLOCKED-DOWN signature = float32/float64 cast error; UP perfect isolates failure to comparison logic.

Next: countersign exact v1.2 (premise + proposal + spec v1.2) → submit staged kernel v2 (3-line canon fix, diff in scratch/mouth-kernel-v1-v2.diff) → closeout. Kernel v2 NOT submitted.
