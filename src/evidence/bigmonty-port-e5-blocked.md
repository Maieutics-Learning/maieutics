# E5 BLOCKED-on-material (2026-12-05) — do not fire v1.0, no compute spent

Finding (mechanical inventory of the frozen embedded generator, `kaggle-n3-anytime-v11.py`):
- Raw pools (exact, base64-decoded): PGN 4,746 B = 31 windows (0–30); wiki 6,000 B = 40 windows (0–39); novel(rd) 1,460 B = 9 windows (0–8); clean = random bytes (unlimited).
- Consumed (author-accounted, in-kernel asserted): chess 0–29 ALL used (P0/N1/N2 used {0–5, 8–13, 20–25}; N3-fresh used {6,7,14–19,26–29}); wiki 0–5, 10–27 used (12 left: {6–9, 28–39}); novel 0–8 all used.
- E5 v1.0 needs 24 FRESH chess windows. Remaining: {30} = 1 window. SHORT BY 23.

Disposition:
- E5 v1.0 UNFIRED and UNFIRABLE as written — firing with reused windows would violate the fail-closed disjointness gate; firing with new unfiled material would violate the frozen generator. No compute spent, nothing filed as results.
- Honest status: BLOCKED-on-material, not on rules. The N3 residual (gate NOT met, anti-signal +0.30) STANDS unresolved.
- Proposed E5 v1.1 (NOT drafted, needs owner decision + fresh prereg + pre-review): same frozen generator code, NEW filed raw PGN bytes (≥24 windows) embedded + sha256-gated like the P0 artifact, new es base (disjoint by construction). Alternatives if owner declines new material: reduce chess arms (weakens the gate — must be justified in v1.1) or retire E5 (residual stands permanently).
- Wiki (16 left) + clean (unlimited) are sufficient for their E5 arms whenever v1.1 resolves chess.
