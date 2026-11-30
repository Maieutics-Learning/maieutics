# Adjudication — WANTMOUTH-LIVE v1.3 re-close (4/6 labels STANDS, 6/6 substance no-hole)

- re1v13 STANDS (conjunction holds, invented ev8 must pass >=8 + C/M + H==0 + B1/T36e sequence).
- re2v13 STANDS (hole = MISSING+ASK which B1/T36e already HALTs; no gap unless implementation ignores gate).
- re3v13 NEEDS-PATCH label REJECTED as label-error: analysis confirms MISSING short-circuit prevents ASK regardless; falsifier restates the gate (evidences=4 -> MISSING -> ASK must be False). No hole shown inside constraints.
- re4v13 STANDS (same falsifier as gate; no race under C1 single-thread).
- dc1v13 NEEDS-PATCH label REJECTED as conditional-void: "if ASK fires despite <8 then B1 broken" = gate definition, not a hole; analysis admits race impossible under C1.
- dc2v13 STANDS.

Substance: 6/6 agree conjunction + B1 + C1 leave no hole for invented ev8 to ASK inside constraints. Labels: 4/6 STANDS due to 2 label-errors. Battery status: barrage 10 NEEDS-PATCH (A1-A4 adopted) -> re-close v1.1 0/6 precise B1 hole adopted -> v1.2 0/6 void races rejected + C1 -> v1.3 4/6 labels / 6/6 substance. CLOSED on substance with 2 label-errors logged; dissent preserved in verbatims. Spec v1.3 may file; compute still needs exact countersign.
