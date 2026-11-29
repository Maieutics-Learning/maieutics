// u71-2m-full-wave.js — FULL v1.1 wave runner (v1.1 EXACT, countersigned 2026-11-28).
// Eval-only calls into FROZEN v1.0 stub + u71 oracle. Any stub edit = HALT + new version (T14b).
// RUN (execute_js, single concatenated eval — filed bug-class (a)):
//   let src=""; for (const f of ["src/evidence/u71/u71-generator.js","src/evidence/u71/u71-oracle.js","src/evidence/u71/u71-2m-full-envcheck.js","src/evidence/u71/u71-2m-full-stub.js","src/evidence/u71/u71-2m-full-wave.js"]) src+=await fs.readTextFile(f)+"\n";
//   (0,eval)(src); const rep = await globalThis.runFullWave(fs, (m)=>console.log(m), {mode:"presmoke"});
function u71FullShuffle(seed, T){
  const order=[...Array(T).keys()];
  const rng=u71Mulberry32(73000+seed); // filed TRUE convention
  for(let i=order.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); const t=order[i]; order[i]=order[j]; order[j]=t; }
  return order;
}
function u71FullShuffledArch(arch, seed){
  const T=arch.ctx.length, order=u71FullShuffle(seed,T);
  const perm=o=>order.map(i=>o[i]);
  const swSet=new Set(arch.switches);
  const movedSw=order.map((orig,p)=>swSet.has(orig)?p:-1).filter(p=>p>=0).sort((a,b)=>a-b);
  return { seed:arch.seed, T, ctx:perm(arch.ctx), dwellAge:perm(arch.dwellAge), mask:perm(arch.mask),
    cue:perm(arch.cue), act:perm(arch.act), rew:perm(arch.rew),
    rhoIdx: arch.rhoIdx?perm(arch.rhoIdx):undefined, switches:movedSw,
    blockCount:arch.blockCount, archiveHash:arch.archiveHash, shuffledFrom:arch.seed, shuffleSeed:seed };
}
// v1.1 extended loop: mirrors frozen u71FullLoop EXACTLY (same evidence, same order) + winner-share scoring.
function u71FullLoopV11(arch, P){
  P=P||{}; const dwell=P.dwell||25;
  const fine=new EvidenceGraphLM("fine",3.0,false), coarse=new EvidenceGraphLM("coarse",1.5,true);
  const T=arch.ctx.length;
  const trace=[]; let agree=0, motorN=0, prev=0;
  const calBins=Array.from({length:10},()=>[0,0,0]);
  const calTrace=[]; let confSum=0, fa=0;
  const grace=new Set();
  for(const s of arch.switches) for(let t=s;t<Math.min(T,s+10);t++) grace.add(t);
  const pTrueTrace=[];
  for(let t=0;t<T;t++){
    const ageBin=Math.min(Math.max(arch.dwellAge[t]|0,0),25);
    const cue=arch.cue[t], cq=(cue===-1)?2:cue;
    const feat={ ageBin, cq, obsCode:cq*8+arch.mask[t]*4+arch.rew[t]*2+arch.act[t],
      mask:arch.mask[t], rew:arch.rew[t], act:arch.act[t] };
    const switched=(arch.switches.indexOf(t)>=0)?1:0;
    const prevAge=t===0?ageBin:Math.min(Math.max(arch.dwellAge[t-1]|0,0),25);
    const disp={ dAge:ageBin-prevAge, switched };
    const evF=[fine.evidence(0,feat,disp), fine.evidence(1,feat,disp)];
    const evC=[coarse.evidence(0,feat,disp), coarse.evidence(1,feat,disp)];
    const hF=evF[1].total>evF[0].total?1:(evF[0].total>evF[1].total?0:prev);
    const hC=evC[1].total>evC[0].total?1:(evC[0].total>evC[1].total?0:prev);
    let final, how;
    if(hF===hC){ final=hF; how="agree"; agree++; }
    else{
      const eF=hF===0?evF[0]:evF[1], eC=hC===0?evC[0]:evC[1];
      const fEdge=eF.edgeHit>0, cEdge=eC.edgeHit>0;
      if(fEdge&&!cEdge){ final=hF; how="fine-edge"; }
      else if(cEdge&&!fEdge){ final=hC; how="coarse-edge"; }
      else{ final=(eF.total>=eC.total)?hF:hC; how="higher-ev"; }
    }
    const eW=final===0?evF[0]:evF[1], eL=final===0?evF[1]:evF[0];
    const denom=eW.total+eL.total;
    const conf=denom===0?0.5:eW.total/denom;
    const hit=final===arch.ctx[t]?1:0;
    const b=Math.min(9,Math.floor(conf*10));
    calBins[b][0]++; if(hit) calBins[b][1]++; calBins[b][2]+=conf; confSum+=conf;
    calTrace.push([+conf.toFixed(4),hit]);
    pTrueTrace.push(hit?conf:1-conf);
    if(!grace.has(t)&&(1-(hit?conf:1-conf))>=0.75) fa++;
    const margin=denom===0?0:Math.abs(evF[1].total-evF[0].total)/denom;
    const sense=(margin<0.25)?1:0;
    if(sense) motorN++;
    trace.push({t, guess:final, hit, hF, hC, how, sense, margin:+margin.toFixed(4)});
    prev=final;
    fine.update(arch.ctx[t],feat,disp); coarse.update(arch.ctx[t],feat,disp);
  }
  const delays=[];
  for(const s of arch.switches){ let d=null;
    for(let t=s;t<Math.min(T,s+dwell);t++) if(pTrueTrace[t]>=0.75){ d=t-s; break; }
    delays.push(d); }
  const ftd=delays.filter(d=>d===null).length;
  const det=delays.filter(d=>d!==null).sort((a,b)=>a-b);
  let ece=0,mce=0;
  const calBinsOut=calBins.map(([n,k,cs])=>{
    if(!n) return [0,0,0];
    const acc=k/n, mc=cs/n, d=Math.abs(acc-mc);
    ece+=n*d; if(d>mce)mce=d;
    return [n,+acc.toFixed(4),+mc.toFixed(4)];
  });
  let hit=0; for(const r of trace) hit+=r.hit;
  return { fine, coarse, trace, calBins:calBinsOut, calTrace,
    ctxAcc:+(hit/T).toFixed(4), agreeRate:+(agree/T).toFixed(4), motorRate:+(motorN/T).toFixed(4),
    ece:+(ece/T).toFixed(6), mce:+mce.toFixed(6), meanConf:+(confSum/T).toFixed(4),
    detDelayMedian:det.length?det[Math.floor(det.length/2)]:null, ftd, nSwitches:arch.switches.length,
    faPer100:+((fa/T)*100).toFixed(3),
    fineNodes:fine.nodes[0].size+fine.nodes[1].size, coarseNodes:coarse.nodes[0].size+coarse.nodes[1].size,
    fineHash:fine.graphHash(), coarseHash:coarse.graphHash() };
}
globalThis.runFullWave = async function(fs, log, opts){
  opts=opts||{}; const mode=opts.mode||"presmoke";
  const L=(m)=>{ if(log) log(m); };
  const gates=[];
  // T13 retained (fast subset: env + archive hashes)
  const env = await globalThis.u71FullEnvCheck(fs, null);
  if(env.envVerdict!=="NO") return {verdict:"HALT", gates:["T13a re-FAIL "+env.envVerdict]};
  gates.push("T13a retained PASS (env NO)");
  if(u71Archive(0,{}).archiveHash!=="c9b88b24"||u71Archive(20,{}).archiveHash!=="bd8edb27")
    return {verdict:"HALT", gates:gates.concat(["T13b re-FAIL archive hash"])};
  gates.push("T13b retained PASS (s0/s20 hashes filed)");
  // T14b stub frozen: s0/s20 re-run == filed smoke values EXACTLY
  const r0=u71FullLoop(u71Archive(0,{})), r20=u71FullLoop(u71Archive(20,{}));
  if(r0.ctxAcc!==0.8133||r20.ctxAcc!==0.6633)
    return {verdict:"HALT", gates:gates.concat(["T14b FAIL stub drift s0="+r0.ctxAcc+" s20="+r20.ctxAcc])};
  gates.push("T14b PASS (stub frozen: s0 0.8133 / s20 0.6633 exact)");
  // T14d shuffle validity on s0
  const ord=u71FullShuffle(0,300), sorted=[...ord].sort((a,b)=>a-b);
  for(let i=0;i<300;i++) if(sorted[i]!==i) return {verdict:"HALT", gates:gates.concat(["T14d FAIL not a permutation"])};
  gates.push("T14d PASS (shuffle is a permutation; displacement recomputed on shuffled order)");
  // v11-loop == stub-loop identity on s0 (guards the scoring copy)
  const v0=u71FullLoopV11(u71Archive(0,{}),{});
  if(v0.ctxAcc!==r0.ctxAcc||v0.agreeRate!==r0.agreeRate||v0.motorRate!==r0.motorRate||v0.fineHash!==r0.fine.graphHash())
    return {verdict:"HALT", gates:gates.concat(["T14b FAIL v11-loop != stub-loop"])};
  gates.push("T14b-2 PASS (v11 extended loop identical to frozen stub on s0)");
  // T14c retention on the s0 v11 run
  if(v0.trace.length!==300||v0.calTrace.length!==300)
    return {verdict:"HALT", gates:gates.concat(["T14c FAIL trace len"])};
  gates.push("T14c PASS (traces 300, graphs+hashes present)");
  // determinism double: s1 twice identical
  const d1a=u71FullLoopV11(u71Archive(1,{}),{}), d1b=u71FullLoopV11(u71Archive(1,{}),{});
  if(d1a.ctxAcc!==d1b.ctxAcc||d1a.fineHash!==d1b.fineHash)
    return {verdict:"HALT", gates:gates.concat(["T14 deter FAIL"])};
  gates.push("T14-deter PASS (s1 double identical)");
  // T14a unfamiliar oracle exists
  const unfamOracle=[];
  for(let k=0;k<20;k++){
    const ua=u71Archive(2000+k,{dwell:12});
    if(ua.ctx.length!==300) return {verdict:"HALT", gates:gates.concat(["T14a FAIL unfam T len s="+(2000+k)])};
    const o=u71RunSeed(ua,{dwell:12});
    unfamOracle.push(o);
  }
  gates.push("T14a PASS (20-row unfamiliar oracle, dwell-12, T=300)");
  if(mode==="presmoke") return {verdict:"SMOKE-PASS", gates,
    unfamOracleCtx:+(unfamOracle.reduce((x,r)=>x+r.ctxAcc,0)/20).toFixed(4)};
  // WAVE
  const seeds=opts.seeds||[...Array(20).keys()];
  const rows=[];
  for(const s of seeds){
    const arch=u71Archive(s,{}), archH=u71Archive(s+20,{});
    const archU=u71Archive(2000+s,{dwell:12});
    const sh=u71FullShuffledArch(arch,s), shH=u71FullShuffledArch(archH,s+20), shU=u71FullShuffledArch(archU,2000+s);
    const runs=[
      ["train-clean",arch,{}],["train-shuffled",sh,{}],
      ["held-clean",archH,{}],["held-shuffled",shH,{}],
      ["unfam-clean",archU,{dwell:12}],["unfam-shuffled",shU,{dwell:12}],
    ];
    for(const [kind,a,P] of runs){
      const r=u71FullLoopV11(a,P);
      if(r.trace.length!==a.ctx.length) return {verdict:"HALT", gates:gates.concat(["T14c FAIL len "+s+" "+kind])};
      rows.push({arm:"FULL",seed:s,evalKind:kind,archSeed:a.seed,shuffled:kind.indexOf("shuffled")>=0?1:0,
        archiveHash:a.archiveHash,ctxAcc:r.ctxAcc,agreeRate:r.agreeRate,motorRate:r.motorRate,
        ece:r.ece,mce:r.mce,meanConf:r.meanConf,detDelayMedian:r.detDelayMedian,ftd:r.ftd,
        nSwitches:r.nSwitches,faPer100:r.faPer100,fineNodes:r.fineNodes,coarseNodes:r.coarseNodes,
        fineHash:r.fineHash,coarseHash:r.coarseHash});
    }
    L("FULL s="+s+" done tc="+rows[rows.length-6].ctxAcc+" ts="+rows[rows.length-5].ctxAcc);
    if(opts.outPath) await fs.writeTextFile(opts.outPath, JSON.stringify({spec:"u71-2m-full-prereg-proposal-v1.1",version:"1.1",seedsDone:seeds.slice(0,seeds.indexOf(s)+1),unfamOracle,rows}));
  }
  gates.push("T14c PASS (all traces full-length, graphs+hashes filed)");
  return {verdict:"WAVE-COMPLETE", gates, rows, unfamOracle:unfamOracle.map(o=>({seed:o.seed,archiveHash:o.archiveHash,ctxAcc:o.ctxAcc,ece:o.ece,detDelays:o.detDelays,censored:o.censored,fa10:o.faPer100_g10}))};
};
