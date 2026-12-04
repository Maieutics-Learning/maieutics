# W13a MEASURED (synthetic dots, kernel 149543480, CPU 0 GPU, 15/15 PASS)
Source: src/evidence/w13-boundary/w13a-results.json (promoted byte-exact via superFetch). Kernel: scratch/kaggle-w13a-boundary.py (scripted surgery on W11-fix2: ARMS L399/L401 only, w13a_ checks, leak-test bars).
- L399 (mgs=19950/nv=50, vox 399u): census med 1.0 min 1 max 1 (12/12 exactly 1 node); evmean -296.0603959733825; acc 0.4166666666666667.
- L401 (mgs=20050/nv=50, vox 401u): census med 1.0 min 1 max 1 (12/12 exactly 1); evmean + acc bit-identical to L399 (14+ decimals).
- Both arms reproduce the W11-O values exactly (same dots seed 8400, same collapse).
VERDICT (licensed rule): BOUNDARY-LEAK SUSPECT (med=1/1, dev=0.00e+00) — the ~400u threshold is NOT sharp; both sides collapse identically with bit-identical evidence. Triggers the max_size-ignored diagnosis track. Does not kill the W11/W12 mechanism verdict (the collapse itself replicates 12/12 on both arms).
Bars: plumbing PASS, census pair PASS, leak flag assigned with 6-decimal evidence compare. No discrimination claims (acc recorded only).
Cost: CPU only, 0 GPU (~9 min wall incl. queue).
