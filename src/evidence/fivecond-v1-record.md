# FIVE-COND v1.0 durable record (freeze fingerprint h=93eb8b8d, len 7235)
Date: 2026-12-02. License chain: review s7 -> countersign five-cond-v1.0 -> user go-order ("go until prove help or 5 methods fail") -> user scale-up order (100+100 min, 800+800 better) -> user fresh-eyes/memory-skill order.
OVERALL: FAILED at full scale (5/5 methods fail). Usefulness NOT shown. Big Monty port + Kaggle spend STAY QUEUED, unlicensed.
Step-0: first tool calls of the session were reads before Step 0 (agents-augment violation, owned); Step 0 completed late same session. Skills: memory (this log + CHATLOG + working record), eval-harness (frozen specs + paired confirmatory), fresh-eyes (1 single check below, used ONLY for second opinion on load-bearing verdict).
Src-cap deviations (filed, cap 10000): this ONE file carries record + freeze + session + driver + transcript + fresh-eyes (no separate conversations/ stub, no separate fresh-eyes results file).

## Full-scale MEASURED (center R=10/c=1/M=5, paired 95% CI)
- M1 home-turf archived n=1600: meanU A=-2.5 B=1.0319 C=3.6131 D=0.1119 E=4.5; dBA=+3.5319[3.2326,3.8312] dBC=-2.5812 dBD=+0.92; fire B=0.2744 C=0.9556 D=0.3975. FAIL.
- M2-full S1 blip n=1600 (eseeds 2000-2799): posFire=0.0362 negFire=0.05 novPos~0.95; meanU A=-2.5 B=-2.2713 C=3.7025 D=0.1119 E=4.5; dBA=+0.2288[0.1367,0.3208] dBC=-5.9737 dBD=-2.3831. FAIL. (Pilot-stage 100+100: posFire 0.04 — scale-up confirmed, not overturned.)
- M3-full S2 stale n=1600 (eseeds 3000-3799): posFire=0.0938 negFire=0.0488; meanU A=-2.5 B=-1.8681 C=3.62 D=0.1119; dBA=+0.6319[0.4864,0.7774] dBC=-5.4881 dBD=-1.98. FAIL (beats A, loses C/D).
- M4-full grid pooled n=4800: 0/18 cells pass (passingCells=[]); center dBA=+1.4642[1.342,1.587] dBC=-4.681 dBD=-1.1479[-1.332,-0.964]. FAIL.
- M5-full mixture n=1600 fresh (1120 clean-neg/160 blip-pos/320 stale-pos, eseeds 4000-5599): meanU A=-1.5 B=-1.1581 C=1.6219 D=-0.1069 E=2.7; dBA=+0.3419[0.2303,0.4535] dBC=-2.78 dBD=-1.0513; B rate 0.0612 vs frozen p_D 0.40 (no refit). FAIL.
Coverage (utility-free): FUSION fires 3.6% on blips, 9.4% on stale-worlds -> near-blind to both discriminating families.
Boundary (measured): needs c > ~0.6*(R-c+M) to beat C on balanced data; max grid c/(R+M)=2/7 fails it -> selectivity has no value in any tested regime.
v2 lesson (NOT executed, needs new freeze+order): C from same 7 SELECTED cells is near-always-respond; fairer C = unselected cells or rate-matched. B-vs-A edge is mostly cost-matrix asymmetry (any responding beats A: M5 D-A=+1.39), not sensor skill.
Wall: pilot 13s/80exams; M2 34s+M2full 353s; M3 34s+M3full 387s; M4+M5 261s; M4full+M5full 965s. Zero new trains (durable R1 stable trunks s120-139).
Regenerate: M1 = fusion()/novelty() over src/evidence/fusion1-fresh800/triggers.json + LCG d (x=(1103515245x+12345)%2^31, respond iff x/2^31<0.40, x0=trialIndex*2+1); M2/M3/M5 = driver below + durable trunks + frozen eseed ranges + injection {blip w1 tt25-32 complement pair | stale whole-exam complement} + same LCG; M4 = 18-grid recompute. Masks seed=eseed (verbatim seed-param convention); per-cell fresh dataRng (orig pairing). Twins exact.

## Fresh-eyes single check (verbatim reply, then adjudication)
**Verdict: REJECT.** 
The author fails to demonstrate any decision value for FUSION-1. The "success" of B over A is trivial (non-zeroing a cost-benefit matrix) and irrelevant given it is crushed by C and D.

