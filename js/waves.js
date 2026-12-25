/* ---------- waves and sound ---------- */
{
const sinPath=(x0,x1,y0,amp,lam,phase=0,n=120)=>{let d='';for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0-amp*Math.sin(2*Math.PI*(x-x0)/lam+phase);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d};
const W={
wavebasics:{title:'What a wave is',lead:'A wave moves energy from place to place while the stuff it travels through mostly stays put.',
 body:`<p>Flick one end of a rope and a bump runs down it. Each bit of rope only moves up and down, yet the bump travels the whole length. A <b>wave</b> is a traveling disturbance that carries energy, not matter.</p>
 <p>In a <b>transverse</b> wave the medium moves across the direction of travel (rope, light). In a <b>longitudinal</b> wave it moves back and forth along it (sound).</p>
 <p>Four numbers describe a repeating wave:</p>
 <ul class="keys"><li class="keys__item"><b>Amplitude A:</b> how tall the wave is. Bigger means more energy.</li><li class="keys__item"><b>Wavelength λ:</b> distance from one crest to the next.</li><li class="keys__item"><b>Frequency f:</b> crests passing a point per second, in hertz (Hz).</li><li class="keys__item"><b>Period T = 1/f:</b> time for one full cycle.</li></ul>
 <p>One wavelength passes in one period, so the speed is:</p>
 <div class="eq">v = f λ<small class="eq__note">the wave equation. Speed is set by the medium, not by how hard you shake</small></div>
 <p>Shake faster and the frequency goes up, but the speed stays the same, so the wavelength gets shorter.</p>`,
 keys:['Waves carry energy, not matter','Transverse moves across, longitudinal moves along','v = f λ','The medium sets the speed'],
 diagTitle:'Parts of a wave',
 diag:svgWrap('0 0 420 250',`
  <line x1="20" y1="130" x2="400" y2="130" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="${sinPath(20,400,130,70,190)}" fill="none" stroke="var(--pr)" stroke-width="4"/>
  <line x1="67" y1="40" x2="257" y2="40" stroke="var(--cr)" stroke-width="2" marker-start="url(#ah-cr)" marker-end="url(#ah-cr)"/><text x="162" y="30" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="600">wavelength λ</text>
  <line x1="40" y1="130" x2="40" y2="64" stroke="var(--ink)" stroke-width="2" marker-end="url(#ah-ink)"/><text class="diagram__label" x="48" y="104">A</text>
  <text x="162" y="226" text-anchor="middle" class="diagram__label diagram__label--muted">trough</text><text x="257" y="76" text-anchor="middle" class="diagram__label diagram__label--muted">crest</text>
  <text x="20" y="246" class="diagram__label diagram__label--muted">One wavelength passes a point in one period T</text>`),
 diagText:'<p>The crest is the highest point and the trough is the lowest. Amplitude is measured from the middle line to a crest, not crest to trough. Wavelength can be measured between any two matching points, crest to crest being the easiest.</p>',
 quiz:[
  {q:'A wave has a frequency of 5 Hz and a wavelength of 2 m. What is its speed?',o:['10 m/s','2.5 m/s','0.4 m/s','7 m/s'],a:0,why:'v = f λ = 5 x 2 = 10 m/s.'},
  {q:'A ripple crosses a pond and passes a floating leaf. What happens to the leaf?',o:['It bobs up and down and stays in about the same place','It rides the wave all the way to shore','It sinks','It moves against the wave'],a:0,why:'The wave carries energy past the leaf, but the water itself, and the leaf, just move up and down in place.'},
  {q:'You shake a rope faster without changing its tension. What changes?',o:['The wavelength gets shorter','The wave speed increases','The amplitude must decrease','Nothing changes'],a:0,why:'The rope sets the speed. Higher f with the same v means smaller λ, since λ = v / f.'}],
 sim:{
  controls:[{id:'A',label:'Amplitude',min:.1,max:1,step:.05,val:.6,unit:'m'},{id:'lam',label:'Wavelength',min:1,max:6,step:.1,val:3,unit:'m'},{id:'f',label:'Frequency',min:.1,max:1.5,step:.05,val:.5,unit:'Hz'}],
  buttons:[['play','Play']],
  setup(S){S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{A,lam,f}=S.v;if(S.running)S.t+=dt;
   const t=S.t,k=2*Math.PI/lam,om=2*Math.PI*f,pad=24,sc=(w-2*pad)/12,mid=h*.48,ys=Math.min(sc,h*.3);
   const X=x=>pad+x*sc,Y=y=>mid-y*ys,yf=x=>A*Math.sin(k*x-om*t);
   c.clearRect(0,0,w,h);line(c,pad,mid,w-pad,mid,K.line,1,[4,4]);
   c.strokeStyle=K.pr;c.lineWidth=4;c.beginPath();for(let i=0;i<=240;i++){const x=12*i/240;i?c.lineTo(X(x),Y(yf(x))):c.moveTo(X(x),Y(yf(x)))}c.stroke();
   for(let x=0;x<=12;x+=.5)dot(c,X(x),Y(yf(x)),3.5,K.ink);
   const bx=6;dot(c,X(bx),Y(yf(bx)),9,K.cr);line(c,X(bx),Y(A),X(bx),Y(-A),K.cr,1,[3,4]);label(c,'this bead only moves up and down',X(bx)+12,Y(-A)+14,K.cr,12);
   let cx=((om*t/k+lam/4)%lam);for(let x=cx;x<=12;x+=lam){label(c,'crest',X(x),Y(A)-14,K.muted,11,'center');}
   const c0=cx+lam<=12?cx:null;if(c0!==null){const y0=Y(A)-30;line(c,X(c0),y0,X(c0+lam),y0,K.gold,2);label(c,'λ = '+fmt(lam,1)+' m',X(c0+lam/2),y0-10,K.gold,12,'center',600)}
   const v=f*lam;arrow(c,w-150,h-22,w-150+Math.min(120,v*25),h-22,K.pr,3);label(c,'v = '+fmt(v,2)+' m/s',w-154,h-22,K.pr,13,'right',600);
   for(let m=0;m<=12;m+=2)label(c,m+' m',X(m),h-8,K.muted,11,'center');
  },
  readout(S){const {lam,f}=S.v;return [['Speed v = fλ',fmt(f*lam,2)+' m/s'],['Period T',fmt(1/f,2)+' s'],['Wave number k',fmt(2*Math.PI/lam,2)+' rad/m'],['ω',fmt(2*Math.PI*f,2)+' rad/s']]},
  tip:'<b class="sim__tip-lead">Try this:</b> watch the red bead. It never travels sideways even though the crests run past it. Double the frequency and see the speed readout double too, because here you set λ yourself. On a real rope, λ would shrink instead.'
 }},
sound:{title:'Sound and hearing',lead:'Sound is a pressure wave: air molecules bunching up and spreading out, passing the push along to your eardrum.',
 body:`<p>A speaker cone pushes forward and squeezes the air in front of it into a <b>compression</b>. Then it pulls back and leaves a thinned-out <b>rarefaction</b>. Those pulses travel outward as a <b>longitudinal</b> wave. Each molecule just jiggles back and forth.</p>
 <div class="eq">v ≈ 343 m/s<small class="eq__note">speed of sound in air at about 20 °C. Faster in water (about 1,480 m/s) and steel (about 5,900 m/s)</small></div>
 <p>Sound needs a medium. In the vacuum of space there is nothing to compress, so there is no sound.</p>
 <p>What you hear maps onto the wave:</p>
 <ul class="keys"><li class="keys__item"><b>Pitch</b> is frequency. People hear roughly 20 Hz to 20,000 Hz.</li><li class="keys__item"><b>Loudness</b> is amplitude (pressure swing), measured in decibels. Every +10 dB is 10 times the intensity.</li></ul>
 <p>The same v = f λ works here. A 343 Hz tone has a wavelength of exactly 1 m in air.</p>`,
 keys:['Sound is a longitudinal pressure wave','It needs air, water or a solid to travel','Pitch is frequency, loudness is amplitude','About 343 m/s in room temperature air'],
 diagTitle:'Compressions and rarefactions',
 diag:svgWrap('0 0 420 260',`
  ${(()=>{let s='';for(let r=0;r<6;r++)for(let i=0;i<46;i++){const x0=20+i*8.4,x=x0+6*Math.sin(2*Math.PI*x0/130);s+=`<circle cx="${x.toFixed(1)}" cy="${30+r*16}" r="2.6" fill="var(--pr)"/>`}return s})()}
  <path d="${sinPath(20,400,200,40,130,Math.PI/2)}" fill="none" stroke="var(--cr)" stroke-width="3"/>
  <line x1="20" y1="200" x2="400" y2="200" stroke="var(--muted)" stroke-dasharray="4 4"/>
  <text x="20" y="150" class="diagram__label diagram__label--muted">pressure</text>
  <text x="85" y="254" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="600">high</text><text x="150" y="254" text-anchor="middle" class="diagram__label diagram__label--muted">low</text><text x="215" y="254" text-anchor="middle" class="diagram__label diagram__label--accent" font-weight="600">high</text><text x="280" y="254" text-anchor="middle" class="diagram__label diagram__label--muted">low</text>`),
 diagText:'<p>The dots are air molecules. Where they crowd together the pressure is high (a compression), and where they spread apart it is low (a rarefaction). The red curve plots that pressure. It looks like a transverse wave, but the molecules only ever move left and right.</p>',
 quiz:[
  {q:'A 686 Hz tone travels through air at 343 m/s. What is its wavelength?',o:['0.5 m','2 m','235,298 m','0.05 m'],a:0,why:'λ = v / f = 343 / 686 = 0.5 m.'},
  {q:'Why is there no sound in outer space?',o:['There is no medium for the pressure wave to travel through','It is too cold for sound','Sound is blocked by radiation','Sound travels too fast to hear'],a:0,why:'Sound is molecules pushing on molecules. A vacuum has almost none, so the wave cannot travel.'},
  {q:'Two notes have the same loudness but one sounds higher. What is different?',o:['Its frequency is higher','Its amplitude is higher','Its speed is higher','Its medium is different'],a:0,why:'Pitch is set by frequency. Both travel at the same speed in the same air.'}],
 sim:{
  controls:[{id:'f',label:'Pitch (frequency)',min:100,max:1000,step:10,val:343,unit:'Hz'},{id:'amp',label:'Loudness',min:.1,max:1,step:.05,val:.6,unit:''}],
  buttons:[['play','Play'],['tone','Hear it']],
  setup(S){S.t=0;S.running=!RM;S.osc=null},
  btn(S,id){if(id!=='tone')return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   try{if(S.osc){S.osc.stop();S.osc=null;document.getElementById('b-tone').textContent='Hear it';return}
    S.ac=S.ac||new AC();const o=S.ac.createOscillator(),g=S.ac.createGain();o.type='sine';o.frequency.value=S.v.f;g.gain.value=.08*S.v.amp;o.connect(g).connect(S.ac.destination);o.start();S.osc=o;S.gain=g;document.getElementById('b-tone').textContent='Stop sound';
    const stop=()=>{try{o.stop()}catch(e){}S.osc=null};addEventListener('hashchange',stop,{once:true});setTimeout(()=>{if(S.osc===o){stop();const b=document.getElementById('b-tone');if(b)b.textContent='Hear it'}},4000)}catch(e){}},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{f,amp}=S.v;if(S.running)S.t+=dt;
   if(S.osc){try{S.osc.frequency.value=f;S.gain.gain.value=.08*amp}catch(e){}}
   const lam=343/f,span=3,pad=20,sc=(w-2*pad)/span,ph=2*Math.PI*.7*S.t,k=2*Math.PI/lam;
   c.clearRect(0,0,w,h);
   c.fillStyle=K.ink;c.fillRect(4,h*.06,12,h*.5);
   const cols=Math.round(w/7),rows=9,top=h*.08,rh=h*.48/rows;
   for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const x0=span*i/cols,dx=amp*.06*Math.sin(k*x0-ph);dot(c,pad+(x0+dx)*sc,top+r*rh+((i*7+r*3)%5),2.4,K.pr)}
   const gy=h*.62,gh=h*.3,M=mapper(pad,gy,w-2*pad,gh,0,span,-1.1,1.1);frameBox(c,pad,gy,w-2*pad,gh,'Air pressure','distance (m)','');
   line(c,pad,M.py(0),w-pad,M.py(0),K.line,1,[4,4]);plotFn(c,M,x=>-amp*Math.cos(k*x-ph),0,span,K.cr,2.5,300);
   if(lam<span){const y0=gy+12;const x0=((ph/k)%lam);line(c,M.px(x0),y0,M.px(x0+lam),y0,K.gold,2);label(c,'λ = '+fmt(lam,2)+' m',M.px(x0+lam/2),y0+12,K.gold,12,'center',600)}
   label(c,'Motion shown in slow motion. Real air does this '+f+' times a second.',pad,h-6,K.muted,11);
  },
  readout(S){const f=S.v.f;return [['Wavelength',fmt(343/f,2)+' m'],['Period',fmt(1000/f,2)+' ms'],['Speed in air','343 m/s'],['Pitch',f<250?'low':f<600?'middle':'high']]},
  tip:'<b class="sim__tip-lead">Try this:</b> press Hear it, then slide the pitch up and listen as the compressions crowd together. At 343 Hz the wavelength is exactly 1 m. Turn your volume down first, the tone plays for 4 seconds.'
 }},
