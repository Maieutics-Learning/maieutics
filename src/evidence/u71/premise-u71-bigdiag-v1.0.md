# Premise — U71-BIGDIAG full big-sim observer (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no Kaggle submit. Next: battery → patch → re-close → countersign exact version → execute.
Depends on: CPU wiring CLOSED (inspector v1.3 OPEN, mouth-cheap v1.0 OPEN, mouth-port v1.0 OPEN CPU-only import+graph, want-1.3 v1.0 WANT-ASK full-36); KAG K1c/K2b PASS (real loop runs: randrot_10distinctobj_surf_agent 100/100 correct, rot-err 5.69, 29 mean steps); K3 FORCED-TO-USE (loop lives on MuJoCo+YCB+weights+torch, local copy-down unmet).

## Project (2-3 lines)
Run one full Big sim in the Kaggle GPU lane (filed K2b experiment verbatim) with a read-only observer that logs what diagnostics+want need: per-episode Big-native signals + sampled per-step evidence. No control, no tuning, no motor writes. Output is a NEEDS list: what Big already exposes vs what littles must build next to help Big.

## Scope agreement
- Big repo SHA a82d8a08 read-only, experiment randrot_10distinctobj_surf_agent num_parallel=4 verbatim (K2b bytes). GPU T4, cap <=2h (K2 phase precedent 2940s). One run only in v1.0.
- Observer is read-only: separate process/thread that tails logs/CSVs, never writes env/motor/weights. Stub thresholds (FEEL bands, frag L-bins) applied OFFLINE descriptively only — no in-loop ask, no loop regression risk.
- Transparent = observer reads Big outputs same step (log tail + CSV), JSON/CSV receipt after. English-never-gates (loop inputs stay vectors/ids).
- One trial only (100 eval episodes like K2b, or fewer if sim OOMs with disclosed early-stop — no silent truncation). Locked verdicts BIGDIAG-OPEN / BLOCKED (absolute, filed in proposal).

## Verified claims (numbers sacred)
- K2b: RUN_EXIT=0, 100/100 correct, rot-err 5.69, 29 mean steps, eval-stats-k2b.csv 101 lines (header+100). GPU 2940.918/108000 used, refresh 2026-12-05.
- CPU wiring: WANT-ASK full-36 (Q 12/12 ask, C/S 0/12 silent, false-want 0/12, hook 36/36); MOUTH-PORT-OPEN (import ok, graph 8 nodes, T18a-d green); INSPECTOR v1.3 OPEN; MOUTH-CHEAP-OPEN.
- K3 stands: loop cannot be stated as local-harness code (MuJoCo+YCB+weights+torch). This runs IN Kaggle lane, does not flip K3.
- Quota now 2940.918/108000 GPU, 0/72000 TPU (no spend yet).

## Done / Next
Done: v1.0 drafts (this premise + proposal). Next: v1.0 battery → countersign exact v1.0 (authorizes ONE GPU run <=2h + observer) → spec (S1 observer schema + T29 gates) → Kaggle GPU run → NEEDS list + closeout. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached BIGDIAG proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a BIGDIAG-OPEN verdict uninterpretable (observer perturbs the loop it measures). <=150 words, numbered. No ELI5.