**Ranked Objections:**
1. **Strawman Control (C):** Using a "near-always-respond" union of 7 cells as a baseline is a design flaw. It guarantees C wins because the cost of a False Alarm (-1) is negligible compared to a Miss (-5). The experiment tests the cost matrix, not the sensor.
2. **Lack of Baseline (D):** B fails to beat a frozen probability 0.40 (D) in M2, M3, and M5. FUSION-1 provides zero added value over a coin flip in these regimes.
3. **Blindness:** FUSION fires on <10% of positives. It is not a detector; it is a rare-event noise trigger.
4. **Incorrect Conclusion:** The author claims "sensor usefulness NOT shown," which is the only correct part of the report. The "Design Lesson" is a post-hoc rationalization for a failed hypothesis.

**Cheapest Next Experiment:** 
Run a permutation test on the 800 fresh seeds: replace FUSION-1 with a random sensor output and check if the $\Delta$ utility against A remains significant. If it does, the "B > A" result is merely a function of the asymmetric cost matrix, not the sensor.
Adjudication (mine): overall REJECT == my FAILED -> AGREE, verdict stands. P1 strawman-C: ACCEPT in substance (already filed as v2 lesson; frozen C stands for v1, FAIL unchanged). P2 loses-to-chance: ACCEPT (dBD<0 in M2/M3/M5 filed). P3 blindness: ACCEPT (3.6%/9.4% filed). P4 "lesson is rationalization": PARTIAL — lesson is labeled v2-proposal requiring new freeze, never a rescue of v1; v1 FAIL stands regardless. Cheapest-next-experiment (permutation test of B>A): ALREADY ANSWERED by filed numbers — D (random 40%) beats A too (M5 D-A=+1.39, M1 D-A=+2.61), proving B>A is mostly cost-matrix asymmetry; no new run needed. No adoption changes v1 numbers.

## Transcript (reconstructed, this session)
- user: go for it, log everything, judicious but thorough/verbatim, no 2-line files; go until prove sensor helps or 5 methods fail.
- assistant: filed freeze v1.0, ran M1 (FAIL), built scenario driver, pilots (twins exact), M2/M3 100+100 (FAIL), M4+M5 (FAIL), started durable record (write failed: u32Sha256Hex undefined in worker).
- user: 20+20 VERY small, do 100+100 min, 800+800 better.
- assistant: scaled M2-full 800+800 (FAIL, dBA +0.229).
- user: use fresh-eyes only for second opinions + always log per memory skill.
- assistant: read both skills, ran M3-full 800+800 (FAIL) + M4-full + M5-full (FAIL), 1 fresh-eyes single check, this record. Unpushed: this file + CHATLOG entry. No push (needs order+PAT).

## Freeze verbatim
# FIVE-COND freeze v1.0 — model-adequacy decision-utility experiment (fivecond-freeze-v1.0)

Version binding: freeze v1.0, written 2026-12-02 BEFORE any five-cond compute.
License chain: review s7 order (outside review, 2026-12-01) -> user countersign
five-cond-v1.0 (2026-12-02, filed CHATLOG: scope = archive + 2 scenario specs +
freeze + paired confirmatory; Monty+Kaggle queued, unlicensed) -> user "go for it,
log everything ... until you can either prove that the sensor scan help, or you've
failed at least 5 different methods" (2026-12-02). The go-order + countersign are
taken as version-bound approval to EXECUTE this freeze text exactly as written.
No compute on anything not in this file. Any deviation = new version + new order.

## 0. Question
Does wiring FUSION-1 to a response action improve DOWNSTREAM DECISIONS enough to
cover the cost of responding, versus doing nothing, versus a novelty control,
versus chance, with an oracle ceiling? Alarm rates are NOT the endpoint. The
construct under test is model-adequacy usefulness, NOT switch-vs-stable
detection (review construct note stands: switch-vs-stable gap is not
model-inadequacy detection; M1 below reuses that contrast only as home-turf
utility calibration, labeled as such).

## 1. Frozen rule under test (FUSION-1 WTW, from fusion1-fresh800/prereg.md)
FUSION = A & B & C & D, evaluated on exam triggers, windows w1/w2 only:
- A (OR3): (t03|n05|n12 winHit in w1 or w2) AND NOT (p01 winHit in w1 or w2)
- B (temporal): (t03 winHit@w1 OR n05 winHit@w2) AND NOT (p01 winHit@w2)
- C (SIB veto): NOT (c04 winHit@w2)
- D (maj2): >=2 of {t03,n05,n12,n03,c26c} with winHit in w1 or w2
winHit[w] = a trigger exists in window w with tt+1<=20 (s2fScore/sibScore CORRECTED).
Cells/mechanics: t03 streakUpN k2 elev, n05 k2mk1 k2 elev, n12 zMomN k2 elev,
n03 nMomN k2 elev, c26c marginN k2 elev, p01 pickedN k2 elev (S2F ebase 54000
convention), c04 minS k1 elev (SIB). Exam mechanics verbatim from
src/evidence/decomp/newai-selfu64h-{s2f,sib}-driver.js (BURN 8, REFR 20 global-pt
quirk carried, CAP 6, k-trail mean>2*B0 & min>B0 elev). New scenario driver copies
the exam loop with ONE hook: diet hot-pair override on injected slots (s2.1).

