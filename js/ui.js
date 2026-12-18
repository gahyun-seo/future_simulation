const hud=(pose)=>`<div class="prog"><i style="width:${Math.round(i/STEPS.length*100)}%"></i></div><div class="hud"><span>${s.y}년 ${s.m}월${hudM()}</span></div>${hudBox()}${panel(s,0,pose)}`;
const PU={돈:'money',여유:'good',관계:'together',건강:'good'},PD={건강:'tired',여유:'tired',관계:'tired',돈:'idle'};
const derive=(g,l,d)=>{const G=V(g||[],s).map(x=>V(x,s).split('|')[0]),L=V(l||[],s).map(x=>V(x,s).split('|')[0]);return d&&d.react==='up'?(PU[G[0]]||'joy'):(PD[L[0]]||'idle')};
let org=null;
const dock=app=>'';const dockOld=app=>{if(!org)return`<div class="app in">${ic(app)}${app}</div>`;const o=org;const icn=o.k==='c'?ic('전화'):o.k==='g'?ic('메시지'):o.k==='f'?ic('피드'):ic(o.app);return`<div class="dock in">${icn}<div><b>${o.title}</b><span>${o.body}</span></div></div>`};
const peepAt=(body,face,hair,x,k,col,ground)=>person(x,ground,'joy',{hair:hair,blush:true});
const pop=html=>{const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="cd">${html}<button class="btn" style="margin-top:16px">확인</button></div>`;o.onclick=e=>{if(e.target===o||e.target.tagName==='BUTTON')o.remove()};document.querySelector('.phone').appendChild(o)};
const ICO={free:'<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 3v3M12 3v3"/>',health:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M7.5 12h2.5l1.5-2.5 1.5 4 1.5-2h2"/>',rel:'<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M15 15.5a4 4 0 0 1 6 3.5"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;

const SCR=()=>scr.querySelector('.dwb')||scr;
const show=(cls,html)=>{scr.onclick=null;if(window.deskWrap)html=deskWrap(cls,html);scr.className=cls;syncBg();scr.innerHTML=html.replace(/<details class="sx nwd([^"]*)"([^>]*)><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g,(m,c,a,t,b)=>`<div class="tg${c}"${a}><button class="tgb">${t}</button><div class="tgc"><div>${b}</div></div></div>`);scr.scrollTop=0;SCR().scrollTop=0;tipOff();if(window.SNDX)SNDX.onShow()};
let TIPE=null;const tipOff=()=>{if(TIPE){TIPE.remove();TIPE=null}};
const tipAt=(el,txt)=>{tipOff();const ph=document.querySelector('.phone'),r=el.getBoundingClientRect(),p=ph.getBoundingClientRect();const d=document.createElement('div');d.className='tipf';d.textContent=txt;ph.appendChild(d);
 const w=d.offsetWidth,x=Math.max(10,Math.min(p.width-w-10,r.left-p.left+r.width/2-w/2));let y=r.top-p.top-d.offsetHeight-8;if(y<50)y=r.bottom-p.top+8;d.style.left=x+'px';d.style.top=y+'px';TIPE=d};
document.addEventListener('click',e=>{const q=e.target.closest('.qi');if(q){e.stopPropagation();const g=GL[q.dataset.q];pop(`<b>${g[0]}</b>${g[1]}`);return}
 const tb=e.target.closest('.tgb');if(tb){tb.parentElement.classList.toggle('open');return}
 const t=e.target.closest('[data-tip]');if(t){e.stopPropagation();if(TIPE&&TIPE._for===t){tipOff();return}tipAt(t,t.dataset.tip);TIPE._for=t;t.classList.add('tipon');setTimeout(()=>t.classList.remove('tipon'),600);return}tipOff()},true);
document.addEventListener('scroll',()=>tipOff(),true);

/* ---------- 투자 도감 ---------- */
const CARD={div:['분산투자','서로 다르게 움직이는 자산을 섞으면, 하나가 크게 떨어져도 계좌 전체는 덜 흔들려요.'],
 dca:['적립식 투자','매달 같은 금액을 사면 쌀 때는 많이, 비쌀 때는 적게 사게 돼서 사는 시점의 운을 줄여줘요.'],
 ipo:['공모주 청약','상장 전에 주식을 미리 사는 거예요. 첫날 오르는 경우가 많지만, 배정받는 양이 적고 늘 오르지는 않아요.'],
 spec:['투기와 변동성','짧은 기간에 몇 배 오른 자산은 그만큼 빠르게 떨어질 수 있어요. 잃어도 괜찮은 돈만 넣어야 해요.'],
 rate:['금리와 채권','금리가 오르면 이미 발행된 채권의 가격은 내려가요. 반대로 금리가 내리면 채권 가격은 올라요.'],
 divi:['배당과 복리','배당금을 다시 투자하면 그 배당금이 또 배당을 낳아요. 시간이 길수록 차이가 커져요.'],
 fx:['환율과 해외투자','원화로 미국 ETF를 사면 주가뿐 아니라 환율도 수익에 영향을 줘요. 환율이 오르면 원화 수익이 커져요.'],
 scam:['투자 사기 신호','수익 보장, 원금 보장, 오늘만 가능. 이 말들이 함께 나오면 사기를 의심해야 해요.'],
 bubble:['추격 매수와 과열','모두가 이야기할 만큼 오른 뒤에 따라 사면 비싸게 살 위험이 커요.'],
 rebal:['리밸런싱','많이 오른 자산은 덜고 덜 오른 자산은 채워서 처음 정한 비중으로 되돌리는 거예요.'],
 safe:['안전자산','금이나 국채처럼 위기 때 찾는 자산이에요. 다만 이미 많이 오른 뒤엔 한동안 쉬기도 해요.'],
 crash:['폭락과 회복','떨어졌을 때 팔면 손실이 확정되고, 그 뒤의 회복을 놓치기 쉬워요. 위기 땐 금과 채권이 버팀목이 되곤 해요.'],
 cycle:['금리 사이클','금리는 오르고 내리기를 반복해요. 금리가 내려가기 시작하면 채권과 주식에 대체로 순풍이 불어요.'],
 risk:['위험과 수익','기대 수익이 높은 자산일수록 크게 떨어질 수도 있어요. 감당할 수 있는 흔들림만큼만 담는 게 중요해요.']};
let CQ=[];const getCard=k=>'';

/* ---------- 몇 달 뒤에 알려주는 결과 ---------- */
const REV={
 coin:(s,c)=>({t:'그 코인',ago:'석 달 전',b:'그 코인이 석 달 만에 59% 내렸어요.',r:'',vz:lineViz([1,1.25,.75,.41],'코인 가격 (4월 기준)')}),
 ipo:(s,c)=>({vz:`<div class="pos in" style="animation-delay:.6s"><div><small>상장 첫날</small><b class="u">+60%</b></div><div><small>${c===0?'내 수익':'동기 수익'}</small><b class="u">+18만원</b></div></div>`,t:'공모주 상장',ago:'석 달 전',b:'상장 첫날 60% 올랐어요.',r:c===0?'그런데 배정받은 건 단 2주. 수익은 18만원이었다.':'청약한 동기들은 각자 18만원쯤 벌었대요.',u:c===0,card:'ipo'}),
 coin:(s,c)=>({t:'그 코인',ago:'석 달 전',b:'석 달 만에 59% 떨어졌어요.',r:c===2?'안 하길 잘했다. 친구는 요즘 코인 얘기를 안 한다.':'넣은 '+(c===0?'300':'50')+'만원이 '+won(s.coin)+'이 됐다.',u:c===2,card:'spec'}),
 rate:(s,c)=>({t:'금리 인상 그 후',ago:'반년 전',b:'채권 가격이 4% 회복했어요.',r:['버틴 채권이 제자리를 찾았다. 그 사이 이자도 받았다.','판 채권은 그 뒤 4% 올랐다.','금리가 높을 때 산 채권이 4% 올랐다.'][c],u:c!==1,card:'rate'}),
 fx:(s,c)=>({t:'환율 그 후',ago:'반년 전',b:'환율이 다시 내려와 미국 ETF가 원화로 6% 빠졌어요.',r:['오르고 내리고, 결국 제자리 근처.','절반을 팔아둔 덕에 덜 잃었다.','비싼 환율에 더 산 만큼 손해를 봤다.'][c],u:c===1,card:'fx'}),
 scam:(s,c)=>({vz:`<div class="pos in" style="animation-delay:.6s"><div><small>입금</small><b>${c===0?'200만원':'0원'}</b></div><div><small>회수</small><b class="d">0원</b></div></div>`,t:'그 리딩방',ago:'석 달 전',b:'운영자가 잠적했다는 뉴스가 나왔어요.',r:['입금한 200만원은 돌려받지 못했다.','차단하길 정말 잘했다.','신고 덕에 수사가 시작됐대요.'][c],u:c!==0,card:'scam'}),
 rally:(s,c)=>({t:'코스피 그 후',ago:'반년 전',b:'코스피가 고점에서 19% 내려왔어요.',r:['계획대로 간 덕에 크게 흔들리지 않았다.','고점에 더 산 만큼 크게 물렸다.','절반을 팔아둔 덕에 덜 잃었다.'][c],u:c!==1,card:'bubble'}),
 gold:(s,c)=>({t:'금값 그 후',ago:'반년 전',b:'금값은 반년 동안 제자리였어요.',r:['큰 변화 없이 그대로.','고점에 산 금은 그대로 묶여 있다.','판 돈은 그 사이 예금 이자를 받았다.'][c],u:c!==1,card:'safe'}),
 crash:(s,c)=>({t:'폭락 1년 후',ago:'1년 전',b:'주식이 폭락 전 수준을 거의 회복했어요.',r:['버틴 사람은 대부분 회복했다.','쌀 때 더 산 덕에 크게 올랐다.','판 주식은 그 뒤 30% 넘게 올랐다.','폭락 때 시작한 투자가 크게 올랐다.','예금은 그대로, 시장은 회복했다.'][c],u:c!==2&&c!==4,card:'crash'})};

const MU={cma:3.5,kr:5,us:7,bond:3.5,gold:3.5},DD={cma:0,kr:-35,us:-30,bond:-8,gold:-15};
const riskTxt=a=>{const mu=AS.reduce((t,[k])=>t+a[k]/100*MU[k],0),dd=AS.reduce((t,[k])=>t+a[k]/100*DD[k],0);return`<div><small>기대 수익</small><b>연 ${mu.toFixed(1)}%</b></div><div><small>크게 흔들릴 때</small><b class="d">${dd.toFixed(0)}%</b></div>`};
const barH=(a,id)=>`<div class="stk big"${id?` id="${id}"`:''}>${AS.map(([k,,c])=>`<i style="width:${a[k]}%;background:${c}"></i>`).join('')}</div>`;
/* 안전 ↔ 공격 슬라이더 하나 */
const slider=(stk,safe,p0,onOk,label)=>{const w=document.createElement('div');w.className='mix in';
 w.innerHTML=`<div class="mxh"><span>안전</span><b id="mxv"></b><span>공격</span></div><input type="range" min="0" max="100" step="10" value="${p0}" id="mx" aria-label="주식 비중"><div id="mxb"></div><div class="rk" id="mxr" style="grid-template-columns:1fr 1fr"></div><button class="btn" id="ok2" style="margin-top:14px">${label}</button>`;
 SCR().appendChild(w);const upd=()=>{const p=+$('mx').value,a=mixW(stk,safe,p);$('mxv').textContent='주식 '+p+'%';$('mxb').innerHTML=barH(a);$('mxr').innerHTML=riskTxt(a)};$('mx').oninput=upd;upd();
 $('ok2').onclick=()=>{const p=+$('mx').value;w.remove();onOk(p,mixW(stk,safe,p))}};
const nextOrCard=()=>{if(CQ.length)R.card();else go()};
const contBtn=()=>{const bt=document.createElement('button');bt.className='btn in';bt.textContent='계속';bt.style.animationDelay='.3s';bt.style.marginTop='16px';bt.onclick=nextOrCard;(scr.querySelector('.dwb')||scr).appendChild(bt)};

/* 선택지 아래 회색 설명: 비용, 금리, 기간, 위험 같은 정확한 특징만 */
const SUBS={houseA:['보증금 500만 / 월 75만','보증금 500만 / 월 60만 / 통근 50분','전세 1억 / 대출 8,000만 / 목돈 2,000만','주거비 0원 / 왕복 3시간'],
 reg:['수수료 700원 / 10분','확인 안 함'],houseB:['월 15만 / 2인 1실 / 2년','보증금 300만 / 월 45만'],
 phone:['월 8.9만','월 3.3만','월 14.5만 / 24개월 약정'],split:['잔액 그대로 사용',s=>`월급날 ${s.svAmt}만 자동 적금 / 연 3.5%`],
 card:['첫 달 10만 혜택 / 지출 +10%','잔액 한도 내 결제'],ot:['수당 월 +40만 / 퇴근 9시','퇴근 6시'],
 weekend:['KTX 월 40만','KTX 월 20만','추가 비용 0원'],subs:['월 1.5만','월 5.5만'],ipo:['증거금 100만 / 2개월 묶임','비용 0원'],
 wedding:['-30만 / 주말 3번','-15만 / 주말 3번','-9만 / 주말 휴식'],
 bonus:['대출 잔액 상환 / 이자 절감','연 3.5% / 원금 보장','기대수익 연 7% / 변동성 큼',null],
 tax:['소득공제 서류 제출 / 30분','기본공제만'],coin:['300만 / 고위험','50만 / 고위험','비용 0원'],
 coin2:[null,'반등 대기','100만 / 평균 단가 하락'],gym:['월 25만 / 12개월','월 5만','비용 0원'],
 rate:['보유 채권 유지 / 이자 수취','보유 채권 전량 매도','200만 / 높은 금리에 매수'],fraud:['보증금 일부 손실'],
 renewA:['월세 +5만','목돈 1,000만 필요','주거비 0원 / 왕복 3시간'],homeA:['주거비 0원 / 왕복 3시간','보증금 500만 / 월 65만'],
 jeonA:['조건 그대로 2년','전세 1.5억'],dormB:['보증금 300만 / 월 45만','전세 1억 / 목돈 1,000만','2억 / 계약금 3,500만'],
 renewB:['월세 +3만','전세 1억 / 목돈 1,000만','2억 / 계약금 3,500만'],jobA:['월급 +20% / 스톡옵션','월급 유지 / 고용 안정'],
 seoulB:['서울 월세 75만 / 2년','지금 생활 유지'],rate2:['보유 채권 유지','보유 채권 50% 매도','200만 추가'],
 divi:['배당금 전액 재투자','배당금 전액 소비'],ins:['월 2만 / 병원비 보장','월 22만 / 사망 보장 포함','보험료 0원'],
 car:['교통비 유지','1,200만 / 유지비 월 25만','할부 월 65만 60개월 / 유지비 월 25만'],
 fx:['미국 자산 유지','미국 자산 50% 매도','300만 / 환율 1,450원'],fx2:['미국 자산 유지','미국 자산 전량 매도','200만 / 환율 1,300원대'],
 scam:['200만 입금','비용 0원','비용 0원'],rally:['반도체 유지',null,'반도체 50% 매도'],
 rally2:['반도체 유지','반도체 전량 매도','200만 추가'],gold:['금 유지','200만 추가','금 50% 매도'],
 layoff:['공백 1개월','공백 3개월'],grad:['학비 월 25만 / 2년 / 회사 지원','변화 없음'],
 crash:['주식 유지',null,'주식 전량 매도'],crash0:[null,'현금 유지'],crash2:['주식 유지','200만 추가','주식 50% 매도'],
 cut:['포트폴리오 유지','200만 / 금리 하락 수혜','200만 / 회복장 비중 확대']};
const lockN=(app,title,body,next)=>{show('lock',`<div class="lk in"><div class="ld">${s.y}년 ${s.m}월</div><div class="clk">9:41</div></div><div class="grow"></div><button class="notif" id="n" style="animation:in .6s .5s both">${ic(app)}<div><div class="nt"><b>${title}</b><small>지금</small></div><span>${body}</span></div></button>`);$('n').onclick=next};
const R={
home(){const L=lives(),sx=LASTP?LASTP.sex:'f';
 show('',`<div class="stage in"><div class="gnd"></div><div class="trail">${Array.from({length:23},(_,j)=>-168+j*15).map((x,j)=>`<i data-x="${x}" style="left:calc(50% + ${x-5}px);--h:${10+((j*7)%5)*4+(j%3)*2}px;animation-delay:${(j%5)*.28}s"></i>`).join('')}</div>
 ${[-30,0,26].map((x,j)=>`<span class="coinf" style="left:calc(50% + ${x-113}px);animation-delay:${j*.2}s"></span>`).join('')}
 <span class="wbb w1" style="left:calc(50% - 100px)">첫 월급!</span><span class="wbb w2" style="left:50%">야근 3일째...</span><span class="wbb w3" style="left:calc(50% + 50px)">친구 만나는 날</span><div class="walker"><div class="wk">${CH(1,sx,120,'walk')}</div><div class="jy">${MO('money',sx,2,120)}</div><div class="td">${MO('headhold',sx,0,120)}</div><div class="wlo">${MO('call',sx,2,120)}</div></div></div>
 <div class="in" style="animation-delay:.3s;text-align:center"><h1 class="big" style="font-size:clamp(34px,10.5vw,42px);margin:8px 0 0">인생 리허설</h1><p class="p" style="margin:12px 0 0;word-break:keep-all"><b style="color:var(--ink)">인생은 선택의 연속!</b><br>당신의 선택을 계산하는 금융 시뮬레이션으로 고민되는 삶을 미리 살아보세요.</p></div>
 <div class="grow"></div><div class="hm2 in" style="animation-delay:.5s"><button class="btn" id="b">내 미래 살아보기</button><button class="btn ghost" id="lv">살아본 인생</button></div>`);
 $('b').onclick=()=>{i=STEPS.findIndex(x=>x.t==='setup');go()};$('lv').onclick=R.lives;
 const W=scr.querySelector('.walker'),bars=[...scr.querySelectorAll('.trail i')],t0=performance.now();
 const pos=t=>t<1.6?-300+200*t/1.6:t<4.8?-100:t<6.4?-100+100*(t-4.8)/1.6:t<9.28?0:t<10.88?50*(t-9.28)/1.6:t<13.76?50:50+270*(t-13.76)/2.24;
 const tick=()=>{if(!W.isConnected)return;const t=((performance.now()-t0)/1000)%16,p=pos(t);bars.forEach(b=>b.classList.toggle('on',t<15.2&&p>=+b.dataset.x+40));setTimeout(tick,120)};tick()},
setup(){const ED=!!LASTP;const P={...(LASTP||{age:24,sex:'f',work:'big',area:'seoul',inc:5200,cash:700,loan:900}),name:''};if(!ED){P.sex=P.work=P.area=''}let incT=ED;
 const auto=()=>`만 ${P.age}세 ${P.area==='local'?'지방':'서울'} ${WN[P.work]||''}의 삶`;
 const seg=(k,O)=>`<div class="sg2${k==='work'?' w4':''}" data-k="${k}">${O.map(([v,t])=>`<button data-v="${v}" class="${P[k]===v?'sel':''}">${t}</button>`).join('')}</div>`;
 const num=(k,u,mx)=>`<label class="num"><input id="i_${k}" type="number" inputmode="numeric" min="0" max="${mx}" value="${P[k]}"><span>${u}</span><button class="ok" data-n="${k}">다음</button></label>`;
 const Qs=[['age','나이 (만)',num('age','세',39)],['sex','성별',seg('sex',[['f','여자'],['m','남자']])],['work','직업',seg('work',WK.map(w=>[w,WN[w]]))],['area','지역',seg('area',[['seoul','서울'],['local','지방']])],
  ['inc','연소득 (세전)',num('inc','만원',50000)+'<div class="hn" id="net"></div>'],['cash','지금 가진 현금',num('cash','만원',100000)],['loan','갚아야 할 대출',num('loan','만원',100000)],['name','이 삶의 이름',`<input class="txt" id="i_name" maxlength="24" placeholder="${auto()}">`]];
 show('',`<button class="bk" id="bk0" aria-label="처음 화면으로"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2 class="h in">지금의 나</h2><div class="in">${Qs.map(([k,l,h],n)=>`<div class="fq ${ED||!n?'':'hid'}" id="q_${k}"><b>${l}</b>${h}</div>`).join('')}</div>
 <div style="height:18px;flex:none"></div><button class="btn${ED?'':' hid'}" id="go" style="${ED?'':'display:none'}">이 조건으로 살아보기</button><div class="hn" id="er" style="text-align:center"></div>`);
 let at=ED?Qs.length:0;
 const nxt=n=>{if(n<at)return;at=n+1;if(at<Qs.length){const el=$('q_'+Qs[at][0]);el.classList.remove('hid');el.classList.add('rv');setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'center'}),60);const inp=el.querySelector('input');if(inp&&Qs[at][0]!=='name')setTimeout(()=>inp.focus({preventScroll:true}),300)}
  if(at>=Qs.length-1){$('go').style.display='';$('go').classList.add('rv')}if($('i_name'))$('i_name').placeholder=auto()};
 const upd=()=>{$('net').textContent=P.work?`월 실수령 약 ${won(netOf(+$('i_inc').value||0,P.work))}`:''};
 scr.querySelectorAll('.sg2').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{P[g.dataset.k]=b.dataset.v;g.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));if(g.dataset.k==='work'&&!incT){$('i_inc').value=INC0[P.work]}upd();nxt(Qs.findIndex(q=>q[0]===g.dataset.k))}));
 scr.querySelectorAll('.num .ok').forEach(b=>b.onclick=e=>{e.preventDefault();const k=b.dataset.n,v=+$('i_'+k).value;if(k==='age'&&(v<20||v>39)){$('er').textContent='';b.textContent='20~39';setTimeout(()=>b.textContent='다음',1200);return}P[k]=Math.round(v||0);nxt(Qs.findIndex(q=>q[0]===k))});
 scr.querySelectorAll('.num input').forEach(inp=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();inp.parentElement.querySelector('.ok').click()}});
 $('i_inc').oninput=()=>{incT=true;upd()};upd();$('bk0').onclick=()=>{i=0;go()};
 $('go').onclick=()=>{for(const k of['age','inc','cash','loan'])P[k]=Math.round(+$('i_'+k).value||0);
  if(!P.sex||!P.work||!P.area){$('er').textContent='성별, 직업, 지역을 골라주세요.';return}
  if(P.age<20||P.age>39){$('er').textContent='나이는 20세에서 39세 사이로 넣어주세요.';return}
  if(P.inc<=0){$('er').textContent='연소득을 넣어주세요.';return}
  P.name=($('i_name').value||'').trim()||auto();delete P.seed;LASTP={...P};s=start(P);go()}},
opening(){const P=s.pf;const L=[`2027년 2월, 만 ${P.age}세.`,PUBL.includes(P.work)||CORP.includes(P.work)?`${LAB(s)} 첫 출근을 앞두고 있어요.`:P.work==='biz'?'내 가게 문을 막 열었어요.':'연구실 생활이 시작돼요.',`통장엔 ${won(s.cash)}${s.student?`, 갚을 대출은 ${won(s.student)}`:''}.`,`월 실수령은 ${won(s.salary)}이에요.`,`앞으로 6년, 만 ${P.age+6}세가 될 때까지.`,'매 순간의 선택이 쌓여요.','준비됐나요?'];
 show('',`<button class="bk" id="bk1" aria-label="조건 다시 입력"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="grow"></div><h2 class="op-t in" style="text-align:center">${esc(P.name)}</h2><div class="op-c">${CH(1,P.sex,140,'walk')}</div><div class="dlg in" id="dg" style="margin-top:18px"><span id="dt"></span><i class="dnx" id="dn">▼</i></div><div class="grow"></div><button class="btn" id="b" style="visibility:hidden;margin-top:12px">시작하기</button>`);
 setTimeout(()=>{const c=scr.querySelector('.op-c');if(c)c.innerHTML=MO('coffee',P.sex,1,140)},2300);
 let k=0,c=0,tm=null,typing=false;const el=$('dt');
 const line=()=>{if(!$('dt'))return;if(k>=L.length){$('b').style.visibility='visible';$('b').classList.add('in');$('dn').style.visibility='hidden';return}const t=L[k];c=0;typing=true;$('dn').style.visibility='hidden';
  const ty=()=>{if(!$('dt'))return;c++;el.textContent=t.slice(0,c);if(c<t.length){tm=setTimeout(ty,45)}else{typing=false;$('dn').style.visibility='visible';k++;tm=setTimeout(line,1300)}};ty()};
 $('dg').onclick=()=>{clearTimeout(tm);if(typing){el.textContent=L[k];typing=false;$('dn').style.visibility='visible';k++;tm=setTimeout(line,900)}else line()};
 tm=setTimeout(line,1500);$('b').onclick=()=>{clearTimeout(tm);go()};$('bk1').onclick=()=>{clearTimeout(tm);LASTP={...s.pf};i=STEPS.findIndex(x=>x.t==='setup');go()}},
lives(){const L=lives();show('',`<h2 class="h in">살아본 인생</h2>${L.length?L.map((x,k)=>`<button class="lv in" data-k="${k}" style="animation-delay:${k*.06}s"><span class="r">${wonS(x.nw)}</span><b>${esc(x.pf.name||x.lab)}</b><span>${x.lab}, 만 ${x.pf.age}세에서 ${x.pf.age+6}세까지 / ${x.at}</span></button>`).join(''):'<p class="p in">아직 살아본 인생이 없어요.</p>'}<div class="grow"></div><button class="btn ghost" id="hm" style="margin-top:18px">처음 화면</button>`);
 scr.querySelectorAll('.lv').forEach(b=>b.onclick=()=>{const x=L[+b.dataset.k];s=JSON.parse(x.st);s.saved=1;R.ending({view:1})});$('hm').onclick=()=>{i=0;go()}},
intro(){show('lock',`<div class="grow"></div><div class="in"><div style="font-size:15px;font-weight:700;opacity:.9">인생은 선택의 연속</div><h1 class="big" style="margin:10px 0 14px;font-size:clamp(34px,10.5vw,42px);word-break:keep-all">당신의 미래를<br>먼저 살아보세요.</h1><p style="margin:0;opacity:.92">어떤 선택을 할지 고민되시나요?<br>그럼 선택의 결과를 먼저 확인하고 선택하시면 되겠네요.</p></div><div class="grow"></div><button class="btn in" id="b">시작하기</button><div class="hint">prototype version</div>`);$('b').onclick=go},
cam(){stopCam();
 show('',`<h2 class="h in">지금의 나를 찍어볼까요?</h2><p class="p in">이 얼굴로 미래를 살아봐요. 사진은 이 화면 안에서만 쓰고, 저장하거나 보내지 않아요.</p>
 <div class="camw in"><video id="cv" playsinline muted autoplay></video><img id="cpv" alt="찍은 사진" hidden><svg class="guide" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="50" rx="28" ry="36"/></svg><div class="camfb" id="cfb">카메라를 켜는 중이에요.</div></div>
 <div class="grow"></div><div class="camb in"><button class="btn" id="shot" disabled style="opacity:.3">찍기</button><label class="btn ghost" id="pick">사진 고르기<input type="file" accept="image/*" id="fi" hidden></label><button class="lnk" id="skip">사진 없이 그림으로 할게요</button></div>`);
 const v=$('cv'),cp=$('cpv'),fb=$('cfb');
 const crop=(src,w,h,mirror)=>{const n=360,cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d'),m=Math.min(w,h);if(mirror){x.translate(n,0);x.scale(-1,1)}x.drawImage(src,(w-m)/2,(h-m)/2,m,m,0,0,n,n);return cv.toDataURL('image/jpeg',.86)};
 const done=url=>{PHOTO=url;stopCam();v.hidden=true;cp.src=url;cp.hidden=false;fb.textContent='좋아요. 이 얼굴로 시작할게요.';
  $('shot').textContent='이 사진으로 시작';$('shot').disabled=false;$('shot').style.opacity=1;$('shot').onclick=go;
  $('skip').textContent='다시 찍기';$('skip').onclick=()=>{PHOTO=null;R.cam()}};
 $('skip').onclick=()=>{PHOTO=null;stopCam();go()};
 $('fi').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{done(crop(im,im.naturalWidth,im.naturalHeight,false));URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(f)};
 if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){fb.textContent='여기서는 카메라를 쓸 수 없어요. 사진을 고르거나 그림으로 진행해 주세요.';return}
 navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:720},height:{ideal:720}},audio:false}).then(st=>{if(!$('cv')){st.getTracks().forEach(t=>t.stop());return}STREAM=st;v.srcObject=st;v.onloadedmetadata=()=>{v.play();fb.textContent='얼굴을 점선 안에 맞춰 주세요.';$('shot').disabled=false;$('shot').style.opacity=1;$('shot').onclick=()=>done(crop(v,v.videoWidth,v.videoHeight,true))}})
  .catch(()=>{fb.textContent='카메라를 켤 수 없어요. 사진을 고르거나 그림으로 진행해 주세요.'})},
profile(){const F=[['나이','23세'],['지금','대학교 4학년 2학기'],['졸업','2027년 2월'],['모아둔 돈','700만원'],['학자금 대출','900만원'],['고민','서울 대기업 vs 지방 공기업']];
 show('',`<h2 class="h in">지금의 나</h2><p class="p in">prototype version</p><div class="in" style="margin-top:16px">${F.map((f,k)=>`<div class="field"><span>${f[0]}</span><span id="f${k}"></span></div>`).join('')}</div><div class="grow"></div><button class="btn" id="b" style="opacity:.3" disabled>다음</button>`);
 let k=0,c=0;const typ=()=>{if(!$('b'))return;if(k>=F.length){$('b').disabled=false;$('b').style.opacity=1;$('b').onclick=go;return}const el=$('f'+k);el.className='caret';c++;el.textContent=F[k][1].slice(0,c);if(c>=F[k][1].length){el.className='';k++;c=0;setTimeout(typ,160)}else setTimeout(typ,40)};setTimeout(typ,400)},
prio(){const O=[['money','돈','넉넉하게 모으는 것'],['free','여유','내 시간과 마음의 여유'],['health','건강','아프지 않고 체력 있게'],['rel','관계','가족, 친구, 사람들']];prio=[];
 show('',`<h2 class="h in">나에게 중요한 건<br>무엇인가요?</h2><p class="p in">두 가지를 골라주세요. 마지막에 이 기준으로 두 미래를 비춰볼게요.</p><div class="opts">${O.map(o=>`<button class="path in" data-k="${o[0]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div><div class="grow"></div><button class="btn" id="b" disabled style="opacity:.3">다음</button>`);
 scr.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(prio.includes(k))prio=prio.filter(x=>x!==k);else{prio.push(k);if(prio.length>2)prio.shift()}scr.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('sel',prio.includes(x.dataset.k)));$('b').disabled=prio.length<2;$('b').style.opacity=prio.length<2?.3:1});
 $('b').onclick=go},
