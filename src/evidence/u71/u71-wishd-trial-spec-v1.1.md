# WISH-D S1/S2/S3 trial spec (FROZEN v1.1, filed BEFORE code)

Countersign: owner "countersigned" on exact v1.1 (premise-u71-wishd-v1.1.md + u71-wishd-prereg-proposal-v1.1.md).
S1 files (this spec + schema + 4 translator prompts) predate kernel source. Code may not predate S1 (T25b).

## S0 frozen (HALT)
- Repo thousandbrainsproject/tbp.monty @ SHA a82d8a087240d03723c64c981187ec5cee6d556e. Base artifacts read-only (E/EV/SPARE/commit/admit/levels from filed stack).
- CPU-only. No gradients anywhere (least-squares closed-form 2x2 solve allowed, no optimizer).

## S2 battery (CPU, 42 queries, gate clean-only)
Kinds (all GraphObjectModel k_n=2 -> qvec19 float32-canon -> filed Em/ev -> 12-space query):
- clean (12): held clean graphs class c=0..5 x held idx 0..1 (heQ, same as WISH-Q/C). True single = c. Prototypes W (6 mean rows, intact mouth).
- sick (12): TWINS[k] = (0,0),(0,6),(1,0),(1,6),(2,0),(2,6),(3,0),(3,6),(4,0),(4,6),(5,0),(5,6); a=TWINS[k][0], j=TWINS[k][1]; query = held clean graph of class a, held idx = occurrence order of a in TWINS[0..k] (0 then 1); prototypes P6m = Wm[:6] where Wm = mouth8 with [a,j] negated; hash = mouth-graph(Wm) vs const_full (mismatch expected -> mode sick). True lied row = a.
- novel (6): torus-knot rule (filed): t = linspace(0,2*pi,24,endpoint=False); x=(1+0.4*cos(3t))*cos(2t); y=(1+0.4*cos(3t))*sin(2t); z=0.4*sin(3t); + N(0,0.02) jitter; feats standard pattern feats with w6 signal (w6=0.6+jitter, others filed pattern rule); seeds 7000+k. Prototypes W (mouth intact).
- mixture (12): Q-COMP v1.1 verbatim (c0 seed 4000+k, c1 seed 5000+k, plane x+=2.0, N=48, g0=g1=+0.6). Prototypes W (mouth intact).

Readout per query (machine JSON, schema u71-wishd-json-schema-v1.1.json):
- d6: 6 dists to prototype rows (W, or P6m for sick).
- best single s1 + margin (nearest-rival gap) + L (same SCALE 0.585492437115307, bins 0.5/0.95).
- 15 pair-mean dists (21-candidate rule WISH-C verbatim: 6 singletons + 15 pair-means of prototype rows); best duo + pair-gain = d(single-best) - d(duo-best).
- LS weights over best duo (closed-form 2x2 normal-equation solve; equal-weights fallback if singular, disclosed) + residual.
- genes: qvec means first 6 columns (w0..w5 by construction order). Report-only.
- hash_ok (mouth-graph hash == const_full).

Thresholds (derived clean-held ONLY, computed in-kernel BEFORE novel/mixture graphs are built; novel/mixture unseen at derivation; printed frozen):
- FAR = 1.5 * max(clean-held min-dist); sF = population std(clean-held min-dist).
- GAIN = 1.2 * max(clean-held pair-gain); sG = population std(clean-held pair-gain).
- BLOCKED-THRESH unless FAR>0 finite and GAIN finite >=0.

Mode rule (filed order):
1. not hash_ok -> sick.
2. min-dist > FAR -> novel.
3. pair-gain > GAIN -> mixture.
4. best-single != true -> mislocated, where true = c (clean) / a (sick, unreachable) / novel-kind -> always mislocated at step 4 / mixture set {0,1}: s1 in {0,1} -> mixture else mislocated.
5. else clean.

Locus rule: report single + duo + residual. Correct iff: clean single==c; sick single==a (lied row); novel all 6 dists > FAR (none-near); mixture (duo-set=={0,1} in top-2 duos) AND (single==4), parts reported separately.
D-USEFUL (Q only): single==4 AND mode in {mixture, mislocated}.

k-NN reference (same 6-dists, k=3, refs = 12 clean-held d6 labeled by class, euclidean, majority, tie -> smaller label; reported, NO gate):
- pred class per query + knn-mode (clean iff: clean pred==c; sick pred==a; novel never-clean -> mislocated; mixture pred in {0,1} -> clean else mislocated). Agreement with D best-single reported.

Sensitivity (descriptive): modes recomputed at (FAR+sF,GAIN), (FAR-sF,GAIN), (FAR,GAIN+sG), (FAR,GAIN-sG). Per-kind mode tables.
Statistics: per-kind rates + pooled + exact Clopper-Pearson 95pct CI (scipy, Wilson fallback disclosed).
Confusion (4 kinds x 5 modes) + trigger rates (hash-fire / FAR-fire / GAIN-fire / mislocated-fallback / clean-fallback, per kind + pooled). Descriptive.
Bars are EXPECTATIONS, not HALT gates (clean 11/12, sick 11/12, novel 5/6, mixture-mode 9/12; locus clean 11/12, sick-row 10/12, novel-none 5/6, mixture-duo+sing4 9/12; USEFUL 9/12). Verdict files measured numbers either way; no tuning. BLOCKED only HEALTH/BASE/THRESH/HARM.

## S3 gates T25a-e (HALT)
- T25a SHA == a82d8a08... (kernel checks rev-parse HEAD).
- T25b S1 (this spec + schema + 4 prompts) predates kernel source (process receipt in CURRENT_TASK; kernel prints T25b-PROC).
- T25c float32 canon (canon() float32 bytes used for graph hashing; kernel greps own source).
- T25d CPU-only + no-gradients (grep absent: torch/cuda/backward/optim/Adam/SGD/fit; linalg.solve closed-form allowed).
- T25e air-gap (redaction: visible JSON keys subset of schema allowlist {dists,mode,locus,single,duo,residual,genes}; blindness: whole-word case-sensitive grep of prompt files for FAR,GAIN,threshold,prototype,candidate,subset,hash,menu,config,arm,pair,duo,single,label,index,decoder finds nothing outside this spec; fresh-instance: per-kind prompt-SHA + instance table printed by kernel). Fail = HALT.