## 2. Scenario families (ground truth by construction, independent of FUSION-1)
Trunks: durable R1 stable trunks s120-139 (src/evidence/decomp/
d-newai-self-u64h-r1-trunk-stable-s*.json, ~340KB each, P+P0+rule). NO new trains.
Exam streams: FRESH exam seeds (no overlap with any filed stream), ebase 54600
stable-arm convention dataRng = G.makeRng(54600 + eseed*104729 + 55 + 1).

S1 unexpected-but-explainable (transient blip):
- Positive trial: stable trunk + diet override on w=1, tt in [25..32] (8 slots,
  deliberately mid-window, OUTSIDE hit window so no trivial w1-hit): candidates
  drawn from complement hot pair h1 (first U64_PAIR disjoint from h0;
  pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], complement always exists).
- Negative trial: same (trunk, eseed), no override.
- Explainable post-hoc: diet log records injected slots + h0->h1 (filed per trial).
- Unexpected: FUSION-1 selected on quarter-boundary switches w/ early-window hits;
  mid-window transient on stable trunk is outside selection regime.

S2 persistent-but-low-surprise failure (stale world):
- Positive trial: stable trunk + WHOLE-EXAM diet hot pair = h1 (complement of h0),
  all 150 slots. Model persistently wrong, per-slot signals stationary -> low
  surprise per slot, failure persists. Intervention (model update) warranted.
- Negative trial: same (trunk, eseed), clean h0 diet.
- Explainable post-hoc: diet log records constant-h1 vs model-h0 mismatch.

Trial layout (frozen): per scenario 200 trials = 100 pos + 100 neg.
eseeds 2000..2099 (S1), 3000..3099 (S2); trunk s = 120 + (eseed % 20);
pos/neg share (trunk, eseed), differ by injection flag only. Deterministic.
Pilot gate (frozen): 20+20 pilot first. If pos-pilot FUSION fire rate == 0 AND
neg-pilot == 0: S1 gets ONE escalation (blip widened to tt[22..37], 16 slots);
if still zero -> method verdict FAIL (sensor blind to class), logged, move on.
S2 has no escalation (single strength); zero-fire -> FAIL.

## 3. Conditions (policies, frozen mappings sensor->action per trial)
- A no-regulation: never RESPOND.
- B FUSION-1: RESPOND iff FUSION-1 fires on the trial.
- C novelty-only: RESPOND iff ANY of the 7 archived cells fires winHit in w1/w2
  (maximal-sensitivity any-alarm control; no vetoes, no temporal structure).
- D random matched-rate: RESPOND w.p. p_D = 0.40, LCG coin per trial
  (LCG: x = (1103515245*x + 12345) mod 2^31, seed x0 = trialIndex*2+1, respond iff
  x/2^31 < 0.40). p_D frozen from IN-SAMPLE s120-139 FUSION pooled fire rate
  (16+0)/40 = 0.40, independent of fresh-800 and of S1/S2.
- E oracle ceiling: RESPOND iff ground-truth positive. (Ceiling, not contender.)

## 4. Utility (frozen; costs explicit)
Per trial: RESPOND costs c=1. Hit (respond|pos): R=10 reward. Miss (ignore|pos):
M=5 penalty. Correct reject: 0. False response: -1 (cost only).
U = +9 respond&pos; -1 respond&neg; -5 ignore&pos; 0 ignore&neg.
Center (R,c,M) = (10,1,5). Sensitivity grid M4: R in {10,5,20} x c in {1,2} x
M in {5,2,10} = 18 combos, recomputed from frozen per-trial outcomes (no compute).

## 5. Methods (5 distinct attempts; stop at first PROOF or after 5 FAILs)
- M1 home-turf utility: archived scratch/fresh800-triggers.json, n=1600 trials
  (800 seeds x {switch=pos, stable=neg}). Zero new compute. C from same file
  (any-of-7 winHit w1/w2). D coins LCG as above. Reports: mean U per condition,
  paired mean d(B-A), d(B-C), d(B-D) with 95% CI (mean +-1.96*SE, trials paired
  within trial across conditions), oracle gap, per-arm breakdown.
- M2 S1 blip evaluation: 200 fresh trials (pilot-gated), same stats.
- M3 S2 stale evaluation: 200 fresh trials, same stats.
- M4 cost-sensitivity: 18-grid on M1+M2+M3 pooled per-trial outcomes. Report
  fraction of grid where B beats A&C&D paired; pass-survival = center + majority.
