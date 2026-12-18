let CU=null;
const IC={web:'<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M3 9h18M9 14l2 2 4-4"/>',mail:'<rect x="3" y="6" width="14" height="11" rx="2"/><path d="M3 8l7 5 7-5"/><circle cx="19" cy="6" r="3"/><path d="M19 4.8v1.5"/>',pw:'<path d="M12 3l8 3v6c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9.5a2 2 0 014 0V11"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v3M12 13.2v.01"/>',bug:'<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M12 8V5M8 12H4M16 12h4M8.5 17L5 19.5M15.5 17l3.5 2.5M9 5l1.5 1.5M15 5l-1.5 1.5"/>',link:'<path d="M10 14a4 4 0 005.7 0l2.6-2.6a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-2.6 2.6a4 4 0 005.7 5.7l1-1"/>',chk:'<rect x="3" y="5" width="13" height="10" rx="2"/><path d="M3 7l6.5 4.5L16 7"/><circle cx="16" cy="16" r="3.5"/><path d="M18.6 18.6L21 21"/>'};
const ico=(k,c)=>`<span class="fi" style="color:${c};background:color-mix(in srgb,${c} 12%,transparent)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg></span>`;
const TRAINING_IDS=TRAINING_SCORE_IDS;
const TOOL_IDS=SAFETY_TOOL_IDS;
const HM={phish:['mail','#34d399'],sites:['web','#f472b6'],pw:['pw','#a78bfa'],chat:['chat','#e5b13a'],mal:['bug','#e879f9'],url:['link','#fb923c'],email:['chk','#a3e635'],message:['chat','var(--message-accent)']};
/* home screen: same card language as the cover */
function home(){dash();nav()}
function dash(){const t=total(),p=Math.min(t/250,1),L=251.3,done=Object.keys(S.done).length,
 nm={phish:'Phishing messages',sites:'Fake websites',pw:'Passwords',chat:'Scam chat',mal:'Malware spotting'},
 wk=done?nm[Object.keys(MAX).map(k=>[k,S.sc[k]/MAX[k]]).sort((a,b)=>a[1]-b[1])[0][0]]:'Play a case',
 nx=t>=160?0:(t>=70?160:70)-t,arc='M10 95A80 80 0 0 1 170 95';
 $('#dash').innerHTML=`<div class="dash"><div class="pnl asc"><h3>Awareness score</h3><div class="ring" style="--p:${p}"><svg viewBox="0 0 200 200" role="img" aria-label="Score ${t} of 250"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0616d"/><stop offset=".5" stop-color="#e5b13a"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs><g class="tk">${Array.from({length:50},(_,i)=>{const a=(i/50)*2*Math.PI-Math.PI/2,on=i/50<p;return `<line x1="${100+86*Math.cos(a)}" y1="${100+86*Math.sin(a)}" x2="${100+94*Math.cos(a)}" y2="${100+94*Math.sin(a)}" class="${on?'on':''}" style="--d:${i*20}ms"/>`}).join('')}</g><circle cx="100" cy="100" r="72" class="rt"/><circle cx="100" cy="100" r="72" class="rf" stroke="url(#rg)" pathLength="100" stroke-dasharray="${p*100} 100" transform="rotate(-90 100 100)"/>${[70,160].map(m=>{const a=(m/250)*2*Math.PI-Math.PI/2;return `<circle cx="${100+72*Math.cos(a)}" cy="${100+72*Math.sin(a)}" r="4" class="ms ${t>=m?'hit':''}"/>`}).join('')}<g class="sweep"><line x1="100" y1="100" x2="100" y2="34"/></g></svg><div class="rc"><span class="rn" data-t="${t}">${t}</span><span class="ro">/ 250 pts</span><span class="rb">${rank(t)}</span></div></div><div class="rl"><span class="${t>=0?'hit':''}">Rookie</span><span class="${t>=70?'hit':''}">Analyst · 70</span><span class="${t>=160?'hit':''}">Hunter · 160</span></div></div><div class="pnl"><h3>Training status</h3><div class="stats"><div><b>${done}/5</b><small>Scored cases finished</small></div><div><b>${nx||'Max'}</b><small>${nx?'Points to next rank':'Top rank reached'}</small></div><div><b style="font-size:1.05rem;line-height:1.9rem">${wk}</b><small>Area to practise</small></div></div><div class="bar" style="margin-top:16px"><div style="width:${Math.min(t/160,1)*100}%;background:var(--acc)"></div></div><p class="mute" style="margin:0;font-size:.85rem">Rookie, then Analyst at 70 points, then Cyber Hunter at 160.</p></div>
 <div class="pnl wide tool-reward-status ${toolsUnlocked?'is-unlocked':''}"><h3>${toolsUnlocked?'Safety Tools unlocked':'Safety Tools reward'}</h3><div class="reward-progress"><p class="mute" style="margin:0">${toolsUnlocked?'Reward earned — all four Safety Tools are ready whenever you need them.':`Earn 30 points in Training Modules to unlock Password Battle, Link Checker, Email Checker and Message Checker.`}</p><b>${toolsUnlocked?'UNLOCKED':`${Math.min(trainingTotal(),TOOL_UNLOCK_POINTS)} / ${TOOL_UNLOCK_POINTS} pts`}</b></div><div class="bar"><div style="width:${toolsUnlocked?100:Math.min(trainingTotal()/TOOL_UNLOCK_POINTS,1)*100}%"></div></div>${toolsUnlocked?`<div class="row"><button class="btn" onclick="show('url')">Check a link</button><button class="btn alt" onclick="show('email')">Check an email</button><button class="btn alt" onclick="show('message')">Check a message</button><button class="btn alt" onclick="show('pw')">Password Battle</button></div>`:`<p class="mute" style="margin:0;font-size:.85rem">${Math.max(TOOL_UNLOCK_POINTS-trainingTotal(),0)} points to go. Only points from the Training Modules section count.</p>`}</div>
 <div class="pnl wide"><h3>Module scores</h3><p class="mute" style="margin:0 0 10px;font-size:.85rem">Points you earned / points on offer.</p><div class="mods">${Object.keys(MAX).map(k=>{const c=HM[k][1];return `<div style="--c:${c}"><div class="mh"><span>${nm[k]}</span><b>${S.sc[k]} / ${MAX[k]}</b></div><div class="mb"><i style="width:${Math.max(S.sc[k]/MAX[k]*100,2)}%"></i></div></div>`}).join('')}</div></div></div>`}
