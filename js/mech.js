{
/* ---------- simulations ---------- */
const SIMS={};

/* Units: powers of ten zoom */
const SCALE=[['A proton',-14.77,'1.7 fm'],['A hydrogen atom',-10,'0.1 nm'],['Width of DNA',-8.7,'2 nm'],['A virus',-7,'100 nm'],['A red blood cell',-5.1,'8 µm'],['Width of a hair',-4.1,'80 µm'],['An ant',-2.52,'3 mm'],['A coin',-1.62,'2.4 cm'],['A person',0.23,'1.7 m'],['A house',1,'10 m'],['A football field',2.04,'110 m'],['Mount Everest (height)',3.94,'8.8 km'],['Texas (width)',6.09,'1,240 km'],['Earth',7.11,'12,700 km'],['Earth to Moon',8.58,'384,000 km'],['The Sun',9.14,'1.4 million km'],['Earth to Sun',11.18,'150 million km'],['The solar system',12.95,'9 billion km'],['One light-year',15.98,'9.5 trillion km'],['The Milky Way',20.98,'100,000 light-years'],['Observable universe',26.94,'93 billion light-years']];
const PREF=[[-15,'femto'],[-12,'pico'],[-9,'nano'],[-6,'micro'],[-3,'milli'],[0,'base unit'],[3,'kilo'],[6,'mega'],[9,'giga'],[12,'tera'],[15,'peta'],[18,'exa'],[21,'zetta'],[24,'yotta']];
SIMS.units={
 controls:[{id:'zoom',label:'View width (power of ten, m)',min:-15,max:27,step:.01,val:0.6},{id:'kmh',label:'Speed to convert',min:0,max:200,step:1,val:72,unit:'km/h'}],
 buttons:[['play','Auto zoom']],
 setup(S){S.running=false},
 frame(S,dt){
  const c=S.ctx,w=S.w,h=S.h,v=S.v;
  if(S.running){v.zoom+=dt*1.3;if(v.zoom>27)v.zoom=-15;S.sync('zoom')}
  c.clearRect(0,0,w,h);
  const rulerH=58,cx=w/2,cy=(h-rulerH)/2,W=Math.min(w*.86,(h-rulerH)*.86);
  let near=SCALE[0],nd=99;for(const o of SCALE){const d=Math.abs(o[1]-(v.zoom-0.4));if(d<nd){nd=d;near=o}}
  for(let i=SCALE.length-1;i>=0;i--){const o=SCALE[i],side=W*10**(o[1]-v.zoom);if(side<4||side>W*9)continue;
   const isN=o===near;c.lineWidth=isN?3:1.5;c.strokeStyle=isN?K.cr:K.pr;c.globalAlpha=Math.min(1,Math.max(.15,1-(Math.log10(side/W))*0.45));
   if(isN){c.fillStyle=K.card;c.fillRect(cx-side/2,cy-side/2,side,side)}
   c.strokeRect(cx-side/2,cy-side/2,side,side);
   if(side>70){const ty=Math.max(14,cy-side/2+16),tx=Math.max(8,cx-side/2+10);label(c,o[0],tx,ty,isN?K.cr:K.pr,isN?16:13,'left',isN?600:500);if(isN)label(c,o[2],tx,ty+20,K.muted,13)}
   c.globalAlpha=1}
  /* ruler */
  const y0=h-rulerH+18,x0=18,x1=w-18,px=e=>x0+(e+15)/42*(x1-x0);
  c.strokeStyle=K.line;c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.stroke();
  for(let e=-15;e<=27;e++){const x=px(e),big=e%3===0;c.strokeStyle=K.muted;c.lineWidth=1;c.beginPath();c.moveTo(x,y0-(big?7:3));c.lineTo(x,y0+(big?7:3));c.stroke();if(e%6===0&&w>420||e%9===0)label(c,'10'+sup(e),x,y0+20,K.muted,12,'center')}
  const mx=px(v.zoom);c.fillStyle=K.cr;c.beginPath();c.moveTo(mx,y0-4);c.lineTo(mx-7,y0-16);c.lineTo(mx+7,y0-16);c.closePath();c.fill();
 },
 readout(S){const v=S.v,e=Math.round(v.zoom);let p=PREF[0];for(const q of PREF)if(v.zoom>=q[0]-1.5)p=q;const ms=v.kmh*1000/3600,mph=v.kmh/1.609344;
  return [['View width','about 10'+sup(e)+' m'],['Nearest prefix',p[1]+(p[0]?' (10'+sup(p[0])+')':'')],[v.kmh+' km/h',fmt(ms,1)+' m/s'],['Same speed',fmt(mph,1)+' mph']]},
 tip:'<b class="sim__tip-lead">Try this:</b> press Auto zoom and watch the scale run from a proton to the whole universe. Then set the speed to 72 km/h and check it against the diagram below.'
};

/* Motion in 1D */
SIMS.motion={
 controls:[{id:'v0',label:'Starting velocity',min:-10,max:20,step:.5,val:4,unit:'m/s'},{id:'a',label:'Acceleration',min:-5,max:5,step:.1,val:1.5,unit:'m/s²'}],
 buttons:[['play','Play'],['reset','Reset']],tEnd:10,
 setup(S){S.t=0;S.running=!RM},
 change(S){S.t=0},
 frame(S,dt){
  const c=S.ctx,w=S.w,h=S.h,{v0,a}=S.v,T=10;
  if(S.running){S.t+=dt;if(S.t>=T){S.t=T;S.running=false;S.syncBtns()}}
  const t=S.t,X=tt=>v0*tt+.5*a*tt*tt,V=tt=>v0+a*tt;
  let xmin=0,xmax=0;for(let i=0;i<=100;i++){const x=X(i/10);xmin=Math.min(xmin,x);xmax=Math.max(xmax,x)}
  if(xmax-xmin<20){xmax=xmin+20}
  c.clearRect(0,0,w,h);
  /* road */
  const roadY=h*.25,pad=40,sx=x=>pad+(x-xmin)/(xmax-xmin)*(w-2*pad);
  c.fillStyle=K.line;c.fillRect(0,roadY+18,w,8);
  const st=niceStep(xmax-xmin,w>500?8:5);for(let m=Math.ceil(xmin/st)*st;m<=xmax;m+=st){const x=sx(m);c.fillStyle=K.muted;c.fillRect(x-1,roadY+26,2,8);label(c,fmt(m,0)+' m',x,roadY+44,K.muted,12,'center')}
  const cxp=sx(X(t));
  /* car */
  c.save();c.translate(cxp,roadY);const dir=V(t)<0?-1:1;c.scale(dir,1);
  c.fillStyle=K.cr;c.beginPath();c.roundRect(-26,-6,52,18,5);c.fill();c.beginPath();c.roundRect(-14,-18,26,14,5);c.fill();
  c.fillStyle=K.soft;c.fillRect(-10,-15,9,9);c.fillRect(2,-15,7,9);
  c.fillStyle=K.ink;for(const wx of[-15,15]){c.beginPath();c.arc(wx,13,6,0,7);c.fill()}
  c.restore();
  const vv=V(t),sc=4;arrow(c,cxp,roadY-34,cxp+vv*sc,roadY-34,K.pr,3);if(Math.abs(vv)>.3)label(c,'v',cxp+vv*sc+(vv>0?8:-16),roadY-34,K.pr,14,'left',600);
  if(Math.abs(a)>.05){arrow(c,cxp,roadY-52,cxp+a*sc*3,roadY-52,K.gold,3);label(c,'a',cxp+a*sc*3+(a>0?8:-16),roadY-52,K.gold,14,'left',600)}
  /* graphs */
  const gy=h*.45,gh=h*.5,gap=18,gw=(w-gap*3)/2;
  const graph=(ox,title,f,lo,hi,col,area)=>{
   const oy=gy,px=tt=>ox+28+tt/T*(gw-36),py=val=>oy+gh-18-(val-lo)/(hi-lo)*(gh-36);
   c.strokeStyle=K.line;c.lineWidth=1;c.strokeRect(ox+28,oy+18,gw-36,gh-36);
   if(lo<0&&hi>0){c.setLineDash([4,4]);c.beginPath();c.moveTo(ox+28,py(0));c.lineTo(ox+gw-8,py(0));c.stroke();c.setLineDash([])}
   label(c,title,ox+28,oy+6,K.ink,13,'left',600);label(c,'t (s)',ox+gw-8,oy+gh-6,K.muted,12,'right');
   if(area){c.fillStyle=K.pr;c.globalAlpha=.16;c.beginPath();c.moveTo(px(0),py(0));for(let i=0;i<=60;i++){const tt=t*i/60;c.lineTo(px(tt),py(f(tt)))}c.lineTo(px(t),py(0));c.closePath();c.fill();c.globalAlpha=1}
   c.strokeStyle=col;c.globalAlpha=.3;c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();for(let i=0;i<=100;i++){const tt=i/10;i?c.lineTo(px(tt),py(f(tt))):c.moveTo(px(tt),py(f(tt)))}c.stroke();c.setLineDash([]);c.globalAlpha=1;
   c.lineWidth=3;c.beginPath();for(let i=0;i<=100;i++){const tt=t*i/100;i?c.lineTo(px(tt),py(f(tt))):c.moveTo(px(tt),py(f(tt)))}c.stroke();
   c.fillStyle=col;c.beginPath();c.arc(px(t),py(f(t)),5,0,7);c.fill();
   label(c,fmt(hi,0),ox+24,oy+18,K.muted,11,'right');label(c,fmt(lo,0),ox+24,oy+gh-18,K.muted,11,'right');
  };
  graph(gap,'Position x',X,Math.min(0,xmin),xmax,K.pr,false);
  const vs=[V(0),V(T),0];graph(gap*2+gw,'Velocity v',V,Math.min(...vs)-1,Math.max(...vs)+1,K.cr,true);
 },
 readout(S){const {v0,a}=S.v,t=S.t;return [['Time',fmt(t,1)+' s'],['Position',fmt(v0*t+.5*a*t*t,1)+' m'],['Velocity',fmt(v0+a*t,1)+' m/s'],['Acceleration',fmt(a,1)+' m/s²']]},
 tip:'<b class="sim__tip-lead">Try this:</b> set acceleration to 0 and the velocity graph goes flat. Make the starting velocity positive and acceleration negative to watch the car stop and back up. The shaded area under the velocity graph always equals the position.'
};

/* Vectors */
SIMS.vectors={
 controls:[{id:'am',label:'A length',min:0,max:10,step:.1,val:6,unit:'m'},{id:'aa',label:'A angle',min:0,max:360,step:1,val:30,unit:'°'},{id:'bm',label:'B length',min:0,max:10,step:.1,val:4,unit:'m'},{id:'ba',label:'B angle',min:0,max:360,step:1,val:110,unit:'°'}],
 buttons:[],
 setup(S){S.drag=null;
  const pos=e=>{const r=S.cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  S.cv.addEventListener('pointerdown',e=>{const [x,y]=pos(e),g=S.geo;if(!g)return;const dA=Math.hypot(x-g.ax,y-g.ay),dB=Math.hypot(x-g.bx,y-g.by);if(Math.min(dA,dB)<30){S.drag=dB<dA?'b':'a';S.cv.setPointerCapture(e.pointerId)}});
  S.cv.addEventListener('pointermove',e=>{if(!S.drag)return;const [x,y]=pos(e),g=S.geo;const bx=S.drag==='a'?g.ox:g.ax,by=S.drag==='a'?g.oy:g.ay;const dx=(x-bx)/g.u,dy=-(y-by)/g.u;let m=Math.min(10,Math.hypot(dx,dy)),an=(Math.atan2(dy,dx)*180/Math.PI+360)%360;const k=S.drag;S.v[k+'m']=Math.round(m*10)/10;S.v[k+'a']=Math.round(an);S.sync(k+'m');S.sync(k+'a')});
  const up=()=>{S.drag=null};S.cv.addEventListener('pointerup',up);S.cv.addEventListener('pointercancel',up);
 },
 frame(S){
  const c=S.ctx,w=S.w,h=S.h,v=S.v,r=Math.PI/180;
  const Ax=v.am*Math.cos(v.aa*r),Ay=v.am*Math.sin(v.aa*r),Bx=v.bm*Math.cos(v.ba*r),By=v.bm*Math.sin(v.ba*r),Rx=Ax+Bx,Ry=Ay+By;
  const u=Math.min(w,h)/(2*11.5),ox=w/2,oy=h/2;
  c.clearRect(0,0,w,h);
  c.strokeStyle=K.line;c.lineWidth=1;for(let i=-30;i<=30;i++){const x=ox+i*u,y=oy+i*u;if(x>=0&&x<=w){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}if(y>=0&&y<=h){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}}
  c.strokeStyle=K.muted;c.lineWidth=1.5;c.beginPath();c.moveTo(0,oy);c.lineTo(w,oy);c.moveTo(ox,0);c.lineTo(ox,h);c.stroke();
  label(c,'+x',w-10,oy-12,K.muted,12,'right');label(c,'+y',ox+8,12,K.muted,12);
  const P=(x,y)=>[ox+x*u,oy-y*u];
  const [ax,ay]=P(Ax,Ay),[bx,by]=P(Rx,Ry),[rx0,ry0]=P(Rx,0);
  c.setLineDash([6,5]);c.strokeStyle=K.cr;c.lineWidth=1.8;c.beginPath();c.moveTo(ox,oy);c.lineTo(rx0,ry0);c.lineTo(bx,by);c.stroke();c.setLineDash([]);
  label(c,'Rx = '+fmt(Rx,1),(ox+rx0)/2,oy+(Ry>=0?16:-16),K.cr,13,'center',600);label(c,'Ry = '+fmt(Ry,1),rx0+(Rx>=0?8:-8),(oy+by)/2,K.cr,13,Rx>=0?'left':'right',600);
  arrow(c,ox,oy,bx,by,K.cr,4,14);arrow(c,ox,oy,ax,ay,K.pr,4,14);arrow(c,ax,ay,bx,by,K.ink,4,14);
  label(c,'A',(ox+ax)/2-12,(oy+ay)/2-12,K.pr,17,'center',700);label(c,'B',(ax+bx)/2+12,(ay+by)/2-12,K.ink,17,'center',700);label(c,'R = A + B',bx+10,by-14,K.cr,15,'left',700);
  for(const [x,y,col] of [[ax,ay,K.pr],[bx,by,K.ink]]){c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(x,y,10,0,7);c.stroke()}
  S.geo={ox,oy,ax,ay,bx,by,u};
 },
 readout(S){const v=S.v,r=Math.PI/180,Ax=v.am*Math.cos(v.aa*r),Ay=v.am*Math.sin(v.aa*r),Bx=v.bm*Math.cos(v.ba*r),By=v.bm*Math.sin(v.ba*r),Rx=Ax+Bx,Ry=Ay+By,R=Math.hypot(Rx,Ry),th=(Math.atan2(Ry,Rx)/r+360)%360;
  return [['A components','('+fmt(Ax,1)+', '+fmt(Ay,1)+')'],['B components','('+fmt(Bx,1)+', '+fmt(By,1)+')'],['Resultant R',fmt(R,2)+' m'],['R angle',fmt(th,0)+'°']]},
 tip:'<b class="sim__tip-lead">Try this:</b> drag the circled tips of A and B. Point B the exact opposite way from A with the same length and R shrinks to zero. Notice that Rx is always Ax + Bx.'
};

/* Projectile */
SIMS.projectile={
 controls:[{id:'sp',label:'Launch speed',min:5,max:40,step:.5,val:20,unit:'m/s'},{id:'ang',label:'Launch angle',min:5,max:85,step:1,val:45,unit:'°'},{id:'g',label:'Gravity',type:'seg',opts:[['9.8','Earth'],['3.7','Mars'],['1.6','Moon']],val:'9.8',show:v=>v+' m/s²'}],
 buttons:[['fire','Launch'],['clear','Clear paths']],
 setup(S){S.shots=[];S.cur=null},
 frame(S,dt){
  const c=S.ctx,w=S.w,h=S.h,v=S.v,g=+v.g,r=Math.PI/180;
  const pred={sp:v.sp,ang:v.ang,g};
  const R=s=>s.sp**2*Math.sin(2*s.ang*r)/s.g,H=s=>(s.sp*Math.sin(s.ang*r))**2/(2*s.g),T=s=>2*s.sp*Math.sin(s.ang*r)/s.g;
  const all=[pred,...S.shots];if(S.cur)all.push(S.cur.s);
  const maxR=Math.max(...all.map(R)),maxH=Math.max(...all.map(H));
  const pad=34,gy=h-38,sc=Math.min((w-pad*2)/(maxR*1.05),(gy-30)/(maxH*1.15));
  const P=(x,y)=>[pad+x*sc,gy-y*sc];
  c.clearRect(0,0,w,h);
  c.fillStyle=K.line;c.fillRect(0,gy,w,3);
  const st=niceStep(maxR*1.05,w>500?8:5);for(let m=0;m<=maxR*1.05;m+=st){const [x]=P(m,0);c.fillStyle=K.muted;c.fillRect(x-1,gy+3,2,6);label(c,fmt(m,0)+' m',x,gy+20,K.muted,12,'center')}
  const path=(s,tEnd,col,alpha,dash)=>{const vx=s.sp*Math.cos(s.ang*r),vy=s.sp*Math.sin(s.ang*r);c.strokeStyle=col;c.globalAlpha=alpha;c.lineWidth=2.5;c.setLineDash(dash||[]);c.beginPath();for(let i=0;i<=80;i++){const tt=tEnd*i/80,[x,y]=P(vx*tt,vy*tt-.5*s.g*tt*tt);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);c.globalAlpha=1};
  S.shots.forEach((s,i)=>{path(s,T(s),K.pr,.25+.15*i);const [x,y]=P(R(s),0);c.fillStyle=K.pr;c.globalAlpha=.5;c.beginPath();c.arc(x,y,4,0,7);c.fill();c.globalAlpha=1});
  path(pred,T(pred),K.muted,.45,[3,6]);
  /* cannon */
  const [cx,cy]=P(0,0);c.save();c.translate(cx,cy);c.rotate(-v.ang*r);c.fillStyle=K.ink;c.beginPath();c.roundRect(-6,-7,40,14,6);c.fill();c.restore();c.fillStyle=K.ink;c.beginPath();c.arc(cx,cy,11,Math.PI,0);c.fill();
  if(S.cur){const s=S.cur.s,Tt=T(s),spd=Math.max(1,Tt/3.5);S.cur.t+=dt*spd;let t=Math.min(S.cur.t,Tt);
   const vx=s.sp*Math.cos(s.ang*r),vy0=s.sp*Math.sin(s.ang*r),vy=vy0-s.g*t;path(s,t,K.cr,1);
   const [bx,by]=P(vx*t,vy0*t-.5*s.g*t*t);const k=2.2;
   arrow(c,bx,by,bx+vx*k,by,K.pr,3);arrow(c,bx,by,bx,by-vy*k,K.cr,3);
   label(c,'vx',bx+vx*k+6,by,K.pr,13,'left',600);label(c,'vy',bx+6,by-vy*k,K.cr,13,'left',600);
   c.fillStyle=K.cr;c.beginPath();c.arc(bx,by,8,0,7);c.fill();
   if(S.cur.t>=Tt){S.shots.push(s);if(S.shots.length>4)S.shots.shift();S.cur=null}}
 },
 btn(S,id){if(id==='fire'){S.cur={s:{sp:S.v.sp,ang:S.v.ang,g:+S.v.g},t:0}}if(id==='clear'){S.shots=[];S.cur=null}},
 readout(S){const v=S.v,g=+v.g,r=Math.PI/180;return [['Flight time',fmt(2*v.sp*Math.sin(v.ang*r)/g,2)+' s'],['Max height',fmt((v.sp*Math.sin(v.ang*r))**2/(2*g),1)+' m'],['Range',fmt(v.sp**2*Math.sin(2*v.ang*r)/g,1)+' m'],['vx stays',fmt(v.sp*Math.cos(v.ang*r),1)+' m/s']]},
 tip:'<b class="sim__tip-lead">Try this:</b> launch at 30° and then at 60°. They land in the same spot. Watch the blue vx arrow: it never changes length, while the red vy arrow shrinks, flips at the top and grows downward.'
};

/* Newton */
SIMS.newton={
 controls:[{id:'F',label:'Applied force',min:0,max:100,step:1,val:40,unit:'N'},{id:'m',label:'Mass',min:1,max:20,step:.5,val:5,unit:'kg'},{id:'mu',label:'Friction coefficient μ',min:0,max:.8,step:.01,val:.3,unit:''}],
 buttons:[['play','Play'],['stop','Stop the box']],
 setup(S){S.vel=0;S.pos=0;S.running=!RM;S.fr=0;S.acc=0},
 frame(S,dt){
  const c=S.ctx,w=S.w,h=S.h,{F,m,mu}=S.v,N=m*G,fmax=mu*N;
  if(S.running){
   if(Math.abs(S.vel)<1e-4&&F<=fmax){S.vel=0;S.fr=-F;S.acc=0}
   else{const sgn=Math.abs(S.vel)>1e-4?Math.sign(S.vel):Math.sign(F);S.fr=-mu*N*sgn;S.acc=(F+S.fr)/m;const nv=S.vel+S.acc*dt;if(S.vel>0&&nv<0&&F<=fmax){S.vel=0}else S.vel=Math.min(nv,60)}
   S.pos+=S.vel*dt}
  c.clearRect(0,0,w,h);
  const floorY=h*.68,ppm=50,bs=Math.min(130,40+m*4.5),bx=w/2-bs/2,by=floorY-bs;
  c.fillStyle=K.line;c.fillRect(0,floorY,w,4);
  const off=((S.pos*ppm)%ppm+ppm)%ppm;for(let x=-off;x<w;x+=ppm){c.fillStyle=K.muted;c.fillRect(x,floorY+4,2,10)}
  if(S.vel>.5){c.strokeStyle=K.muted;c.globalAlpha=Math.min(.6,S.vel/15);c.lineWidth=2;for(let i=0;i<3;i++){const yy=by+bs*(.3+i*.2);c.beginPath();c.moveTo(bx-12-i*6,yy);c.lineTo(bx-40-Math.min(60,S.vel*4),yy);c.stroke()}c.globalAlpha=1}
  c.fillStyle=K.gold;c.globalAlpha=.9;c.beginPath();c.roundRect(bx,by,bs,bs,6);c.fill();c.globalAlpha=1;c.strokeStyle=K.ink;c.lineWidth=2;c.stroke();
  label(c,fmt(m,1)+' kg',w/2,by+bs/2,K.ink,15,'center',700);
  const k=Math.min(1.1,(h*.3)/Math.max(N,F,30)),cx=w/2,cy=by+bs/2;
  if(F>0){arrow(c,bx+bs,cy-14,bx+bs+F*k,cy-14,K.cr,4);label(c,'Applied '+fmt(F,0)+' N',bx+bs+F*k+6,cy-14,K.cr,13,'left',600)}
  if(Math.abs(S.fr)>.01){const L=Math.abs(S.fr)*k;arrow(c,bx,floorY-10,bx-L,floorY-10,K.ink,4);label(c,'Friction '+fmt(Math.abs(S.fr),0)+' N',bx-L-6,floorY-24,K.ink,13,'right',600)}
  arrow(c,cx,floorY,cx,floorY+Math.min(N*k,h-floorY-6),K.pr,4);label(c,'Weight '+fmt(N,0)+' N',cx+10,floorY+Math.min(N*k,h-floorY-6)-8,K.pr,13,'left',600);
  arrow(c,cx,by,cx,by-Math.min(N*k,by-8),K.pr,4);label(c,'Normal '+fmt(N,0)+' N',cx+10,Math.max(16,by-Math.min(N*k,by-8)+8),K.pr,13,'left',600);
  const net=F+S.fr;label(c,'Net force: '+fmt(net,1)+' N',16,22,net>0.05?K.cr:K.muted,15,'left',700);
 },
 btn(S,id){if(id==='stop'){S.vel=0}},
 readout(S){const {F,m,mu}=S.v,fmax=mu*m*G;return [['Max static friction',fmt(fmax,1)+' N'],['Net force',fmt(F+S.fr,1)+' N'],['Acceleration',fmt(S.acc,2)+' m/s²'],['Speed',fmt(S.vel,1)+' m/s']]},
 tip:'<b class="sim__tip-lead">Try this:</b> set μ to 0 and push briefly, then drop the force to 0. The box keeps going forever. That is the first law. With friction on, the box only starts moving once the push beats μ x weight.'
};

/* Energy skate track */
SIMS.energy={
 controls:[{id:'h0',label:'Starting height',min:1,max:8,step:.1,val:6,unit:'m'},{id:'m',label:'Mass of skater',min:20,max:100,step:1,val:60,unit:'kg'},{id:'mu',label:'Friction',min:0,max:.3,step:.01,val:0,unit:''}],
 buttons:[['play','Play'],['reset','Restart']],
 setup(S){this.reset(S);S.running=!RM},
 reset(S){const H=9,L=10;S.H=H;S.L=L;S.x=-L*Math.sqrt(S.v.h0/H);S.dir=1;S.th=0;S.E0=S.v.m*G*S.v.h0},
 change(S,id){if(id==='h0'||id==='m')this.reset(S)},
 btn(S,id){if(id==='reset')this.reset(S)},
 frame(S,dt){
  const c=S.ctx,w=S.w,h=S.h,{m,mu}=S.v,H=S.H,L=S.L,Y=x=>H*(x/L)**2;
  if(S.running){const n=8,d=dt/n;for(let i=0;i<n;i++){const sl=2*H*S.x/(L*L),cs=1/Math.sqrt(1+sl*sl),ke=S.E0-S.th-m*G*Y(S.x),sp=Math.max(.05,Math.sqrt(Math.max(0,2*ke/m))),ds=sp*d,nx=S.x+S.dir*ds*cs;const nth=S.th+mu*m*G*cs*ds,nke=S.E0-nth-m*G*Y(nx);if(nke<0){S.dir*=-1}else{S.x=Math.max(-L,Math.min(L,nx));S.th=nth}}}
  c.clearRect(0,0,w,h);
  const panel=Math.max(130,w*.26),tw=w-panel-20,ox=16+tw/2,base=h-26,sc=Math.min((tw-20)/(2*L),(h-60)/H);
  const P=(x,y)=>[ox+x*sc,base-y*sc];
  c.setLineDash([5,5]);c.strokeStyle=K.cr;c.lineWidth=1.5;const [,hy]=P(0,S.v.h0);c.beginPath();c.moveTo(16,hy);c.lineTo(16+tw,hy);c.stroke();c.setLineDash([]);label(c,'start height',20,hy-10,K.cr,12);
  c.strokeStyle=K.ink;c.lineWidth=6;c.lineCap='round';c.beginPath();for(let i=0;i<=120;i++){const x=-L+2*L*i/120,[px,py]=P(x,Y(x));i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
  c.fillStyle=K.line;c.fillRect(16,base+4,tw,3);
  for(let yy=0;yy<=H;yy+=2){const [,py]=P(0,yy);label(c,yy+' m',16+tw+4,py,K.muted,11,'left')}
  const sl=2*H*S.x/(L*L),an=Math.atan(sl),[sx,sy]=P(S.x,Y(S.x));
  c.save();c.translate(sx,sy);c.rotate(-an);c.fillStyle=K.cr;c.beginPath();c.roundRect(-16,-16,32,10,4);c.fill();c.fillStyle=K.ink;c.beginPath();c.arc(-9,-4,4,0,7);c.arc(9,-4,4,0,7);c.fill();
  c.fillStyle=K.pr;c.beginPath();c.arc(0,-34,8,0,7);c.fill();c.fillRect(-4,-28,8,13);c.restore();
  /* bars */
  const pe=m*G*Y(S.x),ke=Math.max(0,S.E0-S.th-pe),E=S.E0;const bars=[['KE',ke,K.cr],['PE',pe,K.pr],['Heat',S.th,K.gold],['Total',E,K.ink]];
  const bx0=w-panel+6,bw=(panel-24)/4,bh=h-80,bb=h-40;
  label(c,'Energy (J)',bx0,16,K.ink,13,'left',600);
  bars.forEach(([n,val,col],i)=>{const x=bx0+i*(bw+4),hh=E>0?val/E*bh:0;c.fillStyle=col;if(n==='Total'){c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x+1,bb-hh,bw-2,hh)}else c.fillRect(x,bb-hh,bw,hh);label(c,n,x+bw/2,bb+14,K.muted,12,'center')});
  S.cache={ke,pe,sp:Math.sqrt(2*ke/m),y:Y(S.x)};
 },
 readout(S){const q=S.cache||{ke:0,pe:S.E0,sp:0,y:S.v.h0};return [['Speed',fmt(q.sp,1)+' m/s'],['Height',fmt(q.y,1)+' m'],['Kinetic',fmt(q.ke,0)+' J'],['Thermal',fmt(S.th,0)+' J']]},
 tip:'<b class="sim__tip-lead">Try this:</b> with friction at 0, the skater climbs back to exactly the start height every time. Add friction and watch the gold thermal bar grow while the swings get smaller. The total bar never changes.'
};

/* ---------- lessons ---------- */
const LESSONS={
units:{title:'Units and measurement',lead:'Physics is measuring things and comparing them. Before any formula makes sense, the units have to.',
 body:`<p>Every measurement is a number and a unit. "5" tells you nothing. "5 meters" does. Scientists everywhere use the <b>SI system</b>, built on a few base units:</p>
 <div class="eq">meter (m), kilogram (kg), second (s)<small class="eq__note">Plus ampere (current), kelvin (temperature), mole (amount) and candela (light). Mechanics only needs the first three.</small></div>
 <p>Every other unit is built from those. A newton is a kg·m/s². A joule is a newton times a meter. If you know the base units, you can always check whether an answer even makes sense.</p>
 <p><b>Prefixes</b> are shortcuts for powers of ten: kilo is 10³, milli is 10⁻³, micro is 10⁻⁶, nano is 10⁻⁹. So 3.5 km is 3,500 m and 2 mm is 0.002 m.</p>
 <p><b>Converting</b> is multiplying by 1 in disguise. Since 1 km = 1000 m, the fraction (1000 m / 1 km) equals 1. Multiply by it and the km cancels out. Chain as many as you need.</p>`,
 keys:['A number without a unit is meaningless','SI base units: meter, kilogram, second','Prefixes are powers of ten','Convert by multiplying by fractions equal to 1 and cancelling units'],
 diagTitle:'Converting 72 km/h to m/s',
 diag:svgWrap('0 0 420 250',`
  <text class="diagram__label" x="16" y="34" font-weight="600">Start</text><text x="16" y="72" style="font-size:24px" class="diagram__label diagram__label--primary" font-weight="600">72 km/h</text>
  <text x="140" y="72" style="font-size:22px" class="diagram__label diagram__label--muted">x</text>
  <rect x="164" y="22" width="104" height="80" rx="10" fill="var(--bg)" stroke="var(--pr)" stroke-width="1.5"/>
  <text class="diagram__label" x="216" y="52" text-anchor="middle">1000 m</text><line x1="180" y1="62" x2="252" y2="62" stroke="var(--ink)"/><text class="diagram__label" x="216" y="86" text-anchor="middle">1 km</text>
  <text x="280" y="72" style="font-size:22px" class="diagram__label diagram__label--muted">x</text>
  <rect x="302" y="22" width="104" height="80" rx="10" fill="var(--bg)" stroke="var(--pr)" stroke-width="1.5"/>
  <text class="diagram__label" x="354" y="52" text-anchor="middle">1 h</text><line x1="318" y1="62" x2="390" y2="62" stroke="var(--ink)"/><text class="diagram__label" x="354" y="86" text-anchor="middle">3600 s</text>
  <line x1="52" y1="80" x2="84" y2="58" stroke="var(--cr)" stroke-width="2.5"/><line x1="200" y1="92" x2="232" y2="78" stroke="var(--cr)" stroke-width="2.5"/>
  <line x1="97" y1="80" x2="113" y2="58" stroke="var(--cr)" stroke-width="2.5"/><line x1="353" y1="58" x2="371" y2="38" stroke="var(--cr)" stroke-width="2.5"/>
  <text x="16" y="146" class="diagram__label diagram__label--muted">km cancels km, h cancels h. What is left:</text>
  <text class="diagram__label" x="16" y="186" style="font-size:20px">72 x 1000 / 3600 m/s</text>
  <text x="16" y="226" style="font-size:26px" class="diagram__label diagram__label--accent" font-weight="700">= 20 m/s</text>`),
 diagText:'<p>Each boxed fraction equals exactly 1, so multiplying by it never changes the speed, only its units. The red slashes show the units that cancel. Shortcut worth remembering: divide km/h by 3.6 to get m/s.</p>',
 quiz:[
  {q:'Which of these is an SI base unit?',o:['Kilogram','Gram','Pound','Newton'],a:0,why:'The kilogram is the base unit of mass. A gram is a prefixed fraction of it, a pound is not SI at all, and a newton is built from kg, m and s.'},
  {q:'How many meters are in 3.5 km?',o:['3,500 m','350 m','35,000 m','0.0035 m'],a:0,why:'Kilo means 1000, so 3.5 x 1000 = 3,500 m.'},
  {q:'A car moves at 20 m/s. What is that in km/h?',o:['72 km/h','20 km/h','5.6 km/h','200 km/h'],a:0,why:'Going from m/s to km/h, multiply by 3.6: 20 x 3.6 = 72 km/h.'}]},
motion:{title:'Motion in a straight line',lead:'Where something is, how fast that changes, and how fast that changes. Three ideas carry most of mechanics.',
 body:`<p><b>Position</b> (x) is where the object is, measured from a starting point. <b>Displacement</b> is the change in position, and it has a direction: moving 5 m backward is -5 m.</p>
 <p><b>Velocity</b> (v) is how fast position changes. <b>Acceleration</b> (a) is how fast velocity changes. If velocity goes from 2 m/s to 8 m/s in 3 seconds, the acceleration is 6 / 3 = 2 m/s².</p>
 <p>When acceleration is constant, two equations describe everything:</p>
 <div class="eq">v = v<sub>0</sub> + a t<small class="eq__note">velocity after time t</small></div>
 <div class="eq">x = v<sub>0</sub> t + ½ a t²<small class="eq__note">position after time t, starting from x = 0</small></div>
 <p>Graphs make it visual. The <b>slope</b> of a position graph is the velocity. The slope of a velocity graph is the acceleration. The <b>area</b> under a velocity graph is the displacement.</p>`,
 keys:['Velocity is the rate of change of position','Acceleration is the rate of change of velocity','Negative values just mean the other direction','Slope of x-t is v, slope of v-t is a, area under v-t is displacement'],
 diagTitle:'Reading a velocity graph',
 diag:svgWrap('0 0 420 280',`
  <line x1="50" y1="230" x2="400" y2="230" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <line x1="50" y1="230" x2="50" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <text x="392" y="254" text-anchor="end" class="diagram__label diagram__label--muted">time (s)</text><text x="58" y="30" class="diagram__label diagram__label--muted">velocity (m/s)</text>
  <path d="M50 180 L330 70 L330 230 L50 230 Z" fill="var(--pr)" opacity=".18"/>
  <line x1="50" y1="180" x2="330" y2="70" stroke="var(--cr)" stroke-width="4"/>
  <path d="M190 125 L270 125 L270 94" fill="none" stroke="var(--ink)" stroke-dasharray="4 4" stroke-width="1.5"/>
  <text x="230" y="144" text-anchor="middle" class="diagram__label diagram__label--muted">run</text><text class="diagram__label" x="278" y="114">rise</text>
  <text x="70" y="66" class="diagram__label diagram__label--accent" font-weight="600">slope = rise / run</text><text x="70" y="86" class="diagram__label diagram__label--accent">= acceleration</text>
  <text x="190" y="200" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">area = displacement</text>
  <text x="44" y="184" text-anchor="end" class="diagram__label diagram__label--muted">v₀</text><text class="diagram__label" x="338" y="74">v</text>`),
 diagText:'<p>The red line is the velocity climbing at a steady rate. Its steepness is the acceleration. The blue shaded region is a trapezoid, and its area (average velocity times time) is how far the object moved. That is where x = v₀t + ½at² comes from.</p>',
 quiz:[
  {q:"A car's velocity-time graph is a flat line above zero. What does that mean?",o:['It moves at a constant speed with zero acceleration','It is standing still','It is speeding up at a steady rate','It is slowing down'],a:0,why:'Flat means the velocity is not changing, so the slope (acceleration) is zero. Above zero means it is still moving forward.'},
  {q:'Starting from rest, a car accelerates at 2 m/s² for 5 s. What is its final velocity?',o:['10 m/s','2.5 m/s','25 m/s','7 m/s'],a:0,why:'v = v₀ + a t = 0 + 2 x 5 = 10 m/s.'},
  {q:'What does the area under a velocity-time graph tell you?',o:['The displacement','The acceleration','The time elapsed','The mass of the object'],a:0,why:'Velocity times time is distance, so the area under the curve adds up the displacement.'}]},
vectors:{title:'Vectors',lead:'Some quantities need a direction to make sense. Vectors are how physics keeps track of it.',
 body:`<p>A <b>scalar</b> is just a size: 4 kg, 30 °C, 12 seconds. A <b>vector</b> has a size and a direction: 15 m/s north, 50 N pushing left. Velocity, force and displacement are vectors. Draw them as arrows: length is the size, the arrow points the direction.</p>
 <p>Any vector can be split into <b>components</b> along x and y using its length A and angle θ (measured from the +x axis):</p>
 <div class="eq">A<sub>x</sub> = A cos θ &nbsp;&nbsp; A<sub>y</sub> = A sin θ</div>
 <p>To <b>add vectors</b>, place them tip to tail, or simply add the components: R<sub>x</sub> = A<sub>x</sub> + B<sub>x</sub> and R<sub>y</sub> = A<sub>y</sub> + B<sub>y</sub>. Then rebuild the result:</p>
 <div class="eq">R = √(R<sub>x</sub>² + R<sub>y</sub>²) &nbsp;&nbsp; θ = tan⁻¹(R<sub>y</sub> / R<sub>x</sub>)<small class="eq__note">Check which quadrant you are in, since tan⁻¹ alone can point the wrong way</small></div>`,
 keys:['Scalars have size only, vectors have size and direction','Split vectors into x and y components with cos and sin','Add vectors by adding their components','Pythagoras gives the length of the result'],
 diagTitle:'Breaking a vector into components',
 diag:svgWrap('0 0 420 260',`
  <line x1="40" y1="220" x2="400" y2="220" stroke="var(--muted)" stroke-width="1.5"/><line x1="60" y1="240" x2="60" y2="16" stroke="var(--muted)" stroke-width="1.5"/>
  <path d="M60 220 L330 220 L330 60" fill="none" stroke="var(--cr)" stroke-width="2.5" stroke-dasharray="7 5"/>
  <line x1="60" y1="220" x2="326" y2="63" stroke="var(--pr)" stroke-width="5" marker-end="url(#ah-pr)"/>
  <rect x="314" y="204" width="16" height="16" fill="none" stroke="var(--ink)"/>
  <path d="M120 220 A60 60 0 0 0 112 190" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="diagram__label" x="128" y="206">θ</text>
  <text x="180" y="122" class="diagram__label diagram__label--primary" font-weight="700" style="font-size:18px">A</text>
  <text x="195" y="244" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="600">A<tspan baseline-shift="sub" style="font-size:11px">x</tspan> = A cos θ</text>
  <text x="340" y="146" class="diagram__label diagram__label--accent" font-weight="600">A<tspan baseline-shift="sub" style="font-size:11px">y</tspan> =</text><text x="340" y="166" class="diagram__label diagram__label--accent" font-weight="600">A sin θ</text>`),
 diagText:'<p>The vector A is the long side of a right triangle. The two red dashed sides are its components. That is why trig shows up everywhere in physics: cos θ picks out the part of A along x, sin θ picks out the part along y.</p>',
 quiz:[
  {q:'Which of these is a vector?',o:['A velocity of 15 m/s to the north','A temperature of 30 °C','A mass of 4 kg','A time of 12 s'],a:0,why:'Only the velocity names a direction. The others are scalars.'},
  {q:'Vector A is 10 m long at 30° above the +x axis. What is its x component?',o:['8.66 m','5.00 m','10.0 m','17.3 m'],a:0,why:'Aₓ = A cos θ = 10 x cos 30° = 10 x 0.866 = 8.66 m. The 5.00 m answer is the y component.'},
  {q:'You walk 3 m east, then 4 m north. How far are you from where you started?',o:['5 m','7 m','1 m','12 m'],a:0,why:'The two legs are at right angles, so use Pythagoras: √(3² + 4²) = √25 = 5 m. You walked 7 m, but you are only 5 m away.'}]},
projectile:{title:'Projectile motion',lead:'Throw something and it traces a curve. The trick is that the curve is two simple motions happening at once.',
 body:`<p>Once a ball leaves your hand, only gravity acts on it (ignoring air). Gravity pulls straight down, so it changes the vertical motion and does nothing to the horizontal motion. Treat them separately:</p>
 <div class="eq">x = v<sub>0</sub> cos θ · t<small class="eq__note">horizontal: constant velocity, no acceleration</small></div>
 <div class="eq">y = v<sub>0</sub> sin θ · t - ½ g t²<small class="eq__note">vertical: free fall with g = 9.8 m/s² on Earth</small></div>
 <p>Both share the same clock t. Solve one direction for the time, then use that time in the other. On level ground the flight time is 2 v<sub>0</sub> sin θ / g, and the range is:</p>
 <div class="eq">R = v<sub>0</sub>² sin 2θ / g<small class="eq__note">largest at 45°. Angles that add to 90°, like 30° and 60°, land in the same spot</small></div>
 <p>At the top of the arc the vertical velocity is zero for an instant. The horizontal velocity never changed.</p>`,
 keys:['Horizontal and vertical motion are independent','Horizontal velocity stays constant','Vertical motion is free fall with acceleration g downward','Time links the two directions'],
 diagTitle:'Velocity along the path',
 diag:svgWrap('0 0 420 260',`
  <line x1="20" y1="230" x2="400" y2="230" stroke="var(--muted)" stroke-width="2"/>
  <path d="M40 230 Q210 -50 380 230" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/>
  ${[[40,230,-62],[110,138,-30],[210,90,0],[310,138,30],[380,230,62]].map(([x,y,vy])=>`<line x1="${x}" y1="${y}" x2="${x+36}" y2="${y}" stroke="var(--pr)" stroke-width="3.5" marker-end="url(#ah-pr)"/>${vy?`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+vy}" stroke="var(--cr)" stroke-width="3.5" marker-end="url(#ah-cr)"/>`:''}<circle cx="${x}" cy="${y}" r="6" fill="var(--ink)"/>`).join('')}
  <text class="diagram__label" x="210" y="70" text-anchor="middle" font-weight="600">top: vy = 0</text>
  <text x="24" y="254" class="diagram__label diagram__label--primary" font-weight="600">vx stays the same</text><text x="236" y="254" class="diagram__label diagram__label--accent" font-weight="600">vy shrinks, then flips</text>`),
 diagText:'<p>Blue arrows are the horizontal velocity, and they are identical at every point. Red arrows are the vertical velocity. Gravity eats away at it going up, it hits zero at the top, then grows downward at the same rate. The path is symmetric, so the ball lands at the speed it was launched.</p>',
 quiz:[
  {q:"At the very top of its path, a projectile's vertical velocity is:",o:['Zero','Equal to its launch speed','At its maximum','Equal to 9.8 m/s'],a:0,why:'The ball stops rising and starts falling, so for that instant the vertical velocity is zero. The horizontal velocity is still there.'},
  {q:'Ignoring air, which launch angle gives the longest range on level ground?',o:['45°','30°','60°','90°'],a:0,why:'Range depends on sin 2θ, which is largest when 2θ = 90°, so θ = 45°.'},
  {q:'One ball rolls off a table while another is dropped from the same height at the same moment. Which hits the floor first?',o:['They land at the same time','The dropped ball','The rolling ball','It depends on their masses'],a:0,why:'Both start with zero vertical velocity and fall with the same g. Horizontal speed has no effect on how fast something falls.'}]},
newton:{title:"Newton's laws",lead:'Forces cause changes in motion. Three laws explain every push, pull and crash you will ever study.',
 body:`<p><b>First law (inertia):</b> an object keeps doing what it is doing, at rest or moving in a straight line at constant speed, unless a net force acts on it. Things slow down in real life because of friction, not because motion "runs out".</p>
 <p><b>Second law:</b> the net force equals mass times acceleration.</p>
 <div class="eq">ΣF = m a<small class="eq__note">ΣF means add up all the forces as vectors. Units: 1 N = 1 kg·m/s²</small></div>
 <p><b>Third law:</b> forces come in pairs. If you push a wall with 50 N, the wall pushes you back with 50 N. The pair acts on <i>different</i> objects, which is why they do not cancel.</p>
 <p>The forces you will meet most: <b>weight</b> W = m g (down), the <b>normal force</b> from a surface (perpendicular to it), and <b>friction</b> f = μ N (against the sliding). Draw them all on a free-body diagram before writing any equation.</p>`,
 keys:['No net force means no change in velocity','Net force = mass x acceleration','Every force has an equal and opposite partner on the other object','Always start with a free-body diagram'],
 diagTitle:'A free-body diagram',
 diag:svgWrap('0 0 420 280',`
  <line x1="20" y1="200" x2="400" y2="200" stroke="var(--muted)" stroke-width="3"/>
  <rect x="160" y="110" width="100" height="90" rx="6" fill="var(--gold)" opacity=".85" stroke="var(--ink)" stroke-width="2"/>
  <line x1="260" y1="140" x2="368" y2="140" stroke="var(--cr)" stroke-width="5" marker-end="url(#ah-cr)"/><text x="300" y="128" class="diagram__label diagram__label--accent" font-weight="600">Applied F</text>
  <line x1="160" y1="190" x2="80" y2="190" stroke="var(--ink)" stroke-width="5" marker-end="url(#ah-ink)"/><text class="diagram__label" x="30" y="176" font-weight="600">Friction f</text>
  <line x1="210" y1="110" x2="210" y2="30" stroke="var(--pr)" stroke-width="5" marker-end="url(#ah-pr)"/><text x="220" y="40" class="diagram__label diagram__label--primary" font-weight="600">Normal N</text>
  <line x1="210" y1="200" x2="210" y2="272" stroke="var(--pr)" stroke-width="5" marker-end="url(#ah-pr)"/><text x="220" y="262" class="diagram__label diagram__label--primary" font-weight="600">Weight mg</text>
  <text x="20" y="40" class="diagram__label diagram__label--muted">Vertical: N = mg</text><text x="20" y="62" class="diagram__label diagram__label--muted">Sideways: F - f = m a</text>`),
 diagText:'<p>Every force on the box is an arrow starting at the box. Vertically nothing accelerates, so the normal force balances the weight. Horizontally, whatever is left over after friction is the net force, and dividing by mass gives the acceleration.</p>',
 quiz:[
  {q:'A net force of 20 N acts on a 4 kg cart. What is its acceleration?',o:['5 m/s²','80 m/s²','0.2 m/s²','24 m/s²'],a:0,why:'a = F / m = 20 / 4 = 5 m/s².'},
  {q:'A hockey puck slides on perfectly frictionless ice with no forces on it. What happens?',o:['It keeps moving at the same speed in a straight line','It slows down and stops','It speeds up','It curves to one side'],a:0,why:'With no net force there is no acceleration, so the velocity stays the same. That is the first law.'},
  {q:'You push on a wall with 50 N. How hard does the wall push on you?',o:['50 N, in the opposite direction','0 N, walls do not push','Less than 50 N','More than 50 N'],a:0,why:'Third law: the forces in a pair are equal in size and opposite in direction.'}]},
energy:{title:'Work and energy',lead:'Energy is the bookkeeping of physics. It changes form, but the total never changes.',
 body:`<p><b>Work</b> is a force acting over a distance. Only the part of the force along the motion counts:</p>
 <div class="eq">W = F d cos θ<small class="eq__note">measured in joules (J). 1 J = 1 N·m</small></div>
 <p>Doing work on something gives it energy. Two kinds matter most in mechanics:</p>
 <div class="eq">KE = ½ m v² &nbsp;&nbsp; PE = m g h<small class="eq__note">kinetic energy of motion, gravitational potential energy of height</small></div>
 <p><b>Conservation of energy:</b> without friction, KE + PE stays constant. A skater trades height for speed going down and speed for height going up. That gives a fast shortcut for the speed at the bottom of a drop:</p>
 <div class="eq">v = √(2 g h)</div>
 <p>With friction, some energy becomes <b>thermal energy</b> (heat). It is not destroyed, it just stops being useful for motion.</p>`,
 keys:['Work moves energy into or out of an object','Kinetic energy grows with the square of speed','Potential energy grows with height','Total energy is conserved; friction converts some to heat'],
 diagTitle:'Trading height for speed',
 diag:svgWrap('0 0 420 320',`
  <path d="M30 40 Q210 330 390 40" fill="none" stroke="var(--ink)" stroke-width="5"/>
  ${[[52,73],[210,185],[318,133]].map(([x,y,pe,ke,n])=>`<circle cx="${x}" cy="${y-12}" r="10" fill="var(--cr)"/>`).join('')}
  ${[[22,'Top',1,0],[182,'Bottom',0,1],[290,'Partway',.46,.54]].map(([x,n,pe,ke])=>`<rect x="${x}" y="${305-60*pe}" width="26" height="${60*pe}" fill="var(--pr)"/><rect x="${x+30}" y="${305-60*ke}" width="26" height="${60*ke}" fill="var(--cr)"/><text class="diagram__label" x="${x+28}" y="228" text-anchor="middle" font-weight="600">${n}</text>`).join('')}
  <line x1="16" y1="305" x2="404" y2="305" stroke="var(--muted)"/>
  <text class="diagram__label" x="210" y="24" text-anchor="middle"><tspan class="diagram__label diagram__label--primary" font-weight="600">PE</tspan> + <tspan class="diagram__label diagram__label--accent" font-weight="600">KE</tspan> stays the same everywhere</text>`),
 diagText:'<p>At the top the energy is all potential (blue). At the bottom it is all kinetic (red). Anywhere in between it is a mix, but the two bars always add to the same height. That is conservation of energy, and it is often the fastest way to solve a problem.</p>',
 quiz:[
  {q:'A 2 kg ball moves at 3 m/s. What is its kinetic energy?',o:['9 J','6 J','18 J','3 J'],a:0,why:'KE = ½ m v² = ½ x 2 x 3² = 9 J.'},
  {q:'Ignoring friction, a skater starts at rest and drops 5 m. About how fast are they going at the bottom?',o:['9.9 m/s','49 m/s','5 m/s','98 m/s'],a:0,why:'v = √(2 g h) = √(2 x 9.8 x 5) = √98 ≈ 9.9 m/s.'},
  {q:'With friction on, where does the "missing" energy go?',o:['It turns into thermal energy (heat) in the track and skater','It is destroyed','It turns into mass','It goes back into potential energy'],a:0,why:'Energy is never destroyed. Friction converts it into thermal energy, which is why rubbing your hands makes them warm.'}]}
};
for(const k in LESSONS)LESSONS[k].sim=SIMS[k];
PHYS.add('mech',LESSONS);
}
/* ---------- mechanics, part 2 ---------- */
{
const L2={
momentum:{title:'Momentum and collisions',lead:'Momentum is mass in motion. In a crash, the total momentum before equals the total after, every time.',
 body:`<p><b>Momentum</b> is mass times velocity. It is a vector, so direction matters: a cart moving left has negative momentum.</p>
 <div class="eq">p = m v<small class="eq__note">units: kg·m/s</small></div>
 <p>A force acting for a time changes momentum. That product is called <b>impulse</b>, and it is why airbags work: they stretch the stopping time so the force on you is smaller.</p>
 <div class="eq">F Δt = Δp</div>
 <p>When objects collide and no outside force acts, the <b>total momentum is conserved</b>:</p>
 <div class="eq">m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> = m<sub>1</sub>v<sub>1</sub>' + m<sub>2</sub>v<sub>2</sub>'</div>
 <p>In an <b>elastic</b> collision, kinetic energy is also conserved and the objects bounce apart. In a <b>perfectly inelastic</b> collision they stick together and some kinetic energy turns into heat, sound and bent metal. Momentum is conserved in both.</p>`,
 keys:['p = m v, and it has a direction','Impulse F Δt changes momentum','Total momentum is conserved in every collision','Kinetic energy is conserved only in elastic collisions'],
 diagTitle:'Before and after a sticky collision',
 diag:svgWrap('0 0 420 270',`
  <text class="diagram__label" x="16" y="28" font-weight="600">Before</text>
  <line x1="16" y1="96" x2="404" y2="96" stroke="var(--muted)" stroke-width="2"/>
  <rect x="40" y="56" width="70" height="40" rx="6" fill="var(--pr)"/><text class="diagram__label" x="75" y="81" text-anchor="middle" style="fill:#fff">2 kg</text>
  <line x1="112" y1="46" x2="170" y2="46" stroke="var(--pr)" stroke-width="4" marker-end="url(#ah-pr)"/><text x="120" y="36" class="diagram__label diagram__label--primary">3 m/s</text>
  <rect x="260" y="66" width="50" height="30" rx="6" fill="var(--cr)"/><text class="diagram__label" x="285" y="86" text-anchor="middle" style="fill:#fff">1 kg</text>
  <text x="322" y="86" class="diagram__label diagram__label--muted">at rest</text>
  <text x="16" y="128" class="diagram__label diagram__label--muted">total p = 2 x 3 + 1 x 0 = 6 kg·m/s</text>
  <text class="diagram__label" x="16" y="168" font-weight="600">After (stuck together)</text>
  <line x1="16" y1="230" x2="404" y2="230" stroke="var(--muted)" stroke-width="2"/>
  <rect x="150" y="190" width="70" height="40" rx="6" fill="var(--pr)"/><rect x="220" y="200" width="50" height="30" rx="6" fill="var(--cr)"/>
  <line x1="274" y1="184" x2="314" y2="184" stroke="var(--ink)" stroke-width="4" marker-end="url(#ah-ink)"/><text class="diagram__label" x="320" y="189">2 m/s</text>
  <text x="16" y="258" class="diagram__label diagram__label--accent" font-weight="600">total p = 3 x 2 = 6 kg·m/s, same as before</text>`),
 diagText:'<p>The 2 kg cart hits the parked 1 kg cart and they lock together. Total momentum stays 6 kg·m/s, but now 3 kg shares it, so they move at 2 m/s. Kinetic energy drops from 9 J to 6 J. The missing 3 J went into the crunch.</p>',
 quiz:[
  {q:'What is the momentum of a 1,200 kg car moving at 15 m/s?',o:['18,000 kg·m/s','80 kg·m/s','1,215 kg·m/s','135,000 kg·m/s'],a:0,why:'p = m v = 1,200 x 15 = 18,000 kg·m/s.'},
  {q:'A 4 kg cart at 5 m/s sticks to a parked 6 kg cart. How fast do they move together?',o:['2 m/s','5 m/s','3.3 m/s','1.2 m/s'],a:0,why:'Total momentum is 4 x 5 = 20 kg·m/s, shared by 10 kg, so v = 20 / 10 = 2 m/s.'},
  {q:'Why does an airbag reduce injuries?',o:['It makes the stopping time longer, so the force is smaller','It reduces your momentum before the crash','It adds momentum in the opposite direction','It makes the collision elastic'],a:0,why:'Your change in momentum is the same either way. Spreading it over a longer time means a smaller force, since F = Δp / Δt.'}],
 sim:{
  controls:[{id:'m1',label:'Blue cart mass',min:1,max:5,step:.5,val:2,unit:'kg'},{id:'v1',label:'Blue cart velocity',min:-4,max:6,step:.5,val:3,unit:'m/s'},{id:'m2',label:'Red cart mass',min:1,max:5,step:.5,val:1,unit:'kg'},{id:'v2',label:'Red cart velocity',min:-6,max:4,step:.5,val:0,unit:'m/s'},{id:'kind',label:'Collision type',type:'seg',opts:[['el','Bouncy (elastic)'],['in','Sticky (inelastic)']],val:'in'}],
  buttons:[['reset','Run']],
  setup(S){this.reset(S);S.running=false},
  reset(S){S.x1=3;S.x2=9;S.u1=S.v.v1;S.u2=S.v.v2;S.hit=false;S.stuck=false;S.p0=S.v.m1*S.v.v1+S.v.m2*S.v.v2;S.k0=.5*S.v.m1*S.v.v1**2+.5*S.v.m2*S.v.v2**2},
  change(S){this.reset(S);S.running=false},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{m1,m2}=S.v,w1=.5+.12*m1,w2=.5+.12*m2;
   if(S.running){const n=10;for(let i=0;i<n;i++){const d=dt/n;S.x1+=S.u1*d;S.x2+=S.u2*d;
    if(!S.hit&&S.x1+w1/2>=S.x2-w2/2&&S.u1>S.u2){S.hit=true;const u1=S.u1,u2=S.u2;
     if(S.v.kind==='el'){S.u1=((m1-m2)*u1+2*m2*u2)/(m1+m2);S.u2=((m2-m1)*u2+2*m1*u1)/(m1+m2)}else{const vf=(m1*u1+m2*u2)/(m1+m2);S.u1=vf;S.u2=vf;S.stuck=true}}
    if(S.stuck){S.x2=S.x1+w1/2+w2/2}}
    if(S.x1<-2&&S.x2<-2||S.x1>14&&S.x2>14||S.x1<-3||S.x2>15)S.running=false}
   c.clearRect(0,0,w,h);
   const pad=20,sc=(w-2*pad)/12,X=x=>pad+x*sc,ty=h*.42;
   c.fillStyle=K.line;c.fillRect(0,ty,w,4);for(let m=0;m<=12;m+=2){c.fillStyle=K.muted;c.fillRect(X(m)-1,ty+4,2,6);label(c,m+' m',X(m),ty+20,K.muted,11,'center')}
   const cart=(x,wd,col,mass)=>{const hh=Math.min(70,26+mass*7),px=X(x-wd/2),pw=wd*sc;c.fillStyle=col;c.beginPath();c.roundRect(px,ty-hh-8,pw,hh,6);c.fill();c.fillStyle=K.ink;dot(c,px+pw*.25,ty-6,6,K.ink);dot(c,px+pw*.75,ty-6,6,K.ink);label(c,fmt(mass,1)+' kg',px+pw/2,ty-8-hh/2,'#fff',13,'center',600);return ty-hh-8};
   const t1=cart(S.x1,w1,K.pr,m1),t2=cart(S.x2,w2,K.cr,m2);
   const ak=sc*.35;arrow(c,X(S.x1),t1-14,X(S.x1)+S.u1*ak,t1-14,K.pr,3);arrow(c,X(S.x2),t2-14,X(S.x2)+S.u2*ak,t2-14,K.cr,3);
   /* momentum bars */
   const by=h*.66,bh=h*.26,mx=Math.max(30,Math.abs(S.p0)*1.6,m1*6,m2*6),bx=w/2,bs=(w/2-30)/mx;
   label(c,'Momentum (kg·m/s)',pad,by-6,K.ink,13,'left',600);
   const bar=(y,p,col,name)=>{c.fillStyle=col;const L=p*bs;c.fillRect(Math.min(bx,bx+L),y,Math.abs(L),16);label(c,name+' '+fmt(p,1),p>=0?bx-6:bx+6,y+8,K.muted,12,p>=0?'right':'left')};
   bar(by+8,m1*S.u1,K.pr,'blue');bar(by+30,m2*S.u2,K.cr,'red');bar(by+52,m1*S.u1+m2*S.u2,K.ink,'total');
   line(c,bx,by+4,bx,by+74,K.muted,1);
  },
  readout(S){const {m1,m2}=S.v,p=m1*S.u1+m2*S.u2,k=.5*m1*S.u1**2+.5*m2*S.u2**2;return [['Total momentum',fmt(p,2)+' kg·m/s'],['Total KE now',fmt(k,2)+' J'],['KE at start',fmt(S.k0,2)+' J'],['After hit',S.hit?(S.v.kind==='el'?'bounced':'stuck'):'not yet']]},
  tip:'<b class="sim__tip-lead">Try this:</b> press Run with sticky carts and watch the total momentum bar. It never changes. Then switch to bouncy with equal masses: the moving cart stops dead and the other takes all its speed, like a Newton\'s cradle.'
 }},
rotation:{title:'Rotation and torque',lead:'Spinning has its own version of every linear idea. Torque is the twisting push, and moment of inertia is the resistance to spin.',
 body:`<p>A force makes something spin only if it acts at a distance from the pivot. That twisting effect is <b>torque</b>:</p>
 <div class="eq">τ = r F sin θ<small class="eq__note">r = distance from the pivot, θ = angle between r and F. Units: N·m</small></div>
 <p>Push at the doorknob, not near the hinge, and push straight across the door, not along it. That is r and sin θ at work. The quantity r sin θ is called the <b>lever arm</b>.</p>
 <p>Newton's second law has a rotational twin:</p>
 <div class="eq">τ = I α<small class="eq__note">I = moment of inertia, α = angular acceleration (rad/s²)</small></div>
 <p><b>Moment of inertia</b> is mass plus where that mass sits. Mass far from the axis is harder to spin. For a solid disk of mass M and radius R, I = ½ M R². For a ring of the same mass, I = M R², twice as hard to spin up.</p>
 <p>Linear and rotational quantities link through the radius: v = r ω and a = r α.</p>`,
 keys:['Torque = force x lever arm','Push far from the pivot and at 90° for the most torque','τ = I α is F = m a for spinning','Mass far from the axis means bigger I'],
 diagTitle:'Why the doorknob is far from the hinge',
 diag:svgWrap('0 0 420 250',`
  <circle cx="60" cy="140" r="9" fill="var(--ink)"/><text x="60" y="176" text-anchor="middle" class="diagram__label diagram__label--muted">hinge</text>
  <rect x="60" y="132" width="320" height="16" rx="4" fill="var(--gold)" opacity=".85"/>
  <line x1="340" y1="200" x2="340" y2="152" stroke="var(--cr)" stroke-width="5" marker-end="url(#ah-cr)"/><text x="350" y="196" class="diagram__label diagram__label--accent" font-weight="600">F</text>
  <line x1="130" y1="200" x2="130" y2="152" stroke="var(--pr)" stroke-width="5" marker-end="url(#ah-pr)"/><text x="140" y="196" class="diagram__label diagram__label--primary" font-weight="600">F</text>
  <line x1="60" y1="112" x2="340" y2="112" stroke="var(--cr)" stroke-width="1.5" marker-end="url(#ah-cr)" marker-start="url(#ah-cr)"/><text x="200" y="104" text-anchor="middle" class="diagram__label diagram__label--accent">large r: large torque</text>
  <line x1="60" y1="84" x2="130" y2="84" stroke="var(--pr)" stroke-width="1.5" marker-end="url(#ah-pr)" marker-start="url(#ah-pr)"/><text x="140" y="70" class="diagram__label diagram__label--primary">small r: small torque</text>
  <text x="16" y="232" class="diagram__label diagram__label--muted">Same force, 4 times farther: 4 times the torque</text>`),
 diagText:'<p>Both red and blue pushes are the same size and both are at 90° to the door. The red one acts much farther from the hinge, so it makes far more torque and the door swings open easily. Pushing right next to the hinge barely moves it.</p>',
 quiz:[
  {q:'You push with 20 N at 90° to a wrench, 0.25 m from the bolt. What is the torque?',o:['5 N·m','80 N·m','20.25 N·m','0.0125 N·m'],a:0,why:'τ = r F sin 90° = 0.25 x 20 x 1 = 5 N·m.'},
  {q:'A solid disk and a ring have the same mass and radius. Which is easier to spin up?',o:['The solid disk','The ring','They are equally easy','It depends on the force'],a:0,why:'The disk keeps much of its mass near the axis, so I = ½MR² is half the ring\'s MR². Less I means more α for the same torque.'},
  {q:'Pushing on a door directly toward the hinge (θ = 0°) produces how much torque?',o:['Zero','The maximum torque','Half the maximum','It depends on the door\'s mass'],a:0,why:'sin 0° = 0, so τ = 0. All of the force goes into the hinge and none into turning.'}],
 sim:{
  controls:[{id:'F',label:'Force',min:0,max:40,step:1,val:20,unit:'N'},{id:'r',label:'Distance from axle r',min:.1,max:1,step:.05,val:.8,unit:'m'},{id:'th',label:'Angle between r and F',min:0,max:180,step:5,val:90,unit:'°'},{id:'M',label:'Wheel mass',min:2,max:20,step:1,val:8,unit:'kg'},{id:'shape',label:'Wheel type',type:'seg',opts:[['disk','Solid disk'],['ring','Ring']],val:'disk'}],
  buttons:[['play','Play'],['stop','Stop the wheel']],
  setup(S){S.ang=0;S.om=0;S.running=!RM},
  btn(S,id){if(id==='stop'){S.om=0}},
  I(v){return (v.shape==='ring'?1:.5)*v.M*1},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v,tau=v.r*v.F*Math.sin(v.th*Math.PI/180),I=this.I(v);
   if(S.running){S.om=clamp(S.om+tau/I*dt,-60,60);S.ang+=S.om*dt}
   c.clearRect(0,0,w,h);
   const R=Math.min(w*.32,h*.38),cx=w*.42,cy=h*.5;
   c.save();c.translate(cx,cy);c.rotate(-S.ang);
   if(v.shape==='ring'){c.strokeStyle=K.pr;c.lineWidth=R*.14;c.beginPath();c.arc(0,0,R*.93,0,7);c.stroke()}else{c.fillStyle=withAlpha(K.pr,.18);c.beginPath();c.arc(0,0,R,0,7);c.fill();c.strokeStyle=K.pr;c.lineWidth=4;c.stroke()}
   for(let i=0;i<6;i++){const a=i*Math.PI/3;line(c,0,0,R*.9*Math.cos(a),R*.9*Math.sin(a),K.pr,3)}
   dot(c,R*.75,0,8,K.cr);c.restore();dot(c,cx,cy,9,K.ink);
   /* handle point at r, fixed on the left-to-right axis */
   const px=cx+v.r*R,py=cy;line(c,cx,cy,px,py,K.ink,2,[6,5]);dot(c,px,py,6,K.ink);label(c,'r',(cx+px)/2,py+16,K.ink,14,'center',700);
   const a=v.th*Math.PI/180,fl=v.F/40*R*.9;const fx=px+fl*Math.cos(a),fy=py-fl*Math.sin(a);if(v.F>0){arrow(c,px,py,fx,fy,K.cr,4,13);label(c,'F',fx+8,fy-6,K.cr,15,'left',700)}
   /* lever arm */
   if(v.F>0&&Math.abs(Math.sin(a))>.02){const ux=Math.cos(a),uy=-Math.sin(a),t=-((px-cx)*ux+(py-cy)*uy),qx=px+ux*t,qy=py+uy*t;line(c,px,py,qx,qy,K.cr,1.2,[3,4]);line(c,cx,cy,qx,qy,K.gold,3);label(c,'lever arm',(cx+qx)/2+8,(cy+qy)/2-10,K.gold,12,'left',600)}
   label(c,'τ = '+fmt(tau,1)+' N·m',16,22,K.ink,15,'left',700);
   const rpm=S.om*60/(2*Math.PI);label(c,fmt(Math.abs(rpm),0)+' rpm',w-16,22,K.muted,14,'right',600);
  },
  readout(S){const v=S.v,tau=v.r*v.F*Math.sin(v.th*Math.PI/180),I=this.I(v);return [['Torque',fmt(tau,1)+' N·m'],['Moment of inertia',fmt(I,1)+' kg·m²'],['Angular accel.',fmt(tau/I,2)+' rad/s²'],['Spin rate',fmt(S.om,1)+' rad/s']]},
  tip:'<b class="sim__tip-lead">Try this:</b> set the angle to 0° and the wheel will not budge, however hard you push. Switch from solid disk to ring with the same mass and watch it spin up half as fast. The wheel radius is 1 m.'
 }},
gravity:{title:'Gravity and orbits',lead:'An orbit is falling around the Earth so fast that you keep missing it. The same gravity that drops an apple holds the Moon.',
 body:`<p>Every mass pulls on every other mass. <b>Newton's law of gravitation</b>:</p>
 <div class="eq">F = G m<sub>1</sub> m<sub>2</sub> / r²<small class="eq__note">G = 6.67 x 10⁻¹¹ N·m²/kg², r = distance between centers</small></div>
 <p>It gets weaker with the square of distance: twice as far, one quarter the pull. At Earth's surface it works out to g = 9.8 m/s².</p>
 <p>Fire a cannonball sideways and it curves down. Fire it faster and it lands farther away. Fire it fast enough and the ground curves away as fast as the ball falls. That is an <b>orbit</b>. For a circular orbit, gravity supplies exactly the centripetal force:</p>
 <div class="eq">v<sub>circ</sub> = √(G M / r) &nbsp;&nbsp; v<sub>esc</sub> = √(2 G M / r)<small class="eq__note">Near Earth's surface: about 7.9 km/s to orbit and 11.2 km/s to escape for good</small></div>
 <p>Between those two speeds the orbit is an ellipse. Below circular speed (from low altitude) you crash. Above escape speed you leave and never come back.</p>`,
 keys:['Gravity falls off with distance squared','An orbit is continuous free fall that misses the ground','Circular speed √(GM/r), escape speed √2 times that','Astronauts float because they fall with their ship, not because gravity is gone'],
 diagTitle:"Newton's cannon",
 diag:svgWrap('0 0 420 300',`
  <circle cx="210" cy="170" r="100" fill="var(--pr)" opacity=".85"/>
  <rect x="204" y="52" width="12" height="20" fill="var(--ink)"/>
  <path d="M216 62 Q280 70 290 140" fill="none" stroke="var(--cr)" stroke-width="2.5"/>
  <path d="M216 62 Q340 70 300 230" fill="none" stroke="var(--cr)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <circle cx="210" cy="170" r="110" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <ellipse cx="240" cy="170" rx="150" ry="128" fill="none" stroke="var(--gold)" stroke-width="2.5"/>
  <text x="296" y="128" class="diagram__label diagram__label--accent">too slow: crash</text>
  <text class="diagram__label" x="12" y="290" font-weight="600">black: circular orbit (7.9 km/s)</text>
  <text x="12" y="30" class="diagram__label diagram__label--muted" style="fill:var(--gold)" font-weight="600">gold: faster, an ellipse</text>`),
 diagText:'<p>Each path starts from the same cannon on a tall mountain. Slow shots fall back to the ground. At just the right speed the ball falls around the whole planet in a circle. A bit faster and the path stretches into an ellipse. Faster than escape speed, it never comes back.</p>',
 quiz:[
  {q:'If you double the distance between two masses, the gravitational force becomes:',o:['One quarter as strong','Half as strong','Twice as strong','Four times as strong'],a:0,why:'Force goes as 1/r². Doubling r divides the force by 2² = 4.'},
  {q:'Why do astronauts on the space station feel weightless?',o:['They and the station are falling together around Earth','There is no gravity in space','The station shields them from gravity','They are too far from Earth for gravity to matter'],a:0,why:'Gravity at the station\'s height is still about 90% of surface gravity. Everything inside falls at the same rate, so nothing presses on anything.'},
  {q:'The escape speed is how many times the circular orbit speed at the same height?',o:['√2, about 1.41 times','2 times','Exactly the same','Half'],a:0,why:'v_esc = √(2GM/r) and v_circ = √(GM/r), so the ratio is √2.'}],
 sim:{
  controls:[{id:'v',label:'Launch speed',min:3,max:12,step:.1,val:7.6,unit:'km/s'},{id:'alt',label:'Starting altitude',min:200,max:8000,step:100,val:400,unit:'km'}],
  buttons:[['reset','Launch'],['play','Resume']],
  aspect:.8,
  setup(S){this.reset(S);S.running=!RM},
  change(S){this.reset(S)},
  reset(S){const GM=3.986e14,Re=6.371e6,r0=Re+S.v.alt*1e3;S.GM=GM;S.Re=Re;S.p=[0,r0];S.u=[-S.v.v*1e3,0];S.trail=[];S.state='flying';S.tt=0;const vc=Math.sqrt(GM/r0);S.Tc=2*Math.PI*r0/vc},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,GM=S.GM,Re=S.Re;
   if(S.running&&S.state==='flying'){const sim=S.Tc/7*dt,n=400,d=sim/n;
    for(let i=0;i<n;i++){const [x,y]=S.p,r=Math.hypot(x,y),a=-GM/r**3;S.u[0]+=a*x*d;S.u[1]+=a*y*d;S.p[0]+=S.u[0]*d;S.p[1]+=S.u[1]*d;S.tt+=d;
     const r2=Math.hypot(S.p[0],S.p[1]);if(r2<Re){S.state='crashed';break}if(r2>Re*12){S.state='escaped';break}}
    S.trail.push([S.p[0],S.p[1]]);if(S.trail.length>900)S.trail.shift()}
   c.clearRect(0,0,w,h);
   const r0=Re+S.v.alt*1e3,vv=S.v.v*1e3,eps=vv*vv/2-GM/r0;let span=eps<0?Math.min(-GM/eps,Re*6):Re*6;span=Math.max(span,r0*1.15);
   const sc=Math.min(w,h)/2/span*.92,cx=w/2,cy=h/2+(eps<0?0:0),P=(x,y)=>[cx+x*sc,cy-y*sc];
   const g=c.createRadialGradient(cx-Re*sc*.3,cy-Re*sc*.3,Re*sc*.1,cx,cy,Re*sc);g.addColorStop(0,K.pr);g.addColorStop(1,withAlpha(K.pr,.7));c.fillStyle=g;c.beginPath();c.arc(cx,cy,Re*sc,0,7);c.fill();
   label(c,'Earth',cx,cy,'#fff',14,'center',600);
   c.strokeStyle=K.cr;c.lineWidth=2.2;c.beginPath();S.trail.forEach(([x,y],i)=>{const [X,Y]=P(x,y);i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();
   const [sx,sy]=P(S.p[0],S.p[1]);
   if(S.state==='flying'){const sp=Math.hypot(...S.u),ux=S.u[0]/sp,uy=S.u[1]/sp;arrow(c,sx,sy,sx+ux*34,sy-uy*34,K.cr,3);const r=Math.hypot(...S.p);arrow(c,sx,sy,sx-S.p[0]/r*26,sy+S.p[1]/r*26,K.pr,3)}
   dot(c,sx,sy,6,K.ink);
   const msg=S.state==='crashed'?'Crashed into the ground':S.state==='escaped'?'Escaped Earth\'s gravity':eps>=0?'Fast enough to escape':'';if(msg)label(c,msg,16,22,K.cr,15,'left',700);
   label(c,'red arrow: velocity, blue arrow: gravity',16,h-14,K.muted,12);
  },
  readout(S){const r0=S.Re+S.v.alt*1e3,vc=Math.sqrt(S.GM/r0)/1e3,ve=vc*Math.SQRT2,r=Math.hypot(...S.p);return [['Circular speed here',fmt(vc,2)+' km/s'],['Escape speed here',fmt(ve,2)+' km/s'],['Current altitude',fmt(Math.max(0,(r-S.Re)/1e3),0)+' km'],['Flight time',fmt(S.tt/60,0)+' min']]},
  tip:'<b class="sim__tip-lead">Try this:</b> at 400 km, launch at the circular speed shown (about 7.7 km/s) for a neat circle, like the space station. Drop to 6 km/s and you crash. Push past the escape speed and you are gone for good.'
 }},
springs:{title:'Springs and oscillations',lead:'Pull a spring and let go: it swings back and forth in a smooth, regular rhythm. That rhythm shows up everywhere from clocks to atoms.',
 body:`<p>A spring pushes back harder the more you stretch it. That is <b>Hooke's law</b>:</p>
 <div class="eq">F = -k x<small class="eq__note">k = spring constant (N/m), x = stretch from rest. The minus sign means the force points back toward rest</small></div>
 <p>A force that always points back toward the middle and grows with distance creates <b>simple harmonic motion</b>: a smooth wave in time.</p>
 <div class="eq">x(t) = A cos(ω t) &nbsp;&nbsp; ω = √(k / m)</div>
 <div class="eq">T = 2π √(m / k)<small class="eq__note">the period: time for one full back-and-forth</small></div>
 <p>The period does not depend on how far you pull it (the amplitude A). A stiffer spring is faster, a heavier mass is slower. Energy sloshes between the spring (½ k x²) and the motion (½ m v²). Real systems have <b>damping</b>, like friction, that slowly drains that energy.</p>`,
 keys:['Spring force grows with stretch and points back to rest','The motion is a cosine wave in time','Period depends on mass and stiffness, not amplitude','Energy trades between spring and motion'],
 diagTitle:'One full cycle',
 diag:svgWrap('0 0 420 280',`
  <line x1="40" y1="140" x2="400" y2="140" stroke="var(--muted)" stroke-width="1.5"/>
  <line x1="40" y1="30" x2="40" y2="250" stroke="var(--muted)" stroke-width="1.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=72;i++){const x=40+i*4.6,y=140-90*Math.cos(i/72*2*Math.PI);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d})()}" fill="none" stroke="var(--cr)" stroke-width="3.5"/>
  <line x1="40" y1="264" x2="371" y2="264" stroke="var(--pr)" stroke-width="2" marker-end="url(#ah-pr)" marker-start="url(#ah-pr)"/><text x="206" y="256" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">period T</text>
  <line x1="388" y1="140" x2="388" y2="54" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><text class="diagram__label" x="380" y="44" text-anchor="end">amplitude A</text>
  <text x="52" y="40" class="diagram__label diagram__label--muted">max stretch, speed 0</text><text x="124" y="160" class="diagram__label diagram__label--muted">fastest</text><text x="206" y="210" text-anchor="middle" class="diagram__label diagram__label--muted">max squeeze</text>
  <text x="34" y="144" text-anchor="end" class="diagram__label diagram__label--muted">0</text>`),
 diagText:'<p>The red curve is the position of the mass over one period. At the peaks the spring is stretched most and the mass is momentarily stopped. Crossing zero it moves fastest. Then it overshoots to the other side and comes back. Every cycle takes the same time T.</p>',
 quiz:[
  {q:'A spring with k = 200 N/m is stretched 0.05 m. How hard does it pull back?',o:['10 N','4,000 N','250 N','0.00025 N'],a:0,why:'F = k x = 200 x 0.05 = 10 N.'},
  {q:'If you pull a mass on a spring twice as far before letting go, the period:',o:['Stays the same','Doubles','Halves','Increases by √2'],a:0,why:'T = 2π√(m/k) has no amplitude in it. It travels farther but also moves faster, so the timing is unchanged.'},
  {q:'You swap in a mass 4 times heavier on the same spring. The period becomes:',o:['2 times longer','4 times longer','Half as long','Unchanged'],a:0,why:'T goes as √m, and √4 = 2.'}],
 sim:{
  controls:[{id:'k',label:'Spring stiffness k',min:5,max:100,step:1,val:40,unit:'N/m'},{id:'m',label:'Mass',min:.5,max:5,step:.1,val:1,unit:'kg'},{id:'A',label:'Pull distance',min:.05,max:.4,step:.01,val:.25,unit:'m'},{id:'b',label:'Damping',min:0,max:.8,step:.02,val:.05,unit:'/s'}],
  buttons:[['play','Play'],['reset','Let go again']],
  setup(S){S.t=0;S.hist=[];S.running=!RM},
  reset(S){S.t=0;S.hist=[]},
  change(S){S.t=0;S.hist=[]},
  x(S,t){const {k,m,A,b}=S.v,w0=Math.sqrt(k/m),wd=Math.sqrt(Math.max(1e-6,w0*w0-b*b));return A*Math.exp(-b*t)*(Math.cos(wd*t)+b/wd*Math.sin(wd*t))},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v;
   if(S.running){S.t+=dt;S.hist.push([S.t,this.x(S,S.t)]);while(S.hist.length&&S.hist[0][0]<S.t-8)S.hist.shift()}
   const x=this.x(S,S.t),xp=(this.x(S,S.t+1e-3)-x)/1e-3;
   c.clearRect(0,0,w,h);
   const top=h*.08,mid=top+h*.17,wallX=20,rest=w*.5,ppm=(w*.36)/.45,bx=rest+x*ppm,bs=Math.min(64,30+v.m*7);
   c.fillStyle=K.ink;c.fillRect(wallX-8,top,8,h*.34);
   spring(c,wallX,mid,bx-bs/2,12,10+5*(1-v.k/100),K.ink,2.5);
   c.fillStyle=K.cr;c.beginPath();c.roundRect(bx-bs/2,mid-bs/2,bs,bs,6);c.fill();label(c,fmt(v.m,1)+' kg',bx,mid,'#fff',12,'center',600);
   line(c,rest,top-2,rest,top+h*.34,K.muted,1,[4,4]);label(c,'rest',rest,top+h*.34+10,K.muted,11,'center');
   line(c,0,mid+bs/2+2,w,mid+bs/2+2,K.line,3);
   const F=-v.k*x;if(Math.abs(F)>.2)arrow(c,bx,mid-bs/2-12,bx+F*4,mid-bs/2-12,K.pr,3);
   /* graph */
   const gx=40,gy=h*.52,gw=w-gx-100,gh=h*.4,M=mapper(gx,gy,gw,gh,S.t-8,S.t,-.45,.45);
   frameBox(c,gx,gy,gw,gh,'Position x over time','time','');line(c,gx,M.py(0),gx+gw,M.py(0),K.line,1,[4,4]);
   c.strokeStyle=K.cr;c.lineWidth=2.5;c.beginPath();S.hist.forEach(([t,xx],i)=>{const X=M.px(t),Y=M.py(xx);i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();dot(c,M.px(S.t),M.py(x),5,K.cr);
   label(c,'+0.4 m',gx-4,M.py(.4),K.muted,11,'right');label(c,'-0.4 m',gx-4,M.py(-.4),K.muted,11,'right');
   /* energy bars */
   const pe=.5*v.k*x*x,ke=.5*v.m*xp*xp,E0=.5*v.k*v.A*v.A,bxx=w-80,bb=gy+gh,bh=gh;
   [['PE',pe,K.pr],['KE',ke,K.cr]].forEach(([n,e,col],i)=>{const hh=e/E0*bh;c.fillStyle=col;c.fillRect(bxx+i*34,bb-hh,26,hh);label(c,n,bxx+i*34+13,bb+12,K.muted,12,'center')});
   c.strokeStyle=K.ink;c.lineWidth=1;c.strokeRect(bxx-4,bb-bh,64,bh);label(c,'Energy',bxx-4,gy-10,K.ink,13,'left',600);
  },
  readout(S){const {k,m}=S.v,T=2*Math.PI*Math.sqrt(m/k);return [['Period T',fmt(T,2)+' s'],['Frequency',fmt(1/T,2)+' Hz'],['ω',fmt(Math.sqrt(k/m),2)+' rad/s'],['Position now',fmt(this.x(S,S.t),2)+' m']]},
  tip:'<b class="sim__tip-lead">Try this:</b> change the pull distance and the period stays exactly the same. Quadruple the mass and the period doubles. Turn up damping to watch the swings die away while the energy bars shrink.'
 }}
};
PHYS.add('mech',L2);
}
