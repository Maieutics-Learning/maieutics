# P2 fire-request — STAGED 2026-12-12 (submit each slug, stagger max 2 parallel)

Slugs (fresh; title-only submits per lane lesson): big-monty-uinstall-ladder-025-cpu,
big-monty-uinstall-ladder-018-cpu, big-monty-uinstall-ladder-010-cpu,
big-monty-uinstall-ladder-005-cpu. CPU (no machineShape). enableInternet true. timeout
21600 (fire-param deviation 14400→21600 logged here: g05h-precedent, 14400 killed this
pipeline family in-battery; g05i completed at 21600). Account: primary first (alt slots
only on infra-fail per g05f/g precedent).

Sources: src/tools/kernels/kaggle-uinstall-ladder-{025,018,010,005}-cpu.py (142068B each,
tabs 0, balanced; identical except _SPARSE_GATE const 0.25/0.18/0.10/0.05 + slug header;
full g10 pipeline + 2 in-flow OUT captures + appended P2 joint-verdict block, fail-closed).

Authority (all version-bound v1.1 + build-truth D0 EXACT): owner RUN-ALL-THREE order
2026-12-11 (override of 2/3 hold → pre-licensed-by-override as pilots) +
battery-countersign CONFIRM-as-filed 2026-12-12 (FE + GE PATCHED both already-satisfied,
filed read protocol) + this order as the per-kernel submit for all four. Nursery parked
§5. Push needs separate order + PAT.

Deviations (battery-ruled): D0 (4 frozen siblings replace 1-kernel ladder — feasibility;
gates frozen pre-fire, no tuning; descent applied at read time across filed verdicts, never
by re-fire) + D-withheld (no true store-hidden arm in sinstall lineage; WITHHELD-proxy =
rel_B2 null-evvec path) + conditional-U + W-vacuity rules per prereg v1.1.

Order of fire: 025 + 010 first (bracket the ladder: P1a-REOPEN point + curve midpoint),
then 018 + 005. Stagger max 2 parallel. Read-time descent only after all COMPLETE (or
killed): transcribe filed p2_joint verdicts, first PASS at or below 0.10 = operating
point; all FAIL = U-install DEAD at tested resolution.

Pool: +4 CPU submissions. Zero GPU.

Post-fire owed per sibling: poll to COMPLETE → results + note → joint post-review
(FE + gemini, ladder as one) + probe → countersign-post → INDEX/CHATLOG/record/transcript.

Fired: 025 kernelId 151435710 v1 (142040 chars, gate 0.25 marked) | 010 kernelId 151435714 v1 (142040 chars, gate 0.10 marked) | 018 kernelId 151465287 v1 (143014 chars, v1.1 block: uniform-vacuous + S-descriptive markers) | 005 kernelId 151483775 v1 (143014 chars, v1.1 block) FIRED 2026-12-12.
010 CLOSED P2-FAIL 2026-12-12 (90/96; R 7/12 + M 1/12; corrected S TRUE / SHUF vacuous-HOLD; verdict FAIL either way; note filed).
