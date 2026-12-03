(()=>{
const ID='mm-leaf-owl',old=document.getElementById(ID);if(old)old.remove();
const BASE=window.__mmBase||'https://cdn.jsdelivr.net/gh/gokalppeker-hash/kickoverlay@main/assets/';
const W=1920,H=1080,PI=Math.PI,GY=H-8,R=(a,b)=>a+Math.random()*(b-a);
const cv=document.createElement('canvas');cv.id=ID;cv.width=W;cv.height=H;
cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:99999';
document.body.appendChild(cv);const g=cv.getContext('2d');
const load=n=>new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=BASE+n;});
// owl: [file, native facing (+1 right,-1 left), mode]
const OWLS=[[1,1,'swoop'],[3,1,'swoop'],[4,-1,'glide'],[5,1,'glide'],[6,1,'glide']];
const pick=window.__mmOwl?OWLS.find(o=>o[0]==window.__mmOwl):OWLS[Math.floor(Math.random()*OWLS.length)];
Promise.all([...Array(12)].map((_,i)=>load('leaf'+(i+1)+'.webp')).concat([load('owl'+pick[0]+'.webp')])).then(im=>{
 const owlImg=im.pop(),leaves=im.filter(Boolean);if(!owlImg||!leaves.length){cv.remove();return;}
 const dark=leaves.map(i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(12,6,2,.5)';x.fillRect(0,0,c.width,c.height);return c;});
 const MODE=pick[2],NATIVE=pick[1];
 const DIR=window.__mmDir||(Math.random()<.5?1:-1);               // glide direction
 const NC=120,CW=W/NC,hh=new Float32Array(NC);
 let FALL=[],SET=[],FLY=[];
 const T_IN=5.8,SPAWN_END=5.2,GLIDE=3.0,APPROACH=2.0,EXIT=0.9;
 const TOTAL=MODE=='glide'?T_IN+GLIDE+0.9:T_IN+APPROACH+EXIT+0.6;
 const SX=R(W*.3,W*.7);
 function leaf(l,a,d){const s=l.s,im=(d?dark:leaves)[l.c];g.save();g.globalAlpha=a;g.translate(l.x,l.y);g.rotate(l.rot);g.scale(l.sx,l.sy||1);g.drawImage(im,-s/2,-s*im.height/im.width/2,s,s*im.height/im.width);g.restore();}
 function spawn(){FALL.push({x:R(-40,W+40),y:-120,vy:R(150,300),vx:R(-50,30),ph:R(0,6.3),sw:R(30,90),f:R(.8,1.6),rot:R(0,6.3),rv:R(-2.2,2.2),s:R(48,100),c:Math.floor(R(0,leaves.length)),sx:1,f2:R(1.2,2.6),p2:R(0,6.3),age:0});}
 function blow(l,vx,vy){FLY.push({x:l.x,y:l.y,vx,vy,rot:l.rot,rv:R(-9,9),s:l.s,c:l.c,sx:l.sx*(Math.random()<.5?1:.6),sy:1,life:R(.9,1.7),d:l.d});}
 function ground(c){return GY-hh[Math.max(0,Math.min(NC-1,c))];}
 let t0=performance.now(),last=t0,acc=0,ox=-999,oy=0,osc=1,orot=0,show=false,flip=1;
 function frame(now){
  const T=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
  if(T>TOTAL){cv.remove();return;}
  if(T<SPAWN_END){acc+=dt*(22+30*Math.sin(PI*T/SPAWN_END));while(acc>1){spawn();acc--;}}
  for(const l of FALL){l.age+=dt;l.x+=(l.vx+l.sw*Math.cos(l.ph+l.f*l.age))*dt;l.y+=l.vy*dt;l.rot+=l.rv*dt;l.sx=Math.max(.3,Math.abs(Math.cos(l.p2+l.age*l.f2)));}
  const keep=[];
  for(const l of FALL){const c=Math.floor(l.x/CW),gy=ground(c)-l.s*.05;
   if(l.y>=gy&&l.x>-20&&l.x<W+20){const k=l.s/80;const ci=Math.max(0,Math.min(NC-1,c));hh[ci]=Math.min(170,hh[ci]+4.5*k);if(ci>0)hh[ci-1]+=2.5*k;if(ci<NC-1)hh[ci+1]+=2.5*k;const top=hh[ci];
    for(let q=0;q<3;q++)SET.push({x:l.x+(q?R(-50,50):0),y:q?GY-R(0,top):GY-top+R(0,6),rot:R(0,6.3),s:q?R(60,95):l.s,c:q?Math.floor(R(0,leaves.length)):l.c,sx:Math.random()<.5?1:-1,sy:.6,d:q>0});}
   else if(l.y<H+100)keep.push(l);}
  FALL=keep;
  // owl motion
  show=false;let gx=null,rad=0;
  if(MODE=='glide'&&T>=T_IN&&T<T_IN+GLIDE){const u=(T-T_IN)/GLIDE;show=true;flip=DIR*NATIVE;const x0=DIR>0?-700:W+700,x1=DIR>0?W+700:-700;ox=x0+(x1-x0)*u;oy=GY-330+Math.sin(T*7)*18-Math.sin(PI*u)*40;osc=.95;orot=Math.sin(T*8)*.04;gx=ox;}
  if(MODE=='swoop'&&T>=T_IN&&T<T_IN+APPROACH+EXIT){const t=T-T_IN;show=true;flip=1;
   if(t<APPROACH){const u=t/APPROACH,e=u*u;ox=SX+Math.sin(T*3)*20;oy=H*.42+e*(H*.2)+Math.sin(T*7)*8;osc=.12+1.25*e;rad=Math.max(0,(u-.45)/.55)*W*.55;}
   else{const u=(t-APPROACH)/EXIT,e=u*u;ox=SX+Math.sin(T*3)*20;oy=H*.62-e*(H*1.3);osc=1.37+e*1.2;rad=W;}
   orot=Math.sin(T*8)*.03;gx=ox;}
  // gust on pile
  if(show){const keepS=[];
   for(const l of SET){let hit=false,vx=0,vy=0;
    if(MODE=='glide'){const rel=(l.x-ox)*DIR;if(rel<420&&Math.random()<.5){hit=true;vx=DIR*R(500,1200);vy=-R(150,650);}}
    else{const dx=l.x-ox;if(Math.abs(dx)<rad&&Math.random()<.5){hit=true;vx=dx*R(1.4,2.8)+R(-200,200);vy=-R(400,1100);}}
    if(hit)blow(l,vx,vy);else keepS.push(l);}
   SET=keepS;}
  for(const f of FLY){f.life-=dt;f.vy+=380*dt;f.vx*=1-.6*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.rv*dt;}
  FLY=FLY.filter(f=>f.life>0&&f.x>-250&&f.x<W+250);
  // draw
  g.clearRect(0,0,W,H);const gf=T>TOTAL-.5?Math.max(0,(TOTAL-T)/.5):1;
  for(const l of SET)leaf(l,gf,l.d);
  for(const l of FALL)leaf(l,gf,false);
  for(const f of FLY)leaf(f,Math.min(1,f.life/.5)*gf,f.d);
  if(show){const w=(MODE=='glide'?620:760)*osc,h=w*owlImg.height/owlImg.width;g.save();g.globalAlpha=gf;
   g.fillStyle='rgba(0,0,0,.0)';g.translate(ox,oy);g.rotate(orot);g.scale(flip,1+Math.sin(T*16)*.05);g.drawImage(owlImg,-w/2,-h/2,w,h);g.restore();}
  requestAnimationFrame(frame);}
 t0=performance.now();last=t0;requestAnimationFrame(frame);
});
})();
