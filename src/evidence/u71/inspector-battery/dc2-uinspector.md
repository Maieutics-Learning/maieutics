# Inspector v1.0 confirm dc2

1. **Verdict: STANDS.**

2. **Hardest Falsifier:** The "Theatre Trace" risk—specifically whether the `do()` buttons actually mutate the loop's internal state or merely trigger a post-hoc renderer to simulate a label flip using the same fixed seeds. If T26d (intervention-causality) is bypassed by a renderer that knows the "correct" answer for a specific seed and simply swaps the display string without the loop actually processing the perturbed evidence, the `INSPECTOR-OPEN` verdict becomes a hallucination of control. The only way to invalidate this is to prove the loop's final `argmax` changes *because* of the `do()` operation, not because the renderer is lying about the result.
