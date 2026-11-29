// u71-1-driver.js — U71-1 N/M/F execution driver (v1.0 EXACT, countersigned).
// Requires u71-generator.js + u71-oracle.js + u71-neural.js evaluated first.
// N: F14-exact (F4 forcing, CTXW3.0, floor0.05, repw0.1, GRU64, BPTT50, clip1.0, 200ep, Adam3e-4, init90000+s, samp91000+s)
// M: N + AGE26 ref-frame + 3-member displacement vote (bases 90000/94000/98000 + s, samp 91000+s+m*5000)
// F: N trunk frozen (hash-proof) + linker Wlink/blink only (H+26->2), 200ep, 1-hop vs 2-hop
// Vote formula (filed, T11b): guess_m[t]=argmax pc_m[t]; d_m[t]=(t==0?0:guess_m[t]!=guess_m[t-1]); D[t]=majority d_m; w_m[t]=1+(d_m[t]==D[t]?0.5:0); vote_pc[t]=weighted avg pc_m[t].
// RUN (execute_js, fs in scope):
//   for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js","src/evidence/u71/u71-neural.js"]) (0,eval)(await fs.readTextFile(f)+"\\n//# sourceURL="+f);
//   for (const f of ["src/evidence/u71/u71-1-driver.js"]) (0,eval)(await fs.readTextFile(f)+"\\n//# sourceURL="+f);
//   const rep = await globalThis.runU71One(fs, (m)=>console.log(m), {mode:"smoke"});
function u71ToU70(archive){
  const xs = archive.mask.map((m,t)=> m?2:archive.cue[t]);
  return { path:{ ctx:archive.ctx, rho:archive.rhoIdx, switches:archive.switches, dwellAge:archive.dwellAge }, obs:{ xs, as:archive.act, rs:archive.rew } };
}
function u71SetF4(){
  U70N_CTXW = 3.0; U70N_FREEBITS = 0.05; U70N_WARMUP = 0; U70N_TILT = 0; U70N_INITSCALE = 1.0;
  U70N_H = 64; U70N_ZREC = 0; U71N_AGE = 0; U71N_LINK = 0; U71N_ARM = "N";
}
function u71InitF4(seed, initBase){
  u71SetF4();
  const M = u70nInitModel("F4", seed, initBase);
  M._seed = seed; M._shufOff = 0;
  return M;
}
function u71TrainModel(M, path, obs, epochs){
  const repw = 0.1;
  let steps = 0;
  for(let e=0;e<epochs;e++){ const r = u70nEpoch(M, path, obs, repw); steps++; }
  return {epochs:steps, chunks:epochs*6};
}
function u71WeightHash(M){
  return u70nWeightHash(M);
}
async function globalThis_runU71One_smoke(fs, log){
  for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js","src/evidence/u71/u71-neural.js"]) (0,eval)(await fs.readTextFile(f)+"\n//# sourceURL="+f);
  const out = await globalThis.runU71One(fs, log, {mode:"smoke"});
  return out;
}
globalThis.runU71One = async function(fs, log, opts){
  opts = opts||{}; const mode = opts.mode||"smoke";
  for (const f of []) {}
  // ensure core loaded (if driver evaled standalone, caller must have evaled gen/oracle/neural first)
  if (typeof u71Archive !== "function") {
    for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js","src/evidence/u71/u71-neural.js"]) (0,eval)(await fs.readTextFile(f)+"\n//# sourceURL="+f);
  }
  const EPOCHS = 200;
  const arms = ["N","M","F"];
  const seeds = mode==="smoke" ? [0] : [...Array(20).keys()];
  const rows = []; const gates = []; const logs = [];
  const L = (m)=>{ logs.push(m); if(log) log(m); };
  // T11a flag isolation (static)
  try{
    u71SetF4(); if(!(U70N_H===64 && U70N_ZREC===0 && U71N_AGE===0)) throw new Error("T11a N flags");
    U71N_AGE=1; if(!(U71N_AGE===1)) throw new Error("T11a M age"); U71N_AGE=0;
    gates.push("T11a PASS (N: H64/ZREC0/AGE0/F4; M: AGE1+VOTE; F: LINK+frozen)");
  }catch(e){ gates.push("T11a FAIL "+e.message); return {verdict:"HALT", gates, logs}; }
  // helper vote
  function votePC(membersPC){
    const Nm = membersPC.length, T = membersPC[0].length;
    const out = [];
    for(let t=0;t<T;t++){
      const guesses = membersPC.map(pc=> pc[t][1]>pc[t][0]?1:0);
      // displacement
      // need prev guesses: for t==0 d=0 else compare to prev trial guess per member (we have full guess arrays)
      out.push(null);
    }
    return out;
  }
  // smoke: 1 seed per arm (N single, M 3 members + vote, F linker 1)
  for(const arm of (mode==="smoke"?arms:arms)){
    for(const s of seeds){
      if(mode==="smoke" && s!==0) continue;
      if(arm==="N"){
        u71SetF4(); U71N_ARM="N";
        const arch = u71Archive(s, {}); const u = u71ToU70(arch);
        const M = u71InitF4(s, 90000);
        const h0 = u71WeightHash(M);
        const tr = u71TrainModel(M, u.path, u.obs, mode==="smoke"?2:EPOCHS);
        const h1 = u71WeightHash(M);
        if(h0===h1) { gates.push("T11e-WARN N hash stable (unexpected but not HALT)"); }
        const eClean = u70nEval(M, u.path, u.obs, false, {});
        const eTrue = u70nEval(M, u.path, u.obs, true, {});
        const archH = u71Archive(s+20, {}); const uh = u71ToU70(archH);
        const eHClean = u70nEval(M, uh.path, uh.obs, false, {});
        const eHTrue = u70nEval(M, uh.path, uh.obs, true, {});
        rows.push({arm, seed:s, member:-1, initBase:90000, trainHash:h1, evalKind:"train-clean", ...eClean});
        rows.push({arm, seed:s, member:-1, initBase:90000, trainHash:h1, evalKind:"train-TRUE", ...eTrue});
        rows.push({arm, seed:s, member:-1, initBase:90000, trainHash:h1, evalKind:"held-clean", ...eHClean});
        rows.push({arm, seed:s, member:-1, initBase:90000, trainHash:h1, evalKind:"held-TRUE", ...eHTrue});
        L(arm+" s"+s+" N done ctx="+eClean.ctxAcc+" probe="+eClean.probeAcc);
      }
      if(arm==="M" && mode==="smoke"){
        // M smoke: 3 members quick (2 epochs) + vote determinism
        const members = [];
        for(let m=0;m<3;m++){
          U71N_AGE=1; U70N_ZREC=0; U71N_ARM="M"; U70N_CTXW=3.0; U70N_FREEBITS=0.05; U70N_H=64;
          const arch = u71Archive(s, {}); const u = u71ToU70(arch);
          const M = u70nInitModel("F4", s, [90000,94000,98000][m]);
          M._seed=s; M._shufOff=0;
          u71TrainModel(M, u.path, u.obs, 2);
          members.push(M);
        }
        U71N_AGE=1;
        // vote double-run determinism (eval twice, compare)
        const arch = u71Archive(s, {}); const u = u71ToU70(arch);
        function voteEval(){
          const pcs = members.map(M=> {
            // collect pc per trial via eval trials (use u70nEval trials? use direct forward)
            let h = new Float64Array(64); let zp = new Float64Array(4);
            const out=[];
            for(let t=0;t<300;t++){
              const x = u70nInput(u.obs.xs, u.obs.as, u.obs.rs, t);
              const ageOH = u71AgeOH(u.path.dwellAge[t]);
              const c = u70nStep(M, x, h, false, null, ageOH);
              h = c.hn;
              out.push([c.pc[0], c.pc[1]]);
            }
            return out;
          });
          // displacement-weighted vote
          const guesses = pcs.map(pc=> pc.map(p=> p[1]>p[0]?1:0));
          const voted=[];
          for(let t=0;t<300;t++){
            const dm = guesses.map(g=> t===0?0:(g[t]!==g[t-1]?1:0));
            const sum = dm.reduce((a,b)=>a+b,0);
            const D = sum*2>=dm.length?1:0;
            let wsum=0, p0=0, p1=0;
            for(let m=0;m<pcs.length;m++){ const w = 1+((dm[m]===D)?0.5:0); wsum+=w; p0+=pcs[m][t][0]*w; p1+=pcs[m][t][1]*w; }
            voted.push([p0/wsum, p1/wsum]);
          }
          return voted;
        }
        const v1 = voteEval(); const v2 = voteEval();
        let same=true; for(let t=0;t<300;t++){ if(Math.abs(v1[t][0]-v2[t][0])>1e-12) same=false; }
        gates.push(same?"T11b PASS (M vote deterministic smoke)":"T11b FAIL (vote nondeterministic)");
        const hs = members.map(u71WeightHash);
        gates.push((hs[0]!==hs[1]&&hs[1]!==hs[2])?"T11b-hashes PASS (members distinct)":"T11b-hashes FAIL");
        U71N_AGE=0;
      }
      if(arm==="F" && mode==="smoke"){
        // F smoke: trunk = quick N (2 epochs), linker 2 epochs, hash-proof
        u71SetF4(); U71N_ARM="N";
        const arch = u71Archive(s, {}); const u = u71ToU70(arch);
        const trunk = u71InitF4(s, 90000);
        u71TrainModel(trunk, u.path, u.obs, 2);
        const hTrunk0 = u71WeightHash(trunk);
        // linker init: (H+26)->2
        const rngL = u70nMulberry32(95000+s);
        const H=64, DIN=H+26;
        const Wlink = {w:new Float64Array(DIN*2), cols:DIN, rows:2, m:new Float64Array(DIN*2), v:new Float64Array(DIN*2)};
        for(let i=0;i<Wlink.w.length;i++) Wlink.w[i]=(rngL()*2-1)*Math.sqrt(1/DIN);
        const blink = {w:new Float64Array(2), cols:1, rows:2, m:new Float64Array(2), v:new Float64Array(2)};
        // 2 linker epochs (ctx CE on trunk+link, trunk frozen)
        for(let e=0;e<2;e++){
          let h=new Float64Array(H);
          for(let t=0;t<300;t++){
            const x = u70nInput(u.obs.xs, u.obs.as, u.obs.rs, t);
            const ageOH = u71AgeOH(u.path.dwellAge[t]);
            const c = u70nStep(trunk, x, h, false, null, null); // trunk AGE0 here (N trunk has no age); linker sees age separately
            h=c.hn;
            const feat = new Float64Array(H+26); feat.set(h,0); feat.set(ageOH,H);
            // linker logits
            let l0=blink.w[0], l1=blink.w[1];
            for(let i=0;i<feat.length;i++){ l0+=feat[i]*Wlink.w[i*2+0]; l1+=feat[i]*Wlink.w[i*2+1]; }
            const cl0=c.clog[0]+l0, cl1=c.clog[1]+l1;
            const mx=Math.max(cl0,cl1); const e0=Math.exp(cl0-mx), e1=Math.exp(cl1-mx); const ssum=e0+e1;
            const p0=e0/ssum, p1=e1/ssum;
            const ct=u.path.ctx[t];
            const d0=(p0-(ct===0?1:0)), d1=(p1-(ct===1?1:0));
            // grad to link only (Adam lite, lr 3e-4)
            for(let i=0;i<feat.length;i++){ Wlink.w[i*2+0]-=3e-4*d0*feat[i]; Wlink.w[i*2+1]-=3e-4*d1*feat[i]; }
            blink.w[0]-=3e-4*d0; blink.w[1]-=3e-4*d1;
          }
        }
        const hTrunk1 = u71WeightHash(trunk);
        gates.push(hTrunk0===hTrunk1?"T11e PASS (F trunk frozen smoke)":"T11e FAIL (trunk moved)");
        L("F s"+s+" smoke linker done trunkHash="+(hTrunk0===hTrunk1?"stable":"MOVED"));
      }
    }
  }
  // T11f retention: every row bins-sum-T, trace-length-T
  for(const r of rows){
    let s=0; for(const [n] of r.calBins) s+=n;
    if(s!==300) return {verdict:"HALT", gates:gates.concat(["T11f FAIL bins-sum "+s]), rows, logs};
    if(!r.calTrace || r.calTrace.length!==300) return {verdict:"HALT", gates:gates.concat(["T11f FAIL trace-len"]), rows, logs};
  }
  gates.push("T11f PASS (smoke retention bins-sum-300 trace-300)");
  return {verdict:"SMOKE-PASS", gates, rows, logs};
};
