# Archival bundle: src/evidence/u70/f12-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - dc1-confirm.md bytes=114 sha1=da24b7edcfb9e2ed90d28ca4bbf42fe7fff9f802
# - dc2-confirm.md bytes=127 sha1=766893cb89f740a57b85609b358b51deca73ad59
# - r1-calibration-definition.md bytes=364 sha1=1287f9ecd3e31839a491ad3eaa6e0ead5839c904
# - r10-missing-falsifier.md bytes=270 sha1=591f8412ea3a3aa7ea00899d0e9c656609cd5ec5
# - r2-retention-adequacy.md bytes=294 sha1=8c63de13281b67b9a710a341b3fb739f4d019963
# - r3-oracle-phase.md bytes=135 sha1=49ae1d25fb3e0bdbd726c8135e1792cc936cc68b
# - r5-test-strength.md bytes=264 sha1=492adaafdb009f5f9482ca499e1f1c08af86cbdc
# - r6-second-variable.md bytes=194 sha1=be590828f7684ea9fcc3ca878e9dc19e57530a02
# - r7-ledger-size.md bytes=256 sha1=0fa4ed1b2871e508c205724940e45c6b3aa199c7
# - r8-determinism-scope.md bytes=309 sha1=8d2e61141401bc32efd2784b754bc4dec7f224ba
# - r9-scope-creep.md bytes=133 sha1=c917067b067942872aec459d97e1a1f92b1732e3
# - re1-residual-retention.md bytes=314 sha1=538c2bbdd3cfb5c7759f017a9dbda3892a4bf07c
# - re2-residual-precision.md bytes=288 sha1=745c0fbdcfb249ea52dadf7e66aeabca9978f46b
# - re3-residual-tests.md bytes=204 sha1=9e73474282db8eca7b0ea02edc49aca40f02f3bb
# - re4-residual-scope.md bytes=114 sha1=20f0b8d2cc590c3d2d8a99d7dcf0624b634ac2d8
# Count: 15

@@@BEGIN FILE dc1-confirm.md bytes=114 sha1=da24b7edcfb9e2ed90d28ca4bbf42fe7fff9f802 @@@
# dc1 confirm (sealed)

VERDICT: CONSISTENT. Tighter 1e-4 tolerance resolves coarse precision without regression.
@@@END FILE dc1-confirm.md @@@

@@@BEGIN FILE dc2-confirm.md bytes=127 sha1=766893cb89f740a57b85609b358b51deca73ad59 @@@
# dc2 confirm (sealed)

VERDICT: CONSISTENT. Tighter tolerance + explicit hit_t directly address the issue without regression.
@@@END FILE dc2-confirm.md @@@

@@@BEGIN FILE r1-calibration-definition.md bytes=364 sha1=1287f9ecd3e31839a491ad3eaa6e0ead5839c904 @@@
# U70-F12 battery verbatim r1-calibration-definition.md (2026-11-27, sealed)

Angle: calibration-definition
Verdict: NEEDS-PATCH
Finding: ECE definition lacks a minimum sample threshold for bin-wise accuracy; n_b=0 risks undefined accuracy defaulting to zero/NaN and deflating ECE.
Falsifier: a seed with n_b=0 in the top bin producing an undefined accuracy term.
@@@END FILE r1-calibration-definition.md @@@

@@@BEGIN FILE r10-missing-falsifier.md bytes=270 sha1=591f8412ea3a3aa7ea00899d0e9c656609cd5ec5 @@@
# U70-F12 battery verbatim r10-missing-falsifier.md (2026-11-27, sealed)

Angle: missing-falsifier
Verdict: NEEDS-PATCH
Finding: E2 single-point (0.6) check blind to non-linear miscalibration in 0.1-0.5 range.
Falsifier: E2 passes while slope deviation hides elsewhere.
@@@END FILE r10-missing-falsifier.md @@@

@@@BEGIN FILE r2-retention-adequacy.md bytes=294 sha1=8c63de13281b67b9a710a341b3fb739f4d019963 @@@
# U70-F12 battery verbatim r2-retention-adequacy.md (2026-11-27, sealed)

Angle: retention-adequacy
Verdict: NEEDS-PATCH
Finding: aggregated bins block retrospective re-binning / alternative-scheme validation.
Falsifier: a future audit requiring 20-bin or non-equidistant reliability diagrams.
@@@END FILE r2-retention-adequacy.md @@@

@@@BEGIN FILE r3-oracle-phase.md bytes=135 sha1=49ae1d25fb3e0bdbd726c8135e1792cc936cc68b @@@
# U70-F12 battery verbatim r3-oracle-phase.md (2026-11-27, sealed)

