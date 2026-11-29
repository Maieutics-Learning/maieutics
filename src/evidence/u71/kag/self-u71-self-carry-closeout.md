# U71-SELF-1 v1.1 closeout (2026-11-29): BLOCKED-SENS

- Kernel v2 ref /code/maieuticsai/u71-self-v11-carry-v2 (kernelId 148190769), CPU, 0 GPU. (v1 148190203 HALT-norun on dropped imports; disclosed, no science ran.)
- Base reproduced byte-exact: separation 0.585492437115307, truth 12/12, commit 2d8d77e7, admission 72/72.
- CARRY: readback+rebuild-stable 84/84 True. NO-HARM: clean labels 12/12 unchanged True.
- SENS: False — all 72 lied worst-margins quantize to L=0/w13=0, identical to the (0,0) zero baseline, so the gate is unsatisfiable as specified (spec bug, filed openly).
- Verdict: BLOCKED-SENS. Carry is proven (readback); sensitivity gate needs a sentinel baseline.
- Queued: v1.2 (sentinel w12=w13=-1 baseline, same bars) via delta battery; SELF-TWIN rival v1.0 drafts.