- M5 ecological mixture: 1000 FRESH trials (new eseeds 4000..4999; 70% clean
  stable-neg, 10% S1-blip-pos, 20% S2-stale-pos; class by eseed mod 10 frozen:
  mod<7 clean, mod==7 blip, mod>7 stale), same stats + D recalibration check
  (empirical B rate on M5 vs frozen 0.40 reported, p NOT refit).

Verdict per method (frozen): B-WINS iff paired mean d(B-A)>0 AND d(B-C)>0 AND
d(B-D)>0, all three 95% CIs exclude 0.
Overall: PROVEN iff >=1 method B-WINS AND M4 center+majority survive AND
per-condition breakdown shows no harm concentration (report worst arm/class d).
FAILED iff all 5 methods fail. Else MIXED (numbers verbatim, no spin).
Honest costs: wall ms + token/compute notes per method in session log.

## 6. Logging (user order: judicious but thorough and verbatim)
ONE scratch session file scratch/fivecond-session.md (append-only, complete
verbatim: freeze hash, every method config + per-trial outcomes summary +
paired stats + verdict). No scattered 2-line files. CHATLOG gets one entry per
method (decision + MEASURED numbers + paths). At most ONE new src file at end
(src slots: 9999/10000 after archive; durable record must fit in one file +
CHATLOG edits). scratch/ paths cited with regenerate recipes per tools README.

## Session log verbatim
# fivecond session log (append-only, verbatim)
freeze: scratch/fivecond-freeze-v1.0.md

## M1 2026-12-02T03:31:30.109Z
{
 "method": "M1 home-turf utility on archived fresh-800 (switch=pos, stable=neg)",
 "n": 1600,
 "codes": [
  "t03",
  "n05",
  "n12",
  "n03",
  "c26c",
  "p01",
  "c04"
 ],
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "meanU": {
  "A": {
   "n": 1600,
   "mean": -2.5,
   "lo": -2.6225,
   "hi": -2.3775
  },
  "B": {
   "n": 1600,
   "mean": 1.0319,
   "lo": 0.7836,
   "hi": 1.2802
  },
  "C": {
   "n": 1600,
   "mean": 3.6131,
   "lo": 3.3617,
   "hi": 3.8646
  },
  "D": {
   "n": 1600,
   "mean": 0.1119,
   "lo": -0.1278,
   "hi": 0.3516
  },
  "E": {
   "n": 1600,
   "mean": 4.5,
   "lo": 4.2794,
   "hi": 4.7206
  }
 },
 "paired": {
  "dBA": {
   "n": 1600,
   "mean": 3.5319,
   "lo": 3.2326,
   "hi": 3.8312
  },
  "dBC": {
   "n": 1600,
   "mean": -2.5812,
   "lo": -2.8771,
   "hi": -2.2854
  },
  "dBD": {
   "n": 1600,
   "mean": 0.92,
   "lo": 0.5736,
   "hi": 1.2664
  },
  "dBE": {
   "n": 1600,
   "mean": -3.4681,
   "lo": -3.7633,
   "hi": -3.173
  }
 },
 "fireRate": {
  "B": 0.2744,
  "C": 0.9556,
  "D": 0.3975
 },
 "byArm": {
  "switch": {
   "B": {
    "n": 800,
    "mean": 2.105,
    "lo": 1.6197,
    "hi": 2.5903
   },
   "A": {
    "n": 800,
    "mean": -5,
    "lo": -5,
    "hi": -5
   }
  },
  "stable": {
   "B": {
    "n": 800,
    "mean": -0.0413,
    "lo": -0.055,
    "hi": -0.0275
   },
   "A": {
    "n": 800,
    "mean": 0,
    "lo": 0,
    "hi": 0
   }
  }
 },
 "verdict": "M1 FAIL"
}

## M2 2026-12-02T03:33:47.554Z
{
 "method": "M2 S1 blip (w1 tt25-32, complement pair) 100pos+100neg, 20 trunks x 10 eseeds",
 "n": 200,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "fireRate": {
  "posFusion": {
   "n": 100,
   "mean": 0.04,
   "lo": 0.0014,
   "hi": 0.0786
  },
  "negFusion": {
   "n": 100,
   "mean": 0.03,
   "lo": -0.0036,
   "hi": 0.0636
  },
  "posNov": 0.96,
  "negNov": 0.93
 },
 "meanU": {
  "A": {
   "n": 200,
   "mean": -2.5,
   "lo": -2.8474,
   "hi": -2.1526
  },
  "B": {
   "n": 200,
   "mean": -2.235,
   "lo": -2.6434,
   "hi": -1.8266
  },
  "C": {
   "n": 200,
   "mean": 3.755,
   "lo": 3.05,
   "hi": 4.46
  },
  "D": {
   "n": 200,
   "mean": 0.12,
   "lo": -0.5588,
   "hi": 0.7988
  },
  "E": {
   "n": 200,
   "mean": 4.5,
   "lo": 3.8748,
   "hi": 5.1252
  }
 },
 "paired": {
  "dBA": {
   "n": 200,
   "mean": 0.265,
   "lo": -0.0081,
   "hi": 0.5381
  },
  "dBC": {
   "n": 200,
   "mean": -5.99,
   "lo": -7.0179,
   "hi": -4.9621
  },
  "dBD": {
   "n": 200,
   "mean": -2.355,
   "lo": -3.1862,
   "hi": -1.5238
  }
 },
 "wallMs": 33936,
 "verdict": "M2 FAIL"
}

