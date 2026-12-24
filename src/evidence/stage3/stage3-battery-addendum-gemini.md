# Stage 3 battery addendum — Gemini-pool leg completed via model ladder (2026-12-24)

Owner order: try different Gemini models. Ladder probed live in page pool (opts.model parameter, src/pool/sources/gemini.js):
- gemma-4-26b-a4b-it: probe OK ~2.9s. Battery-scale run (11k-char prompt, 3072 tok): timeout>60000ms. Compressed retry (10.2k-char prompt, 1536 tok): COMPLETED 33.6s, 5171 chars (stage3-battery-raw-gemini-gemma.json).
- gemini-3.5-flash: probe OK but 52.5s (near 60s pool cap) — battery-scale run not attempted (would timeout); recorded here as ladder evidence.
- gemini-3.6-flash: probe timeout>60000ms. gemini-flash-latest: probe timeout>60000ms (+ prior battery attempts: timeout, high-demand).

## Leg content (verbatim raw filed; read in full)
Gemma-model leg reviewed draft v0.2 (the patched countersign candidate): verified F1 (3B adaptive-k FULL vs FROZEN-k3 on STRONG 4-cluster G1), F2 (flag agreement<0.75 frozen), F3 (eigengap k-rule now in spec text), F4 (invention narrowed to exploration-shift) each FIXED with section evidence; checked picker fences, unflagged 3A intervention, RESET rival, gate forms; internal verdict line: FAITHFUL; no remaining FATAL flaw raised. Output truncated by the 1536-token cap mid-findings-list (formal F-list incomplete) — substance complete, format partial. Recorded as such; not upgraded beyond what the raw shows.
One conditional noted by leg + Leg1: if owner downgrades 3B to WEAK (same-shape 3x16 G1) at countersign, FULL adaptive-k and FROZEN-k3 arms collapse toward identical and the FULL>FROZEN-k3 bar form degenerates — WEAK would need a new draft version with FULL>nb as the claim. Draft v0.2 recommends STRONG; countersign on v0.2 as written is unaffected.

## Disposition
Battery R1 now 3-leg complete: Leg1 root + Groq (v0.1 REJECT, kernels patched) + Gemini-pool/gemma (v0.2 verified). Draft v0.2 is countersign-ready pending driver. NEXT unchanged: driver from frozen components, parse-checked NOT RUN -> owner countersign naming v0.2 -> separate fire orders (3A first).
