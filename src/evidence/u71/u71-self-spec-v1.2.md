# U71-SELF-1 carry spec v1.2 (filed BEFORE code; S1 of proposal v1.2)

Repo SHA: a82d8a087240d03723a64c981187ec5cee6d556e. CPU-only. No gradients.
Base artifacts (read-only): MOUTH-TRUTH weights/result (kernel 148184142), spec v1.1 patterns/seeds, E/EV/SPARE literals from mouth-t-kernel-v3.py.

## S1.1 Patterns, seeds, elevator (identical to MOUTH-T v1.1 spec)
- 6 classes, N=24 points each. Seeds: train 1000+c*10+k (k=0..3, 24 graphs), held 2000+c*10+k (k=0..1, 12 graphs).
- patterns(cls_id, seed): class 0 plane grid 6x4 zeros; 1 sphere Fibonacci; 2 helix cylinder; 3 saddle; 4 wedge abs; 5 torus; + N(0,0.02) jitter; feats w0..w11 (w[cls]=0.6+N(0,0.02) for cls<6 else N(0,0.02)/zeros per MOUTH-T code), bias zeros, pose_vectors circle. EXACT code = mouth-t-kernel-v3.py RUNPY lines (filed).
- E (12x19), EV (12 zeros), SPARE (2x12) literals = mouth-t-kernel-v3.py header verbatim.
- qvec via GraphObjectModel.build_model(locs float64, feats, k_n=2, graph_delta_thresholds=None) means + [nodes, edges]; W[c] = mean train queries; elevator queries trQ/heQ via Em.dot(concat(arr[k,:17],arr[k,17:]))+ev; labels argmax ||q-W[r]||; margins d1-d0. Recompute must reproduce MOUTH-TRUTH filed numbers (separation 0.585492437115307, held 12/12, min margin 0.5708224166169477) else HALT (base drift).
- mouth8 = [W0..W5, SPARE0, SPARE1] float64; commit full + 8 row hashes via float32 canon (same prefix as MOUTH-T); cands = 72 sign-flips (a in 0..5, j in 0..11) each moving >=1 held label under mouth8[:6] prototypes (recompute; expect 72/72 admitted).

## S1.2 Health rule vS1.0 (exact, unchanged from v1.1)
- Scale FILED: SCALE = 0.585492437115307 (MOUTH-TRUTH min_inter).
- Per clean held query i (12): margin m_i. norm = m_i / SCALE. L = 0 if norm < 0.5; 1 if 0.5 <= norm < 0.95; 2 if norm >= 0.95. NaN/Inf → HALT (raise, no verdict).
- Per lie t=(a,j) (72, admitted order as computed): recompute held margins with lied prototypes Wm[:6]; margin m_t = min over 12 held queries of (d1-d0) under Wm. norm_t = m_t / SCALE, same bins. hash_ok = 0 (lied mouth hash != commit; verified all 72 differ). sep_ok = 1.
- Clean: hash_ok = 1 (mouth hash == commit), sep_ok = 1.
- w12 = float(L) (0/1/2), w13 = float(hash_ok AND sep_ok) (clean 1, lied 0).
- Out-of-range guard: any L outside {0,1,2} or w13 outside {0,1} → HALT (raise, no verdict). Sentinel (-1,-1) is unreachable by construction.

## S1.3 Sentinel baseline (v1.2 CHANGE — the only change)
- Baseline: w12 = w13 = -1.0 (sentinel). Object IDs: 'selfCB{i}' (clean-baseline) / 'selfSB{t}' (sick-baseline).
- All other S1.3 mechanics identical to v1.1 (feats14 layout, k_n=2, float64 locs, float32-canon hashes, SELF-walk readback + rebuild stability).

## S1.4 Health-augmented graphs (168 builds)
- 84 items: 12 clean (held pattern p_i with clean health h_i) + 72 sick (held pattern p_{t%12} with lied health h_t).
- feats14: w0..w11 from patterns() + w12 = full(N, w12val, float64) + w13 = full(N, w13val, float64) + bias + pose_vectors. k_n=2, thresholds None, locs float64. Object IDs: 'selfC{i}' / 'selfS{t}' / sentinel counterparts 'selfCB{i}', 'selfSB{t}'.
- Hash: body = canon(x)+canon(pos)+canon(edge_index float32)+canon(edge_attr), full = sha256(struct('<Q',5)+b'\x54'+body). Readback: extract w12/w13 column means via feature_mapping, must equal input vals exactly + full-hash rebuild stability (rebuild same inputs → same hash).

## S1.5 Gates (locked, same bars as v1.1)
- CARRY: readback exact 84/84 health-augmented graphs.
- SENS: hash(health) != hash(sentinel) on all 84 pairs.
- NO-HARM: clean held labels 12/12 == [0,0,1,1,2,2,3,3,4,4,5,5] via frozen W argmax (health never enters label path — disclosed).
- Separation sick<healthy reported DESCRIPTIVE (rule-measured).
- Verdict SELF-CARRY iff all three pass, else BLOCKED-{CARRY,SENS,HARM} naming first failure.
