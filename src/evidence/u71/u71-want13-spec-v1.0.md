# U71-WANT-1.3 spec v1.0 (FROZEN, filed BEFORE code)

Countersign pending: exact v1.0 (premise-u71-want13-v1.0.md + u71-want13-prereg-proposal-v1.0.md). Pre-countersign prep only - NO submit until countersign.
S1 files (this spec) predate want-1.3 module/kernel. Code may not predate S1.

## S0 frozen (HALT)
- Big repo SHA a82d8a08 read-only. Q-COMP rebuild rule filed (WISH-Q trial spec v1.1 S2): k=0..11, plane patterns(c0,4000+k) N=24 + sphere patterns(c1,5000+k) N=24, plane x+=2.0, concat 48 nodes, genes g0=g1=+0.6+jitter, build_q GraphObjectModel k_n=2 -> qvec19 float32-canon -> elevator Em/ev v1.1 -> query -> logits -> argmax. Clean 12 + sick TWINS 12 via same path (filed 9100+k / hash-mismatch).
- Kaggle CPU only for v1.0 (0 GPU). No training, no gradients. Local JS replay allowed for audit (same thresholds, synthetic stand-ins disclosed as audit-only).
- Transparent emit reuses MOUTH-CHEAP channel (frag_write/frag_poll ids-only, hook proof, JSON receipt-only). English-never-gates.

## S1 queries (36, frozen)
- Q12: rebuilt Q-COMP 12 (seeds 4000+k/5000+k, filed rule, no tuning). Expect labels all 4, margins ~0.094, L 0, abstain 12/12 (WISH-Q filed).
- C12: clean singletons 12 (patterns per key, seeds 9100+k, labels [0,0,1,1,2,2,3,3,4,4,5,5]).
- S12: sick TWINS 12 (same Q as C12 sampled, hash_ok=False -> L=0 abstain + revert).
- RNG: mulberry32 + gauss, same streams as mouth-cheap-v1.js / frag-port-v1.py. Seeds filed here, no others.

## S2 loop + gates (verbatim v1.2, real vectors)
- 6 steps FEEL/PROVE/ATTRIBUTE/NAME/EMIT/GATE, thresholds FROZEN (GAP_MAX 0.15, BAND 0.05-0.20, ENT_MIN 1.5, pooled calibration descriptive only). Swap control pre-distance i=seed%11, same seed stream.
- T27a struggle-defined (thresholds bound to filed Q-COMP ~0.09, no post-hoc tuning). T27b noise-proof (swap control: still-tied real ties -> not noise). T27c attribution (sick silent + clean silent + composite ask-rate separate). T27d menu-closed (ids 0..3 only). T27e transparent-emit (hook proves memory write same step). T27f false-want (clean+novel false-ask filed like FA). Fail = HALT (BLOCKED).

## Bars (absolute, filed here)
WANT-ASK iff composites ask shape-0 >=9/12 + clean 12/12 silent + sick 12/12 silent + T27 all green + false-want <=1/12. Else WANT-SILENT. BLOCKED on any T27 fail. Descriptives: ask-rate per kind, confidence histogram, still-tied rate on real vectors.

## Provenance
New files: this spec + want-1.3 kernel (Kaggle CPU) + T27 receipts + ledger + analysis + closeout under `src/evidence/u71/`. No stub weights transfer. No sim assets in tree. Q rebuild uses repo code at filed SHA on Kaggle lane only.
Next (nothing licensed until countersign): countersign exact v1.0 -> submit CPU kernel -> verdict -> closeout. NO submit, NO GPU, NO PUSH without order + PAT.
