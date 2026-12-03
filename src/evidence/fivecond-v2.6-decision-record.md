# Fivecond v2.6 decision record — network-vs-champion on held-out H1-H6
Freeze: fivecond-v2-freeze.md v1.1 s6/s7 + v1.5 s9 (ON/OFF product). Pre-countersigned chain 2026-12-02.
Question: does the breadth network (OR over alive senses) beat the champion (FUSION-1 v1 rule) on unseen classes?

## Streams (proven by full-cell parity grids, v2.6 p0b/p0c/p0d)
- switch 54500 (switch trunk, arm offset +0). blip/stale/clean 54600 (stable trunk, +1).
- PBLIP w1 tt25-32 complement 20/20 (ebase 54600, NOT 54000 — v2.5 single-cell parity was underdetermined, corrected). PSTALE whole-exam complement 20/20. SWITCH 172/172. CLEAN 172/172.
- v2.5 demo re-ran battery-faithful (only stale panel had been right); v1 superseded.

## H-map (proven by stream-recovery par1, 400/400 per class, all 20 cells)
- H1 9000-9099 blip w2 tt25-32 compl; H2 9100-9199 blip w0 tt25-32 compl; H3 9200-9299 blip w1 tt25-27 compl; H4 9300-9399 whole-exam NEAR pair; H5 9400-9499 double blip w1 tt10-13+tt30-33; H6 9500-9599 blip w1 tt25-32 NEAR pair. All ebase 54600, trunk s=120+(e%20). Rows alternate pos=1/pos=0 sharing eseed.
- H4/H5/H6 fresh: scratch/fivecond-v2.6-h4/h5/h6.json (200 rows each, same 20-col format as H1-H3).
- FUSION-7 full winHit H1-H6: scratch/fivecond-v2.6-f1..f6.json. Network-16 full trig+win H1-H6: scratch/fivecond-v2.6-b1..b6.json.
- Verification: b-recompute vs stored H1-H3 9600/9600 anyTrig; W (hit-zone) 4200/4200. Analysis-bug note: win-any != trigger-any (hit-zone gate tt+1<=20 inside scenWinHit) — an early consistency script compared them and falsely flagged 940 mismatches; struck, no dataseg impact.

## Decision test (n=1200: 6 classes x 100pos+100neg; same A/D/E + utility + 18-grid + B-WINS rule as v1)
- B = OR over 16 network cells (all H cells except n12/n03/p01/c04). C = FUSION-1 (A&B&C&n>=2 verbatim). A = never. D = LCG chance p=0.40 (x0=trialIndex*2+1). E = oracle. U: +9 respond&pos, -1 respond&neg, -5 ignore&pos, 0 else.
- MEASURED means: A -2.5, B 4.0, C -1.3492, D 0.0783, E 4.5.
- Paired: d(B-A)=+6.5[6.08,6.92], d(B-C)=+5.349[4.94,5.76], d(B-D)=+3.922[3.55,4.30] — all exclude 0. Grid 18/18. Verdict: B-WINS (frozen rule).
- Per class: Bpos=Bneg=1.0 EVERYWHERE (always-respond, zero discrimination). Cpos 0.13-0.27 ≈ Cneg 0.13-0.22 (blind, no discrimination).
- HEADLINE (honest): B-WINS by rule, but by always-responding under miss-costly utility — same structural lesson as v1 (B>A is cost asymmetry). The network does not discriminate; FUSION-1 is blind on unseen classes. Breadth evidence stands only at per-sense level (v2 gaps), not as a responder.

## Files
- scratch: v2.6-h-runner.js (recipe), p0/p0b/p0c/p0d/parity JSONs, h4/h5/h6, f1-f6, b1-b6, decision.json, firing-table v2.5 (700x172 rows + streams header), demo JSON+plot v2.
- Next (pre-countersigned): firing-table already built; Kaggle leg (fork tbp.monty, Python port, smoke + Monty test kernels). No push (needs order+PAT).
