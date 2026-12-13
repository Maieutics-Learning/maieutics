# T4-redesign sandbox addendum + Phase-7 check — FILED (2026-12-08, pre-fire)

## Sandbox (metered ledger, same caps as T3v2)
- Max 40 allocator calls (6 C + 6 Cperm + spares), max 2000 tokens/call, max 80K
  total. Per-call prompt+completion metered in-code; per-arm totals + cap filed.
  Overrun = instant FAIL. Blindness by construction (context = ledger + family
  descriptors; finals hash-pinned BEFORE first C call; probe = train-distribution).
  Post-fire audit: no final strings in prompts, freeze < first call, sums ≤ cap.
- Zero Kaggle pool spend (local executor). Reviewer-labor counted separately.

## Phase-7-class check — NO policy teeth, no fresh license needed
- Arms A/B/C/Cperm/D/mimic/random/base-rate/HOLD/length-control move no knob:
  C = read-only-retrieval+proposals (T1 store + T3 shapes), D = C+auditor (T2 gate,
  artifact-only). No live decider, no sensor→regulation path, no memory-write/
  policy/budget teeth. Blocked (9)/(10)/(11) hold; sensor 5-criteria unmet.
- Live code execution anywhere = protocol breach (VOID + new prereg), asserted
  fail-closed in fire request. Enforceable = keyword retrieval, checkpoint writes,
  budget caps, blindness, hash/version ledger. Oracle-required stays engine/sim/
  frozen-rival, never self-certified.
- Tripwire stands: ANY policy/sensor/memory-write teeth at build/fire = VOID +
  fresh Phase-7-class license. Auditor verifies at close.