function countUp(){document.querySelectorAll(".rn").forEach(e=>{const T=+e.dataset.t,t0=performance.now();const f=n=>{const k=Math.min((n-t0)/1000,1);e.textContent=Math.round(T*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const _dash=dash;dash=function(){_dash();countUp()};
const _upd=upd;upd=function(){_upd();if(CU)window.scoutCloud('save', {sc:S.sc,done:S.done,pw:PW.score,toolsUnlocked}).catch(()=>toast('Your score could not be saved. Please try again.'))};
IC.home='<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>';IC.rep='<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>';IC.lock='<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v2"/>';
let CUR='home';
function nav(){const sd=$('#side');if(!sd)return;
 const tt=total(),rk=rank(tt),pct=Math.min(tt/250,1)*100,C=119.4;
 const ring=(p)=>`<svg class="rg" viewBox="0 0 44 44" aria-hidden="true"><circle class="bg" cx="22" cy="22" r="19"/>${p!=null?`<circle class="fg" cx="22" cy="22" r="19" stroke-dasharray="${(p/100*C).toFixed(1)} ${C}"/>`:''}</svg>`;
 const b=(id,lbl,sub,k,c,p,ok,locked=false)=>`<button class="sb-i${id==='home'?' sb-home':''}${locked?' is-locked':''}" style="--c:${c}" onclick="show('${id}')"${CUR===id?' aria-current="page"':''}${locked?' aria-disabled="true"':''}><span class="sb-ic">${ring(p)}${ico(locked?'lock':k,c)}${ok?'<span class="ok"><svg viewBox="0 0 12 12"><path d="M2.5 6.3l2.4 2.4 4.6-5"/></svg></span>':''}</span><span class="t">${lbl}<small>${sub}</small></span>${locked?'<span class="st">Locked</span>':''}</button>`;
 const hd=x=>`<div class="sb-h">${x}</div>`;
 const brand=`<div class="sb-me"><div class="r"><div><small>Your rank</small><div class="rk">${rk}</div></div><div class="n">${tt}<small>/ 250</small></div></div><div class="sb-meter"><i style="width:${pct}%"></i></div></div>`;
 const item=id=>{const c=CASES.find(c=>c[0]===id),h=HM[id],m=MAX[id];if(!c||!h)return '';const i=c[1].indexOf(': '),ttl=c[1].slice(i+2),locked=SAFETY_TOOL_IDS.includes(id)&&!toolsUnlocked,left=Math.max(TOOL_UNLOCK_POINTS-trainingTotal(),0);return b(id,ttl,locked?`${left} training pts to unlock`:m?`${S.sc[id]}/${m} pts`:'Check a suspicious item',h[0],h[1],locked?null:m?S.sc[id]/m*100:null,locked?false:!!S.done[id],locked)};
 const group=(title,ids,cls)=>`<div class="sb-group ${cls}" role="region" aria-label="${title}">${hd(title)}<div class="sb-group-items">${ids.map(item).join('')}</div></div>`;
 const toolsLabel=toolsUnlocked?'Safety Tools · Unlocked':`Safety Tools · ${Math.min(trainingTotal(),TOOL_UNLOCK_POINTS)}/${TOOL_UNLOCK_POINTS} pts`;
 sd.innerHTML=brand+b('home','Dashboard','Your progress','home','#8b5cf6',null,false)+group('Training Modules',TRAINING_IDS,'training')+group(toolsLabel,TOOL_IDS,'tools')+`<div class="sb-group progress" role="region" aria-label="Progress">${hd('Progress')}${b('report','Threat report','Summary of your results','rep','#f472b6',null,false)}</div>`}

const _show=show;show=function(id){if(!(SAFETY_TOOL_IDS.includes(id)&&!toolsUnlocked))CUR=id;_show(id)};
const _upd2=upd;upd=function(){_upd2();nav()};

(function(){
const g=id=>document.getElementById(id),G=g('gate'),RMq=matchMedia('(prefers-reduced-motion:reduce)').matches;let paused=RMq;const motion=document.createElement('button');motion.type='button';motion.className='motion-toggle';motion.textContent=paused?'Play animations':'Pause animations';G.appendChild(motion);motion.onclick=()=>{paused=!paused;motion.textContent=paused?'Play animations':'Pause animations';document.documentElement.classList.toggle('motion-paused',paused)};
/* background: hexagon security cells */
(function(){const cv=g('gfx'),x=cv.getContext('2d');let w,h,H=[],act=[],nx=0;const S=30,DX=S*1.5,DY=S*.866;
function sz(){w=cv.width=innerWidth;h=cv.height=innerHeight;H=[];for(let c=0;c*DX<w+S;c++)for(let r=0;r*DY*2<h+S*2;r++)H.push({x:c*DX,y:r*DY*2+(c%2?DY:0)})}
function hx(cx,cy,s){for(let i=0;i<6;i++){const a=Math.PI/3*i,px=cx+s*Math.cos(a),py=cy+s*Math.sin(a);i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
const COL=['93,242,168','167,139,250','244,114,182'];
function draw(tm){tm=tm||0;x.clearRect(0,0,w,h);x.lineWidth=1;x.strokeStyle='rgba(167,139,250,.075)';x.beginPath();for(const p of H)hx(p.x,p.y,S-1.5);x.stroke();
 if(!RMq&&!paused){const bnd=(tm/14)%(w+h+500)-250;for(const p of H){const d=Math.abs(p.x*.8+p.y*.6-bnd*.9);if(d<110){x.fillStyle='rgba(167,139,250,'+(.1*(1-d/110))+')';x.beginPath();hx(p.x,p.y,S-1.5);x.fill()}}
  if(tm>nx&&act.length<16){nx=tm+260+Math.random()*300;act.push({p:H[Math.random()*H.length|0],t0:tm,col:COL[Math.random()*3|0],life:2600+Math.random()*1800})}
  act=act.filter(q=>tm-q.t0<q.life);for(const q of act){const k=(tm-q.t0)/q.life,a=Math.sin(Math.PI*k);x.fillStyle='rgba('+q.col+','+.2*a+')';x.strokeStyle='rgba('+q.col+','+.55*a+')';x.beginPath();hx(q.p.x,q.p.y,S-1.5);x.fill();x.stroke()}
  if(!G.hidden)requestAnimationFrame(draw)}}
sz();addEventListener('resize',()=>{sz();if(RMq)draw()});requestAnimationFrame(draw)})();
/* typing line, live feed, counter, feature cards */
const TW=['Spot phishing emails','Crack-test your passwords','Outsmart scam chats','Inspect risky files and links'];let ti=0,ci=0,dl=false;
function type(){if(paused){setTimeout(type,250);return}const t=TW[ti];g('typ').textContent=t.slice(0,ci);let d=dl?30:70;if(!dl&&ci===t.length){dl=true;d=1400}else if(dl&&ci===0){dl=false;ti=(ti+1)%TW.length;d=300}else ci+=dl?-1:1;setTimeout(type,d)}
if(RMq)g('typ').textContent=TW[0];else type();
const L=[['o','BLOCKED','Phishing link tcs-parcel.top'],['w','FLAGGED','Lookalike domain paypa1-help.com'],['o','QUARANTINE','Invoice.pdf.exe'],['x','DENIED','Remote access request'],['o','REFUSED','OTP share request'],['w','WEAK','Password 123456, cracked in 0.2 s'],['o','BLOCKED','Fake delivery SMS'],['x','DENIED','Gift-card payment demand']];
let li=0;const fd=g('feed');function tick(){if(G.hidden||paused)return;const d=document.createElement('div'),l=L[li];const tn=new Date(),pz=v=>String(v).padStart(2,'0');d.innerHTML='<time>'+pz(tn.getHours())+':'+pz(tn.getMinutes())+':'+pz(tn.getSeconds())+'</time><i class="tg '+l[0]+'">'+l[1]+'</i><span>'+l[2]+'</span>';li=(li+1)%L.length;fd.appendChild(d);while(fd.children.length>4)fd.firstChild.remove()}
for(let i=0;i<4;i++)tick();if(!RMq){setInterval(tick,2400)}
/* captcha */
document.querySelectorAll('.capw').forEach(w=>{w.innerHTML='<label>Security check (CAPTCHA)</label><div class="cp"><canvas width="156" height="48"></canvas><button type="button" class="rf" aria-label="New code">&#8635;</button><input type="text" maxlength="5" placeholder="TYPE CODE" autocomplete="off" spellcheck="false"></div><small>Not case sensitive. Expires after 3 minutes.</small>';
 const x=w.querySelector('canvas').getContext('2d'),inp=w.querySelector('input'),R=Math.random;let code,exp;
 function gen(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';code=Array.from({length:5},()=>A[R()*A.length|0]).join('');exp=Date.now()+18e4;inp.value='';x.fillStyle='#0f0915';x.fillRect(0,0,156,48);
  for(let i=0;i<7;i++){x.strokeStyle='hsla('+R()*360+',60%,60%,.55)';x.beginPath();x.moveTo(R()*156,R()*48);x.bezierCurveTo(R()*156,R()*48,R()*156,R()*48,R()*156,R()*48);x.stroke()}
  [...code].forEach((ch,i)=>{x.save();x.translate(18+i*28,34+R()*8-4);x.rotate((R()-.5)*.6);x.font='700 28px "JetBrains Mono",monospace';x.fillStyle='hsl('+(90+R()*200)+',75%,75%)';x.textAlign='center';x.fillText(ch,0,0);x.restore()})}
 w.querySelector('.rf').onclick=gen;w.ok=()=>{const v=inp.value.trim().toUpperCase(),e=Date.now()>exp?'The security code expired. A new one is ready.':v!==code?'The security code does not match. A new one is ready.':'';gen();return e};gen()});
document.querySelectorAll('.show').forEach(b=>b.onclick=()=>{const i=b.previousElementSibling;i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'Show':'Hide'});
/* accounts: browser only, salted PBKDF2 hash, progress saved per account */
let entering=false;
async function enter(name,username,saved=null){if(entering||G.hidden)return;entering=true;CU=username||null;Object.keys(S.sc).forEach(k=>S.sc[k]=0);S.done={};PW.score=0;
 if(saved){Object.assign(S.sc,saved.sc);S.done=saved.done||{};PW.score=saved.pw||0}
 toolsUnlocked=!!(saved&&saved.toolsUnlocked)||trainingTotal()>=TOOL_UNLOCK_POINTS;
 shown=total();lastRank=rank(shown);$('#tot').textContent=shown;g('who').textContent=name;$('#hi').textContent=CU?'Welcome back, '+name:'Welcome, '+name;
 try{await window.LoginTransition.run(G,()=>{document.body.classList.remove('locked');show('home')})}finally{entering=false}}

function tab(up){g('tin').setAttribute('aria-selected',!up);g('tup').setAttribute('aria-selected',up);g('fin').hidden=up;g('fup').hidden=!up;
 g('ht').textContent=up?'Create your account':'Welcome back';g('hs').textContent=up?'Create your secure training account.':'Sign in with your email address.';
 g('sw').innerHTML=up?'Already have an account? <button type="button" id="swb">Sign in</button>':'No account yet? <button type="button" id="swb">Create one</button>';g('swb').onclick=()=>tab(!up)}
tab(false);g('tin').onclick=()=>tab(false);g('tup').onclick=()=>tab(true);
g('demo').onclick=()=>enter('Guest');
g('out').onclick=async()=>{await window.scoutCloud('signout');location.reload()};
g('upw').oninput=e=>{const a=analyse(e.target.value),m=g('mt'),c=['#f0616d','#f0616d','#e5b13a','#e5b13a','#34d399','#34d399'];m.style.width=a?(a.lvl+1)/6*100+'%':'0';if(a)m.style.background=c[a.lvl];g('ml').textContent=a?['On the most-guessed list','Very weak','Weak','Okay','Strong','Excellent'][a.lvl]:''};
g('fin').onsubmit=async e=>{e.preventDefault();if(entering||g('fin').querySelector('.pb').disabled)return;const email=g('ie').value.trim(),password=g('ip').value,er=g('ein');
 if(!email||!password){er.textContent='Enter your email and password.';return}
 const ce=g('fin').querySelector('.capw').ok();if(ce){er.textContent=ce;return}
 const button=g('fin').querySelector('.pb');button.disabled=true;er.textContent='Signing in…';
 try{const result=await window.scoutCloud('signin',{email,password});er.textContent='';await enter(result.name,result.id,result.progress)}catch(error){er.textContent=error.message}finally{button.disabled=false}};
g('fup').onsubmit=async e=>{e.preventDefault();if(entering||g('fup').querySelector('.pb').disabled)return;const name=g('un').value.trim(),email=g('ue').value.trim(),password=g('upw').value,er=g('eup');
 if(name.length<2){er.textContent='Enter your name.';return}
 if(!email){er.textContent='Enter your email address.';return}
 if(password.length<8){er.textContent='Use at least 8 characters for your password.';return}
 if(password!==g('uc').value){er.textContent='The two passwords do not match.';return}
 const ce=g('fup').querySelector('.capw').ok();if(ce){er.textContent=ce;return}
 const button=g('fup').querySelector('.pb');button.disabled=true;er.textContent='Creating your account…';
 try{const result=await window.scoutCloud('signup',{name,email,password});if(result.id)await enter(result.name,result.id,result.progress);else er.textContent='Check your email to confirm your account, then sign in.'}catch(error){er.textContent=error.message}finally{button.disabled=false}};
window.scoutCloud('session').then(result=>{if(result?.id)enter(result.name,result.id,result.progress)}).catch(()=>{});
})();
