/* ---------- 노트북 장면: 알림 배너, 창, 메뉴 막대, 독 ---------- */
const DK=()=>document.documentElement.classList.contains('dk');
const DOW=['일','월','화','수','목','금','토'];
const macBar=()=>{const d=new Date(s.y||2027,(s.m||2)-1,12);return `<div class="mbar"><b>인생 리허설</b><span>파일</span><span>편집</span><span>보기</span><span>윈도우</span>${window.SNDX?SNDX.btn():''}<em>${s.y}년 ${s.m}월 12일 (${DOW[d.getDay()]}) 오전 9:41</em></div>`};
const macClk=()=>{const d=new Date(s.y||2027,(s.m||2)-1,12);return `<div class="mclk"><div class="mcd">${s.y}년 ${s.m}월 12일 ${DOW[d.getDay()]}요일</div><div class="mct">9:41</div></div>`};
const macDock=()=>`<div class="mdock">${['메시지','피드','전화','은행','증권','카드사','헬스장'].map(a=>ic(a)).join('')}</div>`;
const macWin=(k,title,body,side)=>`<div class="dwin ${k}"><div class="dtb"><span class="dtl"><i></i><i></i><i></i></span>${k.startsWith('web')?`<span class="adr"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>${title}</span>`:`<b>${title}</b>`}</div><div class="dwm">${side||''}<div class="dwb">${body}</div></div></div>`;
let LASTAPP=false;
function deskWrap(cls,html){if(!DK()){LASTAPP=false;return html}
 const MB=macBar()+macClk(),DO=macDock();
 if(cls===''||cls==='wl'){const w=macWin('web gwin'+(LASTAPP?' still':''),'인생 리허설',html);LASTAPP=true;return MB+w+DO}
 LASTAPP=false;
 if(cls==='lock')return MB+html+DO;
 if(cls==='call'){
  if(html.includes('id="ans"')){const nm=(html.match(/font-size:30px;font-weight:700">([^<]+)</)||[])[1]||'';
   return MB+`<div class="dban in"><div class="cav">${nm[0]||''}</div><div class="dbt"><b>${nm}</b><small>영상통화</small></div><button class="dno" disabled>거절</button><button class="dacc" id="ans">수락</button></div>`+DO}
  const nm=(html.match(/<b style="font-size:20px">([^<]+)<\/b>/)||[])[1]||'';return MB+macWin('vc',nm+'와의 영상통화'.replace('와의',(nm.charCodeAt(nm.length-1)-44032)%28?'과의':'와의'),html)+DO}
 const h=html.match(/<div><b>([^<]*)<\/b><small>([^<]*)<\/small>/)||[],t=h[1]||'',sub=h[2]||'';
 if(html.includes('class="nwa'))return MB+macWin('web',`${t} | ${sub}`,html)+DO;
 if(html.includes('class="post'))return MB+macWin('web',`피드 | ${sub}`,html)+DO;
 const side=`<div class="dsd"><div class="dsh">채팅</div><div class="dsr on"><b>${t}</b><small>${sub}</small></div><div class="dsr"><b>나와의 채팅</b><small>메모</small></div></div>`;
 return MB+macWin('msg',t,html,side)+DO}
/* ---------- 데스크탑 뷰: 모바일 화면을 브라우저 전체로 ---------- */
(()=>{const Q=matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)');
const pref=()=>{try{return localStorage.getItem('rh-view')||'desk'}catch(e){return 'desk'}};
document.body.insertAdjacentHTML('beforeend','<button id="vwb"></button>');const B=document.getElementById('vwb');
B.onclick=()=>{try{localStorage.setItem('rh-view',pref()==='phone'?'desk':'phone')}catch(e){}apply()};
function apply(){const dk=Q.matches&&pref()!=='phone';document.documentElement.classList.toggle('dk',dk);B.style.display=Q.matches?'block':'none';B.textContent=dk?'휴대폰으로 보기':'데스크탑으로 보기';const cur=STEPS[i-1];if(cur&&cur.t==='home'&&dk!==apply.dk){i=0;go()}apply.dk=dk}
Q.addEventListener&&Q.addEventListener('change',apply);apply()})();

/* 첫 화면 시작: 노트북 장면 준비가 끝난 뒤 */
go();
