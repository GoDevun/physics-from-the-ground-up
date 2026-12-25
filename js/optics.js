/* ---------- optics and light ---------- */
{
const wlColor=(nm,a=1)=>{let r=0,g=0,b=0;if(nm<440){r=-(nm-440)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=-(nm-510)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=-(nm-645)/65}else r=1;return `rgba(${Math.round(r*255)},${Math.round(g*255)},${Math.round(b*255)},${a})`};
const MED={air:[1,'Air'],water:[1.33,'Water'],glass:[1.5,'Glass'],diamond:[2.42,'Diamond']};
const O={
refraction:{title:'Reflection and refraction',lead:'Light bounces off surfaces at a matching angle, and bends when it crosses into a new material because it changes speed.',
 body:`<p><b>Reflection:</b> the angle of reflection equals the angle of incidence. Both are measured from the <b>normal</b>, an imaginary line perpendicular to the surface.</p>
 <p><b>Refraction:</b> light slows down in materials. The <b>index of refraction</b> n tells you by how much: v = c / n. Air is about 1.00, water 1.33, glass about 1.5, diamond 2.42. When light crosses a boundary at an angle, the change in speed bends it. <b>Snell's law</b>:</p>
 <div class="eq">n<sub>1</sub> sin θ<sub>1</sub> = n<sub>2</sub> sin θ<sub>2</sub></div>
 <p>Going into a slower material (bigger n), light bends <b>toward</b> the normal. Going into a faster one, it bends <b>away</b>.</p>
 <p>From a slow material into a fast one, past a certain <b>critical angle</b> the light cannot get out at all. It all reflects back. This is <b>total internal reflection</b>, and it is how fiber optic cables trap light for miles.</p>
 <div class="eq">sin θ<sub>c</sub> = n<sub>2</sub> / n<sub>1</sub><small class="eq__note">only possible when n<sub>1</sub> &gt; n<sub>2</sub></small></div>`,
 keys:['Angles are measured from the normal','Angle in equals angle out for reflection','n₁ sin θ₁ = n₂ sin θ₂','Total internal reflection past the critical angle'],
 diagTitle:'A ray entering water',
 diag:svgWrap('0 0 420 280',`
  <rect x="0" y="140" width="420" height="140" fill="var(--pr)" opacity=".15"/>
  <line x1="0" y1="140" x2="420" y2="140" stroke="var(--ink)" stroke-width="2"/>
  <line x1="210" y1="20" x2="210" y2="270" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 5"/><text x="216" y="34" class="diagram__label diagram__label--muted">normal</text>
  <line x1="110" y1="40" x2="208" y2="138" stroke="var(--cr)" stroke-width="4" marker-end="url(#ah-cr)"/>
  <line x1="212" y1="138" x2="300" y2="50" stroke="var(--cr)" stroke-width="2" opacity=".5" marker-end="url(#ah-cr)"/>
  <line x1="210" y1="140" x2="273" y2="262" stroke="var(--cr)" stroke-width="4" marker-end="url(#ah-cr)"/>
  <path d="M210 90 A50 50 0 0 0 175 105" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="diagram__label" x="178" y="82">θ₁</text>
  <path d="M210 195 A55 55 0 0 0 235 189" fill="none" stroke="var(--ink)" stroke-width="2"/><text class="diagram__label" x="226" y="214">θ₂</text>
  <text class="diagram__label" x="16" y="30" font-weight="600">air, n = 1.00</text><text x="16" y="266" class="diagram__label diagram__label--primary" font-weight="600">water, n = 1.33</text>
  <text x="304" y="74" class="diagram__label diagram__label--muted">reflected</text><text x="16" y="240" class="diagram__label diagram__label--accent">bends toward the normal</text>`),
 diagText:'<p>Part of the light reflects at the same 45° angle it came in at. The rest enters the water, slows down and bends toward the normal, to about 32°. This bending is why a straw looks broken where it enters a glass of water.</p>',
 quiz:[
  {q:'Light goes from air into water (n = 1.33) at 30° from the normal. What is the refracted angle?',o:['About 22°','About 30°','About 42°','About 18°'],a:0,why:'sin θ₂ = sin 30° / 1.33 = 0.5 / 1.33 = 0.376, so θ₂ ≈ 22°.'},
  {q:'What is the critical angle for light going from glass (n = 1.5) into air?',o:['About 42°','About 48°','About 34°','There is none'],a:0,why:'sin θc = 1.00 / 1.5 = 0.667, so θc ≈ 41.8°.'},
  {q:'How fast does light travel in water (n = 1.33)?',o:['About 2.26 x 10⁸ m/s','3.00 x 10⁸ m/s','About 3.99 x 10⁸ m/s','About 1.33 x 10⁸ m/s'],a:0,why:'v = c / n = 3.00 x 10⁸ / 1.33 ≈ 2.26 x 10⁸ m/s.'}],
 sim:{
  controls:[{id:'th',label:'Angle of incoming light',min:0,max:89,step:1,val:45,unit:'°'},{id:'m1',label:'Top material',type:'seg',opts:[['air','Air'],['water','Water'],['glass','Glass']],val:'air'},{id:'m2',label:'Bottom material',type:'seg',opts:[['air','Air'],['water','Water'],['glass','Glass'],['diamond','Diamond']],val:'water'}],
  buttons:[],aspect:.72,
  setup(S){},
  calc(v){const n1=MED[v.m1][0],n2=MED[v.m2][0],s=n1*Math.sin(v.th*Math.PI/180)/n2,tir=s>1;return{n1,n2,tir,t2:tir?null:Math.asin(s)*180/Math.PI,tc:n1>n2?Math.asin(n2/n1)*180/Math.PI:null}},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,v=S.v,r=this.calc(v),cx=w/2,cy=h/2,L=Math.min(w,h)*.46,a=v.th*Math.PI/180;
   c.clearRect(0,0,w,h);const tint=n=>withAlpha(K.pr,(n-1)*.22);c.fillStyle=tint(r.n1);c.fillRect(0,0,w,cy);c.fillStyle=tint(r.n2);c.fillRect(0,cy,w,h-cy);
   line(c,0,cy,w,cy,K.ink,2);line(c,cx,10,cx,h-10,K.muted,1.5,[6,5]);
   const ix=cx-L*Math.sin(a),iy=cy-L*Math.cos(a);c.save();c.shadowColor=K.cr;c.shadowBlur=8;arrow(c,ix,iy,cx,cy,K.cr,4,13);c.restore();
   const refl=r.tir?1:Math.min(1,.08+((r.n1-r.n2)/(r.n1+r.n2))**2*3+(v.th>60?(v.th-60)/40:0));
   c.globalAlpha=clamp(refl,.15,1);arrow(c,cx,cy,cx+L*Math.sin(a),cy-L*Math.cos(a),K.cr,r.tir?4:2.5,11);c.globalAlpha=1;
   if(!r.tir){const b=r.t2*Math.PI/180;arrow(c,cx,cy,cx+L*Math.sin(b),cy+L*Math.cos(b),K.cr,4,13);c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.arc(cx,cy,48,Math.PI/2-b,Math.PI/2);c.stroke();label(c,'θ₂ = '+fmt(r.t2,1)+'°',cx+14,cy+66,K.ink,14,'left',700)}
   c.strokeStyle=K.ink;c.lineWidth=2;c.beginPath();c.arc(cx,cy,56,-Math.PI/2-a,-Math.PI/2);c.stroke();label(c,'θ₁ = '+fmt(v.th,0)+'°',cx-14,cy-72,K.ink,14,'right',700);
   label(c,MED[v.m1][1]+', n = '+fmt(r.n1,2),14,22,K.ink,14,'left',600);label(c,MED[v.m2][1]+', n = '+fmt(r.n2,2),14,h-16,K.ink,14,'left',600);
   if(r.tir)label(c,'Total internal reflection',w-14,22,K.cr,15,'right',700);
  },
  readout(S){const r=this.calc(S.v);return [['Refracted angle',r.tir?'none (all reflected)':fmt(r.t2,1)+'°'],['Critical angle',r.tc==null?'none':fmt(r.tc,1)+'°'],['Speed in bottom',fmt(3/r.n2,2)+' x 10⁸ m/s'],['Bends',r.n2>r.n1?'toward normal':r.n2<r.n1?'away from normal':'not at all']]},
  tip:'<b class="sim__tip-lead">Try this:</b> set the top to glass and the bottom to air, then raise the angle. Past about 42° the light can no longer escape and it all reflects. Diamond\'s huge n is what traps light inside it and makes it sparkle.'
 }},
lenses:{title:'Mirrors and lenses',lead:'A curved piece of glass bends every ray from an object so they meet again, forming an image. Cameras, glasses and your own eyes all work this way.',
 body:`<p>A <b>converging</b> (convex) lens bends parallel rays inward so they cross at the <b>focal point</b>, a distance f from the lens. A <b>diverging</b> (concave) lens spreads them out as if they came from a focal point on the near side. Curved mirrors do the same by reflection.</p>
 <p>Where the image forms is given by the <b>thin lens equation</b>:</p>
 <div class="eq">1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> &nbsp;&nbsp; m = -d<sub>i</sub> / d<sub>o</sub><small class="eq__note">d<sub>o</sub> = object distance, d<sub>i</sub> = image distance, m = magnification. Diverging lenses have negative f</small></div>
 <p>Signs tell the story. Positive d<sub>i</sub> means a <b>real</b> image on the far side that you could project on a screen. Negative d<sub>i</sub> means a <b>virtual</b> image you only see by looking through the lens. Negative m means upside down.</p>
 <p>Three easy rays find any image: one parallel to the axis bends through the focal point, one through the center goes straight, and one through the near focal point comes out parallel.</p>`,
 keys:['Converging lenses focus light, diverging lenses spread it','1/f = 1/dₒ + 1/dᵢ','Real images are inverted and can be projected','An object inside f gives a magnified virtual image'],
 diagTitle:'Three rays find the image',
 diag:svgWrap('0 0 420 260',`
  <line x1="10" y1="140" x2="410" y2="140" stroke="var(--muted)" stroke-width="1.5"/>
  <ellipse cx="210" cy="140" rx="12" ry="100" fill="var(--pr)" opacity=".25" stroke="var(--pr)" stroke-width="2"/>
  <circle cx="150" cy="140" r="4" fill="var(--ink)"/><circle cx="270" cy="140" r="4" fill="var(--ink)"/><text x="150" y="160" text-anchor="middle" class="diagram__label diagram__label--muted">F</text><text x="270" y="160" text-anchor="middle" class="diagram__label diagram__label--muted">F</text>
  <line x1="90" y1="140" x2="90" y2="80" stroke="var(--cr)" stroke-width="5" marker-end="url(#ah-cr)"/><text x="90" y="70" text-anchor="middle" class="diagram__label diagram__label--accent">object</text>
  <line x1="330" y1="140" x2="330" y2="200" stroke="var(--cr)" stroke-width="5" opacity=".7" marker-end="url(#ah-cr)"/><text x="330" y="222" text-anchor="middle" class="diagram__label diagram__label--accent">image</text>
  <path d="M90 80 L210 80 L330 200" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M90 80 L330 200" fill="none" stroke="var(--gold)" stroke-width="1.8"/>
  <path d="M90 80 L210 200 L330 200" fill="none" stroke="var(--pr)" stroke-width="1.8"/>
  <text x="16" y="250" class="diagram__label diagram__label--muted">object at 2f: inverted image at 2f, same size</text>`),
 diagText:'<p>The black ray starts parallel and bends through the far focal point. The gold ray goes straight through the center. The blue ray passes through the near focal point and leaves parallel. All three meet at the same spot: the tip of the image. Here the object is at twice the focal length, so the image is the same size and upside down.</p>',
 quiz:[
  {q:'A lens has f = 10 cm and an object is 30 cm away. Where is the image?',o:['15 cm on the far side','30 cm on the far side','7.5 cm on the far side','20 cm on the same side'],a:0,why:'1/dᵢ = 1/10 - 1/30 = 2/30, so dᵢ = 15 cm. Positive, so it is real and on the far side.'},
  {q:'For that same lens and object, what is the magnification?',o:['-0.5, inverted and half size','+0.5, upright and half size','-2, inverted and twice as big','+3'],a:0,why:'m = -dᵢ/dₒ = -15/30 = -0.5. The minus means upside down.'},
  {q:'You hold a magnifying glass close to a bug, inside the focal length. The image is:',o:['Virtual, upright and magnified','Real, inverted and smaller','Real, upright and magnified','There is no image'],a:0,why:'With dₒ < f, the lens equation gives a negative dᵢ: a virtual, upright, magnified image. That is how a magnifier works.'}],
 sim:{
  controls:[{id:'kind',label:'Lens',type:'seg',opts:[['conv','Converging'],['div','Diverging']],val:'conv'},{id:'f',label:'Focal length',min:5,max:25,step:1,val:12,unit:'cm'},{id:'d',label:'Object distance',min:3,max:45,step:.5,val:30,unit:'cm'}],
  buttons:[],aspect:.62,
  setup(S){},
  calc(v){const f=v.kind==='conv'?v.f:-v.f,d=v.d,di=Math.abs(d-f)<1e-6?Infinity:1/(1/f-1/d),m=-di/d;return{f,d,di,m}},
  frame(S){
   const c=S.ctx,w=S.w,h=S.h,r=this.calc(S.v),cx=w*.42,ay=h*.55,sc=Math.min(w*.4/50,9),X=x=>cx+x*sc,ho=h*.22,Y=y=>ay-y;
   c.clearRect(0,0,w,h);line(c,0,ay,w,ay,K.muted,1.5);
   c.fillStyle=withAlpha(K.pr,.2);c.strokeStyle=K.pr;c.lineWidth=2;c.beginPath();if(S.v.kind==='conv'){c.ellipse(cx,ay,10,h*.42,0,0,7)}else{c.moveTo(cx-12,ay-h*.42);c.lineTo(cx+12,ay-h*.42);c.quadraticCurveTo(cx+2,ay,cx+12,ay+h*.42);c.lineTo(cx-12,ay+h*.42);c.quadraticCurveTo(cx-2,ay,cx-12,ay-h*.42)}c.fill();c.stroke();
   for(const s of [-1,1]){dot(c,X(s*Math.abs(r.f)),ay,4,K.ink);label(c,'F',X(s*Math.abs(r.f)),ay+16,K.muted,12,'center')}
   const ox=X(-r.d);arrow(c,ox,ay,ox,Y(ho),K.cr,5,13);label(c,'object',ox,Y(ho)-12,K.cr,12,'center',600);
   const tipY=Y(ho),far=w+50;
   const ray=(pts,col,dashBack)=>{c.strokeStyle=col;c.lineWidth=1.8;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
   // ray 1: parallel then through/away from focal point
   const p1=[ox,tipY],l1=[cx,tipY];const dirx=1,slope1=(ay-tipY)/(X(r.f)-cx);ray([p1,l1,[far,tipY+slope1*(far-cx)]],K.ink);
   // ray 2: through center
   const s2=(ay-tipY)/(cx-ox);ray([p1,[far,tipY+s2*(far-ox)]],K.gold);
   if(isFinite(r.di)){const ix=X(r.di),hi=ho*r.m;
    if(r.di<0){c.setLineDash([4,5]);line(c,cx,tipY,ix,Y(hi),withAlpha(K.ink,.6),1.4,[4,5]);line(c,ox,tipY,ix,Y(hi),withAlpha(K.gold,.8),1.4,[4,5]);c.setLineDash([])}
    if(ix>-50&&ix<w+50){c.globalAlpha=r.di<0?.55:1;arrow(c,ix,ay,ix,Y(hi),K.cr,5,13);c.globalAlpha=1;label(c,r.di<0?'virtual image':'real image',ix,Y(hi)+(hi>0?-12:14),K.cr,12,'center',600)}}
   label(c,isFinite(r.di)?'dᵢ = '+fmt(r.di,1)+' cm, m = '+fmt(r.m,2):'Object at the focal point: rays come out parallel, no image',14,20,K.ink,14,'left',700);
  },
  readout(S){const r=this.calc(S.v);return [['Image distance',isFinite(r.di)?fmt(r.di,1)+' cm':'at infinity'],['Magnification',isFinite(r.m)?fmt(r.m,2)+' x':'none'],['Image type',!isFinite(r.di)?'none':(r.di>0?'real':'virtual')],['Orientation',!isFinite(r.m)?'none':r.m<0?'upside down':'upright']]},
  tip:'<b class="sim__tip-lead">Try this:</b> slide the object toward the lens. At 2f the image is the same size. Between f and 2f it grows and moves away. Inside f it flips into a large upright virtual image: a magnifying glass. A diverging lens always gives a small upright virtual image.'
 }},
interference:{title:'Interference',lead:'Shine light through two narrow slits and you do not get two bright lines. You get a row of stripes. That pattern proved light is a wave.',
 body:`<p>When two waves overlap, they add. Crest on crest makes a bigger crest: <b>constructive interference</b>. Crest on trough cancels out: <b>destructive interference</b>.</p>
 <p>In <b>Young's double-slit experiment</b> (1801), light from two slits travels to a screen. At each spot, one path is a little longer than the other. If the difference is a whole number of wavelengths, you get a bright fringe:</p>
 <div class="eq">d sin θ = m λ<small class="eq__note">d = slit spacing, m = 0, ±1, ±2 ... for bright fringes. Half-integers give dark fringes</small></div>
 <p>For small angles on a screen a distance L away, bright fringes are evenly spaced:</p>
 <div class="eq">Δy = λ L / d</div>
 <p>Longer wavelengths (red) spread the fringes out. Slits farther apart squeeze them together. The colors on soap bubbles and oil slicks are interference too, between light reflecting off the top and bottom of a thin film.</p>`,
 keys:['Waves add: crest plus crest builds, crest plus trough cancels','Bright fringes where the path difference is a whole number of λ','Fringe spacing Δy = λL/d','Interference is proof of wave behavior'],
 diagTitle:'Path difference',
 diag:svgWrap('0 0 420 260',`
  <rect x="60" y="20" width="10" height="70" fill="var(--ink)"/><rect x="60" y="100" width="10" height="50" fill="var(--ink)"/><rect x="60" y="160" width="10" height="80" fill="var(--ink)"/>
  <line x1="390" y1="20" x2="390" y2="240" stroke="var(--ink)" stroke-width="3"/><text x="386" y="16" text-anchor="end" class="diagram__label diagram__label--muted">screen</text>
  <line x1="70" y1="95" x2="390" y2="60" stroke="var(--pr)" stroke-width="2.5"/><line x1="70" y1="155" x2="390" y2="60" stroke="var(--cr)" stroke-width="2.5"/>
  <line x1="70" y1="95" x2="86" y2="152" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 3"/>
  <text x="96" y="182" class="diagram__label diagram__label--muted">extra path</text><text x="96" y="200" class="diagram__label diagram__label--muted">= d sin θ</text>
  <line x1="40" y1="95" x2="40" y2="155" stroke="var(--ink)" stroke-width="1.5" marker-start="url(#ah-ink)" marker-end="url(#ah-ink)"/><text class="diagram__label" x="32" y="130" text-anchor="end">d</text>
  <circle cx="390" cy="60" r="6" fill="var(--gold)"/><text x="384" y="84" text-anchor="end" class="diagram__label diagram__label--muted">bright if extra path = mλ</text>`),
 diagText:'<p>The red path from the lower slit is a little longer than the blue path from the upper slit. That extra length is d sin θ. When it equals a whole number of wavelengths, the waves arrive in step and the screen is bright. Half a wavelength off and they cancel to darkness.</p>',
 quiz:[
  {q:'Light of 600 nm passes through slits 0.2 mm apart onto a screen 1 m away. What is the fringe spacing?',o:['3 mm','0.3 mm','30 mm','1.2 mm'],a:0,why:'Δy = λ L / d = 600 x 10⁻⁹ x 1 / 0.2 x 10⁻³ = 3 x 10⁻³ m = 3 mm.'},
  {q:'What happens to the fringes if you move the two slits farther apart?',o:['They get closer together','They spread farther apart','They disappear','Nothing changes'],a:0,why:'Δy = λL/d, so a bigger d means a smaller spacing.'},
  {q:'A dark fringe forms where the path difference is:',o:['A half wavelength (or 1.5, 2.5 ...)','A whole wavelength','Zero','Exactly equal to d'],a:0,why:'Half a wavelength apart, a crest from one slit meets a trough from the other and they cancel.'}],
 sim:{
  controls:[{id:'lam',label:'Wavelength (color)',min:400,max:700,step:5,val:550,unit:'nm'},{id:'d',label:'Slit spacing',min:.05,max:.5,step:.01,val:.2,unit:'mm'}],
  buttons:[['play','Play']],aspect:.7,
  setup(S){S.t=0;S.running=!RM},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,{lam,d}=S.v;if(S.running)S.t+=dt;
   c.clearRect(0,0,w,h);const bx=w*.12,sx=w*.78,cy=h*.5,lv=14*lam/550,dv=14+d/.5*h*.34,cs=5,ph=S.t*6;
   const col=String(wlColor(lam)).match(/\d+/g);
   const gw=Math.max(1,Math.ceil((sx-bx)/cs)),gh=Math.max(1,Math.ceil(h/cs));if(!S.off){S.off=document.createElement('canvas')}if(S.off.width!==gw||S.off.height!==gh){S.off.width=gw;S.off.height=gh;S.img=null}
   const o=S.off.getContext('2d');S.img=S.img||o.createImageData(gw,gh);const D=S.img.data;
   const key=gw+'x'+gh+':'+lam+':'+d;if(S.key!==key){S.key=key;const N=gw*gh;S.p1=new Float32Array(N);S.p2=new Float32Array(N);S.a1=new Float32Array(N);S.a2=new Float32Array(N);
    for(let j=0;j<gh;j++){const y=j*cs;for(let i=0;i<gw;i++){const x=bx+i*cs,r1=Math.hypot(x-bx,y-(cy-dv/2)),r2=Math.hypot(x-bx,y-(cy+dv/2)),q=j*gw+i;S.p1[q]=2*Math.PI*r1/lv;S.p2[q]=2*Math.PI*r2/lv;S.a1[q]=1/Math.sqrt(r1/40+1);S.a2[q]=1/Math.sqrt(r2/40+1)}}
    for(let q=0;q<N;q++){D[q*4]=+col[0];D[q*4+1]=+col[1];D[q*4+2]=+col[2]}}
   const P1=S.p1,P2=S.p2,A1=S.a1,A2=S.a2,N=gw*gh;for(let q=0;q<N;q++){const a=Math.cos(P1[q]-ph)*A1[q]+Math.cos(P2[q]-ph)*A2[q];const v=a*a/2.2;D[q*4+3]=v>1?230:v*230}
   o.putImageData(S.img,0,0);c.imageSmoothingEnabled=true;c.drawImage(S.off,bx,0,gw*cs,gh*cs);
   for(let x=0;x<bx;x+=lv){const v=(Math.cos(2*Math.PI*x/lv-ph)+1)/2;c.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${v*.5})`;c.fillRect(x,0,Math.max(2,lv/2),h)}
   c.fillStyle=K.ink;c.fillRect(bx-3,0,6,cy-dv/2-3);c.fillRect(bx-3,cy-dv/2+3,6,dv-6);c.fillRect(bx-3,cy+dv/2+3,6,h-cy-dv/2-3);
   /* screen pattern using the real numbers: L = 1 m, screen spans +-15 mm */
   const span=15e-3,Lm=1,dm=d*1e-3,lm=lam*1e-9,a=dm/5;
   c.fillStyle=K.ink;c.fillRect(sx,0,4,h);
   for(let py=0;py<h;py+=2){const y=(py/h-.5)*2*span,th=y/Lm,beta=Math.PI*a*th/lm,env=beta===0?1:(Math.sin(beta)/beta)**2,I=Math.cos(Math.PI*dm*th/lm)**2*env;c.fillStyle=wlColor(lam,clamp(I,0,1));c.fillRect(sx+6,py,16,2);
    if(py%2===0){c.fillStyle=K.ink;c.fillRect(sx+28+I*(w-sx-40),py,2,2)}}
   label(c,'screen 1 m away',sx-6,h-10,K.muted,11,'right');label(c,'±15 mm',w-6,12,K.muted,11,'right');
  },
  readout(S){const {lam,d}=S.v,dy=lam*1e-9*1/(d*1e-3);return [['Fringe spacing',fmt(dy*1000,2)+' mm'],['Bright fringes in ±15 mm',String(2*Math.floor(15e-3/dy)+1)],['First bright angle',fmt(Math.asin(lam*1e-9/(d*1e-3))*180/Math.PI,3)+'°'],['Color',lam<450?'violet':lam<495?'blue':lam<570?'green':lam<590?'yellow':lam<620?'orange':'red']]},
  tip:'<b class="sim__tip-lead">Try this:</b> slide from violet to red and watch the stripes on the screen spread out. Move the slits farther apart and the stripes squeeze together. The ripple picture on the left shows where the two sets of waves reinforce (bright bands) and cancel (dark gaps).'
 }},
diffraction:{title:'Diffraction',lead:'Waves bend around obstacles and spread out after squeezing through gaps. The narrower the gap, the more they spread.',
 body:`<p>Every point on a wavefront acts like a tiny new source (Huygens' principle). When a wave passes through an opening, those sources at the edges send waves curling outward. That spreading is <b>diffraction</b>.</p>
 <p>How much a wave spreads depends on the size of the gap compared with the wavelength. Sound waves are about a meter long, so they bend easily around doorways and you can hear around corners. Light waves are under a micrometer, so light only diffracts noticeably through very small slits.</p>
 <p>Through a single slit of width a, light makes a wide central bright band with dark spots where:</p>
 <div class="eq">a sin θ = m λ<small class="eq__note">m = ±1, ±2 ... for dark fringes. The central band is twice as wide as the others</small></div>
 <p>Diffraction sets the sharpest detail any telescope, microscope or camera can see. A <b>diffraction grating</b>, thousands of slits side by side, splits light into very sharp colored lines and is used to identify chemicals by their spectra. The rainbow on a CD is a grating at work.</p>`,
 keys:['Waves spread after passing through gaps','More spreading when the gap is close to the wavelength','First dark fringe at a sin θ = λ','Diffraction limits the detail optics can resolve'],
 diagTitle:'Narrow gap, wide spread',
 diag:svgWrap('0 0 420 260',`
  <text class="diagram__label" x="105" y="22" text-anchor="middle" font-weight="600">wide gap</text><text class="diagram__label" x="315" y="22" text-anchor="middle" font-weight="600">narrow gap</text>
  ${[0,1,2].map(i=>`<line x1="${20+i*16}" y1="50" x2="${20+i*16}" y2="230" stroke="var(--pr)" stroke-width="2.5"/><line x1="${230+i*16}" y1="50" x2="${230+i*16}" y2="230" stroke="var(--pr)" stroke-width="2.5"/>`).join('')}
  <rect x="74" y="40" width="8" height="45" fill="var(--ink)"/><rect x="74" y="195" width="8" height="45" fill="var(--ink)"/>
  <rect x="284" y="40" width="8" height="112" fill="var(--ink)"/><rect x="284" y="168" width="8" height="72" fill="var(--ink)"/>
  ${[0,1,2,3].map(i=>`<path d="M${94+i*18} 90 Q${102+i*18} 140 ${94+i*18} 190" fill="none" stroke="var(--pr)" stroke-width="2.5"/>`).join('')}
  ${[1,2,3,4].map(i=>`<path d="M${288+i*1} ${160-i*22} A${i*22} ${i*22} 0 0 1 ${288+i*1} ${160+i*22}" fill="none" stroke="var(--pr)" stroke-width="2.5"/>`).join('')}
  <text x="105" y="254" text-anchor="middle" class="diagram__label diagram__label--muted">mostly straight through</text><text x="315" y="254" text-anchor="middle" class="diagram__label diagram__label--muted">spreads into circles</text>`),
 diagText:'<p>Through a gap much wider than the wavelength, waves pass mostly straight through with a little bending at the edges. Through a gap about one wavelength wide, they spread out in nearly perfect half-circles. This is why you can hear someone around a corner but not see them.</p>',
 quiz:[
  {q:'Light of 500 nm passes through a slit 10 µm wide. At what angle is the first dark fringe?',o:['About 2.9°','About 0.05°','About 30°','About 5.7°'],a:0,why:'sin θ = λ / a = 500 x 10⁻⁹ / 10 x 10⁻⁶ = 0.05, so θ ≈ 2.9°.'},
  {q:'You make a slit narrower. The central bright band gets:',o:['Wider','Narrower','Brighter and narrower','It stays the same'],a:0,why:'sin θ = λ / a. A smaller a gives a bigger angle to the first dark fringe, so the band spreads out.'},
  {q:'Why can you hear people around a corner but not see them?',o:['Sound wavelengths are about the size of doorways, so sound diffracts much more','Sound travels faster than light','Light cannot pass through doorways','Sound reflects but light does not'],a:0,why:'Diffraction is strong when the gap is close to the wavelength. Sound is roughly 1 m, light is under 1 µm.'}],
 sim:{
  controls:[{id:'lam',label:'Wavelength (color)',min:400,max:700,step:5,val:600,unit:'nm'},{id:'a',label:'Slit width',min:1,max:20,step:.5,val:4,unit:'µm'}],
  buttons:[['play','Play']],aspect:.7,
  setup(S){S.t=0;S.running=!RM},
  I(v,th){const beta=Math.PI*v.a*1e-6*Math.sin(th)/(v.lam*1e-9);return beta===0?1:(Math.sin(beta)/beta)**2},
  frame(S,dt){
   const c=S.ctx,w=S.w,h=S.h,v=S.v;if(S.running)S.t+=dt;c.clearRect(0,0,w,h);
   const bx=w*.25,cy=h*.42,sw=Math.max(8,v.a/20*h*.3),lv=16,ph=S.t*5,col=String(wlColor(v.lam)).match(/\d+/g);
   for(let x=(ph*lv/(2*Math.PI))%lv;x<bx;x+=lv){c.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},.7)`;c.fillRect(x,cy-h*.38,3,h*.76)}
   const spread=Math.min(Math.PI/2,Math.asin(Math.min(1,v.lam*1e-9/(v.a*1e-6)))*6);
   for(let k=0;k<10;k++){const r=((ph*lv/(2*Math.PI))%lv)+k*lv;c.strokeStyle=`rgba(${col[0]},${col[1]},${col[2]},${.75-k*.06})`;c.lineWidth=3;c.beginPath();c.arc(bx,cy,r+1e-3,-spread,spread);c.stroke()}
   c.fillStyle=K.ink;c.fillRect(bx-4,cy-h*.4,8,h*.4-sw/2);c.fillRect(bx-4,cy+sw/2,8,h*.4-sw/2);
   const gx=40,gy=h*.84,gw=w-80;
   for(let i=0;i<gw;i++){const th=(i/gw-.5)*Math.PI/3,I=this.I(v,th);c.fillStyle=wlColor(v.lam,clamp(Math.pow(I,.6),0,1));c.fillRect(gx+i,gy,1.2,18)}
   const M=mapper(gx,h*.6,gw,h*.2,-Math.PI/6,Math.PI/6,0,1.05);plotFn(c,M,th=>this.I(v,th),-Math.PI/6,Math.PI/6,K.ink,2,300);
   label(c,'pattern on a far screen, ±30°',gx,gy+30,K.muted,11);
  },
  readout(S){const v=S.v,s=v.lam*1e-9/(v.a*1e-6);return [['First dark fringe',s<1?fmt(Math.asin(s)*180/Math.PI,1)+'°':'no dark fringe'],['Width of center band',s<1?fmt(2*Math.asin(s)*180/Math.PI,1)+'°':'all spread'],['Slit / wavelength',fmt(v.a*1000/v.lam,1)+' x'],['Dark fringes on screen',String(2*Math.floor(.5*v.a*1e-6/(v.lam*1e-9)))]]},
  tip:'<b class="sim__tip-lead">Try this:</b> narrow the slit toward the wavelength and the central band spreads wide while the side fringes fade. Widen it and the light goes almost straight through. Red light spreads more than blue for the same slit.'
 }}
};
PHYS.add('optics',O);
}
