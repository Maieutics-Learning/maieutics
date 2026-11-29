# U71-B-COMB prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: U71 best-two mixed (M age ref-frame + F frozen linker, no vote).
Base: U71-0 v1.1 EXACT + freeze v1.0 bars/power + U71-1 driver flags (AGE/LINK/T11). F14-exact hyperparams (F4 forcing, CTXW3.0, floor0.05, repw0.1, GRU64, BPTT50, clip1.0, 200 epochs, Adam3e-4, init90000+s, samp91000+s). No LR/optimizer/curriculum sweeps.

## Diagnosis
M adds +0.012 ctx over members but hurts probe (0.593 vs N 0.674). F fixes train ctx (+0.085) + ECE (0.038) with trunk frozen but held +0.012 only. Untested: does linker help an age trunk (B vs M), and does age help linker (B vs F)? Synergy (B fixes what neither separate fixes) vs interference (B breaks what separates keep) only shows in combination (F16 precedent).

## Change (pre-registered flags — training)
- **B trunk (ONE lineage: M-single):** AGE1, F4, 20 seeds 0..19, 200 epochs, init 90000+s, samp 91000+s. Same as M-single member (no vote). Config spec MUST equal M-single spec + U71 archive hash (T12a).
- **B linker (ONE addition: F-link):** trunk frozen (hash-proof, no trunk grad), linker Wlink (H+26->2) + blink, 200 epochs, same archives, trunk frozen. Same as F linker training.
- **NO vote in v1.0:** B-vote (60 trunks + 60 linkers + 20 votes) parked as rival unless B-single fixes train (vote proved +0.012 for 60 retrains in M — poor trade). Disclosed.
- **Unit tests T12 (NEW, pre-smoke HALT):** T12a flag isolation (B has AGE+LINK, no VOTE; N has neither; M has AGE only; F has LINK only; specs distinct except trunk lineage); T12b trunk lineage (B trunk initBase 90000+s, same as N/F trunk lineage, hash distinct from N only by AGE wiring); T12c step-count (200/1200 every B trunk + every B linker); T12d determinism (1-epoch double identical); T12e frozen-trunk hash (pre/post linker identical, same as T11e); T12f retention (bins-sum-T, trace-length-T). Fail = HALT. T0a–T0g/T1-T4/T7/T8/T11 retained.

## Design (eval)
- Smoke s0: T12a-f + core 4 evals (train-1hop + train-2hop + held-1hop + held-2hop, TRUE proxy via shared-order shuffle as in M-vote wave — disclosed) + valid ECE/MCE/bins/traces + hashes.
- Wave: 40 retrains (20 trunks + 20 linkers, trunk frozen for linker) + 80 evals (20 seeds x 4 kinds). Same archives (train 0..19 hash-equal, held 20..39). Held oracle reused (`d-u71-1-held-oracle.json`, never mixed).
- HALT table: T12/T0/T1-T4/T7/T8/T11/E1-E4/T5/T6 fail → HALT pre-smoke; step-count !=200/1200 → BROKEN; trunk hash moves → BROKEN; non-finite → INVALID row; retention/hash absent → BROKEN. Else runs to completion, grades by locked verdicts below.

## Outcomes (FIREWALL: absolute bars only, cross-arm deltas descriptive)
- Primary TRAIN (locked freeze bars): ctx>=0.85 AND probe>=0.70 (trunk probe, linker has no probe — disclosed, same as F) AND gap>=0.05 (2hop clean vs 2hop TRUE, shared-order) AND ECE<=0.12 (2hop) AND delay-med<=4 AND FA<=2.0 → TRAIN-FIXED; else TRAIN-PERSISTS. S0/S1 companion (S0 1hop<0.35 validity, S1 2hop>1hop+0.15) DESCRIPTIVE (same as F — singles don't fail flat on ctx task).
- Primary HELDOUT: same triple on held-2hop (probe=trunk probe, gap=held 2hop clean vs held 2hop TRUE) → HELDOUT-GENERALIZES; else HELDOUT-DEGRADES.
- Interaction readout DESCRIPTIVE: B vs M (does linker help age trunk?), B vs F (does age help linker?), B vs max(M,F) + stray-emergence flag (fixes a grave neither separate fixes = synergy; breaks what both keep = interference). Never upgrades/downgrades separate verdicts.

## Provenance
Driver change (post-battery, pre-countersign): flag combo AGE+LINK (no new code beyond filed AGE/LINK paths) + T12 block + per-arm specs. Nothing else.

Next (nothing licensed): B-COMB battery → countersign → execute → B-vote only if B-single fixes train → full Monty (separate prereg). NO compute until countersign on exact frozen version.
