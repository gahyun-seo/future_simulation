/* ---------- 효과음: 파일 없이 브라우저에서 합성 (맑고 짧은 시스템 소리) ---------- */
const SND=(()=>{let ctx=null,out=null,ringT=0,lastTok=0;
 let on=(()=>{try{return localStorage.getItem('rh-sound')!=='off'}catch(e){return true}})();
 const init=()=>{if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=.55;out.connect(ctx.destination)}catch(e){ctx=null}};
 /* 휴대폰(특히 아이폰)은 손을 뗄 때(touchend, click)만 소리를 켤 수 있어서 그때도 깨움 */
 let primed=false;
 const unlock=()=>{init();if(!ctx)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  if(!primed){try{const b=ctx.createBuffer(1,1,22050),src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);src.start(0);primed=true}catch(e){}}};
 ['pointerdown','pointerup','touchstart','touchend','mousedown','click','keydown'].forEach(e=>addEventListener(e,unlock,{capture:true,passive:true}));
 /* 음 하나: 주파수, 시작(초), 길이, 파형, 크기, 끝 주파수 */
 const tone=(f,t,d,type='sine',g=.2,f2)=>{const o=ctx.createOscillator(),v=ctx.createGain(),T=ctx.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+d);
  v.gain.setValueAtTime(0,T);v.gain.linearRampToValueAtTime(g,T+.006);v.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(v);v.connect(out);o.start(T);o.stop(T+d+.02)};
 const S={
  notif:()=>{tone(1318.5,0,.22,'sine',.18);tone(1760,.11,.32,'sine',.16)},
  ring:()=>{[0,.16,.32].forEach((t,k)=>{tone(k%2?1108.7:880,t,.14,'sine',.14);tone(k%2?2217:1760,t,.1,'sine',.03)})},
  tok:()=>tone(1150,0,.05,'sine',.07,900),
  click:()=>tone(1600,0,.03,'triangle',.06,1200),
  coin:()=>{tone(1568,0,.09,'triangle',.11);tone(2093,.07,.22,'triangle',.1)},
  down:()=>tone(392,0,.16,'sine',.13,262),
  tick:()=>tone(2400,0,.018,'square',.018),
  ding:()=>{tone(1046.5,0,.6,'sine',.15);tone(1568,0,.6,'sine',.07);tone(2093,.0,.35,'sine',.03)},
  rise:()=>[523.3,659.3,784,1046.5].forEach((f,k)=>tone(f,k*.085,k===3?.5:.16,'sine',.13))
 };
 const play=k=>{if(!on||!S[k])return;init();if(!ctx)return;if(ctx.state==='running'){try{S[k]()}catch(e){}return}
  /* 아직 켜지는 중이면 버리지 말고 켜진 뒤 재생 */
  ctx.resume().then(()=>{if(ctx.state==='running')try{S[k]()}catch(e){}}).catch(()=>{})};
 const ringStart=()=>{clearInterval(ringT);play('ring');ringT=setInterval(()=>{if(!document.getElementById('ans')){clearInterval(ringT);return}play('ring')},1900)};
 /* 화면이 바뀔 때 */
 const onShow=()=>{clearInterval(ringT);
  if(document.getElementById('ans')){setTimeout(()=>{if(document.getElementById('ans'))ringStart()},350);return}
  if(scr.querySelector('.notif'))setTimeout(()=>play('notif'),600);
  if(document.getElementById('nw')&&scr.querySelector('.eh'))setTimeout(()=>play('rise'),500);
  scr.querySelectorAll('i.pay').forEach(c=>{const d=parseFloat(c.style.animationDelay)||0;setTimeout(()=>{if(c.isConnected)play(c.classList.contains('u')?'coin':'down')},d*1000+120)})};
 /* 메신저와 통화 말풍선 */
 new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1&&(n.classList.contains('gm')||n.classList.contains('bub'))&&n.parentElement&&n.parentElement.id==='c'){const t=Date.now();if(t-lastTok>80){lastTok=t;play('tok')}return}}}).observe(scr,{childList:true,subtree:true});
 /* 선택지 누를 때 */
 addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.opt,#ans,.dacc'))play('click')},true);
 /* 소리 켜고 끄기 */
 const icon=()=>on?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>';
 const set=v=>{on=v;try{localStorage.setItem('rh-sound',v?'on':'off')}catch(e){}document.querySelectorAll('.sndb').forEach(b=>{b.innerHTML=icon();b.setAttribute('aria-label',on?'소리 끄기':'소리 켜기')});if(on){unlock();setTimeout(()=>play('click'),30)}};
 document.body.insertAdjacentHTML('beforeend',`<button class="sndb sndf" aria-label="${on?'소리 끄기':'소리 켜기'}">${icon()}</button>`);
 addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.sndb')){e.stopPropagation();set(!on)}},true);
 const API={play,onShow,btn:()=>`<button class="sndb mbs" aria-label="${on?'소리 끄기':'소리 켜기'}">${icon()}</button>`};window.SNDX=API;return API})();