path(){const card=(r,d)=>`<button class="path in" data-r="${r}">${done[r]?`<span class="tag">살아봤어요</span>`:''}<b>${RN[r]} 합격</b><small>${d}</small></button>`;
 show('',`<h2 class="h in">어떤 삶을<br>살아볼까요?</h2><div class="opts">${card('A','연봉 5,200만원, 서울 자취, 야근 문화')}${card('B','연봉 4,000만원, 지방 혁신도시, 사택 제공')}<button class="path off in" disabled><span class="tag">준비 중</span><b>대학원 진학</b><small>조교 장학금, 2년 뒤 더 높은 출발</small></button></div>${done.A&&done.B?'<div class="grow"></div><button class="btn ghost" id="cp">두 미래 비교하기</button>':''}`);
 scr.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{s=start(b.dataset.r);go()});if($('cp'))$('cp').onclick=()=>R.compare()},
newsv(st){guide('news');const e=EVT(s,st.news),A=ART[e.type](e.mag,e.sec),day=String(3+st.news*4).padStart(2,'0');
 show('msgr',`<div class="mh"><span class="mhb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span><div><b>한빛경제</b><small>경제 뉴스</small></div><span class="mhd">${s.y}.${String(s.m).padStart(2,'0')}</span></div>
 <div class="nwa in"><span class="nbt">속보</span><h2 class="nwt">${NEWSH(s,st.news)}</h2><div class="nwm"><span>${REPT[st.news%REPT.length]} 기자</span><span>입력 ${s.y}.${String(s.m).padStart(2,'0')}.${day} 09:41</span></div>
 <div class="nwi">${(()=>{const k=e.K.length===1?e.K[0]:'spx',p=pathOf(k,e.y,e.m-7,7),lo=Math.min(...p),hi=Math.max(...p),X=j=>12+j/(p.length-1)*296,Y=v=>92-(v-lo)/(hi-lo||1)*70;return`<svg viewBox="0 0 320 110" width="100%" height="120" preserveAspectRatio="none" aria-hidden="true"><rect width="320" height="110" fill="#f6f6f7"/><polyline points="${p.map((v,j)=>X(j).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="${p[p.length-1]>=p[p.length-2]?'#ff6a3d':'#16181f'}" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><text x="12" y="20" font-size="12" font-weight="700" fill="#6b7078">${SN(k)}</text></svg>`})()}</div>
 ${A.map(t=>`<p class="nwp">${t}</p>`).join('')}</div><div class="grow"></div>`);contBtn()},
lock(st){if(st.pre)st.pre(s);setTimeout(()=>guide('lock'),1200);
 show('lock',`<div class="lk in"><div class="ld">${s.y}년 ${s.m}월</div><div class="clk">9:41</div></div><div class="grow"></div><button class="notif" id="n" style="animation:in .6s .5s both">${ic(st.app)}<div><div class="nt"><b>${st.title}</b><small>지금</small></div><span>${V(st.body,s)}</span></div></button>`);
 $('n').onclick=()=>{org={k:'n',app:st.app,title:st.title,body:V(st.body,s)};const b=snap(s);if(st.fx){FX(st.fx,s);fix(s)}const d=delta(b,snap(s));if(st.check)R.checkup(st,d);else if(st.bday)R.bday(st,d);else if(st.note)R.note(st,d);else if(st.news!==undefined)R.newsv(st);else go()}},
call(st){const L=V(st.lines,s);
 show('call',`<div class="grow"></div><div style="text-align:center" class="in"><div style="opacity:.7;font-size:14px">휴대전화</div><div class="ring"><div class="cav">${st.who[0]}</div></div><div style="font-size:30px;font-weight:700">${st.who}</div><div style="opacity:.7;margin-top:4px">전화가 왔어요</div></div><div class="grow"></div><button class="ans in" id="ans" aria-label="받기"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></button><div class="hint" style="opacity:.75">받기</div>`);
 $('ans').onclick=()=>{show('call',`<div style="text-align:center;margin-top:10px"><div class="cav sm">${st.who[0]}</div><b style="font-size:20px">${st.who}</b><div id="tm" style="opacity:.7;font-size:14px">00:00</div></div><div class="chat" id="c" style="margin-top:24px"></div><div class="grow"></div><button class="end" id="b" style="visibility:hidden">통화 종료</button>`);
  let sec=0;const tmr=setInterval(()=>{if(!$('tm')){clearInterval(tmr);return}sec++;$('tm').textContent='00:'+String(sec).padStart(2,'0')},1000);
  let k=0,t;const add=()=>{if(!$('c'))return;if(k>=L.length){$('b').style.visibility='visible';return}const d=document.createElement('div');d.className='bub cb in';d.textContent=L[k++];$('c').appendChild(d);t=setTimeout(add,1100)};t=setTimeout(add,400);
  scr.onclick=e=>{if(e.target.id==='b')return;clearTimeout(t);add()};$('b').onclick=()=>{clearInterval(tmr);org={k:'c',title:st.who+((st.who.charCodeAt(st.who.length-1)-44032)%28?'과':'와')+' 통화',body:'통화 시간 00:'+String(sec).padStart(2,'0')};const b=snap(s);if(st.fx){FX(st.fx,s);fix(s)}if(st.note)R.note(st,delta(b,snap(s)));else go()}}},
group(st){const M=V(st.msgs,s);if(!st._n){lockN('메시지',st.room,M[0][0]+': '+M[0][2],()=>{st._n=1;R.group(st);st._n=0});return}org=null;
 show('msgr',`<div class="mh"><span class="mhb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span><div><b>${st.room}</b><small>${M.length+1}명</small></div><span class="mhd">${s.y}.${String(s.m).padStart(2,'0')}</span></div><div class="chat" id="c"></div><div class="grow"></div>`);
 let k=0,t,dn=0;const add=()=>{if(!$('c'))return;if(k>=M.length){if(!dn){dn=1;contBtn()}return}const m=M[k++];const d=document.createElement('div');d.className='gm in';d.innerHTML=`${AVA(m[1],34)}<div><small>${m[0]}</small><div class="bub">${m[2]}</div></div>`;$('c').appendChild(d);t=setTimeout(add,900)};t=setTimeout(add,300);
 scr.onclick=e=>{if(e.target.closest('.btn'))return;clearTimeout(t);add()}},
feed(st){if(!st._n){lockN('피드',st.who,'새 게시물: '+st.cap,()=>{st._n=1;R.feed(st);st._n=0});return}org=null;
 const PUT=(svg,x,y)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" `);const IMG={gym:`<rect width="300" height="220" fill="#fff1ea"/><rect x="20" y="196" width="260" height="4" rx="2" fill="#d8dbe0"/><text x="150" y="36" text-anchor="middle" font-size="20" font-weight="800" fill="#ff6a3d">BODY PROFILE</text>${PUT(MO('clap','f',2,130),85,50)}<g transform="translate(232 150)"><rect x="-4" y="-2" width="34" height="5" fill="#16181f"/><rect x="-10" y="-9" width="8" height="19" rx="2" fill="#16181f"/><rect x="26" y="-9" width="8" height="19" rx="2" fill="#16181f"/></g>`,
  coin:`<rect width="300" height="220" fill="#101828"/><text x="24" y="44" font-size="15" font-weight="700" fill="#98a2b3">MY COIN</text><text x="24" y="78" font-size="30" font-weight="800" fill="#22c55e">+214.6%</text><polyline points="24,190 60,184 96,176 120,180 150,150 178,140 200,110 226,96 250,60 276,44" fill="none" stroke="#22c55e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="276" cy="44" r="6" fill="#22c55e"/>`,
  car:`<rect width="300" height="220" fill="#fff1ea"/><rect x="20" y="196" width="260" height="4" rx="2" fill="#d8dbe0"/><g transform="translate(110 112) scale(.82)" stroke="#16181f" stroke-width="2.6"><path d="M10 70h200v-26c0-10-6-16-16-18l-34-6-22-26H72L44 22 16 30C10 32 6 38 6 46v24z" fill="#ff6a3d"/><path d="M80 12h52l18 20H64z" fill="#fff"/><circle cx="58" cy="74" r="20" fill="#16181f"/><circle cx="160" cy="74" r="20" fill="#16181f"/><circle cx="58" cy="74" r="7" fill="#fff"/><circle cx="160" cy="74" r="7" fill="#fff"/></g>${PUT(MO('vsign','m',2,100),12,78)}<text x="150" y="36" text-anchor="middle" font-size="20" font-weight="800" fill="#ff6a3d">MY FIRST CAR</text>`}[st.img];
 show('msgr',`<div class="mh"><span class="mhb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></span><div><b>피드</b><small>${st.who}</small></div><span class="mhd">${s.y}.${String(s.m).padStart(2,'0')}</span></div><div class="post in"><div class="ph">${AVA(st.hair,36)}<div><b>${st.who}</b><small>2시간 전</small></div></div><svg viewBox="0 0 300 220" class="pimg">${IMG}</svg><div class="pb"><span class="heart">♥</span> 좋아요 ${st.likes}개</div><p>${st.cap}</p></div><div class="grow"></div>`);contBtn()},
