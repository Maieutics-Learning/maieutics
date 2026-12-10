# S-install v2 g25a note (gate 0.25, 21600s) — CLOSED 2026-12-10

Kernel: maieuticsai/big-monty-sinstall-v2-g25a-cpu (151048160, v1, fresh slug, CPU, enableInternet, timeoutSeconds=21600). Source: src/tools/kernels/kaggle-sinstall-v2-g25.py (137175B, in-page fetch byte-equal, gate 0.25 + wrap helpers + joint block verified pre-fire).
Status COMPLETE (~3h wall: queued with zero execution output at 2h and 3h checks, log XFV11-START 14:56:03Z, COMPLETE 17:53Z — inside the 21600s window; queue-lottery survived like g05i). 97 checks: 94 pass, 3 fail. Probe 10/10 PASS (deterministic re-derivation from byte-exact results.json 148452B).

## Numbers (sacred)

- sres: R=12/12 S=0/12 U_unwrap=0/12 W_wrap=11/12. sres_B1 False (roster U=False; R floor 12/12 holds) / B2 True / B3 True → SRES-BATTERY-FAIL (inherited shape, same as g50).
- sinstall: U_old 0x12, U_matched 0x12 (roster False), W 195-231/window, R_ref 291-369, S_ref 285-372. SINSTALL-STILL-BROKEN (matched roster=False n=12 dots-ok=False).
- v2 at 0.25: U_matched roster False, 0 dots x12; sine_orig 24-54 dots roster True resub 0/12; rampflat 228-327 dots roster True resub 0/12 → V2-STILL-BROKEN (sanity=True Mroster=False Mdots=0/12 e0hold+p0core True).
- Wrap audit (B4, all as pre-specified): sine_orig dots==wrapdots 12/12 (wraps==dots, third confirmation); rampflat wrapdots 0/12 (noise-driven); U arms 0 dots + 0 wrapwin hits (wrap-free confirmed); R_teach/S_teach/W 12/12 wrapwin hits → filtered R=[0,0] n=0 VACUOUS (predicted: slope-7 ramp wraps ~4x/window), S=[0,0] vacuous, U_unwrap=[0,12]==raw, U_matched=[0,12]==raw.
- Joint: G25-VOID (raw R=12/12 holds but U-install fails: roster=False Mdots_pos=0/12). Tripwire quiet (retained n=0<6), construction quiet (matched wrapdots=0).
- Curve now complete at 4 points: R 11 (0.50) -> 12 (0.25) -> 7 (0.10) -> 6 (0.05); U installs ONLY at 0.10/0.05. No gate has R>=10 AND U-install. The 0.25-midpoint-satisfies-both hypothesis is REFUTED by measurement.

## Reading

The joint gate is unsatisfiable across all four filed gates: 0.50 and 0.25 have R without U; 0.10 and 0.05 have U without R. P0's report-only tradeoff (R-without-U vs U-without-R) is now measured at the midpoint, not just bounded. Per v1.1 the verdict is VOID — terminal for this point, no re-tune. The mid-gate question is closed empirically; what remains is the owner decision (kill/park recorded; P per-dot-rerun and A arch-pivot remain legitimate fresh preregs, unfiled).

## Close-out owed

- Probe 10/10 PASS (this note). Post-review + countersign-post OWED (generateText backend dead at close; 120/240/480s timeouts filed; single-probe recovery rule stands).
- Battery B4 post-hoc fresh-eyes still OWED (owner pre-countersign stands; post-hoc review on recovery).
- NEXT: push pile on order+PAT (unpushed: g25 kernel + battery + countersign + fire-request + results + note + INDEX + CHATLOG + transcript + record).