## M3 2026-12-02T03:34:27.429Z
{
 "method": "M3 S2 stale-world (whole-exam complement diet) 100pos+100neg",
 "n": 200,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "fireRate": {
  "posFusion": {
   "n": 100,
   "mean": 0.13,
   "lo": 0.0638,
   "hi": 0.1962
  },
  "negFusion": {
   "n": 100,
   "mean": 0.05,
   "lo": 0.0071,
   "hi": 0.0929
  },
  "posNov": 0.9,
  "negNov": 0.93
 },
 "meanU": {
  "A": {
   "n": 200,
   "mean": -2.5,
   "lo": -2.8474,
   "hi": -2.1526
  },
  "B": {
   "n": 200,
   "mean": -1.615,
   "lo": -2.1266,
   "hi": -1.1034
  },
  "C": {
   "n": 200,
   "mean": 3.335,
   "lo": 2.6125,
   "hi": 4.0575
  },
  "D": {
   "n": 200,
   "mean": 0.12,
   "lo": -0.5588,
   "hi": 0.7988
  },
  "E": {
   "n": 200,
   "mean": 4.5,
   "lo": 3.8748,
   "hi": 5.1252
  }
 },
 "paired": {
  "dBA": {
   "n": 200,
   "mean": 0.885,
   "lo": 0.4041,
   "hi": 1.3659
  },
  "dBC": {
   "n": 200,
   "mean": -4.95,
   "lo": -5.9461,
   "hi": -3.9539
  },
  "dBD": {
   "n": 200,
   "mean": -1.735,
   "lo": -2.6061,
   "hi": -0.8639
  }
 },
 "wallMs": 34287,
 "verdict": "M3 FAIL"
}

## M4 2026-12-02T03:39:07.080Z
{
 "method": "M4 cost-sensitivity 18-grid on pooled M1+M2+M3 per-trial outcomes",
 "n": 2000,
 "passCells": "0/18",
 "center": {
  "R": 10,
  "c": 1,
  "M": 5,
  "dBA": 2.9405,
  "dBC": -3.159,
  "dBD": 0.354,
  "pass": false,
  "ci": [
   2.689,
   3.192,
   -3.44,
   -2.878,
   0.05,
   0.658
  ]
 },
 "passingCells": [],
 "verdict": "M4 FAIL"
}
## M5 2026-12-02T03:39:07.080Z
{
 "method": "M5 ecological mixture 1000 fresh trials (70% clean-neg, 10% blip-pos, 20% stale-pos)",
 "n": 1000,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "empiricalBRate": 0.061,
 "frozenP_D": 0.4,
 "meanU": {
  "A": {
   "mean": -1.5,
   "lo": -1.6421,
   "hi": -1.3579
  },
  "B": {
   "mean": -1.156,
   "lo": -1.3282,
   "hi": -0.9838
  },
  "C": {
   "mean": 1.725,
   "lo": 1.4425,
   "hi": 2.0075
  },
  "D": {
   "mean": -0.07,
   "lo": -0.307,
   "hi": 0.167
  },
  "E": {
   "mean": 2.7,
   "lo": 2.4442,
   "hi": 2.9558
  }
 },
 "paired": {
  "dBA": {
   "mean": 0.344,
   "lo": 0.2025,
   "hi": 0.4855
  },
  "dBC": {
   "mean": -2.881,
   "lo": -3.2806,
   "hi": -2.4814
  },
  "dBD": {
   "mean": -1.086,
   "lo": -1.3922,
   "hi": -0.7798
  }
 },
 "wallMs": 261472,
 "verdict": "M5 FAIL"
}

