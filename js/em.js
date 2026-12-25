/* ---------- electricity and magnetism, part 1 ---------- */
{
const ke=8.99e9,e0=8.85e-12;
const chargeDot=(c,x,y,q,r=14)=>{const col=q>=0?K.cr:K.pr;dot(c,x,y,r,col);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);if(q>=0){c.moveTo(x,y-r*.5);c.lineTo(x,y+r*.5)}c.stroke()};
const dragPoints=(S,getPts,onMove)=>{const pos=e=>{const r=S.cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 S.cv.addEventListener('pointerdown',e=>{const [x,y]=pos(e),pts=getPts();let best=-1,bd=34;pts.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=i}});if(best>=0){S.drag=best;S.cv.setPointerCapture(e.pointerId)}});
 S.cv.addEventListener('pointermove',e=>{if(S.drag==null)return;const [x,y]=pos(e);onMove(S.drag,clamp(x,10,S.w-10),clamp(y,10,S.h-10))});
 const up=()=>{S.drag=null};S.cv.addEventListener('pointerup',up);S.cv.addEventListener('pointercancel',up)};
const fieldAt=(qs,x,y)=>{let ex=0,ey=0;for(const q of qs){const dx=x-q.x,dy=y-q.y,r2=dx*dx+dy*dy+1e-6,r=Math.sqrt(r2),s=q.q/(r2*r);ex+=s*dx;ey+=s*dy}return[ex,ey]};
const E1={
coulomb:{title:"Charge and Coulomb's law",lead:'Charge comes in two kinds. Like charges push apart, opposite charges pull together, and the force falls off with distance squared.',
 body:`<p>Matter is made of protons (positive charge) and electrons (negative charge). Rub a balloon on your hair and electrons move from one to the other, leaving both charged. Charge is never created or destroyed, only moved, and it comes in whole multiples of e = 1.6 x 10⁻¹⁹ C.</p>
 <p>The force between two point charges is <b>Coulomb's law</b>:</p>
 <div class="eq">F = k |q<sub>1</sub> q<sub>2</sub>| / r²<small class="eq__note">k = 8.99 x 10⁹ N·m²/C². Charges in coulombs (C), distance in meters</small></div>
 <p>It looks just like gravity, with one big difference: it can push as well as pull. And it is enormously stronger. The electric force between a proton and an electron is about 10³⁹ times their gravitational pull.</p>
 <p><b>Conductors</b> (metals) let charge move freely. <b>Insulators</b> (rubber, glass) hold it in place. When several charges act on one, add the forces as vectors.</p>`,
 keys:['Like charges repel, opposites attract','F = k q₁ q₂ / r²','Double the distance, one quarter the force','Charge is conserved and comes in units of e'],
 diagTitle:'Repel or attract',
 diag:svgWrap('0 0 420 240',`
  <text class="diagram__label" x="16" y="30" font-weight="600">Like charges push apart</text>
  <circle cx="150" cy="70" r="18" fill="var(--cr)"/><text class="diagram__label" x="150" y="76" text-anchor="middle" style="fill:#fff;font-size:20px">+</text>
  <circle cx="270" cy="70" r="18" fill="var(--cr)"/><text class="diagram__label" x="270" y="76" text-anchor="middle" style="fill:#fff;font-size:20px">+</text>
  <line x1="128" y1="70" x2="70" y2="70" stroke="var(--ink)" stroke-width="4" marker-end="url(#ah-ink)"/><line x1="292" y1="70" x2="350" y2="70" stroke="var(--ink)" stroke-width="4" marker-end="url(#ah-ink)"/>
  <text class="diagram__label" x="16" y="140" font-weight="600">Opposite charges pull together</text>
  <circle cx="110" cy="180" r="18" fill="var(--cr)"/><text class="diagram__label" x="110" y="186" text-anchor="middle" style="fill:#fff;font-size:20px">+</text>
  <circle cx="310" cy="180" r="18" fill="var(--pr)"/><rect x="303" y="178" width="14" height="3.5" fill="#fff"/>
  <line x1="132" y1="180" x2="190" y2="180" stroke="var(--ink)" stroke-width="4" marker-end="url(#ah-ink)"/><line x1="288" y1="180" x2="230" y2="180" stroke="var(--ink)" stroke-width="4" marker-end="url(#ah-ink)"/>
  <text x="210" y="226" text-anchor="middle" class="diagram__label diagram__label--muted">the two forces are always equal and opposite</text>`),
 diagText:'<p>Each charge feels a force from the other, and the pair is always equal in size and opposite in direction, as Newton\'s third law requires. That holds even when one charge is much bigger than the other.</p>',
 quiz:[
  {q:'What is the force between charges of 2 µC and 3 µC that are 0.1 m apart?',o:['About 5.4 N','About 0.54 N','About 54 N','About 540 N'],a:0,why:'F = 8.99 x 10⁹ x (2 x 10⁻⁶)(3 x 10⁻⁶) / 0.1² = 8.99 x 10⁹ x 6 x 10⁻¹² / 0.01 ≈ 5.4 N.'},
  {q:'Two charges are moved three times farther apart. The force becomes:',o:['1/9 as strong','1/3 as strong','3 times stronger','9 times stronger'],a:0,why:'Force goes as 1/r². Tripling r divides the force by 3² = 9.'},
  {q:'A negatively charged rod is brought near a negatively charged balloon. The balloon is:',o:['Pushed away','Pulled closer','Not affected','Neutralized'],a:0,why:'Like charges repel, so two negatives push apart.'}],
 sim:{
  controls:[{id:'q1',label:'Left charge q₁',min:-5,max:5,step:.5,val:3,unit:'µC'},{id:'q2',label:'Right charge q₂',min:-5,max:5,step:.5,val:-2,unit:'µC'},{id:'r',label:'Distance r',min:.05,max:.5,step:.01,val:.2,unit:'m'}],
  buttons:[],aspect:.7,
  setup(S){},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,{q1,q2,r}=S.v,F=ke*q1*q2*1e-12/(r*r);
   c.clearRect(0,0,w,h);
   const cy=h*.3,cx=w/2,sc=(w*.7)/.5,x1=cx-r*sc/2,x2=cx+r*sc/2;
   line(c,x1,cy+30,x2,cy+30,K.muted,1.5);label(c,'r = '+fmt(r,2)+' m',cx,cy+44,K.muted,12,'center');
   const L=clamp(Math.abs(F)*6,0,w*.22),dir=F>0?1:-1;
   if(q1&&q2){arrow(c,x1,cy,x1-dir*L,cy,K.ink,4,13);arrow(c,x2,cy,x2+dir*L,cy,K.ink,4,13)}
   chargeDot(c,x1,cy,q1,10+Math.abs(q1)*2.4);chargeDot(c,x2,cy,q2,10+Math.abs(q2)*2.4);
   label(c,q1&&q2?(F>0?'Repel':'Attract')+': '+fmt(Math.abs(F),2)+' N on each':'One charge is zero: no force',16,20,K.ink,15,'left',700);
   const gx=56,gy=h*.56,gw=w-80,gh=h*.34,mx=Math.max(1,ke*Math.abs(q1*q2)*1e-12/(.05*.05)),M=mapper(gx,gy,gw,gh,.05,.5,0,Math.min(mx,Math.abs(F)*4+1));
   frameBox(c,gx,gy,gw,gh,'Force vs distance','r (m)','');plotFn(c,M,x=>ke*Math.abs(q1*q2)*1e-12/(x*x),.05,.5,K.cr,2.5,200);
   c.save();c.beginPath();c.rect(gx,gy,gw,gh);c.clip();dot(c,M.px(r),M.py(Math.abs(F)),6,K.cr);c.restore();
   for(const x of [.1,.2,.3,.4,.5])label(c,fmt(x,1),M.px(x),gy+gh+12,K.muted,11,'center');
  },
  readout(S){const {q1,q2,r}=S.v,F=ke*q1*q2*1e-12/(r*r);return [['Force size',fmt(Math.abs(F),2)+' N'],['Type',q1*q2===0?'none':F>0?'repulsive':'attractive'],['q₁ x q₂',fmt(q1*q2,2)+' µC²'],['Same at 2r',fmt(Math.abs(F)/4,2)+' N']]},
  tip:'<b class="sim__tip-lead">Try this:</b> halve the distance and the force goes up four times. Flip the sign of one charge and the arrows turn around. Make one charge much bigger: the two arrows stay exactly the same length.'
 }},
