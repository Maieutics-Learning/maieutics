// u71-2m-full-envcheck.js — FULL F0 env check (feasibility gate, no training).
// RUN (execute_js, fs in scope): (0,eval)(await fs.readTextFile("src/evidence/u71/u71-2m-full-envcheck.js"));
//   const rep = await globalThis.u71FullEnvCheck(fs, (m)=>console.log(m));
globalThis.u71FullEnvCheck = async function(fs, log){
  const L=(m)=>{ if(log) log(m); };
  const out={checks:[], files:{}};
  const has = (name)=>{
    try{ const v = (0,eval)("typeof "+name); out.checks.push(name+"="+v); return v!=="undefined"; }
    catch(e){ out.checks.push(name+"=threw"); return false; }
  };
  const noPython = !has("python") && !has("pyodide") && !has("Pyodide") && !has("loadPyodide");
  const noHabitat = !has("habitat") && !has("HabitatSim") && !has("habitat_sim");
  const noYCB = !has("YCB") && !has("ycb_objects");
  out.noPython=noPython; out.noHabitat=noHabitat; out.noYCB=noYCB;
  try{
    const st = await fs.stat("scratch/monty-main.zip");
    out.files.zipBytes = st.bytes;
    const head = await fs.readRange("scratch/monty-main.zip", 0, 4);
    const magic = String.fromCharCode(head[0],head[1]);
    out.files.magic = magic;
    out.files.zipOk = (magic==="PK");
    L("zip bytes="+st.bytes+" magic="+magic);
  }catch(e){ out.files.zipErr = String((e&&e.message)||e).slice(0,160); out.files.zipOk=false; }
  // WebGPU/GPU presence (informational only — full Monty needs Python regardless)
  try{ out.gpu = (typeof navigator!=="undefined" && navigator.gpu) ? "webgpu-present" : "no-webgpu"; }
  catch(e){ out.gpu="unknown"; }
  out.checks.push("gpu="+out.gpu);
  const envHere = !(noPython&&noHabitat&&noYCB) ? "UNEXPECTED" : "NO";
  out.envVerdict = (out.files.zipOk && envHere==="NO") ? "NO" : (envHere==="UNEXPECTED"?"RE-SCOPE":"NO-ZIP");
  out.reason = "in-harness JS worker+browser has no Python/Habitat/YCB; tbp.monty (145MB Python+Habitat repo) cannot import or run here. Pool Kaggle GPU lane is the licensed fallback path (separate order, spends quota).";
  L("F0 env verdict: "+out.envVerdict+" (noPython="+noPython+" noHabitat="+noHabitat+" noYCB="+noYCB+" zipOk="+out.files.zipOk+")");
  return out;
};
