# U71-WANT spec v1.0 (FROZEN, filed BEFORE code)

Countersign: owner "log everything, then countersigning both. Write/build the inspector first, then the want" on exact v1.0 (premise-u71-want-v1.0.md + u71-want-prereg-proposal-v1.0.md).
S1 files (this spec) predate want source. Code may not predate S1 (T27 receipt).
Inspector status at S1 time: INSPECTOR-BLOCKED (T26d spec bug, trace live T26a/b/c green). WANT v1.0 runs on filed tallies + grave-shaped queries (no inspector dependency), as prereg allowed.

## S0 frozen (HALT)
- Base read-only: W6 from `kag/mouth-t-weights-v3.json`, SCALE 0.585492437115307, Q-COMP filed labels 12x[4] margins ~0.0944, clean 12/12, sick-abstain 72/72 rule.
- Local CPU only. No Kaggle, 0 GPU. No training. No English in loop.

## S1 trial (36 queries, frozen)
- 12 composite grave-shaped (W4 + N(0,0.01) seeds 9000+k, true need {0,1} shape-0).
- 12 clean (W[c] + N(0,0.005) seeds 9100+k, true single c).
- 12 sick (W[k%6] + noise seeds 9200+k, hash_ok=False → abstain, no ask).
- Same RNG streams for retention + shuffled control.

## S2 six steps (ids/vectors only, thresholds frozen here)
- (a) FEEL: evidence flatline (top2 gap < 0.15) + margin band [0.05,0.20] + entropy > 1.5 + revisit flag (same top2 across 2 steps). All numbers computed in-loop.
- (b) PROVE not noise: retention (same query re-run same seed → same tie) AND do(shuffle-displacement) still tied. Shuffle = permute displacement IDs pre-distance (inspector v1.1 lesson applied as construction, NOT as gate change: v1.0 spec freezes pre-distance shuffle here). If shuffle unties → noise, no ask.
- (c) ATTRIBUTE: sick → abstain no ask; healthy + clean-singletons 12/12 + composites tied → input-ok tool-missing.
- (d) NAME: fixed menu ids 0..3 (0 second-label / 1 new-pattern / 2 move-again / 3 finer-pose). Confidence = distance from margin band center. Grep-enforced closed.
- (e) EMIT: want-id + confidence into graph-memory dict polled in code; hook `WANT-WROTE q=<id> want=<n>`; JSON receipt after.
- (f) GATE: healthy-only L=2 (sentinel -1 baseline), sensitivity-checked, English-never-gates.

## S3 gates T27a-f (HALT)
- T27a struggle-defined (thresholds above bound to filed Q-COMP margins, no post-hoc tuning; kernel greps own source for threshold constants).
- T27b noise-proof (shuffled control silent where unshuffled asks; same RNG stream; shuffle is pre-distance perm).
- T27c attribution (sick 12/12 silent + clean 12/12 silent + composite ask-rate reported separately).
- T27d menu-closed (emit accepts ids 0..3 only; grep English want-strings in loop = NONE).
- T27e transparent-emit (hook lines == emit rows, JSON-after).
- T27f false-want (clean+novel false-ask rate filed like FA; begs-everything = BLOCKED).
- Bars (absolute): WANT-ASK iff composites ask shape-0 at ≥9/12 + clean 12/12 silent + sick 12/12 silent + T27 all green + false-want ≤1/12; else WANT-SILENT. BLOCKED on any T27 fail.

## Provenance
New files: this spec + want module + T27 receipts + local ledger + analysis + closeout under `src/evidence/u71/`. Inspector trace schema reused as format only.
Next: build module → local trial → verdict → closeout. NO Kaggle, NO PUSH without order + PAT.
