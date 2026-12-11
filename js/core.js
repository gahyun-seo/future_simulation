const scr=document.getElementById('scr');
const MOB=matchMedia('(max-width:520px),(hover:none) and (pointer:coarse)'),SBG={lock:['#ff6a3d','#ffb547'],call:['#1f2430','#3a4359']};
function syncBg(){const k=(scr.className||'').split(/\s+/).find(x=>SBG[x]),c=k?SBG[k]:['#ffffff','#ffffff'];const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c[0];if(!MOB.matches){document.documentElement.style.removeProperty('background');document.body.style.removeProperty('background');return;}document.documentElement.style.setProperty('background',`linear-gradient(${c[0]} 50%,${c[1]} 50%)`,'important');document.body.style.setProperty('background','transparent','important');}
MOB.addEventListener&&MOB.addEventListener('change',syncBg);
const $=id=>document.getElementById(id);
const won=v=>{v=Math.round(v);const n=Math.abs(v);let t;if(n>=10000){const e=Math.floor(n/10000),r=n%10000;t=e+'억'+(r?' '+r.toLocaleString()+'만':'')+'원'}else t=n.toLocaleString()+'만원';return(v<0?'-':'')+t};
const wonS=v=>Math.abs(v)>=10000?(v/10000).toFixed(1).replace('.0','')+'억':won(Math.round(v/10)*10);
const V=(x,s)=>typeof x==='function'?x(s):x;
/* iOS 스타일 앱 아이콘 (직접 그린 일반 기호, 실제 애플 아이콘 아님) */
const IG={
 전화:['#6BE38A','#2DBE52','<path d="M9.1 13.6a11.2 11.2 0 0 0 5.3 5.3l1.8-1.8a.8.8 0 0 1 .8-.2 9 9 0 0 0 2.8.45.8.8 0 0 1 .8.8V21a.8.8 0 0 1-.8.8A13.6 13.6 0 0 1 6.2 8.2a.8.8 0 0 1 .8-.8h2.8a.8.8 0 0 1 .8.8c0 1 .15 1.95.45 2.8a.8.8 0 0 1-.2.8z" fill="#fff" transform="translate(-1 -1.5)"/>'],
 메시지:['#73E68E','#2FC255','<path d="M14 6.5c5 0 8.5 3 8.5 6.8s-3.5 6.8-8.5 6.8c-1 0-2-.1-2.8-.4L7.5 21l.9-3.2C6.6 16.6 5.5 15 5.5 13.3c0-3.8 3.5-6.8 8.5-6.8z" fill="#fff" transform="translate(-2 -1)"/>'],
 피드:['#FF8FB8','#FF2D78','<path d="M14 21.5s-7-4.3-7-9.4a3.9 3.9 0 0 1 7-2.4 3.9 3.9 0 0 1 7 2.4c0 5.1-7 9.4-7 9.4z" fill="#fff" transform="translate(-2 -1.5)"/>'],
 은행:['#4BB0FF','#0066E0','<path d="M5 10.5 12 6l7 4.5M6.5 11v6M10 11v6M14 11v6M17.5 11v6M5 18.5h14" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 카드사:['#5A5A5E','#1C1C1E','<rect x="4.5" y="7" width="15" height="10.5" rx="2" fill="#fff"/><rect x="4.5" y="9.3" width="15" height="2" fill="#1C1C1E"/><rect x="6.5" y="13.8" width="4" height="1.6" rx=".8" fill="#8E8E93"/>'],
 통신사:['#8E80FF','#4A3FD9','<rect x="6" y="14" width="2.6" height="4.5" rx="1" fill="#fff"/><rect x="10" y="11.5" width="2.6" height="7" rx="1" fill="#fff"/><rect x="14" y="9" width="2.6" height="9.5" rx="1" fill="#fff"/><rect x="18" y="6" width="2.6" height="12.5" rx="1" fill="#fff" opacity=".45"/>'],
 부동산:['#3EDCC6','#00A897','<path d="M5 11.5 12 6l7 5.5V19H5z" fill="#fff"/><rect x="10.2" y="13.5" width="3.6" height="5.5" rx=".8" fill="#00A897"/>'],
 구독:['#FF6B78','#E0243C','<circle cx="12" cy="12.3" r="6.8" stroke="#fff" stroke-width="1.8" fill="none"/><path d="M10.4 9.3 15 12.3l-4.6 3z" fill="#fff"/>'],
 회사:['#B0B0B6','#6E6E73','<rect x="4.5" y="8.5" width="15" height="10" rx="2" fill="#fff"/><path d="M9.5 8.5V6.8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.7" stroke="#fff" stroke-width="1.6" fill="none"/><rect x="4.5" y="12.4" width="15" height="1.2" fill="#8E8E93"/>'],
 인사팀:['#B0B0B6','#6E6E73','<rect x="4.5" y="8.5" width="15" height="10" rx="2" fill="#fff"/><path d="M9.5 8.5V6.8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.7" stroke="#fff" stroke-width="1.6" fill="none"/><rect x="4.5" y="12.4" width="15" height="1.2" fill="#8E8E93"/>'],
 헤드헌터:['#6CCBFF','#0A84FF','<rect x="4.5" y="7" width="15" height="11" rx="2" fill="#fff"/><path d="m5 8 7 5.2L19 8" stroke="#0A84FF" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'],
 법원:['#9A9AA0','#48484A','<rect x="4.5" y="7" width="15" height="11" rx="2" fill="#fff"/><path d="m5 8 7 5.2L19 8" stroke="#48484A" stroke-width="1.6" fill="none"/><circle cx="17.5" cy="16.5" r="3" fill="#FF383C"/>'],
 병원:['#FF6B6E','#E3252B','<path d="M10.3 5.8h3.4v4.5h4.5v3.4h-4.5v4.5h-3.4v-4.5H5.8v-3.4h4.5z" fill="#fff"/>'],
 증권:['#2F3E66','#121A2E','<path d="m5 16 4.2-4.2 3.2 2.6L19 7.8" stroke="#34C759" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 7.5H19.2v3.7" stroke="#34C759" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 헬스장:['#FFB05C','#FF7A00','<rect x="4" y="10" width="3" height="4" rx="1" fill="#fff"/><rect x="17" y="10" width="3" height="4" rx="1" fill="#fff"/><rect x="6.5" y="8" width="2.6" height="8" rx="1" fill="#fff"/><rect x="14.9" y="8" width="2.6" height="8" rx="1" fill="#fff"/><rect x="9" y="11.2" width="6" height="1.6" fill="#fff"/>']};
const ICAL=()=>`<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><text x="12" y="8" text-anchor="middle" font-size="4.6" font-weight="700" fill="#FF383C">${['일','월','화','수','목','금','토'][new Date(s.y,s.m-1,8).getDay()]}요일</text><text x="12" y="19.5" text-anchor="middle" font-size="11" font-weight="300" fill="#1C1C1E">8</text></svg>`;
const ic=a=>{if(a==='캘린더')return`<div class="ic">${ICAL()}</div>`;const g=IG[a]||IG[{동기:'메시지',친구:'메시지',엄마:'전화',집주인:'전화',팀장:'메시지'}[a]]||IG.회사;const id='g'+Math.random().toString(36).slice(2,7);
 return `<div class="ic"><svg viewBox="0 0 24 24"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><rect width="24" height="24" fill="url(#${id})"/>${g[2]}</svg></div>`};

const MK=[['free','여유','#ffb08f'],['health','건강','#b8461f'],['rel','관계','#6b7078']];
const RN={A:'서울',B:'지방'};
const WN={big:'대기업',mid:'중견기업',small:'중소기업',pub:'공기업',gov:'공무원',biz:'사업',grad:'대학원'};
const WK=Object.keys(WN),CORP=['big','mid','small'],PUBL=['pub','gov'];
const INC0={big:5200,mid:4200,small:3200,pub:4000,gov:3300,biz:4000,grad:1800};
const netOf=(g,w)=>w==='grad'?Math.round(g/12):Math.round(g*(1-(g<=3000?.10:g<=5000?.13:g<=8000?.17:.22))/12);
const LAB=s=>(s.pf?(s.pf.area==='seoul'?'서울 ':'지방 ')+WN[s.wk||s.pf.work]:'');
const AG=s=>(s.pf?s.pf.age:23)+Math.max(0,s.y-2027);
const EA=s=>(s.pf?s.pf.age:23)+6;
const BON=s=>({big:s.log.includes('ot')?700:500,mid:300,small:150,pub:250,gov:150})[s.wk]||0;
const PR={money:'돈',free:'여유',health:'건강',rel:'관계'};
/* 척도를 체감되는 숫자로 */
const hrs=s=>Math.round(s.free/100*24), fitAge=s=>Math.round(((s.pf&&s.pf.age)||24)+6+(55-s.health)/2.5), ppl=s=>Math.max(1,Math.min(9,Math.round((s.rel-20)/7)));
const LOWP={free:'요즘 쉴 틈이 없어요',health:'몸이 자꾸 무거워요',rel:'연락하는 사람이 줄었어요'};
const HIP={free:'요즘 주말이 기다려져요',health:'몸이 가벼워요',rel:'사람들 덕분에 힘이 나요'};
const status=s=>{const lo=MK.reduce((a,m)=>s[m[0]]<s[a[0]]?m:a),hi=MK.reduce((a,m)=>s[m[0]]>s[a[0]]?m:a);return s[lo[0]]<42?LOWP[lo[0]]:s[hi[0]]>70?HIP[hi[0]]:'그럭저럭 괜찮은 요즘'};
const face=(sz,x)=>CH(x===FUT?2:moodOf(x),s&&s.pf?s.pf.sex:'f',sz,x===FUT?'joy':undefined);
const FUT={free:62,health:62,rel:62,y:2033,m:2};

/* ---------- 경제와 삶 모델 (단위: 만원, 척도 0~100) ---------- */
const S0=()=>({y:2027,m:2,cash:700,saving:0,invest:0,student:900,minus:0,deposit:0,jeon:0,homeVal:0,mort:0,mortPay:0,rentIn:0,salary:365,ot:0,rent:0,living:160,phone:0,phoneLeft:0,subs:5.5,credit:false,split:false,ins:0,insT:'none',insPaid:0,insGot:0,h:H0(),P:H0(),fl:[],auto:0,alloc:{...H0(),cma:100},Pin:0,Pout:0,idx:1,ipk:1,mdd:0,lastR:0,cards:[],beh:[],yr:{},flow0:null,later:[],coin:0,ipo:0,ipoG:0,div:0,scam:0,carLoan:0,carLeft:0,carMaint:0,carVal:0,ex:[],free:60,health:70,rel:60,dF:0,dH:0,dR:0,house:'',reg:true,moved:false,job:false,off:0,bonus:0,log:[],hist:[],marks:[],picks:{},ledger:null,route:'A'});
