/* ---------- modern physics ---------- */
{
const wlColor=(nm,a=1)=>{if(nm<380||nm>750)return withAlpha(K.muted,a);let r=0,g=0,b=0;if(nm<440){r=-(nm-440)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=-(nm-510)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=-(nm-645)/65}else r=1;return `rgba(${Math.round(r*255)},${Math.round(g*255)},${Math.round(b*255)},${a})`};
const band=nm=>nm<380?'ultraviolet':nm>750?'infrared':nm<450?'violet':nm<495?'blue':nm<570?'green':nm<590?'yellow':nm<620?'orange':'red';
const M={
relativity:{title:'Special relativity',lead:'Everyone measures the same speed of light, however fast they move. To make that work, time and space themselves have to stretch.',
 body:`<p>Einstein built special relativity (1905) on two ideas: the laws of physics are the same for everyone moving at a steady speed, and <b>everyone measures light at c = 3.00 x 10⁸ m/s</b>, no matter how fast they or the light source move.</p>
 <p>The second idea forces something strange. A moving clock must run slow, as seen by someone it passes. That is <b>time dilation</b>:</p>
 <div class="eq">Δt = γ Δt<sub>0</sub> &nbsp;&nbsp; γ = 1 / √(1 - v²/c²)<small class="eq__note">Δt<sub>0</sub> = time on the moving clock (proper time). γ is always 1 or more</small></div>
 <p>Moving objects are also shorter along their direction of motion, by the same factor: <b>length contraction</b>, L = L<sub>0</sub> / γ.</p>
 <p>At everyday speeds γ is almost exactly 1, which is why nobody noticed for centuries. At 87% of light speed it is 2. GPS satellites have to correct for this or their positions would drift by kilometers a day.</p>
 <p>The famous result: mass is a form of energy, <b>E = m c²</b>. Nothing with mass can ever reach c, because γ, and the energy needed, would become infinite.</p>`,
 keys:['Light speed is the same for every observer','Moving clocks run slow by a factor γ','Moving objects shrink along their motion by γ','E = mc², and nothing with mass reaches c'],
 diagTitle:'The light clock',
 diag:svgWrap('0 0 420 260',`
  <text class="diagram__label" x="70" y="24" text-anchor="middle" font-weight="600">at rest</text>
  <line x1="40" y1="50" x2="100" y2="50" stroke="var(--ink)" stroke-width="4"/><line x1="40" y1="210" x2="100" y2="210" stroke="var(--ink)" stroke-width="4"/>
  <line x1="70" y1="208" x2="70" y2="54" stroke="var(--cr)" stroke-width="3" marker-end="url(#ah-cr)"/>
  <text class="diagram__label" x="270" y="24" text-anchor="middle" font-weight="600">moving right</text>
  ${[160,250,340].map((x,i)=>`<line x1="${x-30}" y1="50" x2="${x+30}" y2="50" stroke="var(--ink)" stroke-width="4" opacity="${.35+i*.3}"/><line x1="${x-30}" y1="210" x2="${x+30}" y2="210" stroke="var(--ink)" stroke-width="4" opacity="${.35+i*.3}"/>`).join('')}
  <path d="M160 208 L250 54 L338 208" fill="none" stroke="var(--cr)" stroke-width="3" marker-end="url(#ah-cr)"/>
  <text x="70" y="240" text-anchor="middle" class="diagram__label diagram__label--muted">short path</text><text x="250" y="240" text-anchor="middle" class="diagram__label diagram__label--accent">longer path, same light speed</text>`),
 diagText:'<p>A light clock ticks each time a pulse bounces between two mirrors. Seen moving past you, the pulse must travel a longer diagonal path. Light cannot go faster to make up for it, so each tick takes longer. The moving clock really does run slow, from your point of view.</p>',
 quiz:[
  {q:'What is γ for something moving at 0.8c?',o:['About 1.67','0.8','About 0.6','1.25'],a:0,why:'γ = 1 / √(1 - 0.8²) = 1 / √0.36 = 1 / 0.6 ≈ 1.67.'},
  {q:'A ship flies at 0.8c on a trip that takes 10 years by Earth clocks. How much does the crew age?',o:['6 years','10 years','16.7 years','8 years'],a:0,why:'The crew\'s clocks run slow by γ = 1.67: 10 / 1.67 = 6 years.'},
  {q:'Why can a spaceship never reach the speed of light?',o:['The energy needed grows without limit as it approaches c','Space is too crowded','Engines cannot burn that long','Light would push it backward'],a:0,why:'As v approaches c, γ goes to infinity, and so does the energy needed to go any faster.'}],
 sim:{
  controls:[{id:'b',label:'Speed (fraction of light speed)',min:0,max:.99,step:.01,val:.6,unit:'',fmt:v=>fmt(v,2)+' c'}],
  buttons:[['play','Play'],['reset','Reset counts']],aspect:.72,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.t=0;S.x=0},change(S){this.reset(S)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,b=S.v.b,g=1/Math.sqrt(1-b*b);if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const H=h*.42,top=h*.12,T0=1.2,cv=H/(T0/2);
   const clk=(x,ph,col,name,ticks)=>{line(c,x-26,top,x+26,top,K.ink,4);line(c,x-26,top+H,x+26,top+H,K.ink,4);const u=ph%1,y=u<.5?top+H-(u*2)*H:top+(u-.5)*2*H;dot(c,x,y,7,col);label(c,name,x,top-14,K.ink,13,'center',600);label(c,ticks+' ticks',x,top+H+18,K.muted,12,'center')};
   const rest=S.t/T0,mov=S.t/(T0*g);clk(w*.12,rest,K.cr,'clock at rest',Math.floor(rest));
   const span=w*.66,x0=w*.28,xm=x0+((S.t*b*cv)%span);
   if(b>0){const u=mov%1;c.strokeStyle=withAlpha(K.cr,.35);c.lineWidth=2;c.beginPath();const steps=40;for(let i=0;i<=steps;i++){const tt=Math.max(0,S.t-i*T0*g/steps*1.0),uu=(tt/(T0*g))%1,xx=x0+((tt*b*cv)%span),yy=uu<.5?top+H-uu*2*H:top+(uu-.5)*2*H;if(xx>xm)break;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
   clk(xm,mov,K.cr,'moving clock',Math.floor(mov));
   /* length contraction */
   const ly=h*.82,L0=w*.5;label(c,'A 100 m ship at this speed looks',16,ly-24,K.ink,13,'left',600);
   c.fillStyle=withAlpha(K.pr,.25);c.fillRect(16,ly-10,L0,20);c.fillStyle=K.pr;c.fillRect(16,ly-10,L0/g,20);label(c,fmt(100/g,1)+' m long',16+L0+10,ly,K.pr,13,'left',700);
  },
  readout(S){const b=S.v.b,g=1/Math.sqrt(1-b*b);return [['γ (gamma)',fmt(g,3)],['Moving clock rate',fmt(100/g,1)+'% of normal'],['1 year aboard =',fmt(g,2)+' years at home'],['Speed',fmt(b*3e5,0)+' km/s']]},
  tip:'<b class="sim__tip-lead">Try this:</b> at 0.6c, γ is exactly 1.25: the moving clock ticks 4 times for every 5 of the clock at rest. Push toward 0.99c and watch γ shoot up past 7 while the ship shrinks to a sliver.'
 }},
photoelectric:{title:'Photons and the photoelectric effect',lead:'Light knocks electrons out of metal, but only if each photon carries enough energy. Brightness cannot make up for the wrong color.',
 body:`<p>Shine light on a clean metal and electrons can fly off. Classical wave theory predicted that brighter light, of any color, should eventually do it. Experiments said no: below a certain frequency, nothing happens no matter how bright, and above it, electrons appear instantly even with dim light.</p>
 <p>Einstein's explanation (1905, his Nobel Prize) was that light comes in packets called <b>photons</b>, each with energy:</p>
 <div class="eq">E = h f = h c / λ<small class="eq__note">h = 6.63 x 10⁻³⁴ J·s (Planck's constant). Handy form: E in eV = 1240 / λ in nm</small></div>
 <p>One photon gives its energy to one electron. The electron needs a minimum, the <b>work function</b> φ, just to escape. Whatever is left becomes kinetic energy:</p>
 <div class="eq">KE<sub>max</sub> = h f - φ</div>
 <p>Brighter light means more photons, so more electrons, but not faster ones. Higher frequency means more energetic photons, so faster electrons. Solar panels and camera sensors run on this effect.</p>`,
 keys:['Light comes in photons with E = hf','One photon frees at most one electron','Below the threshold frequency, nothing happens','Brightness changes how many electrons, not their energy'],
 diagTitle:'Electron energy vs light frequency',
 diag:svgWrap('0 0 420 260',`
  <line x1="50" y1="220" x2="404" y2="220" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><line x1="50" y1="220" x2="50" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <text x="400" y="244" text-anchor="end" class="diagram__label diagram__label--muted">light frequency f</text><text x="56" y="30" class="diagram__label diagram__label--muted">electron KE</text>
  <line x1="50" y1="220" x2="160" y2="220" stroke="var(--muted)" stroke-width="5"/>
  <line x1="160" y1="220" x2="380" y2="60" stroke="var(--cr)" stroke-width="4"/>
  <line x1="160" y1="228" x2="160" y2="212" stroke="var(--ink)" stroke-width="2"/><text x="160" y="244" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">threshold</text>
  <text x="70" y="206" class="diagram__label diagram__label--muted">no electrons</text><text x="290" y="160" class="diagram__label diagram__label--accent">slope = h</text>`),
 diagText:'<p>Below the threshold frequency the line sits at zero: no electrons, however bright the light. Above it, electron energy climbs in a straight line. The slope is Planck\'s constant, the same for every metal. A metal with a bigger work function just shifts the line to the right.</p>',
 quiz:[
  {q:'What is the energy of a 620 nm photon?',o:['2.0 eV','0.5 eV','620 eV','1.24 eV'],a:0,why:'E = 1240 / λ = 1240 / 620 = 2.0 eV.'},
  {q:'A 4.0 eV photon hits sodium (work function 2.3 eV). What is the fastest electron\'s kinetic energy?',o:['1.7 eV','6.3 eV','4.0 eV','2.3 eV'],a:0,why:'KE_max = hf - φ = 4.0 - 2.3 = 1.7 eV.'},
  {q:'Very bright red light shines on a metal and no electrons come out. What would work?',o:['Switching to higher-frequency light, like ultraviolet','Making the red light even brighter','Shining it longer','Moving the light closer'],a:0,why:'Each red photon has too little energy. More of them does not help. Only higher-frequency photons can each free an electron.'}],
 sim:{
  controls:[{id:'lam',label:'Light wavelength',min:150,max:750,step:5,val:400,unit:'nm'},{id:'I',label:'Brightness',min:0,max:1,step:.05,val:.6,unit:'',fmt:v=>fmt(v*100,0)+'%'},{id:'met',label:'Metal',type:'seg',opts:[['2.28','Sodium 2.28 eV'],['4.3','Zinc 4.3 eV'],['4.7','Copper 4.7 eV']],val:'2.28'}],
  buttons:[['play','Play']],aspect:.7,
  setup(S){S.ph=[];S.el=[];S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v,E=1240/v.lam,phi=+v.met,KE=E-phi;if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const px=w*.42,top=h*.1,bot=h*.56;
   c.fillStyle=K.muted;c.fillRect(px,top,16,bot-top);label(c,'metal',px+8,bot+14,K.muted,12,'center');
   const lx=14,ly=top+10;c.fillStyle=wlColor(v.lam);c.beginPath();c.moveTo(lx,ly);c.lineTo(lx+40,ly-14);c.lineTo(lx+40,ly+14);c.closePath();c.fill();
   if(S.running&&Math.random()<v.I*dt*14)S.ph.push({x:lx+40,y:ly+Math.random()*10-5,ty:top+20+Math.random()*(bot-top-40)});
   const dx=px-lx-40;for(const p of S.ph){p.x+=dt*300;const f=(p.x-lx-40)/dx;p.yy=ly+(p.ty-ly)*f;}
   S.ph=S.ph.filter(p=>{if(p.x>=px){if(KE>0)S.el.push({x:px+18,y:p.yy,vx:60+Math.sqrt(KE)*110,vy:(Math.random()-.5)*60});return false}return true});
   for(const p of S.ph){c.strokeStyle=wlColor(v.lam);c.lineWidth=2;c.beginPath();for(let i=0;i<14;i++){const xx=p.x-i*2,yy=p.yy+Math.sin((xx)*.45)*4;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
   for(const e of S.el){e.x+=e.vx*dt;e.y+=e.vy*dt;dot(c,e.x,e.y,4,K.pr)}S.el=S.el.filter(e=>e.x<w+10);
   label(c,KE>0?'Electrons ejected':'No electrons: each photon is too weak',px+30,top+6,KE>0?K.pr:K.cr,14,'left',700);
   const gx=50,gy=h*.68,gw=w-80,gh=h*.24,Mp=mapper(gx,gy,gw,gh,0,2,0,6);frameBox(c,gx,gy,gw,gh,'Max electron energy vs frequency','f (x 10¹⁵ Hz)','');
   const f=3e8/(v.lam*1e-9)/1e15,f0=phi/4.136;plotFn(c,Mp,x=>Math.max(0,4.136*x-phi),0,2,K.cr,2.5,200);line(c,Mp.px(f0),gy,Mp.px(f0),gy+gh,K.muted,1,[4,4]);label(c,'threshold',Mp.px(f0)+4,gy+10,K.muted,11);
   if(f<=2)dot(c,Mp.px(f),Mp.py(Math.max(0,KE)),6,K.pr);for(const x of [0,.5,1,1.5,2])label(c,fmt(x,1),Mp.px(x),gy+gh+12,K.muted,11,'center');
  },
  readout(S){const v=S.v,E=1240/v.lam,phi=+v.met,KE=E-phi;return [['Photon energy',fmt(E,2)+' eV'],['Max electron KE',KE>0?fmt(KE,2)+' eV':'none'],['Threshold wavelength',fmt(1240/phi,0)+' nm'],['Light type',band(v.lam)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> pick zinc and use red or green light at full brightness: nothing. Slide into the ultraviolet below about 288 nm and electrons fly out right away, even at low brightness. Brightness only changes how many electrons, never how fast.'
 }},
atom:{title:'Models of the atom',lead:'Electrons in an atom can only have certain energies. Jumping between them gives off light of exact colors, a fingerprint for every element.',
 body:`<p>Rutherford (1911) fired alpha particles at gold foil and found that atoms are mostly empty space with a tiny, dense, positive <b>nucleus</b>. But a classical electron orbiting it should spiral in within a fraction of a second.</p>
 <p>Bohr (1913) proposed that electrons can only sit in certain allowed orbits, each with a fixed energy. For hydrogen:</p>
 <div class="eq">E<sub>n</sub> = -13.6 eV / n²<small class="eq__note">n = 1, 2, 3 ... The negative sign means the electron is bound. n = 1 is the ground state</small></div>
 <p>When an electron drops from a higher level to a lower one, it emits a photon carrying exactly the energy difference:</p>
 <div class="eq">h f = E<sub>upper</sub> - E<sub>lower</sub> &nbsp;&nbsp; λ = 1240 / ΔE (nm, with ΔE in eV)</div>
 <p>Drops to n = 1 make ultraviolet light (the <b>Lyman series</b>), drops to n = 2 make visible light (the <b>Balmer series</b>, including hydrogen's famous red line at 656 nm), and drops to n = 3 make infrared. Astronomers read these lines in starlight to learn what stars are made of.</p>
 <p>Bohr's picture is not the final word. Quantum mechanics replaces neat orbits with probability clouds, but the energy levels it predicts for hydrogen are the same.</p>`,
 keys:['Atoms have a tiny dense nucleus','Electrons occupy fixed energy levels, E = -13.6/n² eV for hydrogen','Jumping down emits a photon of exactly ΔE','Each element has its own line spectrum'],
 diagTitle:'Hydrogen energy levels',
 diag:svgWrap('0 0 420 290',`
  ${[1,2,3,4,5].map(n=>{const y=260-(13.6-13.6/(n*n))/13.6*220;return `<line x1="70" y1="${y.toFixed(1)}" x2="400" y2="${y.toFixed(1)}" stroke="var(--ink)" stroke-width="2"/><text x="62" y="${(y+5).toFixed(1)}" text-anchor="end" class="diagram__label diagram__label--muted">n=${n}</text>`}).join('')}
  ${[2,3,4].map((n,i)=>{const y=260-(13.6-13.6/(n*n))/13.6*220;return `<line x1="${100+i*28}" y1="${y.toFixed(1)}" x2="${100+i*28}" y2="256" stroke="var(--pr)" stroke-width="2.5" marker-end="url(#ah-pr)"/>`}).join('')}
  ${[3,4,5].map((n,i)=>{const y=260-(13.6-13.6/(n*n))/13.6*220,y2=260-(13.6-13.6/4)/13.6*220;return `<line x1="${250+i*30}" y1="${y.toFixed(1)}" x2="${250+i*30}" y2="${(y2-4).toFixed(1)}" stroke="var(--cr)" stroke-width="2.5" marker-end="url(#ah-cr)"/>`}).join('')}
  <text x="130" y="236" class="diagram__label diagram__label--primary" font-weight="600">Lyman: UV</text><text x="240" y="122" class="diagram__label diagram__label--accent" font-weight="600">Balmer: visible</text>
  <text x="70" y="28" class="diagram__label diagram__label--muted">levels crowd together near zero energy</text>`),
 diagText:'<p>The bottom line is the ground state, n = 1, at -13.6 eV. Higher levels crowd closer and closer together. Blue arrows end on n = 1 and are big jumps, giving ultraviolet light. Red arrows end on n = 2 and give the visible red, blue-green and violet lines of hydrogen.</p>',
 quiz:[
  {q:'What is the energy of hydrogen\'s n = 2 level?',o:['-3.4 eV','-6.8 eV','-13.6 eV','-27.2 eV'],a:0,why:'E₂ = -13.6 / 2² = -13.6 / 4 = -3.4 eV.'},
  {q:'An electron drops from n = 3 to n = 2 in hydrogen. What color light comes out?',o:['Red, about 656 nm','Ultraviolet, about 122 nm','Blue, about 486 nm','Infrared, about 1,875 nm'],a:0,why:'ΔE = 13.6 x (1/4 - 1/9) = 1.89 eV, and λ = 1240 / 1.89 ≈ 656 nm, which is red.'},
  {q:'Why do atoms give off only certain colors instead of a smooth rainbow?',o:['Electron energy levels are fixed, so only certain energy jumps are possible','Atoms filter out the other colors','The nucleus absorbs the rest','Light can only travel in certain colors'],a:0,why:'Each line matches one allowed jump between fixed levels, so only those photon energies appear.'}],
 sim:{
  controls:[{id:'hi',label:'Start level',min:2,max:6,step:1,val:3,unit:''},{id:'lo',label:'End level',min:1,max:5,step:1,val:2,unit:''}],
  buttons:[['jump','Make the jump'],['clear','Clear spectrum']],aspect:.72,
  setup(S){S.lines=[];S.anim=null;S.t=0},
  btn(S,id){if(id==='clear'){S.lines=[];return}const hi=S.v.hi,lo=Math.min(S.v.lo,hi-1);S.anim={hi,lo,t:0}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,hi=S.v.hi,lo=Math.min(S.v.lo,hi-1),dE=13.6*(1/(lo*lo)-1/(hi*hi)),lam=1240/dE;
   c.clearRect(0,0,w,h);const cx=w*.27,cy=h*.42,rs=Math.min(w*.25,h*.4)/36;
   for(let n=1;n<=6;n++){c.strokeStyle=withAlpha(K.ink,.25);c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,n*n*rs,0,7);c.stroke()}
   dot(c,cx,cy,6,K.cr);
   let en=hi,ang=(performance.now()/1000)%(2*Math.PI);if(S.anim){S.anim.t+=dt;const a=S.anim;if(a.t<.6)en=a.hi;else{en=a.lo;if(!a.done){a.done=true;S.lines.push(1240/(13.6*(1/(a.lo*a.lo)-1/(a.hi*a.hi))))}}
    if(a.t>.6&&a.t<2.2){const r0=a.lo*a.lo*rs,d=(a.t-.6)*w*.5,pl=1240/(13.6*(1/(a.lo*a.lo)-1/(a.hi*a.hi)));c.strokeStyle=wlColor(pl);c.lineWidth=3;c.beginPath();for(let i=0;i<30;i++){const xx=cx+r0+d-i*3;c.lineTo(xx,cy+Math.sin(xx*.3)*6)}c.stroke()}
    if(a.t>2.4)S.anim=null}
   const er=en*en*rs;dot(c,cx+er*Math.cos(ang),cy+er*Math.sin(ang),6,K.pr);
   /* level diagram */
   const lx=w*.58,lw=w*.38,ty=20,by=h*.72,Y=E=>ty+(E/-13.6)*(by-ty);
   for(let n=1;n<=6;n++){const E=-13.6/(n*n),y=Y(E);line(c,lx,y,lx+lw,y,n===hi||n===lo?K.ink:withAlpha(K.ink,.35),n===hi||n===lo?2.5:1.5);if(n<=4||n===6)label(c,'n='+n+'  '+fmt(E,2)+' eV',lx+lw,y-8,K.muted,11,'right')}
   arrow(c,lx+30,Y(-13.6/(hi*hi)),lx+30,Y(-13.6/(lo*lo)),wlColor(lam),3.5,10);
   /* spectrum strip */
   const sx=20,sw=w-40,sy=h*.86,X=nm=>sx+(nm-90)/(1900-90)*sw;
   c.fillStyle=K.ink;c.fillRect(sx,sy,sw,22);const g=c.createLinearGradient(X(380),0,X(750),0);for(let nm=380;nm<=750;nm+=20)g.addColorStop((nm-380)/370,wlColor(nm,.35));c.fillStyle=g;c.fillRect(X(380),sy,X(750)-X(380),22);
   for(const L of S.lines){c.fillStyle=wlColor(L);c.fillRect(X(L)-1.5,sy-4,3,30)}
   label(c,'UV',X(200),sy+34,K.muted,11,'center');label(c,'visible',X(565),sy+34,K.muted,11,'center');label(c,'infrared',X(1300),sy+34,K.muted,11,'center');
  },
  readout(S){const hi=S.v.hi,lo=Math.min(S.v.lo,hi-1),dE=13.6*(1/(lo*lo)-1/(hi*hi)),lam=1240/dE;return [['Jump','n='+hi+' to n='+lo],['Photon energy',fmt(dE,2)+' eV'],['Wavelength',fmt(lam,0)+' nm'],['Series / type',(lo===1?'Lyman':lo===2?'Balmer':lo===3?'Paschen':'Brackett+')+', '+band(lam)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> make every jump that ends on n = 2 (start at 3, 4, 5, 6). Those four lines are the visible spectrum of hydrogen: red, blue-green, blue and violet. Jumps to n = 1 land far out in the ultraviolet. If the end level is not below the start, the jump ends one level lower.'
 }},
nuclear:{title:'Nuclear physics',lead:'Some nuclei are unstable and break apart at random. One atom is unpredictable, but a crowd of them decays on a precise schedule.',
 body:`<p>A nucleus is packed with protons and neutrons, held together by the <b>strong nuclear force</b>, which beats the protons' electric repulsion at very short range. Atoms of the same element with different neutron counts are <b>isotopes</b>, like carbon-12 and carbon-14.</p>
 <p>Unstable nuclei decay in three main ways: <b>alpha</b> (a helium nucleus, 2 protons and 2 neutrons, stopped by paper), <b>beta</b> (a fast electron or positron, stopped by aluminum) and <b>gamma</b> (a high-energy photon, needs thick lead or concrete).</p>
 <p>You cannot predict when one nucleus will decay. But in a large sample, half of them decay in a fixed time called the <b>half-life</b>:</p>
 <div class="eq">N = N<sub>0</sub> (½)<sup>t / T½</sup></div>
 <p>Carbon-14 has a half-life of 5,730 years, which lets us date bones and wood. Iodine-131, used in medicine, lasts 8 days. Uranium-238 lasts 4.5 billion years.</p>
 <p>Nuclear reactions convert mass into energy through E = mc². <b>Fission</b> splits heavy nuclei (power plants). <b>Fusion</b> joins light ones (the Sun).</p>`,
 keys:['The strong force holds the nucleus together','Alpha, beta and gamma radiation differ in what stops them','Half-life: half the sample decays in each T½','Fission and fusion release energy from mass'],
 diagTitle:'Halving, again and again',
 diag:svgWrap('0 0 420 270',`
  <line x1="50" y1="230" x2="404" y2="230" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><line x1="50" y1="230" x2="50" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <path d="${(()=>{let d='';for(let i=0;i<=100;i++){const x=50+i*3.4,y=230-190*Math.pow(.5,i/20);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d})()}" fill="none" stroke="var(--cr)" stroke-width="3.5"/>
  ${[1,2,3,4].map(k=>{const x=50+k*68,y=230-190*Math.pow(.5,k);return `<line x1="${x}" y1="230" x2="${x}" y2="${y.toFixed(1)}" stroke="var(--pr)" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y.toFixed(1)}" r="4" fill="var(--pr)"/><text x="${x}" y="252" text-anchor="middle" class="diagram__label diagram__label--muted">${k} T½</text>`}).join('')}
  <text x="124" y="128" class="diagram__label diagram__label--primary">1/2</text><text x="192" y="174" class="diagram__label diagram__label--primary">1/4</text><text x="260" y="196" class="diagram__label diagram__label--primary">1/8</text><text x="326" y="206" class="diagram__label diagram__label--primary">1/16</text>
  <text x="58" y="34" class="diagram__label diagram__label--muted">atoms left</text>`),
 diagText:'<p>After one half-life, half the original atoms remain. After two, a quarter. After three, an eighth. The curve never quite reaches zero, it just keeps halving. This is exponential decay, the same shape as a capacitor discharging.</p>',
 quiz:[
  {q:'What fraction of a radioactive sample remains after 3 half-lives?',o:['1/8','1/3','1/6','1/9'],a:0,why:'(1/2)³ = 1/8.'},
  {q:'A bone has 25% of its original carbon-14 left (half-life 5,730 years). How old is it?',o:['About 11,460 years','About 5,730 years','About 22,920 years','About 1,433 years'],a:0,why:'25% is (1/2)², so 2 half-lives: 2 x 5,730 = 11,460 years.'},
  {q:'What is an alpha particle?',o:['A helium nucleus: 2 protons and 2 neutrons','A fast electron','A high-energy photon','A single neutron'],a:0,why:'Alpha particles are helium-4 nuclei. They are heavy and slow, so a sheet of paper stops them.'}],
 sim:{
  controls:[{id:'hl',label:'Half-life (in the animation)',min:1,max:8,step:.5,val:3,unit:'s'},{id:'iso',label:'Real isotope for the labels',type:'seg',opts:[['c14','Carbon-14'],['i131','Iodine-131'],['u238','Uranium-238']],val:'c14'}],
  buttons:[['play','Play'],['reset','New sample']],aspect:.72,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.n=400;S.alive=new Array(400).fill(1);S.flash=new Array(400).fill(0);S.t=0;S.hist=[[0,400]]},
  change(S,id){if(id==='hl')this.reset(S)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,T=S.v.hl;if(S.running&&S.n>0){S.t+=dt;const p=1-Math.pow(.5,dt/T);for(let i=0;i<400;i++)if(S.alive[i]&&Math.random()<p){S.alive[i]=0;S.flash[i]=1;S.n--}S.hist.push([S.t,S.n])}
   c.clearRect(0,0,w,h);const gw=Math.min(w*.45,h*.8),cs=gw/20,ox=16,oy=20;
   for(let i=0;i<400;i++){const x=ox+(i%20)*cs+cs/2,y=oy+Math.floor(i/20)*cs+cs/2;if(S.alive[i])dot(c,x,y,cs*.36,K.cr);else{dot(c,x,y,cs*.36,withAlpha(K.muted,.3));if(S.flash[i]>0){c.strokeStyle=withAlpha(K.gold,S.flash[i]);c.lineWidth=2;c.beginPath();c.arc(x,y,cs*.36+(1-S.flash[i])*8,0,7);c.stroke();S.flash[i]-=dt*2}}}
   label(c,'red: not yet decayed',ox,oy+gw+16,K.muted,12);
   const gx=ox+gw+50,gy=30,gww=w-gx-16,ghh=h-80,tm=Math.max(4*T,S.t),M=mapper(gx,gy,gww,ghh,0,tm,0,420);frameBox(c,gx,gy,gww,ghh,'Atoms left','time (s)','');
   plotFn(c,M,t=>400*Math.pow(.5,t/T),0,tm,withAlpha(K.pr,.7),2,200,[5,4]);
   c.strokeStyle=K.cr;c.lineWidth=2.5;c.beginPath();S.hist.forEach(([t,n],i)=>i?c.lineTo(M.px(t),M.py(n)):c.moveTo(M.px(t),M.py(n)));c.stroke();
   for(let k=1;k*T<=tm;k++){line(c,M.px(k*T),gy+ghh,M.px(k*T),gy+ghh-6,K.muted,1.5);if(k<=6)label(c,k+' T½',M.px(k*T),gy+ghh+12,K.muted,11,'center')}
   label(c,'dashed: the prediction',gx+gww,gy+12,K.pr,11,'right');
  },
  readout(S){const T=S.v.hl,hl=S.t/T,real={c14:[5730,'years'],i131:[8.02,'days'],u238:[4.47,'billion years']}[S.v.iso];return [['Atoms left',S.n+' of 400'],['Half-lives passed',fmt(hl,2)],['Predicted left',fmt(400*Math.pow(.5,hl),0)],['Real time for this isotope',fmt(hl*real[0],hl*real[0]<100?1:0)+' '+real[1]]]},
  tip:'<b class="sim__tip-lead">Try this:</b> watch the count after one half-life: close to 200, but never exactly, because each decay is random. Press New sample a few times to see the randomness, while the overall curve keeps matching the prediction.'
 }}
};
PHYS.add('modern',M);
}
