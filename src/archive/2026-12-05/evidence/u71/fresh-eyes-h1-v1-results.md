# Fresh-eyes H1 v1 review (single, 2026-12-05)

VERDICT: NEEDS-PATCH

1. Ambiguous substitution timeline: "v1.0 freezes design" yet substitutions occur in "v1.3" — leakage window. Patch: replace "v1.3 WANT arithmetic" with "v1.0". Break: tuning-by-versioning risk.
2. Vague "outlier/shift arms": no defined triggers or quantitative bounds. Patch: define by [X] standard deviations from median(C). Break: arbitrary exclusion (p-hacking).
3. Confirmation: Firewall — U71 strictly observational, CPU-only, no silent tuning evident.

Verdict: NEEDS-PATCH (adjudicated in h1-countersign.md — point 1 corrected as misreading: v1.3 is the external artifact's version, now disambiguated; point 2 adopted as median±3×MAD + named V′; v1.1).
