# W13b MEASURED (synthetic dots, kernel 149543484, CPU 0 GPU, 41/41 PASS)
Source: src/evidence/w13-phase/w13b-results.json (promoted byte-exact via superFetch). Kernel: scratch/kaggle-w13b-phase.py (surgery on W11-fix2: scales O/A × phases [0, 0.1, 0.25, 0.4, 0.5]u, 10 cells).
- Null control HOLDS: O census == 1 at all 5 phases; O evmean (-296.0603959733825) and acc (0.4167) phase-invariant.
- Test: A census == 69 at all 5 phases ([69.0 ×5], var=0, min=max=69 every phase); A evmean (379.271521850108) and acc (0.6667) identical every phase.
VERDICT (licensed rule): LUMP-CONSISTENT — sub-voxel phase shifts change nothing at either scale. R3's aliasing rival is CONTAINED against (it predicted oscillation/staircase; observed exact stability, census and evidence both). Combined with W13a: the collapse is a stable lump with a NON-sharp boundary (leak-suspect stands as the boundary characterization; sharp-threshold rejected).
Bars: plumbing 10/10 PASS, null control PASS, lump label assigned with per-phase table. No discrimination claims (acc recorded only; void by standing verdict).
Cost: CPU only, 0 GPU (~9 min wall incl. queue).
