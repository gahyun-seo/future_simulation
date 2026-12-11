/* ---------- 개발자 모드 (?dev) ---------- */
(()=>{if(!new URLSearchParams(location.search).has('dev'))return;
const D={mode:'first',save:false,age:25,sex:'f',area:'seoul'};
try{Object.assign(D,JSON.parse(localStorage.getItem('rh-dev')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('rh-dev',JSON.stringify(D))}catch(e){}};
const SKIP=['home','setup','opening','intro','profile','cam','prio','path','ledger','chat','group','feed','ending','loading'];
const ASK=['choice','alloc','acctchk'];
const OPEN=STEPS.findIndex(x=>x.t==='opening'),END=STEPS.findIndex(x=>x.t==='loading')>=0?STEPS.findIndex(x=>x.t==='loading'):STEPS.findIndex(x=>x.t==='ending');
const WN2={big:'대기업',mid:'중견기업',small:'중소기업',pub:'공기업',gov:'공무원',biz:'자영업',grad:'대학원생'};
const ri=n=>Math.floor(Math.random()*n);
/* 프로필부터 to 직전까지 다시 살기. 이미 고른 건 그대로, 안 고른 건 자동 */
function replay(pf,seed,to,picks,mode,list){const t=start(pf,seed);t.dev=1;
 for(let x=OPEN+1;x<to&&x<STEPS.length;x++){const st=STEPS[x];if(SKIP.includes(st.t)||!live(st,t))continue;
  if(list&&ASK.includes(st.t))list.push({x,y:t.y,m:t.m,t:st.t,lab:st.t==='choice'?LB(st,t):(V(st.lab,t)||(st.t==='alloc'?'투자 비중':'리밸런싱'))});
  if(st.t==='jump'){const g=V(st.to,t);advance(t,g[0],g[1])}
  else if(st.t==='alloc'){const v=picks[st.id]??st.def;applyAlloc(t,v);t.picks[st.id]=v}
  else if(st.t==='acctchk'){const v=picks[st.id]??(mode==='rand'?ri(2):0);if(v===1)rebal(t);t.picks[st.id]=v}
  else if(st.t==='lock'||st.t==='call'){if(st.pre)st.pre(t);if(st.fx){FX(st.fx,t);fix(t)}}
  else if(st.t==='choice'){const O=OPTS(st,t),ok=j=>O[j]&&!(O[j].need&&O[j].need(t));let k=picks[st.id];
   if(k==null||!ok(k)){const A=O.map((o,j)=>j).filter(ok);k=mode==='rand'?A[ri(A.length)]:A[0]}
   FX(O[k].fx,t);if(st.house)t.moved=true;fix(t);t.picks[st.id]=k;
   t.marks.push({id:st.id,t:t.y*12+t.m-1,label:`${t.y}년 ${t.m}월, ${LB(st,t)}: ${V(O[k].t,t)}`})}}
 return t}
const started=()=>s&&s.pf&&s.pf.work;
function jumpTo(to){if(!started())return;const pk={};for(const st of STEPS.slice(OPEN+1,to))if(st.id&&s.picks&&st.id in s.picks)pk[st.id]=s.picks[st.id];
 s=replay(s.pf,s.seed,to,pk,D.mode);i=to;HP=null;const now=s.y*12+s.m;(s.later||[]).forEach(z=>{if(z.at<=now)z.shown=1});close();go()}
function quick(work){const P={age:+D.age||25,sex:D.sex,work,area:D.area,inc:INC0[work],cash:1500,loan:0,name:'테스트'};LASTP={...P};s=start(P);s.dev=1;i=OPEN;HP=null;close();go()}
const css=`#dvb{position:fixed;z-index:9999;top:calc(env(safe-area-inset-top) + 8px);right:46px;height:28px;padding:0 10px;border-radius:14px;border:0;background:#16181f;color:#fff;font:700 11px/28px Pretendard,system-ui,sans-serif;letter-spacing:.06em;opacity:.78;cursor:pointer}
#dvp{position:fixed;z-index:10000;inset:0 0 0 auto;width:min(360px,94vw);background:#fff;color:#16181f;box-shadow:-12px 0 40px rgba(0,0,0,.18);display:flex;flex-direction:column;font:14px/1.45 Pretendard,system-ui,sans-serif;transform:translateX(105%);transition:transform .25s}
#dvp:not(.on){box-shadow:none;visibility:hidden;transition:transform .25s,visibility 0s .25s}#dvp.on{transform:none}#dvp .hd{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top) + 14px) 16px 10px;border-bottom:1px solid #eee}
#dvp .hd b{font-size:15px}#dvp .x{border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#16181f}
#dvp .bd{overflow-y:auto;padding:4px 16px calc(env(safe-area-inset-bottom) + 20px)}#dvp h4{margin:18px 0 8px;font-size:12px;color:#8a8d96;font-weight:700}
#dvp .rw{display:flex;flex-wrap:wrap;gap:6px}#dvp .rw button,#dvp .big{border:1.5px solid #e4e4e8;background:#fff;border-radius:10px;padding:7px 11px;font:600 13px Pretendard,system-ui,sans-serif;color:#16181f;cursor:pointer}
#dvp .rw button.sel{border-color:#ff6a3d;color:#ff6a3d}#dvp .big{width:100%;margin-top:6px;text-align:left}#dvp .big.pr{background:#ff6a3d;border-color:#ff6a3d;color:#fff}
#dvp input[type=number]{width:64px;border:1.5px solid #e4e4e8;border-radius:10px;padding:6px 8px;font:600 13px Pretendard,system-ui,sans-serif}
#dvp .yr{margin:14px 0 4px;font-weight:800;font-size:13px}#dvp .st{display:flex;gap:10px;width:100%;min-height:0;height:auto;margin:0;border:0;box-shadow:none;background:none;padding:6px 6px;border-radius:8px;text-align:left;cursor:pointer;font:14px Pretendard,system-ui,sans-serif;color:#16181f}
#dvp .st:hover{background:#fff3ee}#dvp .st small{flex:0 0 34px;color:#8a8d96;font-weight:700}#dvp .st.dn{color:#b4b6bd}#dvp .st.cur{background:#fff3ee;color:#ff6a3d;font-weight:700}
#dvp .nt{color:#8a8d96;font-size:12px;margin-top:6px}#dvp label{display:flex;align-items:center;gap:6px;font-size:13px;margin-top:8px}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
document.body.insertAdjacentHTML('beforeend',`<button id="dvb">DEV</button><aside id="dvp"><div class="hd"><b>개발자 모드</b><button class="x" id="dvx">×</button></div><div class="bd" id="dvc"></div></aside>`);
const P=document.getElementById('dvp'),close=()=>P.classList.remove('on');
document.getElementById('dvx').onclick=close;
document.getElementById('dvb').onclick=()=>{draw();P.classList.add('on')};
const seg=(k,opts)=>`<div class="rw" data-k="${k}">${opts.map(([v,l])=>`<button data-v="${v}" class="${String(D[k])===String(v)?'sel':''}">${l}</button>`).join('')}</div>`;
function draw(){let h=`<h4>프로필 빠른 시작</h4>${seg('sex',[['f','여'],['m','남']])}<div style="height:6px"></div>${seg('area',[['seoul','서울'],['other','지방']])}
 <label>나이 <input type="number" id="dva" min="20" max="39" value="${D.age}"> 세, 소득은 직업 기본값</label>
 <div class="rw" style="margin-top:8px">${Object.keys(WN2).map(w=>`<button data-q="${w}">${WN2[w]}</button>`).join('')}</div>
 <h4>자동 선택 방식</h4>${seg('mode',[['first','첫 번째 선택지'],['rand','무작위']])}
 <label><input type="checkbox" id="dvs" ${D.save?'checked':''}> 엔딩을 살아본 인생에 저장</label>`;
 if(started()){const L=[];replay(s.pf,s.seed,STEPS.length,s.picks||{},'first',L);
  const nx=L.find(e=>e.x>=i);
  h+=`<h4>진행</h4>${nx?`<button class="big pr" data-j="${nx.x}">다음 선택지까지: ${nx.lab}</button>`:''}<button class="big" data-j="${END}">엔딩까지 자동 진행</button><button class="big" data-j="${OPEN}">같은 프로필로 처음부터</button>
  <h4>시점 점프</h4><div class="nt">${s.pf.name}, ${WN2[s.pf.work]||s.pf.work}, 시드 ${s.seed}. 이미 고른 선택은 유지돼요.</div>`;let y0=0;
  for(const e of L){if(e.y!==y0){y0=e.y;h+=`<div class="yr">${e.y}년</div>`}const cur=e.x===i-1,dn=e.x<i-1;h+=`<button class="st ${cur?'cur':dn?'dn':''}" data-j="${e.x}"><small>${e.m}월</small><span>${e.lab}</span></button>`}}
 else h+=`<div class="nt" style="margin-top:18px">게임을 시작하면 시점 점프와 자동 진행이 나타나요.</div>`;
 const c=document.getElementById('dvc');c.innerHTML=h;
 c.querySelectorAll('.rw[data-k] button').forEach(b=>b.onclick=()=>{D[b.parentElement.dataset.k]=b.dataset.v;keep();draw()});
 c.querySelector('#dva').onchange=e=>{D.age=Math.min(39,Math.max(20,+e.target.value||25));keep()};
 c.querySelector('#dvs').onchange=e=>{D.save=e.target.checked;keep()};
 c.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>quick(b.dataset.q));
 c.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const x=+b.dataset.j;if(x===OPEN){s.picks={}}jumpTo(x)});
 const cur=c.querySelector('.st.cur');if(cur)setTimeout(()=>cur.scrollIntoView({block:'center'}),30)}
window.DEVSAVE=()=>D.save;
})();
