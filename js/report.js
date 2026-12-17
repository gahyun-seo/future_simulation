/* ---------- 결말 ---------- */
const lvl=v=>v>=75?5:v>=58?4:v>=42?3:v>=25?2:1;
const dots=(v,c)=>`<span class="dots">${[1,2,3,4,5].map(n=>`<i style="${n<=lvl(v)?'background:'+c:''}"></i>`).join('')}</span>`;
const MD=[['free','여유','일주일 여유 시간',x=>'주 '+hrs(x)+'시간',x=>'일과 집안일을 빼고 온전히 나를 위해 쓴 시간이에요. 야근, 통근, 휴식 선택이 쌓여요.'],['health','건강','신체 나이',x=>fitAge(x)+'세',x=>'실제 나이 '+(x.pf?x.pf.age+6:30)+'세와 비교한 몸의 나이예요. 운동, 야근, 수면이 영향을 줘요.'],['rel','관계','연락하는 사람',x=>ppl(x)+'명',x=>'한 달에 한 번 이상 연락하는 사람 수예요. 모임, 경조사, 이사 선택이 영향을 줘요.']];

/* ---------- 결말: 돈의 흐름, 보험, 투자 리포트 ---------- */
const flowHTML=()=>{const a=s.flow0,b=s.ledger;if(!a||!b)return'';
 const fixed=l=>l.it.filter(x=>x[0]!=='생활비').reduce((t,x)=>t+x[1],0),liv=l=>(l.it.find(x=>x[0]==='생활비')||[0,0])[1];
 const rows=[['월급 (세후)',a.inc,b.inc],['고정비',-fixed(a),-fixed(b)],['생활비',-liv(a),-liv(b)],['남는 돈',a.inc-a.out,b.inc-b.out],['적금, 투자로',-(a.sv+(a.inv||0)),-(b.sv+(b.inv||0))]];
 const yrs=Object.keys(s.yr).filter(y=>s.yr[y].n>=6);
 return `<div class="fl"><div class="fh"><span></span><span>${a.y}년 ${a.m}월</span><span>${s.y}년 ${s.m}월</span></div>${rows.map(r=>`<div class="fr${r[0]==='남는 돈'?' tot':''}"><span>${r[0]}</span><span>${won(r[1])}</span><span>${won(r[2])}</span></div>`).join('')}</div>
 <div class="fsub">고정비에 들어간 것: ${b.it.filter(x=>x[0]!=='생활비').map(x=>x[0]).join(', ')}</div>
 <div class="fsub" style="margin-top:14px;font-weight:700;color:var(--ink)">해마다</div><div class="fl yr"><div class="fh"><span>연도</span><span>번 돈</span><span>쓴 돈</span><span>모은 돈</span></div>${yrs.map(y=>{const Y=s.yr[y];return`<div class="fr"><span>${y}</span><span>${wonS(Y.inc)}</span><span>${wonS(Y.out)}</span><span>${wonS(Y.inc-Y.out)}</span></div>`}).join('')}</div>
 <div class="asm"><b>이 세계의 규칙</b><span>월급은 세후 실수령액이고 매년 1월에 4% 올라요.</span><span>생활비(식비, 교통, 쇼핑)는 매년 물가만큼 3% 올라요. 신용카드를 쓰면 10%, 통장을 안 쪼개면 6% 더 써요.</span><span>적금과 예금은 연 3.5%, 주식과 채권, 금은 이 세계만의 가상 시장을 따라가요.</span><span>통장이 마이너스가 되면 마이너스통장(연 6.5%)으로 넘어가요.</span></div>`};
const INS={silson:'실손보험',whole:'실손보험과 종신보험',none:'가입한 보험 없음'};
const insHTML=()=>{const p=Math.round(s.insPaid),g=Math.round(s.insGot);
 const t=s.insT==='none'?(s.log.includes('op')?'보험이 없어서 병원비를 모두 직접 냈어요.':'보험료는 아꼈지만, 큰 병이 났다면 모두 직접 내야 했어요.'):g>p?'낸 보험료보다 받은 보험금이 더 많았어요.':g>0?'낸 것보다 적게 받았지만, 큰 지출을 막아줬어요.':'';
 return `<div class="led" style="margin-top:6px"><div class="row"><span>가입한 보험</span><span>${INS[s.insT]}</span></div><div class="row"><span>낸 보험료</span><span>${won(p)}</span></div><div class="row"><span>받은 보험금</span><span>${won(g)}</span></div></div><p style="margin:8px 0 0;font-size:14px">${t}</p>`};
const BADGE={panic:['패닉 셀링','하락 때 손절매','d'],chase:['추격 매수','급등 뒤 매수','d'],hold:['보유 유지','폭락에도 유지','u'],dip:['저가 매수','하락 때 추가매수','u'],take:['차익실현','상승 뒤 일부 매도','u'],div:['분산 투자','3개 섹터','u'],cash:['예금 선호','투자 안 함','d'],rebal:['리밸런싱','목표 비중 유지','u'],scam:['리딩방 피해','사기 손실','d']};
const RELK={};
const NEWS=['n0','n1','n2','n3','n4','n5','f0','f1','f2','f4','coin2','ac1','ac2','ac3'];

/* 투자 기록: 누적(TWR), 연도별, 벤치마크(미국 S&P500) */
const invStats=()=>{const HH=s.hist.filter(h=>h.a>1);if(HH.length<2)return null;
 const t0=HH[0].t,t1=HH[HH.length-1].t,ix0=HH[0].ix,ix1=HH[HH.length-1].ix;
 let bx=1;for(let t=t0+1;t<=t1;t++){const y=Math.floor(t/12),m=t%12+1;bx*=1+RET({y,m,seed:s.seed}).spx}
 const years=[...new Set(HH.map(h=>Math.floor(h.t/12)))],yoy=years.map(y=>{const a=HH.filter(h=>Math.floor(h.t/12)<y).pop()||HH[0],b=HH.filter(h=>Math.floor(h.t/12)===y).pop();let bb=1;for(let t=a.t+1;t<=b.t;t++)bb*=1+RET({y:Math.floor(t/12),m:t%12+1,seed:s.seed}).spx;return[y,b.ix/a.ix-1,bb-1]});
 const fl=s.fl||[],auto=fl.filter(f=>f.auto),lump=fl.filter(f=>!f.auto&&f.a>0),sold=fl.filter(f=>f.a<0);
 return{HH,t0,t1,twr:ix1/ix0-1,bench:bx-1,yoy,auto,lump,sold}};
