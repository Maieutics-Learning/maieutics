# Fresh-eyes — walkthrough v1 explainer review (4/4 NEEDS-PATCH, all adopted)

Date: 2026-11-30. Artifact: `src/evidence/u71/u71-wantmouth-live-walkthrough-v1.md` (this session's explainer).
Brief (sealed, same for R1–R4): ruthless reviewer, artifact-only, verdict STANDS/NEEDS-PATCH + single hardest gap/falsifier, <=150 words numbered. Via `root.generateText` x4 parallel (`Promise.all`), raw replies verbatim below.

## Verbatims

### R1
1) **NEEDS-PATCH**

2) **Non-deterministic rebuild path for `ev8`:** The explainer mandates taking the "first 8 guesses in sorted name order," but the rebuild recipe (Section 6.2) instructs to "sort triples by (graph_id, mlh_id)." These are distinct sorting keys. Without the explicit mapping of "name order" to `graph_id` or `mlh_id`, an agent cannot reproduce the exact `ev8` sequence, rendering the subsequent Margin, Gap, and Entropy calculations unreproducible.

### R2
1. **Verdict**: NEEDS-PATCH

2. **Hardest Gap**: **Unreproducible evidence extraction**. The explainer specifies extracting "the first 8 hypothesis evidences sorted by (graph_id, mlh_id)" from a byte stream via regex. However, it fails to define the exact data structure of a "triple" or the specific regex pattern used to parse `detailed_run_stats.json`. Because the file size is massive (1.8GB) and the "first 8" depend on a specific sort order of non-sequential IDs, any rebuild attempt without the exact regex/parser logic will result in different `ev8` sets, rendering the `margin`, `gap`, and `WANT` calculations unreproducible.

### R3
1. **Verdict:** NEEDS-PATCH.

2. **Hardest Gap:** Unreproducible state due to "Receipt Gap" (Section 4). The author admits the primary audit logs (`wantmouth-live-ledger.json` and `wantmouth-live-hook.txt`) are unrecoverable because they exceeded the API listing cap. Claiming the ledger is "re-derivable" via a "frozen spec formula" is a logical fallacy in a technical rebuild; you cannot validate the *actual* output of a run using a formula that describes how the output *should* have been calculated. Without the raw hook/ledger files, the "100/100" honesty claim is an assertion, not a verifiable fact. The rebuild cannot prove the "hook == mem" requirement without the missing artifacts.

### R4
1) **NEEDS-PATCH**

2) **Ambiguous formula for Entropy (ent).** The explainer states `ent = softmax(−ev·8) entropy`, but does not specify the base of the logarithm (natural vs. base 2). Since the trigger threshold is a precise float (`ent >= 1.5`), using $\ln$ vs $\log_2$ results in different boolean outcomes for the same input. A rebuild agent cannot determine if `1.5` refers to nats or bits, making the "honesty" check unreproducible without the original source code.

## Adjudication (mine, per point)

- R1 ACCEPT. ELI5 gloss ("name order") drifted from frozen order. Fix: frozen order IS `(graph_id lexical, mlh_id numeric)`; ELI5 "name" = graph_id string. Spec language "sorted hypothesis keys" = this tuple. Patched in v2 sections 1/2/6.
- R2 ACCEPT. Recipe described sort but did not quote exact byte-stream parser. Fix: v2 quotes both regexes verbatim, chunk/overlap sizes, triple tuple shape `(graph_id str, mlh_id int, ev float, byte_offset int)`, and kernel line refs (233–397 backbone; parse 256–311).
- R3 ACCEPT (scoping correction, not a new hole in the run). Re-derivation proves METHOD reproducibility, not the missing bulk files. Fix: v2 states verdict basis explicitly = stdout gate lines + filed observer/eval/hook/quota/log-tail; hook==mem 100/100 is a stdout count + same-iteration construction receipt, not an independently re-auditable bulk file; limitation owned, no overclaim.
- R4 ACCEPT. Log base was implementation-implicit. Fix: v2 states natural log (`math.log`, nats), min-shifted softmax with ×8, threshold 1.5 nats; worked consequence (Big ent≈0) unchanged.

Score: 4/4 NEEDS-PATCH, 4 adoptions, 0 rejects. No diminishing-returns claim (first round on this artifact). Next: v2 walkthrough files the patches; no re-battery (explainer, not load-bearing science — science stays frozen in spec v1.3).
