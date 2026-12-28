# Stage 3A VERSION 5 SCAN5 closeout (2026-12-27) — report-only; DRIVER CRASH-FIX disclosed

Fired x1 under separate owner fire order ("fire", 2026-12-27) after
the v5 countersign was pushed. Seeds 116001-116040 spent. Ledger:
stage3-3A-v5-scan-ledger.json, sha256
e9685ff2f2f9a50a942b875431c6f34b7ddabf704a29a395f2bd38a178c1c3b3,
canonical hash e973d1ab. Identity assert 120/120; GM0 adjHash 068a7f88
asserted. Verdict field: SCAN5-REPORT-ONLY (driver asserts no
PASS/FAIL, per v5 prereg). Independent recount from ledger rows
matches, including exact-p by integer binomials: driver float
1.7327256500720978e-6 = BigInt exact value.

## Driver crash-fix (countersigned hash superseded, pre-ledger)

The countersigned driver (sha256 84e25385...) crashed on its first
fire attempt: TypeError in continuePolicy/discover, NO ledger or
scores produced (verified: no ledger file existed after the crash).
Diagnosis (in-memory probes, no files changed): exactly one seed
affected, 116032 — room 40 has degree 1 in adj1 (only door to 44);
the rewiring removes [40,44] and adds no door to room 40, so room 40
is isolated in adj2. When the FULL continuation reaches room 40, no
move exists; the frozen code left `next` undefined and crashed.
39/40 seeds ran clean individually; this case simply never arose in
seeds 105001-115040. Fix applied (same pattern as v1 D2a): if the
current room has no doors in adj2, the walker stays in place that
step (next=cur), preserving the 48-step walk and step indexing.
Patched driver sha256
907eb46e5599d14c989b013dae0b69855a0e5e9759fd054e7279a6b569574638
(42395ch) then fired scan5 to completion. Seed 116032 under the fix:
diff FULL-FROZEN = 0 (tie). The fix is a crash remedy for an
unspecified case, not a spec/bar change; it is recorded here and in
the driver header so any reader can judge it. Calib5 driver must
inherit this fix (its countersign will name the fixed hash).

## Results (changed-door accuracy, 12 probes/seed, 40 seeds)

- FULL 0.8292 vs FROZEN 0.6188 vs RESET 0.5479 vs NONE 0.6771 (means)
- FULL-FROZEN: W31 / L4 / T5, n'=35; exact one-sided sign p = 1.73e-6
  <= alpha 4.182e-6 AND W>=28 -> v4 sign diagnostic pass
  (records-only at scan stage)
- Pooled gap: +101 correct probes of 480. NOTE: scan5 pooled sets
  NO bar in v5 (fixed bar predeclared); +101 vs the +100 calib5 bar
  is coincidence of diagnostics, not a derivation.
- Exact DP perm FULL-FROZEN one-sided p = 6.89e-8 (FULL-RESET 1.77e-9)
- Retention FULL-FROZEN mean diff +0.2842
- Rig totals (diagnostic at scan): nb 2983 > rand 2274

Direction holds a tenth consecutive block (pooled series
107/116/110/128/114/155/111/136/124/101; tie counts .../2/5). Prior
verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7), v3 calib3 PASS calib-grade (2fbdcea4), v3 conf3 FAIL sign
(9a29aeb5), v4 calib4 FAIL pooled (f4b6d92d). Next: calib5 draft
(fixed pooled >=100 + sign v4 gate + perm<.01 + retention>=-0.05 +
rig; seeds 117001-117040) -> battery -> calib5 driver (with crash
fix) -> countersign -> fire x2.