const CLK=[['주식',STK,'#ff6a3d'],['채권',['bond'],'#16181f'],['금',['gold'],'#a3a8b0'],['예금',['cma'],'#dfe1e5']];
const clsOf=(o,w)=>CLK.map(([n,ks,c])=>[n,ks.reduce((t,k)=>t+(o[k]||0),0),c,ks]);
const idxR=(s,ytd)=>{const H=s.hist.filter(h=>h.a>1);if(!H.length)return 0;const b=ytd?(H.filter(h=>Math.floor(h.t/12)<s.y).pop()||H[0]):H[0];return s.idx/b.ix-1};
const clsV=s=>{const A=acc(s)||1,cur=clsOf(s.h).map(x=>[x[0],x[1]/A*100,x[2]]),tg=clsOf(s.alloc).map(x=>[x[0],x[1],x[2]]);
 const b=(L,lab)=>`<div class="cvr"><small>${lab}</small><div class="stk">${L.filter(x=>x[1]>.5).map(([n,v,c])=>`<i style="width:${v}%;background:${c}" data-tip="${n} ${Math.round(v)}%"></i>`).join('')}</div></div>`;
 return `<div class="sh3 in" style="animation-delay:.6s">자산배분</div><div class="cvw in" style="animation-delay:.65s">${b(tg,'목표')}${b(cur,'현재')}<div class="lgd">${cur.map(([n,v,c])=>`<span><i style="background:${c}"></i>${n} ${Math.round(v)}%</span>`).join('')}</div></div>`};
const yoyV=Y=>{const mx=Math.max(...Y.map(y=>Math.max(Math.abs(y[1]),Math.abs(y[2]))),.01),H=52;
 return `<div class="yo2 in" style="animation-delay:.8s">${Y.map(([y,r,b],j)=>{const bh=v=>Math.max(2,Math.abs(v)/mx*H);const col=(v,c,d)=>`<div class="yc"><i class="yv ${v<0?'neg':''}" style="height:${bh(v)}px;background:${c};animation-delay:${d}s"></i><span class="yl" style="${v>=0?`bottom:${76+bh(v)}px`:`top:${80+bh(v)}px`};color:${c}">${(v*100).toFixed(0)}%</span></div>`;
  return`<div class="yg" data-tip="${y}년: 내 계좌 ${pct(r)}, S&amp;P500 ${pct(b)}"><div class="yp">${col(r,'#ff6a3d',.9+j*.12)}${col(b,'#16181f',.95+j*.12)}</div><small>${y}</small></div>`}).join('')}</div><div class="lg2"><span><i style="background:#ff6a3d"></i>내 계좌 %</span><span><i style="background:#16181f"></i>S&amp;P500 %</span></div>`};
const GL={twr:['누적 수익률','처음 투자한 날부터 지금까지 계좌가 몇 % 움직였는지예요. 중간에 넣고 뺀 돈의 영향은 빼고 계산해요 (시간가중수익률, TWR).'],
 ytd:['올해 수익률','올해 1월부터 지금까지의 수익률이에요. 누적 수익률과 달리 올해만 봐요.'],
 yoy:['연도별 수익률 (YoY)','그해 1월부터 12월까지 계좌가 몇 % 움직였는지 해마다 따로 봐요. 같은 해 S&P500과 나란히 비교해요.'],
 prin:['투자원금','계좌에 넣은 돈에서 뺀 돈을 뺀 금액이에요. 수익은 포함하지 않아요.'],
 pnl:['평가손익','지금 팔면 생기는 이익이나 손실이에요. 평가금액에서 투자원금을 뺀 값이에요.'],
 mdd:['MDD (최대 낙폭)','가장 높았던 때에서 가장 많이 떨어졌을 때까지의 하락률이에요. 내가 견뎌야 했던 가장 큰 손실이에요.'],
 bm:['벤치마크','내 성과를 비교하는 기준이에요. 여기서는 미국 S&P500 지수에 같은 기간 그대로 넣어뒀을 때의 수익률이에요.'],
 ex:['초과 수익','내 누적 수익률에서 벤치마크 수익률을 뺀 값이에요. 플러스면 시장보다 잘한 거예요.'],
 hold:['보유만 했다면','뉴스가 나올 때 사고팔지 않고 처음 정한 대로 두었을 때의 평가금액이에요. 내 대응이 도움이 됐는지 볼 수 있어요.']};
