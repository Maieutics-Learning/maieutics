# P1 montyport note — P1-METHOD-VOID (null-HOLD acts 17/17) 2026-12-12

Kernel: big-monty-montyport-v1-cpu (151435652 v1, CPU, 120600B). COMPLETE 75 checks:
72 PASS / 3 FAIL (p0_wilson + p0_newcombe_gap: vacuous fam 0/0, banked-pipeline known;
rel_trains: Rstale arm 41 trials not 36 — D-size deviation owned below).

## Numbers (src/evidence/next-steps/montyport-v1-results.json 101110B)

- Battery B1 TRUE (roster+resub) / WITHHELD-silence TRUE / B2 TRUE. Twin/dedup PASS,
gen-disjoint PASS. Method plumbing intact.
- Positive control (H-ramp vs H-noise): n=17+17, Newcombe d=0.5294 CI [0.2186,0.731],
Fisher p=0.0012 → SIGNAL. The method CAN separate same-structure fresh noise from
separate-noise on this implementation. Method validated.
- SHUFFLED: shift=57, C_acc 0.4076 vs shuf 0.3121, gain FALSE → no leakage. WITHHELD
silent TRUE. Both clean.
- null-HOLD: 17/17 ACTED (bad=17, ok=FALSE) → controls fail → P1-METHOD-VOID.
Novel-eid queries do not hold; the implementation predicts instead of abstaining.
- C vs B0b (descriptive under VOID): C 64/157 vs B0b 121/157, d=-0.3631 CI
[-0.4574,-0.2569], McNemar p≈0 — B0b beats C significantly (wrong direction). Had the
method held, this would be SIGNAL-ABSENT with room to spare.
- Deviations owned: (1) D-size — stale arm Rstale=41 (train12+teachR12+D17), not 36;
expected consequence of 17/arm H scale (v2c D was 12); B4 descriptive only, verdict
untouched. (2) D-holdn — null-HOLD ran 17 (pilot H-scale), not prereg-text 50;
outcome 100% act-rate voids at any n; confirmatory v1.2 uses 50+. (3) D-es/D-teach/
D-inventory per build-truth (battery-pinned).

## Reading

Fresh H twin-excluded draws on EvidenceGraphLM v0.58.0: the T1v14 method ports cleanly
(positive control SIGNAL, all silence/shuffle controls clean except null-HOLD), but the
memory verdict is unreachable because novel queries never hold. The implementation does
not abstain on unseen eids — a prerequisite the method requires. Directional data
(B0b>>C) independently suggests no relational-memory signal at pilot scale. P1 CLOSED as
METHOD-VOID (pilot). Confirmatory v1.2 (N>=100, 50+ hold, abstention-first design) needs
fresh prereg + orders; NOT licensed here. Nursery parked.
