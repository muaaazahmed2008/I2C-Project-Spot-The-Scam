/* Spot the Scam · vibe layer (non-breaking). Adds motion only; never touches app state or handlers. */
(function(){'use strict';
var D=document,H=D.documentElement,B=D.body,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return(r||D).querySelector(s)};
function raf(f){requestAnimationFrame(f)}

/* 1. Loading intro: once per visit, skippable */
var intro=null;
function ready(){H.classList.remove('v-intro-on');H.classList.add('v-ready');afterReady()}
function inertSet(on){['gate','side'].forEach(function(id){var e=D.getElementById(id);if(e){on?e.setAttribute('inert',''):e.removeAttribute('inert')}});var m=$('main');if(m){on?m.setAttribute('inert',''):m.removeAttribute('inert')}}
function closeIntro(){if(!intro)return;var el=intro;intro=null;var fade=D.createElement('div');fade.setAttribute('aria-hidden','true');fade.style.cssText='position:fixed;inset:0;background:#000;z-index:10001;opacity:0;transition:opacity 650ms ease-in-out;pointer-events:auto';B.appendChild(fade);fade.getBoundingClientRect();fade.style.opacity='1';setTimeout(function(){el.remove();inertSet(false);ready();setTimeout(function(){fade.style.transition='opacity 850ms ease-in-out';fade.style.opacity='0';setTimeout(function(){fade.remove()},900)},250)},680)}
function openIntro(){
  intro=D.createElement('div');intro.id='v-intro';intro.setAttribute('role','dialog');intro.setAttribute('aria-modal','true');intro.setAttribute('aria-label','Loading Spot the Scam');
  intro.innerHTML='<div class="s-rays"></div><div class="s-stage"><svg viewBox="0 0 320 320" aria-hidden="true"><defs><linearGradient id="sgrad" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#58a9ff"/><stop offset=".38" stop-color="#ad79ff"/><stop offset=".65" stop-color="#7737dc"/><stop offset="1" stop-color="#f36cc9"/></linearGradient><linearGradient id="sedge"><stop stop-color="#bde5ff"/><stop offset="1" stop-color="#fbb4ec"/></linearGradient></defs><path class="s-ribbon" pathLength="1" d="M224 83 C192 49 111 49 91 95 C66 152 240 145 232 211 C226 268 124 280 85 238" fill="none" stroke="url(#sgrad)" stroke-width="51" stroke-linecap="butt"/><path class="s-shine" pathLength="1" d="M224 83 C192 49 111 49 91 95 C66 152 240 145 232 211 C226 268 124 280 85 238" fill="none" stroke="url(#sedge)" stroke-width="2" opacity=".8"/></svg><div class="s-title">SPOT THE SCAM</div></div><button type="button" class="v-skip">Skip</button><button type="button" class="s-sound">Enable intro sound</button>';
  B.appendChild(intro);inertSet(true);
  var sk=$('.v-skip',intro), sound=$('.s-sound',intro), played=false;
  var audio=new Audio('assets/audio/intro.mp3');
  audio.preload='auto';audio.volume=.8;
  function enable(){if(played||!intro)return;audio.play().then(function(){played=true;sound.textContent='Sound enabled';}).catch(function(){sound.textContent='Enable intro sound';});}
  function skip(){audio.pause();closeIntro();}
  sound.addEventListener('click',enable);sk.addEventListener('click',skip);
  D.addEventListener('keydown',function k(e){if(e.key==='Escape'&&intro){skip();D.removeEventListener('keydown',k)}});
  enable();setTimeout(closeIntro,4450);

}
try{if(H.classList.contains('v-intro-on'))openIntro();else ready()}catch(e){inertSet(false);ready()}

/* 2. After intro: glitch the headline once, count the scan stats up */
function afterReady(){
  var h=$('.gl h1');if(h&&!rm){h.setAttribute('data-text',h.textContent);setTimeout(function(){h.classList.add('v-glitch')},700);setTimeout(function(){h.classList.remove('v-glitch')},1700)}
  if(rm)return;
  ['n0','n1'].forEach(function(id,i){var el=D.getElementById(id);if(!el)return;var to=parseInt(el.textContent.replace(/\D/g,''),10),t0=performance.now()+300+i*120,dur=1300;
    (function f(n){if(n<t0){raf(f);return}var p=Math.min((n-t0)/dur,1),v=Math.round(to*(1-Math.pow(1-p,3)));
      var cur=parseInt(el.textContent.replace(/\D/g,''),10);if(cur>to&&p<1)return;   /* app's live feed already took over */
      el.textContent=v.toLocaleString('en-US');if(p<1)raf(f)})(performance.now())});
}

/* 3. Page transitions: animate whichever section just became visible */
function enter(sec){if(rm||H.classList.contains('motion-paused'))return;sec.classList.remove('v-enter');void sec.offsetWidth;sec.classList.add('v-enter');setTimeout(function(){sec.classList.remove('v-enter')},1100)}
var main=$('main');
if(main){new MutationObserver(function(ms){ms.forEach(function(m){var t=m.target;if(t.tagName==='SECTION'&&t.parentNode===main&&!t.hidden)enter(t)})}).observe(main,{attributes:true,attributeFilter:['hidden'],subtree:true});}
new MutationObserver(function(){if(!B.classList.contains('locked')&&main){var s=main.querySelector(':scope>section:not([hidden])');if(s)enter(s)}}).observe(B,{attributes:true,attributeFilter:['class']});

/* 4. Scroll progress bar (window or the gate's own scroller) */
var bar=D.createElement('div');bar.id='v-progress';bar.setAttribute('aria-hidden','true');B.appendChild(bar);
var gate=D.getElementById('gate'),tick=false;
function prog(){tick=false;var s=B.classList.contains('locked')&&gate&&gate.scrollHeight>gate.clientHeight?gate:null,top=s?s.scrollTop:(window.scrollY||H.scrollTop),max=s?s.scrollHeight-s.clientHeight:H.scrollHeight-H.clientHeight;bar.style.transform='scaleX('+(max>0?Math.min(top/max,1):0)+')'}
function qp(){if(!tick){tick=true;raf(prog)}}
addEventListener('scroll',qp,{passive:true});if(gate)gate.addEventListener('scroll',qp,{passive:true});addEventListener('resize',qp);

/* 5. Cursor glow: desktop pointers only */
if(!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  var c=D.createElement('div');c.id='v-cursor';c.setAttribute('aria-hidden','true');B.appendChild(c);
  var x=-999,y=-999,cx=x,cy=y,run=false;
  function loop(){cx+=(x-cx)*.14;cy+=(y-cy)*.14;c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';if(Math.abs(x-cx)>.5||Math.abs(y-cy)>.5)raf(loop);else run=false}
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;c.classList.add('on');if(!run){run=true;raf(loop)}},{passive:true});
  D.documentElement.addEventListener('pointerleave',function(){c.classList.remove('on')});
}
})();
