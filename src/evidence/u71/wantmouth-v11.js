// U71-WANTMOUTH v1.1 backbone writer/poller (filed AFTER spec v1.1; local stub only, 0 GPU)
// Counter-signed exact v1.1 build (owner "lets try and build it" 2026-11-30).
// ids/vectors/floats only in path; hook receipt + JSON after, never input.
export const SEP = 0.585492437115307;
export function Lof(m){ if(m < 0.05*SEP) return 0; return 2; }
export function mulberry32(seed){ let a=seed>>>0; return function(){ a|=0; a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }
export function gauss(rng){ let u=0,v=0; while(u===0)u=rng(); while(v===0)v=rng(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
export function wantmouthWrite11(ev8, hash_ok, feelCtx, mem, snapshot){
  const order=[...Array(8).keys()].sort((a,b)=>ev8[a]-ev8[b]);
  const t1=order[0], t2=order[1];
  const margin=ev8[t2]-ev8[t1];
  const gap=margin/feelCtx.maxMargin;
  const matches=ev8.filter(v=> v < ev8[t1]+0.10).length;
  // ent via softmax(-ev)
  const m=Math.min(...ev8);
  const ex=ev8.map(v=>Math.exp(-(v-m)*8));
  const s=ex.reduce((a,b)=>a+b,0);
  let ent=0; for(const e of ex){ const p=e/s; if(p>0) ent-=p*Math.log(p); }
  const C=(gap>=0.05 && gap<=0.20 && ent>=1.5)?1:0;
  const still=margin < SEP;
  const M=(still && matches>=2)?1:0;
  const zeroEv=ev8.every(v=>Math.abs(v)<1e-9);
  const H=((hash_ok===false)||zeroEv)?1:0;
  const WANT=(C===1&&M===1&&H===0)?1:0;
  if(H===1 || WANT===0){
    if(hash_ok===false){ mem.ch=0; mem.id=-1; mem.L=0; mem.margin=margin; mem.gap=gap; mem.matches=matches; mem.err=margin; mem.rev=true; mem.C=C; mem.M=M; mem.H=H; }
    else { mem.ch=0; mem.id=-1; mem.L=0; mem.margin=margin; mem.gap=gap; mem.matches=matches; mem.err=margin; mem.rev=false; mem.C=C; mem.M=M; mem.H=H; }
  } else {
    const L=Lof(margin);
    mem.ch=0; mem.id=t1; mem.L=L; mem.margin=margin; mem.gap=gap; mem.matches=matches; mem.err=margin; mem.rev=false; mem.C=C; mem.M=M; mem.H=H;
  }
  // hand reservation: decode only, HALT on commit/exec (zero exec in v1.1)
  return {C,M,H,WANT,margin,gap,matches,ent};
}
export function wantmouthPoll11(mem, hook){
  // direct mem read, no file/JSON read
  hook.push("FRAG-READ ch="+mem.ch+" id="+mem.id+" L="+mem.L+" C="+mem.C+" M="+mem.M+" H="+mem.H);
  return {ch:mem.ch,id:mem.id,L:mem.L,margin:mem.margin,gap:mem.gap};
}
export function handReserveDecode(mem){
  if(mem.ch===1){ return {reserved:true, executed:false, halt:true}; }
  return {reserved:true, executed:false, halt:false};
}
