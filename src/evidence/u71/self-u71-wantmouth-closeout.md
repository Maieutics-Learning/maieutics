# U71-WANTMOUTH closeout (v1.1 backbone, local stub)

Verdict: WANTMOUTH-OPEN (countersigned exact v1.1 build, owner "lets try and build it" 2026-11-30).

Backbone hub live stub-local: WANT=(C AND M) AND NOT H with C/M/H bits carried. Q 12/12 ASK (C/M==1 H==0, id>=0 L=2, hook==mem); C 12/12 silent (C==0, gap ~0.96 out of band, ent ~0.61, matches=1); S 12/12 silent with H==1 veto respected (same ev8 as Q, C/M==1, abstain+revert, no bypass). Hook 36/36 readback, false-want 0/12, 50x det, hand zero-exec with reservation receipt.

T35a no-English PASS (numbers in, hook out); T35b readback PASS; T35c det PASS; T35d hand-leak PASS (decode+HALT, 0 exec); T35e backbone-honesty PASS (no ASK with H==1 or without C/M==1; MISSING→silent).

Mouth speaks vectors any reader can poll; English translator sidecar allowed after (receipt, never loop input; Monty may build its own). Hands stay reserved ch=1.

Licenses ONLY Big-live wire (same packet on live diary path) + hands-actuation (separate, each own prereg + battery + countersign). Neither moves filed verdicts nor flips K3.

Files: premise/proposal/spec v1.0 + v1.1 + batteries (10/10+4/4+2/2 + delta 4/4+2/2) + writer/poller v11.js + wave/analysis + this closeout. NO PUSH without order + PAT.
