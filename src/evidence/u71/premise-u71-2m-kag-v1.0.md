# Premise — U71-2M-KAG real-repo on Kaggle (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No submit, no spend. Depends on FULL v1.1 closeout (graph loop
displacement disengaged; real movement never exercised) + pool quota verified (GPU 0/108000s, TPU
0/72000s, refresh 2026-12-05). Next: battery → patch → re-close → countersign exact version → phased submit.

## Project (2-3 lines)
Run the REAL tbp.monty repo (not our JS analog) on Kaggle kernels in gated phases — CPU unit tests,
then a capped GPU benchmark slice — to answer the owner's question: what works there, and can we copy
it down into the local harness, or must Kaggle stay the execution lane going forward?

## Scope agreement
- Ability-not-drive, no bio claims. Spend caps (countersign covers exactly this): K1 CPU-only kernels
  (0 GPU); K2 GPU ≤2 hours of the 30h budget. Any submit creates a REAL private kernel on the user's
  account — each phase needs its gate met; over-cap = HALT, never auto-extend.
- Secrets stay in the browser vault (KGAT token); kernel source is logged in the ledger before submit
  (exact bytes filed, re-runnable). U71 local verdicts are never moved by Kaggle results (different
  tasks until a mapping prereg says otherwise — firewall).
- The copy-down question is pre-registered below (K3 criterion), not decided by vibes after the fact.

## Verified claims (numbers sacred)
- Repo zip verified in-harness: 145,991,207 bytes, PK ok, 1528 entries; tests/ + pyproject.toml + run.py +
  benchmarks/*.csv + habitat/mujoco env configs present (zip central-directory listing, no execution).
- Pool lanes verified live: Kaggle auth OK, GPU quota FULL; GitHub CPU fits unit tests; LLM lanes are
  inference-only. FULL v1.1: gaps ≈0/negative (node memorization), unfam 0.6755 beats GRU descr.
- Quota window: refresh 2026-12-05T00:00Z (use-or-lose weekly cadence per spend plan).

## Done / Next
Done: v1.0 drafts (premise + proposal). Next: v1.0 battery → countersign → K0 (free re-probe) → K1
(CPU unit tests) → K2 (capped GPU slice) → K3 copy-down ruling → closeout. NO submit without countersign.

## The ask
Hammer this premise + attached KAG proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest
falsifier that would make a Kaggle phase uninterpretable (spend vs gates vs copy-down criterion).
<=150 words, numbered. No ELI5.
