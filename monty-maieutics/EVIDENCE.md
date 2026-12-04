# Evidence (numbers live in generator src/evidence, mirrored here by pointer)
- W11 synthetic voxel-scale: O med 1.0 12/12 / A 69 / B 267 / C 426; evmean -296 -> +379/+569/+569; kernel 149517333 CPU 21/23. src/evidence/w11-voxels/.
- W12 real-memory voxel-scale: O med 1.0 12/12 (P0 parity exact) / A 63 / B 114 / C 129; margins 0.02 -> 1.7-17.7; confusion shifts chess->wiki, never resolves; kernels 149521602 (v2) / 149524009 (v3) / 149526251 (v4) CPU 43/43. src/evidence/w12-voxels/ (prereg v1.0 frozen, fresh-eyes single adjudicated).
- P0 full memory baseline: 12+28, 30/30 PASS, kernel 149248793. Big-Monty port gameplan: src/evidence/bigmonty-port-gameplan-v1.md.
