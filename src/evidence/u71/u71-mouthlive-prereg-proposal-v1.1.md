# U71-MOUTH-LIVE-DETAILED prereg PROPOSAL v1.1 (NOT licensed — needs battery + re-close + fresh countersign)

Track: actual per-step readout from Big Monty. One Kaggle GPU run, one flag flip + read-only hooks + offline frag dry-run. No training, no weight updates, no motor writes (steering OUT).

## Diagnosis
v1.0 measured the tail (RUNFILE grep + LOGS tree + import-only introspection) while Big's diary stayed shut by default. `has_detailed_logger=False` hard-coded, `_add_detailed_stats` dead, `load_detailed=False` in all our loaders. MISSING was guaranteed, not discovered. Fix the tap, not the bucket: turn the flag on, then read.

## Change (spec + gates + one trial, each gated)
- **P0 spec (filed before code):** hook schema frozen: (a) source patch receipt (sed `has_detailed_logger=False` → `True`, `git diff` logged, exactly 1-2 lines, no other source change — grep proves); (b) per-step attempt {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived} via `load_stats(..., load_detailed=True)` + buffer stats walk, target >=1000 steps; (c) per-episode 38-col CSV verbatim; (d) frag dry-run offline only (mouthWrite→pollMem ids-only on logged rows, JSON receipt-only). MISSING with reason = measured gap, not HALT.
- **T32d gates (honesty-HALT + success-reported):** T32a patch receipt + SHA/import ok; T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows + detailed JSON>=1 file); T32c hook attempt logged (sample file exists, MISSING allowed with reason); T32d no-interference (hook never imports habitat/mujoco/motor/weight-write except the flag flip — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift); T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK 0 SILENT); T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated). Honesty/interference fail = HALT (BLOCKED). MISSING = reported.
- **P1 one GPU trial (T4, cap <=2h, no timeoutSeconds):** K2b/BIGDIAG/ON/OFF bytes verbatim + flag flip + hooks + dry-run. Same env/URLs. 100 eval episodes max.

## Design
Single diff (flag flip + detailed loader + T32d), Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer (firewall). GPU T4 only. Steering explicitly OUT (no motor API in hook path — grep proves). Firewall: absolute honesty bars; all prior verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- MOUTH-LIVE-DETAILED-EXPOSED (detailed JSON exists + >=1000 per-step rows with honesty green + frag dry-run ids-only proven) or MOUTH-LIVE-MISSING (flag flip + attempt complete with MISSING reason filed, dry-run SILENT proven) or BLOCKED (any honesty/interference HALT) with disclosed reason.
- EXPOSED licenses ONLY gate-freeze from Big per-step distributions (new prereg); MISSING licenses ONLY next expose attempt with different APIs (new prereg, mechanism study); BLOCKED retires this hook shape (filed grave). None move filed verdicts nor flip K3.
- Descriptives: availability rate, margin histogram on exposed steps (offline FEEL, no ASK), hook latency/rows, frag dry-run det, patch diff.

## Provenance
New files: premise + proposal v1.1 (this track) + spec + hooks + T32d receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets.

Next (nothing licensed until battery CLOSED): mouth-live-detailed battery → countersign exact v1.1 (premise+proposal) → spec → ONE GPU submit → closeout. NO compute, NO Kaggle submit until battery CLOSED. NO PUSH without order + PAT.
