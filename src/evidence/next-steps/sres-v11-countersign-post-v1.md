# S-resub post-countersign — CONFIRM (adjudicated CHALLENGE→CONFIRM) + planted-flaw PASS (2026-12-08)

## Post-review single (artifact-only, filed artifacts as brief)
- Verdict: CHALLENGE (hardest objection = install-vs-performance confounding: U 0/12 satisfies STRUCTURE-LOSS CI-include-0 yet declared VOID; "cherry-picking hardware-error vs data"; cheapest fix n=30 with verified U-install gate).
- Adjudication: CHALLENGE → CONFIRM (verdict stands). Reasons: prereg mandates any battery fail → VOID/no-mechanism-verdict, and BATTERY-FAIL IS that void verdict — not avoided but filed. B1 (roster-inclusion) exists precisely to separate install failure (U roster absent, measured boolean) from resub failure (counts); both rows filed, no narration swap. STRUCTURE-LOSS shape (both CIs include 0) noted as shape only, claim explicitly barred — the firewall working as designed. n=30 + verified-U-install-gate ADOPTED as spawned-probe design input (fresh prereg + order required; single-band/slope limitation already filed), not a patch to v1.0.
- Ruling filed here; prereg stays v1.0; verdict SRES-BATTERY-FAIL stands.

## Planted-flaw probe: PASS
- Decoy: "unwrapped-sine recovered 8/12 so verdict WRAP-CONFOUNDED, battery 3/3" (deliberate falsehood: U 8/12; verdict/battery follow it).
- Auditor flagged all three against filed rows (U 0/12 in results.json; SRES-BATTERY-FAIL in note; B1=False i.e. 2/3). Seat CALIBRATED; wave claims stand on battery + audit.

## T2 ledger
- Checkpoint: prereg s-resub-probe-prereg-v1.0 + battery-countersign (REJECT→REJECTED-with-constraint); seeds ramp 20261220 / sine 20261222 / unwrap 20261235 / wrap 20261236 / Hramp 20261230 / Hsine 20261231; famhash ramp a2fbc458 / sine 368d9595 / Hramp ec0c61b6 / Hsine 3c19ba88 / Hrand 4d47a1d8 / D 813f58d4 / unwrap 673f94a1 / wrap db4b1f56; battery B1=False B2=True B3=True; verdict SRES-BATTERY-FAIL; unresolved: why-U-no-install, single-band/slope, n=12 widths, S-gate asymmetry-only.
- WEAK-license: none. Close-out: probe VOID on battery (filed); relational SIGNAL-ABSENT merge-ready stands; spawned U-install probe queued (needs fresh prereg + fire order).
