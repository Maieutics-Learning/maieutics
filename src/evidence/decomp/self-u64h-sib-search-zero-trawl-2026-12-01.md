# S2-A zero-exam trawl (reads-only, exploratory, 2026-12-01)

Source: filed F1 s0-19 ledgers (40 cells) + scratch/c26-r0.json corrected rescore.
Method: corrected detectRate, keep-alive any-1-of-4 (gap uses late-null proxy,
marked exploratory), ALWAYS-FIRE exclusion (real>0.5 and gap<0.05),
SAME vs c26-corrected (Jaccard>=0.85 + agreement>=0.85).
Detail: scratch/sib-zero-trawl.json (40 rows, Jaccard/agreement/keep-alive).

Result: 18 prelim KEEP (all UNIQUE vs c26 — max Jaccard 0.027, agreement 0.40-0.55).
None SAME-as-c26. No subsumption yet (needs stableRate + domination on same seeds).

Top by late-proxy gap (exploratory, NOT validity):
c21 marginS/k1/collapse 0.475; c37 scrErr/k1/collapse 0.40;
c25 marginN/k1/collapse 0.25 +quiet; c24 marginN/k1/elev 0.175 +dir;
c27 marginN/k2/collapse 0.15 +dir+quiet; c13 pickedS/k1/collapse 0.10 +quiet;
c33 entSN/k1/collapse 0.10; c05 0.075 +dir+quiet; c36 0.075 +dir+quiet;
c08 stdS/k1/elev 0.05 +dir+quiet; c15 0.05 +quiet; c38 0.025 +quiet;
c04/c22/c07 quiet-only.

Excluded as ALWAYS-FIRE (high fire, gap<0.05): c23-type and similar (real≈null).
c05 survives keep-alive here (gap 0.075 + dir + quiet) but Q3-KILLED on
direction+null stands — kept as reference only, never promoted without
fresh-seed replication.

Limit: (i)-gap uses refractory-coupled late nulls (known inflated). Promotion
requires replication on R1 s120-139 decoupled stable nulls (S2-A W1 exams:
port filed cells to 800st harness, zero new trains). S2-B deltas need new compute.
Status: EXPLORATORY KEEP, no calibration licensed.
