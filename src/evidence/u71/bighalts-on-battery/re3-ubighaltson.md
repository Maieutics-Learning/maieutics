# ON re-close re3 (verbatim)

1. **Verdict:** STANDS.
2. **Reason:** T30e explicitly mandates SILENT-on-MISSING and forbids invented vectors/IDs, while T30d’s import ban prevents the observer from accessing the simulation internals required to synthesize "shadow-buffer" fabrications.

**Hardest Falsifier:** A "Silent Pass" where the observer reports MISSING for all per-step data (satisfying T30e) but the per-episode 38-column summary (T30d) contains values that could only have been derived from those missing per-step vectors, proving the observer has a hidden side-channel to the simulation state despite the import ban.
