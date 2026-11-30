# U71-MOUTH-LIVE-DETAILED prereg PROPOSAL v1.2 (NOT licensed — needs battery + re-close + fresh countersign)

Track: actual per-step readout from Big Monty via hydra logging override. One Kaggle GPU run, zero source edits, read-only hooks + offline frag dry-run. No training, no weight updates, no motor writes (steering OUT).

## Diagnosis
v1.1 proved the tap, not the bucket: sed True was verified in `git diff` pre-run, but `init_monty_data_loggers` reset it to False because BASIC logging has no DETAILED handler. The flag is runtime-derived (True iff ANY handler `log_level()=="DETAILED"`), not source-constant. Fix the config, not the file: override `logging=detailed_info_evidence_eval_runs`.

## Change (spec + gates + one trial, each gated)
- **P0 spec (filed before code):** (a) zero-edit receipt: `git diff --stat` empty + `grep -rn has_detailed_logger` still False in source + hydra compose log shows `logging=detailed_info_evidence_eval_runs` + handler list contains Detailed handlers; (b) per-step attempt {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived} via `load_stats(..., load_detailed=True)` + `**/detailed_run_stats*` walk + LOGS tree listing, target >=1000 steps, file-bytes receipt + sample copy; (c) per-episode 38-col CSV verbatim; (d) frag dry-run offline only (mouthWrite→pollMem ids-only on logged rows, JSON receipt-only). MISSING with reason = measured gap, not HALT.
- **T32g gates (honesty-HALT + success-reported):** T32a config receipt + SHA/import ok (rev-parse == a82d8a08, import tbp.monty ok, diff empty); T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows + detailed attempt logged); T32c hook attempt logged (sample file exists, MISSING allowed with reason); T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift); T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK 0 SILENT); T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated). Honesty/interference fail = HALT (BLOCKED). MISSING = reported.
- **P1 one GPU trial (T4, cap <=2h, no timeoutSeconds):** K2b/BIGDIAG/ON/OFF/mouth-live bytes verbatim + `logging=detailed_info_evidence_eval_runs` override + hooks + dry-run. Same env/URLs. 100 eval episodes max. Size guard: if detailed JSON > artifact cap, file bytes + first-40-episode sample, v1.3 narrows to `detailed_episodes_to_save=[first 40]`.

## Design
Zero source diff, Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer (firewall). GPU T4 only. Steering explicitly OUT (no motor API in hook path — grep proves). Firewall: absolute honesty bars; all prior verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- MOUTH-LIVE-DETAILED-EXPOSED (detailed JSON exists + >=1000 per-step rows with honesty green + frag dry-run ids-only proven) or MOUTH-LIVE-MISSING (attempt complete with MISSING reason filed, dry-run SILENT proven) or BLOCKED (any honesty/interference HALT) with disclosed reason.
- EXPOSED licenses ONLY gate-freeze from Big per-step distributions (new prereg); MISSING licenses ONLY next expose attempt with different APIs (new prereg, mechanism study); BLOCKED retires this hook shape (filed grave). None move filed verdicts nor flip K3.
- Descriptives: availability rate, margin histogram on exposed steps (offline FEEL, no ASK), hook latency/rows, frag dry-run det, detailed bytes.

## Provenance
New files: premise + proposal v1.2 (this track) + spec + hooks + T32g receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets.

Next (nothing licensed until battery CLOSED): mouthlive-detailed v1.2 battery → countersign exact v1.2 (premise+proposal+spec) → ONE GPU submit → closeout. NO compute, NO Kaggle submit until battery CLOSED. NO PUSH without order + PAT.
