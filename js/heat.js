/* ---------- heat and thermodynamics ---------- */
{
const R=8.314;
const H={
heatcap:{title:'Temperature and heat',lead:'Temperature is how hot something is. Heat is energy on the move because of a temperature difference. They are not the same thing.',
 body:`<p><b>Temperature</b> measures the average kinetic energy of the jiggling molecules. Physics uses kelvin: K = °C + 273.15, and 0 K (absolute zero) is where that jiggling is as low as it can go.</p>
 <p><b>Heat</b> (Q) is energy that flows from hot to cold, measured in joules. How much the temperature rises depends on the mass and the material:</p>
 <div class="eq">Q = m c ΔT<small class="eq__note">c = specific heat. Water: 4,186 J/(kg·K), one of the highest of any common substance. Iron: about 450</small></div>
 <p>During a <b>phase change</b> (melting, boiling) the temperature stops rising even though heat keeps flowing in. That energy goes into breaking molecules apart instead of speeding them up. It is called <b>latent heat</b>:</p>
 <div class="eq">Q = m L<small class="eq__note">water melting: L<sub>f</sub> = 334,000 J/kg. Boiling: L<sub>v</sub> = 2,256,000 J/kg</small></div>
 <p>Boiling water takes more than five times the energy of heating it from 0 to 100 °C. This is also how refrigeration works: a refrigerant soaks up huge amounts of heat as it boils.</p>`,
 keys:['Temperature is average molecular energy; heat is energy flowing','Q = m c ΔT when temperature changes','Q = m L during melting or boiling, with no temperature change','Use kelvin in physics formulas'],
 diagTitle:'Heating curve of water',
 diag:svgWrap('0 0 420 280',`
  <line x1="40" y1="240" x2="404" y2="240" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><line x1="40" y1="240" x2="40" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <text x="400" y="264" text-anchor="end" class="diagram__label diagram__label--muted">heat added</text><text x="46" y="30" class="diagram__label diagram__label--muted">temperature</text>
  <path d="M40 220 L70 190 L130 190 L190 80 L360 80 L390 50" fill="none" stroke="var(--cr)" stroke-width="4"/>
  <text x="100" y="180" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">melting</text><text x="275" y="70" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">boiling</text>
  <text x="36" y="194" text-anchor="end" class="diagram__label diagram__label--muted">0°</text><text x="36" y="84" text-anchor="end" class="diagram__label diagram__label--muted">100°</text>
  <text x="60" y="230" class="diagram__label diagram__label--muted">ice</text><text x="168" y="148" class="diagram__label diagram__label--muted">water</text><text x="350" y="40" class="diagram__label diagram__label--muted">steam</text>
  <text x="275" y="110" text-anchor="middle" class="diagram__label diagram__label--muted">the longest flat part</text>`),
 diagText:'<p>The sloped parts are Q = m c ΔT: the temperature climbs. The flat parts are phase changes: heat goes in and the temperature holds still. The boiling plateau is by far the longest, because tearing liquid water apart into a gas takes a lot of energy.</p>',
 quiz:[
  {q:'How much heat does it take to warm 2 kg of water by 10 °C? (c = 4,186 J/(kg·K))',o:['83,720 J','8,372 J','41,860 J','20 J'],a:0,why:'Q = m c ΔT = 2 x 4,186 x 10 = 83,720 J.'},
  {q:'A pot of water sits at 100 °C on a hot stove and keeps boiling. Why does its temperature not rise?',o:['The heat is going into turning liquid into steam','The stove has stopped adding heat','Water cannot hold more energy','The thermometer is broken'],a:0,why:'During boiling, the added heat is latent heat. It breaks molecules free into steam instead of raising the temperature.'},
  {q:'What is 27 °C in kelvin?',o:['300 K','27 K','246 K','-246 K'],a:0,why:'K = °C + 273, so 27 + 273 = 300 K.'}],
 sim:{
  controls:[{id:'m',label:'Mass of ice',min:.1,max:2,step:.1,val:.5,unit:'kg'},{id:'P',label:'Heater power',min:200,max:3000,step:100,val:1500,unit:'W'}],
  buttons:[['play','Play'],['reset','Start over']],
  aspect:.66,
  setup(S){S.Q=0;S.running=!RM},
  reset(S){S.Q=0},change(S){S.Q=0},
  steps(m){const ci=2100,cw=4186,cs=2010,Lf=334000,Lv=2256000;return [[ci*m*20,-20,0,'ice warming'],[Lf*m,0,0,'melting'],[cw*m*100,0,100,'water warming'],[Lv*m,100,100,'boiling'],[cs*m*20,100,120,'steam warming']]},
  state(S){let q=S.Q;for(const [e,a,b,n] of this.steps(S.v.m)){if(q<=e)return{T:a+(b-a)*q/e,n,frac:q/e};q-=e}return{T:120,n:'steam warming',frac:1}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,st=this.steps(S.v.m),tot=st.reduce((s,x)=>s+x[0],0);
   if(S.running&&S.Q<tot)S.Q=Math.min(tot,S.Q+tot/22*dt);
   const s=this.state(S);c.clearRect(0,0,w,h);
   const gx=56,gy=24,gw=w-gx-150,gh=h-70,M=mapper(gx,gy,gw,gh,0,tot,-25,125);
   frameBox(c,gx,gy,gw,gh,'','heat added','');
   for(const T of [-20,0,50,100,120]){line(c,gx,M.py(T),gx+gw,M.py(T),K.line,1,[3,4]);label(c,T+' °C',gx-6,M.py(T),K.muted,11,'right')}
   let q0=0;const pts=[[0,-20]];for(const [e,a,b] of st){q0+=e;pts.push([q0,b])}
   c.strokeStyle=withAlpha(K.cr,.25);c.lineWidth=3;c.beginPath();pts.forEach(([q,T],i)=>i?c.lineTo(M.px(q),M.py(T)):c.moveTo(M.px(q),M.py(T)));c.stroke();
   c.strokeStyle=K.cr;c.lineWidth=4;c.beginPath();c.moveTo(M.px(0),M.py(-20));for(const [q,T] of pts){if(q>S.Q)break;c.lineTo(M.px(q),M.py(T))}c.lineTo(M.px(S.Q),M.py(s.T));c.stroke();dot(c,M.px(S.Q),M.py(s.T),6,K.cr);
   q0=0;for(const [e,a,b,n] of st){if(a===b)label(c,n,M.px(q0+e/2),M.py(a)-12,K.pr,12,'center',600);q0+=e}
   label(c,(S.Q/1000>=1000?fmt(S.Q/1e6,2)+' MJ':fmt(S.Q/1000,0)+' kJ')+' added',gx+gw,gy+gh+28,K.muted,12,'right');
   /* beaker */
   const bx=w-120,by=h*.25,bw=90,bh=h*.5;c.strokeStyle=K.ink;c.lineWidth=3;c.beginPath();c.moveTo(bx,by);c.lineTo(bx,by+bh);c.lineTo(bx+bw,by+bh);c.lineTo(bx+bw,by);c.stroke();
   const n=s.n,lvl=n==='steam warming'?0:n==='boiling'?bh*.55*(1-s.frac):bh*.55;
   if(n==='ice warming'||n==='melting'){c.fillStyle=withAlpha(K.pr,.25);c.fillRect(bx+3,by+bh-lvl*(n==='melting'?s.frac:0),bw-6,lvl*(n==='melting'?s.frac:0));const cubes=n==='melting'?Math.ceil(6*(1-s.frac)):6;for(let i=0;i<cubes;i++){c.fillStyle='rgba(220,236,255,.95)';c.strokeStyle=K.pr;c.lineWidth=1.5;const cx=bx+8+(i%3)*26,cy=by+bh-26-Math.floor(i/3)*24;c.fillRect(cx,cy,20,20);c.strokeRect(cx,cy,20,20)}}
   else{c.fillStyle=withAlpha(K.pr,.35);c.fillRect(bx+3,by+bh-lvl,bw-6,lvl);if(n!=='water warming'||s.T>85)for(let i=0;i<8;i++){const t=performance.now()/600+i;dot(c,bx+10+(i*11)%70,by+bh-((t*20)%Math.max(4,lvl)),2.5,'rgba(255,255,255,.9)')}}
   if(n==='boiling'||n==='steam warming'){c.strokeStyle=K.muted;c.lineWidth=2;for(let i=0;i<3;i++){const x=bx+20+i*25;c.beginPath();c.moveTo(x,by-6);c.quadraticCurveTo(x+10,by-22,x,by-38);c.stroke()}}
   c.fillStyle=K.cr;c.fillRect(bx-4,by+bh+4,bw+8,8);label(c,fmt(s.T,1)+' °C',bx+bw/2,by-50,K.ink,16,'center',700);label(c,n,bx+bw/2,by+bh+26,K.muted,12,'center');
  },
  readout(S){const s=this.state(S);return [['Temperature',fmt(s.T,1)+' °C'],['Happening now',s.n],['Heat added',fmt(S.Q/1000,0)+' kJ'],['Real heater time',fmt(S.Q/S.v.P/60,1)+' min']]},
  tip:'<b class="sim__tip-lead">Try this:</b> watch the two flat stretches where the temperature stalls. Then double the mass and note that the real heating time doubles. The boiling stretch alone is longer than everything before it put together.'
 }},
idealgas:{title:'The ideal gas',lead:'A gas is a crowd of molecules flying around and slamming into walls. Pressure is just the sum of all those tiny hits.',
 body:`<p>Gas molecules move fast, roughly 500 m/s in room air, and bounce off each other and the walls. Every bounce gives the wall a small push. Billions of pushes per second add up to <b>pressure</b> (force per area, in pascals).</p>
 <p>Pressure, volume and temperature are tied together by the <b>ideal gas law</b>:</p>
 <div class="eq">P V = n R T<small class="eq__note">n = moles of gas, R = 8.314 J/(mol·K), T in kelvin</small></div>
 <p>Three classic cases fall out of it:</p>
 <ul class="keys"><li class="keys__item"><b>Boyle:</b> squeeze it (smaller V) at constant T and pressure rises.</li><li class="keys__item"><b>Charles:</b> heat it at constant P and it expands.</li><li class="keys__item"><b>Gay-Lussac:</b> heat it in a rigid tank and pressure rises. This is why aerosol cans warn you about heat.</li></ul>
 <p>Temperature is molecular speed in disguise: the average kinetic energy of a molecule is (3/2) k T. Double the kelvin temperature and the average energy doubles.</p>`,
 keys:['Pressure comes from molecules hitting walls','P V = n R T, with T in kelvin','Smaller volume or higher temperature means more pressure','Temperature measures average molecular kinetic energy'],
 diagTitle:'Pressure and volume at two temperatures',
 diag:svgWrap('0 0 420 280',`
  <line x1="50" y1="240" x2="404" y2="240" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><line x1="50" y1="240" x2="50" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <text x="400" y="264" text-anchor="end" class="diagram__label diagram__label--muted">volume V</text><text x="56" y="30" class="diagram__label diagram__label--muted">pressure P</text>
  ${[[1600,'var(--pr)','300 K'],[3200,'var(--cr)','600 K']].map(([k,col,t])=>{let d='';for(let i=0;i<=60;i++){const V=20+i*5.5,P=k/V;d+=(i?'L':'M')+(50+V).toFixed(1)+' '+(240-P).toFixed(1)}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5"/><text class="diagram__label" x="${k>2000?250:250}" y="${k>2000?205-25:220}" fill="${col}" font-weight="600">${t}</text>`}).join('')}
  <text x="150" y="60" class="diagram__label diagram__label--muted">squeeze it: pressure climbs</text>`),
 diagText:'<p>Each curve is one temperature (an isotherm). Along a curve, halving the volume doubles the pressure. The hotter red curve sits higher: at the same volume, faster molecules hit the walls harder and more often.</p>',
 quiz:[
  {q:'A sealed rigid tank of gas is heated from 300 K to 600 K. What happens to the pressure?',o:['It doubles','It halves','It stays the same','It quadruples'],a:0,why:'With V and n fixed, P is proportional to T. Doubling the kelvin temperature doubles the pressure.'},
  {q:'At constant temperature, you squeeze a gas into half its volume. The pressure:',o:['Doubles','Halves','Stays the same','Rises by four times'],a:0,why:'Boyle\'s law: P V stays constant, so half the V means twice the P.'},
  {q:'Why must temperatures be in kelvin for P V = n R T?',o:['Kelvin starts at absolute zero, where molecular motion is lowest','Celsius is not an SI unit of anything','Kelvin numbers are smaller','It does not matter which scale'],a:0,why:'The law says P is proportional to T. That only works on a scale where zero truly means zero thermal energy.'}],
 sim:{
  controls:[{id:'T',label:'Temperature',min:100,max:600,step:10,val:300,unit:'K'},{id:'V',label:'Volume',min:2,max:10,step:.5,val:8,unit:'L'},{id:'N',label:'Amount of gas',min:20,max:150,step:5,val:60,unit:'dots',fmt:v=>fmt(v/100,2)+' mol'}],
  buttons:[['play','Play']],
  aspect:.66,
  setup(S){S.ps=[];S.hits=0;S.rate=0;S.acc=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{T,V,N}=S.v;
   const boxH=h*.72,top=h*.12,left=20,maxW=w*.62,bw=maxW*V/10,spd=Math.sqrt(T/300)*maxW*.35;
   while(S.ps.length<N){const a=Math.random()*7;const r=Math.sqrt(-2*Math.log(Math.random()+1e-9));S.ps.push({x:left+Math.random()*bw,y:top+Math.random()*boxH,a,r})}
   if(S.ps.length>N)S.ps.length=N;
   if(S.running){for(const p of S.ps){const s=spd*p.r*.75;p.x+=Math.cos(p.a)*s*dt;p.y+=Math.sin(p.a)*s*dt;
     if(p.x<left+3){p.x=left+3;p.a=Math.PI-p.a;S.hits++}if(p.x>left+bw-3){p.x=left+bw-3;p.a=Math.PI-p.a;S.hits++}if(p.y<top+3){p.y=top+3;p.a=-p.a;S.hits++}if(p.y>top+boxH-3){p.y=top+boxH-3;p.a=-p.a;S.hits++}}
    S.acc+=dt;if(S.acc>.5){S.rate=S.hits/S.acc;S.hits=0;S.acc=0}}
   c.clearRect(0,0,w,h);
   c.strokeStyle=K.ink;c.lineWidth=3;c.strokeRect(left,top,bw,boxH);c.fillStyle=K.muted;c.fillRect(left+bw,top-6,10,boxH+12);c.fillRect(left+bw+10,top+boxH/2-4,maxW-bw+40,8);label(c,'piston',left+bw+16,top-14,K.muted,12);
   const hot=withAlpha(K.cr,clamp((T-100)/500,0,1)),cold=K.pr;
   for(const p of S.ps)dot(c,p.x,p.y,3.5,T>350?K.cr:K.pr);
   const P=(N/100)*R*T/(V/1000)/1000,gx=w-90,gy=h*.5,gr=Math.min(60,w*.09);
   c.strokeStyle=K.ink;c.lineWidth=3;c.beginPath();c.arc(gx,gy,gr,Math.PI*.8,Math.PI*2.2);c.stroke();
   const fr=clamp(P/1500,0,1),an=Math.PI*.8+fr*Math.PI*1.4;arrow(c,gx,gy,gx+Math.cos(an)*gr*.85,gy+Math.sin(an)*gr*.85,K.cr,3,10);dot(c,gx,gy,5,K.ink);
   label(c,fmt(P,0)+' kPa',gx,gy+gr*.55,K.ink,14,'center',700);label(c,'pressure gauge',gx,gy-gr-14,K.muted,12,'center');
   label(c,'Wall hits per second: '+fmt(S.rate,0),left,h-12,K.muted,12);
  },
  readout(S){const {T,V,N}=S.v,P=(N/100)*R*T/(V/1000)/1000;return [['Pressure',fmt(P,0)+' kPa'],['Avg molecule speed (N₂)',fmt(Math.sqrt(3*R*T/.028),0)+' m/s'],['P x V',fmt(P*V,0)+' J'],['n R T',fmt((N/100)*R*T,0)+' J']]},
  tip:'<b class="sim__tip-lead">Try this:</b> slide the piston in to half the volume and the pressure doubles. Raise the temperature and the dots speed up and the wall hit count climbs. The last two readouts always match: that is P V = n R T.'
 }},
thermolaws:{title:'Laws of thermodynamics',lead:'Four short laws govern every engine, fridge, star and living cell. The first is about energy, the second is about direction.',
 body:`<p><b>Zeroth law:</b> if A is in thermal balance with B, and B with C, then A and C are too. It is why thermometers work.</p>
 <p><b>First law:</b> energy is conserved. The change in a gas's internal energy equals the heat put in minus the work it does:</p>
 <div class="eq">ΔU = Q - W<small class="eq__note">Q &gt; 0: heat added. W &gt; 0: the gas pushes outward and does work, W = area under the curve on a P-V graph</small></div>
 <p><b>Second law:</b> heat flows on its own only from hot to cold, and no engine can turn heat completely into work. Formally, the total <b>entropy</b> (a measure of disorder, or how spread out energy is) of an isolated system never decreases.</p>
 <p><b>Third law:</b> you can approach absolute zero but never reach it.</p>
 <p>Four standard processes show the first law in action: <b>isobaric</b> (constant pressure), <b>isochoric</b> (constant volume, so W = 0), <b>isothermal</b> (constant temperature, so ΔU = 0) and <b>adiabatic</b> (no heat in or out, so Q = 0).</p>`,
 keys:['ΔU = Q - W','Work by a gas is the area under its P-V path','Heat flows from hot to cold on its own, never the reverse','Entropy of an isolated system never goes down'],
 diagTitle:'Work is the area on a P-V diagram',
 diag:svgWrap('0 0 420 280',`
  <line x1="50" y1="240" x2="404" y2="240" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><line x1="50" y1="240" x2="50" y2="20" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <text x="400" y="264" text-anchor="end" class="diagram__label diagram__label--muted">volume V</text><text x="56" y="30" class="diagram__label diagram__label--muted">pressure P</text>
  <rect x="110" y="80" width="220" height="100" fill="var(--pr)" opacity=".2"/>
  <path d="M110 80 L330 80 L330 180 L110 180 Z" fill="none" stroke="var(--cr)" stroke-width="3.5"/>
  <line x1="200" y1="80" x2="240" y2="80" stroke="var(--cr)" stroke-width="3.5" marker-end="url(#ah-cr)"/><line x1="240" y1="180" x2="200" y2="180" stroke="var(--cr)" stroke-width="3.5" marker-end="url(#ah-cr)"/>
  <line x1="330" y1="120" x2="330" y2="140" stroke="var(--cr)" stroke-width="3.5" marker-end="url(#ah-cr)"/><line x1="110" y1="140" x2="110" y2="120" stroke="var(--cr)" stroke-width="3.5" marker-end="url(#ah-cr)"/>
  <text x="220" y="136" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">net work</text><text x="220" y="156" text-anchor="middle" class="diagram__label diagram__label--primary">= enclosed area</text>
  <text x="220" y="68" text-anchor="middle" class="diagram__label diagram__label--muted">expands at high P</text><text x="220" y="202" text-anchor="middle" class="diagram__label diagram__label--muted">compressed at low P</text>`),
 diagText:'<p>Going around this loop clockwise, the gas expands while the pressure is high (lots of work out) and is squeezed back while the pressure is low (less work in). The difference is the shaded area. Every engine runs a loop like this.</p>',
 quiz:[
  {q:'A gas absorbs 500 J of heat and does 200 J of work on its surroundings. What is its change in internal energy?',o:['+300 J','+700 J','-300 J','+200 J'],a:0,why:'ΔU = Q - W = 500 - 200 = +300 J.'},
  {q:'In an adiabatic process, which of these is zero?',o:['The heat Q','The work W','The change in internal energy','The pressure'],a:0,why:'Adiabatic means no heat crosses the boundary, so Q = 0 and ΔU = -W.'},
  {q:'Which statement is the second law of thermodynamics?',o:['Heat flows on its own only from hot to cold','Energy cannot be created or destroyed','Absolute zero can never be reached','Pressure times volume is constant'],a:0,why:'The second law is about direction. The energy statement is the first law, and the absolute zero statement is the third.'}],
 sim:{
  controls:[{id:'proc',label:'Process',type:'seg',opts:[['bar','Constant P'],['chor','Constant V'],['therm','Constant T'],['adi','No heat (adiabatic)']],val:'bar'},{id:'r',label:'End point (volume or temperature ratio)',min:.5,max:2,step:.05,val:1.6,unit:'',fmt:v=>fmt(v,2)+' x'}],
  buttons:[['reset','Run the process'],['play','Resume']],
  aspect:.7,
  setup(S){S.t=0;S.running=!RM},
  reset(S){S.t=0},change(S){S.t=0},tEnd:2,
  calc(v){const P0=100,V0=10,T0=300,r=v.r,g=5/3,n=P0*1e3*V0*1e-3/(R*T0);let Vf,Pf,W,Q,dU,path;
   if(v.proc==='bar'){Vf=V0*r;Pf=P0;W=P0*(Vf-V0);dU=1.5*W;Q=2.5*W;path=s=>[V0+(Vf-V0)*s,P0]}
   else if(v.proc==='chor'){Vf=V0;Pf=P0*r;W=0;dU=1.5*V0*(Pf-P0);Q=dU;path=s=>[V0,P0+(Pf-P0)*s]}
   else if(v.proc==='therm'){Vf=V0*r;Pf=P0/r;W=P0*V0*Math.log(r);dU=0;Q=W;path=s=>{const V=V0+(Vf-V0)*s;return [V,P0*V0/V]}}
   else{Vf=V0*r;Pf=P0*Math.pow(1/r,g);W=(P0*V0-Pf*Vf)/(g-1);Q=0;dU=-W;path=s=>{const V=V0+(Vf-V0)*s;return [V,P0*Math.pow(V0/V,g)]}}
   return{V0,P0,T0,Vf,Pf,W,Q,dU,Tf:T0*Pf*Vf/(P0*V0),path,n}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,d=this.calc(S.v);if(S.running){S.t=Math.min(2,S.t+dt);if(S.t>=2)S.running=false,S.syncBtns()}
   const s=S.t/2;c.clearRect(0,0,w,h);
   const gx=56,gy=24,gw=w*.62-56,gh=h-74,M=mapper(gx,gy,gw,gh,0,22,0,220);frameBox(c,gx,gy,gw,gh,'','V (L)','P (kPa)');
   for(const T of [150,300,450,600])plotFn(c,M,V=>d.P0*d.V0*T/300/V,3,22,withAlpha(K.muted,.35),1,100);
   for(const T of [150,300,450,600]){const V=21,P=d.P0*d.V0*T/300/V;if(P<215)label(c,T+' K',M.px(V),M.py(P)-8,K.muted,10,'right')}
   for(let V=0;V<=20;V+=5)label(c,String(V),M.px(V),gy+gh+12,K.muted,11,'center');for(let P=0;P<=200;P+=50)label(c,String(P),gx-6,M.py(P),K.muted,11,'right');
   c.fillStyle=withAlpha(d.W>=0?K.pr:K.cr,.2);c.beginPath();c.moveTo(M.px(d.V0),M.py(0));for(let i=0;i<=60;i++){const [V,P]=d.path(s*i/60);c.lineTo(M.px(V),M.py(P))}const [Ve]=d.path(s);c.lineTo(M.px(Ve),M.py(0));c.closePath();c.fill();
   c.strokeStyle=K.cr;c.lineWidth=3.5;c.beginPath();for(let i=0;i<=60;i++){const [V,P]=d.path(s*i/60);i?c.lineTo(M.px(V),M.py(P)):c.moveTo(M.px(V),M.py(P))}c.stroke();
   dot(c,M.px(d.V0),M.py(d.P0),5,K.ink);const [Vn,Pn]=d.path(s);dot(c,M.px(Vn),M.py(Pn),7,K.cr);
   /* energy bars */
   const bx=w*.66,bw=Math.min(46,(w-bx-20)/3-6),mid=h*.5,mx=Math.max(1200,Math.abs(d.Q),Math.abs(d.W),Math.abs(d.dU)),sc=(h*.36)/mx;
   label(c,'Energy (J)',bx,gy,K.ink,13,'left',600);line(c,bx-4,mid,w-10,mid,K.muted,1);
   [['Q in',d.Q*s,K.cr],['W out',d.W*s,K.pr],['ΔU',d.dU*s,K.gold]].forEach(([n,e,col],i)=>{const x=bx+i*(bw+10),hh=e*sc;c.fillStyle=col;c.fillRect(x,Math.min(mid,mid-hh),bw,Math.abs(hh));label(c,n,x+bw/2,h-30,K.ink,12,'center',600);label(c,fmt(e,0),x+bw/2,h-14,K.muted,11,'center')});
  },
  readout(S){const d=this.calc(S.v),s=S.t/2;return [['Heat in Q',fmt(d.Q*s,0)+' J'],['Work out W',fmt(d.W*s,0)+' J'],['ΔU = Q - W',fmt(d.dU*s,0)+' J'],['Final temperature',fmt(d.Tf,0)+' K']]},
  tip:'<b class="sim__tip-lead">Try this:</b> run each process with the end point at 1.6. Constant T has ΔU = 0, so all the heat comes out as work. Adiabatic has no heat at all, so the work comes out of the gas\'s own energy and it cools down. Set the end point below 1 to compress instead.'
 }},
engines:{title:'Engines and refrigerators',lead:'An engine moves heat from hot to cold and skims off work along the way. A refrigerator spends work to push heat the other way.',
 body:`<p>A <b>heat engine</b> takes heat Q<sub>h</sub> from a hot source, turns part of it into work W, and dumps the rest Q<sub>c</sub> into a cold sink. Its efficiency is the fraction that becomes work:</p>
 <div class="eq">e = W / Q<sub>h</sub> = 1 - Q<sub>c</sub> / Q<sub>h</sub></div>
 <p>The second law sets a hard ceiling. No engine running between T<sub>h</sub> and T<sub>c</sub> can beat the ideal <b>Carnot engine</b>:</p>
 <div class="eq">e<sub>max</sub> = 1 - T<sub>c</sub> / T<sub>h</sub><small class="eq__note">temperatures in kelvin. A car engine reaches about 25 to 35%, a big power plant about 40%</small></div>
 <p>A <b>refrigerator</b> or heat pump runs the cycle backward. It uses work W to pull heat Q<sub>c</sub> out of the cold space and dumps Q<sub>c</sub> + W outside. Its <b>coefficient of performance</b> can be greater than 1:</p>
 <div class="eq">COP = Q<sub>c</sub> / W &nbsp;&nbsp; COP<sub>max</sub> = T<sub>c</sub> / (T<sub>h</sub> - T<sub>c</sub>)</div>
 <p>Real refrigeration uses the vapor-compression loop in the diagram: the refrigerant boils in the evaporator (soaking up heat), is compressed, condenses in the condenser (dumping heat) and drops in pressure through the expansion valve.</p>`,
 keys:['Engines turn some heat into work and must dump the rest','Carnot limit: e = 1 - Tc/Th','Fridges spend work to move heat from cold to hot','A bigger temperature gap means better engines but harder refrigeration'],
 diagTitle:'The vapor-compression refrigeration loop',
 diag:svgWrap('0 0 420 300',`
  <rect x="100" y="30" width="220" height="44" rx="8" fill="var(--cr)" opacity=".85"/><text class="diagram__label" x="210" y="57" text-anchor="middle" style="fill:#fff" font-weight="600">Condenser: heat out</text>
  <rect x="100" y="226" width="220" height="44" rx="8" fill="var(--pr)" opacity=".85"/><text class="diagram__label" x="210" y="253" text-anchor="middle" style="fill:#fff" font-weight="600">Evaporator: heat in</text>
  <circle cx="350" cy="150" r="30" fill="var(--gold)" opacity=".9"/><text class="diagram__label" x="350" y="155" text-anchor="middle" font-weight="600">C</text><text x="350" y="200" text-anchor="middle" class="diagram__label diagram__label--muted">compressor</text>
  <rect x="56" y="134" width="28" height="32" fill="var(--ink)"/><text x="70" y="200" text-anchor="middle" class="diagram__label diagram__label--muted">valve</text>
  <path d="M320 248 L350 248 L350 182" fill="none" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah-ink)"/>
  <path d="M350 120 L350 52 L322 52" fill="none" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah-ink)"/>
  <path d="M100 52 L70 52 L70 132" fill="none" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah-ink)"/>
  <path d="M70 168 L70 248 L98 248" fill="none" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah-ink)"/>
  <text x="210" y="110" text-anchor="middle" class="diagram__label diagram__label--muted">hot, high-pressure side on top</text>
  <text x="210" y="196" text-anchor="middle" class="diagram__label diagram__label--muted">cold, low-pressure side below</text>
  <text x="210" y="292" text-anchor="middle" class="diagram__label diagram__label--primary">refrigerant boils here and absorbs heat</text>`),
 diagText:'<p>Follow the arrows. Low-pressure refrigerant boils in the evaporator and absorbs heat from the cold space. The compressor squeezes the vapor, making it hot. In the condenser it gives that heat away and turns back to liquid. The expansion valve drops the pressure so it can boil again. The compressor\'s work is the W in the COP formula.</p>',
 quiz:[
  {q:'What is the maximum efficiency of an engine running between 600 K and 300 K?',o:['50%','100%','200%','33%'],a:0,why:'e_max = 1 - Tc/Th = 1 - 300/600 = 0.5, or 50%.'},
  {q:'Why can no heat engine be 100% efficient?',o:['The second law requires some heat to be dumped to a colder place','Friction can never be fully removed','Engines are not built well enough yet','The first law forbids it'],a:0,why:'Even a perfect frictionless engine must reject heat to a cold sink. Only an impossible cold sink at 0 K would allow 100%.'},
  {q:'An ideal refrigerator keeps its inside at 250 K in a 300 K room. What is its maximum COP?',o:['5','0.83','1.2','6'],a:0,why:'COP_max = Tc / (Th - Tc) = 250 / (300 - 250) = 250 / 50 = 5.'}],
 sim:{
  controls:[{id:'mode',label:'Machine',type:'seg',opts:[['eng','Heat engine'],['fr','Refrigerator']],val:'eng'},{id:'Th',label:'Hot side temperature',min:300,max:1000,step:10,val:600,unit:'K'},{id:'Tc',label:'Cold side temperature',min:200,max:350,step:5,val:300,unit:'K'}],
  buttons:[['play','Play']],
  aspect:.72,
  setup(S){S.t=0;S.running=!RM},
  calc(v){const Th=Math.max(v.Th,v.Tc+10),Tc=v.Tc;if(v.mode==='eng'){const e=1-Tc/Th,Qh=1000,W=Qh*e;return{Th,Tc,e,Qh,W,Qc:Qh-W}}const cop=Tc/(Th-Tc),Qc=1000,W=Qc/cop;return{Th,Tc,cop,Qc,W,Qh:Qc+W}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,d=this.calc(S.v),eng=S.v.mode==='eng';if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const cx=w*.42,bw=Math.min(260,w*.6),rh=h*.15;
   c.fillStyle=K.cr;c.beginPath();c.roundRect(cx-bw/2,10,bw,rh,10);c.fill();label(c,'Hot side '+fmt(d.Th,0)+' K',cx,10+rh/2,'#fff',15,'center',700);
   c.fillStyle=K.pr;c.beginPath();c.roundRect(cx-bw/2,h-10-rh,bw,rh,10);c.fill();label(c,'Cold side '+fmt(d.Tc,0)+' K',cx,h-10-rh/2,'#fff',15,'center',700);
   const my=h/2,r=Math.min(50,h*.12);c.fillStyle=K.gold;c.beginPath();c.arc(cx,my,r,0,7);c.fill();label(c,eng?'Engine':'Fridge',cx,my,K.ink,14,'center',700);
   const sc=Math.min(48,w*.07)/1000*1.0,mx=Math.max(d.Qh,1000);const wQh=Math.max(3,d.Qh/mx*40),wQc=Math.max(3,d.Qc/mx*40),wW=Math.max(3,d.W/mx*40);
   const flow=(x1,y1,x2,y2,wd,col,dir,txt,tx,ty,al)=>{c.strokeStyle=withAlpha(col,.35);c.lineWidth=wd;c.lineCap='butt';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    const n=Math.max(2,Math.round(wd/6)),L=Math.hypot(x2-x1,y2-y1);for(let i=0;i<n*3;i++){let u=((S.t*.6+i/(n*3))%1);if(dir<0)u=1-u;const off=((i%n)-(n-1)/2)*(wd/n)*.8,nx=-(y2-y1)/L,ny=(x2-x1)/L;dot(c,x1+(x2-x1)*u+nx*off,y1+(y2-y1)*u+ny*off,2.6,col)}
    label(c,txt,tx,ty,col,13,al||'left',700)};
   if(eng){flow(cx,10+rh,cx,my-r,wQh,K.cr,1,'Qh = '+fmt(d.Qh,0)+' J',cx+wQh/2+8,(10+rh+my-r)/2);flow(cx,my+r,cx,h-10-rh,wQc,K.pr,1,'Qc = '+fmt(d.Qc,0)+' J',cx+wQc/2+8,(my+r+h-10-rh)/2);flow(cx+r,my,w-20,my,wW,K.gold,1,'W = '+fmt(d.W,0)+' J',w-20,my-wW/2-12,'right')}
   else{flow(cx,h-10-rh,cx,my+r,wQc,K.pr,1,'Qc = '+fmt(d.Qc,0)+' J pulled out',cx+wQc/2+8,(my+r+h-10-rh)/2);flow(cx,my-r,cx,10+rh,wQh,K.cr,1,'Qh = '+fmt(d.Qh,0)+' J dumped',cx+wQh/2+8,(10+rh+my-r)/2);flow(w-20,my,cx+r,my,wW,K.gold,1,'W = '+fmt(d.W,0)+' J in',w-20,my-wW/2-12,'right')}
   label(c,eng?'Efficiency '+fmt(d.e*100,1)+'%':'COP '+fmt(d.cop,2),16,my,K.ink,16,'left',700);
  },
  readout(S){const d=this.calc(S.v);return S.v.mode==='eng'?[['Max efficiency',fmt(d.e*100,1)+'%'],['Work per 1000 J in',fmt(d.W,0)+' J'],['Heat dumped',fmt(d.Qc,0)+' J'],['Gap',fmt(d.Th-d.Tc,0)+' K']]:[['Max COP',fmt(d.cop,2)],['Work to remove 1000 J',fmt(d.W,0)+' J'],['Heat dumped outside',fmt(d.Qh,0)+' J'],['Gap',fmt(d.Th-d.Tc,0)+' K']]},
  tip:'<b class="sim__tip-lead">Try this:</b> as an engine, widen the temperature gap and the work arrow gets fatter. Switch to refrigerator: now a bigger gap makes the compressor work harder. Set the cold side to 255 K (a freezer at about 0 °F) and the hot side to 310 K for a real-world fridge.'
 }}
};
PHYS.add('heat',H);
}
