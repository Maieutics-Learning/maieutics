# Self U71-2M-FULL v1.1 wave closeout (gen 1, countersigned v1.1 EXACT): triple-PERSISTS/DEGRADES

Driver: eval-only wave runner, stub untouched (T14b replication exact). 120/120 evals, 0 invalid,
0 HALTs, 20-row unfamiliar oracle filed. 6 wall-seconds (no training — graphs build online).

## Locked verdicts (absolute freeze bars, pooled)
- TRAIN (clean): ctx 0.6440 (0/20) / gap −0.0118 clean−shuffled (2/20) / ECE 0.1376 FAIL
  / delay-med 2 PASS / FA 6.78 FAIL → TRAIN-PERSISTS.
- HELDOUT (clean): ctx 0.6498 (1/20) / gap −0.0113 (2/20) / ECE 0.1102 PASS / delay-med 3 PASS
  / FA 4.82 FAIL → HELDOUT-DEGRADES.
- UNFAMILIAR dwell-12 (clean): ctx 0.6755 (0/20) / gap −0.0012 (1/20) / ECE 0.1227 FAIL
  / delay-med 2 / FA 6.45 FAIL → UNFAM-DEGRADES. Unfamiliar oracle 0.9472 (task solvable; loop isn't).

## Mechanism (the battery's named falsifier fired)
Gap ≈ 0/negative on all three splits (shuffled matches or beats clean: e.g. train s3 0.63→0.73,
s16 0.64→0.71). Breaking displacement continuity costs nothing → the edge/displacement machinery
carries no weight; node-hit memorization drives ctxAcc. T13c no-rename holds STRUCTURALLY (graphs +
KDTree + CMP + motor all present and exercised) but the displacement premise fails FUNCTIONALLY:
this instance is a counting prototype classifier with a disengaged edge system.

## Interaction (DESCRIPTIVE, firewall)
- F16 unfamiliar side-by-side: graph loop 0.6755 vs GRU A0 0.5863 / B 0.5347. The graph loop BEATS both
  GRU arms on unfamiliar timing while losing badly on train (0.644 vs 0.88). Memorized prototypes
  degrade less under timing shift than recurrent dynamics — a real, if modest, dissociation.
- Vote agree ~0.96+, motor ~0.15 throughout (F2 pattern holds at wave scale).
- No U71-1/B-COMB verdict is moved. B-vote stays parked.

## Provenance / next
- Ledger `d-u71-2m-full-wave.json` (120 rows + 20-row unfam oracle) + analysis `d-u71-2m-full-analysis.json`.
- The displacement-failure is a finding about THIS mapping/instance, not Monty: real CMP features-at-poses
  with real movement were never exercised here (F0 env NO stands). Next with teeth: Kaggle GPU real-repo
  path (native Python; separate order, spends quota) — where displacement is real movement, not permuted indices.
- NO PUSH without order + PAT.
