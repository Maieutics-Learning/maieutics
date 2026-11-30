# Analysis — U71-WANT v1.2 retry

Ledger: `d-u71-want-ledger-v12.json` (sd 0.2 carried, swap control).

## Measured
- Felt 5/12 composites enter FEEL band (calibration works per-query for 5), stillTied 0/12 (swap unties all 5).
- Ask 0/12 comp + 0/12 clean + 0/12 sick. Clean intact 12/12. False-want 0. Gates green.
- Verdict = WANT-SILENT per locked bars.

## Reading
Swap is gentler than rotation (felt 5/12 vs ~1/12 before) but still unties every felt tie on W4+noise shapes. Two honest readings, same verdict: (a) these synthetic ties are genuinely fragile (noise, correctly silent); (b) any coordinate swap is still large vs these margins. Either way the loop refuses to hallucinate — T27b working. ASK needs displacement-stable ties, which W4+noise cannot give by construction (noise IS the shape). Next is real Q-COMP vectors from the Python pipeline (Kaggle CPU, filed seeds 4000+k/5000+k) — that is WANT-1.3, a lane change needing its own prereg + battery + countersign, not another local tweak.
