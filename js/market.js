/* 가상의 시장: 섹터별 한 달 수익률. 이 세계만의 흐름 */
const AS=[['cma','예금','#e6e8eb','원금 보장, 연 3.5%'],['it','정보기술','#ff6a3d','반도체, 소프트웨어 / 변동 큼'],['comm','커뮤니케이션 서비스','#ff8a5c','플랫폼, 게임, 미디어'],['disc','경기소비재','#ffa37f','자동차, 유통 / 경기에 민감'],['stap','필수소비재','#ffc2a8','식품, 생활용품 / 방어적'],['hlth','헬스케어','#ffd9c7','제약, 바이오, 의료기기'],['fin','금융','#16181f','은행, 보험 / 금리 오르면 유리'],['indu','산업재','#3b3f47','기계, 조선, 운송 / 경기에 민감'],['mat','소재','#6b7078','화학, 2차전지 소재, 철강'],['enr','에너지','#8a8f98','석유, 가스 / 유가와 함께'],['util','유틸리티','#a3a8b0','전력, 가스 / 안정적'],['spx','미국 S&P500','#b8461f','미국 대표 500개 기업'],['bond','채권','#b9bdc4','금리 내리면 상승'],['gold','금','#d8dbe0','위기에 강함']];
const SN=k=>AS.find(x=>x[0]===k)[1],SC=k=>AS.find(x=>x[0]===k)[2];
const STK=['it','comm','disc','stap','hlth','fin','indu','mat','enr','util','spx'],USS=STK,SECT=STK.slice(0,10);
const H0=()=>Object.fromEntries(AS.map(([k])=>[k,0]));
const acc=s=>AS.reduce((t,[k])=>t+s.h[k],0);
const stk=s=>STK.reduce((t,k)=>t+s.h[k],0);
const MKS=['free','health','rel','dF','dH','dR'];const FX=(f,x)=>{const b=MKS.map(k=>x[k]);f(x);MKS.forEach((k,j)=>{x[k]+=.5*(x[k]-b[j])})};
const later=(s,y,m,k,c)=>s.later.push({at:y*12+m,k,c});
const wts=s=>{const A=acc(s);return AS.map(([k])=>A>0?s.h[k]/A*100:0)};
const drift=s=>{const A=acc(s);if(A<50)return 0;return Math.round(Math.max(...AS.map(([k])=>Math.abs(s.h[k]/A*100-s.alloc[k]))))};
const driftK=s=>{const A=acc(s);return AS.map(([k])=>[k,s.h[k]/A*100-s.alloc[k]]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1]))[0][0]};
const divAmt=s=>Math.max(5,Math.round(stk(s)*.02));
const PAR={it:[.009,1.25,.045],comm:[.007,1.1,.04],disc:[.007,1.15,.035],stap:[.005,.6,.022],hlth:[.006,.7,.035],fin:[.006,1.05,.03],indu:[.006,1,.03],mat:[.005,1.05,.035],enr:[.005,.85,.055],util:[.0045,.5,.022],spx:[.0065,1,0],bond:[.003,0,.009],gold:[.003,0,.028],cma:[.035/12,0,0]};
const T0=2027*12+2,T1=2033*12+2;
const rngOf=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pickW=(R,L)=>{const tot=L.reduce((a,x)=>a+x[1],0);let r=R()*tot;for(const x of L){r-=x[1];if(r<=0)return x[0]}return L[L.length-1][0]};
const EQ=k=>STK.includes(k);
/* 이벤트 정의: eff = 보통 크기일 때 자산별 총 변동, mo = 몇 달에 걸쳐, dir = 대상 자산 방향 */
const EVD={
 rate_up:{n:'기준금리 인상',kind:'macro',w:10,mags:[['0.25%p',.5,40],['0.5%p',1,45],['0.75%p',1.6,15]],mo:1,eff:{bond:-.03,reit:-.05,util:-.03,it:-.04,comm:-.03,disc:-.02,fin:.03,spx:-.02,kospi:-.02,gold:-.01},K:['bond'],dir:-1,buy:'bond',hd:m=>`한국은행, 기준금리 ${m} 인상`,ln:m=>[`한국은행이 기준금리를 ${m} 올렸어요.`,'채권 가격과 성장주가 흔들려요.']},
 rate_dn:{n:'기준금리 인하',kind:'macro',w:9,mags:[['0.25%p',.5,40],['0.5%p',1,45],['0.75%p',1.6,15]],mo:1,eff:{bond:.03,reit:.05,util:.03,it:.04,comm:.03,disc:.02,fin:-.02,spx:.02,kospi:.02,gold:.01},K:['bond'],dir:1,buy:'bond',hd:m=>`한국은행, 기준금리 ${m} 인하`,ln:m=>[`한국은행이 기준금리를 ${m} 내렸어요.`,'채권과 성장주가 올라요.']},
 fx_up:{n:'환율 급등',kind:'macro',w:9,mags:[['1,400원',.5,35],['1,450원',1,45],['1,500원',1.6,20]],mo:1,eff:Object.assign(Object.fromEntries(USS.map(k=>[k,.05])),{gold:.04,kospi:-.03}),K:USS,dir:1,buy:'spx',hd:m=>`원/달러 환율 ${m} 돌파`,ln:m=>[`원/달러 환율이 ${m}을 넘었어요.`,'미국 자산의 원화 가치가 올랐어요.']},
 fx_dn:{n:'환율 급락',kind:'macro',w:7,mags:[['1,250원',.5,35],['1,200원',1,45],['1,150원',1.6,20]],mo:1,eff:Object.assign(Object.fromEntries(USS.map(k=>[k,-.05])),{gold:-.03,kospi:.02}),K:USS,dir:-1,buy:'spx',hd:m=>`원/달러 환율 ${m}까지 하락`,ln:m=>[`원/달러 환율이 ${m}까지 내려왔어요.`,'미국 자산의 원화 가치가 줄었어요.']},
 boom:{n:'섹터 호황',kind:'up',w:12,mags:[['',.55,35],['',1,45],['',1.65,20]],mo:3,eff:null,dir:1,hd:(m,sec)=>`${SN(sec)} 업황 호조, 석 달 새 급등`,ln:(m,sec)=>[`${SN(sec)} 섹터가 크게 오르고 있어요.`,'뉴스마다 이 섹터 얘기예요.']},
 shock:{n:'섹터 쇼크',kind:'down',w:10,mags:[['',.55,35],['',1,45],['',1.65,20]],mo:1,eff:null,dir:-1,hd:(m,sec)=>`${SN(sec)} 실적 충격, 하루 만에 급락`,ln:(m,sec)=>[`${SN(sec)} 섹터가 실적 충격으로 크게 내렸어요.`,'규제 소식까지 겹쳤어요.']},
 gold_up:{n:'금값 급등',kind:'up',w:7,mags:[['',.6,35],['',1,45],['',1.5,20]],mo:3,eff:{gold:.10},K:['gold'],dir:1,buy:'gold',hd:()=>'금값, 석 달 새 사상 최고치',ln:()=>['금값이 사상 최고치를 찍었어요.','불안할수록 금으로 몰려요.']},
 oil_up:{n:'유가 급등',kind:'macro',w:7,mags:[['',.5,35],['',1,45],['',1.6,20]],mo:2,eff:{enr:.10,mat:.04,disc:-.04,indu:-.03,spx:-.01,kospi:-.01},K:['enr'],dir:1,buy:'enr',hd:()=>'국제 유가 급등, 배럴당 100달러 돌파',ln:()=>['국제 유가가 크게 올랐어요.','에너지는 웃고 소비재는 울어요.']},
 crash:{n:'시장 하락',kind:'down',w:10,mags:[['조정',.5,50],['급락',1,30],['폭락',1.5,20]],mo:1,eff:{it:-.24,comm:-.22,disc:-.22,stap:-.10,hlth:-.12,fin:-.22,indu:-.2,mat:-.2,enr:-.18,util:-.1,reit:-.18,spx:-.2,kospi:-.22,bond:.03,gold:.05},K:STK,dir:-1,buy:'mix',hd:m=>`글로벌 증시 ${m}, 주요 지수 ${m==='조정'?'10':m==='급락'?'20':'30'}% 하락`,ln:m=>[`주식 시장이 ${m}했어요.`,'모든 섹터가 같이 내렸어요.']},
 bull:{n:'강세장',kind:'up',w:8,mags:[['',.4,35],['',.8,45],['',1.25,20]],mo:3,eff:Object.fromEntries(STK.map(k=>[k,.12])),K:STK,dir:1,buy:'mix',hd:()=>'증시 강세 이어져, 사상 최고치 경신',ln:()=>['주식 시장이 석 달째 오르고 있어요.','모두가 주식 얘기를 해요.']},
 recess:{n:'경기침체 우려',kind:'down',w:8,mags:[['',.5,35],['',1,45],['',1.5,20]],mo:2,eff:{disc:-.08,indu:-.07,fin:-.07,mat:-.06,enr:-.06,it:-.05,comm:-.04,spx:-.05,kospi:-.06,stap:.01,util:.01,bond:.03,gold:.02},K:STK,dir:-1,buy:'bond',hd:()=>'경기침체 우려 확산, 경기민감주 약세',ln:()=>['경기가 꺾인다는 전망이 나와요.','경기에 민감한 섹터가 먼저 빠져요.']},
 infl:{n:'물가 급등',kind:'down',w:7,mags:[['',.5,35],['',1,45],['',1.5,20]],mo:2,eff:{bond:-.04,it:-.06,comm:-.05,disc:-.05,reit:-.05,spx:-.04,kospi:-.04,enr:.06,mat:.04,gold:.05,stap:-.01},K:['bond'],dir:-1,buy:'gold',hd:()=>'소비자물가 급등, 인플레이션 쇼크',ln:()=>['물가가 예상보다 훨씬 많이 올랐어요.','채권과 성장주가 동시에 흔들려요.']}};
