# U69 probe v2 note — RUN (2026-12-06): NO-ADVANTAGE (DUAL == SINGLE), descriptive

Kernel: `big-monty-u69-probe-cpu-v2` (CPU, timeout 7200, private, `enableInternet:true`) → COMPLETE, `results.json` 44/44 checks, 0 fails. Byte-exact source (`src/tools/kernels/kaggle-u69-probe.py`, 87,620 B). Kill-switch green (fetch bytes=3652, hash `5df603eb…`, p0pass).

Setup: DUAL (fast+slow, frozen sparse addresses) vs SINGLE (equal total capacity), matched compute/exposure/updates, M8 protocol + touch log; A3 = 3 alien proposals x frozen 150-slot chunking (9 exams), traces only.

## Headline (kernel-filed verdict: NO-ADVANTAGE)
- SINGLE: pre 12/12 → post 10/12 (forget d=0.1667, CI −0.10–0.45 incl 0); B_after 1/6 vs B_scratch 6/6 (transfer d=−0.8333, CI excl 0 — no transfer).
- DUAL: pre 12/12 → post 10/12 (forget d=0.1667, identical); transfer d=−0.8333, identical. DUAL == SINGLE everywhere measured.
- A3: 9 exams, traces filed in `report.a3`, no validation wording per guard.
- p0: wilson fam_chess [0.19,0.81] (3/6), newcombe late−fam d=0.3333 CI incl 0, fisher p=0.5455.

## Verdict
Capacity-matched DUAL confers no retention or transfer advantage over SINGLE at this scale — descriptive, no novel claim. A3 traces stand as filed. Nothing steered.

Context: v1 ERRORED-infra (0 files) was the missing-`enableInternet` submit flag, not a Kaggle outage (see `next-steps/egress-resolution-2026-12-06.md`).
