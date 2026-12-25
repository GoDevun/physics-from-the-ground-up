/* ---------- quantum physics, part 1 ---------- */
const CX={add:(a,b)=>[a[0]+b[0],a[1]+b[1]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],mul:(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div:(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},exp:a=>{const e=Math.exp(a[0]);return[e*Math.cos(a[1]),e*Math.sin(a[1])]},sqrt:a=>{const r=Math.hypot(a[0],a[1]),t=Math.atan2(a[1],a[0])/2,s=Math.sqrt(r);return[s*Math.cos(t),s*Math.sin(t)]},abs2:a=>a[0]*a[0]+a[1]*a[1],sc:(a,s)=>[a[0]*s,a[1]*s]};
{
const Q1={
duality:{title:'Wave-particle duality',lead:'Fire electrons one at a time at two slits. Each lands as a single dot, yet together the dots build an interference pattern. Each electron went through both slits.',
 body:`<p>Light acts like a wave in interference and like a particle (photon) in the photoelectric effect. In 1924 de Broglie proposed that matter works the same way: every moving object has a wavelength.</p>
 <div class="eq">λ = h / p = h / (m v)<small class="eq__note">h = 6.63 x 10⁻³⁴ J·s. For an electron at 10⁶ m/s, λ is about 0.73 nm, the size of atoms</small></div>
 <p>The double-slit experiment with electrons shows it directly. Each electron hits the screen at one spot, like a particle. But where it can land follows an interference pattern, like a wave that passed through both slits. The pattern appears even when electrons are sent one at a time.</p>
 <p>Now put a detector at the slits to see which one each electron uses. The interference vanishes and you get two plain bands. Measuring the path forces the electron to behave like a particle.</p>
 <p>A baseball also has a wavelength, but at about 10⁻³⁴ m it is far too small to ever notice. Quantum effects matter only when wavelengths are comparable to the things around them.</p>`,
 keys:['Everything has a wavelength λ = h / p','Particles land at single points','Where they land follows a wave pattern','Watching which slit destroys the interference'],
 diagTitle:'Dots that add up to stripes',
 diag:svgWrap('0 0 420 260',`
  ${[['10 electrons',10,40],['200 electrons',200,150],['5,000 electrons',2000,260]].map(([t,n,x])=>{let s=`<rect x="${x}" y="40" width="100" height="180" fill="var(--ink)" rx="4"/><text x="${x+50}" y="30" text-anchor="middle" class="diagram__label diagram__label--muted">${t}</text>`;let seed=n*7+3;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};let k=0;while(k<Math.min(n,700)){const y=rnd()*180,I=Math.cos(Math.PI*(y-90)/22)**2*Math.exp(-(((y-90)/70)**2));if(rnd()<I){s+=`<circle cx="${(x+8+rnd()*84).toFixed(1)}" cy="${(40+y).toFixed(1)}" r="1.3" fill="var(--gold)"/>`;k++}}return s}).join('')}
  <text x="210" y="248" text-anchor="middle" class="diagram__label diagram__label--muted">the stripes only show up after many hits</text>`),
 diagText:'<p>A few electrons look like random dots. A few hundred start to bunch into bands. Thousands make clear interference stripes. No single electron shows the pattern, but every one of them followed it.</p>',
 quiz:[
  {q:'What is the de Broglie wavelength of an electron (mass 9.11 x 10⁻³¹ kg) moving at 10⁶ m/s?',o:['About 0.73 nm','About 7.3 m','About 730 nm','About 0.0073 nm'],a:0,why:'λ = h / (m v) = 6.63 x 10⁻³⁴ / (9.11 x 10⁻³¹ x 10⁶) ≈ 7.3 x 10⁻¹⁰ m = 0.73 nm.'},
  {q:'What happens to the pattern if you detect which slit each electron goes through?',o:['The interference stripes disappear','The stripes get brighter','The electrons stop arriving','Nothing changes'],a:0,why:'Measuring the path removes the wave overlap between the two routes, leaving just two bands.'},
  {q:'Why do we never see a thrown baseball diffract?',o:['Its wavelength is unimaginably small because its momentum is large','Baseballs are not made of atoms','Air stops the wave','Only charged objects have wavelengths'],a:0,why:'λ = h / p. A baseball\'s huge momentum gives a wavelength around 10⁻³⁴ m, far too small to matter.'}],
 sim:{
  controls:[{id:'rate',label:'Electrons per second',min:5,max:400,step:5,val:60,unit:''},{id:'watch',label:'Detector at the slits',type:'seg',opts:[['off','Off: not watching'],['on','On: watching which slit']],val:'off'}],
  buttons:[['play','Play'],['reset','Clear screen']],aspect:.72,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.hits=[];S.bins=new Array(60).fill(0);S.fly=[]},change(S){this.reset(S)},
  I(v,u){const env=Math.exp(-((u/.55)**2));if(v.watch==='on')return .5*(Math.exp(-(((u-.14)/.33)**2))+Math.exp(-(((u+.14)/.33)**2)));return Math.cos(Math.PI*u/.16)**2*env},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v;
   if(S.running){let n=v.rate*dt;while(n>0){if(Math.random()<n){let u;for(let k=0;k<50;k++){const t=Math.random()*2-1;if(Math.random()<this.I(v,t)){u=t;break}}if(u!=null)S.fly.push({x:0,u,slit:v.watch==='on'?(u>0?1:-1):0})}n-=1}}
   c.clearRect(0,0,w,h);const sx=w*.68,bx=w*.3,cy=h*.42,sh=h*.8,gun=24;
   c.fillStyle=K.ink;c.fillRect(6,cy-10,gun,20);
   const sd=h*.07;c.fillStyle=K.muted;c.fillRect(bx-4,cy-sh/2,8,sh/2-sd-6);c.fillRect(bx-4,cy-sd+6,8,2*sd-12);c.fillRect(bx-4,cy+sd+6,8,sh/2-sd-6);
   if(v.watch==='on'){c.fillStyle=K.cr;c.beginPath();c.arc(bx-18,cy-sd,6,0,7);c.arc(bx-18,cy+sd,6,0,7);c.fill();label(c,'detectors',bx-26,cy-sd-16,K.cr,11,'center',600)}
   for(const f of S.fly){f.x+=dt*2.5;const ty=cy+f.u*sh/2;let x,y;if(f.x<1){x=gun+6+(bx-gun-6)*f.x;y=cy}else{const g=(f.x-1)/1.3;x=bx+(sx-bx)*g;y=cy+(ty-cy)*g}if(f.x<1||v.watch==='on'||true)dot(c,x,y,2.5,K.pr)}
   S.fly=S.fly.filter(f=>{if(f.x>=2.3){S.hits.push(f.u);if(S.hits.length>6000)S.hits.shift();const b=clamp(Math.floor((f.u+1)/2*60),0,59);S.bins[b]++;return false}return true});
   c.fillStyle=K.ink;c.fillRect(sx,cy-sh/2,26,sh);for(const u of S.hits){c.fillStyle=K.gold;c.fillRect(sx+3+((u*9973)%1+1)%1*20,cy+u*sh/2,1.6,1.6)}
   const mx=Math.max(1,...S.bins),hx=sx+34,hw=w-hx-8;for(let i=0;i<60;i++){const L=S.bins[i]/mx*hw;c.fillStyle=withAlpha(K.pr,.8);c.fillRect(hx,cy-sh/2+i*sh/60,L,sh/60-1)}
   label(c,S.hits.length+' electrons have landed',12,h-12,K.muted,12);
  },
  readout(S){return [['Electrons landed',String(S.hits.length)],['Pattern',S.v.watch==='on'?'two bands':'interference stripes'],['Electron speed','about 10⁶ m/s'],['Wavelength','about 0.73 nm']]},
  tip:'<b class="sim__tip-lead">Try this:</b> start at a low rate and watch single dots land at random. Turn the rate up and stripes appear. Then switch the detector on: the stripes wash out into two plain bands, because now each electron goes through only one slit.'
 }},
schrodinger:{title:'The Schrödinger equation',lead:'In quantum mechanics a particle is described by a wave function. The Schrödinger equation tells that wave how to move.',
 body:`<p>Every quantum object is described by a <b>wave function</b> ψ (psi). It is a complex number at each point in space, with a size and a phase.</p>
 <p><b>Born's rule</b> gives it meaning: |ψ|² is the <b>probability density</b> of finding the particle there. ψ itself cannot be measured, only |ψ|² through many repeated measurements. The total probability must add up to 1.</p>
 <p>How ψ changes in time is set by the <b>Schrödinger equation</b>, quantum mechanics' version of F = ma:</p>
 <div class="eq">iħ ∂ψ/∂t = -(ħ²/2m) ∂²ψ/∂x² + V ψ<small class="eq__note">ħ = h/2π. The first term on the right is kinetic energy, the second is potential energy</small></div>
 <p>A particle with a fairly definite position is a <b>wave packet</b>, a bump made of many wavelengths added together. As it travels it spreads out. That spreading is the <b>uncertainty principle</b> at work: Δx Δp ≥ ħ/2. Squeeze the position and the momentum spread grows, so the packet spreads faster.</p>
 <p>States with a definite energy, called <b>stationary states</b>, have a |ψ|² that never changes in time. Those are the energy levels of atoms.</p>`,
 keys:['ψ describes the particle; |ψ|² is the probability density','The Schrödinger equation evolves ψ in time','Wave packets spread as they move','Δx Δp ≥ ħ/2: you cannot pin down both'],
 diagTitle:'A wave packet and its probability',
 diag:svgWrap('0 0 420 260',`
  <line x1="20" y1="130" x2="400" y2="130" stroke="var(--muted)" stroke-width="1.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=200;i++){const x=20+i*1.9,u=(x-210)/50;d+=(i?'L':'M')+x.toFixed(1)+' '+(130-90*Math.exp(-u*u)*Math.cos(u*7)).toFixed(1)}return d})()}" fill="none" stroke="var(--pr)" stroke-width="2.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=200;i++){const x=20+i*1.9,u=(x-210)/50;d+=(i?'L':'M')+x.toFixed(1)+' '+(130-95*Math.exp(-2*u*u)).toFixed(1)}return d})()}" fill="var(--cr)" fill-opacity=".15" stroke="var(--cr)" stroke-width="3"/>
  <text x="268" y="60" class="diagram__label diagram__label--accent" font-weight="600">|ψ|²: probability</text><text x="20" y="226" class="diagram__label diagram__label--primary" font-weight="600">wavy line: real part of ψ</text>
  <text x="210" y="252" text-anchor="middle" class="diagram__label diagram__label--muted">most likely to be found near the middle</text>`),
 diagText:'<p>The blue wave is the real part of ψ, wiggling at the particle\'s wavelength. The red hump is |ψ|². It is tallest where the particle is most likely to be found. Measure the position many times and the results pile up in this shape.</p>',
 quiz:[
  {q:'What does |ψ|² represent?',o:['The probability density of finding the particle at each point','The particle\'s energy','The particle\'s exact position','The particle\'s charge'],a:0,why:'Born\'s rule: |ψ|² gives the probability per unit length (or volume) of finding the particle there.'},
  {q:'You start with a narrower wave packet. Compared with a wide one, it:',o:['Spreads out faster','Spreads out slower','Never spreads','Moves backward'],a:0,why:'A narrow packet has a large spread in momentum (uncertainty principle), so its parts move apart quickly.'},
  {q:'What must the total probability (the area under |ψ|²) always equal?',o:['1','0','The particle\'s mass','ħ'],a:0,why:'The particle is certainly somewhere, so all the probability together adds to 1. This is called normalization.'}],
 sim:{
  controls:[{id:'k',label:'Momentum (how fast it moves)',min:.5,max:4,step:.1,val:2,unit:'',fmt:v=>fmt(v,1)},{id:'s',label:'Starting width',min:.4,max:3,step:.1,val:1,unit:'',fmt:v=>fmt(v,1)},{id:'show',label:'Show',type:'seg',opts:[['both','ψ and |ψ|²'],['prob','Only |ψ|²']],val:'both'}],
  buttons:[['play','Play'],['reset','Restart']],aspect:.62,
  setup(S){S.t=0;S.running=!RM},reset(S){S.t=0},change(S){S.t=0},
  psi(x,t,k,s){const a=[1,t/(2*s*s)],pre=CX.sc(CX.div([1,0],CX.sqrt(a)),Math.pow(2*Math.PI*s*s,-.25)),x0=-12,d=x-x0-k*t;const ex=CX.add(CX.div([-(d*d)/(4*s*s),0],a),[0,k*(x-x0)-k*k*t/2]);return CX.mul(pre,CX.exp(ex))},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{k,s}=S.v;if(S.running)S.t+=dt*2.2;if(-12+k*S.t>22)S.t=0;
   c.clearRect(0,0,w,h);const M=mapper(16,20,w-32,h-60,-18,24,-.8,.8),Mp=mapper(16,20,w-32,h-60,-18,24,-.8*.6,.8*.6);
   line(c,16,M.py(0),w-16,M.py(0),K.line,1.5);
   const n=Math.round(w*.9),xs=[],re=[],im=[],pr=[];for(let i=0;i<=n;i++){const x=-18+42*i/n,p=this.psi(x,S.t,k,s);xs.push(x);re.push(p[0]);im.push(p[1]);pr.push(CX.abs2(p))}
   c.fillStyle=withAlpha(K.cr,.18);c.beginPath();c.moveTo(Mp.px(-18),Mp.py(0));xs.forEach((x,i)=>c.lineTo(Mp.px(x),Mp.py(pr[i]*1.6)));c.lineTo(Mp.px(24),Mp.py(0));c.closePath();c.fill();
   c.strokeStyle=K.cr;c.lineWidth=3;c.beginPath();xs.forEach((x,i)=>i?c.lineTo(Mp.px(x),Mp.py(pr[i]*1.6)):c.moveTo(Mp.px(x),Mp.py(pr[i]*1.6)));c.stroke();
   if(S.v.show==='both'){c.strokeStyle=K.pr;c.lineWidth=1.8;c.beginPath();xs.forEach((x,i)=>i?c.lineTo(M.px(x),M.py(re[i])):c.moveTo(M.px(x),M.py(re[i])));c.stroke();c.strokeStyle=withAlpha(K.gold,.8);c.lineWidth=1.5;c.beginPath();xs.forEach((x,i)=>i?c.lineTo(M.px(x),M.py(im[i])):c.moveTo(M.px(x),M.py(im[i])));c.stroke()}
   label(c,'red: |ψ|²',16,h-26,K.cr,12,'left',600);if(S.v.show==='both'){label(c,'blue: real part of ψ',100,h-26,K.pr,12,'left',600);label(c,'gold: imaginary part',250,h-26,K.gold,12,'left',600)}
   const sig=s*Math.sqrt(1+(S.t/(2*s*s))**2);label(c,'width now: '+fmt(sig,2)+' (started at '+fmt(s,1)+')',w-16,h-26,K.muted,12,'right');
  },
  readout(S){const {k,s}=S.v,sig=s*Math.sqrt(1+(S.t/(2*s*s))**2);return [['Position spread Δx',fmt(sig,2)],['Momentum spread Δp',fmt(1/(2*s),2)],['Δx x Δp',fmt(sig/(2*s),2)+' (at least 0.5)'],['Center at',fmt(-12+k*S.t,1)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> make the starting width small and watch the packet spread out fast. Make it wide and it barely spreads. The product Δx x Δp never drops below 0.5 (in units of ħ). That is the uncertainty principle. Units here are simplified so ħ = m = 1.'
 }},
box:{title:'Particle in a box',lead:'Trap a particle between two walls and only certain waves fit, just like a guitar string. That is why energy comes in steps.',
 body:`<p>Put an electron in a region it cannot leave: the potential is zero inside and infinite at the walls. Its wave function must be zero at the walls, so only standing waves that fit a whole number of half-wavelengths are allowed:</p>
 <div class="eq">ψ<sub>n</sub>(x) = √(2/L) sin(nπx / L)<small class="eq__note">n = 1, 2, 3 ...</small></div>
 <p>Each allowed wave has a definite energy:</p>
 <div class="eq">E<sub>n</sub> = n² h² / (8 m L²)<small class="eq__note">for an electron in a 1 nm box, E₁ ≈ 0.376 eV</small></div>
 <p>Three big ideas fall out. Energy is <b>quantized</b>: only these values, nothing in between. The lowest energy is <b>not zero</b>: a confined particle can never sit perfectly still (zero-point energy). And a <b>smaller box means higher energies</b>.</p>
 <p>The last one is real technology. Quantum dots are tiny crystals whose color is set by their size: smaller dots have bigger energy gaps and glow bluer. They are in some TV screens.</p>`,
 keys:['Only whole numbers of half-wavelengths fit','E grows as n²','The lowest energy is above zero','Smaller box, bigger energy steps'],
 diagTitle:'The first three states',
 diag:svgWrap('0 0 420 290',`
  <line x1="60" y1="20" x2="60" y2="270" stroke="var(--ink)" stroke-width="5"/><line x1="300" y1="20" x2="300" y2="270" stroke="var(--ink)" stroke-width="5"/>
  ${[1,2,3].map(n=>{const y=260-n*n*24;let d='';for(let i=0;i<=80;i++){const x=60+i*3;d+=(i?'L':'M')+x.toFixed(1)+' '+(y-22*Math.sin(n*Math.PI*i/80)).toFixed(1)}return `<line x1="60" y1="${y}" x2="300" y2="${y}" stroke="var(--muted)" stroke-dasharray="4 4"/><path d="${d}" fill="none" stroke="var(--pr)" stroke-width="3"/><text class="diagram__label" x="310" y="${y+5}">n=${n}, E=${n*n}E₁</text>`}).join('')}
  <text x="180" y="284" text-anchor="middle" class="diagram__label diagram__label--muted">energy grows as n²: 1, 4, 9</text>`),
 diagText:'<p>Each wave sits at the height of its energy. The second state has twice as many bumps and four times the energy of the first. The third has nine times. The gaps between levels grow as you go up.</p>',
 quiz:[
  {q:'If the ground state energy is E₁, what is the energy of the n = 3 state?',o:['9 E₁','3 E₁','6 E₁','27 E₁'],a:0,why:'E_n grows as n², so E₃ = 3² E₁ = 9 E₁.'},
  {q:'You make the box half as wide. The ground state energy:',o:['Becomes 4 times bigger','Halves','Doubles','Stays the same'],a:0,why:'E is proportional to 1/L². Half the width gives (1/0.5)² = 4 times the energy.'},
  {q:'How many nodes (zero points) does ψ₃ have inside the box, not counting the walls?',o:['2','3','1','0'],a:0,why:'ψₙ has n - 1 nodes inside the box, so ψ₃ has 2.'}],
 sim:{
  controls:[{id:'n',label:'Energy level n',min:1,max:6,step:1,val:2,unit:''},{id:'L',label:'Box width',min:.3,max:2,step:.05,val:1,unit:'nm'},{id:'view',label:'Show',type:'seg',opts:[['psi','ψ'],['prob','|ψ|²'],['mix','Mix of n and n+1']],val:'psi'}],
  buttons:[['play','Play']],aspect:.66,
  setup(S){S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{n,L}=S.v;if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const bw=w*.6*L/2+40,bx=16,top=16,bot=h-30,lx=bx+bw+40;
   c.fillStyle=withAlpha(K.ink,.85);c.fillRect(bx-8,top,8,bot-top);c.fillRect(bx+bw,top,8,bot-top);
   const E1=.376/(L*L),emax=.376/(.3*.3)*36,Y=E=>bot-(Math.log10(E/E1*1)+0)/Math.log10(40)*(bot-top-30);
   const X=u=>bx+u*bw,amp=Math.min(46,(bot-top)/9);
   for(let k=1;k<=6;k++){const y=bot-(k*k)/40*(bot-top-20);line(c,bx,y,bx+bw,y,k===n||(S.v.view==='mix'&&k===n+1)?K.muted:withAlpha(K.muted,.3),1,[4,4]);label(c,'n='+k,lx,y,k===n?K.ink:K.muted,12,'left',k===n?700:500);label(c,fmt(k*k*E1,2)+' eV',lx+46,y,K.muted,12,'left')}
   const yn=bot-(n*n)/40*(bot-top-20),ph=S.t*2.5;
   if(S.v.view==='mix'){const n2=Math.min(7,n+1),y2=bot-(n2*n2)/40*(bot-top-20),yb=(yn+y2)/2,dE=(n2*n2-n*n);
    plotFn(c,{px:X,py:v=>yb-v*amp*1.2},u=>{const a=Math.sin(n*Math.PI*u),b=Math.sin(n2*Math.PI*u),cr=a*a+b*b+2*a*b*Math.cos(dE*ph*.2);return cr/2},0,1,K.cr,3,200)}
   else if(S.v.view==='prob'){c.fillStyle=withAlpha(K.cr,.2);c.beginPath();c.moveTo(X(0),yn);for(let i=0;i<=200;i++){const u=i/200;c.lineTo(X(u),yn-Math.sin(n*Math.PI*u)**2*amp)}c.lineTo(X(1),yn);c.closePath();c.fill();plotFn(c,{px:X,py:v=>yn-v*amp},u=>Math.sin(n*Math.PI*u)**2,0,1,K.cr,3,200)}
   else plotFn(c,{px:X,py:v=>yn-v*amp},u=>Math.sin(n*Math.PI*u)*Math.cos(ph),0,1,K.pr,3,200);
   label(c,S.v.view==='mix'?'A mix of two levels sloshes back and forth':S.v.view==='prob'?'Where you would find it: '+(n-1)+' spots it is never found':'ψ oscillates in time but its shape stays fixed',bx,bot+16,K.muted,12);
  },
  readout(S){const {n,L}=S.v,E1=.376/(L*L);return [['Energy E'+n,fmt(n*n*E1,3)+' eV'],['Ground state E₁',fmt(E1,3)+' eV'],['Wavelength',fmt(2*L/n,2)+' nm'],['Nodes inside',String(n-1)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> shrink the box and watch every energy jump up. Switch to |ψ|² and notice the places where the particle is never found, even though it bounces across them. Pick "Mix" to see a combination of two levels slosh from side to side.'
 }}
};
PHYS.add('quantum',Q1);
}
/* ---------- quantum physics, part 2 ---------- */
{
const barrier=(E,V0,a)=>{const k=5.123*Math.sqrt(E);let q;if(E<V0)q=[5.123*Math.sqrt(V0-E),0];else q=[0,5.123*Math.sqrt(Math.max(1e-9,E-V0))];if(Math.abs(E-V0)<1e-6)q=[1e-4,0];
 const ik=[0,k],ikq=CX.div(ik,q),eqa=CX.exp(CX.sc(q,a)),emqa=CX.exp(CX.sc(q,-a)),eika=CX.exp([0,k*a]);
 const Ap=CX.mul(CX.mul(eika,emqa),CX.sc(CX.add([1,0],ikq),.5)),Bp=CX.mul(CX.mul(eika,eqa),CX.sc(CX.sub([1,0],ikq),.5));
 const qik=CX.div(q,ik),den=CX.add(CX.add(Ap,Bp),CX.mul(qik,CX.sub(Ap,Bp)));const t=CX.div([2,0],den),A=CX.mul(Ap,t),B=CX.mul(Bp,t),r=CX.sub(CX.add(A,B),[1,0]);
 return{k,q,t,r,A,B,T:CX.abs2(t)}};
const psiAt=(s,x,a)=>{if(x<0)return CX.add(CX.exp([0,s.k*x]),CX.mul(s.r,CX.exp([0,-s.k*x])));if(x<=a)return CX.add(CX.mul(s.A,CX.exp(CX.sc(s.q,x))),CX.mul(s.B,CX.exp(CX.sc(s.q,-x))));return CX.mul(s.t,CX.exp([0,s.k*x]))};
const orb={'1s':[1,0,r=>Math.exp(-r),()=>1],'2s':[2,0,r=>(2-r)*Math.exp(-r/2),()=>1],'2p':[2,1,r=>r*Math.exp(-r/2),(z,r)=>r?z/r:0],'3s':[3,0,r=>(27-18*r+2*r*r)*Math.exp(-r/3),()=>1],'3p':[3,1,r=>(6-r)*r*Math.exp(-r/3),(z,r)=>r?z/r:0],'3d':[3,2,r=>r*r*Math.exp(-r/3),(z,r)=>r?(3*z*z-r*r)/(r*r):0]};
const Q2={
tunneling:{title:'Tunneling',lead:'A quantum particle can pass through a wall it does not have the energy to climb over. The thinner the wall, the more often it gets through.',
 body:`<p>Roll a ball at a hill without enough energy and it rolls back, every time. A quantum particle facing an energy barrier taller than its own energy behaves differently. Its wave function does not stop at the wall. Inside the barrier it <b>decays exponentially</b>, and if the barrier is thin enough, some of the wave makes it out the other side.</p>
 <p>That leftover wave means a real chance of finding the particle beyond the barrier: <b>quantum tunneling</b>. For a tall, wide barrier the transmission probability is roughly:</p>
 <div class="eq">T ≈ e<sup>-2κa</sup> &nbsp;&nbsp; κ = √(2m(V<sub>0</sub> - E)) / ħ<small class="eq__note">a = barrier width, V<sub>0</sub> = barrier height. Exponential means small changes in width make huge changes in T</small></div>
 <p>Tunneling is not a curiosity. It powers the Sun: protons tunnel through their electric repulsion to fuse. It explains alpha decay. Flash memory stores bits by tunneling electrons onto an isolated gate. The <b>scanning tunneling microscope</b> images single atoms by measuring a tunneling current that changes about tenfold for every 0.1 nm of distance.</p>`,
 keys:['Wave functions leak into barriers instead of stopping','Thin or low barriers let particles through','T falls off exponentially with width','Tunneling drives fusion, alpha decay and flash memory'],
 diagTitle:'A wave meeting a barrier',
 diag:svgWrap('0 0 420 250',`
  <rect x="170" y="40" width="60" height="170" fill="var(--gold)" opacity=".3" stroke="var(--gold)" stroke-width="2"/>
  <line x1="10" y1="140" x2="410" y2="140" stroke="var(--muted)" stroke-width="1.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=80;i++){const x=10+i*2;d+=(i?'L':'M')+x.toFixed(1)+' '+(140-60*Math.cos((x-170)/14)).toFixed(1)}return d})()}" fill="none" stroke="var(--pr)" stroke-width="3"/>
  <path d="${(()=>{let d='';for(let i=0;i<=30;i++){const x=170+i*2;d+=(i?'L':'M')+x.toFixed(1)+' '+(140-60*Math.exp(-(x-170)/22)).toFixed(1)}return d})()}" fill="none" stroke="var(--cr)" stroke-width="3"/>
  <path d="${(()=>{let d='';const A=60*Math.exp(-60/22);for(let i=0;i<=90;i++){const x=230+i*2;d+=(i?'L':'M')+x.toFixed(1)+' '+(140-A*Math.cos((x-230)/14)).toFixed(1)}return d})()}" fill="none" stroke="var(--pr)" stroke-width="3"/>
  <text x="200" y="30" text-anchor="middle" class="diagram__label diagram__label--muted">barrier</text><text x="20" y="232" class="diagram__label diagram__label--primary">incoming wave</text><text x="200" y="232" text-anchor="middle" class="diagram__label diagram__label--accent">decays inside</text><text x="404" y="232" text-anchor="end" class="diagram__label diagram__label--primary">small wave gets through</text>`),
 diagText:'<p>On the left the wave arrives (and partly reflects). Inside the barrier it does not oscillate but shrinks exponentially. Whatever is left at the far wall continues as a smaller wave on the right. The square of its size is the chance the particle got through.</p>',
 quiz:[
  {q:'What happens to the tunneling probability if you make the barrier wider?',o:['It drops sharply, roughly exponentially','It rises','It stays the same','It drops in proportion to the width'],a:0,why:'T ≈ e^(-2κa). Each extra bit of width multiplies T by another small factor.'},
  {q:'Classically, a particle with less energy than the barrier height:',o:['Can never cross it','Always crosses it','Crosses half the time','Gains energy from the barrier'],a:0,why:'In classical physics it simply bounces back. Tunneling is a purely quantum effect.'},
  {q:'Which of these depends on quantum tunneling?',o:['Fusion in the Sun\'s core','A car rolling down a hill','A lens focusing light','Sound echoing off a wall'],a:0,why:'Protons in the Sun do not have enough energy to overcome their repulsion classically. They tunnel through it to fuse.'}],
 sim:{
  controls:[{id:'E',label:'Electron energy',min:.5,max:8,step:.1,val:3,unit:'eV'},{id:'V',label:'Barrier height',min:1,max:8,step:.1,val:5,unit:'eV'},{id:'a',label:'Barrier width',min:.05,max:1,step:.01,val:.3,unit:'nm'}],
  buttons:[['play','Play']],aspect:.66,
  setup(S){S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{E,V,a}=S.v,s=barrier(E,V,a);if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const x0=-1.6,x1=a+1.6,M=mapper(16,30,w-32,h*.62,x0,x1,-2.2,2.2),om=S.t*4,ph=[Math.cos(-om),Math.sin(-om)];
   c.fillStyle=withAlpha(K.gold,.25);c.fillRect(M.px(0),30,M.px(a)-M.px(0),h*.62);c.strokeStyle=K.gold;c.lineWidth=2;c.strokeRect(M.px(0),30,M.px(a)-M.px(0),h*.62);
   line(c,16,M.py(0),w-16,M.py(0),K.line,1);
   const n=Math.round(w);c.strokeStyle=K.pr;c.lineWidth=2.5;c.beginPath();for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,p=CX.mul(psiAt(s,x,a),ph);i?c.lineTo(M.px(x),M.py(p[0])):c.moveTo(M.px(x),M.py(p[0]))}c.stroke();
   c.strokeStyle=K.cr;c.lineWidth=2.5;c.beginPath();for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,p=psiAt(s,x,a),v=Math.min(4.4,CX.abs2(p))/2;i?c.lineTo(M.px(x),M.py(v)):c.moveTo(M.px(x),M.py(v))}c.stroke();
   label(c,'blue: wave ψ   red: probability |ψ|²',16,16,K.muted,12);
   /* energy diagram */
   const ey=h*.72,eh=h*.24,Me=mapper(16,ey,w-32,eh,x0,x1,0,9);frameBox(c,16,ey,w-32,eh,'','','');
   c.strokeStyle=K.ink;c.lineWidth=2.5;c.beginPath();c.moveTo(Me.px(x0),Me.py(0));c.lineTo(Me.px(0),Me.py(0));c.lineTo(Me.px(0),Me.py(V));c.lineTo(Me.px(a),Me.py(V));c.lineTo(Me.px(a),Me.py(0));c.lineTo(Me.px(x1),Me.py(0));c.stroke();
   line(c,Me.px(x0),Me.py(E),Me.px(x1),Me.py(E),K.cr,2,[6,4]);label(c,'electron energy',Me.px(x0)+4,Me.py(E)-8,K.cr,11,'left',600);label(c,'barrier '+fmt(V,1)+' eV',Me.px(a)+6,Me.py(V)+8,K.ink,11,'left',600);
   label(c,'Gets through: '+fmt(s.T*100,s.T<.01?3:1)+'%',w-16,16,K.cr,14,'right',700);
  },
  readout(S){const {E,V,a}=S.v,s=barrier(E,V,a);return [['Chance to get through',fmt(s.T*100,s.T<.01?4:2)+'%'],['Chance to bounce back',fmt((1-s.T)*100,2)+'%'],['Classically',E>=V?'always over':'never through'],['Wavelength outside',fmt(2*Math.PI/s.k,3)+' nm']]},
  tip:'<b class="sim__tip-lead">Try this:</b> keep the energy below the barrier and slowly widen it. The chance of getting through collapses: every 0.1 nm costs a big factor. Then raise the energy above the barrier: classically it should always pass, but a quantum particle can still bounce back.'
 }},
hydrogen:{title:'The hydrogen atom',lead:'Solve the Schrödinger equation for one electron around one proton and out come the orbitals: clouds of probability with exact shapes.',
 body:`<p>Electrons in atoms do not travel on tracks. Each allowed state is an <b>orbital</b>, a 3D wave function whose |ψ|² shows where the electron is likely to be. For hydrogen the Schrödinger equation can be solved exactly, and each orbital is labeled by <b>quantum numbers</b>:</p>
 <ul class="keys"><li class="keys__item"><b>n</b> (1, 2, 3 ...) sets the energy, E = -13.6 eV / n², and the size.</li><li class="keys__item"><b>l</b> (0 to n - 1) sets the shape. l = 0, 1, 2, 3 are called s, p, d, f.</li><li class="keys__item"><b>m</b> (-l to +l) sets the orientation.</li><li class="keys__item"><b>spin</b> (up or down) is the fourth, covered next.</li></ul>
 <p>An orbital has n - 1 <b>nodes</b>, surfaces where the electron is never found: n - l - 1 of them are spheres and l are planes or cones. The 1s ground state is a fuzzy ball whose most likely radius is the <b>Bohr radius</b>, a<sub>0</sub> = 0.053 nm.</p>
 <p>The <b>Pauli exclusion principle</b> says no two electrons can share all four quantum numbers. Fill orbitals in order and the whole periodic table falls out: its rows, columns and chemistry.</p>`,
 keys:['Orbitals are probability clouds, not orbits','n sets energy and size, l sets shape, m sets direction','n - 1 nodes where the electron is never found','Pauli exclusion builds the periodic table'],
 diagTitle:'Orbital shapes',
 diag:svgWrap('0 0 420 220',`
  <circle cx="70" cy="100" r="40" fill="var(--pr)" opacity=".35"/><circle cx="70" cy="100" r="22" fill="var(--pr)" opacity=".45"/><text class="diagram__label" x="70" y="176" text-anchor="middle" font-weight="600">1s: a ball</text>
  <ellipse cx="210" cy="62" rx="24" ry="36" fill="var(--cr)" opacity=".4"/><ellipse cx="210" cy="138" rx="24" ry="36" fill="var(--pr)" opacity=".4"/><line x1="160" y1="100" x2="260" y2="100" stroke="var(--muted)" stroke-dasharray="4 4"/><text class="diagram__label" x="210" y="196" text-anchor="middle" font-weight="600">2p: two lobes</text>
  <ellipse cx="350" cy="58" rx="18" ry="30" fill="var(--cr)" opacity=".4"/><ellipse cx="350" cy="142" rx="18" ry="30" fill="var(--cr)" opacity=".4"/><ellipse cx="350" cy="100" rx="42" ry="12" fill="var(--pr)" opacity=".4"/><text class="diagram__label" x="350" y="196" text-anchor="middle" font-weight="600">3d: lobes, ring</text>
  <text x="210" y="216" text-anchor="middle" class="diagram__label diagram__label--muted">dashed: a node, where the electron is never found</text>`),
 diagText:'<p>s orbitals are round. p orbitals have two lobes with a flat node between them. d orbitals get more complex, like the 3d shape here with two lobes and a ring. The colors show the sign of ψ, which matters when atoms bond. The probability |ψ|² is positive everywhere.</p>',
 quiz:[
  {q:'What is the most likely distance of a hydrogen 1s electron from the nucleus?',o:['About 0.053 nm (the Bohr radius)','Exactly zero','About 1 nm','About 0.53 m'],a:0,why:'The radial probability r²|ψ|² for 1s peaks at the Bohr radius, a₀ ≈ 0.053 nm.'},
  {q:'How many nodes does a 3p orbital have in total?',o:['2','3','1','0'],a:0,why:'Every orbital has n - 1 nodes. For n = 3 that is 2: one spherical (n - l - 1 = 1) and one plane (l = 1).'},
  {q:'What does the letter p stand for in quantum number terms?',o:['l = 1','n = 1','l = 0','m = 1'],a:0,why:'s, p, d, f are the names for l = 0, 1, 2, 3.'}],
 sim:{
  controls:[{id:'o',label:'Orbital',type:'seg',opts:[['1s','1s'],['2s','2s'],['2p','2p'],['3s','3s'],['3p','3p'],['3d','3d']],val:'2p'},{id:'view',label:'Picture',type:'seg',opts:[['cloud','Glow'],['dots','Dots (1,500 measurements)']],val:'cloud'}],
  buttons:[],aspect:.66,
  setup(S){S.key=''},
  render(S){const o=orb[S.v.o],n=o[0],R=n*n*2.6+4,size=Math.round(Math.min(S.w*.55,S.h*.9)),cs=Math.max(1,Math.round(size/140)),N=Math.ceil(size/cs);const off=document.createElement('canvas');off.width=N;off.height=N;const x=off.getContext('2d'),img=x.createImageData(N,N),D=img.data;
   const col=String(K.pr).match(/[\d.]+/g)||[10,80,140],col2=String(K.cr).match(/[\d.]+/g)||[200,20,30];let mx=0;const vals=new Float64Array(N*N);
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){const X=(i/N*2-1)*R,Z=(1-j/N*2)*R,r=Math.hypot(X,Z),p=o[2](r)*o[3](Z,r);vals[j*N+i]=p;mx=Math.max(mx,p*p)}
   for(let k=0;k<N*N;k++){const p=vals[k],v=Math.pow(p*p/mx,.45),cc=p>=0?col:col2;D[k*4]=+cc[0];D[k*4+1]=+cc[1];D[k*4+2]=+cc[2];D[k*4+3]=Math.round(v*255)}
   x.putImageData(img,0,0);S.off=off;S.size=size;S.R=R;
   S.dots=[];let tries=0;while(S.dots.length<1500&&tries<300000){tries++;const X=(Math.random()*2-1)*R,Z=(Math.random()*2-1)*R,r=Math.hypot(X,Z),p=o[2](r)*o[3](Z,r);if(Math.random()<p*p/mx)S.dots.push([X,Z])}},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,key=S.v.o+S.w+'x'+S.h;if(key!==S.key){S.key=key;this.render(S)}
   c.clearRect(0,0,w,h);const sz=S.size,ox=12,oy=(h-sz)/2;
   c.fillStyle=withAlpha(K.ink,.04);c.fillRect(ox,oy,sz,sz);
   if(S.v.view==='cloud'){c.imageSmoothingEnabled=true;c.drawImage(S.off,ox,oy,sz,sz)}else for(const [X,Z] of S.dots)dot(c,ox+(X/S.R+1)/2*sz,oy+(1-Z/S.R)/2*sz,1.3,K.pr);
   dot(c,ox+sz/2,oy+sz/2,3,K.cr);label(c,'z',ox+sz/2+6,oy+10,K.muted,12);label(c,'slice through the atom, '+fmt(S.R*.0529*2,1)+' nm across',ox,oy+sz+14,K.muted,11);
   const o=orb[S.v.o],gx=ox+sz+40,gw=w-gx-14,gy=40,gh=h-100,rmax=S.R;let pm=0,rp=0;for(let i=1;i<=300;i++){const r=rmax*i/300,p=r*r*o[2](r)**2;if(p>pm){pm=p;rp=r}}
   const M=mapper(gx,gy,gw,gh,0,rmax,0,pm*1.1);frameBox(c,gx,gy,gw,gh,'Chance vs distance','r (Bohr radii)','');plotFn(c,M,r=>r*r*o[2](r)**2,0,rmax,K.cr,2.5,300);
   line(c,M.px(rp),gy,M.px(rp),gy+gh,K.muted,1,[4,4]);label(c,'most likely: '+fmt(rp,1)+' a₀',Math.min(M.px(rp)+4,gx+gw-90),gy+12,K.muted,11);
   for(let r=0;r<=rmax;r+=n2(rmax))label(c,fmt(r,0),M.px(r),gy+gh+12,K.muted,10,'center');
   function n2(x){return x>30?10:5}
  },
  readout(S){const o=orb[S.v.o],n=o[0],l=o[1];return [['n, l',n+', '+l],['Energy',fmt(-13.6/(n*n),2)+' eV'],['Nodes (sphere / plane)',(n-l-1)+' / '+l],['Shape',['s: round','p: two lobes','d: lobes and ring'][l]]]},
  tip:'<b class="sim__tip-lead">Try this:</b> compare 1s, 2s and 3s. They get bigger and gain round nodes (dark rings). Switch to dots to see what 1,500 position measurements would look like. The graph shows the chance of finding the electron at each distance; for 1s it peaks at exactly 1 Bohr radius.'
 }},
spin:{title:'Spin',lead:'Electrons carry a built-in magnetic arrow called spin. Measure it along any direction and you only ever get two answers: up or down.',
 body:`<p>In 1922 Stern and Gerlach sent silver atoms through a lopsided magnet. Classically the tiny magnetic arrows should point every which way and smear out into a band. Instead the beam split into exactly <b>two spots</b>.</p>
 <p>Electrons (and protons, neutrons, quarks) have an intrinsic angular momentum called <b>spin</b>. For an electron, any measurement along any axis gives either +ħ/2 (spin up) or -ħ/2 (spin down). Nothing in between.</p>
 <p>The strange part comes with repeated measurements. Prepare atoms spin-up along z, then measure along a direction tilted by angle θ:</p>
 <div class="eq">P(up) = cos²(θ/2) &nbsp;&nbsp; P(down) = sin²(θ/2)<small class="eq__note">θ = 0 gives up every time. θ = 90° gives a 50/50 coin flip. θ = 180° gives down every time</small></div>
 <p>Measuring along x scrambles any earlier z result: measure z, then x, then z again and the last z is random. Spin cannot have definite values along two directions at once. Spin is why atoms have chemistry (two electrons per orbital), what MRI machines detect in your body, and the basis of many qubits.</p>`,
 keys:['Spin measurements give only up or down','P(up) = cos²(θ/2) for a tilted measurement','Measuring one axis scrambles the others','Spin is behind MRI, chemistry and many qubits'],
 diagTitle:'A Stern-Gerlach magnet',
 diag:svgWrap('0 0 420 250',`
  <circle cx="30" cy="125" r="10" fill="var(--ink)"/><line x1="40" y1="125" x2="140" y2="125" stroke="var(--pr)" stroke-width="3"/>
  <path d="M150 70 L250 70 L230 110 L170 110 Z" fill="var(--cr)" opacity=".85"/><rect x="150" y="140" width="100" height="40" fill="var(--pr)" opacity=".85"/>
  <text class="diagram__label" x="200" y="94" text-anchor="middle" style="fill:#fff" font-weight="700">N</text><text class="diagram__label" x="200" y="166" text-anchor="middle" style="fill:#fff" font-weight="700">S</text>
  <path d="M140 125 L260 125 Q320 125 380 60" fill="none" stroke="var(--pr)" stroke-width="3"/><path d="M140 125 L260 125 Q320 125 380 190" fill="none" stroke="var(--pr)" stroke-width="3"/>
  <rect x="380" y="30" width="10" height="190" fill="var(--ink)"/><circle cx="378" cy="60" r="8" fill="var(--gold)"/><circle cx="378" cy="190" r="8" fill="var(--gold)"/>
  <text class="diagram__label" x="372" y="40" text-anchor="end">up</text><text class="diagram__label" x="372" y="214" text-anchor="end">down</text><text x="16" y="240" class="diagram__label diagram__label--muted">two spots only, never a smear in between</text>`),
 diagText:'<p>The shaped magnet pushes up on spin-up atoms and down on spin-down ones. Instead of a continuous band, the screen shows just two spots. That was the first direct evidence that some quantities in nature only come in two values.</p>',
 quiz:[
  {q:'An electron is measured spin-up along z. It is then measured along an axis tilted 90°. What is the chance of spin-up?',o:['50%','100%','0%','25%'],a:0,why:'P(up) = cos²(θ/2) = cos²(45°) = 0.5.'},
  {q:'How many results can a spin measurement on an electron give, along any one axis?',o:['Two: up or down','Any value','Three','One'],a:0,why:'Electron spin is spin-½: every measurement gives either +ħ/2 or -ħ/2.'},
  {q:'A spin-up-along-z electron is measured along x, then along z again. The second z result is:',o:['Random, 50/50','Always up','Always down','Always the same as the x result'],a:0,why:'The x measurement erased the earlier z information. Spin cannot be definite along both axes at once.'}],
 sim:{
  controls:[{id:'th',label:'Tilt of the second magnet',min:0,max:180,step:5,val:60,unit:'°'},{id:'src',label:'Atoms entering',type:'seg',opts:[['up','All prepared spin-up'],['rnd','Random spins']],val:'up'}],
  buttons:[['play','Play'],['reset','Reset counts']],aspect:.62,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.up=0;S.dn=0;S.fly=[]},change(S){this.reset(S)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,th=S.v.th*Math.PI/180,pu=S.v.src==='up'?Math.cos(th/2)**2:.5;
   if(S.running&&Math.random()<dt*30)S.fly.push({x:0,res:Math.random()<pu?1:-1});
   c.clearRect(0,0,w,h);const cy=h*.42,mx=w*.42,sx=w*.78;
   c.fillStyle=K.ink;c.beginPath();c.arc(20,cy,10,0,7);c.fill();
   c.save();c.translate(mx,cy);c.rotate(-th);c.fillStyle=withAlpha(K.cr,.85);c.beginPath();c.moveTo(-44,-50);c.lineTo(44,-50);c.lineTo(30,-16);c.lineTo(-30,-16);c.closePath();c.fill();c.fillStyle=withAlpha(K.pr,.85);c.fillRect(-44,16,88,34);label(c,'N',0,-34,'#fff',13,'center',700);label(c,'S',0,33,'#fff',13,'center',700);c.restore();
   label(c,'magnet tilted '+S.v.th+'°',mx,cy+h*.22,K.muted,12,'center');
   for(const f of S.fly){f.x+=dt*.9;let x,y;if(f.x<.5){x=30+(mx-30)*f.x*2;y=cy}else{const g=(f.x-.5)*2;x=mx+(sx-mx)*g;y=cy-f.res*Math.min(1,g)*h*.22}dot(c,x,y,3,K.pr)}
   S.fly=S.fly.filter(f=>{if(f.x>=1){f.res>0?S.up++:S.dn++;return false}return true});
   c.fillStyle=K.ink;c.fillRect(sx,cy-h*.36,8,h*.72);dot(c,sx-4,cy-h*.22,7+Math.min(10,S.up/40),K.gold);dot(c,sx-4,cy+h*.22,7+Math.min(10,S.dn/40),K.gold);
   label(c,'up',sx+14,cy-h*.22,K.ink,12,'left',600);label(c,'down',sx+14,cy+h*.22,K.ink,12,'left',600);
   const tot=S.up+S.dn,bx=16,by=h*.86,bw=w-32;c.fillStyle=withAlpha(K.pr,.2);c.fillRect(bx,by,bw,16);if(tot){c.fillStyle=K.pr;c.fillRect(bx,by,bw*S.up/tot,16)}line(c,bx+bw*pu,by-6,bx+bw*pu,by+22,K.cr,2.5);
   label(c,'measured up: '+(tot?fmt(100*S.up/tot,1):'0')+'%   red line: prediction '+fmt(pu*100,1)+'%',bx,by+30,K.muted,12);
  },
  readout(S){const th=S.v.th*Math.PI/180,pu=S.v.src==='up'?Math.cos(th/2)**2:.5,tot=S.up+S.dn;return [['Predicted up',fmt(pu*100,1)+'%'],['Measured up',tot?fmt(100*S.up/tot,1)+'%':'no data'],['Atoms measured',String(tot)],['Possible results','only up or down']]},
  tip:'<b class="sim__tip-lead">Try this:</b> at 0° every atom goes up. At 90° it is a coin flip. At 180° every atom goes down. In between, the counts match cos²(θ/2) better and better the longer you run it. Switch to random spins and every angle gives 50/50.'
 }},
entanglement:{title:'Entanglement',lead:'Two particles can share one quantum state, so measuring one instantly tells you about the other, however far apart they are.',
 body:`<p>Some processes create pairs of particles in a single shared state. In the <b>singlet</b> state, two spins point in opposite directions, but neither has a direction of its own until one is measured. The pair is <b>entangled</b>.</p>
 <p>Measure both along the same axis and you always get opposite results. Measure at different angles a and b and the results agree or disagree with a probability set by the angle between them:</p>
 <div class="eq">correlation E(a, b) = -cos(a - b)<small class="eq__note">E = +1 means always the same, -1 always opposite, 0 no relation</small></div>
 <p>Could the particles have just carried hidden instructions from the start? In 1964 John Bell proved that any such local hidden-variable theory predicts weaker correlations at some angles. Experiments since the 1980s (Nobel Prize, 2022) side with quantum mechanics every time.</p>
 <p>Entanglement cannot send messages faster than light: each side alone sees a random 50/50 sequence. The correlation only shows up when the two lists are compared, which takes ordinary communication. It is the key resource for quantum computing and quantum encryption.</p>`,
 keys:['Entangled particles share one state','Same-angle measurements on a singlet are always opposite','Correlations beat any local hidden-variable theory (Bell)','No faster-than-light messages: each side alone looks random'],
 diagTitle:'Quantum vs hidden instructions',
 diag:svgWrap('0 0 420 270',`
  <line x1="50" y1="135" x2="404" y2="135" stroke="var(--muted)" stroke-width="1.5"/><line x1="50" y1="240" x2="50" y2="25" stroke="var(--ink)" stroke-width="2"/>
  <text x="44" y="34" text-anchor="end" class="diagram__label diagram__label--muted">+1</text><text x="44" y="240" text-anchor="end" class="diagram__label diagram__label--muted">-1</text><text x="400" y="260" text-anchor="end" class="diagram__label diagram__label--muted">angle between detectors: 0 to 180°</text>
  <path d="${(()=>{let d='';for(let i=0;i<=90;i++){const a=i*2*Math.PI/180;d+=(i?'L':'M')+(50+i*3.9).toFixed(1)+' '+(135+105*Math.cos(a)).toFixed(1)}return d})()}" fill="none" stroke="var(--cr)" stroke-width="3.5"/>
  <path d="M50 240 L401 30" fill="none" stroke="var(--pr)" stroke-width="2.5" stroke-dasharray="7 5"/>
  <text x="150" y="232" class="diagram__label diagram__label--accent" font-weight="600">quantum: -cos</text><text x="60" y="60" class="diagram__label diagram__label--primary" font-weight="600">hidden instructions</text>`),
 diagText:'<p>The red curve is the quantum prediction and the dashed blue line is the best that pre-written instructions can do. At angles like 45° and 135°, quantum correlations are stronger than any hidden-instruction model allows. Experiments land on the red curve.</p>',
 quiz:[
  {q:'Two particles in a singlet state are measured along the same axis. The results are:',o:['Always opposite','Always the same','Random, with no relation','Both always up'],a:0,why:'For the singlet, E = -cos(0) = -1: perfectly anti-correlated.'},
  {q:'Can entanglement be used to send a message faster than light?',o:['No, each side alone sees random results','Yes, instantly','Yes, but only short messages','Only in a vacuum'],a:0,why:'Neither side can control their own outcome, so there is nothing to encode. The pattern only appears when results are compared normally.'},
  {q:'What did Bell\'s theorem and the experiments that followed show?',o:['No local hidden-variable theory can match quantum predictions','Quantum mechanics is wrong','Particles carry hidden instructions','Entanglement only works for photons'],a:0,why:'Bell showed local hidden variables predict weaker correlations at some angles, and experiments confirm the stronger quantum ones.'}],
 sim:{
  controls:[{id:'a',label:'Alice\'s detector angle',min:0,max:180,step:5,val:0,unit:'°'},{id:'b',label:'Bob\'s detector angle',min:0,max:180,step:5,val:45,unit:'°'}],
  buttons:[['play','Play'],['reset','Reset counts']],aspect:.66,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.n=0;S.same=0;S.fly=[];S.lastA=[];S.lastB=[]},change(S){this.reset(S)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,a=S.v.a*Math.PI/180,b=S.v.b*Math.PI/180,pSame=Math.sin((a-b)/2)**2;
   if(S.running&&Math.random()<dt*12)S.fly.push({t:0});
   c.clearRect(0,0,w,h);const cy=h*.3,cx=w/2,L=w*.36;
   dot(c,cx,cy,10,K.gold);label(c,'source',cx,cy+22,K.muted,11,'center');
   const det=(x,ang,name)=>{c.save();c.translate(x,cy);c.fillStyle=K.ink;c.fillRect(-14,-30,28,60);c.strokeStyle=K.cr;c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(ang)*24,-Math.cos(ang)*24);c.stroke();c.restore();label(c,name+' '+Math.round(ang*180/Math.PI)+'°',x,cy+44,K.ink,12,'center',600)};
   det(cx-L,a,'Alice');det(cx+L,b,'Bob');
   for(const f of S.fly){f.t+=dt*1.2;const d=Math.min(1,f.t)*(L-16);dot(c,cx-d,cy,4,K.pr);dot(c,cx+d,cy,4,K.pr)}
   S.fly=S.fly.filter(f=>{if(f.t>=1){const A=Math.random()<.5?1:-1,B=Math.random()<pSame?A:-A;S.n++;if(A===B)S.same++;S.lastA.unshift(A);S.lastB.unshift(B);S.lastA.length=Math.min(S.lastA.length,24);S.lastB.length=Math.min(S.lastB.length,24);return false}return true});
   const rowY=cy+66;for(let i=0;i<S.lastA.length;i++){label(c,S.lastA[i]>0?'↑':'↓',cx-L-60+(i%12)*10,rowY+Math.floor(i/12)*16,K.pr,13,'center',700);label(c,S.lastB[i]>0?'↑':'↓',cx+L-50+(i%12)*10,rowY+Math.floor(i/12)*16,K.pr,13,'center',700)}
   const gx=50,gy=h*.62,gw=w-70,gh=h*.3,M=mapper(gx,gy,gw,gh,0,180,-1.05,1.05);frameBox(c,gx,gy,gw,gh,'Correlation vs angle between detectors','','');
   line(c,gx,M.py(0),gx+gw,M.py(0),K.line,1,[4,4]);plotFn(c,M,d=>-Math.cos(d*Math.PI/180),0,180,K.cr,2.5,200);plotFn(c,M,d=>-1+2*d/180,0,180,K.pr,2,2,[6,4]);
   const dd=Math.abs(S.v.a-S.v.b);if(S.n>0){const Em=(2*S.same-S.n)/S.n;dot(c,M.px(dd),M.py(Em),7,K.ink)}
   label(c,'red: quantum   blue: hidden instructions   black dot: your data',gx,gy+gh+14,K.muted,11);
  },
  readout(S){const d=Math.abs(S.v.a-S.v.b)*Math.PI/180,Eq=-Math.cos(d),Em=S.n?(2*S.same-S.n)/S.n:null;return [['Pairs measured',String(S.n)],['Measured correlation',Em==null?'no data':fmt(Em,3)],['Quantum prediction',fmt(Eq,3)],['Hidden-instruction model',fmt(-1+2*d/Math.PI,3)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> set both detectors to the same angle: every pair comes out opposite. Set them 45° apart and run a few hundred pairs. Your black dot lands on the red quantum curve, well below the blue hidden-instruction line. Look at either list of arrows alone: pure coin flips.'
 }}
};
PHYS.add('quantum',Q2);
}