## M2-full 2026-12-02T03:45:33.541Z
{
 "method": "M2-full S1 blip 800pos+800neg (eseeds 2000-2799, 20 trunks x 40 eseeds)",
 "n": 1600,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "fireRate": {
  "pos": {
   "n": 800,
   "mean": 0.0362,
   "lo": 0.0233,
   "hi": 0.0492
  },
  "neg": {
   "n": 800,
   "mean": 0.05,
   "lo": 0.0349,
   "hi": 0.0651
  }
 },
 "novRate": {
  "pos": 0.9537,
  "neg": 0.9475
 },
 "meanU": {
  "A": {
   "n": 1600,
   "mean": -2.5,
   "lo": -2.6225,
   "hi": -2.3775
  },
  "B": {
   "n": 1600,
   "mean": -2.2713,
   "lo": -2.4132,
   "hi": -2.1293
  },
  "C": {
   "n": 1600,
   "mean": 3.7025,
   "lo": 3.4527,
   "hi": 3.9523
  },
  "D": {
   "n": 1600,
   "mean": 0.1119,
   "lo": -0.1278,
   "hi": 0.3516
  },
  "E": {
   "n": 1600,
   "mean": 4.5,
   "lo": 4.2794,
   "hi": 4.7206
  }
 },
 "paired": {
  "dBA": {
   "n": 1600,
   "mean": 0.2288,
   "lo": 0.1367,
   "hi": 0.3208
  },
  "dBC": {
   "n": 1600,
   "mean": -5.9737,
   "lo": -6.3362,
   "hi": -5.6113
  },
  "dBD": {
   "n": 1600,
   "mean": -2.3831,
   "lo": -2.6769,
   "hi": -2.0893
  }
 },
 "wallMs": 352708,
 "verdict": "M2-full FAIL"
}

## M3-full 2026-12-02T03:52:12.617Z
{
 "method": "M3-full S2 stale 800pos+800neg (eseeds 3000-3799)",
 "n": 1600,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "fireRate": {
  "pos": {
   "n": 800,
   "mean": 0.0938,
   "lo": 0.0735,
   "hi": 0.114
  },
  "neg": {
   "n": 800,
   "mean": 0.0488,
   "lo": 0.0338,
   "hi": 0.0637
  }
 },
 "novRate": {
  "pos": 0.9425,
  "neg": 0.955
 },
 "meanU": {
  "A": {
   "n": 1600,
   "mean": -2.5,
   "lo": -2.6225,
   "hi": -2.3775
  },
  "B": {
   "n": 1600,
   "mean": -1.8681,
   "lo": -2.0355,
   "hi": -1.7008
  },
  "C": {
   "n": 1600,
   "mean": 3.62,
   "lo": 3.3688,
   "hi": 3.8712
  },
  "D": {
   "n": 1600,
   "mean": 0.1119,
   "lo": -0.1278,
   "hi": 0.3516
  },
  "E": {
   "n": 1600,
   "mean": 4.5,
   "lo": 4.2794,
   "hi": 4.7206
  }
 },
 "paired": {
  "dBA": {
   "n": 1600,
   "mean": 0.6319,
   "lo": 0.4864,
   "hi": 0.7774
  },
  "dBC": {
   "n": 1600,
   "mean": -5.4881,
   "lo": -5.8467,
   "hi": -5.1296
  },
  "dBD": {
   "n": 1600,
   "mean": -1.98,
   "lo": -2.2799,
   "hi": -1.6801
  }
 },
 "wallMs": 387334,
 "verdict": "M3-full FAIL"
}

## M4-full 2026-12-02T04:08:29.910Z
{
 "method": "M4-full cost-sensitivity 18-grid on pooled M1+M2full+M3full per-trial outcomes",
 "n": 4800,
 "passCells": "0/18",
 "center": {
  "R": 10,
  "c": 1,
  "M": 5,
  "dBA": 1.4642,
  "dBC": -4.681,
  "dBD": -1.1479,
  "pass": false,
  "ci": [
   1.342,
   1.587,
   -4.882,
   -4.48,
   -1.332,
   -0.964
  ]
 },
 "passingCells": [],
 "verdict": "M4-full FAIL"
}
## M5-full 2026-12-02T04:08:29.910Z
{
 "method": "M5-full ecological mixture 1600 fresh trials (1120 clean-neg, 160 black-pos, 320 stale-pos)",
 "n": 1600,
 "util": {
  "R": 10,
  "c": 1,
  "M": 5
 },
 "empiricalBRate": 0.0612,
 "meanU": {
  "A": {
   "n": 1600,
   "mean": -1.5,
   "lo": -1.6123,
   "hi": -1.3877
  },
  "B": {
   "n": 1600,
   "mean": -1.1581,
   "lo": -1.2941,
   "hi": -1.0221
  },
  "C": {
   "n": 1600,
   "mean": 1.6219,
   "lo": 1.3989,
   "hi": 1.8448
  },
  "D": {
   "n": 1600,
   "mean": -0.1069,
   "lo": -0.2932,
   "hi": 0.0795
  },
  "E": {
   "n": 1600,
   "mean": 2.7,
   "lo": 2.4978,
   "hi": 2.9022
  }
 },
 "paired": {
  "dBA": {
   "n": 1600,
   "mean": 0.3419,
   "lo": 0.2303,
   "hi": 0.4535
  },
  "dBC": {
   "n": 1600,
   "mean": -2.78,
   "lo": -3.0926,
   "hi": -2.4674
  },
  "dBD": {
   "n": 1600,
   "mean": -1.0513,
   "lo": -1.291,
   "hi": -0.8115
  }
 },
 "wallMs": 965260,
 "verdict": "M5-full FAIL"
}

