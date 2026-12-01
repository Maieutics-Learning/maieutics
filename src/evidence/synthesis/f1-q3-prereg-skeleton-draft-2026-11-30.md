# DRAFT (NOT LICENSED, 2026-11-30): F1-Q3 sensor-validation prereg skeleton (c05 + c26)

Status: DRAFT skeleton for owner review. No prereg frozen, no battery, no countersign, no compute licensed. Pre-countersigning draft per auditor round-2 priority items 1-2.
Convention: DIRECT = filed numbers; PROPOSAL = what the frozen prereg must contain.

## DIRECT (carried from filed verdicts — what Q3 must validate, not re-argue)

- c05 minS/k1/collapse: 19/20 detect (detectRate >= 2/3), meanFA 2.85 (cap 3.0; total 57/60; headroom 3 events / 0.15 mean), fullHR 0.8571 > partHR 0.5758 dir true. Per-seed FAs [4,4,3,3,4,3,1,1,2,3,1,2,3,3,2,4,4,3,3,4]; fails {seed 7}. Fragile.
- c26 marginN/k2/elev: 18/20 detect, meanFA 1.2 (headroom 1.8), fullHR 0.7143 > partHR 0.6364 dir true. Fails {seeds 2, 7}. Per-seed FA correlation c05/c26 0.46.
- Firewall precedent: c35 19/20 but FA 3.15 correctly failed; c21/c16/c33/c37/c39 correctly rejected. Discovery-only: zero validity verdicts exist in this track.
- Closeout: `src/evidence/decomp/self-u64h-f1-closeout.md`; verdict: `src/evidence/decomp/d-newai-self-u64h-f1-verdict.json` (F1-FOUND).

## PROPOSAL: frozen-prereg requirements (both c05-Q3 and c26-Q3, identical gates)

1. Independent trunks: fresh seeds, zero overlap with F1's 20 det trunks. PIN + EXAMHASH + RULE-IDENTITY re-filed; driver frozen between W0 and W1 (examHash COMPUTE-then-FILE).
2. FA-first ordering (required for c05; same gate for c26): re-estimate meanFA with CIs on independent trunks FIRST. If point estimate > 3, cell dies with no dose-response spend. If upper CI exceeds cap, stop before dose-response spend. c05 dies on FA alone regardless of detection.
3. Positive-control grading: known-magnitude injected events -> monotone response (must-fire + must-silence canned checks + graded slope, not just must-fire).
4. Stable-silence on narrowing-without-switch: windows matched for answer-narrowing WITHOUT a switch must stay silent (kills the leading task-structure rival in adjudication 1.5a). Pre-file the matched-window construction.
5. Dose-response with CIs + rank tracking + latency (graded events; rank/latency dissociation required before claiming two sensors vs one latent — single-latent rival: post-switch confidence concentration).
6. REQUIRED empirical null arm (hardened per round 2 — gating, not optional): permuted trigger windows or switch-free matched windows on the same trunks; the next FOUND must carry a measured false-discovery estimate. Quorums + FA caps + direction gates alone are absolute bars without a null; Q3 must supply the null distribution the program generates itself.
7. Bars (quorum 15/20; same QUALIFYING shape + null gate): #{s: detectRate_s >= 2/3} >= 15 AND meanFA point estimate <= 3 with upper CI below cap AND full-vs-partial direction AND null-arm comparison passed. Any validity claim without all four is refused.
8. Execution order c05-Q3 vs c26-Q3 (not settled here): fastest-falsification (c05 first) vs best-candidate (c26 first). Both preregs filed identically; owner orders the run sequence once Q3 trunk costs are stated. One build at a time.

Blocked until Q3 passes: anything claiming selective consolidation or sensorhood (U69-integrated, U67(b)/U68(b), F2 thresholding on margin scalars, v1.4-citing-sensing). F2 stays BEHIND validation.
