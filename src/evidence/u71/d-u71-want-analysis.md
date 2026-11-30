# Analysis — U71-WANT v1.0 local trial

Ledger: `d-u71-want-ledger.json` (36 queries: 12 comp + 12 clean + 12 sick).

## Measured
- Ask: comp 0/12 shape-0, clean 0/12, sick 0/12. False-want 0. Clean intact 12/12.
- Gates: T27a PASS (thresholds in module), T27d PASS (no sphere/mixture/novel in loop), T27e PASS (hooks == emits, 0/0).
- Comp gaps ~0.34-0.37 (d0 ~0.02-0.04) — outside frozen FEEL band (gap 0.05-0.15, d0 >0.05) bound to filed Q margins ~0.09. Synthetic grave shapes (W4+noise) do not reproduce filed margin scale, so FEEL correctly silent.
- Verdict per locked bars = WANT-SILENT (gates green, ask below 9/12 bar).

## Reading
Generic loop works as gated: healthy-only, noise-proof (pre-distance shuffle), menu-closed, transparent-emit, zero false-want. It does not hallucinate wants on these shapes — silence is correct here, same honesty as WISH (flags lack, asks nothing without warrant). To earn ASK, need grave shapes at filed margin scale (full pipeline queries, not W4+noise) — queued as WANT-1.1 with real Q-COMP vectors (own delta-battery + countersign).
- Module fix disclosed: moved frozen thresholds into module for T27a compliance (no spec change; constants identical to spec).
