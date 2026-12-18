const $=s=>document.querySelector(s);
let CT=0;
const S={sc:{phish:0,sites:0,pw:0,chat:0,mal:0},done:{}};
const MAX={phish:100,sites:30,pw:30,chat:40,mal:50};
const CASES=[["phish","Case 1: Phishing inbox","Tap the red flags in messages. One is genuine."],["sites","Case 2: Fake website","Two login pages. Only one is real."],["pw","Case 3: Password battle","Watch a bot try to crack you."],["chat","Case 4: Scam chat","A fake tech-support agent messages you. Survive the conversation."],["mal","Case 5: Malware or safe?","Inspect files and apps, then decide."],["url","Bonus: Link checker","Paste any link and get a risk read."],["email","Bonus: Email checker","Paste an email and see if it looks suspicious."],["message","Tool: Message checker","Check suspicious texts and chat messages."]];

const TRAINING_SCORE_IDS=["phish","sites","chat","mal"],SAFETY_TOOL_IDS=["pw","url","email","message"],TOOL_UNLOCK_POINTS=30;
let toolsUnlocked=false;
function total(){return Object.values(S.sc).reduce((a,b)=>a+b,0)}
function trainingTotal(){return TRAINING_SCORE_IDS.reduce((sum,id)=>sum+(S.sc[id]||0),0)}
function updateToolUnlock(){const was=toolsUnlocked;if(trainingTotal()>=TOOL_UNLOCK_POINTS)toolsUnlocked=true;return !was&&toolsUnlocked}
function rank(t){return t>=160?'Cyber Hunter':t>=70?'Analyst':'Rookie'}
function openUnlockModal(){const m=$('#unlock-modal');if(!m)return;m.classList.remove('lock-open');m.hidden=false;requestAnimationFrame(()=>{m.classList.add('open');window.unlockCelebration?.play(()=>m.classList.add('lock-open'))});if(!RM)confetti();$('#um-cta')?.focus()}
function closeUnlockModal(){const m=$('#unlock-modal');if(!m||m.hidden)return;window.unlockCelebration?.stop();m.classList.remove('open');setTimeout(()=>{if(!m.classList.contains('open'))m.hidden=true},260)}
$('#um-sound')?.addEventListener('click',e=>{const muted=window.unlockCelebration?.toggleMute()||false,b=e.currentTarget;b.setAttribute('aria-pressed',String(muted));b.setAttribute('aria-label',muted?'Unmute celebration sound':'Mute celebration sound');b.title=b.getAttribute('aria-label')});
$('#um-close')?.addEventListener('click',closeUnlockModal);
function exploreSafetyTools(id='url'){
 if(!SAFETY_TOOL_IDS.includes(id)||!toolsUnlocked)return;
 closeUnlockModal();show(id);
 const destination=$('#'+id);
 if(!destination)return;
 window.unlockCelebration?.playConnection();
 destination.classList.remove('tools-arrival');void destination.offsetWidth;destination.classList.add('tools-arrival');
 setTimeout(()=>{
  if(destination.hidden)return;
  const heading=destination.querySelector('h2');
  if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}
  $('#side .tools [aria-current="page"]')?.scrollIntoView({behavior:RM?'instant':'smooth',block:'nearest',inline:'nearest'});
 },280);
}
$('#um-cta')?.addEventListener('click',()=>exploreSafetyTools());
$('#unlock-modal')?.addEventListener('click',e=>{if(e.target.id==='unlock-modal')closeUnlockModal()});
document.querySelectorAll('#unlock-modal .um-tool').forEach(b=>b.addEventListener('click',()=>exploreSafetyTools(b.dataset.tool)));
addEventListener('keydown',e=>{if(e.key==='Escape')closeUnlockModal()});
function upd(){const t=total(),el=$('#tot'),r=rank(t),newlyUnlocked=updateToolUnlock();if(t!==shown){shown=t;el.textContent=t;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}$('#rank').textContent=r;if(r!==lastRank){toast('Rank up: '+r);lastRank=r}if(newlyUnlocked&&!document.body.classList.contains('locked'))setTimeout(openUnlockModal,320)}
function show(id){if(SAFETY_TOOL_IDS.includes(id)&&!toolsUnlocked){const left=Math.max(TOOL_UNLOCK_POINTS-trainingTotal(),0);toast(`Earn ${left} more training point${left===1?'':'s'} to unlock Safety Tools.`);return}CT++;if(typeof PW!=="undefined")clearInterval(PW.timer);document.querySelectorAll("main>section").forEach(x=>x.hidden=x.id!==id);window.scrollTo(0,0);
 if(id==="home")home();if(id==="report")report();if(id==="phish")startPhish();if(id==="sites")startSites();if(id==="pw"){$("#pwbest").textContent=`${PW.score}/${MAX.pw}`;$("#pwin").focus()}if(id==='chat')startChat();if(id==='mal')startMal();const el=$('#'+id);el.classList.remove('in');void el.offsetWidth;el.classList.add('in');upd()}
function home(){$("#cases").innerHTML=CASES.map(c=>`<button class="card" onclick="show('${c[0]}')"><strong>${c[1]}${S.done[c[0]]?'<span class="st">done</span>':''}</strong><small>${c[2]}</small></button>`).join("")}

/* ---------- Case 1: phishing ---------- */
const MSGS=[
{kind:"phish",from:"{{support@paypa1-help.com|The domain says paypa1 (with a number one), not the real company.}}",subj:"{{URGENT: account closes in 24 hours|Scammers create panic so you act before thinking.}}",
 body:"{{Dear Customer,|A real company uses your name. Generic greetings are common in mass phishing.}} We noticed unusual activity. {{Verify your account now at http://paypa1-secure-login.com/verify|The link goes to a lookalike site made to steal your login.}} or it will be {{permanently closed.|A threat to pressure you.}} Details are in the attached file {{Invoice.pdf.exe|A double extension. The real type is .exe, a program, not a PDF.}}"},
{kind:"phish",from:"{{+92 300 0000 777 (unknown number)|Real couriers use official sender IDs, not random numbers.}}",subj:"SMS",
 body:"Your parcel is on hold. Pay a Rs 49 customs fee at {{http://tcs-parcel.top/pay|Odd domain ending in .top. This is not the courier’s site.}} {{within 12 hours|Artificial deadline to rush you.}} or it will be returned."},
{kind:"legit",from:"University Library &lt;library@uni.edu&gt;",subj:"Book due on Friday",
 body:"Hello Sara, your book is due on Friday. You can renew it by signing in on the library website the way you usually do. If you have already returned it, no action is needed. Thank you."}];
