# Stage 0 wave-3 closeout — VERDICT: PASS (4/4 bars) → STAGE 0 GATE GREEN

Driver: `stage0-driver-v3.js` (transcription of v2, bar swap only — verified by diff;
fired verbatim via file-eval). Ledger: `stage0-wave3.json` (80 rows: 20 seeds ×
td/rewshuf/randbeh/zerolr; seed-7 TD full 1000-step trace). Reruns bit-identical.

## Bars (prereg v3)
- b1 TD vs rewshuf p<.01: PASS (perm p=0.0001; TD mean 1.145607, rewshuf 0.296492).
- b2 sign test ≥16/20: PASS (20/20 wins).
- b3 zero-LR exactly 0: PASS (20/20 flat).
- b4 seed-7 bit-identical (td trace + rewshuf final): PASS.

## What this proves (and what it doesn't)
The bare-loop TD learner's policy update depends on reward contingency: with reward order
as the ONLY td-vs-rewshuf difference (identical trajectories, identical streams), the
contingency arm concentrates 3.9× harder, wins all 20 seeds, p=0.0001. TD stats are
bit-identical across all three waves (1.145607); null reads 0.296 (nonzero floor from
finite-sample update-count asymmetry — reported, never gated since v3). Zero-LR proves
the meter reads learning, not drift. This is the cheapest possible "it learns from
waiting" test, at bench scale, in a 2-state MDP — scope-labeled, not a general
intelligence claim. Honest reading: temporal credit assignment works in the minimal
rig; nothing about memory, navigation, or scale follows.

## Gate consequence (per v3 PASS rule)
Stage 0 gate GREEN. P1 (Prove time) is LICENSED as a phase — each P1 wave still needs
its own mini-prereg + countersign + fire order. Blocked items (9)/(10)/(11) unchanged.

## Numbers sacred
tdMean 1.145607 (waves 1–3 identical), rewshufMean 0.296492, wins 20/20, permP 0.0001,
separation 0.258808 (reported only), zeroLRflat true, rerun identical true, rows 80.
Ledger: `stage0-wave3.json`. Verification trail: re-check + fresh-eyes
`stage0-v3-fresh-eyes.md` (no contradictions, sign test principled) pre-fire.
