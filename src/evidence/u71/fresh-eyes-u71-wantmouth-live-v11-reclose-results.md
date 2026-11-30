# Adjudication — WANTMOUTH-LIVE v1.1 re-close (0/4 STANDS first wave reviewer-misread + 0/6 second wave precise hole)

- First wave (re1-4/dc1-2): REJECT as reviewer-misread (claimed A1 missing; files contain A1-A4 verbatim). Brief underspecification, not artifact bug. Re-ran with full text.
- Second wave (re1b-4b/dc1b-2b): ACCEPT B1 (6/6 convergent, implementable): ASK condition C==1&&M==1&&H==0 necessary but insufficient without explicit precedence (MISSING short-circuit before WANT eval; H-veto priority before ASK; no stale registers; atomic check order). Patch into v1.2 as B1 hard-gate order.
- No other adoptions. Patch v1.2 filed. Next: re-close v1.2 (4+2).
