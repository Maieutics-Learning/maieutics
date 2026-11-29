# U71-0 v1.0 barrage r1-dwell.md — verbatim

Angle: DWELL ENFORCEMENT (T0a). Focus ONLY on: dwell-25 enforced in exactly one place, logged block counter matching re-derived count, age track vs switch times, 0 violations across all archived paths. Is T0a checkable as written? What single test would make U71-0 uninterpretable if dwell leaks?

---

1. Verdict: STANDS

2. Analysis: T0a is checkable. The proposal enforces a single canonical generator, mandates archived realized arrays (including dwell-age and switch times), and requires a block counter. By comparing the archived `dwell-age` transitions against the `switch times` and the `block counter`, a reviewer can verify if the dwell-25 constraint was bypassed or leaked. The "single implementation" requirement prevents shadow-generators from producing the archives.

3. Hardest falsifier:
`grep -r "constant-psw" src/evidence/u71/` 
OR 
`assert(archived_path.dwell_age[t+1] == (archived_path.dwell_age[t] + 1) if no_switch else 0)`
(If any `dwell_age` increment is skipped or reset without a corresponding `switch_time` entry, or if a constant-hazard filter is detected in code, the U71-0 oracle is invalid and the run is uninterpretable).
