# Premise — U71-TWIN-2 self-repair wave (v1.0, NOT licensed)

Status: v1.0 DRAFTED (first evolve step on battery-closed TWIN-1 v1.2 TWIN-TALK), NOT licensed. No compute, no driver edit, no submit.
Next: battery → re-close → confirm → countersign exact version → execute.
Depends on: MOUTH-TRUTH (kernel 148184142; 72/72 green loc==lie-row; commit 2d8d77e7; sep 0.5855); TWIN-1 v1.2 TWIN-TALK (kernel 148195691; base fidelity True; freeze 12; COLD-ISO clean; DIAG 12/12; boot 12/12 H1-H4+touch; OID-PROOF True; revert hash-identical).

## Project (2-3 lines)
TWIN-1 proved a frozen copy can be diagnosed offline and its booted handshake verifies the lie — but the heal (H4) copied the truth back from the ledger, a circularity the re-close adopted openly. TWIN-2 asks the smallest ledger-free evolve: can the booted twin repair itself from its own diagnosis alone — re-negate the single diagnosed element, no truth file read — and hash back to the original? No new learning, no gradients, no language. Still CPU-only.

## Terms (this draft only)
- Original: frozen MOUTH-TRUTH weights/graphs/hashes (read-only).
- Twin: filed copy of mouth weights with ONE filed lie (sign-flip at (a,j) from the 12-list), diagnosed while non-running.
- Cold-diagnosis (unchanged W1.3): pure matrix diff vs truth + ledger label reads, module greps clean, runtime-ordered before first twin build.
- Self-repair (NEW): booted twin, given ONLY its own diag location (a,j) + its own sick weight value, negates twin[a,j] again (self-inversion, no truth-file read, no ledger graph copy), rebuilds mouth graph + 12 touch-graphs, and must hash-equal the filed original. Repair reads are twin-side only (asserted by grep + runtime file-open log).
- Handshake (non-English): same H1-H3 as TWIN-1 (full-differs / row-exactly / effect) + H4-SELF (self-repaired graph hash == filed original + labels == clean).

## Scope agreement
- Monty side = repo at filed SHA a82d8a08, CPU-only, same 6 patterns + seeds + E/EV/SPARE as MOUTH-T (no Habitat/YCB/GPU).
- Same 12 filed lies as TWIN-1 (TWINS list verbatim). No new lies, no second mutation per twin.
- Same-brain SELF track untouched; twin never rewrites the original (repair happens on the twin copy only).
- Locked verdicts TWIN-REPAIR (diag + boot + self-repair all pass on every tried lie) / BLOCKED-{DIAG,BOOT,REPAIR,HAND} with named blocker.
- Firewall: twin numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH / SELF-CARRY / TWIN-TALK verdicts immutable; this verdict moves nothing except licensing a TWIN-3 multi-fault proposal (parked, needs own prereg).

## Verified claims (numbers sacred)
- MOUTH-TRUTH: 72/72 green loc==lie-row, commit 2d8d77e7, sep 0.5855, 12/12 (kernel 148184142, 0 GPU).
- SELF-1 v1.2 SELF-CARRY: carry 84/84 + sens 84/84 + noharm 12/12 (kernel 148193416, 0 GPU).
- TWIN-1 v1.2 TWIN-TALK (kernel 148195691, 0 GPU): base fidelity True; FREEZE 12; COLD-ISO deny_hits=[] import_ok=True; DIAG 12/12; BOOT 12/12 H1-H4+touch; OID-PROOF True; orig rebuilt True; H4 via ledger-copy revert (circularity adopted openly).
- FULL v1.1: stub displacement gaps ≈0 — handshake/repair must rest on hashes + labels, not displacement; filed as rival.

## Done / Next
Done: TWIN-1 v1.0 barrage 10/10 STANDS (cold-leakage → W3) → v1.1 re-close 4/4 STANDS (revert-circularity → hash-equality; cache rejected) → v1.2 confirm 2/2 CONSISTENT → EXECUTED TWIN-TALK (v1-v3 my bugs disclosed, v4 complete). Next: TWIN-2 v1.0 battery → re-close → confirm → countersign → twin spec (self-repair) → trial on 12 filed lies → verdict → closeout. NO compute until countersign; CPU-only.

## The ask
Hammer this premise + attached TWIN-2 proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a TWIN-REPAIR verdict uninterpretable (does re-negation prove self-heal or just re-state the filed negation? repair reads truly twin-side? H4-SELF satisfiable without ledger?).
<=150 words, numbered. No ELI5.
