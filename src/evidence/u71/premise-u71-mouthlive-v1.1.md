# Premise — U71-MOUTH-LIVE-DETAILED actual per-step (v1.1, NOT licensed)

Status: v1.1 DRAFT, NOT licensed (needs battery → re-close → confirm → spec → ONE GPU before compute). No compute, no driver edit, no Kaggle submit yet.
Depends on: mouth-live v1.0 MOUTH-LIVE-MISSING (detail 0 x7); EXPOSE gate v1.0; quota 12006/108000 GPU refresh 2026-12-05; K3 stands.

## Project
Force Big's own detailed diary on, then read it. Upstream `EvidenceGraphLM._add_detailed_stats` saves per-step `evidences / possible_locations / possible_rotations / symmetry_evidence`, but `has_detailed_logger=False` hard-coded in `GraphLM.__init__` (never set True in repo), so our v1.0 tail-only hooks measured MISSING by construction. v1.1 flips that one flag via source patch in-kernel before `run.py`, runs the verbatim experiment, reads detailed stats with `load_detailed=True`.

## Scope agreement
- Big SHA a82d8a087240d03723a64c81south - read-only except ONE flag flip (`has_detailed_logger=False` → `True` in `graph_matching.py` + `learning_module.py` base init, sed-patched in-kernel before run, diff logged). No algorithm, no weights, no motor, no env change.
- Experiment verbatim: `randrot_10distinctobj_surf_agent`, same YCB/pretrained/env. ONE GPU T4 run, cap <=2h, no timeoutSeconds.
- Read-only after patch: per-step rows {episode, step, lm_id, evidences, possible_locations, symmetry_evidence, top1/top2/margin derived} + per-episode 38-col CSV. Transparent = reads Big outputs same run, never opens env/motor handles.
- Steering OUT (no motor writes, no sensor moves, no weight updates).

## Verified claims (numbers sacred)
- v1.0 MISSING x7: K2b/BIGDIAG/ON/OFF/mouth-live/want v1/v2 all 100/100, 29.00, 5.686673, detailCandidates 0.
- Dead-code proof: `has_detailed_logger=False` at `mesh-graph_matching.py:425`, never assigned True (grep 9 hits, all reads); `_add_detailed_stats` at `monty_learning_module.py:1366` saves evidences/locations/rotations/symmetry but unreachable.
- Stub numbers (W6/C8/SCALE/FAR) do NOT transfer. Big per-episode FAR 0.66 descriptive only.

## Done / Next
Done: v1.1 drafts (this premise + proposal). Next: battery 10+4+2 → spec S1 filed BEFORE code → ONE GPU submit → poll COMPLETE → EXPOSED-or-MISSING closeout. NO compute until battery CLOSED. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.1. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make an EXPOSED verdict uninterpretable (detailed rows Big never computed). <=150 words, numbered. No ELI5.