const SLOTS=[[[2028,8],[2028,10],[2029,4]],[[2029,10],[2029,11],[2030,5]],[[2030,7],[2030,11],[2031,6]],[[2031,7],[2031,9],null],[[2032,2],[2032,4],[2032,9]],[[2032,10],[2032,12],null]];
const FUO={down:[['반등',-.7,55],['횡보',0,25],['추가 하락',.4,20]],up:[['추가 상승',.5,35],['되돌림',-.6,45],['횡보',0,20]],macro:[['되돌림',-.6,40],['유지',0,40],['더 강해짐',.5,20]]};
const MKC={};
const MKT=seed=>{if(MKC[seed])return MKC[seed];const R=rngOf(seed*7919+17),N=()=>{let u=0,v=0;while(!u)u=R();v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const r={};for(let t=T0;t<=T1+1;t++){const mk=N()*.035,o={};for(const k in PAR){const[mu,b,sd]=PAR[k];o[k]=mu+b*mk+N()*sd}o.cma=.035/12;r[t]=o}
 const ev=[];let used={},last=null;
 SLOTS.forEach(([a,b,f],i)=>{const ta=a[0]*12+a[1],tb=b[0]*12+b[1];let type,guard=0;
  do{type=pickW(R,Object.entries(EVD).map(([k,d])=>[k,d.w]));guard++}while(guard<50&&((used[type]&&!(['boom','shock'].includes(type)&&used[type]<2))||(last==='rate_up'&&type==='rate_dn')||(last==='rate_dn'&&type==='rate_up')));
  used[type]=(used[type]||0)+1;last=type;const D=EVD[type];const t=ta+Math.floor(R()*(tb-ta+1));
  const mg=pickW(R,D.mags.map(x=>[x,x[2]])),sec=['boom','shock'].includes(type)?SECT[Math.floor(R()*SECT.length)]:null;
  const eff=Object.fromEntries(Object.entries(D.eff||{[sec]:type==='boom'?.15:-.15}).filter(([k])=>PAR[k]));
  const E={i,type,t,y:Math.floor(t/12),m:t%12||12,mag:mg[0],mf:mg[1],sec,eff,K:D.K||[sec],dir:D.dir,buy:D.buy||sec,n:D.n};if(E.m===12&&t%12===0)E.y=Math.floor(t/12)-1;
  const per=D.mo;for(const k in eff)for(let q=0;q<per;q++){const tt=t-per+1+q;if(r[tt])r[tt][k]+=eff[k]*mg[1]/per}
  if(f){const tf=f[0]*12+f[1],o=pickW(R,FUO[D.kind].map(x=>[x,x[2]]));E.fu={t:tf,out:o[0],f:o[1]};const span=Math.max(1,tf-t-1);
   for(const k in eff)for(let q=1;q<=span;q++){if(r[t+q])r[t+q][k]+=eff[k]*mg[1]*o[1]/span}}
  ev.push(E)});
 return MKC[seed]={r,ev}};
const RET=s=>{const sd=s.seed!==undefined?s.seed:((window.s&&window.s.seed)||1);const t=s.y*12+s.m;const M=MKT(sd);if(t<=T1&&M.r[t])return{...M.r[t]};const o={};for(const k in PAR)o[k]=PAR[k][0]*.9;return o};
const EVT=(s,i)=>MKT(s.seed||1).ev[i];
const EVS=s=>MKT(s.seed||1).ev;
const logF=(s,amt,auto)=>{if(!s.proj&&s.fl)s.fl.push({t:s.y*12+s.m-1,a:amt,auto:!!auto})};
const buyIn=(s,amt,a,auto)=>{amt=Math.max(0,Math.min(amt,s.cash));if(amt<=0)return 0;s.cash-=amt;s.Pin+=amt;logF(s,amt,auto);const w=a||s.alloc;for(const[k]of AS){const v=amt*(w[k]||0)/100;s.h[k]+=v;s.P[k]+=v}return amt};
const buyK=(s,k,amt)=>{amt=Math.max(0,Math.min(amt,s.cash));s.cash-=amt;s.Pin+=amt;logF(s,amt);s.h[k]+=amt;s.P[k]+=amt;return amt};
const sellK=(s,k,f=1)=>{const v=s.h[k]*f;s.h[k]-=v;s.P[k]*=(1-f);s.cash+=v;s.Pout+=v;if(v>.5)logF(s,-v);return v};
const sellG=(s,ks,f=1)=>ks.reduce((t,k)=>t+sellK(s,k,f),0);
const rebal=s=>{const T=acc(s);let Pf=0;const buy={};for(const[k]of AS){const n=T*s.alloc[k]/100,o=s.h[k];if(n<o){const c=s.P[k]*(o>0?1-n/o:0);s.P[k]-=c;Pf+=c}else buy[k]=n-o;s.h[k]=n}const B=Object.values(buy).reduce((x,y)=>x+y,0);for(const k in buy)s.P[k]+=B>0?Pf*buy[k]/B:0};
const applyAlloc=(s,v)=>{if(!v)return;s.alloc={...H0(),...v.a};s.auto=v.auto};
const mixOf=s=>STK.some(k=>s.alloc[k]>0)?Object.fromEntries(AS.map(([k])=>[k,STK.includes(k)?s.alloc[k]/STK.reduce((t,j)=>t+s.alloc[j],0)*100:0])):{...H0(),it:40,spx:60};
const pct=v=>(v>0?'+':'')+(v*100).toFixed(1)+'%';
/* 섹터 가격 흐름 그래프 (따라가기 선택용) */
const pathOf=(k,y0,m0,n)=>{let v=1;const o=[1];for(let i=1;i<=n;i++){let m=m0+i,y=y0+Math.floor((m-1)/12);m=(((m-1)%12)+12)%12+1;v*=1+RET({y,m,seed:s.seed})[k];o.push(v)}return o};
const lineViz=(pts,lab)=>{const lo=Math.min(...pts),hi=Math.max(...pts),X=i=>i/(pts.length-1)*330+8,Y=v=>100-(v-lo)/(hi-lo||1)*84;const last=pts[pts.length-1]/pts[0]-1;
 return `<div class="viz in" style="animation-delay:.5s"><div class="vh"><span>${lab}</span><b class="${last>=0?'u':'d'}">${pct(last)}</b></div><svg viewBox="0 0 346 110" width="100%" height="110" aria-hidden="true"><line x1="8" x2="338" y1="${Y(pts[0])}" y2="${Y(pts[0])}" stroke="#d8dbe0" stroke-dasharray="3 4"/><polyline class="draw" pathLength="1" stroke-dasharray="1" points="${pts.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#ff6a3d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(pts.length-1)}" cy="${Y(pts[pts.length-1])}" r="5" fill="#ff6a3d"/></svg></div>`};
const impactViz=(y,m,ks)=>{const r=RET({y,m,seed:s.seed}),mx=Math.max(...ks.map(k=>Math.abs(r[k])));
 return `<div class="viz in" style="animation-delay:.5s"><div class="vh"><span>이번 달 섹터 등락</span></div>${ks.map((k,j)=>`<div class="ib"><span>${SN(k)}</span><div class="ibt"><i style="${r[k]>=0?'left:50%':'right:50%'};width:${Math.abs(r[k])/mx*50}%;background:${r[k]>=0?'#ff6a3d':'#8a8f98'};animation-delay:${.6+j*.1}s"></i></div><b class="${r[k]>=0?'u':'d'}">${pct(r[k])}</b></div>`).join('')}</div>`};
const posViz=(s,ks)=>{const v=ks.reduce((t,k)=>t+s.h[k],0),p=ks.reduce((t,k)=>t+s.P[k],0);return v>1?`<div class="pos in" style="animation-delay:.8s"><div><small>평가금액</small><b>${won(v)}</b></div><div><small>수익률</small><b class="${v>=p?'u':'d'}">${pct(v/p-1)}</b></div></div>`:''};
const fix=s=>{if(s.cash<0){s.minus+=-s.cash;s.cash=0}for(const[k]of MK)s[k]=Math.max(0,Math.min(100,s[k]))};
const nw=s=>s.cash+s.saving+acc(s)+s.coin+s.ipo+s.deposit+s.carVal+s.homeVal-s.student-s.minus-s.jeon-s.carLeft*s.carLoan-s.mort;
function tick(s){
  s.m++;bizHit(s);if(s.m>12){s.m=1;s.y++;s.salary=Math.round(s.salary*(s.proj?1.03:1.04));s.living*=1.03}
  let inc=s.off>0?0:s.salary+s.ot;if(s.off>0)s.off--;inc+=s.rentIn;
  const live=s.living*(s.credit?1.1:1)*(s.split?1:1.06);
  const stu=Math.min(s.stuPay||15,s.student);s.student-=stu;
  const car=(s.carLeft>0?s.carLoan:0)+s.carMaint;if(s.carLeft>0)s.carLeft--;
  let mp=0;if(s.mort>0){mp=Math.min(s.mortPay,s.mort*(1+.04/12));s.mort=s.mort*(1+.04/12)-mp}
  s.insPaid+=s.ins;
  const it=[['주거비',s.rent],['주택대출 상환',mp],['통신비',s.phone],['구독',s.subs],['보험료',s.ins],['자동차',car],['대출 상환',stu],...s.ex.map(e=>[e.n,e.v]),['생활비',live]].filter(x=>x[1]>0);
  s.ex.forEach(e=>e.left--);s.ex=s.ex.filter(e=>e.left>0);
  const out=it.reduce((a,x)=>a+x[1],0);s.cash+=inc-out;
  if(s.phoneLeft>0){s.phoneLeft--;if(!s.phoneLeft)s.phone=8.9}
  let sv=0;if(s.split&&s.cash>0){sv=Math.min(s.svAmt||100,s.cash);s.cash-=sv;s.saving+=sv}
  let inv=0;if(s.auto>0&&s.minus<=0&&s.cash>200)inv=buyIn(s,Math.min(s.auto,s.cash-200),undefined,1);
  const r=RET(s),A0=acc(s);let g=0;for(const[k]of AS){const v=s.h[k];g+=v*r[k];s.h[k]=v*(1+r[k])}
  if(s.coin>0){const t=s.y*12+s.m,T=(y,m)=>y*12+m;s.coin*=t===T(2028,5)?1.25:t===T(2028,6)?.6:t===T(2028,7)?.55:(t>=T(2029,1)&&t<=T(2029,6))?1.08:.996}
  if(s.ipo>0&&s.y===2027&&s.m===11){s.ipoG=18;s.cash+=s.ipo+s.ipoG;s.ipo=0}
  s.lastR=A0>0?g/A0:0;if(A0>0){s.idx*=1+s.lastR;s.ipk=Math.max(s.ipk,s.idx);s.mdd=Math.min(s.mdd,s.idx/s.ipk-1)}
  s.saving*=1+.035/12;s.carVal*=.99;s.homeVal*=1+.02/12;
  if(s.minus>0){s.minus*=1+.065/12;if(s.cash>150){const p=Math.min(s.minus,s.cash-150);s.minus-=p;s.cash-=p}}
  s.free+=s.dF+(55-s.free)*.0075;s.health+=s.dH+(55-s.health)*.0075;s.rel+=s.dR+(55-s.rel)*.0075;fix(s);
  s.ledger={inc,it,out,sv,inv,lb:s.living,cr:s.credit,sp:s.split};s.incCum=(s.incCum||0)+inc;s.outCum=(s.outCum||0)+out;s.svCum=(s.svCum||0)+sv+inv;if(!s.proj){if(!s.flow0)s.flow0={...s.ledger,y:s.y,m:s.m};const Y=s.yr[s.y]??={inc:0,out:0,sv:0,n:0};Y.inc+=inc;Y.out+=out;Y.sv+=sv+inv;Y.n++}if(!s.proj)s.hist.push({t:s.y*12+s.m-1,v:nw(s),free:s.free,health:s.health,rel:s.rel,a:acc(s),p:s.Pin-s.Pout,ix:s.idx});
}
const bizHit=s=>{if(s.wk==='biz'&&s.y===2032&&s.m===3)s.salary=Math.round(s.salary*(s.log.includes('expand')?.75:.9))};
const advance=(s,y,m)=>{while(s.y<y||(s.y===y&&s.m<m))tick(s)};
const isRent=s=>s.house==='rent';
const start=(P,seed)=>{const t=S0();t.seed=seed||1+Math.floor(Math.random()*1e6);t.pf={...P,seed:t.seed};t.wk=P.work;t.route=P.area==='seoul'?'A':'B';
 t.cash=P.cash;t.student=P.loan;t.stuPay=Math.max(15,Math.round(P.loan/120));t.salary=netOf(P.inc,P.work);
 t.living=Math.round(Math.max(70,Math.min(220,t.salary*.42))*(P.area==='seoul'?1:.88));t.svAmt=Math.max(20,Math.round(t.salary*.3/10)*10);return t};
const ex=(s,n,v,left=1e9)=>s.ex.push({n,v,left});
