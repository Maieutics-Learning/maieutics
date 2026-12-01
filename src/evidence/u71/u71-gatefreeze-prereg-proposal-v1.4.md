# U71 gate-freeze prereg PROPOSAL v1.4 (NOT licensed — needs battery + fresh countersign)

Track: offline freeze from Big Monty per-step distributions (v1.3 EXPOSED artifacts). Zero GPU, zero sim, zero source edits, read-only. No training, no weight updates, no motor writes (steering OUT).

## Diagnosis
v1.3 proved the read (dual-base path-fix worked: FIRST read of Big's own detailed diary — 100ep per-step evidences/locations/rotations/symmetry, 1.88GB, honesty green). Ported tools need a frozen reference before any port: without frozen Big distributions, a ported thermometer has no target to match and no drift to detect. Freeze bars now, port later (porting EXCLUDED from this prereg).

## Change (offline only, each gated)
- P0 inputs (frozen): v1.3 receipts only (run-hits, bigdiag-observer baseA nCsvsA 0 baseB nCsvsB 1 foundBase baseB, bigdiag-eval CSV 100 rows 38 cols, sample-head 1MB schema-proof truncated, hook JSON detailCandidates 2, frag-dryrun 50/50 ca3dcbc7, observer/hook/eval/quota logs). Full-sample counts via filed 50MB-chunk scan (100x episode_steps/evidences/possible_locations/possible_rotations/symmetry_evidence). No new sim, no new hook, no Kaggle.
- P1 freeze computation (offline CPU, deterministic): per-step rows (episode, step, lm_id, evidences, possible_locations, possible_rotations, symmetry_evidence, top1/top2/margin derived) from logged sample; per-episode 38-col CSV verbatim; distributions: steps/ep, rot/ep, margin histogram (offline FEEL, no ASK), evidences count/step, locations/rotations cardinality/step, availability rate (episodes with detailed sections / 100), hook latency/rows from v1.3 receipts. Wilson 95 percent CIs on rates. Determinism: rerun on same inputs bit-identical (hash filed).
- Gates T34 (honesty-HALT + freeze-reported): T34a inputs receipt (all v1.3 files present with bytes/hashes as filed; any missing = VOID, not FAIL); T34b honesty (no per-step id/vector beyond Big outputs; sample-head schema matches full-scan counts; dry-run 50/50 holds; any invented row = HALT); T34c no-interference (zero sim/GPU/motor/weight paths in freeze code — grep proves; metrics recomputed exact vs v1.3: 100/100, 29.0, 5.686673 or disclosed drift = VOID); T34d freeze completeness (per-step rows >=1000 + 100/100 episodes with detailed sections + margin histogram filed, else VOID).

## Design
Offline only, Big repo untouched, stub weights never transfer, U71 freeze bars from v1.3 do not transfer (this freeze replaces them for detailed distributions). Firewall: absolute honesty bars; all prior verdicts immutable (v1.2 VOID stays VOID, 8 prior MISSING stand); K3 stands. Steering OUT.

## Outcomes (FIREWALL)
- GATE-FREEZE-PASS (all T34 green + freeze JSON filed with distributions + CIs + hashes + determinism rerun identical) licenses ONLY port-proposal drafting (new prereg + battery + countersign; porting itself NOT licensed here).
- GATE-FREEZE-VOID (any input missing, count mismatch, metric drift, rows <1000) = no freeze, next expose/repair attempt with different APIs (new prereg).
- BLOCKED (any honesty/interference HALT, invented rows) retires this freeze shape (filed grave). None move filed verdicts nor flip K3.

## Provenance
New files: premise + proposal v1.4 (this track) + freeze JSON + analysis + closeout under src/evidence/u71/. No repo code in tree. No weights transfer. No sim assets.

Next (nothing licensed until battery CLOSED): gatefreeze v1.4 battery → countersign exact v1.4 (premise+proposal) → offline freeze → closeout. NO GPU, NO Kaggle, NO porting until battery CLOSED. NO PUSH without order + PAT.