const Q2=k=>'';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const Q=k=>`<button class="qi" data-q="${k}" aria-label="${GL[k][0]} 설명">?</button>`;
const saveImg=({N0,adj,pj})=>{const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),F='Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
 const T=(t,X,Y,sz,w=700,col='#16181f',al='left')=>{x.font=`${w} ${sz}px ${F}`;x.fillStyle=col;x.textAlign=al;x.fillText(t,X,Y)};
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#ff6a3d';x.fillRect(0,0,W,14);
 T(NAME_,80,110,30,800,'#ff6a3d');T(s.pf.name||LAB(s),80,190,54,800);T(`${s.pf.age}세에서 ${EA(s)}세까지 / ${LAB(s)}`,80,245,30,500,'#6b7078');
 T(`${adj} ${EA(s)}살`,80,360,40,700);T('순자산',80,440,28,500,'#6b7078');T(won(N0),80,530,92,800);
 const vs=[[EA(s),N0],...pj],mx=Math.max(...vs.map(v=>v[1]),1);vs.forEach(([a,v],j)=>{const bx=80+j*235,bh=Math.max(8,v/mx*230);x.fillStyle=j?'#ff6a3d':'#16181f';x.beginPath();x.roundRect(bx,860-bh,150,bh,[12,12,0,0]);x.fill();T(wonS(v),bx+75,850-bh,28,700,'#16181f','center');T(a+'세',bx+75,900,26,500,'#6b7078','center')});
 MD.forEach(([k,n,lb,f],j)=>{const bx=80+j*315;x.fillStyle='#f6f6f7';x.beginPath();x.roundRect(bx,960,290,140,22);x.fill();T(lb,bx+26,1010,24,500,'#6b7078');T(f(s),bx+26,1070,40,800)});
 const X_=invStats();if(X_){T('누적 수익률',80,1170,26,500,'#6b7078');T(pct(X_.twr),80,1220,40,800,X_.twr>=0?'#ff6a3d':'#6b7078');T('S&P500 대비',560,1170,26,500,'#6b7078');T(((X_.twr-X_.bench)>=0?'+':'')+((X_.twr-X_.bench)*100).toFixed(1)+'%p',560,1220,40,800)}
 const im=new Image();im.onload=()=>{x.drawImage(im,770,150,240,286);fin()};im.onerror=fin;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(CH(2,s.pf.sex,240,'joy').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 function fin(){T('오늘 내린 선택이 6년 뒤를 바꿔요.',80,1300,26,500,'#a3a8b0');const url=c.toDataURL('image/png'),fn=`미리살아보기 ${s.pf.name||LAB(s)}.png`.replace(/[^\p{L}\p{N} ._-]/gu,'');
  pop(`<b>결과 이미지</b><div class="imgo"><img src="${url}" alt="결과 이미지"></div><button class="btn" id="dlb" style="width:100%;margin-top:12px">이미지 다운로드</button><a id="dla" href="${url}" download="${fn}" hidden></a><p class="hn" style="text-align:center">휴대폰에서는 이미지를 길게 눌러 저장할 수도 있어요.</p>`);
  const b=$('dlb');b.onclick=async e=>{e.stopPropagation();let ns=null;try{ns=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(_){}
   if(ns){c.toBlob(async bl=>{try{await ns.save({filename:fn||'미리살아보기.png',data:bl});b.textContent='저장했어요'}catch(er){b.textContent=er&&er.code==='declined'?'저장을 취소했어요':'여기서는 저장할 수 없어요. 이미지를 길게 눌러 저장해주세요'}},'image/png')}
   else $('dla').click()}}};
const LIB={};const lib=(k,src)=>LIB[k]||(LIB[k]=new Promise((ok,no)=>{const t=document.createElement('script');t.src=src;t.onload=ok;t.onerror=()=>{LIB[k]=null;no()};document.head.appendChild(t)}));
const saveLong=async()=>{const rep=$('rep');if(!rep)return;const btn=$('img');const bt0=btn?btn.textContent:'';if(btn){btn.disabled=true;btn.textContent='결과를 만드는 중...'}
 const done=()=>{if(btn){btn.disabled=false;btn.textContent=bt0}};
 const SV=[...rep.querySelectorAll('svg')].map(v=>{const r=v.getBoundingClientRect();return [r.width,r.height]});
 let c;try{await lib('h2c','js/vendor/html2canvas.min.js');if(document.fonts)await document.fonts.ready;
  c=await html2canvas(rep,{backgroundColor:'#ffffff',scale:2,useCORS:true,logging:false,windowWidth:rep.scrollWidth,
   onclone:d=>{const r=d.getElementById('rep');if(!r)return;let e=r;while(e&&e!==d.body){e.style.overflow='visible';e.style.height='auto';e.style.maxHeight='none';e=e.parentElement}
    [...r.querySelectorAll('svg')].forEach((v,k)=>{const z=SV[k];if(z&&z[0]){v.setAttribute('width',z[0]);v.setAttribute('height',z[1]);v.style.width=z[0]+'px';v.style.height=z[1]+'px'}});d.querySelectorAll('details').forEach(x=>x.open=true);d.querySelectorAll('.tg').forEach(t=>t.classList.add('open'));
    const st=d.createElement('style');st.textContent='*{animation:none!important;transition:none!important}.draw{stroke-dashoffset:0!important}.stg0{opacity:1!important}.tgc{grid-template-rows:1fr!important}.tgc .led{opacity:1!important;transform:none!important}.qi,#oth,#img,#hm{display:none!important}.in{opacity:1!important;transform:none!important}';d.head.appendChild(st);
    r.insertAdjacentHTML('beforeend',`<div style="margin-top:22px;font-size:12px;color:#a3a8b0;text-align:center">${NAME_}</div>`)}})}
 catch(e){done();pop('<b>결과를 만들 수 없어요</b>잠시 후 다시 시도해주세요.');return}
 {const m=44,o2=document.createElement('canvas');o2.width=c.width+2*m;o2.height=c.height+2*m+12;const x2=o2.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,o2.width,o2.height);x2.drawImage(c,m,m+12);c=o2}
 done();let url;try{url=c.toDataURL('image/png')}catch(e){pop('<b>이미지를 만들 수 없어요</b>이 브라우저에서는 결과 이미지를 만들 수 없어요.');return}
 const base=`${NAME_} ${s.pf.name||LAB(s)}`.replace(/[^\p{L}\p{N} ._-]/gu,'');
 const o=document.createElement('div');o.className='ov2';o.innerHTML=`<div class="cd2"><b style="font-size:18px">결과 저장</b><div class="imv"><img src="${url}" alt="결과 화면"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn co" id="dlb">이미지 (PNG)</button><button class="btn" id="dlp">PDF</button></div><button class="btn gy" id="dlc" style="margin-top:8px">확인</button></div>`;(document.querySelector('.dwin')||document.querySelector('.phone')||document.body).appendChild(o);
 $('dlc').onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()};
 const put=async(b,bl,fn)=>{let ns=null;try{ns=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(_){}
  if(ns){try{await ns.save({filename:fn,data:bl});b.textContent='저장했어요'}catch(er){b.textContent=er&&er.code==='declined'?'저장을 취소했어요':'여기서는 저장할 수 없어요'}return}
  const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);b.textContent='저장했어요'};
 $('dlb').onclick=e=>{e.stopPropagation();const b=$('dlb');c.toBlob(bl=>put(b,bl,base+'.png'),'image/png')};
 $('dlp').onclick=async e=>{e.stopPropagation();const b=$('dlp');b.textContent='만드는 중...';
  try{await lib('pdf','js/vendor/jspdf.umd.min.js');const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
   const PW=210,PH=297,M=10,w=Math.min(PW-2*M,c.width/2*.42),pxPerMm=c.width/w,pagePx=Math.floor((PH-2*M)*pxPerMm);let y=0,n=0;
   while(y<c.height){const h=Math.min(pagePx,c.height-y),pc=document.createElement('canvas');pc.width=c.width;pc.height=h;const px=pc.getContext('2d');px.fillStyle='#fff';px.fillRect(0,0,pc.width,h);px.drawImage(c,0,y,c.width,h,0,0,c.width,h);
    if(n)doc.addPage();doc.addImage(pc.toDataURL('image/jpeg',.92),'JPEG',(PW-w)/2,M,w,h/pxPerMm);y+=h;n++}
   await put(b,doc.output('blob'),base+'.pdf')}catch(er){b.textContent='PDF를 만들 수 없어요'}}};
const NAME_='인생 리허설';
const ym=t=>`${Math.floor(t/12)}.${String(t%12+1).padStart(2,'0')}`;
let INV=null;const invHTML=route=>{const T=acc(s),P=s.Pin-s.Pout,gain=T-P;
 const hp={...s.picks};NEWS.forEach(k=>{if(k in hp)hp[k]=0});const h=sim(s,hp),dN=nw(s)-nw(h);
 const bs=[...new Set(s.beh)].filter(k=>BADGE[k]);INV={T,P,gain,h,dN,bs};return''};
