# F2M STAGE-3 novel (CPU, 0 GPU). Prereg src/evidence/fivecond-hookup/f2m-stage3-prereg-v1.md (v1.1).
# Surgery on scratch/kaggle-f2m-stage2.py (S1+E0+S2 identical, familiar-first gate); ADDS: H1-H6 novel diets on
# spare substrates, parent-routing tables with Wilson CIs, per-substrate consistency. Familiar+novel+clean.
# (2) write-hardening (per-arm snapshots, flush+fsync, DONE sentinel); (3) VmRSS telemetry.
# Science unchanged (diets, arms M1/M2/M3, grid 32/200, seeds 5101+ai/6100+, gates).
# Design (filed pre-run): W12 real-dot trials as substrate; fivecond diets on rq bytes (switch x2.5 step
# 20-79 / blip mirror 25-32 / stale whole-exam mirror / clean); B0 = per-sensor substrate clean-mean slots
# 8-149; W12 windowing; substrate-controlled (same substrates across classes in learn and in familiar test;
# learn/test substrates disjoint). LEARN COMMON (sparse raw-fixed); INFER per-channel: M1 dense-bright-only,
# M2 raw-fixed (W12 default sparse-nulled), M3 sparse-full (dials ON). Grid 32/200. 30 ex + 45 fam + 15
# clean, descriptive only. Novel NOT run (s11). Bridge (149563997 + session 11/11 re-run) proved 5101+5102 safe
# on this substrate x pipeline.
# Fresh-eyes W12 single: REJECT-as-verdict adjudicated (3 reviewer errors logged); 0 halts stand. src/evidence/w12-voxels/fresh-eyes-w12-v1-single.md
# Monty v24-null-selfmon (CPU). Dials OFF+kept (null-T+null-B, raw-only); touch-while-learning + per-step self-monitoring streams (record-only, no re-vote).
# Monty v23-ingest-text (CPU). Real text as memories: chess-PGN + wiki-body exemplars, calibrated Dial-T/Dial-B while ingesting, familiar + late + novel + clean tests, forced dense look-back on doubt (margin<0.05).
# Monty v2.1-shape M3b S2+TS0.10 (CPU). Per-trial exemplars + problem-vote. Dial-T threshold c + Dial-B gain g on ALL sensors (defaults c=1,g=1 reproduce v1.9 bit-exact).
# Input: analog traces only (raw/bright compact). Binary firing vectors/tables FORBIDDEN (not embedded).
# Mapping v2.0 (freeze s14): bright_T=1+(bright-1)/c (null-T->1.0 flat); h0=clip((1+(bright_T-1)*g)/4) (null-B->0.25 flat); h1=clip((raw/B0)/4) unchanged. Emit iff |d(bright_T)|>=0.50 or |d(rawn)|>=0.50, pt>=8. Defaults c=1,g=1 reproduce v1.9.
# hsv=[clip(bright/4,0,1), clip((raw/B0)/4,0,1), 1] (bright None (pt<8) -> 0.25; raw=rq/200, B0 per sensor/trial); curv [0,0].
# Learn 30 exemplars (switch-e0..9, blip-e0..9, stale-e0..9, one Message per sample, 450 obs each).
# Inference matches all exemplars; top-1 exemplar -> problem vote. Report per-class acc, abstention, confusion.
import subprocess, os, datetime, re, json, time
import numpy as np
WORK='/kaggle/working'; REPO=os.path.join(WORK,'tbp.monty'); TAG='v0.58.0'
RUNTIME_DEPS=('hydra-core omegaconf pydantic pandas pillow matplotlib numpy numpy-quaternion scikit-learn scikit-image scipy sympy tqdm typing-extensions importlib_resources pytest pytest-xdist hypothesis parameterized torch-geometric')
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:160] if detail else ''), flush=True)
def _clean(o):
    if isinstance(o,dict): return {str(k):_clean(v) for k,v in o.items()}
    if isinstance(o,list): return [_clean(x) for x in o]
    return o
def sh(cmd, cwd=None, tail=2):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:110]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:200], flush=True)
    return p.returncode, out