efield:{title:'Electric fields',lead:'A charge changes the space around it. Any other charge placed there feels a push. That invisible map of pushes is the electric field.',
 body:`<p>The <b>electric field</b> E at a point is the force a small positive test charge would feel there, divided by its charge:</p>
 <div class="eq">E = F / q &nbsp;&nbsp; E = k Q / r²<small class="eq__note">units: N/C. The second formula is for a single point charge Q</small></div>
 <p>Once you know the field, the force on any charge is F = q E. A positive charge is pushed along the field. A negative charge, like an electron, is pushed the opposite way.</p>
 <p><b>Field lines</b> make the field visible:</p>
 <ul class="keys"><li class="keys__item">They start on positive charges and end on negative charges.</li><li class="keys__item">The field at any point is tangent to the line through it.</li><li class="keys__item">Where lines crowd together, the field is strong.</li><li class="keys__item">Lines never cross.</li></ul>
 <p>Fields from several charges add as vectors. A plus and minus pair, called a <b>dipole</b>, gives the classic looping pattern.</p>`,
 keys:['E = F / q is force per unit charge','Field lines go from + to -','Dense lines mean a strong field','Positive charges move with E, negative against it'],
 diagTitle:'Field lines of a dipole',
 diag:svgWrap('0 0 420 260',`
  ${[-60,-35,-15,15,35,60].map(a=>{const h=a*2.1;return `<path d="M140 130 C 180 ${130-h*1.2}, 240 ${130-h*1.2}, 280 130" fill="none" stroke="var(--ink)" stroke-width="2"/>`}).join('')}
  <line x1="140" y1="130" x2="280" y2="130" stroke="var(--ink)" stroke-width="2"/>
  <line x1="122" y1="130" x2="40" y2="130" stroke="var(--ink)" stroke-width="2"/><line x1="298" y1="130" x2="380" y2="130" stroke="var(--ink)" stroke-width="2"/>
  <line x1="205" y1="130" x2="218" y2="130" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <line x1="205" y1="${130-60*2.1*.9}" x2="218" y2="${130-60*2.1*.9}" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>
  <circle cx="140" cy="130" r="16" fill="var(--cr)"/><text class="diagram__label" x="140" y="136" text-anchor="middle" style="fill:#fff;font-size:20px">+</text>
  <circle cx="280" cy="130" r="16" fill="var(--pr)"/><rect x="273" y="128" width="14" height="3.5" fill="#fff"/>
  <text x="210" y="252" text-anchor="middle" class="diagram__label diagram__label--muted">lines leave + and end on the negative charge</text>`),
 diagText:'<p>Field lines leave the positive charge and curve around to land on the negative one. They are packed tightly between the charges, where the field is strongest, and spread out far away, where it is weak.</p>',
 quiz:[
  {q:'What is the field 0.3 m from a 1 nC point charge?',o:['About 100 N/C','About 30 N/C','About 3 N/C','About 1,000 N/C'],a:0,why:'E = k Q / r² = 8.99 x 10⁹ x 10⁻⁹ / 0.09 ≈ 100 N/C.'},
  {q:'An electron sits in a field that points to the right. Which way is it pushed?',o:['To the left','To the right','Up','It is not pushed'],a:0,why:'F = q E, and the electron\'s charge is negative, so the force points opposite the field.'},
  {q:'What does it mean when field lines are packed closely together?',o:['The field is strong there','The field is weak there','The charge there is zero','The lines are about to cross'],a:0,why:'Line density shows field strength. Close lines mean a strong field.'}],
 sim:{
  controls:[{id:'q1',label:'Charge A',min:-5,max:5,step:1,val:3,unit:'nC'},{id:'q2',label:'Charge B',min:-5,max:5,step:1,val:-3,unit:'nC'},{id:'show',label:'Show',type:'seg',opts:[['lines','Field lines'],['arrows','Field arrows'],['both','Both']],val:'both'}],
  buttons:[],aspect:.72,
  setup(S){S.ps=null;dragPoints(S,()=>S.ps?S.ps.map(p=>[p.x,p.y]):[],(i,x,y)=>{S.ps[i].x=x;S.ps[i].y=y})},
  resize(S){S.ps=[{x:S.w*.33,y:S.h*.5},{x:S.w*.67,y:S.h*.5}]},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h;if(!S.ps)this.resize(S);
   const qs=[{x:S.ps[0].x,y:S.ps[0].y,q:S.v.q1},{x:S.ps[1].x,y:S.ps[1].y,q:S.v.q2}].filter(q=>q.q!==0);
   c.clearRect(0,0,w,h);const mode=S.v.show;
   if(mode!=='lines'){const st=Math.max(26,w/22);for(let y=st/2;y<h;y+=st)for(let x=st/2;x<w;x+=st){const [ex,ey]=fieldAt(qs,x,y),m=Math.hypot(ex,ey);if(m<1e-9)continue;const a=clamp(Math.log10(m*1e5+1)/2.2,.12,1),L=st*.4;c.globalAlpha=a;arrow(c,x-ex/m*L/2,y-ey/m*L/2,x+ex/m*L/2,y+ey/m*L/2,K.muted,1.6,6);c.globalAlpha=1}}
   if(mode!=='arrows'){c.strokeStyle=K.ink;c.lineWidth=1.6;const pos=qs.filter(q=>q.q>0),srcs=pos.length?pos:qs,sgn=pos.length?1:-1;
    for(const s of srcs){const n=Math.round(Math.abs(s.q)*4);for(let i=0;i<n;i++){const a=2*Math.PI*i/n;let x=s.x+16*Math.cos(a),y=s.y+16*Math.sin(a);c.beginPath();c.moveTo(x,y);
     for(let k=0;k<700;k++){const [ex,ey]=fieldAt(qs,x,y),m=Math.hypot(ex,ey);if(m<1e-12)break;x+=sgn*ex/m*3;y+=sgn*ey/m*3;c.lineTo(x,y);if(x<-20||x>w+20||y<-20||y>h+20)break;if(qs.some(q=>q!==s&&Math.hypot(q.x-x,q.y-y)<12))break}c.stroke()}}}
   for(const q of qs)chargeDot(c,q.x,q.y,q.q,12+Math.abs(q.q)*1.6);
   label(c,'Drag the charges',12,h-12,K.muted,12);
  },
  readout(S){const ps=S.ps||[{x:0,y:0},{x:1,y:0}],sc=.5/S.w,d=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)*sc,mx=(ps[0].x+ps[1].x)/2,my=(ps[0].y+ps[1].y)/2;
   const qs=[{x:ps[0].x*sc,y:ps[0].y*sc,q:S.v.q1*1e-9},{x:ps[1].x*sc,y:ps[1].y*sc,q:S.v.q2*1e-9}];const [ex,ey]=fieldAt(qs,mx*sc,my*sc);
   return [['Separation',fmt(d*100,1)+' cm'],['Field at midpoint',fmt(Math.hypot(ex,ey)*ke,0)+' N/C'],['Net charge',fmt(S.v.q1+S.v.q2,0)+' nC'],['Picture width','50 cm']]},
  tip:'<b class="sim__tip-lead">Try this:</b> drag the charges around and watch the lines follow. Make both charges positive: the lines push away from each other and there is a dead spot between them where the field is zero. Set them +5 and -1 and most lines escape off the screen.'
 }},
