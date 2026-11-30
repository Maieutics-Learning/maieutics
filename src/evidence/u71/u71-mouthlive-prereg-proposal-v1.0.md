# U71-MOUTH-LIVE prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh exact countersign; blanket pre-countersign covers pipeline)

Track: first live per-step readout from Big Monty. One Kaggle GPU run, read-only hooks + offline frag dry-run. No training, no weight updates, no motor writes (steering OUT of v1.0 per owner order).

## Diagnosis
Stub mouth proves fidelity on synthetic vectors, mouth-port proves import+graph on CPU, HALTS-ON/OFF prove honesty on Big summaries — but no per-step ids have ever been logged from a live Big loop (detailCandidates 0 in K2b/BIGDIAG/ON/OFF). Wiring stub mouth straight onto Big mismatches plug and voltage (W6/C8 vs 38 cols, FAR 0.023 vs 0.66). First measure whether Big exposes per-step evidence at all, then build the adapter to its socket.

## Change (spec + gates + one trial, each gated)
- **P0 spec (filed before code):** hook schema frozen: per-episode rows (38 cols verbatim) + per-step attempt {episode, step, lm_id, top1_id, top2_id, margin, evidence_vector|MISSING, graph_hash|MISSING} via named EvidenceGraphLM read APIs (spec lists exact API names + LOGS paths; target >=1000 steps; MISSING with reason = measured gap). RNG: filed seeds, no new seeds. Frag dry-run offline only (mouthWrite->pollMem ids-only on logged rows, hook proof, JSON receipt-only).
- **T32 gates (mixed HONESTY-HALT + SCIENCE-report):** T32a SHA+import ok; T32b sim COMPLETE (RUN_EXIT=0 + CSV>=100 rows); T32c hook attempt logged (sample file exists, MISSING allowed with reason — MISSING is not HALT); T32d no-interference (hook never imports habitat/mujoco/motor/weight-write — grep proves; metrics vs ON/OFF: acc 100/100 exact + steps 29 +/-5 + rot 5.69 +/-1.0 or disclosed drift); T32e honesty-HALT (any logged per-step id/vector not present in Big outputs = invented = HALT; if MISSING, dry-run ASK must be 0 SILENT); T32f frag dry-run report (ids-only, 50x det on logged rows descriptive, no English — logged not gated). Fail of a-e honesty/interference = HALT (BLOCKED); T32c-MISSING and T32f rates = reported (EXPOSED vs MISSING, not BLOCKED).
- **P1 one GPU trial (T4, cap <=2h, no timeoutSeconds):** K2b/BIGDIAG/ON/OFF bytes verbatim + hooks + dry-run. Same env/URLs. 100 eval episodes max.

## Design
Single diff (hooks + T32 + frag dry-run), Big training/graphs unchanged, stub weights never transfer, U71 freeze bars do not transfer (firewall). GPU T4 only. Steering explicitly OUT (no motor API in hook path — grep proves). Firewall: absolute honesty bars; K2b/BIGDIAG/ON/OFF/WANT/MOUTH/INSPECTOR verdicts immutable; K3 stands.

## Outcomes (FIREWALL)
- MOUTH-LIVE-EXPOSED (per-step ids+margin+hash logged for >=1000 steps with honesty green + frag dry-run ids-only proven) or MOUTH-LIVE-MISSING (Big does not expose per-step; hook attempt + MISSING reason filed, dry-run SILENT proven) or BLOCKED (any honesty/interference HALT) with disclosed reason.
- EXPOSED licenses ONLY gate-freeze from Big per-step distributions (new prereg); MISSING licenses ONLY next expose attempt with different APIs (new prereg, mechanism study); BLOCKED retires this hook shape (filed grave). None move filed verdicts nor flip K3.
- Descriptives: availability rate, margin histogram on exposed steps (offline FEEL descriptive, no ASK), hook latency/rows, frag dry-run det.

## Provenance
New files: premise + proposal v1.0 (this track) + spec + hooks + T32 receipts + GPU ledger + analysis + closeout under `src/evidence/u71/`. No repo code in tree. No weights transfer. No sim assets.

Next (nothing licensed until battery CLOSED): mouth-live battery → countersign exact v1.0 (blanket covers) → spec → ONE GPU submit → closeout → then want-live drafts (same pipeline, no further prompts). NO compute, NO Kaggle submit until battery CLOSED. NO PUSH without order + PAT.
