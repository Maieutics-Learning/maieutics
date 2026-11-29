# U71-SELF-2 act spec v1.0 (filed BEFORE code; S1 of proposal v1.0)

Repo SHA: a82d8a087240d03723a64c981187ec5cee6d556e. CPU-only. No gradients.
Base artifacts (read-only): MOUTH-TRUTH weights/result/ledger (kernel 148184142; commit full 2d8d77e76d3df37d7908abad21551fd40acfec32634886ba2b03d9eb84e21570; sep 0.585492437115307; 12/12 clean labels [0,0,1,1,2,2,3,3,4,4,5,5]; 72/72 admitted), SELF-CARRY sentinel harness (kernel 148193416).

## S1.1 Patterns, seeds, elevator, mouth (identical to SELF spec S1.1 v1.2)
- Same 6 classes / N=24 / seeds train 1000+c*10+k (k=0..3) / held 2000+c*10+k (k=0..1) / patterns() / E (12x19) / EV / SPARE / build_q() / elevator (Em+ev) / W / margins / commit / admission code as u71-self-spec-v1.2 S1.1 (proven in kernels 148184142/148190769/148193416). Base rebuild must reproduce commit full + sep 0.585492437115307 + 12/12 + 72/72 else HALT-BASE.

## S1.2 Health rule vS1.0 (verbatim from SELF spec S1.2 v1.2)
- SCALE = 0.585492437115307. Per clean held query i (12): L = 0 if norm<0.5; 1 if 0.5<=norm<0.95; 2 if norm>=0.95. NaN/Inf → HALT.
- Per lie t=(a,j) (72 admitted order): recompute held margins with lied prototypes; same bins. hash_ok = 0 (lied), sep_ok = 1. Clean: hash_ok = 1, sep_ok = 1.
- w12 = float(L), w13 = float(hash_ok AND sep_ok). Out-of-range → HALT. Sentinel (-1,-1) unreachable, retained as baseline reference only (no gate use in v1.0 trial except descriptive readback already proven).

## S1.3 Abstention rule (NEW, filed; only change vs carry)
- L==0 → ABSTAIN {label: null, sick_flag: True}; L>=1 → LABEL via frozen W6 argmax {label, sick_flag: False}. No threshold search, no override. Filed fact: clean 12x L=2, lied 72x L=0 (from SELF-CARRY ledger).

## S1.4 Act trial graphs (84 builds, same path as carry)
- 84 items: 12 clean (held p_i + clean h_i) + 72 sick (held p_{t%12} + lied h_t). feats14 (w0..w11 + w12 + w13 + bias + pose_vectors), k_n=2, float64 locs, float32-canon hashes. Object IDs 'self2C{i}' / 'self2S{t}'. SELF-walk readback retained DESCRIPTIVE (must be 84/84 else harness-drift note, no gate).

## S1.5 Gates (locked)
- COVERAGE: abstain on all 72 sick else BLOCKED-COVERAGE.
- CLEAN-INTACT: 0/12 clean abstentions AND 12/12 clean labels == [0,0,1,1,2,2,3,3,4,4,5,5] vs MOUTH-TRUTH baseline else BLOCKED-HARM.
- Separation sick<healthy DESCRIPTIVE rule-measured. No re-look/revert.
- Verdict SELF-ACT iff both pass, else BLOCKED-{COVERAGE,HARM} naming first failure.
- S3: SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients greps; ledger-only abstention log.
