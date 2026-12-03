(()=>{
const ID='mm-leaf-owl',old=document.getElementById(ID);if(old)old.remove();
const W=1920,H=1080,cv=document.createElement('canvas');cv.id=ID;cv.width=W;cv.height=H;
cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:99999';
document.body.appendChild(cv);const g=cv.getContext('2d');
const R=(a,b)=>a+Math.random()*(b-a),PI=Math.PI,GY=H-6;
const TOOL=window.__mmTool||['broom','blower','plow'][Math.floor(Math.random()*3)];
const DIR=window.__mmDir||(Math.random()<.5?1:-1);
// ---------- leaf sprites
const PAL=[['#eeb035','#b5651d'],['#dd5a20','#8f2a14'],['#f4c95a','#c98a1b'],['#a9762c','#6e4a18'],['#86a03e','#4d6a22'],['#c43f25','#7a1f12'],['#e9902c','#9b4d14']];
const SP=PAL.map(([a,b])=>{const c=document.createElement('canvas');c.width=128;c.height=84;const x=c.getContext('2d');
 const gr=x.createLinearGradient(8,0,122,84);gr.addColorStop(0,a);gr.addColorStop(1,b);
 x.beginPath();x.moveTo(6,42);x.bezierCurveTo(26,2,92,6,122,42);x.bezierCurveTo(92,78,26,82,6,42);x.closePath();x.fillStyle=gr;x.fill();
 x.strokeStyle='rgba(60,30,8,.55)';x.lineWidth=2;x.stroke();
 x.strokeStyle='rgba(255,240,190,.55)';x.lineWidth=2.6;x.beginPath();x.moveTo(0,42);x.lineTo(112,42);x.stroke();
 x.lineWidth=1.5;for(let i=0;i<6;i++){const px=24+i*15;for(const s of[-1,1]){x.beginPath();x.moveTo(px,42);x.lineTo(px+16,42+s*(26-i*3));x.stroke();}}
 x.strokeStyle='rgba(90,50,10,.8)';x.lineWidth=3.5;x.beginPath();x.moveTo(0,42);x.lineTo(10,42);x.stroke();return c;});
const NC=120,CW=W/NC,hh=new Float32Array(NC);
let FALL=[],SET=[],FLY=[],AIR=[];
function leafDraw(l,a){g.save();g.globalAlpha=a==null?1:a;g.translate(l.x,l.y);g.rotate(l.rot);g.scale(l.sx*(l.fx||1),l.sy||1);g.drawImage(SP[l.c],-l.s*.45,-l.s*.28,l.s,l.s*.66);g.restore();}
function spawn(){FALL.push({x:R(-40,W+40),y:-90,vy:R(150,290),vx:R(-50,30),ph:R(0,6.3),sw:R(30,90),f:R(.8,1.6),rot:R(0,6.3),rv:R(-2.5,2.5),s:R(48,88),c:Math.floor(R(0,SP.length)),sx:1,f2:R(1.2,2.6),p2:R(0,6.3),age:0});}
// ---------- owl
const OWLY=GY-150;
function ell(x,y,rx,ry,rot,fill){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,PI*2);g.fillStyle=fill;g.fill();}
function lg(x0,y0,x1,y1,a,b){const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q;}
function wing(x,y,rot,len){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(len*.5,-46,len,-30,len*1.05,6);g.bezierCurveTo(len*.8,34,len*.3,34,0,28);g.closePath();g.fillStyle=lg(0,-30,len,30,'#7a5836','#4a3220');g.fill();
 g.strokeStyle='rgba(30,18,8,.5)';g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(len*i/5,-20+i);g.lineTo(len*(i/5+.1),20);g.stroke();}g.restore();}