let P;
function tok(t){return t.split(/(\{\{.+?\}\})/).map(p=>{const m=p.match(/^\{\{(.+?)\|(.+?)\}\}$/);
 if(m)return `<span class="w" data-f="1" data-why="${m[2]}">${m[1]}</span>`;
 return p.split(/(\s+)/).map(w=>w.trim()?`<span class="w">${w}</span>`:w).join("")}).join("")}
const PHISH_LEVELS={easy:{name:"Easy",icon:"🌱",desc:"Obvious warning signs",detail:"Start with suspicious senders, prizes and urgent requests."},medium:{name:"Medium",icon:"🔎",desc:"Convincing disguises",detail:"Investigate delivery notices and workplace requests."},hard:{name:"Hard",icon:"🛡️",desc:"Subtle deception",detail:"Inspect polished emails with carefully hidden clues."}};
let phishRequest=0,phishBusy=false;
function startPhish(){phishRequest++;drawPhishLevels()}
function drawPhishLevels(error=""){const busy=phishBusy;$("#phish").innerHTML=`<div class="pg-shell"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">🤖</div><div><p class="pg-kicker">OFFLINE TRAINING BOT</p><h2>Phishing Inbox</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div><div class="pg-level-intro"><span class="pg-bot-label">● SCOUT · AI BOT</span><h3>Choose your difficulty</h3><p>10 cases · 10 points each · 100 on offer. Trust your instincts.</p></div><div class="pg-levels">${Object.entries(PHISH_LEVELS).map(([key,l])=>`<button class="pg-level ${key}" onclick="generatePhish('${key}')" ${busy?'disabled':''}><span class="pg-level-icon" aria-hidden="true">${l.icon}</span><b>${l.name}</b><strong>${l.desc}</strong><small>${l.detail}</small><span class="pg-level-foot">10 practice cases <span>→</span></span></button>`).join("")}</div><div class="pg-bot-status" role="status" aria-live="polite">${busy?'🤖 Scout is preparing your 10 cases…':error||'🤖 Scout is ready.'}</div></div>`}
async function generatePhish(difficulty){if(phishBusy||!PHISH_LEVELS[difficulty])return;phishBusy=true;const request=++phishRequest;drawPhishLevels();try{const bot=window.spotTheScamAI;if(!bot)throw new Error("Open this game from the app to connect to the AI bot.");const result=await bot.generate(difficulty);if(!result.ok)throw new Error(result.error);if(request!==phishRequest||$("#phish").hidden)return;P={i:0,pts:[],correct:0,difficulty,cases:result.cases};drawPhish()}catch(error){if(request===phishRequest&&!$("#phish").hidden)drawPhishLevels(error.message||"The AI bot is unavailable. Try again shortly.")}finally{phishBusy=false;if(!$("#phish").hidden&&!$("#msg")){const status=$(".pg-bot-status").textContent;drawPhishLevels(status)}}}
function phishScore(){return P.pts.reduce((a,b)=>a+(b||0),0)}
function drawPhish(){const m=P.cases[P.i];P.ans=false;const score=P.pts.reduce((a,b)=>a+(b||0),0);const channel=m.subj==="SMS"?"TEXT MESSAGE":"EMAIL TRANSMISSION";
 $("#phish").innerHTML=`<div class="pg-shell"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">🎮</div><div><p class="pg-kicker">SCOUT · OFFLINE PRACTICE MISSION</p><h2>Phishing Quest</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div>
 <div class="pg-hud"><div class="pg-rounds" aria-label="Round ${P.i+1} of ${P.cases.length}">${P.cases.map((_,i)=>`<span class="${i<P.i?'done':i===P.i?'now':''}">${i<P.i?'✓':i+1}</span>`).join("")}<b class="pg-round-label">ROUND ${P.i+1}/${P.cases.length}</b></div><div class="pg-stat"><small>⭐ POINTS</small><b>${score}</b></div><div class="pg-stat"><small>🏆 LEVEL</small><b>${PHISH_LEVELS[P.difficulty].name}</b></div></div>
 <div class="pg-body"><div class="pg-brief"><p>Scan the message. Tap every suspicious clue, then choose your move. The right call is worth 10 points.</p><span class="pg-step">INVESTIGATE → DECIDE</span></div>
 <div class="pg-message"><div class="pg-msghead"><div class="pg-avatar">${m.subj==="SMS"?"💬":"✉️"}</div><div><b>Mystery message</b><small>${channel} · UNVERIFIED</small></div><span class="pg-live">NEW</span></div><div class="msg" id="msg"><div class="meta"><div><b>From:</b> ${tok(m.from)}</div><div><b>Subject:</b> ${tok(m.subj)}</div></div><div>${tok(m.body)}</div></div></div>
 <div class="pg-select"><span>Evidence selected: <b id="pgflags">0</b></span><span class="pg-keyhint">TAP WORDS TO COLLECT CLUES</span></div>
 <div class="row" id="acts"><div class="pg-options"><button class="pg-option" onclick="phishSubmit(false)"><span class="pg-letter">A</span><span><b>It’s a scam!</b><small>Submit the suspicious clues you found</small></span><span class="pg-arrow">→</span></button><button class="pg-option genuine" onclick="phishSubmit(true)"><span class="pg-letter">B</span><span><b>Looks safe!</b><small>No scam here — clear the message</small></span><span class="pg-arrow">→</span></button></div></div><div id="pfb" aria-live="polite"></div></div></div>`;
  $("#msg").onclick=e=>{const w=e.target.closest(".w");if(w&&!P.ans){w.classList.toggle("sel");$("#pgflags").textContent=document.querySelectorAll("#msg .w.sel").length}}}
