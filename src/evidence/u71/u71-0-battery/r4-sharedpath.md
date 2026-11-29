# U71-0 v1.0 barrage r4-sharedpath.md — verbatim

Angle: SHARED-PATH ARCHIVE EQUALITY (T0d). Focus ONLY on: every arm eval manifest lists identical archive hashes, equality = array equality via hash (never seed equality), all oracle + later neural evals read archives. Is the manifest/hash rule sufficient to catch divergence? Hardest falsifier?

---

1. Verdict: STANDS.

2. Analysis: The manifest/hash rule is sufficient because it decouples "generation" from "evaluation." By requiring array equality (hash of the realized path) rather than seed equality, the protocol ensures that every arm (oracle or neural) is operating on the exact same physical data trace, regardless of the RNG implementation or floating-point drift across different environments. Since all evals must read from these frozen archives, divergence is impossible unless the archive itself is corrupted.

3. Hardest falsifier: A cross-arm manifest audit.
`assertion: set(arm_eval_manifest.archive_hash) == {single_canonical_hash}`
If any arm's manifest contains a hash not present in the others, or if `array_equal(archive[hash_A], archive[hash_B])` fails for identical seeds, the U71-0 framework is unrunnable.
