# U70-F15-25epoch prereg v1.0 — single-trajectory exposure-matched control (PROPOSAL → LICENSED by blanket countersign 2026-11-30)

**Track:** U70-CTX repair #5b (F15 rival #1: 25-epoch single-traj control). **Cover:** drafted pre-countersign from queued rivals (F15 v1.1 §Adjudicated glosses r1/r9/r10/r2/r7 + F15 closeout:37-39); EXECUTION LICENSED by blanket countersign 2026-11-30 ("countersigning everything until all paths are done") — version-bound on this exact v1.0 (checked at build; else HALT). Battery WAIVED by blanket order (owner assumes review risk). NO PUSH without separate order + PAT.
**Question:** F15 pool-mean regressed (probe 0.6288) with 25 exposures/road. Is that thinning (25 exposures insufficient even single-road) or diversity/interleaving damage? This control gives ONE road the same 25 exposures F15 gave each of its 8 roads, at identical steps/LR/schedule. Same eval as F14 (F14-exact), same bars.

## Change (ONE training-duration edit — eval F14-exact)
- **Training (NEW, pre-registered):** for model seed s in 0..19, single canonical pair path=u70nGenPath(s) + obs=u70nGenObs(s,path) (F14-exact road, NOT F15 pools). 25 epochs total (FIXED, no convergence loop). Hidden resets each epoch (unchanged u70nEpoch). Adam m/v + weights persist. Total optimizer steps per seed = 25 (one Adam step/epoch); chunk forward/backward passes = 25x6 = 150 (vs F14/F15 200/1200). Same inits 90000+s, sampling 91000+s, Adam FLAT 3e-4, BPTT-50 carry-over, clip 1.0, ctxw 3.0, floor 0.05, repw 0.1, GRU64/Cat4-ST, forcing Wc<-z-onehot.
- **Unit tests (pre-smoke, HALT GATE):** F11 T1-T4 + F12 E1-E4 + F14 T7/T8/T8b + T5/T5a (F14 verbatim: canonical s vs held s+20 disjointness, freshness) + T6/E4h + NEW T9e: (a) code grep single-pair call present, no `u70nF15Pool`/e-mod-8 on training path; (b) ledger grep 20x25 epoch records, all on canonical s; (c) step-count 25-optimizer/150-chunk per seed (mismatch -> BROKEN); (d) determinism same-order rerun s0 epochs 0..1 bit-identical. Fail = HALT.
- **Driver change:** training-loop epoch bound 200->25 + T9e block (single-pair assertion + step-count). Nothing else (no LR/steps/scale/recurrence/shuffle beyond epoch bound).

## Design
- Smoke (locked, bugs-only): s0 single-road 25 epochs: T-gates pass, loss finite, optSteps 25 + chunk 150, 4 evals present (train-clean + train-TRUE + held-clean + held-TRUE, F12 valid retention). Filed, no tweaks.
- Wave: 20 models (s 0..19, same inits/sampling as F14) x 25 epochs, then 4 evals each (F14-exact, F12 valid ECE/MCE/bins/traces): train-clean, train-TRUE-shuffled, heldout-clean (s+20, F13 mapping), heldout-TRUE-shuffled. 80 eval rows. Oracle Phase-A NOT rerun (reuse F13 ceiling). F4 v1.1 exclusions/stopping/firewall verbatim. FIXED 25 epochs, no sweep.
- HALT table: T-gates/T9e fail -> HALT pre-smoke; step-count mismatch -> BROKEN; non-finite -> INVALID row; retention/hash absent -> BROKEN; else run to completion, grade by locked verdicts.

## Outcomes (locked bars — F14/F15 verbatim on TRUE metric; verdict weight ONLY from absolute bars)
- Primary TRAIN (single-road TRUE): probe >= 0.70 AND gap >= 0.05 (per-seed + pooled).
- Primary HELDOUT (TRUE triple, s+20): probe >= 0.70 AND gap >= 0.05 AND ctx >= 0.85.
- Firewall: paired 25epoch-minus-F14 / 25epoch-minus-F15 deltas DESCRIPTIVE, never gates. No permutation/variance gates.
- Verdicts: F15C-TRAIN-REPAIRED (both TRAIN bars met — 25 exposures preserve the read single-road) / F15C-TRAIN-REGRESSED (probe fail); F15C-HELDOUT-GENERALIZES (all three met) / F15C-HELDOUT-DEGRADES (any miss). Near-miss does not move.
- Locked reading (the point of the control): TRAIN-REGRESSED at 25 epochs single-road => F15 pool-mean miss reads as THINNING (exposure, not diversity — 25 exposures insufficient even without interleaving); TRAIN-REPAIRED at 25 epochs => thinning EXCLUDED as sufficient explanation (25 exposures suffice single-road, so F15's miss is diversity/interleaving/schedule effect, next rival: block-vs-interleave). HELDOUT verdicts descriptive for transport; TRAIN is the discriminator.

## Reporting
Per-seed ledger (20 x 4 eval rows + 20x25 epoch logs + step-counts) + calBins/calTrace/mce/meanConf + T-gates + smoke + configs + hashes, both verdicts. F4–F15 numbers untouched (measured-as-run).
