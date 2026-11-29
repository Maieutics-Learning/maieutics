# Self U71-B-COMB closeout (gen 1, countersigned v1.0 EXACT): TRAIN-PERSISTS + HELDOUT-DEGRADES

Driver edits post-battery/pre-countersign match v1.0 exactly (flag combo AGE+LINK on filed paths +
T12 block + per-arm specs; wording resolutions R1/R2 documented below — no new code beyond filed paths).
Smoke s0 SMOKE-PASS (T12a-f all green, archiveHash c9b88b24, trunk hash edc892f5 ≠ filed 6b7220ad = AGE engaged).
Wave 80/80 rows (20 trunks + 20 linkers, 200/1200 every unit, trunk hashes stable, retention 80/80).

## Locked verdicts (absolute freeze bars, pooled)
- TRAIN (2hop): ctx 0.8952 (18/20) / probe 0.6405 trunk (8/20, FAIL 0.70) / lift +0.0468 (4/20, misses 0.05)
  / ECE 0.0434 PASS / delay-med 9 (FAIL 4) / FA 0.83 PASS → TRAIN-PERSISTS (probe + delay fail).
- HELDOUT (2hop): ctx 0.7483 (4/20) / probe 0.5463 (5/20) / lift +0.0602 (5/20) / ECE 0.1606 FAIL
  / delay 8 / FA 10.45 FAIL → HELDOUT-DEGRADES.
- S0/S1 descriptive: S0 0/20 train (1hop never <0.35 — validity holds, same as F); S1 2/20 (2hop>1hop+0.15).

## Interaction readout (DESCRIPTIVE, firewall)
- B-1hop (true AGE trunk, first measurement post-correction) vs N-filed: train 0.8483 vs 0.8217 (+0.027);
  held 0.6882 vs 0.7457 (−0.058). Age moves the trunk, fixes nothing absolutely (probe 0.6405 vs 0.6742).
- Linker on age trunk (B-2hop vs B-1hop): +0.0468 train / +0.0602 held — smaller train lift than F's
  +0.085, larger held lift than F's +0.012. Rescue shape: s4 trunk collapse (train 0.69, held 0.2933)
  linker-rescued (0.8767 / 0.8067).
- Age+linker vs linker-only (B-2hop vs F-2hop filed): train 0.8952 vs 0.9070; held 0.7483 vs 0.7578.
  Age trunk does not beat plain trunk under the linker on absolute ctx.
- Stray-emergence flags: synergy s6 (both N-filed and F-filed <0.85, B 2hop ≥0.85); interference s1, s12
  (either separate ≥0.85, B <0.85). Single-seed flags, no verdict weight.

## Wording resolutions (derivation filed in driver header)
- R1 "init 90000+s" → 90000 FLAT (T12a: spec MUST equal M-single spec; filed N/M lineage is flat 90000).
- R2 gap "(2hop clean vs 2hop TRUE)" → 2hop−1hop LIFT (filed F precedent d-u71-1-analysis.json F_train.lift;
  literal 2hop-TRUE would need unfiled code, prohibited by "no new code beyond filed paths").
- Harness: single concatenated eval (filed bug-class (a) — separate evals strand `let` bindings; this is
  also the mechanism of the U71-1 AGE-inert finding, see u71-1-m-age-correction.md).

## Provenance / parked
- Ledger `d-u71-bcomb-wave.json` (80 rows) + analysis `d-u71-bcomb-analysis.json`. Parts in scratch/.
- B-vote (60+60+20) stays PARKED (licensed only if B-single fixed train — it did not).
- Follow-ups (each own prereg+battery+countersign): B-vote revival only on new grounds; linker-lr/curriculum
  sweeps (never licensed — would be post-data tuning); FULL v1.1 wave if feasibility stands.
- NO PUSH without order + PAT.
