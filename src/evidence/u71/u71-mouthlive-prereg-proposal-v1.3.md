# U71-MOUTH-LIVE-DETAILED prereg PROPOSAL v1.3 (NOT licensed — needs battery + re-close + fresh countersign)

Track: actual per-step readout from Big Monty via hydra logging override, dual-base observer fix. One Kaggle GPU run, zero source edits, read-only hooks + offline frag dry-run. No training, no weight updates, no motor writes (steering OUT).

## Diagnosis
v1.2 proved the switch (diff empty, DETAILED compose, RUN_EXIT=0) and voided the measurement (observer searched `monty_runs`, override writes `evidence_eval_runs/logs`). The sim output exists elsewhere unexamined. Fix the socket, not the switch: search BOTH bases, copy from the right one.

## Change (spec + gates + one trial, each gated)
- **P0 spec (filed before code):** (a) zero-edit receipt: `git diff --stat` empty + source grep False retained + compose log shows `logging=detailed_info_evidence_eval_runs` + DETAILED handler list; (b) DUAL-BASE attempt: `load_stats(..., load_detailed=True)` on `projects/evidence_eval_runs/logs/randrot_10distinctobj_surf_agent` base (fallback `monty_runs` base logged) + `**/detailed_run_stats*` + `**/*detailed*.json` walks on BOTH bases + LOGS tree listings BOTH bases + eval CSV copy from whichever base holds >=100 rows + detailed sample copy + file-bytes receipts; per-step rows {episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived}, target >=1000 steps; (c) per-episode 38-col CSV verbatim from found base; (d) frag dry-run offline only (mouthWrite→pollMem ids-only on logged rows, JSON receipt-only). MISSING with reason = measured gap, not HALT. Wrong-base-again = BLOCKED-OBSERVER (disclosed), not MISSING.
- **T32h gates (honesty-HALT + success-reported):** T32a config receipt + SHA/import ok (rev-parse == a82d8a08, import tbp.monty ok, diff empty, DETAILED in compose); T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows in FOUND base + dual-base attempt logged with base paths); T32c hook attempt logged (sample file exists in found base; MISSING allowed with reason); T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves on submitted source; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift); T32e honesty-HALT (any logged per-step id/vector not in Big detailed outputs = invented = HALT; if MISSING, dry-run ASK 0 SILENT); T32f frag dry-run report (ids-only, 50x det on logged rows, no-English — logged not gated). Honesty/interference fail = HALT (BLOCKED). MISSING = reported.
- **P1 one GPU trial (T4, cap <=2h, no timeoutSeconds):** v1.2 bytes verbatim + hydra override + dual-base hooks + dry-run. Same env/URLs. 100 eval episodes max. Size guard: file bytes + first-40-episode sample if cap hit.

## Design
Zero source diff, Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer (firewall). GPU T4 only. Steering explicitly OUT (no motor API in hook path — grep proves). Firewall: absolute honesty bars; all prior verdicts immutable (v1.2 VOID stays VOID, 9th-MISSING unlicensed); K3 stands.

## Outcomes (FIREWALL)
- MOUTH-LIVE-DETAILED-EXPOSED (detailed JSON in found base + >=1000 per-step rows with honesty green + frag dry-run ids-only proven) or MOUTH-LIVE-MISSING (dual-base attempt complete with MISSING reason filed, dry-run SILENT proven) or BLOCKED (any honesty/interference HALT, or wrong-base-again with disclosed reason). Descriptives: found base path, availability rate, margin histogram on exposed steps (offline FEEL, no ASK), hook latency/rows, frag dry-run det, detailed bytes.
- EXPOSED licenses ONLY gate-freeze from Big per-step distributions (new prereg); MISSING licenses ONLY next expose attempt with different APIs (new prereg, mechanism study); BLOCKED retires this hook shape (filed grave). None move filed verdicts nor flip K3.

## Provenance
New files: premise + proposal v1.3 (this track) + spec + hooks + T32h receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets.

Next (nothing licensed until battery CLOSED): mouthlive-detailed v1.3 battery → countersign exact v1.3 (premise+proposal+spec) → ONE GPU submit → closeout. NO compute, NO Kaggle submit until battery CLOSED. NO PUSH without order + PAT.