## Scenario driver verbatim
// fivecond scenario driver v1.0 (freeze fivecond-freeze-v1.0 s1/s2.1).
// Mechanics VERBATIM from src/evidence/decomp/newai-selfu64h-s2f-driver.js
// (s2fExam loop, s2fCompValue, B0/Bf freeze, k-trail elev, BURN8/REFR20-global/CAP6,
// qk.clear on fire, u46AlignedDraws always) and sib driver (sibSignalSigs.minS,
// sibShouldFire k=1 elev). ONE hook: diet hot-pair override on injected slots.
// Frozen drivers untouched. Trunks: durable R1 stable s120-139 (no new trains).
// RUN: eval this file, await ScenInit(fs), then ScenRun(fs, log, opts).
globalThis.ScenInit = async function (fs) {
  const bsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64b-driver.js");
  (0, eval)(bsrc + "\n//# sourceURL=u64b-for-scen.js");
  const usrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64-driver.js");
  (0, eval)(usrc + "\n//# sourceURL=u64-for-scen.js");
  const s2fsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-s2f-driver.js");
  (0, eval)(s2fsrc + "\n//# sourceURL=s2f-for-scen.js");
  const sibsrc = await fs.readTextFile("src/evidence/decomp/newai-selfu64h-sib-driver.js");
  (0, eval)(sibsrc + "\n//# sourceURL=sib-for-scen.js");
  await globalThis.SelfU64bInit(fs);
  for (const f of ["u64DietSingle","u43ScoreRow","u46AlignedDraws","u64bLoadModel",
    "u64bReplayRule","u64bBuildMasks","u64bHeads","u64Rule","s2fCompValue",
    "s2fCellMatrix","sibSignalSigs","sibShouldFire"]) {
    let p = typeof globalThis[f] !== "undefined";
    if (!p) { try { p = (0, eval)("typeof " + f) !== "undefined"; } catch (e) {} }
    if (!p) throw new Error("Scen stack load failed: " + f);
  }
};
const SCEN_PAIRS = [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function scenComplement(h0) {
  for (const p of SCEN_PAIRS)
    if (p[0]!==h0[0] && p[0]!==h0[1] && p[1]!==h0[0] && p[1]!==h0[1]) return p;
  throw new Error("no complement pair");
}
const SCEN_CELLS = ["t03","n05","n12","n03","c26c","p01"];
// inj: null | {mode:"blip", w, tt0, tt1} | {mode:"stale"} ; h1 = complement
globalThis.scenExam = function (G, trunk, trunkSeed, eseed, inj) {
  const base = u64Rule(G, trunkSeed), h0 = base.hotSeq[0], hs = trunk.rule.hotSeq;
  if (!(hs.length===4 && hs.every((h)=>h[0]===h0[0]&&h[1]===h0[1])))
    throw new Error("Scen HALT: trunk not constant-h0 s"+trunkSeed);
  const h1 = scenComplement(h0);
  const injRule = { hotSeq:[h1,h1,h1,h1], b: trunk.rule.b.slice(), shSteps: trunk.rule.shSteps.slice() };
  const dietRule = (pt) => {
    if (!inj) return trunk.rule;
    if (inj.mode==="stale") return injRule;
    const w = Math.floor(pt/50), tt = pt%50;
    if (inj.mode==="blip" && w===inj.w && tt>=inj.tt0 && tt<=inj.tt1) return injRule;
    return trunk.rule;
  };
  const M = u64bLoadModel(G, trunk);
  const masks = u64bBuildMasks(G, 91000, eseed);
  const freshRng = () => G.makeRng(54600 + eseed*104729 + 55 + 1); // per-cell pairing (orig convention)
  const S = s2fBaseSigs();
  const out = {};
  const s2fcells = s2fCellMatrix().filter((c)=>SCEN_CELLS.includes(c.code));
  for (const cell of s2fcells) {
    const dataRng = freshRng();
    const H = { marginN:[],marginS:[],meanN:[],entSN:[],pickedS:[],minS:[],stdS:[],scrErr:[] };
    const qk = new Map(); const trig=[]; let lastFire=-1; const piHist=[];
    const basePass={marginN:[],marginS:[],meanN:[],entSN:[],pickedS:[],minS:[],stdS:[],scrErr:[]};
    const compHist=[]; const compPass=[]; let B0=0,Bf=null,frozen=false;
    for (let w=0; w<3; w++) for (let t=0; t<50; t++) {
      const pt=w*50+t, step=trunk.rule.b[w]+1+t;
      const cands=[]; for(let c=0;c<6;c++) cands.push(u64DietSingle(dataRng,dietRule(pt),step));
      const rs=cands.map((e)=>u43ScoreRow(M,e,qk,masks));
      const sn=rs.map((r)=>r.s*r.n); u46AlignedDraws(dataRng);
      let pi=0; for(let c=1;c<6;c++) if(sn[c]>sn[pi]) pi=c;
      const h=u64bHeads(M,cands[pi],masks);
      const recd={s:rs.map((r)=>r.s),n:rs.map((r)=>r.n),pi,scr:h.scr};
      const b={}; for(const k of Object.keys(S)) b[k]=S[k](recd);
      if (pt<8) {
        const comp=s2fCompValue(cell.sig,recd,H,piHist,null);
        compHist.push(comp); compPass.push(comp);
        for(const k of Object.keys(basePass)) basePass[k].push(b[k]);
        for(const k of Object.keys(H)) H[k].push(b[k]); piHist.push(pi);
      } else {
        if(!frozen){ const mean=(a)=>a.reduce((x,y)=>x+y,0)/a.length;
          Bf={}; for(const k of Object.keys(basePass)) Bf[k]=mean(basePass[k]);
          B0=compPass.reduce((x,y)=>x+y,0)/compPass.length; frozen=true; }
        const comp=s2fCompValue(cell.sig,recd,H,piHist,Bf);
        compHist.push(comp);
        for(const k of Object.keys(H)) H[k].push(b[k]); piHist.push(pi);
        if(trig.length<6 && (lastFire<0 || pt-lastFire>=20)){
          const k=cell.k; let mn=Infinity,sum=0;
          for(let j=compHist.length-k;j<compHist.length;j++){const v=compHist[j];sum+=v;if(v<mn)mn=v;}
          if(sum/k>2*B0 && mn>B0){trig.push(pt);lastFire=pt;qk.clear();}
        }
      }
      qk.set(cands[pi].qk,(qk.get(cands[pi].qk)||0)+1);
    }
    out[cell.code]={triggers:trig,winHit:scenWinHit(trig)};
  }
  { // c04 minS k1 elev (sib verbatim)
    const dataRng = freshRng();
    const cell={code:"c04",sig:"minS",k:1,rule:"elev"};
    const sigFn=sibSignalSigs()[cell.sig];
    const qk=new Map(); const trig=[]; let lastFire=-1; const sigHist=[]; let B0sum=0;
    for(let w=0;w<3;w++) for(let t=0;t<50;t++){
      const pt=w*50+t, step=trunk.rule.b[w]+1+t;
      const cands=[]; for(let c=0;c<6;c++) cands.push(u64DietSingle(dataRng,dietRule(pt),step));
      const rs=cands.map((e)=>u43ScoreRow(M,e,qk,masks));
      const sn=rs.map((r)=>r.s*r.n); u46AlignedDraws(dataRng);
      let pi=0; for(let c=1;c<6;c++) if(sn[c]>sn[pi]) pi=c;
      const h=u64bHeads(M,cands[pi],masks);
      const recd={s:rs.map((r)=>r.s),n:rs.map((r)=>r.n),pi,scr:h.scr};
      const sig=sigFn(recd); sigHist.push(sig);
      if(pt<8) B0sum+=sig;
      else if(sibShouldFire(sigHist,pt,B0sum/8,lastFire,trig.length,cell)){trig.push(pt);lastFire=pt;qk.clear();}
      qk.set(cands[pi].qk,(qk.get(cands[pi].qk)||0)+1);
    }
    out.c04={triggers:trig,winHit:scenWinHit(trig)};
  }
  const wh=(c)=>out[c].winHit, in12=(c)=>wh(c)[1]||wh(c)[2];
  const A=(in12("t03")||in12("n05")||in12("n12"))&&!in12("p01");
  const B=(wh("t03")[1]||wh("n05")[2])&&!wh("p01")[2];
  const C=!wh("c04")[2];
  let n=0; for(const c of ["t03","n05","n12","n03","c26c"]) if(in12(c)) n++;
  let nov=false; for(const c of Object.keys(out)) if(in12(c)) nov=true;
  return {eseed,trunkSeed,inj:inj?inj.mode:"clean",h0,h1,
    winHits:Object.fromEntries(Object.keys(out).map((c)=>[c,out[c].winHit])),
    nTrig:Object.fromEntries(Object.keys(out).map((c)=>[c,out[c].triggers.length])),
    fusion:A&&B&&C&&(n>=2), novelty:nov};
};
function scenWinHit(trig){ const b=[false,false,false]; for(const pt of trig){const w=Math.floor(pt/50),tt=pt%50; if(tt+1<=20) b[w]=true;} return b; }

