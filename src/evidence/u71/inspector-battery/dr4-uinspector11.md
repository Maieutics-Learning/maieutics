# Inspector v1.1 delta dr4

1. **Verdict: STANDS.** The delta correctly decouples the shuffle from the sort order (pre-distance displacement), making the T26d "grave flip" mathematically plausible without smuggling a pass via post-sort luck.

2. **Honesty Check:** Per-op clean expectations are priced honestly. By restricting "cut4" breaks to class-4 and allowing "zero" breaks to be non-gated (reported only), the spec avoids the paradox of requiring absolute cleanliness during destructive operations.

3. **Hardest Falsifier:** The **Shuffle-Clean 12/12** constraint. Because the shuffle is now a pre-distance displacement (rotating the query vector by seed), any leak of the seed or failure of the rotation to maintain vector magnitude/orthogonality will trigger a clean-baseline failure, instantly reverting the status to BLOCKED. If the rotation isn't a perfect isometry, 12/12 is impossible.
