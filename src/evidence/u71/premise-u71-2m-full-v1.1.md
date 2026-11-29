# Premise — U71-2M-FULL wave v1.1 (NOT licensed)

Status: v1.1 DRAFT, NOT licensed. Depends on FULL v1.0 feasibility PASS (filed: F0 env NO, F1 mapping,
F2 smoke T13a-d green, s0 0.8133/s20 0.6633 descriptive). Next: battery → patch → re-close → countersign
exact version → wave execute. No driver/stub edit, no compute.

## Project (2-3 lines)
Wave the v1.0 full-loop stub (EvidenceGraphLM x2 + KDTree + displacement + CMP vote + motor, frozen)
over 20 seeds × (train-clean / train-shuffled / held-clean / held-shuffled) + 20 unfamiliar (dwell-12,
seeds 2000+s, clean + shuffled) + 20-row unfamiliar oracle. Grades ctx/gap/ECE/delay/FA on frozen bars;
probe N/A by construction (disclosed, F-linker precedent class).

## Scope agreement
- Ability-not-drive, no bio claims. U71 law + stub frozen (T14b replication gate: s0/s20 re-run must equal
  filed 0.8133/0.6633 exactly, else HALT). No training (graphs build online, single pass, no gradients).
- Shuffled = trial-order shuffle via mulberry32(73000+s) (filed TRUE convention); displacement chain
  recomputed on shuffled order (T14d). This is the gap intervention: it breaks displacement continuity,
  which is exactly what a displacement machine should need.
- Unfamiliar = dwell-12 archives (u71Archive(2000+s,{dwell:12})) + unfamiliar oracle
  (u71RunSeed with dwell:12, 20 rows). F16 precedent (dwell-12, 2000+s, A0/B both DEGRADES descr).

## Verified claims (numbers sacred)
- FULL v1.0 (self-u71-2m-full-closeout.md): env NO; T13a-d PASS; smoke s0 0.8133/agree 0.9767/motor 0.16,
  s20 0.6633/0.96/0.1433; graphs 65/30 + 96/32 nodes. Licenses this v1.1 proposal, nothing else.
- Freeze bars (u71-freeze.json): ctx>=0.85/gap>=0.05/ECE<=0.12/delay-med<=4/FA<=2.0, N=20, held s+20.
- F16 unfamiliar precedent: unfam oracle 0.9240/0.0294; A0 unfam 0.5863/0.70/-0.0108, B 0.5347/0.668/-0.0428
  (both DEGRADES descr). U71-1 triple-fail + B-COMB PERSISTS/DEGRADES (self-u71-bcomb-closeout.md).

## Done / Next
Done: v1.0 feasibility PASS + v1.1 drafts (premise + proposal). Next: v1.1 battery → countersign → execute
(120 evals + 20-row unfam oracle, cheap) → closeout → then Kaggle real-repo path (separate order, spends quota).

## The ask
Hammer this premise + attached v1.1 proposal. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier
that would make the wave uninterpretable (bars vs probe-exemption vs shuffle-gap vs unfamiliar-oracle).
<=150 words, numbered. No ELI5.
