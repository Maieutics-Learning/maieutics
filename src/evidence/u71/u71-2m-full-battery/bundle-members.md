# Archival bundle: src/evidence/u71/u71-2m-full-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-u2mfull.md bytes=510 sha1=69579e9273c591afdd5208eaf33112e514491ae3
# - dc2-u2mfull.md bytes=276 sha1=0a1291f24de59adf3e2f07dcd72aec815e053c21
# - r1-u2mfull.md bytes=421 sha1=de8e7a4b147c36642da6a5e8d80710a1d5497afe
# - r10-u2mfull.md bytes=579 sha1=1dddaab1bfba65948f8b7616de67173248e7f6d5
# - r2-u2mfull.md bytes=663 sha1=792e1b51b8a042f98fe4e674b41cd571c6b2af20
# - r3-u2mfull.md bytes=604 sha1=d2ecda2037e7b1dae6e2e51deeb073519a2e4628
# - r4-u2mfull.md bytes=728 sha1=803b9e1871848f4e225f3f54b1e55227afcaa692
# - r5-u2mfull.md bytes=400 sha1=60f63d061019516dd6706863172ecaa390fb6b0d
# - r6-u2mfull.md bytes=520 sha1=1dc044323de792c268cdd49378b7385e661a6c3d
# - r7-u2mfull.md bytes=583 sha1=f52724adb538bd9c490c68df4d7a73f222d3565f
# - r8-u2mfull.md bytes=552 sha1=39c931321eb4617d1610d0986b74ef220d82316d
# - r9-u2mfull.md bytes=602 sha1=72fe7220c796ac8a84c7bf6eb4d9f589a0e9d6c8
# - re1-u2mfull.md bytes=362 sha1=162771c55da3dbe3ea7ac7e0d1c775378843022a
# - re2-u2mfull.md bytes=435 sha1=9742fa42f40dd50c5e0d4e15b0042b2d15437402
# - re3-u2mfull.md bytes=523 sha1=f0f33244148c4cf27b081d821a330dedd0d453bd
# - re4-u2mfull.md bytes=438 sha1=23c9c14915dc20cf55537578dbc6bd92e3bc3900
# Count: 16

@@@BEGIN FILE dc1-u2mfull.md bytes=510 sha1=69579e9273c591afdd5208eaf33112e514491ae3 @@@
# U71-2M-FULL battery dc1 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT.
2. Proposal establishes a strict feasibility gate (F0-F2) and structural validation (T13) to prevent "M-analogy" renaming while isolating the 3D repo from U71-1 code.

**Hardest Falsifier:** T13c (No-rename). If the implementation lacks a functional `EvidenceGraph` and `displacement` logic—relying instead on age-onehot/voting—the "Full Monty" claim is falsified as a rename of M-analogy, triggering an immediate HALT.
@@@END FILE dc1-u2mfull.md @@@

@@@BEGIN FILE dc2-u2mfull.md bytes=276 sha1=0a1291f24de59adf3e2f07dcd72aec815e053c21 @@@
# U71-2M-FULL battery dc2 (fresh confirm, 2026-11-28, sealed, <=100w)

1. CONSISTENT
2. Proposal correctly isolates feasibility/mapping from performance verdicts, maintains U71-1 triple-fail integrity, and implements T13c as a structural safeguard against M-analogy renaming.
@@@END FILE dc2-u2mfull.md @@@

@@@BEGIN FILE r1-u2mfull.md bytes=421 sha1=de8e7a4b147c36642da6a5e8d80710a1d5497afe @@@
# U71-2M-FULL battery r1 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Mapping failure (T13c). If the "full-loop" lacks a functional EvidenceGraphLM/KDTree implementation for displacement-aware hypothesis updating—relying instead on a simple one-hot age vector and weighted vote—the arm is a rename of the M-analogy, regardless of the environment (F0) or smoke (F2) results.
@@@END FILE r1-u2mfull.md @@@