checkup(st,d){const bad=s.health<45,mid=s.health<62,lg=x=>s.log.includes(x);
 const sleep=Math.max(4.5,7.5-(lg('ot')?1.3:0)-(s.job?.6:0)-(s.house==='home'?.8:0)+(lg('gym')?.3:0)),fa=fitAge(s)-2,str=Math.round(100-s.free);
 const bp=bad?'141/92':mid?'128/84':'114/74',gl=bad?112:mid?101:88;
 const rows=[['혈압',bp,'120/80 미만',bad?'d':mid?'w':'u'],['공복혈당',gl+' mg/dL','100 미만',gl>=100?(gl>=110?'d':'w'):'u'],['체력 나이',fa+'세','실제 '+AG(s)+'세',fa<=AG(s)?'u':fa<=AG(s)+4?'w':'d'],['평균 수면',sleep.toFixed(1)+'시간','7시간 이상',sleep>=7?'u':sleep>=6?'w':'d'],['스트레스 지수',str+'점','40점 미만',str<40?'u':str<58?'w':'d'],['요추 MRI',bad?'L4-5 추간판 탈출':'이상 없음','',bad?'d':'u']];
 const J={u:'정상',w:'주의',d:'이상'};
 const why=[lg('ot')&&['야근하는 저녁','d'],s.job&&['바쁜 스타트업','d'],s.house==='home'&&['왕복 3시간 통근','d'],lg('gym')&&['꾸준한 운동','u'],lg('run')&&['러닝 크루','u'],lg('trip')&&['여행으로 재충전','u'],s.free<42&&['쉴 틈 없는 일상','d']].filter(Boolean);
 const stamp=bad?['유소견','#8a8f98']:mid?['정상B','#d98a00']:['정상A','#ff6a3d'];
 const one=bad?'허리 디스크가 의심돼요.':mid?'조금씩 지쳐가고 있어요.':'건강해요. 잘 지내고 있어요.';
 show('',`${hud(bad?'hurt':mid?'tired':'good')}${dock('병원')}<p class="ck1 in">${one}</p><div class="sheet in" style="animation-delay:.4s"><div class="sh"><b>건강검진 결과 통보서</b><small>국민건강보험</small></div>
 <div class="who2"><span>성명 <b>나</b></span><span>나이 <b>만 ${AG(s)}세</b></span><span>검진일 <b>2031.04.12</b></span></div>
 <table class="kt"><thead><tr><th>항목</th><th>결과</th><th>참고치</th><th>판정</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td class="j ${r[3]}">${J[r[3]]}</td></tr>`).join('')}</tbody></table>
 <div class="op"><small>의사 소견</small>${bad?'<b class="d">요추 추간판 탈출증(허리 디스크) 소견. 정형외과 정밀검사 및 치료가 필요합니다.</b>':mid?'큰 이상은 없으나 수면과 스트레스 관리가 필요합니다.':'전반적으로 건강한 상태입니다. 지금의 생활습관을 유지하세요.'}<div class="stamp" style="color:${stamp[1]};border-color:${stamp[1]}">${stamp[0]}</div></div>
 <div class="sh2">이렇게 나온 이유</div><div class="chips">${why.length?why.map(w=>`<span class="chip ${w[1]}">${w[0]} ${w[1]==='u'?'▲':'▼'}</span>`).join(''):'<span class="chip" style="border-color:var(--ln)">특별한 원인 없음</span>'}</div></div><div class="grow"></div>`);contBtn()},
bday(st,d){const n=Math.min(8,ppl(s));const P=[['엄마','생일 축하해! 밥은 꼭 챙겨 먹고.'],['민지','생일 축하해!! 이번 주에 밥 먹자'],['대학 동기 수빈','축하해~ 선물 보냈어'],['회사 동기 지훈','생축! 오늘은 칼퇴해'],['아빠','생일 축하한다'],['고등학교 친구 준호','벌써 '+AG(s)+'살이네, 축하해'],['러닝 크루 하나','축하해요! 주말에 같이 뛰어요'],['팀 선배','생일 축하해요, 오늘은 일찍 들어가요']];
 show('',`${hud()}${dock('캘린더')}<p class="h in">오늘은 내 생일</p><div class="chat" id="c" style="margin-top:14px"></div><div id="sum"></div><div class="grow"></div>`);
 let k=0;const add=()=>{if(!$('c'))return;if(k>=n){$('sum').innerHTML=`<div class="res in"><div class="t">${n>=5?'케이크 위 촛불이 '+AG(s)+'개. 이 사람들이 내 재산이다.':n>=3?'조용하지만 따뜻한 생일.':'바빴던 몇 년 동안 연락이 하나둘 끊겼다.'}</div><div class="chips" style="margin-top:12px"><span class="chip ${n>=4?'u':'d'}">관계 ${n>=4?'▲':'▼'}</span></div><div class="mo"><div><span>축하 메시지</span><b>${n}개</b></div></div></div>`;$('sc').outerHTML=scene(s,n>=5?'together':n<3?'tired':'idle');contBtn();SCR().scrollTop=SCR().scrollHeight;return}const m=P[k++];const el=document.createElement('div');el.className='bub in';el.style.cssText='padding:8px 13px;font-size:14px';el.innerHTML=`<b style="font-size:12px;color:var(--mu)">${m[0]}</b> ${m[1]}`;$('c').appendChild(el);SCR().scrollTop=SCR().scrollHeight;setTimeout(add,450)};setTimeout(add,500)},
note(st,d){const n=st.note;
 show('',`${hud(V(st.pose,s)||derive(n.g,n.l,d))}${dock(st.app)}<div class="res in" style="margin-top:4px"><div class="t">${V(n.res,s)}</div>${tagM(n.g,n.l,d)}</div><div class="grow"></div>`);contBtn()},
choice(st){const L=V(st.lines,s);setTimeout(()=>guide('hud','status','choice'),900);
 show('',`${hud('think')}${L.map((l,k)=>`<p class="${k?'h2':'h'} in" style="animation-delay:${k*.3}s">${l}</p>`).join('')}${st.viz?st.viz(s):''}<div class="opts" id="o"></div><div class="grow"></div>`);
 OPTS(st,s).forEach((op,k)=>{const n=op.need?op.need(s):'';if(/^보유 .*없음$/.test(n))return;const b=document.createElement('button');b.className='opt in';b.style.animationDelay=(L.length*.3+k*.08)+'s';const sb=n||(V((SUBS[st.id]||[])[k],s)??V(op.sub,s))||'';b.innerHTML=`<span>${OPT(st,op)}</span>${sb?`<em>${sb}</em>`:''}`;b.disabled=!!n;b.onclick=()=>pick(st,op,k);$('o').appendChild(b)})},
reveal(it){const v=REV[it.k](s,it.c);
 show('lock',`<div class="lk in"><div class="ld">${s.y}년 ${s.m}월</div><div class="clk">9:41</div></div><div class="grow"></div><button class="notif" id="n" style="animation:in .6s .5s both">${ic('증권')}<div><div class="nt"><b>${v.t}</b><small>${v.ago} 그 선택</small></div><span>${v.b}</span></div></button>`);
 $('n').onclick=()=>{org=null;
  show('',`${hud(v.u?'good':'tired')}${dock('증권')}<div class="ago in">${v.ago} 선택</div><p class="h in" style="animation-delay:.2s">${v.b}</p>${v.vz||''}${v.r?`<div class="res in" style="animation-delay:.9s"><div class="t">${v.r}</div></div>`:''}<div class="grow"></div>`);
  getCard(v.card);contBtn()}},
alloc(st){guide('alloc');let auto=0,stock=60;const sel=new Set();const R10=v=>Math.max(10,Math.round(v/10)*10);
 const CLS=()=>{const R=100-stock,b=Math.round(R*.6),g=Math.round(R*.25);return[['주식',stock,'#ff6a3d'],['채권',b,'#16181f'],['금',g,'#a3a8b0'],['예금',R-b-g,'#dfe1e5']]};
 const step1=()=>{show('',`${hud('think')}<p class="h in">매달 얼마를 투자할까요?</p><p class="h2 in" style="animation-delay:.2s">월 실수령 ${won(s.salary)}</p><div class="opts" id="o"></div><div class="grow"></div>`);
  [[R10(s.salary*.1),'10%'],[R10(s.salary*.2),'20%'],[R10(s.salary*.3),'30%'],[0,'']].forEach(([v,p],k)=>{const b=document.createElement('button');b.className='opt in';b.style.animationDelay=(.3+k*.08)+'s';b.innerHTML=v?`<span>월 ${won(v)}</span><em>실수령의 ${p}</em>`:'<span>지금은 안 함</span>';b.onclick=()=>{auto=v;v?step2():finish()};$('o').appendChild(b)})};
 const bar=()=>CLS().filter(x=>x[1]>0).map(([n,v,c])=>`<i style="width:${v}%;background:${c}"></i>`).join('');
 const lgd=()=>CLS().map(([n,v,c])=>`<span><i style="background:${c}"></i>${n} ${v}%</span>`).join('');
 const step2=()=>{show('',`${hud('think')}<p class="h in">자산배분</p><p class="h2 in" style="animation-delay:.2s">주식은 미국 주식이에요. 주식, 채권, 금, 예금 비중을 정해요.</p>
  <div class="res in" style="animation-delay:.3s"><div class="stk big" id="pb">${bar()}</div><div class="lgd" id="lg">${lgd()}</div>
  <div class="rgw" id="rgw"><div class="rgh" id="rgh"><span>‹</span>밀어서 조절<span>›</span></div><input type="range" id="rg" min="0" max="100" step="10" value="${stock}" class="rng" aria-label="주식 비중"></div><div class="rngl"><span>안전</span><span>공격</span></div></div>
  <div class="grow"></div><button class="btn in" id="ok" style="animation-delay:.6s">다음</button>`);
  const setS=v=>{stock=v;$('rg').value=v;$('pb').innerHTML=bar();$('lg').innerHTML=lgd()};let used=false;$('rg').oninput=e=>{used=true;$('rgw').classList.remove('lure');setS(+e.target.value)};
  [[900,80],[1300,40],[1700,60]].forEach(([t,v])=>setTimeout(()=>{if(!used&&$('rg'))setS(v)},t));setTimeout(()=>{if(!used&&$('rgw'))$('rgw').classList.add('lure')},1900);$('ok').onclick=()=>stock?step3():finish()};
 const step3=()=>{show('',`${hud('think')}<p class="h in">주식 ${stock}%를 어디에 담을까요?</p><p class="h2 in" style="animation-delay:.2s">미국 섹터 ETF, 최대 3개</p><div class="sec2" id="ac"></div><div class="grow"></div><button class="btn in" id="ok" style="animation-delay:1.2s;opacity:.35" disabled>담기</button>`);
  STK.forEach((k,j)=>{const[,n,,d]=AS.find(x=>x[0]===k);const b=document.createElement('button');b.className='scd in';b.style.animationDelay=(.3+j*.07)+'s';b.innerHTML=`<b>${n}</b><small>${d}</small>`;b.onclick=()=>{if(sel.has(k))sel.delete(k);else if(sel.size<3)sel.add(k);scr.querySelectorAll('.scd').forEach((x,i)=>x.classList.toggle('sel',sel.has(STK[i])));$('ok').disabled=!sel.size;$('ok').style.opacity=sel.size?1:.35};$('ac').appendChild(b)});
  $('ok').onclick=finish};
 const finish=()=>{const a={...H0()};if(!auto){a.cma=100}else{const C=CLS();a.bond=C[1][1];a.gold=C[2][1];a.cma=C[3][1];if(stock&&sel.size)sel.forEach(k=>a[k]=stock/sel.size);else a.cma+=stock}
  const v={a,auto};applyAlloc(s,v);fix(s);s.picks[st.id]=v;
  s.marks.push({id:st.id,t:s.y*12+s.m-1,label:`${s.y}년 ${s.m}월, ${st.lab}: ${auto?'월 '+won(auto)+' 주식 '+stock+'% '+[...sel].map(SN).join(' '):'예금'}`});
  if(sel.size>=3)s.beh.push('div');if(!auto)s.beh.push('cash');
  const C=CLS(),ks=STK.filter(k=>a[k]>0);
  show('',`${hud(auto?'good':'idle')}<p class="h in">${auto?`매달 ${won(auto)}씩<br>자동 투자돼요.`:'일단 예금에 둘게요.'}</p>
  ${auto?`<div class="res in" style="animation-delay:.3s"><div class="sh3" style="margin:0 0 6px">자산배분</div><div class="stk big" id="pb">${C.filter(x=>x[1]>0).map(([n,v,c])=>`<i style="width:0;background:${c}" data-w="${v}"></i>`).join('')}</div><div class="lgd">${lgd()}</div>
  ${ks.length?`<div class="sh3" style="margin:14px 0 6px">주식 안 섹터</div><div class="stk big" id="pb2">${ks.map((k,j)=>`<i style="width:0;background:${['#ff6a3d','#ff9b7a','#ffc6b2'][j]}" data-w="${100/ks.length}"></i>`).join('')}</div><div class="lgd">${ks.map((k,j)=>`<span><i style="background:${['#ff6a3d','#ff9b7a','#ffc6b2'][j]}"></i>${SN(k)} ${Math.round(a[k])}%</span>`).join('')}</div>`:''}</div>`:''}<div class="grow"></div>`);
  setTimeout(()=>scr.querySelectorAll('#pb i,#pb2 i').forEach(x=>x.style.width=x.dataset.w+'%'),400);contBtn()};
 step1()},
acctchk(st){guide('acct');const A=acc(s),P=s.Pin-s.Pout,dr=drift(s);let H=s.hist.filter(h=>h.a>1);if(H.length<2)H=[{t:s.y*12+s.m-2,a:A,p:P},{t:s.y*12+s.m-1,a:A,p:P}];
 const t0=H[0].t,t1=H[H.length-1].t,hi=Math.max(...H.map(h=>Math.max(h.a,h.p))),X=t=>(t-t0)/(t1-t0||1)*330+8,Y=v=>118-v/hi*108;
 const EV=EVS(s).map(e=>[e.t-1,e.n]).filter(e=>e[0]>=t0&&e[0]<=t1);
 const rows=AS.filter(([k])=>s.h[k]>1),mx=Math.max(...rows.map(([k])=>s.h[k]));
 show('',`${hud('think')}<p class="h in">내 투자 계좌</p>
 <div class="acth in" style="animation-delay:.2s"><b>${won(A)}</b></div><div class="pos in" style="animation-delay:.25s;margin-top:4px"><div><small>누적 수익률 ${Q('twr')}</small><b class="${idxR(s,0)>=0?'u':'d'}">${pct(idxR(s,0))}</b></div><div><small>올해 수익률 ${Q('ytd')}</small><b class="${idxR(s,1)>=0?'u':'d'}">${pct(idxR(s,1))}</b></div></div>
 <div class="pos in" style="animation-delay:.3s;margin-top:6px"><div><small>투자원금 ${Q('prin')}</small><b>${won(P)}</b></div><div><small>평가손익 ${Q('pnl')}</small><b class="${A>=P?'u':'d'}">${sg(Math.round(A-P))}</b></div></div>
 <svg class="in" viewBox="0 0 346 150" width="100%" height="150" style="margin-top:10px;animation-delay:.4s" aria-hidden="true"><polyline points="${H.map(h=>X(h.t).toFixed(1)+','+Y(h.p).toFixed(1)).join(' ')}" fill="none" stroke="#b9bdc4" stroke-width="2" stroke-dasharray="4 4"/><polyline class="draw" pathLength="1" stroke-dasharray="1" points="${H.map(h=>X(h.t).toFixed(1)+','+Y(h.a).toFixed(1)).join(' ')}" fill="none" stroke="#ff6a3d" stroke-width="3" stroke-linejoin="round"/>${EV.map(e=>{const h=H.reduce((a,b)=>Math.abs(b.t-e[0])<Math.abs(a.t-e[0])?b:a);return`<circle cx="${X(h.t)}" cy="${Y(h.a)}" r="4.5" fill="#fff" stroke="#16181f" stroke-width="2"/><text x="${X(h.t)}" y="${Y(h.a)+18}" font-size="10" text-anchor="${X(h.t)>290?'end':X(h.t)<40?'start':'middle'}" fill="#3b3f47">${e[1]}</text>`}).join('')}</svg>
 <div class="lg2 in" style="animation-delay:.6s"><span><i style="background:#ff6a3d"></i>평가금액</span><span><i style="background:#b9bdc4"></i>투자원금</span></div>
 ${clsV(s)}<div class="sh3 in" style="animation-delay:.75s">종목별</div><div class="srow in" style="animation-delay:.8s">${rows.map(([k,n,c])=>{const r=s.P[k]>0?s.h[k]/s.P[k]-1:0;return`<div class="sr"><span>${n}</span><div class="srb"><i style="width:${s.h[k]/mx*100}%;background:${r>=0?'#ff6a3d':'#a3a8b0'}"></i></div><b>${won(s.h[k])}</b><em class="${r>=0?'u':'d'}">${pct(r)}</em></div>`}).join('')}</div>
 ${dr>=10?`<div class="rbq in" style="animation-delay:1s"><p>${SN(driftK(s))} 비중이 목표 ${Math.round(s.alloc[driftK(s)])}%에서 ${Math.round(s.h[driftK(s)]/A*100)}%가 됐어요.</p><div class="rb2" id="o"><button class="btn" id="rb1">리밸런싱</button><button class="btn ghost" id="rb0">보유 유지</button></div></div>`:''}<div class="grow"></div>`);
 const done_=v=>{s.picks[st.id]=v;if(v){rebal(s);s.beh.push('rebal');s.marks.push({id:st.id,t:s.y*12+s.m-1,label:`${s.y}년 ${s.m}월, 리밸런싱`})}fix(s);$('o').outerHTML=`<div class="res in" style="margin-top:10px"><div class="t">${v?'목표 비중으로 맞췄다.':'지금 비중을 유지했다.'}</div></div>`;contBtn()};
 if(dr>=10){$('rb1').onclick=()=>done_(1);$('rb0').onclick=()=>done_(0)}else contBtn();const ch=[...SCR().children],a0=ch.findIndex(x=>x.classList.contains('acth'));stage(ch.slice(a0+1),900)},
loading(){show('wl',`<div class="ld3"><div class="in" style="font-weight:700;color:var(--mu)">6년이 지났어요</div><div class="in" style="font-size:60px;font-weight:800;letter-spacing:-2px;color:#ff6a3d;animation-delay:.2s">2033</div><div class="ldw"><div class="gnd2"></div><div class="wk2">${CH(1,s.pf.sex,100,'walk')}</div></div><p class="in" style="font-size:18px;font-weight:700;line-height:1.5;animation-delay:.5s">만 ${EA(s)}세의 나를<br>만나러 가는 중</p></div>`);setTimeout(go,3600)},
ledger(){guide('ledger');const l=s.ledger,mx=Math.max(...l.it.map(x=>x[1]));
 show('',`${hud()}<div class="app in">${ic('은행')}은행</div><h2 class="h in">이번 달 가계부</h2><div class="led in"><div class="row"><span>월급</span><span class="pl">+${won(l.inc)}</span></div>${l.it.map(x=>`<div class="row"><span>${x[0]}</span><span class="mi">-${won(x[1])}</span></div><div class="expbar" style="width:${x[1]/mx*100}%"></div>`).join('')}${l.sv?`<div class="row"><span>자동 적금</span><span class="mi">-${won(l.sv)}</span></div>`:''}${l.inv?`<div class="row"><span>자동 투자</span><span class="mi">-${won(l.inv)}</span></div>`:''}<div class="row tot"><span>통장에 남은 돈</span><span>${won(l.inc-l.out-l.sv-(l.inv||0))}</span></div></div><div class="grow"></div><button class="btn" id="b" style="margin-top:16px">다음</button>`);$('b').onclick=go},
chat(st){const L=V(st.lines,s);
 show('',`${hud()}<div class="who in">${face(40,FUT)}<div>만 ${EA(s)}세의 나<br><small style="color:var(--mu);font-weight:500">2033년에서 온 메시지</small></div></div><div class="chat" id="c"></div><div class="grow"></div><button class="btn" id="b" style="visibility:hidden">계속하기</button>`);
 let k=0,t;const add=()=>{if(k>=L.length){const tt=document.createElement('div');tt.className='ctm in';tt.textContent='방금';$('c').appendChild(tt);$('b').style.visibility='visible';return}const d=document.createElement('div');d.className='bub in';d.textContent=L[k++];$('c').appendChild(d);t=setTimeout(add,900)};t=setTimeout(add,300);
 scr.onclick=e=>{if(e.target.id==='b')return;clearTimeout(t);add()};$('b').onclick=go},
jump(st){const TO=V(st.to,s),from=s.y*12+s.m-1,to=TO[0]*12+TO[1]-1;advance(s,TO[0],TO[1]);
 if(!st.chap){go();return}guide('chap');
 show('lock',`<div class="grow"></div><div style="text-align:center"><div class="in" style="font-weight:700;opacity:.9">${V(st.chap,s)}</div><div class="big" id="d" style="font-size:56px;margin:8px 0">${Math.floor(from/12)}</div><div class="in" style="opacity:.9">${V(st.sub,s)}</div></div><div class="grow"></div>`);
 let v=from;const n=Math.max(1,to-from),dt=Math.max(80,Math.min(260,2600/n)),D=$('d');D.innerHTML=`<span class="ry">${Math.floor(v/12)}</span>.<span class="rm">${String(v%12+1).padStart(2,'0')}</span>`;
 const run=()=>{if(!$('d'))return;const y0=Math.floor(v/12);v++;const y=Math.floor(v/12),mm=String(v%12+1).padStart(2,'0');D.querySelector('.rm').outerHTML=`<span class="rm roll">${mm}</span>`;if(window.SNDX)SNDX.play('tick');if(y!==y0)D.querySelector('.ry').outerHTML=`<span class="ry roll">${y}</span>`;if(v<to)setTimeout(run,dt);else{if(window.SNDX)setTimeout(()=>SNDX.play('ding'),150);setTimeout(go,1100)}};setTimeout(run,600)}
};
const ART={rate_up:(m)=>[`한국은행 금융통화위원회는 기준금리를 ${m} 인상했다고 밝혔다.`,'물가 상승 압력이 여전히 높다는 판단이다. 시장금리가 오르면서 채권 가격은 하락했고 성장주도 약세를 보였다.'],
 rate_dn:(m)=>[`한국은행이 기준금리를 ${m} 인하했다.`,'경기 둔화 우려에 선제 대응한 것으로 풀이된다. 채권 가격이 오르고 성장주가 반등했다.'],
 fx_up:(m)=>[`원/달러 환율이 장중 ${m}을 넘어섰다.`,'달러 강세가 이어지며 해외 자산의 원화 환산 가치가 크게 올랐다. 수입 물가 부담도 커질 전망이다.'],
 fx_dn:(m)=>[`원/달러 환율이 ${m}까지 내려왔다.`,'원화 강세로 미국 주식의 원화 환산 수익률은 줄었다. 해외여행과 수입 물가에는 호재다.'],
 boom:(m,sec)=>[`${SN(sec)} 섹터가 석 달 새 큰 폭으로 올랐다.`,'실적 기대가 커지며 개인 투자자 자금이 몰리고 있다. 일각에서는 과열을 경고하는 목소리도 나온다.'],
 shock:(m,sec)=>[`${SN(sec)} 섹터가 실적 충격에 하루 만에 급락했다.`,'예상보다 부진한 실적에 규제 소식까지 겹쳤다. 전문가들은 당분간 변동성이 이어질 수 있다고 봤다.'],
 gold_up:()=>['국제 금값이 사상 최고치를 다시 썼다.','불확실성이 커지며 안전자산으로 돈이 몰리고 있다.'],
 oil_up:()=>['국제 유가가 배럴당 100달러를 넘어섰다.','에너지 기업 주가는 올랐지만 소비재와 운송 업종은 비용 부담에 약세를 보였다.'],
 crash:(m)=>[`글로벌 증시가 ${m}을 겪으며 주요 지수가 크게 하락했다.`,'공포 지수가 치솟았고 대부분의 섹터가 동반 약세를 보였다. 채권과 금으로 자금이 이동하고 있다.'],
 bull:()=>['미국 증시가 석 달째 상승하며 사상 최고치를 경신했다.','기업 실적 호조와 투자 심리 개선이 맞물렸다.'],
 recess:()=>['경기침체 우려가 커지며 경기민감주가 약세를 보였다.','소비와 투자 지표가 동시에 둔화했다. 필수소비재와 유틸리티 같은 방어주는 상대적으로 선방했다.'],
 infl:()=>['소비자물가 상승률이 시장 예상을 크게 웃돌았다.','추가 긴축 우려에 채권과 성장주가 동시에 흔들렸다. 에너지와 원자재는 강세를 보였다.']};
const REPT=['김지수','박서준','이하은','정민호','최유진','한도윤'];
const JS=(w,p)=>{const t=String(w).replace(/[\s)\]]+$/,'');const c=t.charCodeAt(t.length-1);let b;if(c>=0xAC00&&c<=0xD7A3)b=(c-0xAC00)%28!==0;else if(/[0-9]$/.test(t))b='0136780'.includes(t.slice(-1))&&t.slice(-1)!=='2';else b=/[lmnr]$/i.test(t);const P={이가:['이','가'],을를:['을','를'],은는:['은','는'],과와:['과','와'],으로:['으로','로']}[p];return w+(p==='으로'&&c>=0xAC00&&(c-0xAC00)%28===8?'로':P[b?0:1])};
const NEWSH=(s,i)=>{const e=EVT(s,i),D=EVD[e.type];return D.hd(e.mag,e.sec)};
const KN=e=>e.K===STK?(e.type.startsWith('fx')?'미국 주식':'주식'):e.K===USS?'미국 자산':e.K.length===1?SN(e.K[0]):'주식';
const held=(s,e)=>e.K.reduce((a,k)=>a+s.h[k],0);
const NEWSL=(s,i,f)=>{const e=EVT(s,i),D=EVD[e.type];if(!f)return D.ln(e.mag,e.sec);
 const o=e.fu.out,nm=KN(e),up=(e.dir>0)===(e.fu.f>=0);const mv=o==='횡보'||o==='유지'?`${JS(nm,'이가')} 제자리걸음이에요.`:up?`${JS(nm,'이가')} 다시 오르고 있어요.`:`${JS(nm,'이가')} 다시 내리고 있어요.`;
 return[`${D.n} 뒤 몇 달이 지났어요.`,mv]};
const NAMT=s=>Math.max(100,Math.round(s.salary*.6/10)*10);
const NEWSO=(s,i,f)=>{const e=EVT(s,i),nm=KN(e),hk=held(s,e)>=1,down=f?((e.dir>0)!==(e.fu.f>=0)&&e.fu.f!==0):e.dir<0,amt=NAMT(s);
 const bt=e.buy==='mix'?'주식':e.buy==='bond'?'채권':SN(e.buy),bnew=e.buy==='mix'?stk(s)<1:s.h[e.buy]<1;
 return[
 {t:hk?'보유 유지':'관망',sub:hk?'계획대로':'지켜본다',fx:s=>{s.free-=down?2:0;if(e.type==='crash'&&!f&&held(s,e)>=1)s.beh.push('hold')},g:hk?['여유|흔들리지 않음']:['여유|마음 편함'],l:hk&&down?['여유|계속 신경 쓰임']:[],res:hk?'계획대로 간다.':'지켜보기로 했다.'},
 {t:down?`${nm} 손절매`:`${nm} 차익실현`,sub:down?'전량 매도':'50% 매도',need:s=>held(s,e)<1?`보유 ${nm} 없음`:'',fx:s=>{sellG(s,e.K,down?1:.5);s.free+=1;s.beh.push(down?'panic':'take');if(down&&e.K===STK)s.log.push('sell')},g:down?['여유|더는 안 봐도 됨']:['돈|수익 확정'],l:down?['돈|손실 확정']:['돈|이후 상승은 덜 받음'],res:down?'정리했다. 마음은 편하다.':'오른 만큼 챙겼다.'},
 {t:`${bt} ${bnew?'신규 매수':down?'저가 매수':'추가 매수'}`,sub:won(amt),need:s=>s.cash<amt?'현금 부족':'',fx:s=>{if(e.buy==='mix')buyIn(s,amt,mixOf(s));else buyK(s,e.buy,amt);s.free-=2;s.beh.push(down?'dip':'chase')},g:down?['돈|싸게 산다']:['돈|비중 확대'],l:down?['여유|더 떨어질까 불안']:['돈|비쌀 때 샀을 수도'],res:down?'남들이 팔 때 샀다.':'더 오를 것 같아 샀다.'}]};
const NEWSV=(s,i,f)=>{const e=EVT(s,i);const ks=Object.entries(e.eff).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4).map(x=>x[0]);
 if(!f)return impactViz(e.y,e.m,ks)+posViz(s,e.K);const k=e.K.length===1?e.K[0]:'spx',n=Math.max(2,s.y*12+s.m-(e.y*12+e.m)+1);return lineViz(pathOf(k,e.y,e.m-1,n),`${SN(k)} (${e.y}년 ${e.m}월 뉴스 이후)`)+posViz(s,e.K)};
const stage=(els,gap=1000)=>{els=[...els].filter(Boolean);els.forEach(e=>e.classList.add('stg0'));let n=0;const nx=()=>{if(n>=els.length||!els[0].isConnected)return;const e=els[n++];e.classList.remove('stg0');e.classList.add('stg1');
  e.getAnimations({subtree:true}).forEach(a=>{try{const t=a.effect.getTiming();a.effect.updateTiming({delay:Math.min(+t.delay||0,350)});a.cancel();a.play()}catch(_){}});
  const r=e.getBoundingClientRect(),sr=SCR().getBoundingClientRect();if(r.bottom>sr.bottom-40)SCR().scrollTo({top:SCR().scrollTop+r.bottom-sr.bottom+80,behavior:'smooth'});setTimeout(nx,gap)};setTimeout(nx,500)};
const GD={hud:'맨 위는 내 통장, 저축과 투자, 대출이에요. 달이 바뀌면 숫자가 움직여요.',status:'가운데 캐릭터가 지금 내 상태예요. 여유, 건강, 관계가 떨어지면 지치고 회색이 돼요.',choice:'고민되는 선택이에요. 오른쪽 회색 글씨는 비용과 조건이에요. 정답은 없어요.',tags:'▲는 이번 선택으로 얻은 것, ▼는 내준 것이에요. 매달 조금씩 쌓여요.',lock:'알림이 오면 눌러서 확인해요. 문자, 단톡방, 전화가 와요.',ledger:'한 달 가계부예요. 월급이 어디로 나가는지 볼 수 있어요.',alloc:'투자 계좌예요. 매달 자동으로 넣을 돈과 자산 비중을 정해요.',news:'시장 뉴스예요. 매 판마다 다른 사건이 생겨요. 읽고 나서 대응을 골라요.',acct:'가끔 계좌를 확인해요. 수익률과 자산 비중이 처음 계획에서 얼마나 달라졌는지 봐요.',chap:'시간이 흘러요. 그동안의 월급, 지출, 투자 수익이 자동으로 계산돼요.'};
let GQ=[],GT=null;const GS=(()=>{try{return JSON.parse(localStorage.getItem('rh-guide')||'{}')}catch(e){return{}}})();const gsave=()=>{try{localStorage.setItem('rh-guide',JSON.stringify(GS))}catch(e){}};
const guide=(...ks)=>{return;if(GS.off)return;ks.forEach(k=>{if(!GS[k]&&!GQ.includes(k))GQ.push(k)});if(!document.getElementById('coach'))setTimeout(gnext,700)};
const gclose=()=>{clearTimeout(GT);const c=document.getElementById('coach');if(c){c.classList.add('out');setTimeout(()=>c.remove(),250)}};
const gnext=()=>{if(GS.off||document.getElementById('coach'))return;const k=GQ.shift();if(!k)return;GS[k]=1;gsave();const d=document.createElement('div');d.id='coach';d.className='coach';d.style.top=({hud:154,status:262,choice:262,tags:262}[k]||118)+'px';
 d.innerHTML=`${MO(['vsign','coffee','phone','clap'][Object.keys(GS).length%4],s&&s.pf?s.pf.sex:'f',2,54)}<div class="cb">${GD[k]}<span><button id="gx">알겠어요</button><button id="goff">가이드 끄기</button></span></div>`;document.querySelector('.phone').appendChild(d);
 d.querySelector('#gx').onclick=e=>{e.stopPropagation();gclose();setTimeout(gnext,400)};d.querySelector('#goff').onclick=e=>{e.stopPropagation();GS.off=1;gsave();GQ=[];gclose()};GT=setTimeout(()=>{gclose();setTimeout(gnext,500)},7000)};
const OPTS=(st,x)=>st.optsF?st.optsF(x):st.opts;
const LB=(st,x)=>V(st.lab,x||s);
const OPT=(st,op)=>{const t=V(op.t,s);if(!(st.id in RELK))return t;const K=RELK[st.id],held=K?K.reduce((a,k)=>a+s.h[k],0):acc(s);
 if(held>=1)return t;if(t==='보유 유지')return '관망';return t.replace('추가매수','신규 매수')};
function pick(st,op,k){org=null;const b=snap(s),W0=st.port?wts(s):null;FX(op.fx,s);fix(s);const d=delta(b,snap(s));if(st.house)s.moved=true;s.picks[st.id]=k;s.marks.push({id:st.id,t:s.y*12+s.m-1,label:`${s.y}년 ${s.m}월, ${LB(st)}: ${OPT(st,op)}`});
 $('o').outerHTML=`<div class="res in"><div class="t">${V(op.res,s)}</div>${tagM(op.g,op.l,d)}${W0?`<div class="stk big" id="pb" style="margin-top:14px">${W0.map((w,j)=>`<i style="width:${w}%;background:${AS[j][2]}"></i>`).join('')}</div><div class="lgd">${AS.filter((x,j)=>W0[j]>.5||wts(s)[j]>.5).map(([k,n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`:''}</div>`;getCard(st.card);if(W0){const W1=wts(s);setTimeout(()=>{const ii=$('pb')&&$('pb').children;if(ii)W1.forEach((w,j)=>ii[j].style.width=w+'%')},600)}
 {const v=HV(s),o=[...scr.querySelectorAll('.hv3 b')].map((b,j)=>HP?HP[j]:v[j]);hudRoll(o,v);HP=[...v];HP.m=s.y*12+s.m;HP.inc=s.incCum||0;HP.out=s.outCum||0;HP.sv=s.svCum||0}$('sc').outerHTML=scene(s,op.pose||derive(op.g,op.l,d));contBtn();guide('tags')}