gauss:{title:"Gauss's law",lead:'Count the field lines poking out of any closed surface and you know the charge inside. That one idea makes hard field problems easy.',
 body:`<p><b>Electric flux</b> Φ measures how much field passes through a surface: roughly, the number of field lines crossing it. For a field straight through a flat area A, Φ = E A.</p>
 <p><b>Gauss's law</b> says the total flux out of any closed surface depends only on the charge enclosed:</p>
 <div class="eq">Φ = ∮ E · dA = Q<sub>enc</sub> / ε<sub>0</sub><small class="eq__note">ε<sub>0</sub> = 8.85 x 10⁻¹² C²/(N·m²). Charges outside the surface add nothing to the total</small></div>
 <p>The trick is to pick a <b>Gaussian surface</b> that matches the symmetry, so E is the same everywhere on it. For a sphere of radius r around charge Q: E (4πr²) = Q/ε<sub>0</sub>, which gives back E = kQ/r².</p>
 <p>Big results that fall out of it:</p>
 <ul class="keys"><li class="keys__item">Outside any sphere of charge, the field is the same as if all the charge sat at the center.</li><li class="keys__item">Inside a uniformly charged ball, E grows in a straight line from zero at the center.</li><li class="keys__item">Inside a metal conductor in equilibrium, E = 0 and all the extra charge sits on the surface.</li></ul>`,
 keys:['Flux counts field lines through a surface','Total flux out = charge inside / ε₀','Choose a surface that matches the symmetry','E = 0 inside a conductor'],
 diagTitle:'A Gaussian sphere around a charge',
 diag:svgWrap('0 0 420 280',`
  <circle cx="210" cy="140" r="90" fill="var(--pr)" opacity=".08" stroke="var(--pr)" stroke-width="2.5" stroke-dasharray="7 5"/>
  ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x1=210+20*Math.cos(a),y1=140+20*Math.sin(a),x2=210+125*Math.cos(a),y2=140+125*Math.sin(a);return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/>`}).join('')}
  <circle cx="210" cy="140" r="15" fill="var(--cr)"/><text class="diagram__label" x="210" y="146" text-anchor="middle" style="fill:#fff;font-size:18px">+</text>
  <text x="16" y="30" class="diagram__label diagram__label--primary" font-weight="600">dashed: Gaussian surface</text>
  <text x="16" y="272" class="diagram__label diagram__label--muted">12 lines out, whatever the sphere's size</text>`),
 diagText:'<p>Every field line from the charge crosses the dashed sphere exactly once. Make the sphere bigger and the field gets weaker, but the surface area grows by exactly the same factor, so the total flux stays the same. That is Gauss\'s law in a picture.</p>',
 quiz:[
  {q:'A closed surface contains +3 nC and -1 nC. What is the total flux through it?',o:['About 226 N·m²/C','About 452 N·m²/C','About 113 N·m²/C','Zero'],a:0,why:'Only the net enclosed charge counts: +2 nC. Φ = 2 x 10⁻⁹ / 8.85 x 10⁻¹² ≈ 226 N·m²/C.'},
  {q:'What is the electric field inside a solid metal sphere carrying extra charge?',o:['Zero','The same as at its surface','Largest at the center','kQ/r²'],a:0,why:'Charges in a conductor rearrange until the field inside is zero. The extra charge ends up on the outer surface.'},
  {q:'A charge sits just outside a closed surface. Its contribution to the total flux is:',o:['Zero, every line that enters also leaves','Positive','Negative','It depends on the surface shape'],a:0,why:'Lines from an outside charge pass in one side and out the other, so their net contribution is zero.'}],
 sim:{
  controls:[{id:'kind',label:'Object',type:'seg',opts:[['ball','Ball of charge (insulator)'],['shell','Metal sphere (conductor)']],val:'ball'},{id:'Q',label:'Total charge Q',min:1,max:10,step:1,val:5,unit:'nC'},{id:'r',label:'Gaussian surface radius',min:.05,max:3,step:.05,val:1.6,unit:'R',fmt:v=>fmt(v,2)+' R'}],
  buttons:[],aspect:.7,
  setup(S){S.dots=[];for(let i=0;i<60;i++){const rr=Math.sqrt(Math.random()),a=Math.random()*7;S.dots.push([rr*Math.cos(a),rr*Math.sin(a),Math.random()*7])}},
  E(v,r){const R=.1,Q=v.Q*1e-9,rm=r*R;if(v.kind==='shell'&&r<1)return 0;if(v.kind==='ball'&&r<1)return ke*Q*rm/R**3;return ke*Q/(rm*rm)},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,v=S.v;c.clearRect(0,0,w,h);
   const cx=w*.27,cy=h*.5,Rp=Math.min(w*.08,h*.12),rg=v.r*Rp;
   c.fillStyle=withAlpha(v.kind==='ball'?K.cr:K.muted,v.kind==='ball'?.15:.35);c.beginPath();c.arc(cx,cy,Rp,0,7);c.fill();c.strokeStyle=K.ink;c.lineWidth=2;c.stroke();
   const n=v.Q*6;for(let i=0;i<n;i++){const d=S.dots[i%60];if(v.kind==='ball')label(c,'+',cx+d[0]*Rp*.92,cy+d[1]*Rp*.92,K.cr,11,'center',700);else{const a=d[2];label(c,'+',cx+Math.cos(a)*Rp,cy+Math.sin(a)*Rp,K.cr,12,'center',700)}}
   c.save();c.beginPath();c.rect(0,0,w*.56,h);c.clip();c.setLineDash([7,5]);c.strokeStyle=K.pr;c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,rg,0,7);c.stroke();c.setLineDash([]);
   const E=this.E(v,v.r),Emax=this.E({...v,kind:'ball'},1),L=clamp(E/Emax*Rp*.9,0,Rp*1.2);if(L>1)for(let i=0;i<12;i++){const a=i*Math.PI/6;arrow(c,cx+rg*Math.cos(a),cy+rg*Math.sin(a),cx+(rg+L)*Math.cos(a),cy+(rg+L)*Math.sin(a),K.pr,2.5,8)}c.restore();
   label(c,'charge inside: '+fmt(this.qenc(v),2)+' nC',12,20,K.ink,14,'left',700);
   const gx=w*.6,gy=30,gw=w*.37,gh=h-80,M=mapper(gx,gy,gw,gh,0,3,0,Emax*1.1);frameBox(c,gx,gy,gw,gh,'','r / R','E');
   line(c,M.px(1),gy,M.px(1),gy+gh,K.line,1,[4,4]);label(c,'surface',M.px(1)+4,gy+10,K.muted,11);
   plotFn(c,M,x=>this.E(v,x),0.001,3,K.cr,3,300);dot(c,M.px(v.r),M.py(E),6,K.pr);
   for(const x of [0,1,2,3])label(c,String(x),M.px(x),gy+gh+12,K.muted,11,'center');
  },
  qenc(v){return v.r>=1?v.Q:(v.kind==='ball'?v.Q*v.r**3:0)},
  readout(S){const v=S.v,qe=this.qenc(v),E=this.E(v,v.r);return [['Charge enclosed',fmt(qe,2)+' nC'],['Flux Q/ε₀',fmt(qe*1e-9/e0,0)+' N·m²/C'],['Field on surface',fmt(E,0)+' N/C'],['Sphere radius R','10 cm']]},
  tip:'<b class="sim__tip-lead">Try this:</b> shrink the dashed sphere inside the metal sphere: no charge is enclosed, so the field is zero. Switch to the insulating ball and the field grows steadily from the center. Outside, both give the same curve, as if all the charge sat at the center.'
 }},
