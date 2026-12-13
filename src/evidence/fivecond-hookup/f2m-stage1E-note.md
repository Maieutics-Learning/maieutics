# F2M Stage-1E (v1.5, licensed): COMPLETE 24/24 — first E1 confusion tables

Kernel: `/code/maieuticsai/fivecond-f2m-stage1e-fixed` (kernelId 149608606, CPU, enableInternet:true).
Status COMPLETE (~16.5 min RUNNING), DONE sentinel present, `results.json` 21233 B complete +
3 per-arm snapshots, all parse OK. Zero fails. RSS telemetry flat (583→584→585 MB: no OOM
trajectory — consistent with the solved serialization diagnosis, not memory pressure).

## MEASURED (descriptive only — no bars, no discrimination claims, per prereg freeze)
All arms: train 30 / tests 60 green; roster 30/30; census med 159 nodes; E0 green; abstain 0.00
everywhere (forced-choice among learned exemplars; clean was never learned).

| test → | switch acc | blip acc | stale acc | clean acc | margin meds |
|---|---|---|---|---|---|
| M1 dense-bright-only | 0.00 (→blip 9, →stale 6) | 0.60 | 0.53 | 0.00 (→stale 5) | ~0.5 all |
| M2 raw-fixed (matched readout) | 0.87 | 0.33 (→stale 9) | 0.20 (→blip 10) | 0.00 (→stale 11) | 1.2–4.2 |
| M3 sparse-full (dials ON) | 0.93 | 0.47 (→stale 8) | 0.33 (→blip 8) | 0.00 (→stale 10) | 1.6–3.4 |

Learn ~28 s/arm; match 150/275/313 s (M1/M2/M3). Confusion keys stored as str(tuple) form.

## Observed patterns (filed as description, NOT claims — single run, no bars)
1. Switch diet is carried by the RAW channel: bright-only M1 scores 0.00 on switch while
   raw-channel arms score 0.87–0.93. (Channel-ablation pattern, consistent with design intent.)
2. Blip/stale cross-confuse symmetrically (mirror-complement diets resemble each other to the
   pipeline): M2 blip→stale 9, stale→blip 10; M3 blip→stale 8, stale→blip 8.
3. Clean (never-learned control) is NEVER abstained and NEVER right: always forced into a diet
   class (mostly stale), with HIGH margins (2.4–3.4) — overconfident-novel pattern, same family
   as D1's strong-evidence overconfidence. Descriptive.
4. Dials ON (M3) vs OFF (M2) in the sparse regime: small deltas (blip +0.13, stale +0.13,
   switch +0.07), same confusion shape — filed as numbers, not as a dials effect.

## Verdict: RUN PASS, E1 DESCRIPTIVE TABLE FILED
The fivecond-hookup E1 exists for the first time: diets produce stable, arm-differentiated
response patterns through the Monty pipeline on real-dot substrate. No discrimination claims,
no "general" language (prereg freeze honored). F2M program: bridge SEED-SAFE + E1 table =
the hookup mechanics (E0) + descriptive responses (E1) actually measured. The "full Monty with
sensors" terminus is reached at the descriptive tier (no novel/generalization claims per s11).

## Countersign: OWED (single review, backend outage)
Three generateText attempts (1×300s page_eval, 1×600s worker-driven, 1×90s health probe 'Reply OK') all stalled with zero chunks — ai-text-plugin reports 'silently-dead stream'. Numbers above are filed as MEASURED-but-UNCOUNTERSIGNED per the v1.1 precedent. Review owed when the backend recovers.
