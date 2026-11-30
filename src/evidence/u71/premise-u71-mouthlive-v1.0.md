# Premise — U71-MOUTH-LIVE expose-first Big per-step readout (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed (blanket pre-countersign covers pipeline, still needs battery → re-close → confirm → spec → ONE GPU before compute). No compute, no driver edit, no Kaggle submit yet.
Depends on: CPU wiring CLOSED; BIGDIAG-OPEN (38-col EXPOSED, per-step MISSING detail 0); HALTS-ON-PASS (strict honesty proven on summaries, live ASK 0 SILENT); HALTS-OFF-REPORT (rolling FAR 0.6615/GAIN 0.4989, stub gates do NOT transfer); K3 FORCED-TO-USE; quota 7573.142/108000 GPU refresh 2026-12-05.

## Project (2-3 lines)
Attempt first live per-step readout from full Big Monty on Kaggle GPU T4 (randrot_10distinctobj_surf_agent verbatim) via read-only hooks into EvidenceGraphLM (top ids + margin) + graph id/hash, same run. No writes, no motor, no weights. Output is EXPOSED (per-step ids logged) or MISSING (Big does not expose, measured gap) — either informs want-live/inspector-live, neither moves filed verdicts.

## Scope agreement
- Big repo SHA a82d8a087240d03723a64c981187ec5cee6d556e read-only, experiment verbatim, GPU T4 cap <=2h, ONE run in v1.0. Same YCB/pretrained/env as K2b/BIGDIAG/ON/OFF.
- Read-only hooks only: log per-step {episode, step, lm_id, top1_id, top2_id, margin, evidence_vector|MISSING, graph_hash|MISSING} by tailing Big outputs + approved EvidenceGraphLM read APIs (list exact API names in spec; any env/motor/weight import in hook path = HALT). No frag writes in v1.0 (frag channel dry-run offline only, ids-only, hook proof, JSON receipt-only).
- Transparent = hooks read Big outputs same run, never open env/motor handles. English logs, loop inputs vectors/ids only.
- Steering OUT of v1.0 (owner order): no motor writes, no sensor moves, no weight updates.

## Verified claims (numbers sacred)
- K2b/BIGDIAG/ON/OFF replicate exactly (100/100, stepsMean 29.00, rotMean ~5.6867, 38 cols, detailCandidates 0, live ASK 0 SILENT both ON/OFF).
- Stub mouth fidelity (T28a-d, T18a-d): lossless, deterministic 50x, no English, sick abstain+revert, clean label — same checks travel verbatim, new Big ids/thresholds re-frozen from Big per-step once exposed (stub W6/C8/SCALE/FAR do NOT transfer).
- Big rolling normal from OFF (FAR_roll 0.6615, GAIN_roll 0.4989, xmax 0.441) — provisional descriptive only; per-step freeze owed after expose.
- Quota 7573.142/108000. K3 stands. U71 freeze bars do not transfer.

## Done / Next
Done: v1.0 drafts (this premise + proposal). Next per blanket order without further prompts: v1.0 battery (10+4+2) → spec S1+T32 filed BEFORE code → ONE GPU submit (title-only, no timeoutSeconds, enableInternet true) → poll COMPLETE → EXPOSED-or-MISSING closeout. NO compute until battery CLOSED. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a MOUTH-LIVE-EXPOSED verdict uninterpretable (hook logs ids Big never computed). <=150 words, numbered. No ELI5.