R.ending=(EO={})=>{const N0=nw(s),route=s.route;
 const low=MK.reduce((a,m)=>s[m[0]]<s[a[0]]?m:a,MK[0]);
 const adj=N0>=12000?'넉넉하게 모은':N0>=5000?'차근차근 모은':'아직 모으는 중인';
 const sub=s[low[0]]<45?`대신 ${low[1]}${low[1]==='건강'?'을':'를'} 내줬어요`:'몸과 마음도 지켜냈어요';
 const msg=s.log.includes('fraud')?'전세 그 일, 아직도 생각나. 등기부등본 한 장이면 됐는데.':(s.insT==='none'&&s.log.includes('op'))?'보험 없이 수술비 낸 날 기억나? 그때 처음으로 대비라는 말을 이해했어.':(s.log.includes('ot')&&s.health<45)?'야근으로 돈을 얻고 몸을 버렸어.':s.rel<45?'통장은 채웠는데 연락할 사람이 없네.':s.free<45?'왜 나는 쉬는 법을 배우지 못했을까?':s.log.includes('sell')?'그때 판 주식, 그 뒤로 어떻게 됐는지 기억나?':s.log.includes('own')?'그때 산 집이 아직도 든든해.':'네 선택은 합리적이었을거야.';
 // 평행세계: 선택 하나만 바꿔 다시 계산
 const base=sim(s,s.picks),bN=nw(base),top=[];
 const score=(df,a)=>Math.abs(df)+MK.reduce((t,[m])=>t+Math.abs(base[m]-a[m])*40,0);
 for(const st of STEPS){if(st.t!=='choice'||!(st.id in s.picks))continue;const my=s.picks[st.id];let best=null;const O=OPTS(st,s);
  O.forEach((o,j)=>{if(j===my)return;const a=sim(s,s.picks,st.id,j);const df=bN-nw(a),sc=score(df,a);if(!best||sc>best.sc)best={df,a,sc,alt:V(o.t,s)}});
  if(best&&best.sc>300)top.push({st,op:O[my],...best})}
 top.sort((a,b)=>b.sc-a.sc);const T=top.slice(0,3);
 const pj=project(s);
 if(!s.saved){s.saved=1;if(!s.dev||(window.DEVSAVE&&DEVSAVE()))saveLife()}
 const other=route==='A'?'B':'A';
 const A=[['통장',s.cash],['적금',s.saving],['투자 계좌',acc(s)],['보증금',s.deposit],['집',s.homeVal],['자동차',s.carVal]].filter(x=>x[1]>1);
 const D=[['대출',s.student],['마이너스통장',s.minus],['전세대출',s.jeon],['주택대출',s.mort],['자동차 할부',s.carLeft*s.carLoan]].filter(x=>x[1]>1);
 const sumA=A.reduce((a,x)=>a+x[1],0),sumD=D.reduce((a,x)=>a+x[1],0);
 const pwRow=(lb,x,y,better)=>`<div class="r"><small>${lb}</small><b class="${better?'u':''}">${x}</b></div>`;


 invHTML(route);const I=INV;
 const A_=AS.filter(([k])=>s.h[k]>1);const H=s.hist,EVT_=0;
 const projV=()=>{const vs=[[EA(s),N0],...pj],mx=Math.max(...vs.map(x=>x[1]),1);return`<div class="pjv">${vs.map(([a,v],j)=>`<div data-tip="${j?`${a}세 예상: 지금 생활과 투자를 그대로 이어갈 때의 순자산이에요. 물가를 빼서 지금 돈 가치로 바꿨어요.`:`지금 ${a}세의 순자산이에요.`}"><b>${wonS(v)}</b><i class="gh" style="height:${Math.max(4,v/mx*110)}px;background:${j?'#ff6a3d':'#16181f'};animation-delay:${.9+j*.15}s"></i><small>만 ${a}세</small></div>`).join('')}</div>`};
 const MIC=['relax','run','call'],MSUB=[x=>'',x=>'실제 만 '+EA(x)+'세',x=>''];
 const meV=()=>`<div class="mev3">${MD.map(([k,n,lb,f,tip],j)=>`<div class="in" style="animation-delay:${1.6+j*.9}s" data-tip="${tip(s)}">${MO(MIC[j],s.pf.sex,s[k]>=55?2:s[k]>=40?1:0,60)}<div><small>${lb}</small><b>${f(s)}</b></div><em>${MSUB[j](s)}</em></div>`).join('')}</div>`;
 const flowV=()=>{const a=s.flow0,b=s.ledger;if(!a||!b)return'';const fx=l=>l.it.filter(x=>x[0]!=='생활비').reduce((t,x)=>t+x[1],0),lv=l=>(l.it.find(x=>x[0]==='생활비')||[0,0])[1];
  const row=(l,lab,d)=>{const f=fx(l),v=lv(l),sv=Math.max(0,l.inc-f-v),fl=l.it.filter(x=>x[0]!=='생활비').map(x=>x[0]+' '+won(x[1])).join(', ');return`<div class="fm in" style="animation-delay:${d}s"><div class="fmh"><b>${lab}</b><span>월 수입 ${won(l.inc)}</span></div><div class="fmb"><i class="gw sl" style="width:${f/l.inc*100}%;background:#16181f;animation-delay:${d+.3}s" data-tip="${'고정지출 '+won(f)+'\n'+l.it.filter(x=>x[0]!=='생활비').map(x=>x[0]+' '+won(x[1])).join('\n')}"></i><i class="gw sl" style="width:${v/l.inc*100}%;background:#a3a8b0;animation-delay:${d+.9}s" data-tip="${'변동지출 '+won(v)+'\n= 기본 생활비 '+won(l.lb||v)+(l.cr?' × 신용카드 1.1':'')+(l.sp===false?' × 통장 하나 1.06':'')+'\n식비, 쇼핑, 여가처럼 쓰기 나름인 돈'}"></i><i class="gw sl" style="width:${sv/l.inc*100}%;background:#ff6a3d;animation-delay:${d+1.5}s" data-tip="${'저축액 '+won(sv)+'\n= 수입 '+won(l.inc)+' - 고정 '+won(f)+' - 변동 '+won(v)+'\n적금 '+won(l.sv||0)+', 자동 투자 '+won(l.inv||0)+', 통장 '+won(Math.max(0,sv-(l.sv||0)-(l.inv||0)))}"></i></div><div class="fml"><span>고정지출 ${won(f)}</span><span>변동지출 ${won(v)}</span><span class="u">저축액 ${won(sv)}</span></div></div>`};
  const ys=Object.keys(s.yr).filter(y=>s.yr[y].n>=6),mx=Math.max(...ys.map(y=>s.yr[y].inc-s.yr[y].out),1);
  return row(a,`${a.y}년 ${a.m}월`,.4)+row(b,`${s.y}년 ${s.m}월`,2.2)+`<div class="sh3 in" style="animation-delay:4s">연간 저축액</div><div class="ycol">${ys.map((y,j)=>{const v=s.yr[y].inc-s.yr[y].out;return`<div><b>${wonS(v).replace('원','')}</b><i class="gh" style="height:${Math.max(4,v/mx*100)}px;animation-delay:${4.2+j*.3}s"></i><small>${y}</small></div>`}).join('')}</div>`};
 const invV=()=>{const X_=invStats();if(I.P<=1||!X_)return`<p class="h2">투자 기록이 없어요.</p>`;const{HH,t0,t1,twr,bench,yoy,auto,lump,sold}=X_;
  const hi=Math.max(...HH.map(h=>Math.max(h.a,h.p))),X=t=>(t-t0)/(t1-t0||1)*330+8,Y=v=>112-v/hi*102;
  const byM={};(s.fl||[]).forEach(f=>{byM[f.t]=(byM[f.t]||0)+f.a});const fmx=Math.max(...Object.values(byM).map(Math.abs),1);
  const rs=AS.filter(([k])=>STK.includes(k)).map(([k,n])=>[k,n,s.h[k],s.P[k]]).filter(x=>x[2]>1||x[3]>1),mx=Math.max(...rs.map(x=>Math.max(x[2],x[3])),1);
  const ymx=Math.max(...yoy.map(y=>Math.max(Math.abs(y[1]),Math.abs(y[2]))),.01);
  const hT=acc(I.h),autoSum=auto.reduce((t,f)=>t+f.a,0);
  const ex=twr-bench,ad=Math.abs(ex*100).toFixed(1);return `<div><div class="in" style="font-size:14px;color:var(--mu)">평가금액</div><div class="acth in"><b>${won(I.T)}</b><span class="${twr>=0?'u':'d'}">${pct(twr)}</span></div><div class="in" style="font-size:13px;color:var(--mu)">누적 수익률 ${Q('twr')}</div>
  <div class="vd in ${ex<0?'dn':''}" style="animation-delay:.2s">${Math.abs(ex)<.005?'시장과 거의 같았어요.':ex>0?`시장보다 ${ad}%p 잘했어요.`:`시장보다 ${ad}%p 못했어요.`}<small>${Math.abs(ex)<.005?'S&amp;P500에 그대로 둔 것과 비슷한 결과예요.':ex>0?'같은 기간 S&amp;P500에 넣어둔 것보다 더 벌었어요.':'같은 기간 S&amp;P500에 그대로 넣어뒀다면 더 벌었을 거예요.'}</small></div></div>
  <div class="pos3 in" style="animation-delay:.2s"><div><small>투자원금 ${Q('prin')}</small><b>${won(I.P)}</b></div><div><small>평가손익 ${Q('pnl')}</small><b class="${I.gain>=0?'u':'d'}">${sg(Math.round(I.gain))}</b></div><div><small>MDD ${Q('mdd')}</small><b class="d">${(s.mdd*100).toFixed(0)}%</b></div></div>
  <div class="bm in" style="animation-delay:.3s"><div><small>벤치마크 ${Q('bm')}</small><b>S&amp;P500 ${pct(bench)}</b></div><div><small>초과 수익 ${Q('ex')}</small><b class="${twr-bench>=0?'u':'d'}">${(twr-bench>=0?'+':'')+((twr-bench)*100).toFixed(1)}%p</b></div></div>
  <div class="sh3 in" style="animation-delay:.4s">평가금액과 입출금</div>
  <svg class="in" viewBox="0 0 346 170" width="100%" height="170" style="margin-top:6px;animation-delay:.4s" aria-hidden="true"><line x1="8" x2="338" y1="140" y2="140" stroke="#e6e8eb"/>${Object.entries(byM).map(([t,v])=>`<rect x="${X(+t)-1.5}" y="${v>0?140-Math.abs(v)/fmx*26:140}" width="3" height="${Math.max(1,Math.abs(v)/fmx*26)}" fill="${v>0?(Math.abs(v)>s.auto+1?'#ff6a3d':'#ffc6b2'):'#8a8f98'}"/>`).join('')}<polyline points="${HH.map(h=>X(h.t).toFixed(1)+','+Y(h.p).toFixed(1)).join(' ')}" fill="none" stroke="#b9bdc4" stroke-width="2" stroke-dasharray="4 4"/><polyline class="draw" pathLength="1" stroke-dasharray="1" points="${HH.map(h=>X(h.t).toFixed(1)+','+Y(h.a).toFixed(1)).join(' ')}" fill="none" stroke="#ff6a3d" stroke-width="3" stroke-linejoin="round"/><text x="8" y="160" font-size="10" fill="#6b7078">${ym(t0)}</text><text x="338" y="160" font-size="10" text-anchor="end" fill="#6b7078">${ym(t1)}</text></svg>
  <div class="lg2"><span><i style="background:#ff6a3d"></i>평가금액</span><span><i style="background:#b9bdc4"></i>투자원금</span><span><i style="background:#ffc6b2;height:8px;width:6px"></i>적립</span><span><i style="background:#ff6a3d;height:8px;width:6px"></i>일시 매수</span><span><i style="background:#8a8f98;height:8px;width:6px"></i>매도</span></div>
  <div class="flw in" style="animation-delay:.6s">${auto.length?`<div><span>적립식 월 ${won(s.auto)} ${auto.length}회</span><b>${won(autoSum)}</b></div>`:''}${lump.slice(0,6).map(f=>`<div><span>${ym(f.t)} 일시 매수</span><b>${won(f.a)}</b></div>`).join('')}${sold.slice(0,6).map(f=>`<div><span>${ym(f.t)} 매도</span><b class="d">-${won(-f.a)}</b></div>`).join('')}</div>
  <div class="sh3 in" style="animation-delay:.7s">연도별 수익률 YoY ${Q('yoy')}</div>${yoyV(yoy)}
  <div class="sh3 in" style="animation-delay:.95s">자산군별</div><div class="st3 in" style="animation-delay:1s"><div class="st3h"><span>자산군</span><span>투자원금</span><span>평가금액</span><span>수익률</span></div>${clsOf(s.h).map(([n,v,c,ks],j)=>{const p=ks.reduce((t,k)=>t+s.P[k],0);if(v<1&&p<1)return'';const r=p>0?v/p-1:0;return`<div class="st3r" data-tip="${n}: 원금 ${won(p)}, 지금 ${won(v)}"><b>${n}</b><span>${wonS(p)}</span><span>${wonS(v)}</span><em class="${r>=0?'u':'d'}">${v<1?'매도':pct(r)}</em></div>`}).join('')}</div>
  <div class="st3 in" style="animation-delay:1s"><div class="st3h"><span>섹터</span><span>투자원금</span><span>평가금액</span><span>수익률</span></div>${rs.map(([k,n,v,p],j)=>{const r=p>0?v/p-1:0;return`<div class="st3r"><b>${n}</b><span>${wonS(p)}</span><span>${wonS(v)}</span><em class="${r>=0?'u':'d'}">${v<1?'매도':pct(r)}</em><div class="st3b"><i class="gw" style="width:${v/mx*100}%;background:${r>=0?'#ff6a3d':'#a3a8b0'};animation-delay:${1.1+j*.1}s"></i></div></div>`}).join('')}</div>
  <div class="cmpx in" style="animation-delay:1.4s"><span>뉴스 대응 없이 보유만 했다면 평가금액 ${Q('hold')}</span><b>${won(hT)}</b><em class="${I.T-hT>=0?'u':'d'}">${Math.abs(I.T-hT)<10?'차이 거의 없음':'내 대응 '+(I.T-hT>0?'+':'-')+won(Math.abs(I.T-hT))}</em></div>
  ${I.bs.length?`<div><div class="sh3">나의 투자 습관</div><div class="chips in" style="margin:8px 0 24px;animation-delay:1.6s">${I.bs.map(k=>`<span class="chip ${BADGE[k][2]}" data-tip="${BADGE[k][1]}">${BADGE[k][0]}</span>`).join('')}</div></div>`:''}`};
 const pwV=(seq)=>T.map((x,n)=>{const a=x.a,d=seq?0:0;const R=[['순자산',bN,nw(a),wonS,1],['여유 시간',hrs(base),hrs(a),v=>'주 '+v+'시간',1],['신체 나이',fitAge(base),fitAge(a),v=>v+'세',-1],['연락하는 사람',ppl(base),ppl(a),v=>v+'명',1]];
  const dn=nw(a)-bN,head=Math.abs(dn)>=10?`순자산 ${wonS(Math.abs(dn))} ${dn>0?'더 많았어요':'더 적었어요'}`:'순자산은 비슷했어요';
  const ch=R.slice(1).filter(([lb,m,o])=>m!==o).map(([lb,m,o,f,dir])=>`<span class="chip ${(o-m)*dir>0?'u':'d'}">${lb} ${(o-m)>0?'+':''}${o-m}${lb==='여유 시간'?'시간':lb==='신체 나이'?'세':'명'}</span>`).join('');
  return`<div class="pw2 in" data-n="${n}" style="animation-delay:${.3+d}s"><div class="pwav"><div>${MO(moodOf(base)===2?'clap':moodOf(base)===0?'sit':'coffee',s.pf.sex,moodOf(base),54)}<small>실제</small></div><div>${MO(moodOf(a)===2?'clap':moodOf(a)===0?'sit':'coffee',s.pf.sex,moodOf(a),54)}<small>평행세계</small></div></div><div class="pwh"><span class="n">${n+1}</span><b>${LB(x.st)}</b></div><div class="pwc"><span class="me2">${x.op.t}</span><span>대신</span><span class="al2">${x.alt}</span>였다면</div><div class="pwbig in" style="animation-delay:${.7+d}s">${head}</div>${ch?`<div class="chips in" style="margin:8px 0 4px;animation-delay:${.9+d}s">${ch}</div>`:''}${R.map(([lb,m,o,f,dir],j)=>{const mx=Math.max(Math.abs(m),Math.abs(o),1);return`<div class="pwr in" style="animation-delay:${1+d+j*.15}s"><small>${lb}</small><div class="pwb"><i class="gw" style="width:${Math.max(3,m/mx*100)}%;background:#16181f;animation-delay:${1.1+d+j*.15}s"></i><i class="gw" style="width:${Math.max(3,o/mx*100)}%;background:#ff6a3d;animation-delay:${1.2+d+j*.15}s"></i></div><div class="pwv"><b>${f(m)}</b><b class="u">${f(o)}</b></div></div>`}).join('')}</div>`}).join('');
 const rules=()=>pop('<b>이 세계의 규칙</b>월급은 세후 실수령액이고 매년 4% 올라요. 생활비는 물가만큼 매년 3% 올라요. 신용카드를 쓰면 10%, 통장을 쪼개지 않으면 6% 더 써요. 예금과 적금은 연 3.5%예요. 시장은 매 판 새로 만들어져요. 어떤 뉴스가 언제 얼마나 크게 올지, 그 뒤 반등할지는 확률로 정해져요.');
 const pages=[
  ()=>`<div class="pgc in">${AV(moodOf(s),s.pf.sex,96,moodOf(s)===2?'joy':moodOf(s)===0?'tired':'idle')}</div><div class="eh in">${esc(s.pf.name||LAB(s))}</div><div class="es in" style="animation-delay:.15s">2033년 2월, 만 ${EA(s)}세가 된 당신의 순자산</div><div class="big in" id="nw" style="font-size:40px;margin:4px 0 4px;animation-delay:.3s">0</div>${projV()}${meV()}<details class="sx nwd in" id="nwt" style="margin-top:16px;animation-delay:4.2s"><summary>순자산 계산 세부내용</summary><div class="led" style="margin-top:6px">${A.map(x=>`<div class="row"><span>${x[0]}</span><span>${won(x[1])}</span></div>`).join('')}${D.map(x=>`<div class="row"><span>${x[0]}</span><span>-${won(x[1])}</span></div>`).join('')}<div class="row tot"><span>순자산</span><span>${won(N0)}</span></div></div></details>`,
  ()=>`<div class="ttl in"><p class="h">내 인생 그래프</p>${CH(1,s.pf.sex,64,'think')}</div><div class="chart in" style="animation-delay:.2s"><div class="lg" style="flex-wrap:wrap;gap:6px">${[['v','순자산','#ff6a3d'],...MK].map(([k,n,c])=>`<button class="lgb" data-l="${k}"><i style="background:${c}"></i>${n}</button>`).join('')}</div><svg id="g" viewBox="0 0 320 170" preserveAspectRatio="none"></svg><div class="ax"><span>만 ${s.pf.age}세</span><span>만 ${s.pf.age+3}세</span><span>만 ${s.pf.age+6}세</span></div><div class="cap" id="cap"></div></div>`,
  ()=>`<div class="ttl in"><p class="h">월 현금흐름</p>${MO(s.split?'money':'coffee',s.pf.sex,s.split?2:1,64)}</div>${flowV()}<button class="lnk in" id="rul" style="animation-delay:1.6s;padding-left:0;margin-top:14px">이 세계의 규칙</button>`,
  ()=>`<div class="ttl in"><p class="h">투자 성적표</p>${(()=>{const X_=invStats();const ex=X_?X_.twr-X_.bench:0;return MO(!X_?'coffee':ex>=0?'clap':'sit',s.pf.sex,!X_?1:ex>=0?2:0,64)})()}</div>${invV()}`,
  ()=>`${T.length?`<p class="h in">그 선택 하나만 달랐다면</p><div class="lg2 in"><span><i style="background:#16181f"></i>실제</span><span><i style="background:#ff6a3d"></i>평행세계</span></div><div class="car in" id="car">${pwV(1)}</div>${T.length>1?`<div class="cdots" id="cdots">${T.map((_,k)=>`<i class="${k?'':'c'}"></i>`).join('')}</div>`:''}`:''}<div class="who in" id="pwm" style="margin-top:18px;animation-delay:2.4s">${face(40,FUT)}<div class="bub">${msg}</div></div>`];
 const full=()=>{show('',`${EO.view?'<button class="bk" id="bk" aria-label="살아본 인생으로"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>':''}<div id="rep"><div class="pgc">${AV(moodOf(s),s.pf.sex,90,moodOf(s)===2?'joy':moodOf(s)===0?'tired':'idle')}</div><div class="eh">${esc(s.pf.name||LAB(s))}</div><div class="es">2033년 2월, 만 ${EA(s)}세가 된 당신의 순자산</div><div class="big" id="nw" style="font-size:36px;margin-top:4px">${won(N0)}</div>${projV()}${meV()}
  <details class="sx nwd"><summary>순자산 계산 세부내용</summary><div class="led" style="margin-top:6px">${A.map(x=>`<div class="row"><span>${x[0]}</span><span>${won(x[1])}</span></div>`).join('')}${D.map(x=>`<div class="row"><span>${x[0]}</span><span>-${won(x[1])}</span></div>`).join('')}<div class="row tot"><span>순자산</span><span>${won(N0)}</span></div></div></details>
  <div class="fsec"><b>내 인생 그래프</b><div class="chart"><div class="lg" style="flex-wrap:wrap;gap:6px">${[['v','순자산','#ff6a3d'],...MK].map(([k,n,c])=>`<button class="lgb" data-l="${k}"><i style="background:${c}"></i>${n}</button>`).join('')}</div><svg id="g" viewBox="0 0 320 170" preserveAspectRatio="none"></svg><div class="ax"><span>만 ${s.pf.age}세</span><span>만 ${s.pf.age+3}세</span><span>만 ${s.pf.age+6}세</span></div><div class="cap" id="cap"></div></div></div>
  <div class="fsec"><b>월 현금흐름</b>${flowV()}<button class="lnk" id="rul" style="padding-left:0;margin-top:14px">이 세계의 규칙</button></div>
  <div class="fsec"><b>투자 성적표</b>${invV()}</div>
  ${T.length?`<div class="fsec"><b>그 선택 하나만 달랐다면</b>${pwV()}</div>`:''}
  <details class="sx nwd"><summary>보험 세부내용</summary>${insHTML()}</details>
  <div class="who" style="margin-top:22px">${face(40,FUT)}<div class="bub">${msg}</div></div></div>
  <div style="display:grid;gap:10px;margin-top:24px"><button class="btn" id="oth">다른 인생 살아보기</button><button class="btn co" id="img">결과 저장 (이미지, PDF)</button><button class="lnk" id="hm">처음 화면</button></div>`);
  drawG(T,0);hook()};
 const hook=()=>{if($('rul'))$('rul').onclick=rules;if($('cp'))$('cp').onclick=()=>R.compare();
  if($('oth'))$('oth').onclick=()=>{const o=document.createElement('div');o.className='ov2';o.innerHTML=`<div class="cd2"><b style="font-size:18px">다른 인생 살아보기</b><p class="p" style="margin:6px 0 14px">시장은 매번 새로 만들어져요.</p><button class="btn" id="o1">같은 조건으로 다시</button><button class="btn ghost" id="o2" style="margin-top:8px">새 조건으로</button><button class="lnk" id="o3" style="margin-top:6px">닫기</button></div>`;document.querySelector('.phone').appendChild(o);
   o.onclick=e=>{if(e.target===o)o.remove()};$('o3').onclick=()=>o.remove();$('o1').onclick=()=>{o.remove();LASTP={...s.pf};s=start(s.pf);i=STEPS.findIndex(x=>x.t==='opening');go()};$('o2').onclick=()=>{o.remove();LASTP={...s.pf};i=STEPS.findIndex(x=>x.t==='setup');go()}};
  if($('hm'))$('hm').onclick=()=>{i=0;go()};if($('bk'))$('bk').onclick=()=>R.lives();if($('img'))$('img').onclick=()=>saveLong()};
 let pg=0;const page=()=>{show('',`<div class="pdots">${pages.map((_,k)=>`<i class="${k===pg?'c':''}"></i>`).join('')}</div><div class="spg">${pages[pg]()}</div><div class="grow"></div><div class="snav"><button class="lnk" id="pvp" ${pg?'':'style="visibility:hidden"'}>이전</button><button class="btn" id="nx2">${pg===pages.length-1?'전체 결과 보기':'다음'}</button></div>`);
  if($('nw')){const el=$('nw');let t0=null;const an=ts=>{if(!$('nw'))return;t0??=ts;const p=Math.min(1,(ts-t0)/1200);el.textContent=won(N0*(1-(1-p)**3));if(p<1)requestAnimationFrame(an)};setTimeout(()=>requestAnimationFrame(an),400)}
  if($('nwt')&&pg===0)setTimeout(()=>{const t=$('nwt');if(t&&!t.classList.contains('open'))t.classList.add('open')},5200);
  if($('g'))drawG(T,1);if($('car')&&$('cdots')){const c=$('car');const W=()=>c.children[0].offsetWidth+12;let dx=null,sl=0,mv=0;
   c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dx=e.clientX;sl=c.scrollLeft;mv=0;c.style.scrollSnapType='none';c.setPointerCapture(e.pointerId)});
   c.addEventListener('pointermove',e=>{if(dx===null)return;mv=e.clientX-dx;c.scrollLeft=sl-mv});
   const end=()=>{if(dx===null)return;dx=null;c.style.scrollSnapType='';const k=Math.max(0,Math.min(c.children.length-1,Math.round((sl-(mv*1.6))/W())));c.scrollTo({left:k*W(),behavior:'smooth'})};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
   $('cdots').querySelectorAll('i').forEach((d,j)=>{d.style.cursor='pointer';d.onclick=()=>c.scrollTo({left:j*W(),behavior:'smooth'})});c.onscroll=()=>{const w=c.children[0].offsetWidth+12,k=Math.round(c.scrollLeft/w);$('cdots').querySelectorAll('i').forEach((d,j)=>d.classList.toggle('c',j===k))};setTimeout(()=>c.classList.add('hint'),1800)}hook();if(pg===3){const sp=scr.querySelector('.spg');if(sp)stage([...sp.children].slice(1),1100)}
  $('nx2').onclick=()=>{pg++;pg>=pages.length?full():page()};$('pvp').onclick=()=>{if(pg){pg--;page()}}};
 EO.view?full():page()};
