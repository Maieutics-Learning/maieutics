# Full-Monty closeout (user full-run order, 2026-12-04): terminal record of all six licensed items

Standing order: "go for it, countersigning everything until the results of all of these are in,
and we've tested the full Monty with all of the bells and whistles and sensors attached."
Terminal states (each countersigned; ledgers in src/evidence/, rows in src/RESULTS_INDEX.md):

1. W13a boundary probe — COMPLETE (kernel 149543480, 15/15): L399/L401 both census med 1.0,
   evidence bit-identical, both reproduce W11-O. Verdict refined by maxsize diagnosis (below)
   from LEAK-SUSPECT to identical-by-construction; lumping mechanism STANDS.
2. W13b phase sweep — COMPLETE (kernel 149543484, 41/41): O==1 all 5 phases, A==69 all 5 phases
   var=0. Verdict LUMP-CONSISTENT (aliasing rival contained-against).
3. W13a max_size diagnosis — COMPLETE (kernel 149552659, 21/21): cap binds at C10 (12/12 missing);
   A/B identical because both caps non-binding (1 node vs ~20k). Verdict CAP-BINDS-WHEN-SMALL.
4. N fine-grid Idea2 router — RUN PASS descriptive (kernel 149546809, 46/46, 0 GPU): route-acc
   A 0.3889 / B 0.6111 / C 0.4444, all inside 1000-shuffle null. Grids move acc but still ≈chance.
   NO fix-routing claim.
5. D1 decision kernel — RUN PASS + go/no-go NO-GO (kernel 149550420 v3, 8/8; v1/v2 VOID for
   filed mechanical bugs): CUR==NONE 241, REF==RAND 178, S-NOISE 228, ORACLE 960, harm 0,
   firewall clean. Weak evidence sub-threshold; strong evidence overconfident. NO authority granted.
6. F2M fivecond-regen + hookup — CLOSED TERMINALLY: Stage 0 parity FAIL (gaps 0/0/0, HALT per v1.2);
   synthetic crash arc (deterministic seed-5102 poison on synthetic×pipeline); bridge SEED-SAFE
   (11/11, both seeds on real-dot); Stage-1C ONE run ERROR (kernel 149566377; es-scheme bug voids
   E1 + traceless worker death at write-out). No Monty hookup E1 obtained; sensors-attached
   terminus NOT reached via this path.

NOT licensed / NOT run (explicitly out of scope, no compute): Big-Monty P0–N3 port (gameplan only),
A1 Alien Phase A beyond intake (intake PASS, static verification only), novel-gated arms (s11).

Net: collapse/lumping CONFIRMED (W13a/b+maxsize), routing null (N), decision NO-GO (D1), hookup
terminally blocked (F2M). The full Monty with sensors is documented as unreached, with the
blocking findings filed — that documentation IS the deliverable of the order's last clause.
