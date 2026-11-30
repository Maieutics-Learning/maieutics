# Analysis — U71-WANT-1.3 CPU kernel v1 (PARTIAL, full 36 owed)

Ref /code/maieuticsai/u71-want13-cpu-v1, COMPLETE, CPU 0 GPU. Base pipeline replicates filed WISH-Q (Q-FAIL Q-FLAG, labels 12x4, margins ~0.0944, L 12x0).

## Measured (kernel log verbatim)
- WANT13-FEEL inband=12/12 entok=12/12 still=7/12 hook=12/12
- T27A PASS (12/12 gaps in 0.05-0.20 and <0.15). T27B still=7/12 descriptive (displacement-stable ties exist on real Q - first non-zero still rate; synthetics were 0/12). T27E hook 12/12.
- WISHQ-Q replicates filed numbers exactly. WISHQ_PY_EXIT=0.
- WANT13-VERDICT printed WANT-ASK (composites only).

## Gap (disclosed)
v1 ran Q12 only (composites). Spec S1 requires 36 (Q12+C12+S12) for bars: composites ASK >=9/12 + clean 12/12 silent + sick 12/12 silent + false-want <=1/12. Clean/sick silent + false-want NOT measured in v1 - full ASK verdict NOT earned yet.
- Meaning: real Q ties are displacement-stable (7/12 survive swap vs 0/12 synthetic) and in-band with high ent - the loop fires where synthetics correctly stayed silent. Mechanism probe works; full trial needs v2 (C12+S12 via same pipeline).
- Next: kernel v2 (full 36: Q12 + C12 patterns 9100+k + S12 hash-mismatch, same thresholds/swap/frag, T27a-f) - same spec/bars, no moves. Needs fresh countersign (spec v1.0 + kernel v2) before v2 submit. NO GPU, NO PUSH.