function owl(x,y,t,flying,flap,tool,sw){
 g.save();g.translate(x,y);g.scale(DIR,1);
 const bob=flying?Math.sin(t*14)*4:Math.sin(t*9)*5;g.translate(0,bob);
 if(flying){wing(-30,-10,-0.9+flap*1.1,130);wing(-30,-10,PI+0.9-flap*1.1,130);}
 else{wing(-40,10,PI*.88,90);}
 ell(-78,76,32,62,.45,'#4a3220');                      // tail
 ell(0,22,92,122,0,lg(0,-80,0,150,'#8a6944','#55391f'));    // body
 ell(6,40,62,92,0,lg(0,-30,0,130,'#ecd9b4','#bfa27a'));     // belly
 g.strokeStyle='rgba(110,75,40,.55)';g.lineWidth=3;
 for(let r=0;r<4;r++)for(let k=-2;k<=2;k++){const xx=6+k*26+(r%2?13:0),yy=20+r*30;if(Math.abs(xx-6)>56-r*5)continue;g.beginPath();g.arc(xx,yy,13,.15*PI,.85*PI);g.stroke();}
 // head
 ell(0,-92,100,78,0,lg(0,-160,0,-20,'#98744a','#654425'));
 g.fillStyle='#5b3d22';g.beginPath();g.moveTo(-82,-132);g.lineTo(-92,-186);g.lineTo(-40,-152);g.fill();g.beginPath();g.moveTo(82,-132);g.lineTo(92,-186);g.lineTo(40,-152);g.fill();
 ell(-38,-90,54,56,0,'#efdcb6');ell(38,-90,54,56,0,'#efdcb6');
 g.strokeStyle='rgba(120,85,45,.6)';g.lineWidth=3;g.beginPath();g.arc(-38,-90,54,0,PI*2);g.stroke();g.beginPath();g.arc(38,-90,54,0,PI*2);g.stroke();
 for(const s of[-1,1]){const ex=s*38,ey=-90;ell(ex,ey,32,32,0,'#f3b02c');ell(ex,ey,32,32,0,'rgba(180,90,10,.0)');
  g.strokeStyle='#b8741c';g.lineWidth=3;g.beginPath();g.arc(ex,ey,32,0,PI*2);g.stroke();
  const blink=(Math.sin(t*1.3)>.985)?4:15;ell(ex+3,ey+1,blink*.9,blink,0,'#0b0b0b');ell(ex-5,ey-9,5,5,0,'rgba(255,255,255,.95)');
  g.strokeStyle='#4a2f16';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(ex-s*36,ey-40+s*6);g.lineTo(ex+s*6,ey-32);g.stroke();}
 g.fillStyle='#e0902a';g.beginPath();g.moveTo(0,-84);g.lineTo(-13,-58);g.lineTo(0,-44);g.lineTo(13,-58);g.closePath();g.fill();
 // feet
 g.strokeStyle='#d28422';g.lineWidth=7;g.lineCap='round';
 for(const s of[-1,1]){const fx=s*30,fy=140;g.beginPath();g.moveTo(fx,fy-10);g.lineTo(fx,fy+4);g.stroke();for(const d of[-1,0,1]){g.beginPath();g.moveTo(fx,fy+4);g.lineTo(fx+d*14+14,fy+10);g.stroke();}}
 if(tool){toolDraw(tool,t,sw);wing(64,0,0.55,90);}
 g.restore();}
// tool drawn in owl-local (facing +x); pivot at shoulder (70,10)
function toolDraw(tp,t,sw){
 g.save();
 if(tp=='broom'){g.translate(70,12);g.rotate(sw*.9);
  g.strokeStyle='#8a5a2a';g.lineWidth=13;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(135,125);g.stroke();
  g.save();g.translate(135,125);g.rotate(PI/4);
  g.fillStyle='#d4aa4a';g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.lineTo(62,78);g.lineTo(-62,78);g.closePath();g.fill();
  g.strokeStyle='rgba(110,75,20,.85)';g.lineWidth=2.5;for(let i=-58;i<=58;i+=7){g.beginPath();g.moveTo(i*.3,6);g.lineTo(i,78);g.stroke();}
  g.fillStyle='#b83a2a';g.fillRect(-22,-8,44,14);g.restore();}
 else if(tp=='blower'){g.translate(52,40);g.rotate(0.12+Math.sin(t*30)*.01);
  g.fillStyle=lg(0,-30,0,40,'#e04b2a','#9a2a14');g.beginPath();g.roundRect(-4,-34,92,68,16);g.fill();
  g.fillStyle='#2e2e2e';g.fillRect(8,-44,40,14);g.fillStyle='#d6d6d6';g.fillRect(14,-18,50,8);
  g.fillStyle='#4a4a4a';g.beginPath();g.moveTo(84,-16);g.lineTo(176,-10);g.lineTo(190,0);g.lineTo(176,14);g.lineTo(84,20);g.closePath();g.fill();
  g.fillStyle='#202020';g.beginPath();g.ellipse(190,2,8,15,0,0,PI*2);g.fill();}
 else{g.translate(70,12);g.strokeStyle='#8a5a2a';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(150,128);g.stroke();
  g.save();g.translate(158,136);
  g.fillStyle=lg(0,-90,0,16,'#e24a2a','#a62a14');g.beginPath();g.moveTo(-10,-100);g.quadraticCurveTo(44,-92,52,-60);g.quadraticCurveTo(60,-10,50,12);g.lineTo(-10,14);g.closePath();g.fill();
  g.fillStyle='#f3c431';g.fillRect(-10,-100,50,12);g.fillStyle='#6a6a6a';g.fillRect(-12,8,66,8);g.strokeStyle='rgba(50,10,5,.5)';g.lineWidth=2;g.strokeRect(-10,-100,60,114);g.restore();}
 g.restore();}
