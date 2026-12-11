/* ---------- 시뮬레이션 재실행 ---------- */
const live=(st,s)=>!(st.r&&st.r!==s.route)&&!(st.w&&!st.w.includes(s.wk))&&!(st.when&&!st.when(s))&&!(st.house&&s.moved);
function sim(route,picks,oid,oidx){const t=start(route.pf||route,route.seed);
 for(const st of STEPS){if(['home','setup','opening','intro','profile','cam','prio','path','ledger','chat','group','feed','ending','loading'].includes(st.t)||!live(st,t))continue;
  if(st.t==='jump'){const to=V(st.to,t);advance(t,to[0],to[1])}
  else if(st.t==='alloc')applyAlloc(t,picks[st.id]??st.def);
  else if(st.t==='acctchk'){if(picks[st.id]===1)rebal(t)}
  else if(st.t==='lock'||st.t==='call'){if(st.pre)st.pre(t);if(st.fx){FX(st.fx,t);fix(t)}}
  else{const O=OPTS(st,t);const ok=j=>!(O[j].need&&O[j].need(t));let k=st.id===oid?oidx:(picks[st.id]??0);if(!ok(k))k=O.findIndex((o,j)=>ok(j));FX(O[k].fx,t);if(st.house)t.moved=true;fix(t)}}
 return t}
function project(s){const t=structuredClone({...s,hist:[],marks:[],log:[],proj:true});const out=[];
 const E=EA(s);for(const age of[E+10,E+20,E+30]){advance(t,2033+age-E,2);out.push([age,nw(t)/Math.pow(1.025,age-E)])}return out}

/* ---------- 화면 ---------- */
let s=S0(),i=0,prio=[];const done={};let LASTP=null;
const LK='misalgi-lives';let LMEM=[];
const lives=()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')}catch(e){return LMEM}};
const saveLife=()=>{const d=new Date(),x={at:`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`,pf:s.pf,lab:LAB(s),nw:nw(s),st:JSON.stringify({...s,saved:1})};
 const L=[x,...lives()].slice(0,20);LMEM=L;try{localStorage.setItem(LK,JSON.stringify(L))}catch(e){try{localStorage.setItem(LK,JSON.stringify(L.slice(0,5)))}catch(e2){}}};
try{Object.assign(done,JSON.parse(localStorage.getItem('misalgi3')||'{}'))}catch(e){}
const go=()=>{const due=s.later&&s.later.find(x=>!x.shown&&x.at<=s.y*12+s.m);if(due&&i<STEPS.length){due.shown=1;R.reveal(due);return}while(i<STEPS.length){const st=STEPS[i++];if(!['home','setup','opening'].includes(st.t)&&!live(st,s))continue;R[st.t](st);return}};
