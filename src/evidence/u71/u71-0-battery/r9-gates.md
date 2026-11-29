# U71-0 v1.0 barrage r9-gates.md — verbatim

Angle: GATES + VERDICTS + SPEC FREEZE (Sec6/Sec8 + Sec7 freeze). Focus ONLY on: G0-HALT as ONLY gate (all T0a-T0g + identical hashes + complete table + spec/derivation filed), no TRAIN/GENERALIZES verdicts in U71-0, PASS licenses threshold-freeze only (not neural training), dwell/lag/t0/RNG locked (change = new version + re-battery). Does G0/verdict logic over- or under-license? Hardest test?

---

1. Verdict: STANDS.

2. Analysis: The logic is correctly constrained. G0-HALT is the sole operational gate, functioning as a technical verification of the environment rather than a performance verdict. By decoupling the oracle table (descriptive) from neural training (prohibited) and threshold-freezing (subsequent step), the proposal avoids over-licensing. It prevents "leakage" from U70 by mandating hash-based identity and explicit lag/dwell rules. The firewall is absolute: no neural compute is authorized under U71-0, only the generation of the ground-truth archive.

3. Hardest falsifier: A cross-arm hash mismatch of the archived paths. 
`grep "hash_mismatch" eval_manifest.log` or `assert(archive_hash_arm_A == archive_hash_arm_B)`. 
If any two arms produce different archives for the same seed, the canonical generator is not truly singular, rendering the "corrected" oracle uninterpretable and triggering an immediate G0-HALT.
