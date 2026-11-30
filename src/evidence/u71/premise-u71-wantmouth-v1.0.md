# Premise — U71-WANTMOUTH machine-readable want attached to mouth (v1.0, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no submit. Next: battery → patch → re-close → countersign exact version → spec → build.

Depends on: MOUTH-PORT-OPEN (fragWrite/fragPoll ids-only, T18a-d PASS, CPU v2 kernel 148270101-adjacent path @a82d8a08); MOUTH-CHEAP-OPEN (hook pattern); WANT-1.3 WANT-ASK (Q12 12/12 ask, C/S 0/12 silent, false-want 0/12); WANT-LIVE-PER-EPISODE (fixed 0/100, rolling 8/100, per-step SILENT); INSPECTOR-LIVE-TRACE (100/100 det true); MOUTH-DETAILED v1.3 EXPOSED (diary exists, not yet wired).

## Project (2-3 lines)
Attach WANT to MOUTH now as one machine-readable packet any reader (Monty updater, another AI, inspector) can poll same step — not English, not for everyone, just unambiguous. FEEL drives a mouth write into graph memory; poll reads it back. Hands are parked as a capped future channel on the same bus (write=HALT in v1.0, proving the bus reserves the path without using it).

## Terms (this draft only)
- Mouth-bus = graph mem object {ch, id, L, margin, gap, matches, err, rev} + hook lines. ch=mouth in v1.0 (ch=hand reserved, any hand write = HALT).
- Want-packet = FEEL result encoded as numbers only: gapProxy=err/maxErr, askFixed (stub 0.05-0.20 text, expected 0 on Big), askRoll (median+sd OR matches>=2&err>=mean, from own run), L from mouth margin/sep rule (2 clean / 0 sick / -1 zero-ev baseline carried).
- Any-reader = no English in loop (ids/vectors/floats only, T18a carried); JSON receipt after, never loop input. Monty updater, another AI, or inspector all poll the same mem object — whoever polls, same bytes.
- Hands-future = same bus, ch=hand, payload = code/surroundings edit descriptor (opaque bytes in v1.0, never executed). v1.0 proves reservation (decode + HALT on hand), not actuation.

## Scope agreement
- Stub-only v1.0 first (local CPU, no Kaggle, no Big loop writes): 12 Q-COMP + 12 clean + 12 sick (seeds filed in spec). Big-live wiring is a separate prereg after OPEN (reuses this exact packet).
- Transparent = writer logs FRAG-WRITE line, poller logs FRAG-READ line same step, hook==mem receipt. No file/JSON read in poll path.
- Frozen: packet schema + FEEL formulas + ch reservation + honesty (no invented gaps, silent-on-MISSING for per-step). Not frozen: rolling band values (recomputed per run, filed with history).
- Locked verdicts WANTMOUTH-OPEN / BLOCKED-{WRITE,READBACK,DET,HAND-LEAK,ENGLISH}.

## Verified claims (numbers sacred)
- Mouth-port fragment live in Big graph path (T18a-d PASS, 12/12 + 12/12, 50x det).
- Want-ask works on real vectors (Q 12/12, C/S 0/12 silent, false-want 0/12) and per-episode on Big (fixed 0/100, rolling 8/100).
- Inspector trace pattern (hook==rows, det 0.0) travels verbatim.
- Quota untouched (no compute yet). K3 stands.

## Done / Next
Done: v1.0 drafts (this premise + proposal). Next: v1.0 battery → countersign exact v1.0 → packet spec + T35 gates → local build → verdict → closeout. Big-live wire + hands actuation each own prereg + battery + countersign. NO compute until countersign. NO PUSH without order + PAT.

## The ask
Hammer this premise + attached proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest falsifier that would make a WANTMOUTH-OPEN verdict uninterpretable (packet theatre: JSON logged but no reader polls it same step?). <=150 words, numbered. No ELI5.