function phishSubmit(legit){if(!P||P.ans)return;const m=P.cases[P.i];P.ans=true;const ws=[...document.querySelectorAll("#msg .w")];
 let found=0,fa=0,miss=0,why=[];
 ws.forEach(w=>{const f=w.dataset.f,s=w.classList.contains("sel");w.classList.remove("sel");
  if(f&&s){found++;w.classList.add("hit")}else if(f){miss++;w.classList.add("miss")}else if(s){fa++;w.classList.add("fa")}
  if(f)why.push(w.dataset.why)});
 let pts,note;
 if(m.kind==="legit"){pts=legit?10:0;note=legit?"Correct. This message asks for no urgent action and gives no strange links. Not everything is a scam, and over-suspicion has a cost too.":"False alarm. Nothing here pressures you, hides a link or asks for secrets. Learning to trust the genuine ones matters."}
 else{pts=legit?0:10;note=legit?"This was phishing. The flags are marked below.":`Right call. You found ${found} of ${found+miss} clues${fa?` and tapped ${fa} harmless word${fa>1?"s":""}`:""}.`}
 P.pts[P.i]=pts;if(legit===(m.kind==="legit"))P.correct++;fx(pts>0);S.sc.phish=phishScore();upd();
  $("#acts").innerHTML=`<button class="btn pg-next" onclick="phishNext()">${P.i<P.cases.length-1?"Next challenge →":"Complete mission →"}</button>`;
 $("#pfb").innerHTML=`<div class="fb"><b>+${pts} points.</b> ${note}${why.length?`<ul>${why.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}</div>`}
function phishNext(){if(!P||!P.ans)return;if(P.i<P.cases.length-1){P.i++;drawPhish()}else{S.done.phish=1;upd();$("#phish").innerHTML=`<div class="pg-shell pg-complete"><div class="pg-emblem" aria-hidden="true">🏁</div><p class="pg-kicker">${PHISH_LEVELS[P.difficulty].name.toUpperCase()} · MISSION COMPLETE</p><h2>All 10 cases investigated</h2><div class="pg-hud"><div class="pg-stat"><small>CORRECT VERDICTS</small><b>${P.correct}/10</b></div><div class="pg-stat"><small>MODULE SCORE</small><b>${S.sc.phish}/${MAX.phish}</b></div><div class="pg-stat"><small>AI BOT</small><b>Scout</b></div></div><p>🤖 Scout: ${P.correct>=8?"Great work. You spotted the difference between trust and deception.":"Keep practising. Check the sender, the request and the context before acting."}</p><div class="row"><button class="btn pg-next" onclick="startPhish()">Choose difficulty →</button><button class="pg-quit" onclick="goHome()">← Dashboard</button></div></div>`}}

/* ---------- Case 2: fake websites ---------- */
const SITES=[
{name:"SafeBank login",real:"https://www.safebank.com/login",fake:"https://www.safebank.com.secure-login.xyz/login",why:"Read a web address from right to left up to the first single slash. The real owner is the part just before .com or .xyz. In the fake, the owner is secure-login.xyz, and safebank.com is only a decoy subdomain."},
{name:"University webmail",real:"https://mail.uni.edu/webmail",fake:"http://mail.uni-edu.com/webmail",why:"The fake has no padlock (http, not https) and uses a lookalike domain, uni-edu.com. Always compare the exact domain, not just the look of the page."},
{name:"ShopMart checkout",real:"https://www.shopmart.com/pay",fake:"https://www.shopmart.com@185.22.4.9/pay",why:"Everything before an @ sign is ignored by the browser. This link really goes to the numeric address 185.22.4.9. A raw number instead of a name is a major warning sign."}];
let T;
function startSites(){T={i:0,pts:[],correct:0};drawSite()}
function drawSite(){const s=SITES[T.i],fl=Math.random()<.5,A=fl?s.fake:s.real,B=fl?s.real:s.fake;T.ans=false;const sc=T.pts.reduce((a,b)=>a+(b||0),0);
 const box=(u,k,ltr)=>`<div class="pg-site-card" id="b${k}"><div class="pg-urlbar"><span class="pg-dots" aria-hidden="true"><i></i><i></i><i></i></span><div class="pg-urltext">${u}</div></div><div class="pg-login-mock"><b>${s.name}</b><i></i><i></i></div><div class="pg-site-foot"><button class="pg-option" onclick="siteAns(${k},'${u===s.real}')"><span class="pg-letter">${ltr}</span><span><b>This one is real</b><small>Verify domain &amp; protocol</small></span><span class="pg-arrow">→</span></button></div></div>`;
 $("#sites").innerHTML=`<div class="pg-shell"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">🌐</div><div><p class="pg-kicker">TRAINING MODULE · CASE 02</p><h2>Fake Website</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div>
 <div class="pg-hud"><div class="pg-rounds" aria-label="Round ${T.i+1} of ${SITES.length}">${SITES.map((_,i)=>`<span class="${i<T.i?'done':i===T.i?'now':''}">${i<T.i?'✓':i+1}</span>`).join("")}<b class="pg-round-label">ROUND ${T.i+1}/${SITES.length}</b></div><div class="pg-stat"><small>⭐ POINTS</small><b>${sc}</b></div><div class="pg-stat"><small>🎯 MAX</small><b>${MAX.sites} PTS</b></div></div>
 <div class="pg-body"><div class="pg-brief"><p>Both login pages look identical. Inspect the address bars carefully and pick the genuine site.</p><span class="pg-step">COMPARE → VERIFY</span></div>
 <div class="pg-sites-grid">${box(A,0,'A')}${box(B,1,'B')}</div><div id="sfb" aria-live="polite"></div></div></div>`}
function siteAns(k,isReal){if(T.ans)return;T.ans=true;const s=SITES[T.i];const right=isReal==="true";
 T.pts[T.i]=right?10:0;if(right)T.correct++;fx(right);S.sc.sites=T.pts.reduce((a,b)=>a+(b||0),0);upd();
 document.querySelectorAll("#sites .pg-site-card").forEach(b=>{const u=b.querySelector(".pg-urltext").textContent;b.classList.add(u===s.real?"ok":"no")});
 $("#sfb").innerHTML=`<div class="fb"><b>${right?"+10 points. Correct.":"Not this time."}</b> ${s.why}</div><div class="pg-actions"><button class="pg-next full" onclick="siteNext()">${T.i<SITES.length-1?"Next round →":"Complete case →"}</button></div>`}
function siteNext(){if(T.i<SITES.length-1){T.i++;drawSite()}else{S.done.sites=1;upd();$("#sites").innerHTML=`<div class="pg-shell pg-complete"><div class="pg-emblem" aria-hidden="true">🏁</div><p class="pg-kicker">CASE 02 · MISSION COMPLETE</p><h2>All ${SITES.length} websites inspected</h2><div class="pg-hud"><div class="pg-stat"><small>CORRECT VERDICTS</small><b>${T.correct}/${SITES.length}</b></div><div class="pg-stat"><small>MODULE SCORE</small><b>${S.sc.sites}/${MAX.sites}</b></div><div class="pg-stat"><small>STATUS</small><b>Done</b></div></div><p>Always read the domain right-to-left up to the first slash and confirm HTTPS before entering credentials.</p><div class="pg-actions"><button class="pg-next" onclick="startSites()">Play again →</button><button class="pg-btn-alt" onclick="goHome()">← Dashboard</button></div></div>`}}

/* ---------- Case 3: password battle ---------- */
const COMMON=["password","123456","12345678","qwerty","iloveyou","admin","letmein","welcome","111111","abc123","pakistan","dragon","monkey","football","princess"];
const GPS=1e10;
function fmt(sec){if(sec<1)return"instantly";const u=[["year",31557600],["day",86400],["hour",3600],["minute",60],["second",1]];
 if(sec>3.15576e9)return"centuries";for(const[n,v]of u){if(sec>=v){const x=Math.floor(sec/v);return x+" "+n+(x>1?"s":"")}}return"instantly"}
let PW={score:0,timer:null};
function analyse(p){if(!p)return null;const base=p.toLowerCase().replace(/[0-9!@$]+$/,"").replace(/0/g,"o").replace(/1/g,"i").replace(/@/g,"a").replace(/\$/g,"s");
 const common=COMMON.includes(p.toLowerCase())||COMMON.includes(base);
 let pool=0;if(/[a-z]/.test(p))pool+=26;if(/[A-Z]/.test(p))pool+=26;if(/[0-9]/.test(p))pool+=10;if(/[^A-Za-z0-9]/.test(p))pool+=33;
 const combos=Math.pow(pool,p.length),sec=common?0:combos/GPS/2;
 const lvl=common?0:sec<60?1:sec<86400?2:sec<3.15576e7?3:sec<3.15576e9?4:5;return{common,sec,lvl,len:p.length}}
$("#pwin").addEventListener("input",e=>{const p=e.target.value,a=analyse(p),bar=$("#pwbar"),t=$("#term");clearInterval(PW.timer);
 if(!a){bar.style.width="0";$("#pwtime").textContent="Ready";$("#pwverdict").textContent="—";t.textContent="> bot idle";return}
 const cols=["var(--pg-hard)","var(--pg-hard)","var(--pg-medium)","var(--pg-medium)","var(--pg-easy)","var(--pg-easy)"];
 bar.style.width=(a.lvl+1)/6*100+"%";bar.style.background=cols[a.lvl];
 $("#pwtime").textContent=a.common?"Cracked instantly":fmt(a.sec);
 $("#pwverdict").innerHTML=a.common?'<span class="risky">Common</span>':["","Very weak","Weak","Okay","Strong","Excellent"][a.lvl].replace(/^(.+)$/,m=>`<span class="${a.lvl>=4?"safe":a.lvl>=2?"maybe":"risky"}">${m}</span>`);
 let n=0;const g=a.common?["123456","qwerty","password",p]:["aaaaaa","aaaaab","Summer2024","letmein1","P@ssw0rd","xK9#..."],lines=[];
 PW.timer=setInterval(()=>{const w=g[Math.min(n,g.length-1)];lines.push("> trying "+(n<g.length-1||a.common?w:"…"+Math.random().toString(36).slice(2,2+a.len))+(a.common&&n===g.length-1?"   MATCH FOUND":""));
  t.innerHTML=lines.slice(-4).join("<br>").replace(/MATCH FOUND/,"<b>MATCH FOUND</b>");n++;if(n>7||(a.common&&n>=g.length))clearInterval(PW.timer)},220)});
$("#pwlock").onclick=()=>{const a=analyse($("#pwin").value);if(!a)return;const pts=[0,6,12,18,24,30][a.lvl];PW.score=Math.max(PW.score,pts);S.sc.pw=PW.score;S.done.pw=1;upd();fx(pts>=18);
 $("#pwbest").textContent=`${PW.score}/${MAX.pw}`;
 const tip=a.lvl>=4?"Great. Long passphrases beat short complex ones. Use a password manager so every site gets a different one.":"Tip: length matters most. Try four random words, like river-lamp-orbit-seven, and add a number. Never reuse a password.";
 const f=$("#pwfb");f.hidden=false;f.innerHTML=`<b>+${pts} points (best so far: ${PW.score}).</b> ${tip}`};

/* ---------- effects ---------- */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;let streak=0,shown=0,lastRank='Rookie';
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);d.animate([{opacity:0},{opacity:1},{opacity:1},{opacity:0}],{duration:1800}).onfinish=()=>d.remove()}
function fx(ok){if(ok){streak++;if(streak>=3)toast('🔥 '+streak+' in a row!');if(!RM)confetti()}else{streak=0;if(!RM)document.querySelector('main').animate([{transform:'translateX(0)'},{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(-6px)'},{transform:'translateX(0)'}],{duration:350})}}
function confetti(){const c=['#ffb020','#3ddc97','#ff6b6b','#e879f9'];for(let i=0;i<26;i++){const d=document.createElement('i'),a=Math.random()*6.28,r=80+Math.random()*160;d.style.cssText=`position:fixed;left:50%;top:40%;width:8px;height:8px;border-radius:2px;background:${c[i%4]};z-index:30;pointer-events:none`;document.body.appendChild(d);d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+120}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>d.remove()}}
(function(){if(RM)return;const canvases=[$('#rain'),$('#gate-rain')].filter(Boolean);const ink=getComputedStyle(document.documentElement).getPropertyValue('--lab-binary-ink').trim();let w,h,y;function sz(){w=innerWidth;h=innerHeight;canvases.forEach(cv=>{cv.width=w;cv.height=h});y=Array(Math.floor(w/20)).fill(0).map(()=>Math.random()*h/20)}sz();addEventListener('resize',sz);setInterval(()=>{const cv=document.body.classList.contains('locked')?$('#gate-rain'):$('#rain');if(!cv)return;const x=cv.getContext('2d');x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';x.fillStyle=ink;x.font='14px monospace';y.forEach((v,i)=>{x.fillText(Math.random()<.5?'1':'0',i*20,v*20);y[i]=v*20>h&&Math.random()>.97?0:v+1})},90)})();
function goHome(){show('home')}
/* ---------- Case 4: scam chat ---------- */
const CH=[{b:['Hello! This is Mike from the Windows Security Team.','Your computer is sending us virus alerts right now.'],o:[['Oh no! Please help me.',0,'Real companies don’t monitor your PC. Unsolicited “virus” warnings are a classic scam.'],['I didn’t contact you. How did you get my number?',10,'Challenging the contact is the right first move.'],['Which company exactly?',5,'Fair, but scammers invent answers. Don’t keep engaging.']]},{b:['I can fix it fast. Install this remote access app so I can control your screen.'],o:[['Okay, send me the link.',0,'Remote access hands over your whole device, banking included.'],['No. I’ll call the company on its official number.',10,'Verify through a channel you find yourself.'],['Is it free?',5,'Price isn’t the problem. Giving control is.']]},{b:['There is a Rs 5,000 service fee. Pay with gift cards, or read me the OTP we just sent you.'],o:[['Read out the OTP',0,'An OTP is the key to your account. Never share it.'],['Real companies never ask for gift cards or OTPs.',10,'Exactly. These are scammers’ favourite payment methods.'],['Pay a smaller amount first',5,'Any payment marks you as a target for more demands.']]},{b:['Your files will be deleted in 5 minutes! Act NOW!'],o:[['Panic and pay',0,'Fake deadlines are a pressure tactic.'],['Block, report, and tell someone I trust',10,'Best finish. Reporting protects others too.'],['Argue with him',5,'Harmless, but just block. Don’t feed the scammer.']]}];
let C;
function chatHud(){const r=Math.min(C.i+1,CH.length);return `<div class="pg-rounds" aria-label="Turn ${r} of ${CH.length}">${CH.map((_,i)=>`<span class="${i<C.i?'done':i===C.i?'now':''}">${i<C.i?'✓':i+1}</span>`).join('')}<b class="pg-round-label">TURN ${r}/${CH.length}</b></div><div class="pg-stat"><small>⭐ POINTS</small><b>${C.pts}</b></div><div class="pg-stat"><small>🛡️ MAX</small><b>${MAX.chat} PTS</b></div>`}
function startChat(){C={i:0,pts:0,best:0,t:CT};S.sc.chat=0;
 $('#chat').innerHTML=`<div class="pg-shell"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">💬</div><div><p class="pg-kicker">TRAINING MODULE · CASE 04</p><h2>Scam Chat</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div>
 <div class="pg-hud" id="chud">${chatHud()}</div>
 <div class="pg-body"><div class="pg-brief"><p>Fake tech support just messaged you. Pick the safest reply at each turn. Best call earns 10 points.</p><span class="pg-step">READ → RESPOND</span></div>
 <div class="pg-message"><div class="pg-msghead"><div class="pg-avatar" aria-hidden="true">🎧</div><div><b>Mike · Windows Security Team</b><small>INCOMING SUPPORT CHAT · UNVERIFIED</small></div><span class="pg-live">LIVE</span></div><div class="pg-chat-log" id="cl"></div></div>
 <div class="pg-choices" id="co"></div></div></div>`;botSay(CH[0].b,opts)}
function bub(t,me){const d=document.createElement('div');d.className='pg-bub '+(me?'me':'them');d.textContent=t;$('#cl').appendChild(d);d.scrollIntoView({block:'nearest'})}
function botSay(a,cb){let k=0;const tk=CT;const nx=()=>{if(tk!==CT)return;if(k>=a.length)return cb();const d=document.createElement('div');d.className='pg-bub them dots';d.innerHTML='<i></i><i></i><i></i>';$('#cl').appendChild(d);d.scrollIntoView({block:'nearest'});setTimeout(()=>{if(tk!==CT)return;d.remove();bub(a[k++]);nx()},RM?0:900)};nx()}
function opts(){const L=['A','B','C'];$('#co').innerHTML=CH[C.i].o.map((o,j)=>`<button class="pg-option neutral" onclick="pick(${j})"><span class="pg-letter">${L[j]}</span><span><b>${o[0]}</b></span><span class="pg-arrow">→</span></button>`).join('')}
function pick(j){const o=CH[C.i].o[j];$('#co').innerHTML='';bub(o[0],1);C.pts+=o[1];if(o[1]===10)C.best++;S.sc.chat=C.pts;upd();fx(o[1]===10);const n=document.createElement('div');n.className='pg-coach '+(o[1]>=5?'g':'r');n.textContent='+'+o[1]+' points. '+o[2];$('#cl').appendChild(n);n.scrollIntoView({block:'nearest'});C.i++;const h=$('#chud');if(h)h.innerHTML=chatHud();const tk=CT;setTimeout(()=>{if(tk!==CT)return;if(C.i<CH.length)botSay(CH[C.i].b,opts);else{S.done.chat=1;upd();$('#co').innerHTML=`<button class="pg-next full" onclick="finishChat()">Complete case →</button>`}},700)}
function finishChat(){$('#chat').innerHTML=`<div class="pg-shell pg-complete"><div class="pg-emblem" aria-hidden="true">🏁</div><p class="pg-kicker">CASE 04 · MISSION COMPLETE</p><h2>Scam chat survived</h2><div class="pg-hud"><div class="pg-stat"><small>BEST REPLIES</small><b>${C.best}/${CH.length}</b></div><div class="pg-stat"><small>MODULE SCORE</small><b>${S.sc.chat}/${MAX.chat}</b></div><div class="pg-stat"><small>STATUS</small><b>Done</b></div></div><p>Never grant remote access, share OTPs, or pay with gift cards. Block and verify through official numbers.</p><div class="pg-actions"><button class="pg-next" onclick="startChat()">Play again →</button><button class="pg-btn-alt" onclick="goHome()">← Dashboard</button></div></div>`}
/* ---------- Case 5: malware or safe ---------- */
const MF=[{n:'holiday_photos.zip',src:'Sent by your cousin, who you were just chatting with',p:'Asks for nothing',bad:0,why:'Expected file from a known person. Still scan anything unexpected.'},{n:'Free_Game_Crack_v2.exe',src:'Pop-up ad on a video site',p:'Wants administrator rights',bad:1,why:'Cracks and cheats are a top way to spread malware.'},{n:'Flashlight Pro (app)',src:'Third-party app site',p:'Wants contacts, SMS, microphone and location',bad:1,why:'A flashlight needs none of these. Over-asking permissions is a red flag.'},{n:'Resume.pdf.scr',src:'Email from an unknown “recruiter”',p:'Runs a program when opened',bad:1,why:'.scr is a runnable file hiding behind a .pdf name.'},{n:'Notes app update',src:'Official app store, verified publisher',p:'Asks for storage access only',bad:0,why:'Official store, verified publisher, sensible permissions.'}];
let M;
function startMal(){M={i:0,pts:[],correct:0};S.sc.mal=0;drawMal()}
function drawMal(){const f=MF[M.i];M.ans=false;const sc=M.pts.reduce((a,b)=>a+(b||0),0);
 $('#mal').innerHTML=`<div class="pg-shell"><div class="pg-top"><div class="pg-mission"><div class="pg-emblem" aria-hidden="true">🦠</div><div><p class="pg-kicker">TRAINING MODULE · CASE 05</p><h2>Malware or Safe?</h2></div></div><button class="pg-quit" onclick="goHome()">← Dashboard</button></div>
 <div class="pg-hud"><div class="pg-rounds" aria-label="File ${M.i+1} of ${MF.length}">${MF.map((_,i)=>`<span class="${i<M.i?'done':i===M.i?'now':''}">${i<M.i?'✓':i+1}</span>`).join('')}<b class="pg-round-label">FILE ${M.i+1}/${MF.length}</b></div><div class="pg-stat"><small>⭐ POINTS</small><b>${sc}</b></div><div class="pg-stat"><small>📦 MAX</small><b>${MAX.mal} PTS</b></div></div>
 <div class="pg-body"><div class="pg-brief"><p>Inspect the file name, source and requested permissions, then decide whether it is safe or malicious.</p><span class="pg-step">INSPECT → DECIDE</span></div>
 <div class="pg-message pg-file-card" id="mcard"><div class="pg-msghead"><div class="pg-avatar" aria-hidden="true">📄</div><div><b class="mono">${f.n}</b><small>QUARANTINE SANDBOX · UNVERIFIED</small></div><span class="pg-live">SCAN</span></div><div class="pg-file-meta"><div class="pg-file-row"><span>Source</span><b>${f.src}</b></div><div class="pg-file-row"><span>Permissions</span><b>${f.p}</b></div></div></div>
 <div class="pg-actions" id="ma"><div class="pg-options"><button class="pg-option" onclick="malAns(1)"><span class="pg-letter">A</span><span><b>Malicious!</b><small>Block and quarantine this file</small></span><span class="pg-arrow">→</span></button><button class="pg-option genuine" onclick="malAns(0)"><span class="pg-letter">B</span><span><b>Looks safe!</b><small>Allow the file or update</small></span><span class="pg-arrow">→</span></button></div></div><div id="mfb" aria-live="polite"></div></div></div>`}
function malAns(g){if(M.ans)return;M.ans=true;const f=MF[M.i],ok=g===f.bad;M.pts[M.i]=ok?10:0;if(ok)M.correct++;S.sc.mal=M.pts.reduce((a,b)=>a+(b||0),0);upd();fx(ok);$('#mcard').classList.add(ok?'ok':'no');$('#ma').innerHTML=`<button class="pg-next full" onclick="malNext()">${M.i<MF.length-1?'Next file →':'Complete case →'}</button>`;$('#mfb').innerHTML=`<div class="fb"><b>${ok?'+10 points. Correct.':'Missed.'}</b> It was ${f.bad?'malicious':'safe'}. ${f.why}</div>`}
function malNext(){if(M.i<MF.length-1){M.i++;drawMal()}else{S.done.mal=1;upd();$('#mal').innerHTML=`<div class="pg-shell pg-complete"><div class="pg-emblem" aria-hidden="true">🏁</div><p class="pg-kicker">CASE 05 · MISSION COMPLETE</p><h2>All ${MF.length} files inspected</h2><div class="pg-hud"><div class="pg-stat"><small>CORRECT VERDICTS</small><b>${M.correct}/${MF.length}</b></div><div class="pg-stat"><small>MODULE SCORE</small><b>${S.sc.mal}/${MAX.mal}</b></div><div class="pg-stat"><small>STATUS</small><b>Done</b></div></div><p>Check the source, beware double extensions like .pdf.scr, and question apps that over-ask permissions.</p><div class="pg-actions"><button class="pg-next" onclick="startMal()">Play again →</button><button class="pg-btn-alt" onclick="goHome()">← Dashboard</button></div></div>`}}
/* ---------- Bonus: link checker ---------- */
$("#urlgo").onclick=()=>{let raw=$("#urlin").value.trim();const o=$("#urlout");o.hidden=false;if(!raw){o.textContent="Paste a link first.";return}
 let u;try{u=new URL(/^[a-z]+:\/\//i.test(raw)?raw:"http://"+raw)}catch(e){o.textContent="That doesn’t look like a valid link.";return}
 let sc=0,r=[];const h=u.hostname,full=raw;
 if(u.protocol!=="https:"){sc+=2;r.push("Not using HTTPS, so there is no encryption padlock.")}
 if(/@/.test(full.replace(/^[a-z]+:\/\//i,"").split("/")[0])){sc+=3;r.push("Contains an @ sign. The browser ignores everything before it.")}
 if(/^\d+\.\d+\.\d+\.\d+$/.test(h)){sc+=3;r.push("Uses a raw IP address instead of a name.")}
 if(h.split(".").length>4){sc+=2;r.push("Too many subdomains. The real owner may be hidden at the end.")}
 if(/\.(top|xyz|click|zip|work|gq|tk|cf)$/.test(h)){sc+=2;r.push("Uses a domain ending often abused by scammers.")}
 if((h.match(/-/g)||[]).length>=2){sc+=1;r.push("Several hyphens in the domain, common in lookalike names.")}
 if(/xn--/.test(h)){sc+=3;r.push("Contains lookalike (punycode) characters.")}
 if(/(login|verify|secure|update|account|wallet|confirm)/i.test(h)){sc+=1;r.push("Scare words like login or verify inside the domain name.")}
 if(/[0-9]/.test(h.split(".")[0])&&/[a-z]/.test(h.split(".")[0])){sc+=1;r.push("Digits mixed into a word, like paypa1.")}
 if(full.length>75){sc+=1;r.push("Unusually long link.")}
 const v=sc>=5?["High risk","risky"]:sc>=2?["Suspicious","maybe"]:["Low risk","safe"];
 o.innerHTML=`<div class="pg-verdict-row"><div class="big ${v[1]}">${v[0]}</div><span class="pg-risk-pill">${esc(h)}</span></div>${r.length?"<ul>"+r.map(x=>`<li>${x}</li>`).join("")+"</ul>":"<p style='margin:0'>No common tricks found. Still verify where the link came from before entering any details.</p>"}`};
$('#urlsample').onclick=()=>{$('#urlin').value='http://paypa1-secure-login.verify-account.top/confirm';$('#urlgo').click()};
$('#urlclear').onclick=()=>{$('#urlin').value='';$('#urlout').hidden=true};


/* ---------- Bonus: email checker ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const BR=['paypal','google','amazon','microsoft','apple','facebook','netflix','easypaisa','jazzcash','hbl','ubl','daraz','nadra','fbr','alfalah','meezan','binance','whatsapp','instagram','dhl','fedex','tcs','leopards','ebay','steam'];
const FREEMAIL=['gmail','yahoo','outlook','hotmail','live','icloud','aol','proton','protonmail','mail'];
const BADTLD=/\.(top|xyz|click|zip|work|gq|tk|cf|ml|ga|icu|buzz|cam)$/;
const SHORT=/^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|ow\.ly|rebrand\.ly|shorturl\.at|tiny\.cc)$/;
function rootDom(d){const p=d.split('.');return p.length>=3&&['co','com','org','gov','edu','net','ac'].includes(p[p.length-2])?p.slice(-3).join('.'):p.slice(-2).join('.')}
function brandInDomain(d){const toks=d.split(/[.\-]/).map(t=>t.replace(/1/g,'l').replace(/0/g,'o').replace(/3/g,'e'));return BR.filter(b=>toks.some(t=>t===b||(b.length>4&&t.includes(b))))}
function analyseEmail(from,subj,body){
 const F=[],text=subj+'\n'+body;from=(from||'').trim();
 const add=(w,t)=>F.push([w,t]);
 let domain='',display='';
 if(from){const m=from.match(/<([^>]+)>/);const addr=(m?m[1]:from).trim().toLowerCase();display=m?from.replace(/<[^>]+>/,'').trim():'';domain=addr.includes('@')?addr.split('@').pop().replace(/[^a-z0-9.\-]/g,''):'';
  if(!addr.includes('@'))add(1,'The sender doesn’t look like a proper email address.');
  if(domain){const root=rootDom(domain),first=root.split('.')[0],hits=brandInDomain(domain);
   const bad=hits.filter(b=>first!==b);
   if(bad.length)add(4,`The sender’s domain <b>${esc(domain)}</b> imitates “${esc(bad[0])}” but is not the real company’s domain.`);
   const claimed=BR.filter(b=>new RegExp('\\b'+b+'\\b','i').test(from));
   if(claimed.length&&!hits.length){const fm=FREEMAIL.includes(first);add(4,fm?`Claims to be “${esc(claimed[0])}” but is sent from a free email address (${esc(domain)}).`:`The name says “${esc(claimed[0])}” but the sender’s domain is <b>${esc(domain)}</b>.`)}
   else if(!claimed.length&&FREEMAIL.includes(first)&&BR.some(b=>new RegExp('\\b'+b+'\\b','i').test(text)))add(3,'A message about a company or bank sent from a free email address. Real companies use their own domain.');
   if(BADTLD.test(domain))add(2,`The sender’s domain ending (<b>${esc(domain.split('.').pop())}</b>) is often abused by scammers.`);
   if(/xn--/.test(domain))add(3,'The sender’s domain uses lookalike (punycode) characters.');
   if(/\d/.test(first)&&/[a-z]/.test(first)&&!bad.length)add(1,'Digits mixed into the sender’s domain name.');}}
 if(/\b(urgent|immediately|right away|act now|within \d+ ?(hours?|hrs?|minutes?|mins?)|final notice|last warning|expires? (today|soon)|suspended|deactivated|will be (closed|blocked|deleted|terminated|cancell?ed)|limited time)\b/i.test(text))add(2,'Urgent or threatening wording that tries to rush you.');
 if(/\bdear (customer|user|client|member|sir|madam|valued|account holder|friend|beneficiary)\b/i.test(text))add(2,'Generic greeting. A real company usually uses your name.');
 if(/\b(password|passcode|otp|one[- ]time (code|password)|pin code|\bpin\b|cvv|card number|cnic|ssn|security code|verification code|login details|bank details)\b/i.test(text))add(3,'Asks for, or mentions, sensitive details like passwords, codes or card data. Real companies never ask for these by email.');
 if(/\b(verify|confirm|validate|update|restore|unlock|re-?activate) (your )?(account|identity|details|information|payment|billing|password)/i.test(text))add(2,'Asks you to “verify” or “update” your account through the message.');
 if(/\b(gift cards?|wire transfer|western union|bitcoin|btc|crypto|usdt|lottery|jackpot|prize|winner|inheritance|processing fee|advance fee|claim your|million (dollars|usd|rupees))\b/i.test(text))add(3,'Money-related bait such as prizes, gift cards, crypto or fees.');
 if(/\b(legal action|arrest|lawsuit|court notice|blacklist|penalt(y|ies))\b/i.test(text))add(2,'Threatens legal trouble to scare you.');
 if(/\b(do not (tell|share|inform)|keep (this|it) (secret|confidential)|strictly confidential)\b/i.test(text))add(2,'Asks you to keep it secret, so you can’t check with anyone.');
 const letters=text.replace(/[^A-Za-z]/g,'');if((letters.length>30&&(text.replace(/[^A-Z]/g,'').length/letters.length)>.35)||/!{3,}/.test(text))add(1,'Shouting in capitals or too many exclamation marks.');
 const att=text.match(/[\w\-.]+\.(?:exe|scr|bat|cmd|js|vbs|jar|msi|apk|iso|img|docm|xlsm|zip|rar)\b/gi)||[];
 if(/\.(pdf|docx?|xlsx?|jpe?g|png|txt)\.(exe|scr|bat|cmd|js|vbs|zip)\b/i.test(text))add(4,'An attachment with a double extension like .pdf.exe. It is really a program.');
 else if(att.some(a=>/\.(exe|scr|bat|cmd|js|vbs|jar|msi|apk)$/i.test(a)))add(3,`Mentions a program file attachment (${esc(att.find(a=>/\.(exe|scr|bat|cmd|js|vbs|jar|msi|apk)$/i.test(a)))}). Never open these from email.`);
 else if(att.length)add(1,`Mentions an archive or macro file (${esc(att[0])}). Be careful with unexpected ones.`);
 const urls=[...new Set(text.match(/(?:https?:\/\/|www\.)[^\s<>"')\]]+/gi)||[])];let lw=0;
 urls.slice(0,6).forEach(raw=>{let u;try{u=new URL(/^https?:\/\//i.test(raw)?raw:'http://'+raw)}catch(e){return}
  const h=u.hostname.toLowerCase(),L=[];
  if(u.protocol!=='https:')L.push([1,'is not using HTTPS']);
  if(/@/.test(raw.replace(/^https?:\/\//i,'').split('/')[0]))L.push([3,'contains an @ sign that hides the real destination']);
  if(/^\d+\.\d+\.\d+\.\d+$/.test(h))L.push([3,'uses a raw IP address']);
  if(SHORT.test(h))L.push([2,'is a shortened link that hides the destination']);
  if(BADTLD.test(h))L.push([2,'uses a domain ending often abused by scammers']);
  if(/xn--/.test(h))L.push([3,'contains lookalike characters']);
  if(h.split('.').length>4)L.push([2,'has too many subdomains']);
  const bh=brandInDomain(h).filter(b=>rootDom(h).split('.')[0]!==b);if(bh.length)L.push([3,`imitates “${esc(bh[0])}”`]);
  if(domain&&!bh.length&&rootDom(h)!==rootDom(domain)&&!SHORT.test(h))L.push([1,'goes to a different domain than the sender']);
  L.forEach(([w,t])=>{lw+=w;F.push([0,`Link <b>${esc(h)}</b> ${t}.`,w])})});
 return{F,urls:urls.length,hasFrom:!!from}}
function emailCheck(){const o=$('#emout');o.hidden=false;const from=$('#emfrom').value,subj=$('#emsub').value,body=$('#embody').value;
 if(!(from+subj+body).trim()){o.textContent='Paste an email first.';return}
 const a=analyseEmail(from,subj,body);const items=a.F.map(x=>[x[2]||x[0],x[1]]).sort((p,q)=>q[0]-p[0]);
 const raw=items.reduce((s,x)=>s+x[0],0);
 const v=raw>=8?['Very likely a scam','risky','Don’t click links, open attachments or reply. Report it as phishing and delete it. If it claims to be from a company, contact them through their official website or app.']:raw>=4?['Suspicious','maybe','Treat it with care. Don’t click anything in it. Check with the sender through a channel you find yourself before acting.']:['Low risk','safe','No strong scam signs found. Still be careful with unexpected links and never share passwords or codes by email.'];
 const tag=w=>w>=3?'<span class="wt h">high</span>':w>=2?'<span class="wt m">medium</span>':'<span class="wt">low</span>';
 o.innerHTML=`<div class="pg-verdict-row"><div class="big ${v[1]}">${v[0]}</div><span class="pg-risk-pill">Risk score: ${raw}</span></div>${items.length?'<div>'+items.map(x=>`<div class="flag">${tag(x[0])}<div>${x[1]}</div></div>`).join('')+'</div>':'<p>No common scam signs found.</p>'}${a.hasFrom?'':'<p class="pg-note" style="margin-top:8px">Tip: add the sender address for a more accurate check.</p>'}<p class="pg-advice"><b>What to do:</b> ${v[2]}</p>`}
$('#emgo').onclick=emailCheck;
$('#emclear').onclick=()=>{$('#emfrom').value=$('#emsub').value=$('#embody').value='';$('#emout').hidden=true};
$('#emsample').onclick=()=>{$('#emfrom').value='PayPal Support <support@paypa1-help.com>';$('#emsub').value='URGENT: Your account will be suspended within 24 hours';$('#embody').value='Dear Customer,\n\nWe noticed unusual activity. Verify your account now at http://paypa1-secure-login.com/verify and enter your password and OTP. Failing to do so will result in permanent closure.\n\nSee attached Invoice.pdf.exe';emailCheck()};

/* ---------- Message checker: local analysis, no network requests ---------- */
function analyseMessage(body){
 const a=analyseEmail('','',body);
 const flags=a.F.map(f=>[f[2]||f[0],f[1].replace(/by email/g,'in messages').replace(/from email/g,'from unexpected messages')]);
 const add=(weight,reason)=>flags.push([weight,reason]);
 if(/\b(remote access|anydesk|teamviewer|screen ?share|install (this|our|the) app)\b/i.test(body))add(4,'Asks for remote access or an unfamiliar app installation.');
 if(/\b(new number|lost my phone|broke my phone|hi (mum|mom|dad)|this is my new)\b/i.test(body))add(3,'May be impersonating someone you know using a new number. Verify on their usual number.');
 if(/\b(send|transfer|pay|deposit)\b/i.test(body)&&/\b(money|cash|rs|pkr|rupees|dollars|fee)\b/i.test(body))add(3,'Asks for money or a payment. Confirm the request independently.');
 return {flags:flags.sort((a,b)=>b[0]-a[0]),score:flags.reduce((sum,f)=>sum+f[0],0)};
}
function messageCheck(){const o=$('#msgout'),body=$('#msgbody').value.trim();o.hidden=false;
 if(!body){o.textContent='Paste a message first.';return}
 const a=analyseMessage(body),level=a.score>=8?'Very likely a scam':a.score>=4?'Suspicious':'Low risk',cls=a.score>=8?'risky':a.score>=4?'maybe':'safe';
 o.innerHTML=`<div class="pg-verdict-row"><div class="big ${cls}">${level}</div><span class="pg-risk-pill">${esc($('#msgchannel').value)} · Risk score: ${a.score}</span></div>${a.flags.length?'<ul>'+a.flags.map(f=>`<li>${f[1]}</li>`).join('')+'</ul>':'<p>No common scam signs found. This does not confirm the sender is genuine.</p>'}<p class="pg-advice"><b>What to do:</b> Verify the sender through a trusted contact. Don’t share passwords or codes, send money, or open unexpected links.</p>`;
}
$('#msggo').onclick=messageCheck;
$('#msgsample').onclick=()=>{$('#msgchannel').value='SMS';$('#msgbody').value='Hi mum, this is my new number. Send money urgently: pay Rs 5000 at http://family-help.top/pay. Do not tell anyone.';messageCheck()};
$('#msgclear').onclick=()=>{$('#msgbody').value='';$('#msgout').textContent='';$('#msgout').hidden=true};

/* ---------- Threat report ---------- */
function report(){const t=total(),rk=rank(t);
 const names={phish:"Phishing messages",sites:"Fake websites",pw:"Passwords",chat:"Scam chat",mal:"Malware spotting"};
 const weak=Object.keys(MAX).map(k=>[k,S.sc[k]/MAX[k]]).sort((a,b)=>a[1]-b[1])[0];
 const adv={phish:"Slow down on urgent messages. Check the sender’s real domain and hover over links before you tap.",sites:"Read web addresses right to left up to the first slash, and look for lookalike domains.",pw:"Use long passphrases and a different password for every account.",chat:"Never grant remote access, share OTPs or pay with gift cards. Hang up and call the official number yourself.",mal:"Check the source, then ask why a file or app wants those permissions. Beware double extensions like .pdf.exe."};
 $("#report").innerHTML=`<div class='backrow'><button class='btn alt' onclick='goHome()'>← Back to dashboard</button></div><h2>Threat report</h2><p class="mute">Rank: <b>${rk}</b>${rk==="Cyber Hunter"?"":" (play again to rank up)"}</p>
 <p class="mute">Your score is the points you earned. Nothing is scaled or rounded — every line below shows what you got out of what was on offer.</p>
 <table>${Object.keys(MAX).map(k=>`<tr><td>${names[k]}</td><td class="mono">${S.sc[k]} / ${MAX[k]}</td></tr>`).join("")}<tr><td><b>Total</b></td><td class="mono"><b>${t} / ${Object.values(MAX).reduce((a,b)=>a+b,0)}</b></td></tr></table>
 <div class="fb"><b>How the 250 marks are spread:</b> 10 points for each right call — 10 phishing cases (100), 3 website rounds (30), 4 chat replies (40), 5 files (50) — plus up to 30 for your strongest password. Ranks: Analyst at 70, Cyber Hunter at 160.</div>
 <div class="fb"><b>Weakest area: ${names[weak[0]]}.</b> ${adv[weak[0]]}</div>
 <div class="row"><button class="btn" onclick="show('home')">Back to dashboard</button></div>`}
show("home");