standing:{title:'Standing waves and music',lead:'Pluck a guitar string and only certain waves fit. Those are the notes it can play.',
 body:`<p>A string is tied down at both ends, so the ends cannot move. Waves bounce back and forth and overlap with their own reflections. Only waves that fit a whole number of half-wavelengths survive. They form a <b>standing wave</b> that vibrates in place.</p>
 <div class="eq">λ<sub>n</sub> = 2L / n &nbsp;&nbsp; f<sub>n</sub> = n v / 2L<small class="eq__note">n = 1, 2, 3 ... L = string length, v = wave speed on the string</small></div>
 <p>Points that never move are <b>nodes</b>. Points that swing the most are <b>antinodes</b>. The n = 1 mode is the <b>fundamental</b>, the note you hear. Higher modes are <b>harmonics</b> at 2, 3, 4 times that frequency, and their mix is what makes a guitar sound different from a piano.</p>
 <p>Tighten the string and v goes up, so the pitch rises. Press a fret and you shorten L, so the pitch rises too.</p>`,
 keys:['Fixed ends force nodes at both ends','Only whole numbers of half-wavelengths fit','f_n = n v / 2L','Harmonics are whole-number multiples of the fundamental'],
 diagTitle:'The first three modes',
 diag:svgWrap('0 0 420 300',`
  ${[1,2,3].map((n,i)=>{const y=60+i*85,amp=26;let d1='',d2='';for(let j=0;j<=80;j++){const x=40+j*4.25,s=Math.sin(n*Math.PI*j/80);d1+=(j?'L':'M')+x.toFixed(1)+' '+(y-amp*s).toFixed(1);d2+=(j?'L':'M')+x.toFixed(1)+' '+(y+amp*s).toFixed(1)}
   let nodes='';for(let k=0;k<=n;k++)nodes+=`<circle cx="${40+340*k/n}" cy="${y}" r="5" fill="var(--cr)"/>`;
   return `<path d="${d1}" fill="none" stroke="var(--pr)" stroke-width="3"/><path d="${d2}" fill="none" stroke="var(--pr)" stroke-width="3" stroke-dasharray="5 4" opacity=".6"/>${nodes}<text class="diagram__label" x="40" y="${y-34}" font-weight="600">n = ${n}</text><text x="380" y="${y-34}" text-anchor="end" class="diagram__label diagram__label--muted">${n===1?'fundamental, f₁':n+' x f₁'}</text>`}).join('')}
  <text x="40" y="292" class="diagram__label diagram__label--accent" font-weight="600">red dots: nodes, never move</text>`),
 diagText:'<p>Each mode fits one more half-wavelength than the one above it. The fundamental has nodes only at the ends. The second harmonic adds a node in the middle and vibrates twice as fast. A plucked string plays all of these at once, loudest at the fundamental.</p>',
 quiz:[
  {q:'A string 0.5 m long has a wave speed of 200 m/s. What is its fundamental frequency?',o:['200 Hz','100 Hz','400 Hz','50 Hz'],a:0,why:'f₁ = v / 2L = 200 / (2 x 0.5) = 200 Hz.'},
  {q:'A string\'s fundamental is 110 Hz. What is the frequency of its third harmonic?',o:['330 Hz','36.7 Hz','113 Hz','220 Hz'],a:0,why:'The nth harmonic is n times the fundamental: 3 x 110 = 330 Hz.'},
  {q:'What is a node on a standing wave?',o:['A point that does not move at all','The highest point of the wave','A point that moves the most','Where the wave starts'],a:0,why:'At a node the two overlapping waves always cancel, so the string stays still there.'}],
 sim:{
  controls:[{id:'n',label:'Harmonic n',min:1,max:8,step:1,val:2,unit:''},{id:'L',label:'String length',min:.3,max:1,step:.01,val:.65,unit:'m'},{id:'vw',label:'Wave speed on string',min:50,max:400,step:5,val:250,unit:'m/s'},{id:'parts',label:'Show',type:'seg',opts:[['one','Standing wave'],['two','The two traveling waves']],val:'one'}],
  buttons:[['play','Play']],
  setup(S){S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{n,L}=S.v;if(S.running)S.t+=dt;
   const ph=2*Math.PI*.6*S.t,pad=30,x0=pad,x1=pad+(w-2*pad)*L,mid=h*.48,amp=h*.26,X=u=>x0+(x1-x0)*u;
   c.clearRect(0,0,w,h);
   c.fillStyle=K.ink;c.fillRect(x0-8,mid-40,8,80);c.fillRect(x1,mid-40,8,80);
   plotFn(c,{px:X,py:y=>mid-y},u=>amp*Math.sin(n*Math.PI*u),0,1,K.line,1.5,200,[4,4]);plotFn(c,{px:X,py:y=>mid-y},u=>-amp*Math.sin(n*Math.PI*u),0,1,K.line,1.5,200,[4,4]);
   if(S.v.parts==='two'){plotFn(c,{px:X,py:y=>mid-y},u=>amp/2*Math.sin(n*Math.PI*u-ph),0,1,K.gold,2,200);plotFn(c,{px:X,py:y=>mid-y},u=>amp/2*Math.sin(n*Math.PI*u+ph),0,1,K.cr,2,200)}
   plotFn(c,{px:X,py:y=>mid-y},u=>amp*Math.sin(n*Math.PI*u)*Math.cos(ph),0,1,K.pr,4,300);
   for(let k=0;k<=n;k++)dot(c,X(k/n),mid,6,K.cr);
   for(let k=0;k<n;k++)label(c,'A',X((k+.5)/n),mid-amp-14,K.muted,12,'center',600);
   label(c,'red dots: nodes   A: antinodes',pad,h-12,K.muted,12);
   if(S.v.parts==='two')label(c,'gold and red waves travel opposite ways; their sum is blue',pad,20,K.muted,12);
  },
  readout(S){const {n,L,vw}=S.v;return [['Frequency f',fmt(n*vw/(2*L),0)+' Hz'],['Wavelength',fmt(2*L/n,2)+' m'],['Fundamental f₁',fmt(vw/(2*L),0)+' Hz'],['Nodes',String(n+1)]]},
  tip:'<b class="sim__tip-lead">Try this:</b> step n from 1 to 4 and watch the frequency go up by the same amount each time. Switch to "The two traveling waves" to see two ordinary waves running in opposite directions add up to one that stands still.'
 }},