potential:{title:'Electric potential',lead:'Voltage is height for charges. Positive charges roll downhill from high potential to low, just as a ball rolls down a slope.',
 body:`<p><b>Electric potential energy</b> is the energy a charge has because of where it sits in a field, like a rock held up in gravity. <b>Electric potential</b> V is that energy per unit charge, measured in volts (1 V = 1 J/C):</p>
 <div class="eq">V = k Q / r<small class="eq__note">potential near a point charge. Unlike force and field, potential is a scalar, so just add it up</small></div>
 <p>A charge moved through a potential difference ΔV gains or loses energy:</p>
 <div class="eq">W = q ΔV &nbsp;&nbsp; E = -ΔV / Δx<small class="eq__note">the field points downhill, from high V to low V, and is strongest where V changes fastest</small></div>
 <p><b>Equipotential</b> lines connect points with the same V, like contour lines on a hiking map. Field lines always cross them at right angles, and moving along one takes no work.</p>
 <p>A 1.5 V battery gives every coulomb that passes through it 1.5 J. An electron accelerated through 1 V gains 1 electron-volt (1 eV = 1.6 x 10⁻¹⁹ J).</p>`,
 keys:['Potential V is energy per charge, in volts','V = kQ/r, and potentials simply add','The field points from high V to low V','No work is done moving along an equipotential'],
 diagTitle:'Equipotentials and field lines',
 diag:svgWrap('0 0 420 280',`
  ${[30,55,85,120].map((r,i)=>`<circle cx="210" cy="140" r="${r}" fill="none" stroke="var(--cr)" stroke-width="2" opacity="${1-i*.18}"/>`).join('')}
  ${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<line x1="${(210+18*Math.cos(a)).toFixed(1)}" y1="${(140+18*Math.sin(a)).toFixed(1)}" x2="${(210+134*Math.cos(a)).toFixed(1)}" y2="${(140+134*Math.sin(a)).toFixed(1)}" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#ah-ink)"/>`}).join('')}
  <circle cx="210" cy="140" r="14" fill="var(--cr)"/><text class="diagram__label" x="210" y="146" text-anchor="middle" style="fill:#fff;font-size:18px">+</text>
  <text x="12" y="26" class="diagram__label diagram__label--accent" font-weight="600">red circles: equal voltage</text><text class="diagram__label" x="12" y="270" font-weight="600">black: field lines, always at 90°</text>
  <text x="246" y="100" class="diagram__label diagram__label--muted" style="font-size:12px">high V</text><text x="322" y="56" class="diagram__label diagram__label--muted" style="font-size:12px">low V</text>`),
 diagText:'<p>Around a single positive charge the equipotentials are circles, closer together near the charge where the potential changes fastest. Field lines shoot straight out, crossing every circle at a right angle, and point from high voltage to low.</p>',
 quiz:[
  {q:'What is the potential 0.5 m from a 2 nC charge?',o:['About 36 V','About 72 V','About 18 V','About 9 V'],a:0,why:'V = k Q / r = 8.99 x 10⁹ x 2 x 10⁻⁹ / 0.5 ≈ 36 V.'},
  {q:'How much work does it take to move a charge along an equipotential line?',o:['Zero','It depends on the charge','It depends on the path length','Equal to the voltage'],a:0,why:'W = q ΔV, and ΔV = 0 along an equipotential.'},
  {q:'A proton is released in a field. Which way does it move?',o:['Toward lower potential','Toward higher potential','Along an equipotential','It stays put'],a:0,why:'Positive charges move in the field direction, which points downhill in potential.'}],
 sim:{
  controls:[{id:'q1',label:'Charge A',min:-5,max:5,step:1,val:4,unit:'nC'},{id:'q2',label:'Charge B',min:-5,max:5,step:1,val:-2,unit:'nC'}],
  buttons:[],aspect:.7,
  setup(S){S.probe=null;S.dirty=true;S.ps=null;dragPoints(S,()=>S.ps?[[S.probe[0],S.probe[1]],...S.ps.map(p=>[p.x,p.y])]:[],(i,x,y)=>{if(i===0)S.probe=[x,y];else{S.ps[i-1].x=x;S.ps[i-1].y=y;S.dirty=true}})},
  change(S){S.dirty=true},
  resize(S){S.ps=[{x:S.w*.33,y:S.h*.5},{x:S.w*.67,y:S.h*.5}];S.probe=[S.w*.5,S.h*.25];S.dirty=true},
  V(S,x,y){const sc=.5/S.w;let V=0;[[S.ps[0],S.v.q1],[S.ps[1],S.v.q2]].forEach(([p,q])=>{const r=Math.max(.008,Math.hypot(x-p.x,y-p.y)*sc);V+=ke*q*1e-9/r});return V},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h;if(!S.ps)this.resize(S);
   if(S.dirty||!S.off){S.dirty=false;const off=S.off||document.createElement('canvas');off.width=w;off.height=h;const o=off.getContext('2d');o.clearRect(0,0,w,h);const cs=6;
    const pc=String(K.cr).match(/[\d.]+/g)||[200,20,30],nc=String(K.pr).match(/[\d.]+/g)||[10,80,140];
    const grid=[];for(let y=0;y<h+cs;y+=cs){const row=[];for(let x=0;x<w+cs;x+=cs)row.push(this.V(S,x,y));grid.push(row)}
    for(let j=0;j<grid.length-1;j++)for(let i=0;i<grid[0].length-1;i++){const V=grid[j][i],a=clamp(Math.abs(V)/1200,0,.75),col=V>=0?pc:nc;o.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a})`;o.fillRect(i*cs,j*cs,cs,cs)}
    const levels=[-1500,-800,-400,-200,-100,-50,0,50,100,200,400,800,1500];o.fillStyle=K.ink;
    for(let j=0;j<grid.length-1;j++)for(let i=0;i<grid[0].length-1;i++){const a=grid[j][i],b=grid[j][i+1],d=grid[j+1][i];for(const L of levels){if((a-L)*(b-L)<0||(a-L)*(d-L)<0){o.fillRect(i*cs+cs/2-1,j*cs+cs/2-1,2.2,2.2);break}}}
    S.off=off}
   c.clearRect(0,0,w,h);c.drawImage(S.off,0,0,w,h);
   for(const [p,q] of [[S.ps[0],S.v.q1],[S.ps[1],S.v.q2]])if(q)chargeDot(c,p.x,p.y,q,12+Math.abs(q)*1.5);
   const [px,py]=S.probe;const V=this.V(S,px,py),d=2,Ex=-(this.V(S,px+d,py)-this.V(S,px-d,py)),Ey=-(this.V(S,px,py+d)-this.V(S,px,py-d)),m=Math.hypot(Ex,Ey);
   if(m>1e-9)arrow(c,px,py,px+Ex/m*40,py+Ey/m*40,K.ink,3);c.fillStyle=K.card;c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.arc(px,py,8,0,7);c.fill();c.stroke();
   label(c,fmt(V,0)+' V',px+12,py-14,K.ink,14,'left',700);
   label(c,'Drag the probe or the charges. Dotted lines: equipotentials',12,h-12,K.muted,12);
  },
  readout(S){if(!S.ps)return [['Probe voltage','0 V']];const [px,py]=S.probe,V=this.V(S,px,py),sc=.5/S.w,d=2,Ex=(this.V(S,px+d,py)-this.V(S,px-d,py))/(2*d*sc),Ey=(this.V(S,px,py+d)-this.V(S,px,py-d))/(2*d*sc);
   return [['Voltage at probe',fmt(V,0)+' V'],['Field at probe',fmt(Math.hypot(Ex,Ey),0)+' V/m'],['Energy of +1 nC there',fmt(V*1e-9*1e9,0)+' nJ'],['Picture width','50 cm']]},
  tip:'<b class="sim__tip-lead">Try this:</b> drag the probe along one dotted line: the voltage barely changes. Drag it across the lines and it changes fast. The arrow (the field) always points across the dotted lines toward lower voltage.'
 }},