@@@BEGIN FILE r10-u2mfull.md bytes=579 sha1=1dddaab1bfba65948f8b7616de67173248e7f6d5 @@@
# U71-2M-FULL battery r10 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: Mapping-failure. Specifically, if the "faithful mapping" (F1) collapses the EvidenceGraphLM/CMP/displacement mechanism into a simple weighted-vote or one-hot age-encoding (essentially recreating the M-analogy) to fit the 1D U71 task, the "Full Monty" becomes a semantic rename rather than a structural implementation. If T13c cannot programmatically differentiate the EvidenceGraph logic from the previous M-vote logic via static analysis/grep, the arm is uninterpretable.
@@@END FILE r10-u2mfull.md @@@

@@@BEGIN FILE r2-u2mfull.md bytes=663 sha1=792e1b51b8a042f98fe4e674b41cd571c6b2af20 @@@
# U71-2M-FULL battery r2 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Mapping-to-Rename collapse. If the "faithful mapping" (F1) lacks an active, state-updating EvidenceGraphLM (KDTree/displacement/motor policy) and instead relies on the existing U71-1 GRU skull with a modified voting weight, it is a rename of the M-analogy. The falsifier is: `grep "KDTree" | grep "displacement" == 0` during T13c. If the implementation cannot demonstrate a displacement-aware hypothesis update loop independent of the U71-1 age-onehot logic, the "Full Monty" claim is invalidated as a mere architectural rebranding of the M-analogy.
@@@END FILE r2-u2mfull.md @@@

@@@BEGIN FILE r3-u2mfull.md bytes=604 sha1=d2ecda2037e7b1dae6e2e51deeb073519a2e4628 @@@
# U71-2M-FULL battery r3 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The Mapping-to-M-Analogy collapse (T13c). If the "full-loop" implementation lacks a functional EvidenceGraphLM/KDTree for displacement-aware hypothesis updates and instead relies on the age-onehot + vote mechanism of the M-analogy, the arm is a rename. If the mapping cannot be computationally distinguished from the previous failure (U71-1) in terms of information processing (i.e., it is just a wrapper for the same voting logic), the feasibility PASS is void and the project is a rename.
@@@END FILE r3-u2mfull.md @@@

@@@BEGIN FILE r4-u2mfull.md bytes=728 sha1=803b9e1871848f4e225f3f54b1e55227afcaa692 @@@
# U71-2M-FULL battery r4 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: Mapping failure via T13c. If the implementation lacks the specific structural components of the Monty repo (EvidenceGraphLM, KDTree, displacement-aware hypotheses) and instead relies on a modified age-onehot/vote mechanism, it is a rename of the M-analogy. Since the environment gap (JS vs Python/Habitat) is already acknowledged as a likely "NO," the entire validity of the "Full Monty" arm rests on whether the JS-mapping faithfully replicates the sensorimotor logic or simply mimics the U71-1 failure mode. If the "faithful mapping" is just a wrapper for the same logic that caused the triple-fail, the arm is a rename.
@@@END FILE r4-u2mfull.md @@@

@@@BEGIN FILE r5-u2mfull.md bytes=400 sha1=60f63d061019516dd6706863172ecaa390fb6b0d @@@
# U71-2M-FULL battery r5 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: Mapping failure (T13c). If the "full-loop" implementation lacks an explicit EvidenceGraph/KDTree and displacement-aware hypothesis updates, it collapses into a rename of the M-analogy (age-onehot + vote), rendering the "Full Monty" distinction uninterpretable regardless of environment success.
@@@END FILE r5-u2mfull.md @@@

@@@BEGIN FILE r6-u2mfull.md bytes=520 sha1=1dc044323de792c268cdd49378b7385e661a6c3d @@@
# U71-2M-FULL battery r6 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Mapping collapse (T13c). If the "full-loop" implementation lacks a functional EvidenceGraphLM with displacement-aware hypothesis updates and a model-based motor policy, it is a rename of the M-analogy (age+vote) regardless of the environment verdict. If the system merely passes smoke tests via a simplified voting mechanism without the sensorimotor loop defined in F1, the "Full Monty" claim is falsified.
@@@END FILE r6-u2mfull.md @@@