function drawG(T,anim){const g=$('g'),H=s.hist;if(!H.length)return;const t0=H[0].t,t1=H[H.length-1].t;
 const vs=H.map(h=>h.v),lo=Math.min(0,...vs),hi=Math.max(...vs);const X=t=>10+(Math.max(t0,t)-t0)/(t1-t0)*300,Y=v=>150-(v-lo)/(hi-lo||1)*120,YC=c=>160-c/100*150;
 const near=t=>H.reduce((a,b)=>Math.abs(b.t-t)<Math.abs(a.t-t)?b:a);
 const pv=H.map(h=>`${X(h.t).toFixed(1)},${Y(h.v).toFixed(1)}`).join(' ');
 const ml=MK.map(([k,n,c])=>`<polyline class="draw L-${k}" pathLength="1" points="${H.map(h=>`${X(h.t).toFixed(1)},${YC(h[k]).toFixed(1)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="1.8" stroke-dasharray="1" vector-effect="non-scaling-stroke" stroke-linejoin="round" opacity=".8"/>`).join('');
 let out=`<line x1="10" x2="310" y1="${Y(0)}" y2="${Y(0)}" stroke="#d8dbe0" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/><g class="L-v"><polygon points="10,${Y(0)} ${pv} 310,${Y(0)}" fill="#ff6a3d" opacity=".12"/><polyline class="draw" pathLength="1" points="${pv}" fill="none" stroke="#ff6a3d" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></g>${ml}`;
 const topIds=T.map(x=>x.st.id);
 s.marks.forEach((m,k)=>{if(topIds.includes(m.id))return;out+=`<circle data-k="${k}" cx="${X(m.t)}" cy="${Y(near(m.t).v)}" r="3.6" fill="#fff" stroke="#16181f" stroke-width="1.5" vector-effect="non-scaling-stroke" style="cursor:pointer"/>`});
 const used=[];T.forEach((x,n)=>{const m=s.marks.find(mm=>mm.id===x.st.id);if(!m)return;const cx=X(m.t);let cy=Y(near(m.t).v);while(used.some(u=>Math.abs(u[0]-cx)<18&&Math.abs(u[1]-cy)<18))cy-=20;used.push([cx,cy]);out+=`<g data-n="${n}" style="cursor:pointer"><circle cx="${cx}" cy="${cy}" r="9" fill="#ff6a3d" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${n+1}</text></g>`});
 g.innerHTML=out;scr.querySelectorAll('.lgb').forEach(bt=>bt.onclick=()=>{bt.classList.toggle('off');g.querySelectorAll('.L-'+bt.dataset.l).forEach(el=>el.style.display=bt.classList.contains('off')?'none':'')});
 g.querySelectorAll('circle[data-k]').forEach(c=>c.onclick=()=>{g.querySelectorAll('circle[data-k]').forEach(x=>x.setAttribute('fill','#fff'));c.setAttribute('fill','#16181f');$('cap').textContent=s.marks[c.dataset.k].label});
 if(anim){const cap=$('cap'),lv=g.querySelectorAll('.L-free,.L-health,.L-rel'),mk=g.querySelectorAll('circle[data-k],g[data-n]');lv.forEach(x=>x.style.display='none');mk.forEach(x=>x.style.opacity=0);
  const N0=H[0].v,N1=H[H.length-1].v,say=t=>{if($('cap')){cap.style.opacity=0;setTimeout(()=>{cap.textContent=t;cap.style.opacity=1},150)}};
  const seq=[[200,()=>say(`코랄 선은 순자산이에요. ${won(N0)}에서 ${won(N1)}이 됐어요.`)],
   [2600,()=>{lv[0].style.display='';say('연한 코랄 선은 여유예요. 높을수록 나를 위한 시간이 많았어요.')}],
   [4800,()=>{lv[1].style.display='';say('진한 선은 건강이에요. 야근과 운동이 여기에 쌓여요.')}],
   [7000,()=>{lv[2].style.display='';say('회색 선은 관계예요. 만나고 연락한 사람이 많을수록 올라가요.')}],
   [9200,()=>{mk.forEach((x,j)=>{x.style.transition='opacity .4s';setTimeout(()=>x.style.opacity=1,j*60)});say('점을 누르면 그때의 선택이 보여요. 번호는 결과를 가장 크게 바꾼 선택이에요.')}]];
  seq.forEach(([t,f])=>setTimeout(()=>{if(g.isConnected)f()},t));scr.querySelectorAll('.lgb').forEach(b=>b.style.display='none');setTimeout(()=>scr.querySelectorAll('.lgb').forEach(b=>b.style.display=''),9400)}
 g.querySelectorAll('g[data-n]').forEach(c=>c.onclick=()=>{const n=+c.dataset.n,x=T[n];$('cap').textContent=`${n+1}. ${LB(x.st)}: ${x.op.t}. 아래 평행세계 카드에서 비교해보세요.`;const car=$('car');if(car){const w=car.children[0].offsetWidth+12;car.scrollTo({left:n*w,behavior:'smooth'})}});
 g.querySelectorAll('.draw').forEach(el=>el.addEventListener('animationend',()=>{el.style.strokeDasharray='none'}));
 cycG(g,T,anim?10200:800)}
/* 인생 그래프: 사건을 시간순으로 하나씩 짚어주기 (누르면 잠깐 멈춤) */
function cycG(g,T,delay){const L=[];
 g.querySelectorAll('circle[data-k]').forEach(c=>{const m=s.marks[+c.dataset.k];L.push({t:m.t,el:c,dot:c,txt:m.label})});
 g.querySelectorAll('g[data-n]').forEach(c=>{const n=+c.dataset.n,x=T[n],m=s.marks.find(mm=>mm.id===x.st.id);if(m)L.push({t:m.t,el:c,dot:c.querySelector('circle'),num:1,txt:`${n+1}. ${m.label}`})});
 if(!L.length)return;L.sort((a,b)=>a.t-b.t);let k=0,hold=0,tm=0;
 const reset=()=>L.forEach(e=>{e.dot.setAttribute('fill',e.num?'#ff6a3d':'#fff');e.dot.setAttribute('r',e.num?9:3.6)});
 const say=t=>{const cap=$('cap');if(!cap)return;cap.style.transition='opacity .25s';cap.style.opacity=0;setTimeout(()=>{cap.textContent=t;cap.style.opacity=1},250)};
 const step=()=>{if(!g.isConnected)return;if(Date.now()<hold){tm=setTimeout(step,500);return}reset();const e=L[k%L.length];g.appendChild(e.el);e.dot.setAttribute('fill','#16181f');if(!e.num)e.dot.setAttribute('r',5.2);say(e.txt);k++;tm=setTimeout(step,2800)};
 L.forEach((e,j)=>e.el.addEventListener('click',()=>{hold=Date.now()+7000;k=j+1;reset();e.dot.setAttribute('fill','#16181f')}));
 setTimeout(step,delay)}
R.compare=()=>{const a=done.A,b=done.B;
 const rows=[['money','30세 순자산',a.nw,b.nw,wonS,1],['p60','60세 예상',a.p60,b.p60,wonS,1],['free','나를 위한 시간',hrs(a),hrs(b),v=>v+'시간',1],['health','체력 나이',fitAge(a),fitAge(b),v=>v+'세',-1],['rel','연락하는 사람',ppl(a),ppl(b),v=>v+'명',1]];
 const verdict=prio.map(k=>{const r=rows.find(x=>x[0]===k);const d=(r[2]-r[3])*r[5],near=k==='money'?Math.abs(r[2]-r[3])<Math.max(r[2],r[3])*.1:Math.abs(r[2]-r[3])<2;return`<p style="margin:8px 0 0">중요하게 고른 <b>${PR[k]}</b>${k==='money'||k==='health'?'은':'는'} ${near?'두 길이 비슷했어요.':`<b>${RN[d>0?'A':'B']}</b> 쪽이 더 좋았어요.`}</p>`}).join('');
 show('',`<div class="hud" style="margin:4px 0 14px"><span>두 미래 비교</span><span>2033년, 서른 살</span></div><h2 class="h in">같은 나, 다른 서른</h2>
 <div class="vs in" style="margin-top:16px"><div>${face(56,a)}<div class="lb">${RN.A}</div><b>${a.title}</b></div><div>${face(56,b)}<div class="lb">${RN.B}</div><b>${b.title}</b></div></div>
 <div class="res in"><div class="cmp"><span></span><span class="hd">${RN.A}</span><span class="hd">${RN.B}</span>
 ${rows.map(r=>{const better=(r[2]-r[3])*r[5];return`<span class="k">${r[1]}</span><span class="v ${better>0?'u':''}">${r[4](r[2])}</span><span class="v ${better<0?'u':''}">${r[4](r[3])}</span>`}).join('')}</div></div>
 
 <div class="sec"><div class="who">${face(40,FUT)}<div>서른 살의 나</div></div><div class="bub">어느 쪽이 정답인지는 나도 몰라.</div></div>
 <div class="grow"></div><div style="display:grid;gap:10px;margin-top:22px"><button class="btn" id="pa">다시 살아보기</button><button class="btn ghost" id="hm">처음 화면으로</button></div>`);
 $('pa').onclick=()=>{i=STEPS.findIndex(x=>x.t==='path');go()};$('hm').onclick=()=>{i=0;go()}};