capacitors:{title:'Capacitors',lead:'Two metal plates with a gap between them store charge, and with it energy. Every phone, camera flash and power supply uses them.',
 body:`<p>Connect two parallel plates to a battery and charge piles up: +Q on one plate, -Q on the other. The ratio of charge to voltage is the <b>capacitance</b>:</p>
 <div class="eq">C = Q / V<small class="eq__note">units: farads (F). Real capacitors are usually microfarads (µF) or picofarads (pF)</small></div>
 <p>For parallel plates of area A separated by distance d:</p>
 <div class="eq">C = κ ε<sub>0</sub> A / d<small class="eq__note">κ (kappa) is the dielectric constant of what fills the gap: 1 for air, about 3.7 for paper, about 5 for glass</small></div>
 <p>Bigger plates hold more charge. A smaller gap means the opposite charges pull harder on each other, so more fits too. Between the plates the field is uniform: E = V / d.</p>
 <p>The stored energy:</p>
 <div class="eq">U = ½ C V²</div>
 <p>A camera flash charges a capacitor slowly from a small battery, then dumps it all in a millisecond for a bright burst.</p>`,
 keys:['C = Q / V','C = κ ε₀ A / d: bigger plates, smaller gap, better dielectric','Uniform field E = V / d between the plates','Stored energy U = ½ C V²'],
 diagTitle:'Inside a parallel-plate capacitor',
 diag:svgWrap('0 0 420 270',`
  <rect x="110" y="40" width="16" height="180" fill="var(--cr)"/><rect x="294" y="40" width="16" height="180" fill="var(--pr)"/>
  ${[60,90,120,150,180,200].map(y=>`<text x="96" y="${y+5}" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="700">+</text><rect x="318" y="${y-2}" width="12" height="3" fill="var(--pr)"/><line x1="132" y1="${y}" x2="286" y2="${y}" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#ah-ink)"/>`).join('')}
  <line x1="126" y1="240" x2="294" y2="240" stroke="var(--ink)" stroke-width="1.5" marker-start="url(#ah-ink)" marker-end="url(#ah-ink)"/><text class="diagram__label" x="210" y="262" text-anchor="middle">gap d</text>
  <text x="118" y="30" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="600">+Q</text><text x="302" y="30" text-anchor="middle" class="diagram__label diagram__label--primary" font-weight="600">-Q</text>
  <text x="210" y="30" text-anchor="middle" class="diagram__label diagram__label--muted">uniform field E = V/d</text>`),
 diagText:'<p>Positive charge collects on one plate and an equal negative charge on the other. Between them the field lines are straight, parallel and evenly spaced: a uniform field. Outside the plates the fields of the two plates nearly cancel.</p>',
 quiz:[
  {q:'Plates of area 0.01 m² are 1 mm apart in air. What is the capacitance?',o:['About 88.5 pF','About 8.85 pF','About 885 pF','About 0.885 pF'],a:0,why:'C = ε₀ A / d = 8.85 x 10⁻¹² x 0.01 / 0.001 = 8.85 x 10⁻¹¹ F = 88.5 pF.'},
  {q:'You double the gap between the plates. The capacitance:',o:['Halves','Doubles','Stays the same','Quadruples'],a:0,why:'C is proportional to 1/d, so twice the gap gives half the capacitance.'},
  {q:'How much energy does a 10 µF capacitor store at 10 V?',o:['0.5 mJ','1 mJ','50 mJ','100 µJ'],a:0,why:'U = ½ C V² = ½ x 10 x 10⁻⁶ x 100 = 5 x 10⁻⁴ J = 0.5 mJ.'}],
 sim:{
  controls:[{id:'A',label:'Plate area',min:10,max:400,step:10,val:200,unit:'cm²'},{id:'d',label:'Gap d',min:.5,max:5,step:.1,val:2,unit:'mm'},{id:'V',label:'Battery voltage',min:0,max:12,step:.5,val:9,unit:'V'},{id:'kap',label:'Between the plates',type:'seg',opts:[['1','Air'],['3.7','Paper'],['5','Glass']],val:'1'}],
  buttons:[],aspect:.68,
  setup(S){},
  calc(v){const A=v.A*1e-4,d=v.d*1e-3,k=+v.kap,C=k*e0*A/d,Q=C*v.V;return{C,Q,E:v.V/d,U:.5*C*v.V*v.V}},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,v=S.v,r=this.calc(v);c.clearRect(0,0,w,h);
   const cx=w*.42,gap=12+v.d/5*w*.3,ph=30+Math.sqrt(v.A/400)*h*.55,top=h*.45-ph/2,lx=cx-gap/2-12,rx=cx+gap/2;
   if(+v.kap>1){c.fillStyle=withAlpha(K.gold,.25+(+v.kap-3)*.08);c.fillRect(lx+12,top,gap,ph);label(c,v.kap==='5'?'glass':'paper',cx,top+ph+14,K.gold,12,'center',600)}
   c.fillStyle=K.cr;c.fillRect(lx,top,12,ph);c.fillStyle=K.pr;c.fillRect(rx,top,12,ph);
   const nq=Math.round(clamp(r.Q/2e-10,0,24));for(let i=0;i<nq;i++){const y=top+ph*(i+.5)/nq;label(c,'+',lx-9,y,K.cr,13,'center',700);line(c,rx+16,y,rx+26,y,K.pr,2.5)}
   const nl=Math.round(clamp(v.V,0,12)/1.5);for(let i=0;i<nl;i++){const y=top+ph*(i+.5)/nl;arrow(c,lx+15,y,rx-3,y,K.ink,1.5,7)}
   const by=h*.9;line(c,lx+6,top+ph,lx+6,by,K.ink,2);line(c,rx+6,top+ph,rx+6,by,K.ink,2);line(c,lx+6,by,cx-10,by,K.ink,2);line(c,cx+10,by,rx+6,by,K.ink,2);
   line(c,cx-10,by-14,cx-10,by+14,K.ink,3);line(c,cx+4,by-8,cx+4,by+8,K.ink,5);label(c,fmt(v.V,1)+' V battery',cx,by-22,K.ink,12,'center',600);
   const bx=w*.72;label(c,'C = '+(r.C*1e12>=1000?fmt(r.C*1e9,2)+' nF':fmt(r.C*1e12,1)+' pF'),bx,h*.18,K.ink,16,'left',700);label(c,'Q = '+fmt(r.Q*1e9,2)+' nC',bx,h*.3,K.cr,15,'left',600);label(c,'E = '+fmt(r.E/1000,2)+' kV/m',bx,h*.42,K.ink,15,'left',600);label(c,'U = '+fmt(r.U*1e9,1)+' nJ',bx,h*.54,K.gold,15,'left',600);
  },
  readout(S){const r=this.calc(S.v);return [['Capacitance',fmt(r.C*1e12,1)+' pF'],['Charge',fmt(r.Q*1e9,2)+' nC'],['Field in gap',fmt(r.E,0)+' V/m'],['Energy stored',fmt(r.U*1e9,1)+' nJ']]},
  tip:'<b class="sim__tip-lead">Try this:</b> halve the gap and the capacitance and charge double. Slide in glass and the charge jumps five times at the same voltage. Double the voltage and the stored energy goes up four times.'
 }}
};
PHYS.add('em',E1);
}
/* ---------- electricity and magnetism, part 2 ---------- */
{
const resistor=(c,x1,y1,x2,y2,col)=>{const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,nx=-uy,ny=ux,z=Math.min(36,L*.5),s=(L-z)/2;c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+ux*s,y1+uy*s);for(let i=1;i<=6;i++){const t=s+z*i/6-z/12,a=(i%2?1:-1)*7;c.lineTo(x1+ux*t+nx*a,y1+uy*t+ny*a)}c.lineTo(x1+ux*(s+z),y1+uy*(s+z));c.lineTo(x2,y2);c.stroke()};
const flowDots=(c,pts,I,t,col)=>{let L=0;const seg=[];for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);L+=d}const gap=26,off=(t*I*40)%gap;for(let s=off;s<L;s+=gap){let u=s,i=0;while(i<seg.length&&u>seg[i]){u-=seg[i];i++}if(i>=seg.length)break;const f=u/seg[i];dot(c,pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f,3.2,col)}};
const E2={
circuits:{title:'Current and DC circuits',lead:'A battery pushes charge around a loop. Resistors decide how much flows and where the energy goes.',
 body:`<p><b>Current</b> I is the rate charge flows past a point, in amperes (1 A = 1 C/s). <b>Voltage</b> V is the push. <b>Resistance</b> R, in ohms (Ω), is how hard the path fights back. They are tied by <b>Ohm's law</b>:</p>
 <div class="eq">V = I R</div>
 <p>Resistors in <b>series</b> (one after another) share the same current, and their resistances add. Resistors in <b>parallel</b> (side by side) share the same voltage, and the total is smaller than either one:</p>
 <div class="eq">R<sub>series</sub> = R<sub>1</sub> + R<sub>2</sub> &nbsp;&nbsp; 1/R<sub>parallel</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub></div>
 <p><b>Kirchhoff's rules</b> handle any circuit: the current into a junction equals the current out (charge is conserved), and the voltages around any closed loop add to zero (energy is conserved).</p>
 <p>Power is the rate energy is used: P = I V = I² R. That is why thin wires carrying big currents get hot, and why the outlets in your house are wired in parallel: every device gets the full 120 V.</p>`,
 keys:['V = I R','Series: same current, resistances add','Parallel: same voltage, total resistance drops','P = I V tells you the power used'],
 diagTitle:'Series and parallel',
 diag:svgWrap('0 0 420 260',`
  <text class="diagram__label" x="16" y="24" font-weight="600">Series</text><text class="diagram__label" x="226" y="24" font-weight="600">Parallel</text>
  <path d="M30 60 L190 60 L190 200 L30 200 Z" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="80" y="50" width="50" height="20" fill="var(--bg)" stroke="var(--cr)" stroke-width="2.5"/><text x="105" y="44" text-anchor="middle" class="diagram__label diagram__label--accent">R₁</text>
  <rect x="170" y="105" width="40" height="50" fill="var(--bg)" stroke="var(--cr)" stroke-width="2.5"/><text x="220" y="135" class="diagram__label diagram__label--accent">R₂</text>
  <rect x="24" y="124" width="12" height="12" fill="var(--bg)"/><line x1="20" y1="124" x2="40" y2="124" stroke="var(--ink)" stroke-width="3"/><line x1="25" y1="136" x2="35" y2="136" stroke="var(--ink)" stroke-width="5"/>
  <text x="110" y="226" text-anchor="middle" class="diagram__label diagram__label--muted">one path: same I</text>
  <path d="M250 60 L400 60 L400 200 L250 200 Z" fill="none" stroke="var(--ink)" stroke-width="2.5"/><line x1="325" y1="60" x2="325" y2="200" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="305" y="105" width="40" height="50" fill="var(--bg)" stroke="var(--cr)" stroke-width="2.5"/><text x="350" y="135" class="diagram__label diagram__label--accent">R₁</text>
  <rect x="380" y="105" width="40" height="50" fill="var(--bg)" stroke="var(--cr)" stroke-width="2.5"/><text x="374" y="96" class="diagram__label diagram__label--accent">R₂</text>
  <rect x="244" y="124" width="12" height="12" fill="var(--bg)"/><line x1="240" y1="124" x2="260" y2="124" stroke="var(--ink)" stroke-width="3"/><line x1="245" y1="136" x2="255" y2="136" stroke="var(--ink)" stroke-width="5"/>
  <text x="325" y="226" text-anchor="middle" class="diagram__label diagram__label--muted">two paths: same V</text>
  <text x="16" y="252" class="diagram__label diagram__label--muted">the long line on the battery is its + side</text>`),
 diagText:'<p>In series, every bit of charge has to pass through both resistors, so the current is the same in each and they split the voltage. In parallel, the current splits between two paths, each resistor gets the full battery voltage, and adding a path makes it easier for current to flow overall.</p>',
 quiz:[
  {q:'A 12 V battery is connected across a 4 Ω resistor. What current flows?',o:['3 A','48 A','0.33 A','16 A'],a:0,why:'I = V / R = 12 / 4 = 3 A.'},
  {q:'Two 6 Ω resistors are connected in parallel. What is their total resistance?',o:['3 Ω','12 Ω','6 Ω','36 Ω'],a:0,why:'1/R = 1/6 + 1/6 = 2/6, so R = 3 Ω. Two equal resistors in parallel give half of one.'},
  {q:'A 2 Ω and a 4 Ω resistor are in series across 12 V. What is the voltage across the 4 Ω resistor?',o:['8 V','4 V','6 V','12 V'],a:0,why:'Total R = 6 Ω, so I = 12 / 6 = 2 A. Across the 4 Ω resistor: V = 2 x 4 = 8 V.'}],
 sim:{
  controls:[{id:'kind',label:'Wiring',type:'seg',opts:[['ser','Series'],['par','Parallel']],val:'ser'},{id:'V',label:'Battery voltage',min:1,max:24,step:1,val:12,unit:'V'},{id:'R1',label:'Resistor R₁',min:1,max:20,step:1,val:4,unit:'Ω'},{id:'R2',label:'Resistor R₂',min:1,max:20,step:1,val:8,unit:'Ω'}],
  buttons:[['play','Play']],aspect:.66,
  setup(S){S.t=0;S.running=!RM},
  calc(v){if(v.kind==='ser'){const R=v.R1+v.R2,I=v.V/R;return{R,I,I1:I,I2:I,V1:I*v.R1,V2:I*v.R2}}const R=1/(1/v.R1+1/v.R2),I=v.V/R;return{R,I,I1:v.V/v.R1,I2:v.V/v.R2,V1:v.V,V2:v.V}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v,r=this.calc(v);if(S.running)S.t+=dt;c.clearRect(0,0,w,h);
   const L=w*.12,R=w*.82,T=h*.18,B=h*.82,mx=(L+R)/2,col=K.ink;
   /* battery on left side */
   const by=(T+B)/2;line(c,L,T,L,by-14,col,2.5);line(c,L,by+14,L,B,col,2.5);line(c,L-18,by-10,L+18,by-10,col,3);line(c,L-10,by+8,L+10,by+8,col,6);label(c,fmt(v.V,0)+' V',L-24,by,col,13,'right',700);
   if(v.kind==='ser'){line(c,L,T,mx-40,T,col,2.5);resistor(c,mx-40,T,mx+40,T,K.cr);line(c,mx+40,T,R,T,col,2.5);line(c,R,T,R,by-40,col,2.5);resistor(c,R,by-40,R,by+40,K.cr);line(c,R,by+40,R,B,col,2.5);line(c,R,B,L,B,col,2.5);
    label(c,'R₁ '+v.R1+' Ω',mx,T-20,K.cr,13,'center',700);label(c,'R₂ '+v.R2+' Ω',R+12,by,K.cr,13,'left',700);
    flowDots(c,[[L,by-14],[L,T],[R,T],[R,B],[L,B],[L,by+14]],r.I,S.t,K.gold)}
   else{const x1=mx-10,x2=R;line(c,L,T,x2,T,col,2.5);line(c,L,B,x2,B,col,2.5);line(c,x1,T,x1,by-40,col,2.5);resistor(c,x1,by-40,x1,by+40,K.cr);line(c,x1,by+40,x1,B,col,2.5);line(c,x2,T,x2,by-40,col,2.5);resistor(c,x2,by-40,x2,by+40,K.cr);line(c,x2,by+40,x2,B,col,2.5);
    label(c,'R₁ '+v.R1+' Ω',x1+12,by,K.cr,13,'left',700);label(c,'R₂ '+v.R2+' Ω',x2+12,by,K.cr,13,'left',700);
    flowDots(c,[[L,by-14],[L,T],[x1,T],[x1,B],[L,B],[L,by+14]],r.I1,S.t,K.gold);flowDots(c,[[x1,T],[x2,T],[x2,B],[x1,B]],r.I2,S.t+.37,K.gold)}
   label(c,'Total current '+fmt(r.I,2)+' A',16,h-14,K.ink,14,'left',700);label(c,'gold dots: charge flow, faster = more current',w-12,h-14,K.muted,12,'right');
  },
  readout(S){const v=S.v,r=this.calc(v);return [['Total resistance',fmt(r.R,2)+' Ω'],['Current in R₁ / R₂',fmt(r.I1,2)+' / '+fmt(r.I2,2)+' A'],['Voltage on R₁ / R₂',fmt(r.V1,1)+' / '+fmt(r.V2,1)+' V'],['Power used',fmt(v.V*r.I,1)+' W']]},
  tip:'<b class="sim__tip-lead">Try this:</b> in series, the voltages across R₁ and R₂ always add up to the battery voltage. Switch to parallel and the total current jumps, because there are now two paths. Make one resistor tiny and nearly all the current takes that path.'
 }},
magnetism:{title:'Magnetic fields',lead:'Moving charges make magnetic fields, and magnetic fields push on moving charges. Charges sitting still feel nothing.',
 body:`<p>A <b>magnetic field</b> B is measured in teslas (T). Earth's field is about 50 µT. A fridge magnet is about 5 mT. An MRI scanner is 1.5 to 3 T.</p>
 <p>A charge moving through a field feels a force at right angles to both its velocity and the field:</p>
 <div class="eq">F = q v B sin θ<small class="eq__note">use the right-hand rule: fingers along v, curl toward B, thumb points along F for a positive charge</small></div>
 <p>Because the force is always sideways, it bends the path but never speeds the charge up. In a uniform field the charge moves in a circle:</p>
 <div class="eq">r = m v / (|q| B)</div>
 <p>Currents are moving charges, so a wire carrying current I feels F = I L B. And a straight wire makes its own circular field around it, B = μ<sub>0</sub> I / (2π r), with μ<sub>0</sub> = 4π x 10⁻⁷ T·m/A. Wind the wire into a coil and you get an electromagnet, the heart of every motor, speaker and relay.</p>`,
 keys:['Only moving charges feel magnetic force','F = q v B sin θ, at right angles to v and B','Magnetic force bends paths but does no work','Currents create circular magnetic fields'],
 diagTitle:'Field around a current-carrying wire',
 diag:svgWrap('0 0 420 270',`
  <line x1="210" y1="250" x2="210" y2="20" stroke="var(--cr)" stroke-width="6" marker-end="url(#ah-cr)"/><text x="222" y="34" class="diagram__label diagram__label--accent" font-weight="600">current I</text>
  ${[40,70,100].map(rx=>`<ellipse cx="210" cy="150" rx="${rx}" ry="${rx*.32}" fill="none" stroke="var(--pr)" stroke-width="2.5"/>`).join('')}
  <line x1="196" y1="${150+100*.32}" x2="186" y2="${150+100*.32}" stroke="var(--pr)" stroke-width="2.5" marker-end="url(#ah-pr)"/>
  <line x1="224" y1="${150-100*.32}" x2="234" y2="${150-100*.32}" stroke="var(--pr)" stroke-width="2.5" marker-end="url(#ah-pr)"/>
  <text x="16" y="250" class="diagram__label diagram__label--primary" font-weight="600">blue loops: magnetic field B</text>
  <text x="16" y="60" class="diagram__label diagram__label--muted">right hand: thumb along I,</text><text x="16" y="80" class="diagram__label diagram__label--muted">fingers curl along B</text>`),
 diagText:'<p>The field forms closed circles around the wire, weaker the farther you go. Point your right thumb along the current and your fingers curl the way the field circulates. This is why two parallel wires with current in the same direction attract each other.</p>',
 quiz:[
  {q:'A proton (q = 1.6 x 10⁻¹⁹ C) moves at 2 x 10⁵ m/s at right angles to a 0.5 T field. What force does it feel?',o:['1.6 x 10⁻¹⁴ N','1.6 x 10⁻¹⁹ N','3.2 x 10⁻¹⁴ N','0 N'],a:0,why:'F = q v B = 1.6 x 10⁻¹⁹ x 2 x 10⁵ x 0.5 = 1.6 x 10⁻¹⁴ N.'},
  {q:'A charge moves exactly parallel to a magnetic field. The magnetic force on it is:',o:['Zero','Maximum','Equal to q v B','Along its velocity'],a:0,why:'sin 0° = 0. Only motion across the field lines produces a force.'},
  {q:'Why does a magnetic field never change a charge\'s speed?',o:['The force is always perpendicular to the velocity','The force is too small','Magnetic fields only affect electrons','The charge loses energy to radiation'],a:0,why:'A force at 90° to the motion does no work. It changes direction, not speed.'}],
 sim:{
  controls:[{id:'v',label:'Speed',min:1,max:10,step:.5,val:5,unit:'x 10⁵ m/s'},{id:'B',label:'Field strength B (into screen)',min:.02,max:.2,step:.01,val:.08,unit:'T'},{id:'q',label:'Particle',type:'seg',opts:[['p','Proton (+)'],['e','Antiproton (-)'],['a','Alpha (+2, 4x mass)']],val:'p'}],
  buttons:[['play','Play'],['reset','Restart']],aspect:.72,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.th=0;S.trail=[]},change(S){this.reset(S)},
  par(v){const mp=1.67e-27,e=1.6e-19;const m=v.q==='a'?4*mp:mp,q=v.q==='a'?2*e:v.q==='e'?-e:e,vel=v.v*1e5,r=m*vel/(Math.abs(q)*v.B);return{m,q,vel,r,T:2*Math.PI*r/vel}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,p=this.par(S.v);if(S.running)S.th+=dt*2*Math.PI/2.5;
   c.clearRect(0,0,w,h);const st=36;for(let y=st/2;y<h;y+=st)for(let x=st/2;x<w;x+=st){c.strokeStyle=withAlpha(K.muted,.5);c.lineWidth=1.5;c.beginPath();c.moveTo(x-4,y-4);c.lineTo(x+4,y+4);c.moveTo(x+4,y-4);c.lineTo(x-4,y+4);c.stroke()}
   const view=.36,sc=Math.min(w,h)/view,rp=p.r*sc,cx=w/2,cy=h/2,sgn=p.q>0?-1:1;
   const ang=S.th;
   const X=cx+rp*Math.cos(ang*sgn+Math.PI),Y=cy+rp*Math.sin(ang*sgn+Math.PI);
   c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.strokeStyle=withAlpha(K.cr,.35);c.lineWidth=2;c.setLineDash([6,5]);c.beginPath();c.arc(cx,cy,rp,0,7);c.stroke();c.setLineDash([]);
   const vx=-Math.sin(ang*sgn+Math.PI)*sgn,vy=Math.cos(ang*sgn+Math.PI)*sgn;arrow(c,X,Y,X+vx*46,Y+vy*46,K.pr,3);label(c,'v',X+vx*54,Y+vy*54,K.pr,14,'center',700);
   const fx=(cx-X)/(rp||1),fy=(cy-Y)/(rp||1);arrow(c,X,Y,X+fx*40,Y+fy*40,K.cr,3);label(c,'F',X+fx*50,Y+fy*50,K.cr,14,'center',700);
   dot(c,X,Y,9,p.q>0?K.cr:K.pr);c.restore();
   label(c,'× = field pointing into the screen',12,h-12,K.muted,12);label(c,'radius '+fmt(p.r*100,1)+' cm',12,20,K.ink,14,'left',700);label(c,p.q>0?'turns counterclockwise':'turns clockwise',w-12,20,K.muted,12,'right');if(p.r>.17)label(c,'circle is larger than the view',w-12,40,K.cr,12,'right',600);
  },
  readout(S){const p=this.par(S.v);return [['Circle radius',fmt(p.r*100,1)+' cm'],['Force',fmt(Math.abs(p.q)*p.vel*S.v.B*1e15,2)+' x 10⁻¹⁵ N'],['Time per loop',fmt(p.T*1e9,0)+' ns'],['Speed change','none']]},
  tip:'<b class="sim__tip-lead">Try this:</b> double the field and the circle shrinks to half the size. Switch to the negative particle and it circles the other way. The alpha particle is heavier but has double the charge, so its circle is twice the proton\'s. The animation is slowed down enormously.'
 }},
induction:{title:'Induction',lead:'Move a magnet near a coil of wire and current flows, with no battery at all. That is how almost all of the world\'s electricity is made.',
 body:`<p><b>Magnetic flux</b> Φ<sub>B</sub> is how much field passes through a loop: Φ<sub>B</sub> = B A cos θ, measured in webers (Wb).</p>
 <p><b>Faraday's law:</b> when the flux through a coil changes, a voltage (emf) appears in it:</p>
 <div class="eq">ε = -N ΔΦ<sub>B</sub> / Δt<small class="eq__note">N = number of turns. Faster change or more turns means more voltage</small></div>
 <p>It does not matter how the flux changes: move the magnet, move the coil, change the field strength or rotate the loop. A steady flux, however strong, makes nothing.</p>
 <p>The minus sign is <b>Lenz's law</b>: the induced current flows in the direction that fights the change. Push a north pole toward a coil and the coil becomes a north pole facing it, pushing back. That resistance is why it takes work to turn a generator, and where its electrical energy comes from.</p>
 <p>Generators spin coils in magnetic fields. Transformers use a changing current in one coil to induce voltage in another, which is how the grid steps voltage up and down.</p>`,
 keys:['A changing magnetic flux induces a voltage','ε = -N ΔΦ / Δt','No change, no voltage, however strong the magnet','Lenz: the induced current opposes the change'],
 diagTitle:'Magnet in, magnet out',
 diag:svgWrap('0 0 420 270',`
  ${[0,1,2,3,4,5].map(i=>`<ellipse cx="${250+i*16}" cy="120" rx="12" ry="46" fill="none" stroke="var(--gold)" stroke-width="4"/>`).join('')}
  <rect x="70" y="102" width="56" height="36" fill="var(--cr)"/><rect x="126" y="102" width="56" height="36" fill="var(--pr)"/><text class="diagram__label" x="98" y="125" text-anchor="middle" style="fill:#fff" font-weight="700">S</text><text class="diagram__label" x="154" y="125" text-anchor="middle" style="fill:#fff" font-weight="700">N</text>
  <line x1="190" y1="80" x2="232" y2="80" stroke="var(--ink)" stroke-width="3" marker-end="url(#ah-ink)"/><text x="186" y="66" class="diagram__label diagram__label--muted">push in</text>
  <path d="M250 166 L250 226 L330 226 L330 166" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="290" cy="226" r="16" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><line x1="290" y1="226" x2="300" y2="214" stroke="var(--cr)" stroke-width="2.5"/>
  <text class="diagram__label" x="16" y="200" font-weight="600">moving: needle swings</text><text x="16" y="222" class="diagram__label diagram__label--muted">still: needle at zero</text><text x="16" y="244" class="diagram__label diagram__label--muted">pull out: swings the other way</text>`),
 diagText:'<p>Push the magnet into the coil and the meter swings one way. Hold it still, even deep inside, and the meter reads zero. Pull it out and the meter swings the other way. Only change makes current, and the direction of the change sets the direction of the current.</p>',
 quiz:[
  {q:'The flux through a 50-turn coil changes by 0.02 Wb in 0.1 s. What emf is induced?',o:['10 V','0.2 V','1 V','100 V'],a:0,why:'ε = N ΔΦ / Δt = 50 x 0.02 / 0.1 = 10 V.'},
  {q:'You hold a strong magnet perfectly still inside a coil. The induced current is:',o:['Zero','Large and steady','Large and alternating','Equal to the magnet\'s strength'],a:0,why:'Induction needs a changing flux. A still magnet gives a constant flux, so nothing is induced.'},
  {q:'What does Lenz\'s law say about the induced current?',o:['It flows so as to oppose the change in flux','It always flows clockwise','It adds to the change in flux','It only flows in superconductors'],a:0,why:'The induced current creates its own field that resists the change. Otherwise you would get energy for free.'}],
 sim:{
  controls:[{id:'sp',label:'How fast you move the magnet',min:.2,max:2,step:.1,val:1,unit:'',fmt:v=>fmt(v,1)+' x'},{id:'N',label:'Turns in the coil',min:1,max:20,step:1,val:8,unit:''},{id:'mode',label:'Motion',type:'seg',opts:[['osc','Push in and out'],['hold','Hold still inside']],val:'osc'}],
  buttons:[['play','Play']],aspect:.72,
  setup(S){S.ph=0;S.hist=[];S.running=!RM;S.tt=0},
  pos(S){return S.v.mode==='hold'?0:-1.2+1.2*(1-Math.cos(S.ph))},
  flux(x){return 1/Math.pow(1+(x/.45)**2,1.5)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v;let emf=0;
   if(S.running){const x0=this.pos(S);if(v.mode==='osc')S.ph+=dt*v.sp*2.2;S.tt+=dt;const x1=this.pos(S);emf=dt>0?-v.N*(this.flux(x1)-this.flux(x0))/dt*.6:0;S.emf=emf;S.hist.push([S.tt,this.flux(x1),emf]);while(S.hist.length&&S.hist[0][0]<S.tt-6)S.hist.shift()}
   emf=S.emf||0;if(v.mode==='hold'&&S.running)S.emf=0;
   c.clearRect(0,0,w,h);const cy=h*.26,cx=w*.58,sc=w*.18,x=this.pos(S);
   for(let i=0;i<v.N;i++){const xx=cx-36+72*i/Math.max(1,v.N-1);c.strokeStyle=K.gold;c.lineWidth=3;c.beginPath();c.ellipse(xx,cy,8,h*.12,0,0,7);c.stroke()}
   const mx=cx+x*sc;c.fillStyle=K.cr;c.fillRect(mx-90,cy-16,54,32);c.fillStyle=K.pr;c.fillRect(mx-36,cy-16,54,32);label(c,'S',mx-63,cy,'#fff',14,'center',700);label(c,'N',mx-9,cy,'#fff',14,'center',700);
   const gx=cx,gy=cy+h*.2,gr=26;line(c,cx-36,cy+h*.12,cx-36,gy,K.ink,2);line(c,cx+36,cy+h*.12,cx+36,gy,K.ink,2);line(c,cx-36,gy,gx-gr,gy,K.ink,2);line(c,gx+gr,gy,cx+36,gy,K.ink,2);
   c.fillStyle=K.card;c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.arc(gx,gy,gr,0,7);c.fill();c.stroke();const na=clamp(emf/12,-1,1)*1.1;line(c,gx,gy,gx+Math.sin(na)*gr*.9,gy-Math.cos(na)*gr*.9,K.cr,3);
   const bulb=clamp(Math.abs(emf)/10,0,1);dot(c,w*.88,cy,16,withAlpha(K.gold,.15+bulb*.85));c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.arc(w*.88,cy,16,0,7);c.stroke();label(c,'bulb',w*.88,cy+28,K.muted,11,'center');
   const gx2=40,gy2=h*.58,gw=w-60,gh=h*.34,M=mapper(gx2,gy2,gw,gh,S.tt-6,S.tt,-14,14),Mf=mapper(gx2,gy2,gw,gh,S.tt-6,S.tt,-.1,1.1);
   frameBox(c,gx2,gy2,gw,gh,'','time','');line(c,gx2,M.py(0),gx2+gw,M.py(0),K.line,1,[4,4]);
   c.strokeStyle=K.pr;c.lineWidth=2;c.beginPath();S.hist.forEach(([t,f],i)=>{i?c.lineTo(Mf.px(t),Mf.py(f)):c.moveTo(Mf.px(t),Mf.py(f))});c.stroke();
   c.strokeStyle=K.cr;c.lineWidth=2.5;c.beginPath();S.hist.forEach(([t,f,e],i)=>{const y=M.py(clamp(e,-14,14));i?c.lineTo(M.px(t),y):c.moveTo(M.px(t),y)});c.stroke();
   label(c,'flux through coil',gx2+6,gy2+12,K.pr,12,'left',600);label(c,'induced voltage',gx2+6,gy2+28,K.cr,12,'left',600);
  },
  readout(S){const e=S.emf||0;return [['Induced voltage',fmt(e,1)+' V (scaled)'],['Turns',String(S.v.N)],['Flux now',fmt(this.flux(this.pos(S)),2)+' (relative)'],['Current direction',Math.abs(e)<.05?'none':e>0?'one way':'the other way']]},
  tip:'<b class="sim__tip-lead">Try this:</b> notice the red voltage spikes happen where the blue flux curve is steepest, not where it is highest. Switch to "Hold still inside": maximum flux, zero voltage. Double the turns or the speed and the voltage doubles.'
 }},
ac:{title:'AC circuits',lead:'The power from a wall outlet sloshes back and forth 60 times a second. Capacitors and inductors respond to that rhythm in opposite ways.',
 body:`<p><b>Alternating current</b> (AC) follows a sine wave: v(t) = V<sub>peak</sub> sin(2π f t). In the US, f = 60 Hz. The "120 V" on an outlet is the <b>rms</b> value, the equivalent steady voltage for heating:</p>
 <div class="eq">V<sub>rms</sub> = V<sub>peak</sub> / √2<small class="eq__note">so a 120 V outlet actually peaks at about 170 V</small></div>
 <p>A <b>resistor</b> follows the voltage exactly: current and voltage rise and fall together. <b>Inductors</b> and <b>capacitors</b> resist AC with <b>reactance</b>, which depends on frequency:</p>
 <div class="eq">X<sub>L</sub> = 2π f L &nbsp;&nbsp; X<sub>C</sub> = 1 / (2π f C)<small class="eq__note">both in ohms, and I<sub>peak</sub> = V<sub>peak</sub> / X</small></div>
 <p>An inductor fights fast changes, so it blocks high frequencies and its current <b>lags</b> the voltage by 90°. A capacitor blocks steady DC but passes high frequencies, and its current <b>leads</b> by 90°. A remembering trick: ELI the ICE man (in an inductor L, E comes before I; in a capacitor C, I comes before E).</p>
 <p>Put all three in series and at one frequency X<sub>L</sub> = X<sub>C</sub>: <b>resonance</b>, f<sub>0</sub> = 1 / (2π√(LC)). That is how a radio tunes in one station.</p>`,
 keys:['V_rms = V_peak / √2','Resistor: current in step with voltage','Inductor: current lags 90°, X_L grows with f','Capacitor: current leads 90°, X_C shrinks with f'],
 diagTitle:'Current lags voltage in an inductor',
 diag:svgWrap('0 0 420 260',`
  <line x1="30" y1="130" x2="400" y2="130" stroke="var(--muted)" stroke-width="1.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=100;i++){const x=30+i*3.6,y=130-80*Math.sin(i/100*4*Math.PI);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d})()}" fill="none" stroke="var(--pr)" stroke-width="3.5"/>
  <path d="${(()=>{let d='';for(let i=0;i<=100;i++){const x=30+i*3.6,y=130-50*Math.sin(i/100*4*Math.PI-Math.PI/2);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d})()}" fill="none" stroke="var(--cr)" stroke-width="3.5"/>
  <text x="70" y="36" class="diagram__label diagram__label--primary" font-weight="600">voltage</text><text x="140" y="196" class="diagram__label diagram__label--accent" font-weight="600">current, a quarter cycle late</text>
  <line x1="75" y1="232" x2="120" y2="232" stroke="var(--ink)" stroke-width="2" marker-start="url(#ah-ink)" marker-end="url(#ah-ink)"/><text class="diagram__label" x="128" y="237">90° lag</text>`),
 diagText:'<p>The blue voltage peaks first, and the red current reaches its peak a quarter cycle (90°) later. In a capacitor it is the reverse: the current peaks a quarter cycle before the voltage. In a plain resistor the two peaks line up.</p>',
 quiz:[
  {q:'An AC supply peaks at 170 V. What is its rms voltage?',o:['About 120 V','About 240 V','170 V','About 85 V'],a:0,why:'V_rms = V_peak / √2 = 170 / 1.414 ≈ 120 V.'},
  {q:'What is the reactance of a 0.5 H inductor at 60 Hz?',o:['About 188 Ω','About 30 Ω','About 0.0053 Ω','About 377 Ω'],a:0,why:'X_L = 2π f L = 2 x 3.1416 x 60 x 0.5 ≈ 188 Ω.'},
  {q:'In a circuit with only a capacitor, the current:',o:['Leads the voltage by 90°','Lags the voltage by 90°','Is in step with the voltage','Is always zero'],a:0,why:'ICE: in a capacitor, current (I) comes before voltage (E).'}],
 sim:{
  controls:[{id:'el',label:'Component',type:'seg',opts:[['R','Resistor 100 Ω'],['L','Inductor 0.3 H'],['C','Capacitor 50 µF']],val:'L'},{id:'f',label:'Frequency',min:10,max:200,step:5,val:60,unit:'Hz'}],
  buttons:[['play','Play']],aspect:.66,
  setup(S){S.t=0;S.running=!RM},
  calc(v){const Vp=10,w=2*Math.PI*v.f;const X=v.el==='R'?100:v.el==='L'?w*.3:1/(w*50e-6);const ph=v.el==='R'?0:v.el==='L'?-Math.PI/2:Math.PI/2;return{Vp,X,Ip:Vp/X,ph}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,r=this.calc(S.v);if(S.running)S.t+=dt;const om=2*Math.PI*.4,t=S.t;
   c.clearRect(0,0,w,h);
   const pr=Math.min(h*.36,w*.2),pcx=pr+20,pcy=h/2;c.strokeStyle=K.line;c.lineWidth=1;c.beginPath();c.arc(pcx,pcy,pr,0,7);c.stroke();line(c,pcx-pr,pcy,pcx+pr,pcy,K.line,1);line(c,pcx,pcy-pr,pcx,pcy+pr,K.line,1);
   const a=om*t,Il=Math.min(1,r.Ip/.25);arrow(c,pcx,pcy,pcx+pr*Math.cos(a),pcy-pr*Math.sin(a),K.pr,3.5);arrow(c,pcx,pcy,pcx+pr*Il*Math.cos(a+r.ph),pcy-pr*Il*Math.sin(a+r.ph),K.cr,3.5);
   label(c,'phasors',pcx,pcy+pr+14,K.muted,12,'center');
   const gx=pcx+pr+30,gw=w-gx-16,M=mapper(gx,pcy-pr,gw,2*pr,0,2.5,-1.15,1.15);frameBox(c,gx,pcy-pr,gw,2*pr,'','time','');line(c,gx,pcy,gx+gw,pcy,K.line,1,[4,4]);
   plotFn(c,M,u=>Math.sin(a-om*u),0,2.5,K.pr,3,200);plotFn(c,M,u=>Il*Math.sin(a+r.ph-om*u),0,2.5,K.cr,3,200);
   line(c,gx,pcy-pr*Math.sin(a),pcx+pr*Math.cos(a),pcy-pr*Math.sin(a),withAlpha(K.pr,.4),1,[3,3]);
   label(c,'voltage',gx+6,pcy-pr+12,K.pr,12,'left',600);label(c,'current',gx+70,pcy-pr+12,K.cr,12,'left',600);
   label(c,S.v.el==='R'?'In step':S.v.el==='L'?'Current lags by 90°':'Current leads by 90°',16,20,K.ink,15,'left',700);
   label(c,'Slowed down. The real wave repeats '+S.v.f+' times a second.',16,h-10,K.muted,11);
  },
  readout(S){const r=this.calc(S.v);return [[S.v.el==='R'?'Resistance':'Reactance',fmt(r.X,1)+' Ω'],['Peak current',fmt(r.Ip*1000,0)+' mA'],['Peak / rms voltage','10 / '+fmt(10/Math.SQRT2,2)+' V'],['Phase of current',S.v.el==='R'?'0°':S.v.el==='L'?'-90°':'+90°']]},
  tip:'<b class="sim__tip-lead">Try this:</b> pick the inductor and raise the frequency: its reactance climbs and the red current shrinks. Pick the capacitor and do the same: the current grows. The resistor does not care about frequency at all.'
 }}
};
PHYS.add('em',E2);
}
