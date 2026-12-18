/* hacker cursor: targeting reticle, glow trail, live coordinates */
(function(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,B=document.body;
 const mk=(id,cls,html)=>{const e=document.createElement('div');if(id)e.id=id;e.className='cur '+(cls||'');if(html)e.innerHTML=html;B.appendChild(e);return e};
 const tr=[];if(!RM)for(let i=0;i<7;i++){const e=mk('','c-t'),z=5-i*.55;e.style.cssText+='width:'+z+'px;height:'+z+'px;margin:'+(-z/2)+'px 0 0 '+(-z/2)+'px;--o:'+(.5-i*.065);tr.push({e,x:0,y:0})}
 const ring=mk('c-ring','','<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="20" cy="20" r="14" stroke-dasharray="4 5"/><path d="M20 1v7M20 32v7M1 20h7M32 20h7"/></svg>');
 const dot=mk('c-dot'),xy=mk('c-xy');
 let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,hov=false,run=false;
 const INT='button,a,[onclick],[role=tab],[role=button],.card,.w,label,summary,select,.sb-i,.show';
 const pad=n=>String(Math.round(n)).padStart(4,'0');
 const all=[ring,dot,xy,...tr.map(t=>t.e)];
 const setOn=v=>all.forEach(e=>e.classList.toggle('on',v));
 function frame(){
  rx+=(mx-rx)*(RM?1:.2);ry+=(my-ry)*(RM?1:.2);
  dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
  ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
  xy.style.transform='translate3d('+mx+'px,'+my+'px,0)';
  let px=mx,py=my;tr.forEach(t=>{t.x+=(px-t.x)*.35;t.y+=(py-t.y)*.35;t.e.style.transform='translate3d('+t.x+'px,'+t.y+'px,0)';px=t.x;py=t.y});
  xy.textContent=hov?'> TARGET LOCKED':'X:'+pad(mx)+' Y:'+pad(my);
  requestAnimationFrame(frame)}
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!run){run=true;rx=mx;ry=my;tr.forEach(t=>{t.x=mx;t.y=my});root.classList.add('cc');requestAnimationFrame(frame)}setOn(true)},{passive:true});
 document.addEventListener('mouseover',e=>{const t=e.target;if(!t.closest)return;const txt=!!t.closest('input,textarea');root.classList.toggle('cc-txt',txt);hov=!txt&&!!t.closest(INT);root.classList.toggle('cc-hov',hov)});
 root.addEventListener('mouseleave',()=>setOn(false));
 addEventListener('mousedown',e=>{root.classList.add('cc-down');const r=document.createElement('div');r.className='c-rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';B.appendChild(r);setTimeout(()=>r.remove(),650)});
 addEventListener('mouseup',()=>root.classList.remove('cc-down'));
})();
