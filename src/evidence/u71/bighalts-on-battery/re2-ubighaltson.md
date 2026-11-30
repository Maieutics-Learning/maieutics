# ON re-close re2 (verbatim)

1. STANDS.
2. T30e (SILENT-on-MISSING) and T30d (import grep) already provide the necessary structural and behavioral constraints to prevent interpolation/shadow-buffer fabrication without needing additional patches.

**Hardest Falsifier:** A "ghost-hit" where the observer identifies a correct object ID through a side-channel leak (e.g., memory address alignment or timing) despite the per-step vector being MISSING, thereby producing a "correct" result through a fabricated path that bypasses the SILENT-on-MISSING trigger.