@@@BEGIN FILE r7-u2mfull.md bytes=583 sha1=f52724adb538bd9c490c68df4d7a73f222d3565f @@@
# U71-2M-FULL battery r7 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Hardest Falsifier**: Mapping. If the "faithful JS full-loop" fails to implement the specific EvidenceGraphLM (KDTree/thresholds) and displacement-aware hypotheses, and instead collapses into a weighted vote over age-onehot, it is a rename of the M-analogy. The lack of a physical 3D environment (Habitat/YCB) makes the "full-loop" claim dependent entirely on the structural integrity of the mapping; without the specific graph-based mechanism, the "Monty" designation is functionally vacant.
@@@END FILE r7-u2mfull.md @@@

@@@BEGIN FILE r8-u2mfull.md bytes=552 sha1=39c931321eb4617d1610d0986b74ef220d82316d @@@
# U71-2M-FULL battery r8 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: Mapping collapse (T13c). If the "full-loop" implementation lacks a functional EvidenceGraphLM with KDTree-based retrieval and explicit displacement-aware hypothesis updates, it is merely a rename of the M-analogy. Without these specific structural mechanisms, any observed performance is an artifact of the base GRU/vote architecture rather than a "Monty" implementation, rendering the feasibility study uninterpretable as a distinct arm.
@@@END FILE r8-u2mfull.md @@@

@@@BEGIN FILE r9-u2mfull.md bytes=602 sha1=72fe7220c796ac8a84c7bf6eb4d9f589a0e9d6c8 @@@
# U71-2M-FULL battery r9 (fresh, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: The "Mapping-to-M" collapse. If Phase F1/F2 fails to implement a functional EvidenceGraphLM (KDTree-based evidence thresholds) and displacement-aware hypothesis updating, and instead reverts to a simple age-onehot + vote mechanism, the project is a rename of the M-analogy. The critical falsifier is the absence of a verifiable "displacement" vector influencing the vote; without it, the "Full Monty" is analytically indistinguishable from the failed M-analogy, regardless of environment success.
@@@END FILE r9-u2mfull.md @@@

@@@BEGIN FILE re1-u2mfull.md bytes=362 sha1=162771c55da3dbe3ea7ac7e0d1c775378843022a @@@
# U71-2M-FULL battery re1 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.
2. **Falsifier**: Mapping-to-Rename collapse. If the "faithful mapping" (F1) fails to implement the EvidenceGraphLM/KDTree/displacement-aware logic and instead reverts to a weighted vote on age-onehot, the project is a rename of the M-analogy, triggering T13c HALT.
@@@END FILE re1-u2mfull.md @@@

@@@BEGIN FILE re2-u2mfull.md bytes=435 sha1=9742fa42f40dd50c5e0d4e15b0042b2d15437402 @@@
# U71-2M-FULL battery re2 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The mapping of "displacement" to "dwell-age step + switch event" (Phase F1). If the implementation lacks a dynamic EvidenceGraph/KDTree that updates hypotheses based on these specific temporal-spatial shifts, the system collapses into a static M-analogy (age-onehot + vote), triggering a T13c HALT for "rename."
@@@END FILE re2-u2mfull.md @@@

@@@BEGIN FILE re3-u2mfull.md bytes=523 sha1=f0f33244148c4cf27b081d821a330dedd0d453bd @@@
# U71-2M-FULL battery re3 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Hardest Falsifier**: The mapping of "displacement" to "dwell-age step + switch event" and "motor" to "uncertainty-sensing policy." If the implementation of the "full-loop" fails to utilize the EvidenceGraphLM's structural properties (KDTree/evidence thresholds) to drive these specific mechanisms, the project collapses into a rename of the M-analogy (age-onehot + vote) regardless of the environment's Python/JS status.
@@@END FILE re3-u2mfull.md @@@

@@@BEGIN FILE re4-u2mfull.md bytes=438 sha1=23c9c14915dc20cf55537578dbc6bd92e3bc3900 @@@
# U71-2M-FULL battery re4 (fresh re-close, 2026-11-28, sealed, <=150w)

1. **Verdict**: STANDS.

2. **Falsifier**: T13c (No-rename). If the implementation lacks the specific structural requirements of the EvidenceGraphLM, KDTree, and displacement-aware hypotheses, it collapses into a renamed M-analogy (age-onehot + vote). Absence of these specific mechanisms during the F2 smoke log would render the "Full-Monty" claim a semantic null.
@@@END FILE re4-u2mfull.md @@@
