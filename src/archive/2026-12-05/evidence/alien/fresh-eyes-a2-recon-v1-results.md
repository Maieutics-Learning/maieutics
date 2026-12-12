# Fresh-eyes A2-recon v1 review (single, 2026-12-05)

CHALLENGE: The Groq fallback and flash model are in separate namespaces, but the usage log is filed globally, risking a cross-namespace telemetry leak. NEEDS-PATCH.
Verdict: CONFIRM (adopted in a2-recon-prereg-v1.md v1.1 — per-namespace usage logs).
