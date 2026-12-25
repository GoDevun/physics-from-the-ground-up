/* shared helpers for every lesson file */
const G=9.8;
/* ---------- helpers ---------- */
const app=document.getElementById('app'),probe=document.getElementById('probe');
const K={};
function readColors(){for(const n of ['ink','muted','pr','cr','line','soft','bg','gold','card']){probe.style.color=`var(--${n})`;K[n]=getComputedStyle(probe).color}}
readColors();
const themeObs=new MutationObserver(()=>{readColors()});themeObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',readColors)}catch(e){}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=(n,d=1)=>{const s=Math.abs(n)<1e-9?0:n;return s.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})};
let store={};try{store=JSON.parse(localStorage.getItem('phys.v1')||'{}')}catch(e){}
function save(){try{localStorage.setItem('phys.v1',JSON.stringify(store))}catch(e){}}
function arrow(c,x1,y1,x2,y2,color,w=3,head=11){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<2)return;const ux=dx/L,uy=dy/L,h=Math.min(head,L*.6);c.strokeStyle=color;c.fillStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-ux*h*.8,y2-uy*h*.8);c.stroke();c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-ux*h-uy*h*.55,y2-uy*h+ux*h*.55);c.lineTo(x2-ux*h+uy*h*.55,y2-uy*h-ux*h*.55);c.closePath();c.fill()}
function label(c,t,x,y,color,size=14,align='left',weight=500){c.fillStyle=color;c.font=`${weight} ${size}px Inter,system-ui,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y)}
function niceStep(range,n=6){const raw=range/n,p=10**Math.floor(Math.log10(raw)),f=raw/p;return (f<1.5?1:f<3.5?2:f<7.5?5:10)*p}
function sup(n){const m={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};return String(n).split('').map(ch=>m[ch]||ch).join('')}
const SVGDEF=`<defs>${['pr','cr','ink','muted'].map(k=>`<marker id="ah-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${k})"/></marker>`).join('')}</defs>`;

const svgWrap=(vb,inner)=>`<svg class="diagram__svg" viewBox="${vb}" role="img">${SVGDEF}${inner}</svg>`;
const PHYS={lessons:{},add(subj,obj){for(const k in obj){obj[k].subj=subj;this.lessons[k]=obj[k]}}};
/* plotting helpers: map a value range into a box and draw */
function frameBox(c,X,Y,W,H,title,xl,yl){c.strokeStyle=K.line;c.lineWidth=1;c.strokeRect(X,Y,W,H);if(title)label(c,title,X,Y-10,K.ink,13,'left',600);if(xl)label(c,xl,X+W,Y+H+12,K.muted,12,'right');if(yl)label(c,yl,X+4,Y+10,K.muted,12,'left')}
function mapper(X,Y,W,H,x0,x1,y0,y1){return{px:x=>X+(x-x0)/(x1-x0)*W,py:y=>Y+H-(y-y0)/(y1-y0)*H}}
function plotFn(c,M,f,x0,x1,color,lw=2.5,n=200,dash){c.strokeStyle=color;c.lineWidth=lw;c.setLineDash(dash||[]);c.beginPath();let first=true;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);if(!isFinite(y)){first=true;continue}const X=M.px(x),Y=M.py(y);first?c.moveTo(X,Y):c.lineTo(X,Y);first=false}c.stroke();c.setLineDash([])}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function line(c,x1,y1,x2,y2,color,w=2,dash){c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function withAlpha(rgb,a){const m=String(rgb).match(/[\d.]+/g);return m?`rgba(${m[0]},${m[1]},${m[2]},${a})`:rgb}
function spring(c,x1,y,x2,coils,amp,color,w=2.5){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x1,y);const L=x2-x1,lead=Math.min(14,Math.abs(L)*.12);c.lineTo(x1+lead,y);for(let i=0;i<coils*2;i++){const x=x1+lead+(L-2*lead)*(i+.5)/(coils*2);c.lineTo(x,y+(i%2?amp:-amp))}c.lineTo(x2-lead,y);c.lineTo(x2,y);c.stroke()}
