# F2M prereg v1.1 (staff-audit adoptions: hash gate + order-invariance parity — design otherwise unchanged from v1.0) — fivecond-v2 regenerate + Monty hookup (staged)

License: user order "resume authorizing everything" 2026-12-04. Freezes: src/evidence/fivecond-v2-freeze.md (v1.0 + amendments v1.1–v1.3, v1.5–v1.9, v2.0, inward s15, teaching v1.7, null-dial v1.8). Any deviation = new version + new order. Novel claims gated per freeze s11 (familiar-first). No P0–N3 Big-Monty compute.

## Why staged
The 2026-12-02 battery ran local (172 sensors × 700 trials = 120,400 cell-exams, zero Monty) but its deliverables lived in scratch/ and were wiped — only the freeze doc survives. Stage 0 re-establishes the ground truth durably; Stage 1 is the first Monty execution on it (queued since 2026-12-02: "needs own prereg+countersign+explicit order" — this file is the prereg).

## Stage 0 — regen (local JS, no Kaggle)
- Re-run the battery per freeze recipe: 176 cells (34 s2f × {elev,collapse} × k{1,2} = 136 + 10 sib × {elev,collapse} × k{1,2} = 40; canned v2Canned gate per cell, failures DROPPED + filed), trial set wave-1-identical (P-switch 5000–5099 ×2 arms ebase 54500; P-blip 6000–6099 ebase 54600; P-stale 7000–7099; P-clean 8000–8099; durable R1 trunks s120–139).
- Parity bar: regen reproduces filed snapshot stats — union-OR fires 1.0 pos / 1.0 clean, champion gaps (switch +0.36/+0.32/+0.26, blip +0.28/+0.15, stale +0.37/+0.33/+0.25) within ±0.02, dead-cell list identical (27). Order-invariance: parity subset re-run in two trial orders; bitmatrices must be identical (trials are pure functions of eseed — any difference = HALT + diagnose; contains the alt-reviewer's order-overfit rival). Else HALT, diagnose, no Stage 1.
- Durability (the loss lesson): promote matrix + snapshot to src/evidence/fivecond-v2/ (matrix.json, snapshot2.json) — never scratch-only again. Hash gate: SHA-256 of both files filed at promotion; the Stage 1 kernel verifies hashes before any Monty call (mismatch = HALT). H4–H6 collection may ride along if cheap, recipes frozen in freeze s6.

## Stage 1 — hookup kernel (Kaggle, CPU)
- Mapping: freeze v1.6 trace-to-Message + v1.9 raw-channel fix + v2.0 two-dial defaults (c=1, g=1 — reproduces v1.9 bit-exact): h0 = clip((1+(bright-1)*g/c)/4), h1 = clip((raw/B0)/4); location = [sensor_x, pt*0.02, 0]; morphology constant calibrated on_object=1; tolerances hsv [0.15,0.15,1], weights [1,1,0]; S2 sparse emission on bright_T/rawn deltas ≥0.50.
- Filing: canonical _n4d_learn (rotation-identity fix); teaching protocol v1.7 (each training trial its own exemplar trace-object; binary firing tables forbidden as input).
- E0 gates in-kernel (freeze v2.0): parity (c=1,g=1 bit-exact), gain-moves-h0, thresh-moves-h0, null-B/T flat-h0 + varies-h1, anti-firing-table (rq unused ⇒ FAIL), per-dot dump proving raw reaches hsv[1]. Any gate FAIL = HALT, no E1.
- E1: same 30 exemplars + familiar 45 + clean 15 (60 trials). Descriptive only: familiar acc, clean abstain, census per object, nearest-model confusion on failures. Novel (incl. H1–H6) NOT run — gated per s11 on familiar pass + separate order.

## Frozen bars
Stage 0 PASS = parity within tolerance + durable promotion. Stage 1 PASS = E0 all green + E1 descriptive table filed (per-class acc, abstain, census, confusion). No discrimination claims, no "general" language (freeze s6/s8 bound: "unseen classes tested so far").

## Verdict rule
Hookup licensed as plumbing + descriptive. Any novel/generalization claim without a gated follow-up run = license violation. Cost: local regen (chunked, 30-min cap per piece per freeze s8) + one Kaggle CPU kernel; per-submit order still required before firing.
