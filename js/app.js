{
/* ---------- course map ---------- */
const SUBJECTS=[
 {id:'mech',name:'Mechanics',lvl:'Foundations',img:'img/mechanics.webp',blurb:'How things move and why. Every other subject leans on this one, so it is the place to start.',
  topics:['units','motion','vectors','projectile','newton','energy','momentum','rotation','gravity','springs']},
 {id:'waves',name:'Waves and sound',lvl:'Foundations',img:'img/waves.webp',blurb:'Energy that travels without carrying stuff along: ripples, strings and sound.',
  topics:['wavebasics','sound','standing','doppler']},
 {id:'heat',name:'Heat and thermodynamics',lvl:'Foundations',img:'img/heat.webp',blurb:'Temperature, gases and engines. The physics behind refrigeration and every power plant.',
  topics:['heatcap','idealgas','thermolaws','engines']},
 {id:'em',name:'Electricity and magnetism',lvl:'Intermediate',img:'img/em.webp',blurb:'Charges, fields, circuits and induction. This is University Physics 2.',
  topics:['coulomb','efield','gauss','potential','capacitors','circuits','magnetism','induction','ac']},
 {id:'optics',name:'Optics and light',lvl:'Intermediate',img:'img/optics.webp',blurb:'Light as rays and as waves: mirrors, lenses, rainbows and interference.',
  topics:['refraction','lenses','interference','diffraction']},
 {id:'modern',name:'Modern physics',lvl:'Advanced',img:'img/modern.webp',blurb:'Where classical physics breaks: fast motion, photons and the inside of atoms.',
  topics:['relativity','photoelectric','atom','nuclear']},
 {id:'quantum',name:'Quantum physics',lvl:'Advanced',img:'img/quantum.webp',blurb:'The rules of the very small: waves of probability, tunneling, spin and entanglement.',
  topics:['duality','schrodinger','box','tunneling','hydrogen','spin','entanglement']}
];
const LESSONS=PHYS.lessons;
const SUBJ={};SUBJECTS.forEach(s=>SUBJ[s.id]=s);
const ORDER=[];SUBJECTS.forEach(s=>s.topics.forEach(id=>{if(LESSONS[id])ORDER.push(id)}));

/* ---------- views ---------- */
function totals(){let done=0,all=0;SUBJECTS.forEach(s=>all+=s.topics.length);ORDER.forEach(id=>{if(store[id]===3)done++});return{done,ready:ORDER.length,all}}
function renderTop(){const t=totals();document.getElementById('topProg').textContent=`${t.done} of ${t.ready} lessons passed`}
function home(){
 const t=totals(),next=ORDER.find(id=>store[id]!==3)||ORDER[0];
 app.innerHTML=`
 <section class="band hero"><div class="wrap hero__inner">
  <div><h1>Physics, from the ground up</h1>
  <p class="hero__text">Seven subjects in the order they build on each other, from measuring a meter to the strange rules of quantum physics. Every lesson has a short explanation, a simulation you can play with, a labeled diagram and a three-question check.</p>
  <div class="hero__actions"><a class="btn btn--cream" href="#${next}">${t.done?'Continue':'Start'}: ${LESSONS[next].title}</a><a class="btn btn--ghost-cream" href="#subjects">See all subjects</a></div>
  <div class="ladder">${SUBJECTS.map(s=>{const d=s.topics.filter(id=>store[id]===3).length;return `<a href="#s-${s.id}" class="ladder__link${d===s.topics.length?' ladder__link--complete':''}">${s.name} <small class="ladder__count">${d}/${s.topics.length}</small></a>`}).join('')}</div></div>
  <img class="hero__image" src="img/mechanics.webp" alt="Illustration of a red ball arcing off a wooden ramp, a falling apple and a hanging pendulum on a deep blue ground">
 </div></section>
 <section class="band" id="subjects"><div class="wrap">
  <div class="map-intro"><div><h2>Pick a subject</h2><p class="map-intro__text">Top to bottom goes from foundations to advanced. You can start anywhere, but each subject leans on the ones above it. A filled-in topic means you passed its check.</p></div>
  <p class="map-intro__count">${t.ready} lessons, ${t.done} passed</p></div>
  ${SUBJECTS.map(s=>{const d=s.topics.filter(id=>store[id]===3).length;return `<article class="subject-row" id="m-${s.id}">
   <img class="subject-row__image" src="${s.img}" alt="" loading="lazy">
   <div><div class="subject-row__level">${s.lvl}</div><h3 class="subject-row__title"><a class="subject-row__link" href="#s-${s.id}">${s.name}</a></h3><p class="subject-row__blurb">${s.blurb}</p>
   <div class="chips">${s.topics.map(id=>{const L=LESSONS[id];if(!L)return '';return `<a class="chip${store[id]===3?' chip--done':''}" href="#${id}">${L.title}${store[id]!=null?` <small class="chip__score">${store[id]}/3</small>`:''}</a>`}).join('')}</div>
   <div class="meter"><i class="meter__fill" style="width:${d/s.topics.length*100}%"></i></div><div class="subject-row__passed">${d} of ${s.topics.length} passed</div><p class="subject-row__action"><a class="btn btn--ghost" href="#s-${s.id}">Open ${s.name}</a></p></div>
  </article>`}).join('')}
 </div></section>
 <footer class="band site-footer"><div class="wrap">Pictures are AI-generated illustrations. Simulations simplify the real world (no air resistance unless a lesson says otherwise). Your quiz scores are saved in this browser only.</div></footer>`;
}
function renderNav(cur){document.getElementById('snav').innerHTML=`<a href="#home" class="subject-nav__link${cur==='home'?' subject-nav__link--active':''}">All subjects</a>`+SUBJECTS.map(s=>`<a href="#s-${s.id}" class="subject-nav__link${cur===s.id?' subject-nav__link--active':''}">${s.name}</a>`).join('');const on=document.querySelector('.subject-nav__link--active');if(on&&on.scrollIntoView)try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}
function subject(sid){
 const s=SUBJ[sid],i=SUBJECTS.indexOf(s),prev=SUBJECTS[i-1],next=SUBJECTS[i+1],d=s.topics.filter(id=>store[id]===3).length,first=s.topics.find(id=>store[id]!==3)||s.topics[0];
 app.innerHTML=`
 <section class="band page-header" style="background-image:url(${s.img})"><div class="wrap page-header__inner">
  <div class="page-header__crumbs"><a class="page-header__crumb-link" href="#home">All subjects</a> / ${s.lvl}</div>
  <h1>${s.name}</h1><p class="page-header__lead">${s.blurb}</p>
  <div class="page-header__actions"><a class="btn btn--cream" href="#${first}">${d?'Continue':'Start'}: ${LESSONS[first].title}</a><span class="page-header__status">${d} of ${s.topics.length} lessons passed</span></div></div></section>
 <section class="band"><div class="wrap"><div class="lesson-list">${s.topics.map((id,k)=>{const L=LESSONS[id];return `<a class="lesson-card${store[id]===3?' lesson-card--done':''}" href="#${id}"><span class="lesson-card__number">Lesson ${k+1}</span><h3 class="lesson-card__title">${L.title}</h3><p class="lesson-card__lead">${L.lead}</p><span class="lesson-card__status">${store[id]===3?'Passed 3/3':store[id]!=null?'Best score '+store[id]+'/3':'Open lesson'}</span></a>`}).join('')}</div></div></section>
 <section class="band band--flush-top"><div class="wrap pager">
  ${prev?`<a class="btn btn--ghost pager__link" href="#s-${prev.id}">Back: ${prev.name}</a>`:'<a class="btn btn--ghost pager__link" href="#home">All subjects</a>'}
  ${next?`<a class="btn pager__link" href="#s-${next.id}">Next subject: ${next.name}</a>`:'<a class="btn pager__link" href="#home">All subjects</a>'}
 </div></section>`;
 window.scrollTo(0,0);
}
let active=null;
function lesson(id){
 const L=LESSONS[id],sim=L.sim,s=SUBJ[L.subj],i=ORDER.indexOf(id),prev=ORDER[i-1],next=ORDER[i+1],k=s.topics.indexOf(id);
 app.innerHTML=`
 <section class="band page-header" style="background-image:url(${s.img})"><div class="wrap page-header__inner">
  <div class="page-header__crumbs"><a class="page-header__crumb-link" href="#home">All subjects</a> / <a class="page-header__crumb-link" href="#s-${s.id}">${s.name}</a> / Lesson ${k+1} of ${s.topics.length}</div>
  <h1>${L.title}</h1><p class="page-header__lead">${L.lead}</p></div></section>
 <section class="band"><div class="wrap lesson-layout">
  <div class="explain"><h2 class="explain__title">The idea</h2>${L.body}<h3 class="explain__subtitle">Key points</h3><ul class="keys">${L.keys.map(x=>`<li class="keys__item">${x}</li>`).join('')}</ul></div>
  <div class="sim" id="sim"><canvas class="sim__canvas" id="cv" aria-label="Interactive simulation for ${L.title}"></canvas>
   <div class="sim__buttons" id="sbtns"></div><div class="sim__controls" id="ctrls"></div><div class="readout" id="read"></div><p class="sim__tip">${sim.tip}</p></div>
 </div></section>
 <section class="band band--alt"><div class="wrap diagram"><div>${L.diag}</div><div><h2>${L.diagTitle}</h2>${L.diagText}</div></div></section>
 <section class="band"><div class="wrap quiz"><h2>Quick check</h2><p class="quiz__intro">Three questions. Pick an answer to see why it is right or wrong.</p><div id="qs"></div><div class="quiz__score" id="score"></div></div></section>
 <section class="band band--flush-top"><div class="wrap pager">
  ${prev?`<a class="btn btn--ghost pager__link" href="#${prev}">Back: ${LESSONS[prev].title}</a>`:'<a class="btn btn--ghost pager__link" href="#subjects">All subjects</a>'}
  ${next?`<a class="btn pager__link" href="#${next}">Next${LESSONS[next].subj!==L.subj?' subject':''}: ${LESSONS[next].title}</a>`:'<a class="btn pager__link" href="#home">Back to all subjects</a>'}
 </div></section>`;
 buildSim(id);buildQuiz(id);window.scrollTo(0,0);
}
function buildQuiz(id){
 const L=LESSONS[id],box=document.getElementById('qs'),ans={};
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const qs=L.quiz.map(q=>({...q,order:shuffle(q.o.map((_,i)=>i))}));
 box.innerHTML=qs.map((q,n)=>`<div class="quiz__question"><h3 class="quiz__prompt">${n+1}. ${q.q}</h3><div class="quiz__options">${q.order.map(oi=>`<button class="btn quiz__option" data-q="${n}" data-o="${oi}">${q.o[oi]}</button>`).join('')}</div><div class="quiz__feedback" id="fb${n}"></div></div>`).join('');
 const score=()=>{const got=Object.values(ans).filter(Boolean).length,n=Object.keys(ans).length;const el=document.getElementById('score');
  if(n<3){el.textContent=n?`${got} of ${n} right so far`:'';return}
  el.innerHTML=`You got ${got} of 3. ${got===3?'Lesson passed.':'Read the explanations above, then try again.'} <button class="btn btn--ghost quiz__retry" id="retry">Try again</button>`;
  store[id]=Math.max(store[id]||0,got);save();renderTop();document.getElementById('retry').onclick=()=>buildQuiz(id)};
 box.onclick=e=>{const b=e.target.closest('button[data-q]');if(!b)return;const n=+b.dataset.q,o=+b.dataset.o,q=qs[n];if(n in ans)return;const ok=o===q.a;ans[n]=ok;
  b.parentElement.querySelectorAll('button').forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('quiz__option--right')});if(!ok)b.classList.add('quiz__option--wrong');
  const fb=document.getElementById('fb'+n);fb.innerHTML=ok?`<b class="quiz__verdict">Correct.</b> ${q.why}`:`<b class="quiz__verdict quiz__verdict--wrong">Not quite.</b> The answer is: ${q.o[q.a]}. ${q.why}`;score()};
 score();
}
function buildSim(id){
 const sim=LESSONS[id].sim,cv=document.getElementById('cv'),ctx=cv.getContext('2d');
 const S={sim,cv,ctx,w:0,h:0,v:{},running:false,id,t:0};
 sim.controls.forEach(c=>S.v[c.id]=c.val);
 const ctrls=document.getElementById('ctrls');
 ctrls.innerHTML=sim.controls.map(c=>c.type==='seg'?`<div class="control"><label class="control__label">${c.label}<b class="control__value" id="o-${c.id}"></b></label><div class="segmented" id="i-${c.id}">${c.opts.map(([val,n])=>`<button class="btn segmented__option" type="button" data-v="${val}" aria-pressed="${val===c.val}">${n}</button>`).join('')}</div></div>`
  :`<div class="control"><label class="control__label" for="i-${c.id}">${c.label}<b class="control__value" id="o-${c.id}"></b></label><input class="control__range" type="range" id="i-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}"></div>`).join('');
 const show=cid=>{const c=sim.controls.find(x=>x.id===cid),o=document.getElementById('o-'+cid);if(!o)return;
  if(c.type==='seg'){const op=c.opts.find(x=>x[0]===S.v[cid]);o.textContent=c.show?c.show(S.v[cid]):(op?'':'');return}
  const val=S.v[cid];o.textContent=c.fmt?c.fmt(val):fmt(val,c.dec!=null?c.dec:(c.step<.1?2:c.step<1?1:0))+(c.unit?(c.unit==='°'?'°':' '+c.unit):'')};
 S.sync=cid=>{const el=document.getElementById('i-'+cid);if(el&&el.type==='range')el.value=S.v[cid];if(el&&el.classList.contains('segmented'))el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===S.v[cid]));show(cid)};
 sim.controls.forEach(c=>{show(c.id);const el=document.getElementById('i-'+c.id);
  if(c.type==='seg')el.onclick=e=>{const b=e.target.closest('button');if(!b)return;S.v[c.id]=b.dataset.v;el.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));show(c.id);sim.change&&sim.change(S,c.id)};
  else el.oninput=()=>{S.v[c.id]=+el.value;show(c.id);sim.change&&sim.change(S,c.id)}});
 const bb=document.getElementById('sbtns');
 bb.innerHTML=sim.buttons.map(([bid,n],j)=>`<button type="button" id="b-${bid}" class="btn${j?' btn--ghost':''}">${n}</button>`).join('');
 S.syncBtns=()=>{const p=document.getElementById('b-play');if(p)p.textContent=S.running?'Pause':sim.buttons.find(b=>b[0]==='play')[1]};
 sim.buttons.forEach(([bid])=>{document.getElementById('b-'+bid).onclick=()=>{
  if(bid==='play'){if(sim.tEnd&&!S.running&&S.t>=sim.tEnd)S.t=0;S.running=!S.running;S.syncBtns()}
  else if(bid==='reset'){if(sim.reset)sim.reset(S);else S.t=0;S.running=true;S.syncBtns()}
  else if(sim.btn){sim.btn(S,bid);S.syncBtns()}}});
 if(!sim.buttons.length)bb.style.display='none';
 sim.setup(S);S.syncBtns();
 const size=()=>{const r=cv.parentElement.clientWidth-28;const w=Math.max(260,r),h=Math.round(Math.max(280,Math.min(500,w*(sim.aspect||.62))));if(w===S.w&&h===S.h)return;const dpr=window.devicePixelRatio||1;cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);S.w=w;S.h=h;sim.resize&&sim.resize(S)};
 size();if(active&&active.ro)active.ro.disconnect();const ro=new ResizeObserver(size);ro.observe(cv.parentElement);S.ro=ro;
 active=S;
}
let lastT=0,readTick=0;
function loop(ts){
 const dt=Math.min(.05,lastT?(ts-lastT)/1000:0);lastT=ts;
 if(active&&document.body.contains(active.cv)&&active.w){
  try{active.sim.frame(active,dt)}catch(err){console.error(err)}
  readTick+=dt;if(readTick>.1){readTick=0;const el=document.getElementById('read');if(el){try{el.innerHTML=active.sim.readout(active).map(([k,v])=>`<div class="readout__item"><span class="readout__name">${k}</span><b class="readout__value">${v}</b></div>`).join('')}catch(err){console.error(err)}}}
 }
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function route(){
 const h=location.hash.slice(1);
 if(LESSONS[h]){lesson(h);renderNav(LESSONS[h].subj)}
 else{if(active&&active.ro)active.ro.disconnect();active=null;
  if(h.startsWith('s-')&&SUBJ[h.slice(2)]){subject(h.slice(2));renderNav(h.slice(2))}
  else{home();renderNav('home');const el=h&&document.getElementById(h);if(el)el.scrollIntoView();else window.scrollTo(0,0)}}
 renderTop();
}
addEventListener('hashchange',route);
route();
}
