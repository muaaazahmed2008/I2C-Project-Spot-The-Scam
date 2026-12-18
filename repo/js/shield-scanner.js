/* centerpiece: shield scanner. Threat packets fly in and are stopped at the shield. */
(function(){
const cv=document.getElementById('gcv');if(!cv)return;
const G=document.getElementById('gate'),x=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const W=260,C=130,dpr=Math.min(window.devicePixelRatio||1,2);cv.width=W*dpr;cv.height=W*dpr;x.scale(dpr,dpr);
const N0=document.getElementById('n0'),N1=document.getElementById('n1');let nScan=2918,nBlk=1373;
const TYPES=[['PHISH','env','244,114,182'],['SPOOF','link','232,121,249'],['MALWARE','file','244,114,182'],['2FA','key','229,177,58'],['SCAM','chat','232,121,249']];
let ang=0,pk=[],fx=[],sp=0,pulse=0,last=0;
function icon(t,col){x.strokeStyle='rgba('+col+',1)';x.fillStyle='rgba('+col+',1)';x.lineWidth=1.3;x.lineCap='round';x.lineJoin='round';
 if(t==='env'){x.strokeRect(-6,-4,12,8);x.beginPath();x.moveTo(-6,-4);x.lineTo(0,1);x.lineTo(6,-4);x.stroke()}
 else if(t==='link'){x.beginPath();x.arc(-3,0,3.2,0,7);x.stroke();x.beginPath();x.arc(3,0,3.2,0,7);x.stroke()}
 else if(t==='file'){x.beginPath();x.moveTo(-4,-6);x.lineTo(2,-6);x.lineTo(5,-3);x.lineTo(5,6);x.lineTo(-4,6);x.closePath();x.stroke();x.beginPath();x.moveTo(-2,0);x.lineTo(3,0);x.moveTo(-2,3);x.lineTo(3,3);x.stroke()}
 else if(t==='key'){x.beginPath();x.arc(-3,0,3,0,7);x.stroke();x.beginPath();x.moveTo(0,0);x.lineTo(6,0);x.moveTo(4,0);x.lineTo(4,3);x.stroke()}
 else{x.beginPath();x.moveTo(-6,-4);x.lineTo(6,-4);x.lineTo(6,3);x.lineTo(0,3);x.lineTo(-3,6);x.lineTo(-3,3);x.lineTo(-6,3);x.closePath();x.stroke()}}
function shield(sc){x.save();x.translate(C,C);x.scale(sc,sc);x.beginPath();x.moveTo(0,-56);x.bezierCurveTo(20,-48,38,-46,46,-44);x.bezierCurveTo(46,-10,38,30,0,56);x.bezierCurveTo(-38,30,-46,-10,-46,-44);x.bezierCurveTo(-38,-46,-20,-48,0,-56);x.closePath();
 let g=x.createLinearGradient(-40,-50,40,56);g.addColorStop(0,'#3a1d66');g.addColorStop(1,'#150a26');x.fillStyle=g;x.shadowColor='rgba(124,58,237,'+(.55+pulse*.4)+')';x.shadowBlur=22+pulse*16;x.fill();x.shadowBlur=0;
 g=x.createLinearGradient(-46,-56,46,56);g.addColorStop(0,'#a78bfa');g.addColorStop(1,'#f472b6');x.strokeStyle=g;x.lineWidth=2.4;x.stroke();
 x.strokeStyle='rgba(93,242,168,'+(.75+pulse*.25)+')';x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-15,2);x.lineTo(-4,13);x.lineTo(17,-12);x.stroke();x.restore()}
function ringSet(now){
 x.lineWidth=2;x.strokeStyle='rgba(167,139,250,.6)';for(let k=0;k<3;k++){const a0=ang*.8+k*2.094;x.beginPath();x.arc(C,C,80,a0,a0+1.15);x.stroke()}
 x.save();x.setLineDash([2,7]);x.lineDashOffset=now/60;x.lineWidth=1;x.strokeStyle='rgba(244,114,182,.4)';x.beginPath();x.arc(C,C,97,0,7);x.stroke();x.restore();
 x.lineWidth=1;x.strokeStyle='rgba(167,139,250,.28)';for(let k=0;k<72;k++){const a=k*Math.PI/36,l=k%6?3:6;x.beginPath();x.moveTo(C+Math.cos(a)*(118-l),C+Math.sin(a)*(118-l));x.lineTo(C+Math.cos(a)*118,C+Math.sin(a)*118);x.stroke()}
 x.lineWidth=3;x.strokeStyle='rgba(93,242,168,.9)';x.lineCap='round';x.beginPath();x.arc(C,C,118,-ang*1.4,-ang*1.4+.55);x.stroke()}
function beam(){let g;try{g=x.createConicGradient(ang*1.4,C,C);g.addColorStop(0,'rgba(93,242,168,.0)');g.addColorStop(.12,'rgba(93,242,168,.20)');g.addColorStop(.14,'rgba(93,242,168,0)');g.addColorStop(1,'rgba(93,242,168,0)')}catch(e){return}
 x.fillStyle=g;x.beginPath();x.arc(C,C,112,0,7);x.fill()}
function spawn(){const t=TYPES[Math.random()*TYPES.length|0];pk.push({t,a:Math.random()*6.283,r:128,v:.028+Math.random()*.012,ok:Math.random()<.85})}
function burst(p){const px=C+Math.cos(p.a)*60,py=C+Math.sin(p.a)*60,col=p.ok?'93,242,168':'229,177,58';
 fx.push({k:'ring',x:C,y:C,r:58,t:0,col});for(let i=0;i<10;i++){const a=p.a+(Math.random()-.5)*2.2,v=.5+Math.random()*1.1;fx.push({k:'sp',x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,col:p.t[2]})}
 fx.push({k:'tx',x:px,y:py,t:0,col,s:p.ok?'BLOCKED':'FLAGGED'});pulse=1;nScan++;if(p.ok)nBlk++;if(N0)N0.textContent=nScan.toLocaleString();if(N1)N1.textContent=nBlk.toLocaleString()}
function draw(now){x.clearRect(0,0,W,W);
 let g=x.createRadialGradient(C,C,40,C,C,128);g.addColorStop(0,'rgba(124,58,237,.22)');g.addColorStop(1,'rgba(124,58,237,0)');x.fillStyle=g;x.beginPath();x.arc(C,C,128,0,7);x.fill();
 beam();ringSet(now);shield(1+pulse*.035);
 for(const p of pk){const px=C+Math.cos(p.a)*p.r,py=C+Math.sin(p.a)*p.r;x.strokeStyle='rgba('+p.t[2]+',.25)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(C+Math.cos(p.a)*(p.r+22),C+Math.sin(p.a)*(p.r+22));x.stroke();
  x.save();x.translate(px,py);x.fillStyle='#1b1029';x.strokeStyle='rgba('+p.t[2]+',.9)';x.lineWidth=1.2;x.beginPath();x.roundRect(-10,-10,20,20,6);x.fill();x.stroke();icon(p.t[1],p.t[2]);x.restore();
  x.font='600 8px "JetBrains Mono",monospace';x.textAlign='center';x.fillStyle='rgba('+p.t[2]+',.9)';x.fillText(p.t[0],px,py+(py>C?22:-15))}
 for(const f of fx){const k=f.t;
  if(f.k==='ring'){x.strokeStyle='rgba('+f.col+','+(.8*(1-k))+')';x.lineWidth=2;x.beginPath();x.arc(f.x,f.y,f.r+k*40,0,7);x.stroke()}
  else if(f.k==='sp'){x.fillStyle='rgba('+f.col+','+(1-k)+')';x.fillRect(f.x+f.vx*k*60-1,f.y+f.vy*k*60-1,2.2,2.2)}
  else{x.font='700 9px "JetBrains Mono",monospace';x.textAlign='center';x.fillStyle='rgba('+f.col+','+(1-k)+')';x.fillText(f.s,f.x,f.y-8-k*14)}}}
function step(now){const dt=Math.min(now-last||16,50);last=now;ang+=dt*.0009;pulse=Math.max(0,pulse-dt*.004);
 sp-=dt;if(sp<=0&&pk.length<4){spawn();sp=900+Math.random()*700}
 for(let i=pk.length-1;i>=0;i--){const p=pk[i];p.r-=dt*p.v;if(p.r<=62){burst(p);pk.splice(i,1)}}
 for(let i=fx.length-1;i>=0;i--){fx[i].t+=dt*(fx[i].k==='tx'?.0011:.0016);if(fx[i].t>=1)fx.splice(i,1)}}
function loop(now){if(document.documentElement.classList.contains('motion-paused')){requestAnimationFrame(loop);return}if(!G||G.hidden){requestAnimationFrame(loop);return}step(now);draw(now);requestAnimationFrame(loop)}
if(RM){pk.push({t:TYPES[0],a:-.9,r:96,v:0,ok:true},{t:TYPES[2],a:2.2,r:108,v:0,ok:true});draw(0)}else{spawn();pk[0].r=104;requestAnimationFrame(loop)}
})();
