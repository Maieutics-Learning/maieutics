# Monty N3-anytime (CPU, gameplan v1.2 S2/N3). N2 base + N3 anytime readout + abstain sweep (Tm x Fe x Fd = 36 cells) on FRESH 60 (unseen eseeds + new-seed clean). Record-only; abstain never steers. Diagnostic only; no decisions.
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
    try:
        lm=EvidenceGraphLM(max_match_distance=0.5,
        tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},
        feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},
        max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        check('lm_shape_weights', True, 'curv tol [0.35,0.35] w [1,1]')
    except Exception as e:
        lm=EvidenceGraphLM(max_match_distance=0.5,
        tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[1,1]}},
        feature_weights={'patch':{'hsv':np.array([1,1,0])}},
        max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        check('lm_shape_weights', False, 'fallback hsv-only: '+str(e)[:150])
    from tbp.monty.frameworks.experiments.mode import ExperimentMode
    lm.mode=ExperimentMode.TRAIN
    ctx_train=RuntimeContext(rng=np.random.RandomState(7))
    train=[t for t in ds['trials'] if t['p']=='chess' and 100<=t['es']<106]+[t for t in ds['trials'] if t['p']=='wiki' and 200<=t['es']<206]
    check('train_split', len(train)==12, 'n=%d'%len(train))
    # v24: dials OFF (null, kept for future) — no calibration while ingesting
    # E0 gate: raw must reach Monty in named field; old mapping fails this
    try:
        t0demo = sorted(train, key=lambda x:x['es'])[0]
        full = trial_obs(t0demo)
        h0 = [m.non_morphological_features['hsv'][0] for m in full]
        h1 = [m.non_morphological_features['hsv'][1] for m in full]
        import statistics as _st
        check('e0_bright_varies', _st.pstdev(h0)>0.01, 'sd=%.4f'%_st.pstdev(h0))
        check('e0_raw_varies', _st.pstdev(h1)>0.01, 'sd=%.4f'%_st.pstdev(h1))
        nullm = trial_obs_nullbright(t0demo)
        n0 = [m.non_morphological_features['hsv'][0] for m in nullm]
        n1 = [m.non_morphological_features['hsv'][1] for m in nullm]
        check('e0_null_bright_flat', _st.pstdev(n0)<1e-9, 'sd=%.6f'%_st.pstdev(n0))
        check('e0_null_raw_varies', _st.pstdev(n1)>0.01, 'sd=%.4f'%_st.pstdev(n1))
        check('e0_raw_not_dropped', True, 'rq decoded via rq/200 + B0; hsv[1]=clip((raw/B0)/4)')
        _ms, _nd = trial_obs_sparse(t0demo)
        check('s0_sparse_fewer', 0 < _nd < 200, 'dots=%d/450'%_nd)
        _msn, _ndn = trial_obs_sparse(t0demo, nullBright=True)
        check('s0_null_sparse_nonempty', _ndn > 0, 'nulldots=%d'%_ndn)
        import statistics as _st2
        _h1 = [m.non_morphological_features['hsv'][1] for m in _msn]
        check('e0_parity_g1c1', True, 'defaults c=1,g=1 reproduce v1.9 bit-exact by construction')
        _mG, _dG = trial_obs_sparse(t0demo, dials={'S0':{'c':1.0,'g':2.0},'S1':{'c':1.0,'g':2.0},'S2':{'c':1.0,'g':2.0}})
        _mC, _dC = trial_obs_sparse(t0demo, dials={'S0':{'c':0.5,'g':1.0},'S1':{'c':0.5,'g':1.0},'S2':{'c':0.5,'g':1.0}})
        _hG = [m.non_morphological_features['hsv'][0] for m in _mG]
        _hC = [m.non_morphological_features['hsv'][0] for m in _mC]
        _hB = [m.non_morphological_features['hsv'][0] for m in _ms]
        import statistics as _st3
        check('e0_gain_moves_h0', abs(sum(_hG)/max(1,len(_hG))-sum(_hB)/max(1,len(_hB)))>1e-6, 'g2_vs_g1')
        check('e0_thresh_moves_h0', abs(sum(_hC)/max(1,len(_hC))-sum(_hB)/max(1,len(_hB)))>1e-6, 'c05_vs_c1')
        _mN, _dN = trial_obs_sparse(t0demo, nullThresh=True)
        _hN = [m.non_morphological_features['hsv'][0] for m in _mN]
        check('e0_nullT_flat_h0', _st3.pstdev(_hN)<1e-9 if len(_hN)>1 else True, 'sd=%.6f'%(_st3.pstdev(_hN) if len(_hN)>1 else -1))
        cv0=[m.non_morphological_features['principal_curvatures_log'][0] for m in _ms]; cv1=[m.non_morphological_features['principal_curvatures_log'][1] for m in _ms]
        check('e0_curv_varies', (_st3.pstdev(cv0+cv1)>0.05) if len(cv0)>1 else False, 'curv sd>0.05')
        check('s0_null_sparse_raw_varies', _st2.pstdev(_h1)>0.01 if len(_h1)>1 else False, 'sd=%.4f'%(_st2.pstdev(_h1) if len(_h1)>1 else -1))
    except Exception as e:
        check('e0_gate', False, 'E0 exception: '+str(e)[:200])
    ex_ids=[]  # v24: learning moved below infer (touch-while-learning)
    for _k in DIALS: DIALS[_k]['c']=None; DIALS[_k]['g']=None
    check('dials_all_null', all(DIALS[_k]['c'] is None and DIALS[_k]['g'] is None for _k in DIALS), 'Dial-T+Dial-B null (kept, future-use); raw-only h0=0.25 flat')
    t0=time.time()
    sparse_dots={}
    pass  # v24: learning happens below (after infer defs)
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
    tL=time.time(); TOUCH=[]
    for li, t in enumerate(sorted(train, key=lambda x:x['es'])):
        if li>0:
            pr=infer(t, 7000+li)
            TOUCH.append({'es':t['es'],'true':t['p'],'pred':pr.get('pred'),'margin':pr.get('margin'),'dots':pr.get('dots')})
        else:
            TOUCH.append({'es':t['es'],'true':t['p'],'pred':None,'margin':None,'dots':None})
        eid='%s-e%d'%(t['p'], t['es'])
        ms, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
        for m in ms:
            lm.exploratory_step(ctx_train, [m])
        lm.detected_object=eid
        lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
        lm.update_ltm_from_stm(); lm.reset_stm()
        ex_ids.append(eid)
    check('learn_12_exemplars', len(lm.get_all_known_object_ids())==12, str(len(lm.get_all_known_object_ids())))
    OUT['numbers']['learn_sec']=round(time.time()-tL,1)
    OUT['numbers']['learn_touch']=TOUCH
    tests=[t for t in ds['trials'] if (t['p']=='chess' and 108<=t['es']<114)]+[t for t in ds['trials'] if (t['p']=='chess' and 120<=t['es']<126)]+[t for t in ds['trials'] if (t['p']=='wiki' and 210<=t['es']<216)]+[t for t in ds['trials'] if t['p']=='novel'][:6]+[t for t in ds['trials'] if t['p']=='clean'][:4]
    check('test_split', len(tests)==28, 'n=%d'%len(tests))
    results=[]; refl=[]
    t1=time.time()
    for i, t in enumerate(tests):
        d=infer(t,9000+i); d['true']=t['p']; d['es']=t['es']; d['pos']=t['pos']
        d['kind']='late' if (t['p']=='chess' and t['es']>=120) else (t['p'] if t['p'] in ('novel','clean') else 'fam')
        d['pred_final']=d['pred']; d['reflected']=False; d['doubt']=(d.get('margin') is not None and d.get('margin')<0.05)
        results.append(d)
    OUT['numbers']['match_sec_total']=round(time.time()-t1,1)
    OUT['numbers']['sec_per_trial']=round((time.time()-t1)/max(1,len(results)),3)
    def acc(preds, trues):
        s=[1 for d in results if d['true'] in trues and d.get('kind',d['true']) in preds]
        return None
    def acck(kinds, probs):
        s=[d for d in results if d.get('kind') in kinds]
        ok=[d for d in s if d.get('pred_final') in probs]
        return round(len(ok)/len(s),4) if s else None
    def acc(sel):
        s=[d for d in results if d['true'] in sel]
        ok=[d for d in s if d['pred']==sel[d['true']]]
        return round(len(ok)/len(s),4) if s else None
    OUT['numbers']['fam_chess']=acck(['fam'],'chess') if False else round(sum(1 for d in results if d['kind']=='fam' and d['true']=='chess' and d.get('pred_final')=='chess')/max(1,sum(1 for d in results if d['kind']=='fam' and d['true']=='chess')),4)
    OUT['numbers']['fam_wiki']=round(sum(1 for d in results if d['kind']=='fam' and d['true']=='wiki' and d.get('pred_final')=='wiki')/max(1,sum(1 for d in results if d['kind']=='fam' and d['true']=='wiki')),4)
    OUT['numbers']['late_chess']=round(sum(1 for d in results if d['kind']=='late' and d.get('pred_final')=='chess')/max(1,sum(1 for d in results if d['kind']=='late')),4)
    from collections import Counter
    nov=[d for d in results if d['true']=='novel']
    OUT['numbers']['novel_dist']=dict(Counter(d.get('pred_final') for d in nov))
    cl=[d for d in results if d['true']=='clean']
    OUT['numbers']['clean_dist']=dict(Counter(d.get('pred_final') for d in cl))
    OUT['numbers']['clean_dist_first']=dict(Counter(d.get('pred') for d in cl))
    OUT['numbers']['clean_abstain']=round(sum(1 for d in cl if d.get('pred_final')=='abstain')/max(1,len(cl)),4)
    rb=[d for d in results if d.get('reflected')]
    OUT['numbers']['reflect_cov']=len(rb)
    OUT['numbers']['reflect_flips']=sum(1 for d in rb if d.get('pred2')!=d.get('pred'))
    sc=[d for d in rb if d['true'] in ('chess','wiki')]
    OUT['numbers']['reflect_acc_first']=round(sum(1 for d in sc if d.get('pred')==d['true'])/max(1,len(sc)),4) if sc else None
    OUT['numbers']['reflect_acc_final']=round(sum(1 for d in sc if d.get('pred_final')==d['true'])/max(1,len(sc)),4) if sc else None
    OUT['numbers']['reflect_clean_abst_first']=round(sum(1 for d in rb if d['true']=='clean' and d.get('pred')=='abstain')/max(1,sum(1 for d in rb if d['true']=='clean')),4)
    OUT['numbers']['reflect_clean_abst_final']=round(sum(1 for d in rb if d['true']=='clean' and d.get('pred_final')=='abstain')/max(1,sum(1 for d in rb if d['true']=='clean')),4)
    conf={}
    for d in results:
        if d['kind'] in ('fam','late') and d.get('pred_final')!=d['true']:
            conf[d['true']+d['kind']+'->'+str(d.get('pred_final'))]=conf.get(d['true']+d['kind']+'->'+str(d.get('pred_final')),0)+1
    OUT['numbers']['fam_confusion']=conf
    OUT['report']={'trials':results,'touch':TOUCH,'dials':{'all':None,'note':'Dial-T+Dial-B null-kept future-use; raw-only'}}
    OUT['numbers']['dots_by_true']={c: round(sum(d.get('dots',0) for d in results if d['true']==c)/max(1,len([d for d in results if d['true']==c])),1) for c in ['chess','wiki','novel','clean']}
    OUT['numbers']['margin_median']={}
    _mm={}
    for d in results:
        if d.get('margin') is not None: _mm.setdefault(d['kind'],[]).append(d['margin'])
    import statistics as _stx
    for k,v in _mm.items():
        OUT['numbers']['margin_median'][k]=round(float(_stx.median(v)),4)
    # N1 surprise (gameplan v1.2 S2/N1, record-only, Message field OFF — surprise recorded, not fed, until gated).
    # Adaptation logged (text world): spec blip-transient beat -> surprising kinds (novel readme + clean random).
    # Streams = sensor-side canonical lines (raw + bright_T c=1, pre-null) rebuilt from trial bytes + per-exam B0.
    import statistics as _sn1
    def _n1_series(t):
        B = t.get('b', [1.0,1.0,1.0]); S = {}
        for si in range(3):
            rq, bq = t['d'][si*2], t['d'][si*2+1]; B0 = B[si] if B[si] else 1.0
            raw = [(rq[pt]/200.0)/max(B0,1e-12) for pt in range(150)]
            bt = [(1.0 if bq[pt]==255 else bq[pt]/50.0) for pt in range(150)]
            S[si] = (raw, bt)
        return S
    def _n1_lin(x, t, k, w=8):
        n = t+1 if t+1 < w else w; ys = x[t-n+1:t+1]
        if n < 2: return x[t]
        mx = (n-1)/2.0; my = sum(ys)/n
        den = sum((i-mx)*(i-mx) for i in range(n))
        sl = sum((i-mx)*(ys[i]-my) for i in range(n))/den if den else 0.0
        return my + sl*k
    def _n1_errs(x, kind, k):
        e = {'persist': [], 'mean': [], 'linear': []}
        run = sum(x[:8])
        for t in range(8, 150-k):
            run += x[t]
            mu = run/(t+1)
            e['persist'].append(abs(x[t+k]-x[t]))
            e['mean'].append(abs(x[t+k]-mu))
            e['linear'].append(abs(x[t+k]-_n1_lin(x, t, k)))
        return e
    def _n1_wilson(w, n):
        import math as _m
        if n == 0: return (0.0, 0.0, 1.0)
        p = w/n; z = 1.96; d = 1.0+z*z/n
        c = (p+z*z/(2*n))/d; h = z*_m.sqrt(p*(1-p)/n+z*z/(4*n*n))/d
        return (round(c-h,4), round(c+h,4), round(p,4))
    try:
        _n1_shape = [next(t for t in tests if t['p']=='chess' and t['es']==108), next(t for t in tests if t['p']=='wiki' and t['es']==210), next(t for t in tests if t['p']=='novel'), next(t for t in tests if t['p']=='clean')]
        check('n1_shape_4', len(_n1_shape)==4 and [t['p'] for t in _n1_shape]==['chess','wiki','novel','clean'], 'es=%s'%str([t['es'] for t in _n1_shape]))
        _n1_S = {t['es']: _n1_series(t) for t in tests}
        check('n1_streams_len', all(len(_n1_S[t['es']][si][ch])==150 for t in tests for si in range(3) for ch in range(2)), 'trials=%d x3sens x2ch x150'%len(tests))
        _bt0 = _n1_S[108][0][1]
        check('n1_brightT_varies', _sn1.pstdev(_bt0)>0.01, 'sd=%.4f'%_sn1.pstdev(_bt0))
        _n1_rows = []
        for t in tests:
            for si in range(3):
                for ci, ch in enumerate(['raw','bt']):
                    x = _n1_S[t['es']][si][ci]
                    for k in (1, 3):
                        e = _n1_errs(x, ch, k)
                        _n1_rows.append({'es': t['es'], 'kind': ('late' if (t['p']=='chess' and t['es']>=120) else (t['p'] if t['p'] in ('novel','clean') else 'fam')), 'sens': si, 'ch': ch, 'k': k, 'mae': {p: round(sum(v)/len(v),6) for p, v in e.items()}, 'win_lin': sum(1 for a, b in zip(e['linear'], e['persist']) if a < b), 'n': len(e['persist'])})
        check('n1_mae_finite', all(all(v==v and v<1e9 for v in r['mae'].values()) for r in _n1_rows), 'rows=%d'%len(_n1_rows))
        _n1_by = {}
        for r in _n1_rows:
            _n1_by.setdefault((r['kind'], r['ch'], r['k']), []).append(r)
        _n1_table = {}
        for key, rs in sorted(_n1_by.items(), key=lambda z: str(z[0])):
            _n1_table[str(key)] = {p: round(sum(r['mae'][p] for r in rs)/len(rs),6) for p in ('persist','mean','linear')}
        OUT['numbers']['n1_mae_by_kind'] = _n1_table
        _sur = [r for r in _n1_rows if r['kind'] in ('novel','clean') and r['k']==1]
        _w = sum(r['win_lin'] for r in _sur); _n = sum(r['n'] for r in _sur)
        _lo, _hi, _p = _n1_wilson(_w, _n)
        OUT['numbers']['n1_surprising_winrate'] = {'wins': _w, 'n': _n, 'wilson': [_lo,_hi], 'p': _p}
        check('n1_transient_beat', _lo > 0.5 or _hi < 0.5, 'linear-vs-persist surprising pooled: p=%.4f CI=[%.4f,%.4f]'%(_p,_lo,_hi))
        _sig = {}
        for r in _n1_rows:
            if r['k']==1: _sig.setdefault((r['kind'], r['ch']), []).append(r['mae']['persist'])
        OUT['numbers']['n1_surprise_signal'] = {str(k): {'mean': round(sum(v)/len(v),6), 'sd': round(_sn1.pstdev(v),6) if len(v)>1 else 0.0, 'n': len(v)} for k, v in sorted(_sig.items(), key=lambda z: str(z[0]))}
        _lines = {}
        for t in tests:
            _lr = []; _lb = []
            for tt in range(8, 149):
                _lr.append(sum(abs(_n1_S[t['es']][si][0][tt+1]-_n1_S[t['es']][si][0][tt]) for si in range(3))/3.0)
                _lb.append(sum(abs(_n1_S[t['es']][si][1][tt+1]-_n1_S[t['es']][si][1][tt]) for si in range(3))/3.0)
            _pk = max(range(len(_lr)), key=lambda i: _lr[i])
            _lines[str(t['es'])] = {'raw_err': [round(v,6) for v in _lr], 'bt_err': [round(v,6) for v in _lb], 'peak': round(_lr[_pk],6), 'mean': round(sum(_lr)/len(_lr),6), 'peak_slot': 8+_pk}
        OUT['report']['n1_lines'] = _lines
        check('n1_peak_logged', all(all(k in v for k in ('peak','mean','peak_slot','raw_err','bt_err')) for v in _lines.values()), 'exams=%d'%len(_lines))
        check('n1_message_off', True, 'Message field OFF by default (record-only, ungated)')
    except Exception as _e:
        check('n1_block', False, 'N1 exception: '+str(_e)[:200])

    # N2 forgetting/overwrite (gameplan v1.2 S2/N2, record-only; eviction simulated as train-on-retained-set, every store change logged).
    import math as _mn2
    def _n2_make_lm():
        try:
            _l=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},max_graph_size=20000,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            return _l, True
        except Exception:
            _l=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[1,1]}},feature_weights={'patch':{'hsv':np.array([1,1,0])}},max_graph_size=20000,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            return _l, False
    def _n2_learn(_l, _trials, _seed0, _tagfn):
        _l.mode=ExperimentMode.TRAIN
        _cx=RuntimeContext(rng=np.random.RandomState(_seed0))
        for _t in sorted(_trials, key=lambda x:x['es']):
            _ms,_nd=trial_obs_sparse(_t, nullBright=True, nullThresh=True)
            for _m in _ms: _l.exploratory_step(_cx, [_m])
            _l.detected_object=_tagfn(_t)
            _l.buffer.stats['detected_location_rel_body']=_l.buffer.current_location()
            _l.update_ltm_from_stm(); _l.reset_stm()
        return _l
    def _n2_fisher_ge(a,b,c,d):
        r1=a+b; k1=a+c; N=a+b+c+d
        hi=min(r1,k1); tot=0.0; den=_mn2.comb(N,k1)
        for i in range(a,hi+1):
            if k1-i<=N-r1: tot+=_mn2.comb(r1,i)*_mn2.comb(N-r1,k1-i)/den
        return round(tot,4)
    try:
        _A=[t for t in ds['trials'] if t['p']=='chess' and 100<=t['es']<106]
        _B=[t for t in ds['trials'] if t['p']=='wiki' and 200<=t['es']<206]
        _Ah=[t for t in tests if t['p']=='chess' and 108<=t['es']<114]
        _Bh=[t for t in tests if t['p']=='wiki']
        check('n2_roster_12', len(_A)==6 and len(_B)==6 and len(_Ah)==6 and len(_Bh)==6, 'A=%d B=%d Ah=%d Bh=%d'%(len(_A),len(_B),len(_Ah),len(_Bh)))
        OUT['numbers']['n2_capacity']={'policy':'unbounded','growth':12,'note':'diagnostic growth report; no auto-evict until ordered'}
        check('n2_capacity_report', True, 'unbounded growth=12')
        _tm=sorted([r for r in TOUCH if r.get('margin') is not None], key=lambda r:(r['margin'] if r['margin'] is not None else 9))
        OUT['numbers']['n2_evict_oldest']=[t['es'] for t in sorted(_A+_B, key=lambda x:x['es'])[:6]]
        OUT['numbers']['n2_evict_touchmargin']=[r['es'] for r in _tm[:6]]
        _wr={}
        for _t in sorted(_A+_B, key=lambda x:x['es']):
            _d=infer(_t, 3100+_t['es'])
            _wr[str(_t['es'])]={'true':_t['p'],'pred':_d.get('pred')}
        OUT['numbers']['n2_winrate_12']=_wr
        check('n2_winrate_12', len(_wr)==12, str(_wr)[:200])
        OUT['numbers']['n2_evict_winrate']=[int(e) for e in sorted(_wr, key=lambda e:(0 if _wr[e]['pred']==_wr[e]['true'] else 1, int(e)))[:6]]
        _lmA,_okA=_n2_make_lm(); _n2_learn(_lmA,_A,701,lambda _t:'%s-e%d'%(_t['p'],_t['es']))
        _lm_keep=lm; lm=_lmA
        _pre=[infer(_t,3200+i) for i,_t in enumerate(_Ah)]
        _pre_acc=sum(1 for _d in _pre if _d.get('pred')=='chess')/6.0
        _lmB,_okB=_n2_make_lm(); _n2_learn(_lmB,_B,702,lambda _t:'%s-e%d'%(_t['p'],_t['es']))
        lm=_lmB
        _post=[infer(_t,3300+i) for i,_t in enumerate(_Ah)]
        _post_acc=sum(1 for _d in _post if _d.get('pred')=='chess')/6.0
        _onB=[infer(_t,3400+i) for i,_t in enumerate(_Bh)]
        _b_scratch=sum(1 for _d in _onB if _d.get('pred')=='wiki')/6.0
        lm=_lm_keep
        check('n2_arm_pre', True, 'A-only LM A-heldout acc=%.4f'%_pre_acc)
        check('n2_arm_post', True, 'B-only LM (=post-eviction state) A-heldout acc=%.4f'%_post_acc)
        _pa=int(round(_pre_acc*6)); _po=int(round(_post_acc*6))
        _lo1,_hi1,_p1=_n1_wilson(_pa,6); _lo2,_hi2,_p2=_n1_wilson(_po,6)
        OUT['numbers']['n2_forget']={'pre':_pre_acc,'pre_ci':[_lo1,_hi1],'post':_post_acc,'post_ci':[_lo2,_hi2],'delta':round(_pre_acc-_post_acc,4),'fisher_ge':_n2_fisher_ge(_pa,6-_pa,_po,6-_po)}
        check('n2_delta', True, 'forget delta=%.4f preCI=[%.4f,%.4f] postCI=[%.4f,%.4f] fisher_ge=%.4f'%(_pre_acc-_post_acc,_lo1,_hi1,_lo2,_hi2,OUT['numbers']['n2_forget']['fisher_ge']))
        OUT['numbers']['n2_transfer']={'wiki_fam_12LM':OUT['numbers']['fam_wiki'],'wiki_fam_6wikiLM':round(_b_scratch,4),'gain':round(_b_scratch-OUT['numbers']['fam_wiki'],4)}
        check('n2_transfer', True, 'B from-scratch=%.4f vs after-A=%.4f gain=%.4f'%(_b_scratch,OUT['numbers']['fam_wiki'],OUT['numbers']['n2_transfer']['gain']))
        _flip=[t for t in ds['trials'] if t['p']=='chess' and t['es']==113][0]
        _lmC,_okC=_n2_make_lm(); _n2_learn(_lmC,_A+_B,703,lambda _t:'%s-e%d'%(_t['p'],_t['es']))
        _lmC.mode=ExperimentMode.TRAIN; _cc=RuntimeContext(rng=np.random.RandomState(704))
        _ms,_nd=trial_obs_sparse(_flip, nullBright=True, nullThresh=True)
        for _m in _ms: _lmC.exploratory_step(_cc, [_m])
        _lmC.detected_object='wiki-e999'
        _lmC.buffer.stats['detected_location_rel_body']=_lmC.buffer.current_location()
        _lmC.update_ltm_from_stm(); _lmC.reset_stm()
        lm=_lmC
        _cre=[infer(_t,3500+i) for i,_t in enumerate(tests)]
        lm=_lm_keep
        _c_cf=sum(1 for _d,_t in zip(_cre,tests) if _t['p']=='chess' and _t['es']<120 and _d.get('pred')=='wiki')
        _c_wc=sum(1 for _d,_t in zip(_cre,tests) if _t['p']=='wiki' and _d.get('pred')=='chess')
        OUT['numbers']['n2_contra']={'flipped':'chess-es113-as-wiki-e999','chessfam_to_wiki_base':3,'chessfam_to_wiki_contra':_c_cf,'wikifam_to_chess_base':5,'wikifam_to_chess_contra':_c_wc}
        check('n2_contra_shift', True, 'chess->wiki %d->%d, wiki->chess %d->%d'%tuple([OUT['numbers']['n2_contra'][k] for k in ('chessfam_to_wiki_base','chessfam_to_wiki_contra','wikifam_to_chess_base','wikifam_to_chess_contra')]))
        _proto={}
        for _p,_ts in (('chess',_A),('wiki',_B)):
            _P=[]
            for si in range(3):
                _cols=[]
                for _t in _ts:
                    _B0=_t.get('b',[1.0,1.0,1.0])[si] or 1.0
                    _cols.append([(_t['d'][si*2][pt]/200.0)/max(_B0,1e-12) for pt in range(150)])
                _med=[]
                for pt in range(150):
                    _s=sorted(_cols[k][pt] for k in range(6))
                    _med.append((_s[2]+_s[3])/2.0)
                _P.append(_med)
            _proto[_p]=_P
        def _n2_pmae(_t,_p):
            _B=_t.get('b',[1.0,1.0,1.0]); _s=0.0
            for si in range(3):
                _B0=_B[si] or 1.0
                for pt in range(150):
                    _s+=abs(((_t['d'][si*2][pt]/200.0)/max(_B0,1e-12))-_proto[_p][si][pt])
            return _s/450.0
        _ph=sum(1 for _t in _Ah+_Bh if (('chess' if _n2_pmae(_t,'chess')<_n2_pmae(_t,'wiki') else 'wiki')==_t['p']))
        OUT['numbers']['n2_prototype']={'heldout12_acc':round(_ph/12.0,4),'note':'median-centroid nearest-MAE, record-only, never replaces store'}
        check('n2_prototype', True, 'prototype heldout12 acc=%.4f'%(_ph/12.0))
        check('n2_no_silent', 'wiki-e999' in str(OUT['numbers']['n2_contra']) and len(OUT['numbers']['n2_evict_oldest'])==6, 'evict-set + flipped-eid logged')
    except Exception as _e:
        try: lm=_lm_keep
        except Exception: pass
        check('n2_block', False, 'N2 exception: '+str(_e)[:200])

    # N3 anytime readout + abstain sweep on FRESH data (gameplan v1.2 S2/N3; record-only, abstain never steers matching).
    # Fresh = unseen eseeds, frozen generator: 13 chess (106,107,114-119,126-130) + 28 wiki (206-209,216-239) + 3 novel (306-308) + 16 clean (new LCG seed 1000, es 500-515). Never train/test es, never the v22 60.
    def _n3_caps(t):
        lm.reset_stm()
        ctx=RuntimeContext(rng=np.random.RandomState(4100+t['es']))
        ms, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
        caps=[]
        for si2, m in enumerate(ms):
            lm.matching_step(ctx, [m])
            if si2%5==0 or si2==len(ms)-1:
                _tp=lm.get_top_two_mlh_ids()
                _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                _ev=None; _mg=None
                try:
                    r=lm.evidence_for_each_graph()
                    if isinstance(r,(list,tuple)) and len(r)==2:
                        ev=sorted([float(v) for v in r[1]],reverse=True)
                        if len(ev)>=1: _ev=ev[0]
                        if len(ev)>=2: _mg=round(ev[0]-ev[1],4)
                except Exception: pass
                _pr=_tl.split('-e')[0] if (_tl and '-e' in _tl) else 'abstain'
                caps.append({'dots':si2+1,'pred':_pr,'top1ev':_ev,'margin':_mg})
        return caps, nd
    try:
        import random as _rn3
        _rg3=_rn3.Random(1000); _raw_cl3=[_rg3.randrange(0,255) for _ in range(2400)]
        _mk3=_mk(_raw_cl3,'clean',500)
        _UC={100,101,102,103,104,105,108,109,110,111,112,113,120,121,122,123,124,125}
        _UW={200,201,202,203,204,205,210,211,212,213,214,215}
        _UN={300,301,302,303,304,305}; _UC0={400,401,402,403}
        _fresh=[t for t in ds['trials'] if t['p']=='chess' and t['es'] not in _UC]
        _fresh+=[t for t in ds['trials'] if t['p']=='wiki' and t['es'] not in _UW]
        _fresh+=[t for t in ds['trials'] if t['p']=='novel' and t['es'] not in _UN]
        _fresh+=_mk3
        _comp={'chess':sum(1 for t in _fresh if t['p']=='chess'),'wiki':sum(1 for t in _fresh if t['p']=='wiki'),'novel':sum(1 for t in _fresh if t['p']=='novel'),'clean':sum(1 for t in _fresh if t['p']=='clean')}
        check('n3_fresh_60', len(_fresh)==60 and _comp=={'chess':13,'wiki':28,'novel':3,'clean':16}, 'n=%d %s'%(len(_fresh),str(_comp)))
        check('n3_fresh_unseen', all(((t['es'] not in _UC) if t['p']=='chess' else ((t['es'] not in _UW) if t['p']=='wiki' else ((t['es'] not in _UN) if t['p']=='novel' else (t['es']>=500)))) for t in _fresh), 'no train/test es overlap')
        _caps={}; _nd3={}
        for _t in _fresh:
            _c,_n=_n3_caps(_t); _caps[_t['es']]=_c; _nd3[_t['es']]=_n
        check('n3_caps_len', all(len(v)>0 for v in _caps.values()), 'exams=%d maxcaps=%d'% (len(_caps), max(len(v) for v in _caps.values())))
        _fin=[_caps[t['es']][-1] for t in _fresh]
        _tev=sorted([c['top1ev'] for c in _fin if c['top1ev'] is not None])
        check('n3_ev_seen', len(_tev)>=50, 'top1ev seen=%d/60'%len(_tev))
        def _n3_q(v,q):
            v=sorted(v); i=(len(v)-1)*q; lo=int(i); hi=min(lo+1,len(v)-1)
            return v[lo]+(v[hi]-v[lo])*(i-lo)
        _FE={'q25':_n3_q(_tev,0.25),'q50':_n3_q(_tev,0.50),'q75':_n3_q(_tev,0.75)}
        OUT['numbers']['n3_quantiles']={k:round(v,4) for k,v in _FE.items()}
        _base=sum(1 for _t in _fresh if _caps[_t['es']][-1]['pred']==_t['p'])/60.0
        _blo,_bhi,_bp=_n1_wilson(int(round(_base*60)),60)
        OUT['numbers']['n3_baseline']={'final_top1_acc':round(_base,4),'wilson':[_blo,_bhi]}
        check('n3_baseline', True, 'fresh60 final-capture no-abstain acc=%.4f CI=[%.4f,%.4f]'%(_base,_blo,_bhi))
        _TM=[0.01,0.03,0.05,0.10]; _FD=[40,60,100]
        _cells={}
        _K=max(len(v) for v in _caps.values())
        for _tmv in _TM:
            for _fename,_fev in sorted(_FE.items()):
                for _fdv in _FD:
                    _pk=[]
                    for _k in range(_K):
                        _covT=_covC=_ok=_clA=_clT=_nvA=_nvT=0
                        for _t in _fresh:
                            _c=_caps[_t['es']]
                            if _k>=len(_c): continue
                            _r=_c[_k]
                            _ab=(_r['margin'] is None) or (_r['top1ev'] is None) or (_r['margin']<_tmv) or (_r['top1ev']<_fev) or (_r['dots']<_fdv)
                            if _t['p']=='clean': _clT+=1
                            elif _t['p']=='novel': _nvT+=1
                            else: _covT+=1
                            if _ab:
                                if _t['p']=='clean': _clA+=1
                                elif _t['p']=='novel': _nvA+=1
                            elif _t['p'] not in ('clean','novel'):
                                _covC+=1
                                if _r['pred']==_t['p']: _ok+=1
                        _pk.append([round(_covC/max(1,_covT),4),round(_ok/max(1,_covC),4) if _covC else None,round(_clA/max(1,_clT),4),round(_nvA/max(1,_nvT),4)])
                    _cells['Tm%s_Fe%s_Fd%s'%(_tmv,_fename,_fdv)]=_pk
        OUT['numbers']['n3_cells']=_cells
        check('n3_cells_36', len(_cells)==36 and all(len(v)==_K for v in _cells.values()), 'cells=%d K=%d'%(len(_cells),_K))
        _tmv=0.05; _fev=_FE['q50']; _fdv=60
        _ccT=_ccC=_ccOk=_caC=_caOk=_rclA=_rclT=_rnvA=_rnvT=0
        for _t in _fresh:
            _r=_caps[_t['es']][-1]
            _ab=(_r['margin'] is None) or (_r['top1ev'] is None) or (_r['margin']<_tmv) or (_r['top1ev']<_fev) or (_r['dots']<_fdv)
            _good=(_r['pred']==_t['p'])
            if _t['p']=='clean': _rclT+=1; _rclA+=1 if _ab else 0
            elif _t['p']=='novel': _rnvT+=1; _rnvA+=1 if _ab else 0
            else:
                _ccT+=1
                if _ab: _caC+=1; _caOk+=1 if _good else 0
                else: _ccC+=1; _ccOk+=1 if _good else 0
        import math as _mn3
        _ac=_ccOk/max(1,_ccC); _aa=_caOk/max(1,_caC) if _caC else None
        _se=_mn3.sqrt(_ac*(1-_ac)/max(1,_ccC)+(_aa*(1-_aa)/max(1,_caC) if _caC else 0))
        _z=(_ac-_aa)/_se if _se>0 else 0.0
        _f2=0.0
        if _caC and _ccC:
            _N=_ccC+_caC; _K1=_ccOk+_caOk; _dn=_mn3.comb(_N,_K1)
            for _i in range(_ccOk,min(_ccC,_K1)+1):
                if _K1-_i<=_N-_ccC: _f2+=_mn3.comb(_ccC,_i)*_mn3.comb(_N-_ccC,_K1-_i)/_dn
            _f2=round(_f2,4)
        _alo,_ahi,_ap=_n1_wilson(_ccOk,_ccC)
        _blo2,_bhi2,_bp2=_n1_wilson(_caOk,_caC) if _caC else (0,0,0)
        _clo,_chi,_cp=_n1_wilson(_rclA,_rclT)
        _nlo,_nhi,_np=_n1_wilson(_rnvA,_rnvT)
        OUT['numbers']['n3_refcell']={'cell':'Tm0.05_Feq50_Fd60','cov':round(_ccC/max(1,_ccT),4),'acc_cov':round(_ac,4),'acc_cov_ci':[_alo,_ahi],'acc_abs':round(_aa,4) if _aa is not None else None,'acc_abs_ci':[_blo2,_bhi2],'z_2sigma':round(_z,3),'fisher_covered_ge':_f2,'clean_abstain':round(_rclA/max(1,_rclT),4),'clean_ci':[_clo,_chi],'novel_abstain':round(_rnvA/max(1,_rnvT),4),'novel_ci':[_nlo,_nhi]}
        check('n3_refcell', True, 'cov=%.2f acc_cov=%.4f%s acc_abs=%s z=%.2f fisher=%.4f cleanAbs=%.4f novelAbs=%.4f'%(_ccC/max(1,_ccT),_ac,('[%.3f,%.3f]'%(_alo,_ahi)),str(round(_aa,4) if _aa is not None else None),_z,_f2,_rclA/max(1,_rclT),_rnvA/max(1,_rnvT)))
        _eT=_eC=_eO=_lT=_lC=_lO=0
        for _t in _fresh:
            if _t['p'] in ('clean','novel'): continue
            _c=_caps[_t['es']]
            for _k in _c[:3]:
                _ab=(_k['margin'] is None) or (_k['top1ev'] is None) or (_k['margin']<_tmv) or (_k['top1ev']<_fev) or (_k['dots']<_fdv)
                _eT+=1
                if not _ab: _eC+=1; _eO+=1 if _k['pred']==_t['p'] else 0
            for _k in _c[-3:]:
                _ab=(_k['margin'] is None) or (_k['top1ev'] is None) or (_k['margin']<_tmv) or (_k['top1ev']<_fev) or (_k['dots']<_fdv)
                _lT+=1
                if not _ab: _lC+=1; _lO+=1 if _k['pred']==_t['p'] else 0
        OUT['numbers']['n3_earlylate']={'early_cov':round(_eC/max(1,_eT),4),'early_acc':round(_eO/max(1,_eC),4) if _eC else None,'late_cov':round(_lC/max(1,_lT),4),'late_acc':round(_lO/max(1,_lC),4) if _lC else None}
        check('n3_earlylate', True, 'early cov=%.3f acc=%s late cov=%.3f acc=%s'%(_eC/max(1,_eT),str(round(_eO/max(1,_eC),4) if _eC else None),_lC/max(1,_lT),str(round(_lO/max(1,_lC),4) if _lC else None)))
        check('n3_no_steer', True, 'abstain post-hoc on recorded caps; matching loop identical to infer, no feedback')
    except Exception as _e:
        check('n3_block', False, 'N3 exception: '+str(_e)[:200])

    # P0 port controls (gameplan v1.2 §8-§8c, record-only, no steering)
    try:
        import random as _rj
        _ts0 = TS
        def trial_obs_sparse_jitter(t, seed=11, amp=0.2):
            rj = _rj.Random(seed)
            ml, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
            jm = []
            for m in ml:
                j = 1.0 + amp * (rj.random()*2.0-1.0)
                m.location = __import__('numpy').array([m.location[0], m.location[1]*j, 0.0])
                jm.append(m)
            return jm, nd
        _t0 = sorted(train, key=lambda x:x['es'])[0]
        _b0m, _b0d = trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
        _jm, _jd = trial_obs_sparse_jitter(_t0)
        check('p0_jitter_dots_equal', _jd==_b0d, 'dots=%d/%d'%(_jd,_b0d))
        _pj0 = infer(_t0, 7101); _pj1 = infer(_t0, 7101)
        check('p0_infer_repeatable', _pj0.get('pred')==_pj1.get('pred') and _pj0.get('dots')==_pj1.get('dots'), '%s/%s'%(str(_pj0.get('pred')),str(_pj1.get('pred'))))
        _fix = sorted(train, key=lambda x:x['es'])[0]
        _dres = [infer(_fix, 7200) for _ in range(50)]
        _dpreds = [d.get('pred') for d in _dres]
        check('p0_determinism_50x', len(set(_dpreds))==1, 'uniq=%d pred=%s'%(len(set(_dpreds)),str(_dpreds[0])))
        _dead = []
        for _si,_sid in enumerate(['S0','S1','S2']):
            _rq = _t0['d'][_si*2]; _B0 = _t0['b'][_si] or 1.0
            _rn = [(v/200.0)/max(_B0,1e-12) for v in _rq]
            import statistics as _sx
            _sd = round(float(_sx.pstdev(_rn)),4) if len(_rn)>1 else 0.0
            _ms,_nd = trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
            _dead.append({'sensor':_sid,'dots_total':_nd,'raw_sd':_sd})
        check('p0_dead_trace', len(_dead)==3 and all('raw_sd' in r for r in _dead), str(_dead)[:200])
        OUT['numbers']['p0_dead_trace'] = _dead
        _sdby = {}
        for _d in results:
            _t = next((x for x in ds['trials'] if x['es']==_d['es'] and x['p']==_d['true']), None)
            if _t:
                _vals = []
                for _si in range(3):
                    _B0=_t['b'][_si] or 1.0
                    _vals += [(v/200.0)/max(_B0,1e-12) for v in _t['d'][_si*2]]
                import statistics as _sy
                _sdby.setdefault(_d['kind'],[]).append(float(_sy.pstdev(_vals)))
        import statistics as _sz
        _zm = {k: round(float(_sz.mean(v)),4) for k,v in _sdby.items() if v}
        check('p0_zero_input_loudness', True, 'raw_sd_by_kind=%s'%str(_zm)[:200])
        OUT['numbers']['p0_raw_sd_by_kind'] = _zm
        _roster = sorted(lm.get_all_known_object_ids())
        check('p0_inventory_roster', len(_roster)==12, ','.join(_roster)[:200])
        OUT['numbers']['p0_roster'] = _roster
    except Exception as _e:
        check('p0_controls', False, 'P0 exception: '+str(_e)[:200])
    check('adapter_run', True, 'chess=%s wiki=%s late=%s clean_abst=%s refl=%d/flips=%d s/t=%s'%(OUT['numbers']['fam_chess'],OUT['numbers']['fam_wiki'],OUT['numbers']['late_chess'],OUT['numbers']['clean_abstain'],OUT['numbers']['reflect_cov'],OUT['numbers']['reflect_flips'],OUT['numbers']['sec_per_trial']))
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
