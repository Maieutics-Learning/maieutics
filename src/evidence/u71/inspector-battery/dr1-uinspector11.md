# Inspector v1.1 delta dr1

1. **Verdict: STANDS.** The delta resolves the T26d deadlock by shifting shuffle to pre-distance displacement, making grave flips physically plausible without compromising the clean baseline. Expectations for `zero` and `cut4` breaks are priced honestly; they acknowledge destructive capacity without gating the pass on noise.

2. **Hardest Falsifier:** A "clean-break" on a non-class-4 row during a `cut4` operation. If a `cut4` op flips a grave in a row that was previously clean (and not label-4), the "confined to expected classes" constraint is violated, triggering an immediate HALT.