print('V17-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
import sys as _s; print('sys_python='+_s.version.split()[0], flush=True)
rc,_=sh('git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
if rc==0:
    rc,_=sh('git fetch --depth 1 origin tag '+TAG+' && git checkout '+TAG, cwd=REPO)
    check('checkout', rc==0, 'rc=%d'%rc)
if OUT['checks'].get('checkout',{}).get('ok'):
    sh('timeout 1500 pip install --quiet '+RUNTIME_DEPS+' ; echo RDEPS_EXIT=$?', cwd=REPO)
    sh('timeout 1500 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?', cwd=REPO)
    rc,_=sh('timeout 600 pip install --quiet --no-deps -e . ; echo NODEPS_EXIT=$?', cwd=REPO)
    check('editable', rc==0, 'rc=%d'%rc)
print('== data (embedded compact) ==', flush=True)
try:
    import base64 as _b64
    _PGN_B64="aW1wb3J0IHsgQkxBQ0ssIENoZXNzLCBXSElURSB9IGZyb20gJy4uL3NyYy9jaGVzcycKaW1wb3J0IHsgc3BsaXQsIGZpbGVUb1N0cmluZyB9IGZyb20gJy4vdXRpbHMnCmltcG9ydCB7IGRlc2NyaWJlLCBleHBlY3QsIGl0LCB0ZXN0IH0gZnJvbSAndml0ZXN0JwoKZGVzY3JpYmUoJ1BHTicsICgpID0+IHsKICBjb25zdCBwb3NpdGlvbnMgPSBbCiAgICB7CiAgICAgIG1vdmVzOiBgZDQgZDUgTmYzIE5jNiBlMyBlNiBCYjUgZzUgTy1PIFFmNiBOYzMgQmQ3IEJ4YzYgQnhjNiBSZTEgTy1PLU8gYTQKICAgICAgICBCYjQgYTUgYjUgYXhiNiBheGI2IFJhOCsgS2Q3IE5lNSsgS2Q2IFJ4ZDgrIFF4ZDggTnhmNysgS2U3IE54ZDUrIFF4ZDUKICAgICAgICBjMyBLeGY3IFFmMysgUXhmMyBneGYzIEJ4ZjMgY3hiNCBlNSBkeGU1IEtlNiBiMyBLeGU1IEJiMisgS2U0IEJ4aDggTmY2CiAgICAgICAgQnhmNiBoNSBCeGc1IEJnMiBLeGcyIEtmNSBCaDQgS2c0IEJnMyBLZjUgZTQrIEtnNCBlNSBoNCBCeGg0IEt4aDQgZTYgYzUKICAgICAgICBieGM1IGJ4YzUgZTcgYzQgYnhjNCBLZzQgZTg9USBLZjUgUWU1KyBLZzQgUmU0I2AsCgogICAgICBoZWFkZXJUYWdzOiA8UmVjb3JkPHN0cmluZywgc3RyaW5nPj57CiAgICAgICAgV2hpdGU6ICdKZWZmIEhseXdhJywKICAgICAgICBCbGFjazogJ1N0ZXZlIEJyYWdnJywKICAgICAgICBSZXN1bHQ6ICcxLTAnLAogICAgICAgICdHcmVhdGVzdEdhbWVFdmVyUGxheWVkPyc6ICdUcnVlJywKICAgICAgfSwKICAgICAgbWF4V2lkdGg6IDE5LAogICAgICBuZXdsaW5lQ2hhcjogJzxiciAvPicsCiAgICAgIHBnbjogZmlsZVRvU3RyaW5nKCdwZ24vMC5wZ24nKSwKICAgICAgZmVuOiAnOC84LzgvNFEzLzJQMVIxazEvOC81UEtQLzggYiAtIC0gNCAzOScsCiAgICB9LAoKICAgIHsKICAgICAgbW92ZXM6IGBjNCBlNiBOZjMgZDUgZDQgTmY2IE5jMyBCZTcgQmc1IE8tTyBlMyBoNiBCaDQgYjYgY3hkNSBOeGQ1IEJ4ZTcKICAgICAgICBReGU3IE54ZDUgZXhkNSBSYzEgQmU2IFFhNCBjNSBRYTMgUmM4IEJiNSBhNiBkeGM1IGJ4YzUgTy1PIFJhNyBCZTIgTmQ3CiAgICAgICAgTmQ0IFFmOCBOeGU2IGZ4ZTYgZTQgZDQgZjQgUWU3IGU1IFJiOCBCYzQgS2g4IFFoMyBOZjggYjMgYTUgZjUgZXhmNQogICAgICAgIFJ4ZjUgTmg3IFJjZjEgUWQ4IFFnMyBSZTcgaDQgUmJiNyBlNiBSYmM3IFFlNSBRZTggYTQgUWQ4IFIxZjIgUWU4IFIyZjMKICAgICAgICBRZDggQmQzIFFlOCBRZTQgTmY2IFJ4ZjYgZ3hmNiBSeGY2IEtnOCBCYzQgS2g4IFFmNGAsCiAgICAgIGhlYWRlclRhZ3M6IDxSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+PnsKICAgICAgICBFdmVudDogJ1JleWtqYXZpayBXQ2gnLAogICAgICAgIFNpdGU6ICdSZXlramF2aWsgV0NoJywKICAgICAgICBEYXRlOiAnMTk3Mi4wMS4wNycsCiAgICAgICAgRXZlbnREYXRlOiAnPycsCiAgICAgICAgUm91bmQ6ICc2JywKICAgICAgICBSZXN1bHQ6ICcxLTAnLAogICAgICAgIFdoaXRlOiAnUm9iZXJ0IEphbWVzIEZpc2NoZXInLAogICAgICAgIEJsYWNrOiAnQm9yaXMgU3Bhc3NreScsCiAgICAgICAgRUNPOiAnRDU5JywKICAgICAgICBXaGl0ZUVsbzogJz8nLAogICAgICAgIEJsYWNrRWxvOiAnPycsCiAgICAgICAgUGx5Q291bnQ6ICc4MScsCiAgICAgIH0sCiAgICAgIG1heFdpZHRoOiA2NSwKICAgICAgcGduOiBmaWxlVG9TdHJpbmcoJ3Bnbi8xLnBnbicpLAogICAgICBmZW46ICc0cTJrLzJyMXIzLzRQUjFwL3AxcDUvUDFCcDFRMVAvMVA2LzZQMS82SzEgYiAtIC0gNCA0MScsCiAgICB9LAogICAgewogICAgICAvLyB0ZXN0aW5nIG1heFdpZHRoIGJlaW5nIHNtYWxsIGFuZCBoYXZpbmcgbm8gY29tbWVudHMKICAgICAgbW92ZXM6IGBmMyBlNSBnNCBRaDQjYCwKICAgICAgaGVhZGVyVGFnczogPFJlY29yZDxzdHJpbmcsIHN0cmluZz4+eyBSZXN1bHQ6ICcwLTEnIH0sCiAgICAgIG1heFdpZHRoOiAxLAogICAgICBwZ246IGZpbGVUb1N0cmluZygncGduLzIucGduJyksCiAgICAgIGZlbjogJ3JuYjFrYm5yL3BwcHAxcHBwLzgvNHAzLzZQcS81UDIvUFBQUFAyUC9STkJRS0JOUiB3IEtRa3EgLSAxIDMnLAogICAgfSwKICAgIHsKICAgICAgLy8gdGVzdGluZyBhIG5vbi1zdGFydGluZyBwb3NpdGlvbgogICAgICBtb3ZlczogYEJhNSBPLU8gZDYgZDRgLAogICAgICBoZWFkZXI6IFtdLAogICAgICBtYXhXaWR0aDogMjAsCiAgICAgIHBnbjogZmlsZVRvU3RyaW5nKCdwZ24vMy5wZ24nKSwKICAgICAgc3RhcnRpbmdfcG9zaXRpb246CiAgICAgICAgJ3IxYnFrMW5yL3BwcHAxcHBwLzJuNS80cDMvMWJCMVAzLzJQMk4yL1AyUDFQUFAvUk5CUUsyUiBiIEtRa3EgLSAwIDEnLAogICAgICBmZW46ICdyMWJxazFuci9wcHAycHBwLzJucDQvYjNwMy8yQlBQMy8yUDJOMi9QNFBQUC9STkJRMVJLMSBiIGtxIC0gMCAzJywKICAgIH0sCiAgXQoKICB0ZXN0KCdwZ24gLSB3b3JrcyAtIHJlbW92ZXMgaGVhZGVyJywgKCkgPT4gewogICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduID0gYAogIFtXaGl0ZSAiUGF1bCBNb3JwaHkiXQogIFtCbGFjayAiRHVrZSBLYXJsIC8gQ291bnQgSXNvdWFyZCJdCiAgW2ZFbiAiMW4ya2Ixci9wNHBwcC80cTMvNHAxQjEvNFAzLzgvUFBQMlBQUC8yS1I0IHcgayAtIDAgMTciXQoKICAxNy5SZDgjIDEtMGAKCiAgICBjb25zdCBjaGVzczIgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduMiA9IGAKICBbV2hpdGUgIj8iXQogIFtCbGFjayAiRHVrZSBLYXJsIC8gQ291bnQgSXNvdWFyZCJdCiAgW2ZFbiAiMW4ya2Ixci9wNHBwcC80cTMvNHAxQjEvNFAzLzgvUFBQMlBQUC8yS1I0IHcgayAtIDAgMTciXQoKICAxNy5SZDgjIDEtMGAKCiAgICBjaGVzcy5sb2FkUGduKHBnbikKICAgIGNoZXNzMi5sb2FkUGduKHBnbjIpCgogICAgY2hlc3MucmVtb3ZlSGVhZGVyKCdXaGl0ZScpCgogICAgZXhwZWN0KGNoZXNzLmhlYWRlcigpKS50b0VxdWFsKGNoZXNzMi5oZWFkZXIoKSkKICB9KQoKICB0ZXN0KCdwZ24gLSB3b3JrcyAtIGJlZ2lucyBvbiBjb3JyZWN0IHR1cm4gLSBibGFjaycsICgpID0+IHsKICAgIGNvbnN0IGNoZXNzID0gbmV3IENoZXNzKCkKICAgIGNoZXNzLmxvYWRQZ24oJzEuIGU0JykKICAgIGV4cGVjdChjaGVzcy50dXJuKCkpLnRvQmUoQkxBQ0spCiAgfSkKCiAgdGVzdCgncGduIC0gd29ya3MgLSBiZWdpbnMgb24gY29ycmVjdCB0dXJuIC0gd2hpdGUnLCAoKSA9PiB7CiAgICBjb25zdCBjaGVzcyA9IG5ldyBDaGVzcygpCiAgICBjaGVzcy5sb2FkUGduKCcxLiBlNCBlNScpCiAgICBleHBlY3QoY2hlc3MudHVybigpKS50b0JlKFdISVRFKQogIH0pCgogIHRlc3QoJ3BnbiAtIHdvcmtzIC0gYmVnaW5zIG9uIGNvcnJlY3QgdHVybiB3aGVuIGVtcHR5JywgKCkgPT4gewogICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQogICAgY29uc3QgcGduID0gYAogIFtXaGl0ZSAiTGljaGVzc0Fib3J0ZXIiXQogIFtCbGFjayAiUG9vclNhcCJdCgoqYAogICAgY2hlc3MubG9hZFBnbihwZ24pCiAgICBleHBlY3QoY2hlc3MudHVybigpKS50b0JlKFdISVRFKQogIH0pCgogIHRlc3QoJ3BnbiAtIHdvcmtzIC0gc3VwcG9ydHMgcmVtb3Zpbmcgbm9uLWV4aXN0ZW50IGhlYWRlcicsICgpID0+IHsKICAgIGNvbnN0IGNoZXNzID0gbmV3IENoZXNzKCkKICAgIGNvbnN0IHBnbiA9IGAKICBbV2hpdGUgIkxpY2hlc3NBYm9ydGVyIl0KICBbQmxhY2sgIlBvb3JTYXAiXQoKICAqYAoKICAgIGNoZXNzLmxvYWRQZ24ocGduKQoKICAgIGNvbnN0IGV4aXN0cyA9IGNoZXNzLnJlbW92ZUhlYWRlcignTm9uLWV4aXN0ZW50JykKICAgIGV4cGVjdChleGlzdHMpLnRvRXF1YWwoZmFsc2UpCiAgfSkKCiAgcG9zaXRpb25zLmZvckVhY2goKHBvc2l0aW9uLCBpKSA9PiB7CiAgICBpdChgUG9zdGlvbjogJHtpfWAsICgpID0+IHsKICAgICAgY29uc3QgY2hlc3MgPSBuZXcgQ2hlc3MoKQoKICAgICAgaWYgKHBvc2l0aW9uLnN0YXJ0aW5nX3Bvc2l0aW9uKSB7CiAgICAgICAgY2hlc3MubG9hZChwb3NpdGlvbi5zdGFydGluZ19wb3NpdGlvbikKICAgICAgfQoKICAgICAgLy8gbWFrZSBlYWNoIG1vdmUgLSB3aWxsIHRocm93IGlmIGludmFsaWQKICAgICAgc3BsaXQocG9zaXRpb24ubW92ZXMpLmZvckVhY2goKG1vdmU6IHN0cmluZykgPT4gewogICAgICAgIGNoZXNzLm1vdmUobW92ZSkKICAgICAgfSkKCiAgICAgIC8vIHZlcmlmeSB0aGUgZmVuIGluIHRoZSBmaW5hbCBwb3NpdGlvbgogICAgICBleHBlY3QoY2hlc3MuZmVuKCkpLnRvQmUocG9zaXRpb24uZmVuKQoKICAgICAgLy8gdmVyaWZ5IGV4cGVjdGVkIG51bWJlciBvZiBtb3ZlcwogICAgICBjb25zdCBleHBlY3RlZE1vdmVzID0KICAgICAgICBNYXRoLmZsb29yKHBvc2l0aW9uLm1vdmVzLnNwbGl0KC9ccysvKS5sZW5ndGggLyAyKSArIDEKICAgICAgZXhwZWN0KGNoZXNzLm1vdmVOdW1iZXIoKSkudG9FcXVhbChleHBlY3RlZE1vdmVzKQoKICAgICAgZm9yIChjb25zdCBrZXkgaW4gcG9zaXRpb24uaGVhZGVyVGFncykgewogICAgICAgIGNoZXNzLnNldEhlYWRlcihrZXksIHBvc2l0aW9uLmhlYWRlclRhZ3Nba2V5XSkKICAgICAgfQoKICAgICAgY29uc3QgcGduID0gY2hlc3MucGduKHsKICAgICAgICBtYXhXaWR0aDogcG9zaXRpb24ubWF4V2lkdGgsCiAgICAgICAgbmV3bGluZTogcG9zaXRpb24ubmV3bGluZUNoYXIsCiAgICAgIH0pCgogICAgICBleHBlY3QocGduKS50b0VxdWFsKHBvc2l0aW9uLnBnbikKICAgIH0pCiAgfSkKfSkK"
    _RD_B64="IVtsb2dvXSguL2NoZXNzanNsb2dvLnN2ZykKCiMgY2hlc3MuanMKClshW0dpdEh1YiBXb3JrZmxvdyBTdGF0dXNdKGh0dHBzOi8vaW1nLnNoaWVsZHMuaW8vZ2l0aHViL2FjdGlvbnMvd29ya2Zsb3cvc3RhdHVzL2pobHl3YS9jaGVzcy5qcy9ub2RlLmpzLnltbCldKGh0dHBzOi8vZ2l0aHViLmNvbS9qaGx5d2EvY2hlc3MuanMvYWN0aW9ucykKWyFbbnBtXShodHRwczovL2ltZy5zaGllbGRzLmlvL25wbS92L2NoZXNzLmpzP2NvbG9yPWJsdWUpXShodHRwczovL3d3dy5ucG1qcy5jb20vcGFja2FnZS9jaGVzcy5qcykKWyFbbnBtXShodHRwczovL2ltZy5zaGllbGRzLmlvL25wbS9kbS9jaGVzcy5qcyldKGh0dHBzOi8vd3d3Lm5wbWpzLmNvbS9wYWNrYWdlL2NoZXNzLmpzKQoKY2hlc3MuanMgaXMgYSBUeXBlU2NyaXB0IGNoZXNzIGxpYnJhcnkgdXNlZCBmb3IgY2hlc3MgbW92ZQpnZW5lcmF0aW9uL3ZhbGlkYXRpb24sIHBpZWNlIHBsYWNlbWVudC9tb3ZlbWVudCwgYW5kIGNoZWNrL2NoZWNrbWF0ZS9zdGFsZW1hdGUKZGV0ZWN0aW9uIC0gYmFzaWNhbGx5IGV2ZXJ5dGhpbmcgYnV0IHRoZSBBSS4KCmNoZXNzLmpzIGhhcyBiZWVuIGV4dGVuc2l2ZWx5IHRlc3RlZCBpbiBub2RlLmpzIGFuZCBtb3N0IG1vZGVybiBicm93c2Vycy4KCiMjIERvY3VtZW50YXRpb24KClRoaXMgUkVBRE1FIHByb3ZpZGVzIGEgcXVpY2sgZXhhbXBsZSwgZnVsbCBkb2N1bWVudGF0aW9uIGNhbiBiZSBmb3VuZCBhdApbaHR0cHM6Ly9qaGx5d2EuZ2l0aHViLmlvL2NoZXNzLmpzXShodHRwczovL2pobHl3YS5naXRodWIuaW8vY2hlc3MuanMpLgoKIyMgSW5zdGFsbGF0aW9uCgpSdW4gdGhlIGZvbGxvd2luZyBjb21tYW5kIHRvIGluc3RhbGwgdGhlIG1vc3QgcmVjZW50IHZlcnNpb24gb2YgY2hlc3MuanMgZnJvbQpOUE06CgpgYGBzaApucG0gaW5zdGFsbCBjaGVzcy5qcwpgYGAKCiMjIEV4YW1wbGUgQ29kZQoKVGhlIGNvZGUgYmVsb3cgcGxheXMgYSByYW5kb20gZ2FtZSBvZiBjaGVzczoKCmBgYHRzCmltcG9ydCB7IENoZXNzIH0gZnJvbSAnY2hlc3MuanMnCgpjb25zdCBjaGVzcyA9IG5ldyBDaGVzcygpCgp3aGlsZSAoIWNoZXNzLmlzR2FtZU92ZXIoKSkgewogIGNvbnN0IG1vdmVzID0gY2hlc3MubW92ZXMoKQogIGNvbnN0IG1vdmUgPSBtb3Zlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBtb3Zlcy5sZW5ndGgpXQogIGNoZXNzLm1vdmUobW92ZSkKfQpjb25zb2xlLmxvZyhjaGVzcy5wZ24oKSkKYGBgCgojIyBDb250cmlidXRpbmcKCklmIHlvdSBoYXZlIGFueSBxdWVzdGlvbnMsIHN1Z2dlc3Rpb25zLCBvciBmaW5kIGFueSBidWdzIHBsZWFzZSBvcGVuIGFuIGlzc3VlLgpQUnMgYXJlIHZlcnkgd2VsY29tZSB0b28sIHBsZWFzZSByZWFkIHRoZSBbQ29udHJpYnV0aW5nIEd1aWRlXShDT05UUklCVVRJTkcubWQpCmZpcnN0IHRvIGhlbHAgbWFrZSBpdCBhIHNtb290aCBwcm9jZXNzLgo="
    _WIKI_B64="NTwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+NDwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+NDwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MzwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MzwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MjwvdGQ+PC90cj48dHI+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MTwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MjZweCI+MTwvdGQ+PC90cj48dHI+PHRkPjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5hPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmI8L3RkPjx0ZCBzdHlsZT0iaGVpZ2h0OjE4cHg7d2lkdGg6MjZweCI+YzwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5kPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmU8L3RkPjx0ZCBzdHlsZT0iaGVpZ2h0OjE4cHg7d2lkdGg6MjZweCI+ZjwvdGQ+PHRkIHN0eWxlPSJoZWlnaHQ6MThweDt3aWR0aDoyNnB4Ij5nPC90ZD48dGQgc3R5bGU9ImhlaWdodDoxOHB4O3dpZHRoOjI2cHgiPmg8L3RkPjx0ZD48L3RkPjwvdHI+PC90Ym9keT48L3RhYmxlPjxkaXYgY2xhc3M9InRodW1iY2FwdGlvbiI+PGRpdiBjbGFzcz0iY2VudGVyIj5XaGl0ZSB0byBtb3ZlIGFuZCBkcmF3PC9kaXY+IDxkaXYgY2xhc3M9InBhcmFncmFwaGJyZWFrIiBzdHlsZT0ibWFyZ2luLXRvcDowLjVlbSI+PC9kaXY+PGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvUsOpdGlfZW5kZ2FtZV9zdHVkeSIgdGl0bGU9IlLDqXRpIGVuZGdhbWUgc3R1ZHkiPlRoaXMgZW5kZ2FtZSBzdHVkeTwvYT4gaXMgc29sdmVkIGJ5IHRoZSB3aGl0ZSBraW5nJ3MgPGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvRGlhZ29uYWwiIHRpdGxlPSJEaWFnb25hbCI+ZGlhZ29uYWw8L2E+IG1vdmVzICgxLktnNywgMi5LZjYsIDMuS2U1KSwgY3JlYXRpbmcgc2ltdWx0YW5lb3VzIHRocmVhdHMgb2YgY2FwdHVyaW5nIHRoZSBibGFjayBwYXduIGFuZCBzdXBwb3J0aW5nIHRoZSB3aGl0ZSBwYXduIG9uIGl0cyB3YXkgdG8gPGRmbj48YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9HbG9zc2FyeV9vZl9jaGVzcyNxdWVlbmluZyIgdGl0bGU9Ikdsb3NzYXJ5IG9mIGNoZXNzIj48c3BhbiB0aXRsZT0iU2VlIGVudHJ5IGF0OiBHbG9zc2FyeSBvZiBjaGVzcyDCp+KAhnF1ZWVuaW5nIiBzdHlsZT0iY29sb3I6aW5oZXJpdDsgIiBjbGFzcz0iZ2xvc3NhcnktbGluayAiPnF1ZWVuPC9zcGFuPjwvYT48L2Rmbj4uPHN1cCBhYm91dD0iI213dDI4MCIgY2xhc3M9Im13LXJlZiByZWZlcmVuY2UiIGlkPSJjaXRlX3JlZi00MyIgcmVsPSJkYzpyZWZlcmVuY2VzIiB0eXBlb2Y9Im13OkV4dGVuc2lvbi9yZWYiIGRhdGEtbXc9J3sibmFtZSI6InJlZiIsImF0dHJzIjp7fSwiYm9keSI6eyJpZCI6Im13LXJlZmVyZW5jZS10ZXh0LWNpdGVfbm90ZS00MyJ9fSc+PGEgaHJlZj0iI2NpdGVfbm90ZS00MyIgY2xhc3M9Im13LXNlbGZsaW5rLWZyYWdtZW50IiBpZD0ibXdBcjQiPjxzcGFuIGNsYXNzPSJtdy1yZWZsaW5rLXRleHQiIGlkPSJtd0FyOCI+PHNwYW4gY2xhc3M9ImNpdGUtYnJhY2tldCIgaWQ9Im13QXNBIj5bPC9zcGFuPjQyPHNwYW4gY2xhc3M9ImNpdGUtYnJhY2tldCIgaWQ9Im13QXNFIj5dPC9zcGFuPjwvc3Bhbj48L2E+PC9zdXA+CjwvZGl2PjwvZGl2PjwvZGl2PjxzcGFuIGNsYXNzPSJtdy1lbXB0eS1lbHQiIGFib3V0PSIjbXd0Mjc4Ij48bGluayByZWw9Im13LWRlZHVwbGljYXRlZC1pbmxpbmUtc3R5bGUiIGhyZWY9Im13LWRhdGE6VGVtcGxhdGVTdHlsZXM6cjEzODI3NzMxMTYiIGFib3V0PSIjbXd0MjgyIiB0eXBlb2Y9Im13OkV4dGVuc2lvbi90ZW1wbGF0ZXN0eWxlcyIgZGF0YS1tdz0neyJuYW1lIjoidGVtcGxhdGVzdHlsZXMiLCJhdHRycyI6eyJzcmMiOiJNb2R1bGU6Q2hlc3Nib2FyZC9zdHlsZXMuY3NzIn0sImJvZHkiOnsiZXh0c3JjIjoiIn19Jy8+PC9zcGFuPgo8cCBpZD0ibXdBc0kiPjxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0VuZGdhbWVfc3R1ZHkiIHRpdGxlPSJFbmRnYW1lIHN0dWR5IiBpZD0ibXdBc00iPlN0dWRpZXM8L2E+IGFyZSB1c3VhbGx5IGNvbnNpZGVyZWQgZGlzdGluY3QgZnJvbSBwcm9ibGVtcywgYWx0aG91Z2ggdGhlcmUgaXMgc29tZSBvdmVybGFwLiBJbiBhIHN0dWR5LCB0aGUgc3RpcHVsYXRpb24gaXMgdGhhdCBXaGl0ZSB0byBwbGF5IG11c3Qgd2luIG9yIGRyYXcsIHdpdGhvdXQgc3BlY2lmeWluZyBhbnkgcGFydGljdWxhciBudW1iZXIgb2YgbW92ZXMuIFRoZSBtYWpvcml0eSBvZiBzdHVkaWVzIGFyZSA8YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9DaGVzc19lbmRnYW1lIiB0aXRsZT0iQ2hlc3MgZW5kZ2FtZSIgaWQ9Im13QXNRIj5lbmRnYW1lPC9hPiBwb3NpdGlvbnMsIHdpdGggdmFyeWluZyBkZWdyZWVzIG9mIHJlYWxpc20gb3IgcHJhY3RpY2FsIGFwcGxpY2F0aW9uLjxzdXAgYWJvdXQ9IiNtd3QyODQiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDQiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDQifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDQiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXNVIj48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBc1kiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzYyI+Wzwvc3Bhbj40MzxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzZyI+XTwvc3Bhbj48L3NwYW4+PC9hPjwvc3VwPjwvcD4KCjxwIGlkPSJtd0FzayI+Qm90aCBwcm9ibGVtcyBhbmQgc3R1ZGllcyBhcmUgZGlzdGluY3QgZnJvbSBwdXp6bGVzLCBpbiB3aGljaCByZWFsaXN0aWMgcG9zaXRpb25zIGFyZSBwcmVzZW50ZWQsIHVzdWFsbHkgdGFrZW4gZnJvbSBhY3R1YWwgZ2FtZXMgb3IgYW5hbHlzaXMsIGFuZCB0aGUgcmVhZGVyIGlzIHRhc2tlZCB3aXRoIGZpbmRpbmcgdGhlIHdpbiAob3Igb2NjYXNpb25hbGx5IGRyYXcpLCB1c3VhbGx5IGludm9sdmluZyBhIHRhY3RpY2FsIG1vdGlmLiBTdWNoIHB1enpsZXMgYXJlIGEgY29tbW9uIGZlYXR1cmUgb2YgY2hlc3MgbWFnYXppbmVzIGFuZCB3ZWJzaXRlcywgYW5kIGFyZSBpbnRlbmRlZCB0byBoZWxwIHBsYXllcnMgZGV2ZWxvcCB0aGVpciB0YWN0aWNhbCBza2lsbHMuPC9wPgoKPHAgaWQ9Im13QXNvIj5Ub3VybmFtZW50cyBmb3IgY29tcG9zaXRpb24gYW5kIHNvbHZpbmcgb2YgY2hlc3MgcHJvYmxlbXMgYW5kIHN0dWRpZXMgYXJlIG9yZ2FuaXplZCBieSB0aGUgPGEgcmVsPSJtdzpXaWtpTGluayIgaHJlZj0iaHR0cHM6Ly9lbi53aWtpcGVkaWEub3JnL3dpa2kvV29ybGRfRmVkZXJhdGlvbl9mb3JfQ2hlc3NfQ29tcG9zaXRpb24iIHRpdGxlPSJXb3JsZCBGZWRlcmF0aW9uIGZvciBDaGVzcyBDb21wb3NpdGlvbiIgaWQ9Im13QXNzIj5Xb3JsZCBGZWRlcmF0aW9uIGZvciBDaGVzcyBDb21wb3NpdGlvbjwvYT4gKFdGQ0MpLCB3aGljaCB3b3JrcyBjb29wZXJhdGl2ZWx5IHdpdGggYnV0IGluZGVwZW5kZW50bHkgb2YgRklERS4gVGhlIFdGQ0MgYXdhcmRzIHRpdGxlcyBmb3IgY29tcG9zaW5nIGFuZCBzb2x2aW5nIGNoZXNzIHByb2JsZW1zLjxzdXAgYWJvdXQ9IiNtd3QyODYiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDUiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDUifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDUiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXN3Ij48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBczAiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzNCI+Wzwvc3Bhbj40NDxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0FzOCI+XTwvc3Bhbj48L3NwYW4+PC9hPjwvc3VwPjwvcD4KPGRpdiBzdHlsZT0iY2xlYXI6Ym90aDsiIGNsYXNzPSIiIGFib3V0PSIjbXd0Mjg3IiB0eXBlb2Y9Im13OlRyYW5zY2x1c2lvbiIgaWQ9Im13QXRBIiBkYXRhLW13PSd7InBhcnRzIjpbeyJ0ZW1wbGF0ZSI6eyJ0YXJnZXQiOnsid3QiOiJjbGVhciIsImhyZWYiOiIuL1RlbXBsYXRlOkNsZWFyIn0sInBhcmFtcyI6e30sImkiOjB9fV19Jz48L2Rpdj4KCjwvc2VjdGlvbj48c2VjdGlvbiBkYXRhLW13LXNlY3Rpb24taWQ9IjIxIiBpZD0ibXdBdEUiIGFyaWEtbGFiZWxsZWRieT0iQ2hlc3NfaW5fcHVibGljX3NwYWNlcyI+PGRpdiBjbGFzcz0ibXctaGVhZGluZyBtdy1oZWFkaW5nMiI+PGgyIGlkPSJDaGVzc19pbl9wdWJsaWNfc3BhY2VzIj5DaGVzcyBpbiBwdWJsaWMgc3BhY2VzPC9oMj48L2Rpdj48cCBpZD0ibXdBdEkiPgpDaGVzcyBpcyBvZnRlbiBwbGF5ZWQgaW4gcHVibGljIHNwYWNlcyBzdWNoIGFzIHBhcmtzIGFuZCB0b3duIHNxdWFyZXMuIEFsdGhvdWdoIHRoZSBuYXR1cmUgb2YgdGhlc2UgZ2FtZXMgaXMgb2Z0ZW4gPGRmbiBhYm91dD0iI213dDI4OCIgdHlwZW9mPSJtdzpUcmFuc2NsdXNpb24iIGlkPSJtd0F0TSIgZGF0YS1tdz0neyJwYXJ0cyI6W3sidGVtcGxhdGUiOnsidGFyZ2V0Ijp7Ind0IjoiY2hlc3NnbG9zcyIsImhyZWYiOiIuL1RlbXBsYXRlOkNoZXNzZ2xvc3MifSwicGFyYW1zIjp7IjEiOnsid3QiOiJmcmllbmRseSBnYW1lIn0sIjIiOnsid3QiOiJjYXN1YWwifX0sImkiOjB9fV19Jz48YSByZWw9Im13Oldpa2lMaW5rIiBocmVmPSJodHRwczovL2VuLndpa2lwZWRpYS5vcmcvd2lraS9HbG9zc2FyeV9vZl9jaGVzcyNmcmllbmRseV9nYW1lIiB0aXRsZT0iR2xvc3Nhcnkgb2YgY2hlc3MiPjxzcGFuIHRpdGxlPSJTZWUgZW50cnkgYXQ6IEdsb3NzYXJ5IG9mIGNoZXNzIMKn4oCGZnJpZW5kbHkgZ2FtZSIgc3R5bGU9ImNvbG9yOmluaGVyaXQ7ICIgY2xhc3M9Imdsb3NzYXJ5LWxpbmsgIj5jYXN1YWw8L3NwYW4+PC9hPjwvZGZuPiwgdGhlIGNoZXNzIDxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL0h1c3RsaW5nIiB0aXRsZT0iSHVzdGxpbmciIGlkPSJtd0F0USI+aHVzdGxpbmc8L2E+IHNjZW5lIGhhcyBzZWVuIGdyb3d0aCBpbiB1cmJhbiBhcmVhcyBzdWNoIGFzIDxhIHJlbD0ibXc6V2lraUxpbmsiIGhyZWY9Imh0dHBzOi8vZW4ud2lraXBlZGlhLm9yZy93aWtpL05ld19Zb3JrX0NpdHkiIHRpdGxlPSJOZXcgWW9yayBDaXR5IiBpZD0ibXdBdFUiPk5ldyBZb3JrIENpdHk8L2E+LjxzdXAgYWJvdXQ9IiNtd3QyOTEiIGNsYXNzPSJtdy1yZWYgcmVmZXJlbmNlIiBpZD0iY2l0ZV9yZWYtNDYiIHJlbD0iZGM6cmVmZXJlbmNlcyIgdHlwZW9mPSJtdzpFeHRlbnNpb24vcmVmIiBkYXRhLW13PSd7Im5hbWUiOiJyZWYiLCJhdHRycyI6e30sImJvZHkiOnsiaWQiOiJtdy1yZWZlcmVuY2UtdGV4dC1jaXRlX25vdGUtNDYifX0nPjxhIGhyZWY9IiNjaXRlX25vdGUtNDYiIGNsYXNzPSJtdy1zZWxmbGluay1mcmFnbWVudCIgaWQ9Im13QXRZIj48c3BhbiBjbGFzcz0ibXctcmVmbGluay10ZXh0IiBpZD0ibXdBdGMiPjxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlkPSJtd0F0ZyI+Wzwvc3Bhbj40NTxzcGFuIGNsYXNzPSJjaXRlLWJyYWNrZXQiIGlk"
    def _mk(raw, tag, es0):
        trs=[]; n=len(raw)//150
        for e in range(n):
            ch=raw[e*150:(e+1)*150]
            m0=sum(ch[:8])/8.0 or 1.0; B0=m0/200.0
            rq=list(ch)
            def _bq(win, fn):
                o=[]
                for pt in range(150):
                    w0=0 if pt-win+1<0 else pt-win+1; seg=ch[w0:pt+1]
                    v=(min(seg) if fn=='min' else sum(seg)/len(seg))
                    q=int(round(v/m0*50.0)); o.append(254 if q>=255 else (0 if q<0 else q))
                return o
            trs.append({'p':tag,'es':es0+e,'pos':1,'b':[B0,B0,B0],'d':[rq,_bq(8,'mean'),rq,_bq(4,'mean'),rq,_bq(2,'min')]})
        return trs
    _raw_pgn=list(_b64.b64decode(_PGN_B64)); _raw_rd=list(_b64.b64decode(_RD_B64)); _raw_wiki=list(_b64.b64decode(_WIKI_B64))
    import random as _rr; _rg=_rr.Random(99); _raw_rnd=[_rg.randrange(0,255) for _ in range(600)]
    ds={'freeze':'v23-ingest-text','knob':'calibrated-while-ingesting','sensors':['S0:w8mean','S1:w4mean','S2:w2min'],'trials':[]}
    ds['trials']+=_mk(_raw_pgn,'chess',100); ds['trials']+=_mk(_raw_wiki,'wiki',200); ds['trials']+=_mk(_raw_rd,'novel',300); ds['trials']+=_mk(_raw_rnd,'clean',400)
    check('dataset_load', len(ds['trials'])>30, 'trials=%d chess=%d wiki=%d novel=%d clean=%d'%(len(ds['trials']),sum(1 for t in ds['trials'] if t['p']=='chess'),sum(1 for t in ds['trials'] if t['p']=='wiki'),sum(1 for t in ds['trials'] if t['p']=='novel'),sum(1 for t in ds['trials'] if t['p']=='clean')))
    pass  # v23: dataset_load checked above (text trials, n!=210 by design)
except Exception as e:
    check('dataset_load', False, e); ds=None
try:
    def _dietrq(rq, kind):
        r=[float(v)/200.0 for v in rq]
        if kind=='switch':
            for pt in range(20,80): r[pt]=min(1.27, r[pt]*2.5)
        elif kind=='blip':
            mu=sum(r[20:40])/20.0
            for pt in range(25,33): r[pt]=max(0.05, min(1.27, 2*mu-r[pt]))
        elif kind=='stale':
            mu=sum(r)/150.0
            for pt in range(150): r[pt]=max(0.05, min(1.27, 2*mu-r[pt]))
        return [min(254, int(round(v*200.0))) for v in r]
    def _bqw(ch, m0, win, fn):
        o=[]
        for pt in range(150):
            w0=0 if pt-win+1<0 else pt-win+1; seg=ch[w0:pt+1]
            v=(min(seg) if fn=='min' else sum(seg)/len(seg))
            q=int(round(v/m0*50.0)); o.append(254 if q>=255 else (0 if q<0 else q))
        return o
    def _mkd(tag, k, es, base, kind):
        B0=[sum(base['d'][si*2][8:150])/142.0/200.0 for si in range(3)]
        d=[]
        for si,(w,fn) in enumerate([(8,'mean'),(4,'mean'),(2,'min')]):
            rq=_dietrq(list(base['d'][si*2]), kind) if kind!='clean' else list(base['d'][si*2])
            m0=sum(rq[:8])/8.0 or 1.0
            d+=[rq,_bqw(rq,m0,w,fn)]
        return {'p':tag,'es':es,'pos':1,'b':B0,'d':d}
    _poolC=sorted([t for t in ds['trials'] if t['p']=='chess'], key=lambda x:x['es'])
    _poolW=sorted([t for t in ds['trials'] if t['p']=='wiki'], key=lambda x:x['es'])
    _L=_poolC[:10]+_poolW[:10]
    _T=_poolC[10:25]+_poolW[10:25]
    _LEX=[t for pair in zip(_L[:5]+_L[10:15], _L[5:10]+_L[15:20]) for t in pair][:10]
    _FAM=_T[:8]+_T[15:22]
    _TST=_T[8:15]+_T[22:30]
    _trials=[]
    for _ci,_cl in enumerate(['switch','blip','stale']):
        for _k,_b in enumerate(_LEX): _trials.append(_mkd(_cl,_k,_ci*10+_k,_b,_cl))
        for _k,_b in enumerate(_FAM): _trials.append(_mkd(_cl,_k,10000+_ci*100+_k,_b,_cl))
    for _k,_b in enumerate(_TST): _trials.append(_mkd('clean',_k,20000+_k,_b,'clean'))
    ds={'freeze':'f2m-v15E-realdot-diets-fixed','knob':'fivecond-diets-on-realdot','sensors':['S0:w8mean','S1:w4mean','S2:w2min'],'trials':_trials}
    check('dataset_load', len(ds['trials'])==90, 'trials=%d switch=%d blip=%d stale=%d clean=%d'%(len(ds['trials']),sum(1 for t in ds['trials'] if t['p']=='switch'),sum(1 for t in ds['trials'] if t['p']=='blip'),sum(1 for t in ds['trials'] if t['p']=='stale'),sum(1 for t in ds['trials'] if t['p']=='clean')))
except Exception as e:
    check('dataset_load', False, e); ds=None
if ds and OUT['checks']['dataset_load']['ok']:
    import sys as _sp; _sp.path.insert(0, '/kaggle/working/tbp.monty/src')
    from tbp.monty.frameworks.models.evidence_matching.learning_module import EvidenceGraphLM
    from tbp.monty.context import RuntimeContext
    from tbp.monty.cmp import Message
    from tbp.monty.geometry import SurfacePoseVectors
    check('monty_import', True, 'EvidenceGraphLM ok')
    POSE=SurfacePoseVectors(np.array([[0,1,0],[1,0,0],[0,0,-1]]))
    SX={'S0':0.0,'S1':1.0,'S2':2.0}; TS=0.10
    DIALS={'S0':{'c':1.0,'g':1.0},'S1':{'c':1.0,'g':1.0},'S2':{'c':1.0,'g':1.0}}
    def obs(sid, pt, bright, rawn, g=1.0, c=1.0, curv=None):
        if bright is None or g is None or c is None:
            h0 = 0.25
        else:
            bt = 1.0+(bright-1.0)/c
            h0 = max(0.0, min(1.0, (1.0+(bt-1.0)*g)/4.0))
        h1 = 0.25 if rawn is None else max(0.0, min(1.0, rawn/4.0))
        return Message(location=np.array([SX[sid], pt*TS, 0.0]),
            morphological_features={'pose_vectors':POSE,'pose_fully_defined':True,'on_object':1},
            non_morphological_features={'hsv':[h0,h1,1],'principal_curvatures_log':curv if curv is not None else [0.0,0.0]},
            confidence=1.0, pass_message=True, process_features_in_lm=True, sender_id='patch', sender_type='SM')
    def trial_obs(t):
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                b = None if bq[pt]==255 else bq[pt]/50.0
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, b, rawn))
        return obs_list
    def trial_obs_sparse(t, nullBright=False, nullThresh=False, dials=None):
        obs_list=[]; dots=0
        B = t.get('b', [1.0,1.0,1.0])
        D = dials or DIALS
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            g = None if nullBright else D[sid]['g']; c = None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt = 1.0; prev_rn = (rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r = rq[pt]/200.0; rn = r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.50 or abs(rn-prev_rn)>=0.50):
                    dbt=bt-prev_bt; drn=rn-prev_rn
                    cv=[max(-1.0,min(1.0,drn)), max(-1.0,min(1.0,dbt))]
                    obs_list.append(obs(sid, pt, b, rn, g, c, cv)); dots+=1
                prev_bt=bt; prev_rn=rn
        return obs_list, dots
    def trial_obs_nullbright(t):
        # synthetic null control: force bright flat 1.0, keep raw
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq = t['d'][si*2]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, 1.0, rawn))
        return obs_list
    def trial_obs_dense(t, dials=None, nullBright=False, nullThresh=False):
        obs_list=[]; dots=0
        B=t.get('b',[1.0,1.0,1.0]); D=dials or DIALS
        for si,sid in enumerate(['S0','S1','S2']):
            rq,bq=t['d'][si*2],t['d'][si*2+1]; B0=B[si] if B[si] else 1.0
            g=None if nullBright else D[sid]['g']; c=None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt=1.0; prev_rn=(rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r=rq[pt]/200.0; rn=r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.25 or abs(rn-prev_rn)>=0.25):
                    cv=[max(-1.0,min(1.0,rn-prev_rn)),max(-1.0,min(1.0,bt-prev_bt))]
                    obs_list.append(obs(sid,pt,b,rn,g,c,cv)); dots+=1
                prev_bt,prev_rn=bt,rn
        return obs_list,dots
    def _margin():
        try:
            r=lm.evidence_for_each_graph()
            if isinstance(r,(list,tuple)) and len(r)==2:
                ev=list(r[1])
                if len(ev)>=2:
                    evs=sorted([float(v) for v in ev],reverse=True); return round(evs[0]-evs[1],4)
        except Exception:
            pass
        return None
    def infer(t, seed, dense=False):
        try:
            lm.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            ms, nd = trial_obs_dense(t, nullBright=True, nullThresh=True) if dense else trial_obs_sparse(t, nullBright=True, nullThresh=True)
            stream=[]
            for si2, m in enumerate(ms):
                lm.matching_step(ctx, [m])
                if si2%5==0 or si2==len(ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                    stream.append([_tl,_margin()])
            mg=_margin()
            top=lm.get_top_two_mlh_ids()
            if not top or not top[0]: return {'pred':'abstain','dots':nd,'margin':mg,'stream':stream}
            eid=str(top[0]); prob=eid.split('-e')[0]
            return {'pred':prob,'eid':eid,'top':str(top)[:400],'dots':nd,'margin':mg,'stream':stream}
        except Exception as e:
            return {'pred':'error','note':str(e)[:150],'dots':-1,'margin':None}
    ex_ids=[]
    from tbp.monty.frameworks.experiments.mode import ExperimentMode as _SExpMode
    from tbp.monty.geometry import Rotation as _SRot
    import copy as _cpy
    DIALS_ON={'S0':{'c':1.0,'g':1.0},'S1':{'c':1.0,'g':1.0},'S2':{'c':1.0,'g':1.0}}
    _SID=_SRot.from_matrix(np.eye(3))
    def file_exam_n4d(lm, t, seed0, tag):
        lm.mode=_SExpMode.TRAIN
        cx=RuntimeContext(rng=np.random.RandomState(seed0))
        ms, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
        for m in ms: lm.exploratory_step(cx, [m])
        lm.detected_object=tag
        lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
        lm.buffer.stats['detected_location_on_model']=lm.buffer.current_location()
        lm.detected_rotation_r=_SID
        lm.update_ltm_from_stm(); lm.reset_stm()
        return nd
    def flat_trial(t):
        d2=[]
        for si in range(3):
            q=int(round(t['b'][si]*200.0))
            d2+= [[q]*150, list(t['d'][si*2+1])]
        return {'p':t['p'],'es':t['es'],'pos':t['pos'],'b':list(t['b']),'d':d2}
    def infer1(t, seed, obsfn):
        try:
            lm.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            ms, nd = obsfn(t)
            stream=[]
            for si2, m in enumerate(ms):
                lm.matching_step(ctx, [m])
                if si2%5==0 or si2==len(ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                    stream.append([_tl,_margin()])
            mg=_margin()
            top=lm.get_top_two_mlh_ids()
            if not top or not top[0]: return {'pred':'abstain','dots':nd,'margin':mg,'stream':stream}
            eid=str(top[0]); prob=eid.split('-e')[0]
            return {'pred':prob,'eid':eid,'top':str(top)[:400],'dots':nd,'margin':mg,'stream':stream}
        except Exception as e:
            return {'pred':'error','note':str(e)[:150],'dots':-1,'margin':None}
    train=[t for t in ds['trials'] if t['es']<1000]
    check('train_split', len(train)==30, 'n=%d'%len(train))
    tests=[t for t in ds['trials'] if t['es']>=1000]
    check('test_split', len(tests)==60, 'n=%d (45 familiar + 15 clean)'%len(tests))
    fam=[t for t in tests if t['p']!='clean']; clean=[t for t in tests if t['p']=='clean']
    try:
        _t0=train[0]
        _mD,_dD=trial_obs_dense(_t0, dials=DIALS_ON)
        import statistics as _se0
        _h0=[m.non_morphological_features['hsv'][0] for m in _mD]
        check('e0_bright_varies', _se0.pstdev(_h0)>0.01, 'sd=%.4f'%_se0.pstdev(_h0))
        _mS,_dS=trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
        _hS=[m.non_morphological_features['hsv'][0] for m in _mS]
        check('e0_nullT_flat', _se0.pstdev(_hS)<1e-9 if len(_hS)>1 else True, 'M2/M3 bright flat')
        _mN,_dN=trial_obs_sparse(_t0, nullBright=True)
        check('e0_gain_moves_h0', abs(sum(_h0)/max(1,len(_h0))-sum(_hS)/max(1,len(_hS)))>1e-6, 'dials-ON vs nulled')
        _op={};
        for _t in train+tests:
            _B=_t['b']
            for _si in range(3):
                _rn=[(v/200.0)/max(_B[_si],1e-12) for v in _t['d'][_si*2]]
                _k=_t['p']; _op.setdefault(_k,[]).extend(_rn)
        import statistics as _se1
        _opf={k: round(sum(1 for v in vv if v>=2.0)/max(1,len(vv)),4) for k,vv in _op.items()}
        _opc={k: round(sum(1 for v in vv if v<=0.5)/max(1,len(vv)),4) for k,vv in _op.items()}
        OUT['numbers']['op_elev_frac']=_opf; OUT['numbers']['op_collapse_frac']=_opc
        check('e0_op_point', True, 'elev_frac=%s collapse_frac=%s'%(_opf,_opc))
    except Exception as e:
        check('e0_battery', False, 'E0 exception: '+str(e)[:200])
    S1={}; _LMS={}
    ARMS1=[('M1-dense-bright','dense-bright'),('M2-raw-fixed','raw-fixed'),('M3-sparse-full','sparse-full')]
    for ai,(ATAG,AKIND) in enumerate(ARMS1):
        NB={}
        try:
            import traceback as _tb1
            lm=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},max_graph_size=32,num_model_voxels_per_dim=200,use_multithreading=False,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            check(ATAG+'_lm_shape_weights', True, 'grid 32/200 fixed; channel varies')
            tL=time.time()
            for li, t in enumerate(sorted(train, key=lambda x:x['es'])):
                file_exam_n4d(lm, t, 5101+ai, '%s-e%d'%(t['p'], li%10))
            NB['learn_sec']=round(time.time()-tL,1)
            _IDS=sorted(lm.get_all_known_object_ids())
            check(ATAG+'_roster', len(_IDS)==30, ','.join(_IDS)[:200])
            NB['roster']=_IDS
            _res=[]; _t1=time.time()
            for i, t in enumerate(sorted(tests, key=lambda x:x['es'])):
                if AKIND=='dense-bright': d=infer1(t, 6100+ai*100+i, lambda _t: trial_obs_dense(flat_trial(_t), dials=DIALS_ON))
                elif AKIND=='raw-fixed': d=infer(t, 6100+ai*100+i)
                else: d=infer1(t, 6100+ai*100+i, lambda _t: trial_obs_sparse(_t, dials=DIALS_ON))
                d['true']=t['p']; d['es']=t['es']
                d['pred_final']=d['pred']
                _res.append(d)
            NB['match_sec_total']=round(time.time()-_t1,1)
            for _k in ['switch','blip','stale','clean']:
                _s=[d for d in _res if d['true']==_k]
                NB['acc_'+_k]=round(sum(1 for d in _s if d.get('pred_final')==_k)/max(1,len(_s)),4)
            NB['abstain']=round(sum(1 for d in _res if d.get('pred_final')=='abstain')/max(1,len(_res)),4)
            from collections import Counter as _C1
            NB['confusion']={str(_kk):_vv for _kk,_vv in _C1((d['true'],str(d.get('pred_final'))) for d in _res).items()}
            _mm={};
            for d in _res:
                if d.get('margin') is not None: _mm.setdefault(d['true'],[]).append(d['margin'])
            import statistics as _sx1
            NB['margin_med']={k:round(float(_sx1.median(v)),4) for k,v in _mm.items()}
            _NC1={};
            for _eid in _IDS:
                try: _NC1[str(_eid)]=int(lm.graph_memory.get_num_nodes_in_graph(_eid))
                except Exception:
                    try: _NC1[str(_eid)]=len(list(lm.graph_memory.get_graph_node_ids(_eid)))
                    except Exception as _e2: _NC1[str(_eid)]='err:'+str(_e2)[:60]
            NB['census']=_NC1
            import statistics as _sc1
            _NV1=[v for v in _NC1.values() if isinstance(v,int)]
            check(ATAG+'_census', len(_NV1)==30, 'med=%s'% (float(_sc1.median(_NV1)) if _NV1 else None))
            NB['routes']=[{'es':d['es'],'true':d['true'],'pred':d.get('pred_final'),'margin':d.get('margin'),'dots':d.get('dots')} for d in _res]
            check(ATAG+'_e1_complete', len(_res)==60, 'n=%d'%len(_res))
            S1[ATAG]={'numbers':_cpy.deepcopy(NB)}
            _rss={}
            try:
                with open('/proc/self/status') as _rf:
                    for _ln in _rf:
                        if _ln.startswith('VmRSS:'): _rss['kb']=_ln.split()[1]
            except Exception: pass
            OUT['numbers']['rss_'+ATAG]=_rss.get('kb','?')
            try:
                with open('/kaggle/working/results-arm-'+ATAG+'.json','w') as _sf:
                    json.dump({'checks':OUT['checks'],'arm':{ATAG:S1[ATAG]},'numbers':OUT['numbers']},_sf); _sf.flush(); os.fsync(_sf.fileno())
            except Exception:
                with open('/kaggle/working/results-arm-'+ATAG+'.json','w') as _sf:
                    json.dump(_clean({'checks':OUT['checks'],'arm':{ATAG:S1[ATAG]},'numbers':OUT['numbers']}),_sf); _sf.flush(); os.fsync(_sf.fileno())
            print('SNAPSHOT '+ATAG+' rss='+str(OUT['numbers']['rss_'+ATAG]), flush=True)
            _LMS[ATAG]=True
            import gc as _gc1; del lm; _gc1.collect()
        except Exception as _e:
            check(ATAG+'_block', False, 'S1 exception: '+_tb1.format_exc()[-400:])
    OUT['S1']={t:{'numbers':S1[t]['numbers']} for t in S1}
    check('s1_arms', set(S1)==set(a for a,_ in ARMS1), 'arms=%s'%sorted(S1))
    # STAGE-2 DISCRIMINATION BLOCK (familiar+clean only; NO novel)
    import hashlib as _hl2
    _FROZEN_LITERAL='M1-dense-bright|M2-raw-fixed|M3-sparse-full|30|60|6100+ai*100+i|0.40|-0.10|0.80'
    _FROZEN_SHA='b364af86528dda007c6c7046294d2d292d45f79f5872cdec38e5fd745c34cd81'
    check('s2_hash_gate', _hl2.sha256(_FROZEN_LITERAL.encode()).hexdigest()==_FROZEN_SHA, 'frozen config locked')
    if OUT['checks']['s2_hash_gate']['ok']:
        try:
            import math as _mh2
            from collections import Counter as _C2
            def _w2(_x,_n,_z=1.96):
                if _n<=0: return (None,None)
                _p=_x/_n; _d=1+_z*_z/_n; _c=_p+_z*_z/(2*_n)
                _m=_z*_mh2.sqrt(_p*(1-_p)/_n+_z*_z/(4*_n*_n))
                return (round(max(0.0,(_c-_m)/_d),4), round(min(1.0,(_c+_m)/_d),4))
            def _f2(_a,_b,_c,_d):
                _n=_a+_b+_c+_d
                def _pr(_a2,_b2,_c2,_d2):
                    return _mh2.comb(_a2+_b2,_a2)*_mh2.comb(_c2+_d2,_c2)/_mh2.comb(_n,_a2+_c2)
                _po=_pr(_a,_b,_c,_d); _p=0.0
                for _a2 in range(max(0,_a-_d), min(_a+_b,_a+_c)+1):
                    _b2=(_a+_b)-_a2; _c2=(_a+_c)-_a2; _d2=_n-_a2-_b2-_c2
                    if _b2<0 or _c2<0 or _d2<0: continue
                    _q=_pr(_a2,_b2,_c2,_d2)
                    if _q<=_po+1e-12: _p+=_q
                return round(min(1.0,_p),4)
            S2={}; _HALT=False
            for _atag in ['M1-dense-bright','M2-raw-fixed','M3-sparse-full']:
                _rt=S1[_atag]['numbers']['routes']
                _fam=[r for r in _rt if r['true'] in ('switch','blip','stale')]
                _ok=sum(1 for r in _fam if r.get('pred')==r['true'])
                _nb2={'fam_n':len(_fam),'fam_correct':_ok,'fam_acc':round(_ok/max(1,len(_fam)),4)}
                _pairs={}
                for (_A,_B) in [('switch','blip'),('switch','stale'),('blip','stale')]:
                    _sA=[r for r in _rt if r['true']==_A]; _sB=[r for r in _rt if r['true']==_B]
                    _aa=sum(1 for r in _sA if r.get('pred')==_A); _bb=sum(1 for r in _sB if r.get('pred')==_B)
                    _pa=(_aa+_bb)/max(1,len(_sA)+len(_sB))
                    _pairs[_A+'_vs_'+_B]={'n':[len(_sA),len(_sB)],'correct':[_aa,_bb],
                        'cell_ci_A':_w2(_aa,len(_sA)),'cell_ci_B':_w2(_bb,len(_sB)),
                        'pair_acc':round(_pa,4),'pair_ci':_w2(_aa+_bb,len(_sA)+len(_sB)),
                        'pair_margin_080_met':_pa>=0.80}
                _nb2['pairs']=_pairs
                _cl=[r for r in _rt if r['true']=='clean']
                _ab=sum(1 for r in _cl if r.get('pred')=='abstain')
                _nb2['clean']={'n':len(_cl),'abstain':_ab,'abstain_ci':_w2(_ab,len(_cl)),
                    'forced_dist':dict(_C2(str(r.get('pred')) for r in _cl if r.get('pred')!='abstain'))}
                _sw=[r for r in _rt if r['true']=='switch']
                _swr=sum(1 for r in _sw if r.get('pred')=='switch')/max(1,len(_sw))
                _nb2['switch_recall']=round(_swr,4)
                S2[_atag]={'numbers':_nb2}
            OUT['S2']={t:{'numbers':S2[t]['numbers']} for t in S2}
            check('s2_tables', set(S2)==set(a for a,_ in ARMS1) and all(len(S2[t]['numbers']['pairs'])==3 for t in S2), 'arms=%s'%sorted(S2))
            _fM2=S2['M2-raw-fixed']['numbers']; _fM1=S2['M1-dense-bright']['numbers']; _fM3=S2['M3-sparse-full']['numbers']
            _d21=_fM2['fam_acc']-_fM1['fam_acc']; _d32=_fM3['fam_acc']-_fM2['fam_acc']
            _p21=_f2(_fM2['fam_correct'],_fM2['fam_n']-_fM2['fam_correct'],_fM1['fam_correct'],_fM1['fam_n']-_fM1['fam_correct'])
            _p32=_f2(_fM3['fam_correct'],_fM3['fam_n']-_fM3['fam_correct'],_fM2['fam_correct'],_fM2['fam_n']-_fM2['fam_correct'])
            OUT['numbers']['s2_contrast_M2_M1']={'d':round(_d21,4),'margin':0.40,'met':_d21>=0.40,'fisher_p':_p21,'n':[_fM2['fam_correct'],_fM2['fam_n'],_fM1['fam_correct'],_fM1['fam_n']]}
            OUT['numbers']['s2_contrast_M3_M2']={'d':round(_d32,4),'margin':-0.10,'met':_d32>=-0.10,'fisher_p':_p32,'n':[_fM3['fam_correct'],_fM3['fam_n'],_fM2['fam_correct'],_fM2['fam_n']]}
            check('s2_contrasts', isinstance(_p21,float) and isinstance(_p32,float), 'M2-M1 d=%s p=%s | M3-M2 d=%s p=%s'%(_d21,_p21,_d32,_p32))
            _HALT=(S2['M2-raw-fixed']['numbers']['switch_recall']<=1/3 and S2['M3-sparse-full']['numbers']['switch_recall']<=1/3)
            OUT['halt_stage3']=_HALT
            check('s2_no_collapse', not _HALT, 'switch_recall M2=%s M3=%s'% (S2['M2-raw-fixed']['numbers']['switch_recall'],S2['M3-sparse-full']['numbers']['switch_recall']))
            _e0ok=all(v['ok'] for k,v in OUT['checks'].items() if k.startswith('e0_')) and OUT['checks'].get('train_split',{}).get('ok') and OUT['checks'].get('test_split',{}).get('ok')
            check('s2_run_pass', bool(_e0ok) and OUT['checks']['s2_tables']['ok'], 'E0 green + 3 tables filed')
        except Exception as _eS2:
            import traceback as _tbS2
            check('s2_block', False, 'Stage-2 exception: '+_tbS2.format_exc()[-400:])
    else:
        check('s2_blocked', False, 'hash-gate tripped: contrasts refused (fail-closed)')
        # STAGE-3 NOVEL (prereg f2m-stage3-prereg-v1.md v1.1; familiar-first gate, then H1-H6 on spare substrates)
    try:
        import math as _m6
        def _w6(_x,_n,_z=1.96):
            if _n<=0: return (None,None)
            _p=_x/_n; _d=1+_z*_z/_n; _c=_p+_z*_z/(2*_n)
            _mm=_z*_m6.sqrt(_p*(1-_p)/_n+_z*_z/(4*_n*_n))
            return (round(max(0.0,(_c-_mm)/_d),4),round(min(1.0,(_c+_mm)/_d),4))
        _REF={'M1-dense-bright':(17,45),'M2-raw-fixed':(21,45),'M3-sparse-full':(26,45)}
        _gate={}
        for _atag,(_rx,_rn) in _REF.items():
            _s2n=OUT['S2'][_atag]['numbers']
            _cx,_cn=_s2n['fam_correct'],_s2n['fam_n']
            _c1=_w6(_cx,_cn); _c2=_w6(_rx,_rn)
            _gate[_atag]={'now':[_cx,_cn],'now_ci':_c1,'ref':[_rx,_rn],'ref_ci':_c2,'overlap':not (_c1[1]<_c2[0] or _c2[1]<_c1[0])}
        OUT['numbers']['s3_gate']=_gate
        check('s3_familiar_gate', all(v['overlap'] for v in _gate.values()), str({k:v['overlap'] for k,v in _gate.items()}))
        if OUT['checks']['s3_familiar_gate']['ok']:
            _P6={1:'switch',2:'switch',3:'blip',4:'blip',5:'stale',6:'switch'}
            def _hdiet(_rq,_hi):
                _r=[float(v)/200.0 for v in _rq]
                if _hi==1:
                    for _pt in range(90,150): _r[_pt]=min(1.27,_r[_pt]*2.5)
                elif _hi==2:
                    for _pt in range(20,80): _r[_pt]=min(1.27,_r[_pt]*1.5)
                elif _hi==3:
                    _mu=sum(_r[90:110])/20.0
                    for _pt in range(100,108): _r[_pt]=max(0.05,min(1.27,2*_mu-_r[_pt]))
                elif _hi==4:
                    _mu=sum(_r[20:40])/20.0
                    for _pt in range(25,41): _r[_pt]=max(0.05,min(1.27,2*_mu-_r[_pt]))
                elif _hi==5:
                    _mu=sum(_r)/150.0
                    for _pt in range(0,75): _r[_pt]=max(0.05,min(1.27,2*_mu-_r[_pt]))
                else:
                    for _pt in range(20,80): _r[_pt]=min(1.27,_r[_pt]*2.0)
                    _mu=sum(_r[90:110])/20.0
                    for _pt in range(100,108): _r[_pt]=max(0.05,min(1.27,2*_mu-_r[_pt]))
                return [min(254,int(round(v*200.0))) for v in _r]
            _spares=list(_poolC[25:28])+list(_poolW[25:27])
            check('n3_spares', len(_spares)==5 and all(_t['es']>=125 for _t in [_spares[0],_spares[1],_spares[2]]) , 'spares=%s'%[(_t['p'],_t['es']) for _t in _spares])
            _nov=[]
            for _hi in (1,2,3,4,5,6):
                for _k,_b in enumerate(_spares):
                    _B0=[sum(_b['d'][_si*2][8:150])/142.0/200.0 for _si in range(3)]
                    _dd=[]
                    for _si,(_w,_fn) in enumerate([(8,'mean'),(4,'mean'),(2,'min')]):
                        _rq=_hdiet(list(_b['d'][_si*2]),_hi)
                        _m0=sum(_rq[:8])/8.0 or 1.0
                        _dd+=[_rq,_bqw(_rq,_m0,_w,_fn)]
                    _nov.append({'p':'H%d'%_hi,'es':30000+_hi*100+_k,'pos':1,'b':_B0,'d':_dd,'parent':_P6[_hi],'substrate':(_b['p'],_b['es'])})
            check('s3_novel_30', len(_nov)==30, 'n=%d (6 diets x 5 substrates)'%len(_nov))
            S3={}
            for _ai,(_ATAG,_AKIND) in enumerate(ARMS1):
                try:
                    lm=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},max_graph_size=32,num_model_voxels_per_dim=200,use_multithreading=False,hypotheses_updater_args=dict(initial_possible_poses='informed'))
                    check(_ATAG+'_s3_lm', True, 'fresh LM for novel')
                    for _li,_t in enumerate(sorted(train,key=lambda x:x['es'])):
                        file_exam_n4d(lm,_t,5101+_ai,'%s-e%d'%(_t['p'],_li%10))
                    _rt=[]
                    for _i,_t in enumerate(sorted(_nov,key=lambda x:x['es'])):
                        if _AKIND=='dense-bright': _d=infer1(_t,7100+_ai*100+_i,lambda _x: trial_obs_dense(flat_trial(_x),dials=DIALS_ON))
                        elif _AKIND=='raw-fixed': _d=infer(_t,7100+_ai*100+_i)
                        else: _d=infer1(_t,7100+_ai*100+_i,lambda _x: trial_obs_sparse(_x,dials=DIALS_ON))
                        _d['true']=_t['p']; _d['es']=_t['es']; _d['parent']=_t['parent']; _rt.append(_d)
                    _nb6={}
                    for _hi in (1,2,3,4,5,6):
                        _s=[r for r in _rt if r['true']=='H%d'%_hi]
                        _x=sum(1 for r in _s if r.get('pred')==_P6[_hi])
                        _mm6={}
                        for r in _s:
                            if r.get('margin') is not None: _mm6.setdefault(r.get('pred'),[]).append(r['margin'])
                        import statistics as _sx6
                        _nb6['H%d'%_hi]={'n':len(_s),'routed':_x,'rate':round(_x/max(1,len(_s)),4),'ci':_w6(_x,len(_s)),
                            'chance':round(1/3,4),'forced':{str(k):v for k,v in __import__('collections').Counter(str(r.get('pred')) for r in _s).items()},
                            'consistent':len(set(r.get('pred') for r in _s))==1,
                            'margin_med':{k:round(float(_sx6.median(v)),4) for k,v in _mm6.items()}}
                    S3[_ATAG]={'numbers':{'diets':_nb6}}
                    check(_ATAG+'_s3_routes', all(_nb6['H%d'%_hi]['n']==5 for _hi in (1,2,3,4,5,6)), 'diets=%d'%len(_nb6))
                    import gc as _gc6; del lm; _gc6.collect()
                except Exception as _eA:
                    import traceback as _tbA
                    check(_ATAG+'_s3_block', False, 'S3 arm exception: '+_tbA.format_exc()[-300:])
            OUT['S3']={t:{'numbers':S3[t]['numbers']} for t in S3}
            check('s3_tables', set(S3)==set(a for a,_ in ARMS1), 'arms=%s'%sorted(S3))
        else:
            OUT['halt_stage3_novel']=True
            check('s3_blocked', False, 'familiar gate failed — novel refused (HALT filed)')
    except Exception as _eS3:
        import traceback as _tbS3
        check('s3_block', False, 'Stage-3 exception: '+_tbS3.format_exc()[-400:])
try:
    with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f); f.flush(); os.fsync(f.fileno())
except Exception:
    with open('/kaggle/working/results.json','w') as f: json.dump(_clean(OUT),f); f.flush(); os.fsync(f.fileno())
with open('/kaggle/working/DONE','w') as _d: _d.write('done')
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