// ---------- timeline
const T_IN=5.8,T_LAND=6.9,CLEAN=4.9,TOTAL=T_LAND+CLEAN+0.8,SPAWN_END=5.2;
const X0=DIR>0?-340:W+340,X1=DIR>0?W+420:-420,XL=DIR>0?70:W-70;
let t0=performance.now(),last=t0,acc=0,raf,ox=X0,oy=-260,mode='none';
function ground(c){return GY-hh[Math.max(0,Math.min(NC-1,c))];}
function frame(now){
 const T=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
 if(T>TOTAL){cv.remove();return;}
 // spawn
 if(T<SPAWN_END){acc+=dt*(34+44*Math.sin(PI*T/SPAWN_END));while(acc>1){spawn();acc--;}}
 for(const l of FALL){l.age+=dt;l.x+=(l.vx+l.sw*Math.cos(l.ph+l.f*l.age))*dt;l.y+=l.vy*dt;l.rot+=l.rv*dt;l.sx=Math.max(.28,Math.abs(Math.cos(l.p2+l.age*l.f2)));}
 const keep=[];for(const l of FALL){const c=Math.floor(l.x/CW),gy=ground(c)-l.s*.06;
  if(l.y>=gy&&l.x>-20&&l.x<W+20){const k=l.s/70;hh[c]=Math.min(150,(hh[c]||0)+5*k);if(c>0)hh[c-1]+=2.8*k;if(c<NC-1)hh[c+1]+=2.8*k;
   const top=hh[Math.max(0,Math.min(NC-1,c))];for(let q=0;q<3;q++)SET.push({x:l.x+(q?R(-40,40):0),y:q?GY-R(0,top):GY-top+R(0,6),rot:R(-.6,.6)+(Math.random()<.5?0:PI),s:q?R(50,80):l.s,c:q?Math.floor(R(0,SP.length)):l.c,sx:Math.random()<.5?-1:1,sy:.62});}
  else if(l.y<H+100)keep.push(l);}
 FALL=keep;
 // owl
 let flying=false,flap=0,tool=null,sw=0,walking=false;
 if(T>=T_IN&&T<T_LAND){const u=(T-T_IN)/(T_LAND-T_IN),e=u*u*(3-2*u);flying=true;ox=X0+(XL-X0)*e;oy=-260+(OWLY+260)*e;flap=Math.sin(T*22);mode='in';}
 else if(T>=T_LAND){const u=Math.min(1,(T-T_LAND)/CLEAN);ox=XL+(X1-XL)*u;oy=OWLY;tool=TOOL;sw=Math.sin(T*10)*.35;walking=true;mode='clean';}
 if(mode=='clean'){
  const REACH=TOOL=='plow'?244:TOOL=='broom'?215:200,fx=ox+DIR*REACH;
  const keepS=[];
  for(const l of SET){const rel=(l.x-fx)*DIR;
   if(TOOL=='broom'){if(rel<70&&Math.random()<.85){FLY.push({x:l.x,y:l.y,vx:DIR*R(260,620),vy:-R(260,620),rot:l.rot,rv:R(-8,8),s:l.s,c:l.c,sx:l.sx,sy:1,life:R(.7,1.1),max:1.1});continue;}}
   else if(TOOL=='blower'){const nx=ox+DIR*250,r2=(l.x-nx)*DIR;if(r2<520&&Math.random()<.35){FLY.push({x:l.x,y:l.y-R(0,10),vx:DIR*R(620,1100),vy:-R(60,420),rot:l.rot,rv:R(-12,12),s:l.s,c:l.c,sx:l.sx,sy:1,life:R(.8,1.4),max:1.4});continue;}}
   else{if(rel<0&&!l.pu){l.pu=1;l.po=R(0,60);l.pk=R(0,55);l.sy=.8;}
    if(l.pu){l.x=fx-DIR*(R(0,3)+l.po*0)+DIR*(l.po*.3);const f=1-l.po/90;l.y=GY-l.pk*f-l.s*.1;l.rot+=dt*DIR*.8;}}
   keepS.push(l);}
  SET=keepS;
  if(TOOL=='blower'){const nx=ox+DIR*(52+190)*1,ny=oy+40+2+14;for(let i=0;i<3;i++)AIR.push({x:nx,y:ny+R(-14,14),vx:DIR*R(900,1400),vy:R(-40,70),life:.38});}
 }
 for(const f of FLY){f.life-=dt;f.vy+=420*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.rv*dt;}
 FLY=FLY.filter(f=>f.life>0&&f.x>-200&&f.x<W+200);
 for(const a of AIR){a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;}AIR=AIR.filter(a=>a.life>0);
 // draw
 g.clearRect(0,0,W,H);
 const gf=T>TOTAL-.6?Math.max(0,(TOTAL-T)/.6):1;g.globalAlpha=gf;
 // shadow
 if(mode=='clean'){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(ox,GY-4,100,12,0,0,PI*2);g.fill();}
 for(const l of SET)leafDraw(l);
 for(const l of FALL)leafDraw(l);
 g.globalAlpha=gf;
 for(const f of FLY)leafDraw(f,Math.min(1,f.life/.4)*gf);
 g.globalAlpha=gf;
 if(mode!='none')owl(ox,oy,T,flying,flap,tool,sw);g.lineCap='round';for(const a of AIR){g.strokeStyle='rgba(235,245,255,'+(a.life*1.1)+')';g.lineWidth=3;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x-a.vx*.035,a.y-a.vy*.035);g.stroke();}
 raf=requestAnimationFrame(frame);}
raf=requestAnimationFrame(frame);
})();