Angle: oracle-phase
Verdict: STANDS
Finding: none.
Falsifier: n/a.
@@@END FILE r3-oracle-phase.md @@@

@@@BEGIN FILE r5-test-strength.md bytes=264 sha1=492adaafdb009f5f9482ca499e1f1c08af86cbdc @@@
# U70-F12 battery verbatim r5-test-strength.md (2026-11-27, sealed)

Angle: test-strength
Verdict: NEEDS-PATCH
Finding: E4 is a vacuous presence check; does not verify bin-sum integrity (N=sum n_b).
Falsifier: a row with calBins present but bins not summing to N.
@@@END FILE r5-test-strength.md @@@

@@@BEGIN FILE r6-second-variable.md bytes=194 sha1=be590828f7684ea9fcc3ca878e9dc19e57530a02 @@@
# U70-F12 battery verbatim r6-second-variable.md (2026-11-27, sealed)

Angle: second-variable
Verdict: STANDS
Finding: none (ECE swap + logging alter no training/eval decision).
Falsifier: n/a.
@@@END FILE r6-second-variable.md @@@

@@@BEGIN FILE r7-ledger-size.md bytes=256 sha1=0fa4ed1b2871e508c205724940e45c6b3aa199c7 @@@
# U70-F12 battery verbatim r7-ledger-size.md (2026-11-27, sealed)

Angle: ledger-size
Verdict: NEEDS-PATCH
Finding: 4-decimal rounding across 10 bins can accumulate and mask MCE deltas.
Falsifier: cumulative rounding error exceeding the calibration delta.
@@@END FILE r7-ledger-size.md @@@

@@@BEGIN FILE r8-determinism-scope.md bytes=309 sha1=8d2e61141401bc32efd2784b754bc4dec7f224ba @@@
# U70-F12 battery verbatim r8-determinism-scope.md (2026-11-27, sealed)

Angle: determinism-scope
Verdict: NEEDS-PATCH
Finding: floating-point identity unsafe; cuDNN nondeterminism / memory alignment could break expect-~0 paired deltas.
Falsifier: non-zero F12-F11 paired delta despite identical seeds/paths.
@@@END FILE r8-determinism-scope.md @@@

@@@BEGIN FILE r9-scope-creep.md bytes=133 sha1=c917067b067942872aec459d97e1a1f92b1732e3 @@@
# U70-F12 battery verbatim r9-scope-creep.md (2026-11-27, sealed)

Angle: scope-creep
Verdict: STANDS
Finding: none.
Falsifier: n/a.
@@@END FILE r9-scope-creep.md @@@

@@@BEGIN FILE re1-residual-retention.md bytes=314 sha1=538c2bbdd3cfb5c7759f017a9dbda3892a4bf07c @@@
# re1 residual-retention (sealed)

VERDICT: STANDS. Residual: 4dp limits exact re-binning at rounding-coincident boundaries; trace-hit ambiguous for masked trials. Adjudication: PARTIAL — hit_t defined (ctx-guess-correct, all trials incl. masked); 4dp caveat filed openly, adequate for 10/20-bin + adaptive use.
@@@END FILE re1-residual-retention.md @@@

@@@BEGIN FILE re2-residual-precision.md bytes=288 sha1=745c0fbdcfb249ea52dadf7e66aeabca9978f46b @@@
# re2 residual-precision (sealed)

VERDICT: NEEDS-PATCH. Residual: 1e-3 tolerance too coarse for 6dp targets; low-count bins amplify rounding. Adjudication: ACCEPT — tolerance tightened 1e-3 -> 1e-4 (worst-case 4dp accumulation ~5e-5, 1e-4 is 2x slack). Micro-patched directly in v1.1.
@@@END FILE re2-residual-precision.md @@@

@@@BEGIN FILE re3-residual-tests.md bytes=204 sha1=9e73474282db8eca7b0ea02edc49aca40f02f3bb @@@
# re3 residual-tests (sealed)

VERDICT: STANDS. Residual: 6dp float drift may trip tolerance on high-variance traces. Adjudication: ACCEPT as covered — 1e-4 tolerance >> float drift (~1e-12); no patch.
@@@END FILE re3-residual-tests.md @@@

@@@BEGIN FILE re4-residual-scope.md bytes=114 sha1=20f0b8d2cc590c3d2d8a99d7dcf0624b634ac2d8 @@@
# re4 residual-scope (sealed)

VERDICT: STANDS. Residual: none. Adjudication: no smuggling; patch-only confirmed.
@@@END FILE re4-residual-scope.md @@@
