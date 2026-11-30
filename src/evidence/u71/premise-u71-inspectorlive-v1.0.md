# Premise — U71-INSPECTOR-LIVE per-episode stability trace (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed (blanket pre-countersign covers pipeline, still needs battery → re-close → confirm → spec → ONE GPU before compute). No compute yet.
Depends on: mouth-live MISSING (detail 0 x4); want-live v1.0 drafts filed (same pipeline); HALTS-ON/OFF (metrics baselines); inspector v1.3 OPEN (report-not-gate method travels); quota 9049.526/108000 GPU refresh 2026-12-05.

## Project (2-3 lines)
Attach inspector to live Big Monty on Kaggle GPU T4 (same verbatim experiment) via read-only per-episode stability trace (detected_location/rotation/scale, steps, rot-err, symmetry/evidence across 100 episodes) with flips+breaks reported (rotation-free: Big across-episode variation is the perturbation, no synthetic swap on Big in v1.0). Alternate per-step displacement attempt BEST-EFFORT (sensor-module import-only introspection, MISSING allowed). No motor, no weights. Output is INSPECTOR-LIVE-TRACE + per-step MISSING note.

## Scope agreement
- Big SHA a82d8a08 read-only, experiment verbatim, GPU T4 cap <=2h, ONE run. Same env/URLs.
- Read-only trace: per-episode rows → stability columns (location/rotation/scale drift, steps/rot-err dispersion, evidence/symmetry spread) + T26-method checks (hook==trace rows, determinism of trace code 50x on logged CSV descriptive, baseline vs ON/OFF/mouth-live descriptives). No synthetic swap on Big loop in v1.0 (perturbation = natural across-episode variation; swap stays stub-side method reference). Alternate per-step attempt: sensor/displacement import-only introspection (attrs with 'displace|sensor|motor|pose', no instantiation; MISSING allowed).
- Transparent = receipt after, never loop input. Steering OUT (no motor API — grep proves).
- Frozen: spec + code hash + honesty (trace rows == CSV rows, no invented steps) + T26-method text (report-not-gate). Not frozen: dispersion bands descriptive (filed, never gated in v1.0).

## Verified claims (numbers sacred)
- Four replicates 100/100, 29.00, ~5.6867, 38 cols, detail 0 (K2b/BIGDIAG/ON/OFF/mouth-live).
- Inspector v1.3 method (T26a-d: hook==trace, no-English, 50/50 det, flips + breaks reported) travels verbatim; stub swap numbers do NOT transfer (Big perturbation is natural variation in v1.0).
- OFF rolling normal (FAR 0.6615 etc.) referenced for scale honesty; inspector bands descriptive only in v1.0.
- Quota 9049.526/108000. K3 stands. Freeze bars don't transfer.

## Done / Next
Done: v1.0 drafts (this premise + proposal). Next per blanket order without prompts: battery (10+4+2) → spec S1+T34 filed BEFORE code → ONE GPU submit → poll COMPLETE → closeout (TRACE + per-step MISSING note). After: all three attached (mouth MISSING-note + want PER-EPISODE + inspector TRACE) → gate-freeze proposals (new preregs, NOT covered). NO compute until battery CLOSED. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make an INSPECTOR-LIVE-TRACE verdict uninterpretable (trace rows diverge from Big CSV rows). <=150 words, numbered. No ELI5.
