# U71-1 prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign + freeze PASS first)

Track: U71-1 three neural arms on corrected rooms (same archives, same frozen bars).
Base: U71-0 v1.1 EXACT (canonical `u71GenPath/Obs/Archive` 71000/73000, dwell-25 one-place, lagged cue + t=0, FNV-1a hashes) + F14-exact training hyperparams (GRU64/Cat4-ST, forcing Wc<-z-onehot train+eval, ctxw 3.0, floor 0.05, repw 0.1, BPTT-50 carry-over, clip 1.0, 1 restart, init 90000+s, sampling 91000+s, 200 epochs, Adam FLAT 3e-4, argmax eval, TRUE shuffle = `u70nApplyShuffle` meaning on metric path). Freeze v1.0 bars/power apply verbatim (ctx>=0.85 / probe>=0.70 / gap>=0.05 / ECE<=0.12 / delay-med<=4 / FA<=2.0, N=20 seeds 0..19, held s+20, valid-cal verbatim). No LR/optimizer/curriculum sweeps.

## Diagnosis
U70 memorized train + collapsed held (F13 DEGRADES, F14 TRUE leak ~0, F15 thinning, F16 additive 0/40). Corrected rooms restore headroom (+0.226 act-gap) but no neural proof exists on them. Three distinct bets, one shared referee.

## Change (training, pre-registered flags)
- **U71-1N (ours, anchor):** F14-exact on U71 archives, 20 seeds 0..19, 200 epochs same-pair. Config spec MUST equal filed F14 spec + U71 archive hash (T11a). Expectation: TRAIN judges fix on corrected rooms; HELD judges generalization (same triple as freeze).
- **U71-1M (Monty-analogy, copy-NOT-full, ONE-change + vote):** Same backbone as N + (i) ref-frame input: dwell-age one-hot (26-dim, age cap 25) concatenated to GRU input (like F16 ZREC widening, same RNG continuation, same scale — disclosed); (ii) displacement-aware vote: M=3 members on filed F5-style bases (90000/94000/98000, replication gate member-to-own-ledger, vote offsets 73000+seed+m) with vote weighting by displacement agreement (members that agree on switch-displacement get upweight; exact formula filed in driver, T11b-gated). No tbp.monty code, no Habitat/YCB, no Python. Tests: T11b vote-formula + replication 0-mismatch.
- **U71-1F (fragmented relay-linker, frozen trunk + links-only):** Trunk = N-arm frozen weights (hash-proof, no trunk updates). Linker = sparse relay pool 16-24 top-2 (memory 2026-11-24 precedent: connects, never represents). Train linker links only (same 200 epochs, same archives, trunk frozen). Eval: 1-hop (direct cue→ctx) vs 2-hop (cue→link→ctx) on same seeds. Gates: S0 singles DIRECT<0.35 validity + S1 chained DECOMP-1 > best single +0.15 (assembly precedent, adapted to ctxAcc). Linker-only gradient; trunk hash identical pre/post (T11e).
- **Unit tests T11 (NEW, pre-smoke HALT):** T11a flag isolation (N has no AGE/VOTE/LINK; M has AGE+VOTE only; F has LINK only + frozen trunk; specs distinct except N==F14+U71); T11b vote determinism + replication; T11c step-count 200/1200 every training seed; T11d determinism (1-epoch double identical); T11e linker frozen-trunk hash + read-only extras; T11f retention (bins-sum-T, trace-length-T). Fail = HALT. T0a–T0g/T1-T4/T7/T8/T8b/E1-E4/T5/T5a/T6/E4h retained (eval core unchanged, U71 archives).

## Design (eval)
- Smoke s0 per arm: T11a-f + core 4 evals (train-clean + train-TRUE + held-s20 clean + held-s20 TRUE) + valid ECE/MCE/bins/traces + hashes. Filed, no tweaks.
- Wave: 60 retrains (3 arms x 20 seeds) FIXED 200 epochs. Wave eval core (ALL arms): 4 evals/seed (same as smoke) + freeze bars. Oracle ceilings reused (`d-u71-0-oracle.json` train; held oracle 20 fresh rows same law s+20, filed as `d-u71-1-held-oracle.json`, never mixed).
- Extras (N + M ONLY, frozen weights, read-only, hash-proof): unfamiliar dwell-12 U(s)=2000+s (F16 precedent) + z-zero/h-cut ablations + KL/entropy trace (reporting-only). F extras: 1-hop vs 2-hop table (see Change).
- HALT table: T11/T0/T1-T4/T7/T8/E1-E4/T5/T5a/T6/E4 fail → HALT pre-smoke; step-count !=200/1200 → BROKEN; trunk hash moves in F → BROKEN; non-finite → INVALID row, wave continues; retention/hash absent → BROKEN. Else runs to completion, grades by locked verdicts below.

## Outcomes (FIREWALL: absolute bars only, cross-arm deltas descriptive)
- Primary TRAIN per arm: ctx>=0.85 AND probe>=0.70 AND gap>=0.05 AND ECE<=0.12 AND delay-med<=4 AND FA<=2.0 → TRAIN-FIXED; else TRAIN-PERSISTS (F14 naming adapted; delay/FA/ECE must ALL pass — no partial).
- Primary HELDOUT per arm: same triple on held (probe>=0.70 + gap>=0.05 + ctx>=0.85, ECE/delay/FA same bars, ceiling-shift qualifier) → HELDOUT-GENERALIZES; else HELDOUT-DEGRADES.
- Interaction readout DESCRIPTIVE: N vs M vs F table + emergence flag (any arm fixes a grave all others miss = candidate; breaks what others keep = interference). Never upgrades/downgrades a separate verdict.
- Rescue-shape DESCRIPTIVE: vote-vs-single (M), link-vs-trunk (F), split-rate sensor check (F10 negative precedent).

## Provenance
Driver change (post-battery, pre-countersign): composable flags (AGE widen + VOTE weighting + LINK pool + U(s) unfamiliar + z-zero/h-cut + KL/entropy + T11 block + per-arm specs). Nothing else.

## Conditional fallback (NOT licensed, parked)
If N+M+F ALL fail per locked verdicts (all TRAIN-PERSISTS or all HELDOUT-DEGRADES with no FIXED/GENERALIZES), THEN draft U71-2M-FULL (full-size Monty port: full tbp.monty + Habitat/YCB + Python, same U71 archives as far as sim allows) as new prereg + battery + countersign. No full-Monty spend in U71-1. Owner order required to open U71-2M-FULL even after triple-fail.

Next (nothing licensed): freeze battery → freeze countersign → freeze execute → U71-1 battery → U71-1 countersign → U71-1 execute. NO compute until countersign on exact frozen version.