doppler:{title:'The Doppler effect',lead:'An ambulance siren sounds higher as it comes toward you and lower as it drives away. The siren never changes. The spacing of the waves does.',
 body:`<p>A moving source chases its own waves on one side and runs away from them on the other. In front, the crests bunch up: shorter wavelength, higher frequency. Behind, they stretch out: longer wavelength, lower frequency.</p>
 <div class="eq">f' = f · v / (v ∓ v<sub>s</sub>)<small class="eq__note">v = speed of sound, v<sub>s</sub> = speed of the source. Use minus when it is coming toward you, plus when it is moving away</small></div>
 <p>If the source reaches the speed of sound, the crests pile up into a single shock front. Faster than that, they form a cone that sweeps across the ground as a <b>sonic boom</b>.</p>
 <p>Light does this too. Galaxies moving away from us look redder (redshift), which is how we know the universe is expanding. Police radar uses it to measure your speed.</p>`,
 keys:['Approaching source: higher frequency','Receding source: lower frequency','The source frequency itself never changes','Faster than sound makes a shock wave'],
 diagTitle:'Waves from a moving source',
 diag:svgWrap('0 0 420 260',`
  ${[0,1,2,3,4].map(i=>{const r=22+i*24,cx=250-i*14;return `<circle cx="${cx}" cy="130" r="${r}" fill="none" stroke="var(--pr)" stroke-width="2"/>`}).join('')}
  <circle cx="262" cy="130" r="8" fill="var(--cr)"/><line x1="272" y1="130" x2="320" y2="130" stroke="var(--cr)" stroke-width="3" marker-end="url(#ah-cr)"/>
  <text x="400" y="40" text-anchor="end" class="diagram__label diagram__label--accent" font-weight="600">ahead: crests bunched</text><text x="400" y="60" text-anchor="end" class="diagram__label diagram__label--accent">higher pitch</text>
  <text x="16" y="40" class="diagram__label diagram__label--primary" font-weight="600">behind: spread out</text><text x="16" y="60" class="diagram__label diagram__label--primary">lower pitch</text>
  <text x="210" y="252" text-anchor="middle" class="diagram__label diagram__label--muted">each ring started where the source was</text>`),
 diagText:'<p>The red dot is the source moving right. Each blue circle is a crest it sent out earlier, centered on where the source was at that moment. Because the source keeps moving, the circles are not centered on each other: tightly spaced on the right, widely spaced on the left.</p>',
 quiz:[
  {q:'A siren at 500 Hz moves toward you at 34.3 m/s. Sound travels at 343 m/s. What frequency do you hear?',o:['About 556 Hz','About 455 Hz','500 Hz','About 550 Hz'],a:0,why:"f' = 500 x 343 / (343 - 34.3) = 500 x 343 / 308.7 ≈ 556 Hz."},
  {q:'As a train passes you and moves away, its horn sounds:',o:['Lower than its real pitch','Higher than its real pitch','The same as its real pitch','Louder and higher'],a:0,why:'Moving away stretches the waves behind it, so the wavelength is longer and the frequency you hear is lower.'},
  {q:'What causes a sonic boom?',o:['The source moving faster than sound, so its waves pile into a shock cone','The engine getting louder','Sound reflecting off clouds','The plane breaking the air'],a:0,why:'Above the speed of sound the source outruns its own waves, and their crests stack into one strong front.'}],
 sim:{
  controls:[{id:'ms',label:'Source speed (fraction of sound speed)',min:0,max:1.5,step:.05,val:.5,unit:'',fmt:v=>fmt(v,2)+' x'},{id:'f',label:'Siren frequency',min:200,max:800,step:10,val:440,unit:'Hz'}],
  buttons:[['play','Play'],['reset','Restart']],
  aspect:.6,
  setup(S){this.reset(S);S.running=!RM},
  reset(S){S.t=0;S.fronts=[];S.lastE=-1},
  change(S,id){if(id==='ms')this.reset(S)},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,ms=S.v.ms,cw=110,per=.32;if(S.running)S.t+=dt;
   const span=w*.9/(cw*1),dur=Math.max(4,(w*.8)/(Math.max(ms,.15)*cw));let tt=S.t%dur;if(S.t>dur&&tt<dt*1.5)this.reset(S),tt=0;
   const sx=t=>w*.1+ms*cw*t;
   if(S.running&&(S.lastE<0||tt-S.lastE>=per)){S.fronts.push([sx(tt),tt]);S.lastE=tt}
   c.clearRect(0,0,w,h);const cy=h*.5;
   S.fronts=S.fronts.filter(([x,te])=>(tt-te)*cw<w*1.2);
   for(const [x,te] of S.fronts){const r=(tt-te)*cw;c.strokeStyle=K.pr;c.lineWidth=2;c.globalAlpha=Math.max(.15,1-r/(w*1.1));c.beginPath();c.arc(x,cy,Math.max(.1,r),0,7);c.stroke();c.globalAlpha=1}
   const px=sx(tt);dot(c,px,cy,9,K.cr);if(ms>0)arrow(c,px+12,cy,px+12+Math.min(60,ms*50),cy,K.cr,3);
   const ear=(x,txt,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,cy+h*.3,10,0,7);c.fill();label(c,txt,x,cy+h*.3+22,col,12,x<w/2?'left':'right',600)};
   const fa=ms<1?S.v.f/(1-ms):Infinity,fb=S.v.f/(1+ms);
   ear(w-24,'ahead hears '+(isFinite(fa)?fmt(fa,0)+' Hz':'a boom'),K.cr);ear(24,'behind hears '+fmt(fb,0)+' Hz',K.pr);
   if(ms>1)label(c,'Faster than sound: shock cone',16,20,K.cr,14,'left',700);
  },
  readout(S){const ms=S.v.ms,f=S.v.f;return [['Source speed',fmt(ms*343,0)+' m/s'],['Heard ahead',ms<1?fmt(f/(1-ms),0)+' Hz':'shock wave'],['Heard behind',fmt(f/(1+ms),0)+' Hz'],['Actual siren',f+' Hz']]},
  tip:'<b class="sim__tip-lead">Try this:</b> with the source still (0), the rings are centered and both listeners hear the true pitch. Speed it up and watch the rings crowd ahead. Push past 1.0 and the rings fall behind the source and stack into a V: the sonic boom.'
 }}
};
PHYS.add('waves',W);
}
