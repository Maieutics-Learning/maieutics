# S-install v2.0 battery addendum — CONFIRM-as-filed (2026-12-08, pre-fire)

Carried: install-battery B1 (report completeness: 12 windows + wrapfree proof) /
B2 (replication gate inherited) / B3 (WITHHELD silence). Sufficient as filed.

Gate-change battery (new — the threshold is the variable):
- P0/E0 must HOLD under each candidate gate (0.50 reproduce + 0.10 + 0.05): the
  kernel runs the full battery per gate; any break is filed as the cost of the fix,
  and a gate that breaks P0/E0 cannot be the FIXED gate even if it installs.
- Null-discrimination must survive: too-lax gates that install nulls/WITHHELD
  (B3-analog fail) reject the gate — fixes blindness-for-deafness trades explicitly.
- Cost guard: max_graph_size 20000 + wall-clock filed per gate; OOM/timeout = arm
  VOID on cost (fix too expensive, filed).
Constraint: CIs for every contrast (carried from v1.x adjudication); no mechanism
claim at any gate (install diagnostic only). Fire still needs pre-review + order.
