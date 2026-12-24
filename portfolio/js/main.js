(()=>{
const S=window.SITE,$=id=>document.getElementById(id),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const head=(el,o,withBar=true)=>{el.innerHTML=`<p class="eyebrow rv">${esc(o.eyebrow)}</p><h2 class="title glitch rv">${esc(o.title)}</h2>${withBar?'<i class="bar rv"></i>':''}`;};

/* ---------- content ---------- */
$('logo').innerHTML=`<b>/</b>${esc(S.brand)}<b>.</b>`;
document.title=`${S.name} — ${S.roles.join(' & ')}`;
$('navLinks').innerHTML=S.nav.map(n=>`<a href="${n[1]}">${esc(n[0])}</a>`).join('');
$('navCta').textContent=S.navCta.label;$('navCta').href=S.navCta.href;
$('navCv').textContent=S.navCv.label;$('navCv').href=S.navCv.href;
$('eyebrow').textContent=S.eyebrow;$('heroName').textContent=S.name;
$('roles').innerHTML=S.roles.map(esc).join('<i>/</i>');
$('tagline').textContent=S.tagline;
$('cta3t').textContent=S.certificates.button;
[['cta1',S.hero.primary],['cta2',S.hero.secondary]].forEach(([i,c])=>{$(i).textContent=c.label;$(i).href=c.href});
if(S.heroImage)$('heroImg').src=S.heroImage;else $('heroImg').remove();
if(S.visor){const v=$('visor'),o=S.visor;Object.assign(v.style,{left:o.left+'%',top:o.top+'%',width:o.width+'%',height:o.height+'%',rotate:(o.angle||0)+'deg'})}else $('visor').remove();
$('stats').innerHTML=S.stats.map((s,i)=>`<div class="stat rv" style="--d:${i*.15}s"><b><span data-n="${s.value}">0</span><em>${esc(s.suffix)}</em></b><span>${esc(s.label)}</span></div>`).join('');
head($('projHead'),S.projects);
$('projHead').insertAdjacentHTML('beforeend',`<a class="drive rv" href="${esc(S.projects.driveLink)}" target="_blank" rel="noopener"><i></i>${esc(S.projects.driveLabel)} ↗</a>`);
$('projGrid').innerHTML=S.projects.items.map((p,i)=>{
 const bg=p.image?`url('${esc(p.image)}')`:`linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`;
 return `<a class="card fly ${p.light?'light':''}" style="--d:${[0,.14,.28][i%3]+Math.floor(i/3)*.18}s;--side:${(i%3)-1}" href="${esc(p.link)}" target="_blank" rel="noopener"><div class="art" style="background-image:${bg}"></div>${p.image?'':`<div class="txt">${esc(p.title)}</div>`}<div class="meta"><span>${esc(p.title.toUpperCase())}</span><span>${esc(p.tag.toUpperCase())}</span></div></a>`}).join('');
$('aboutEyebrow').textContent=S.about.eyebrow;
$('aboutTitle').innerHTML=`<span class="glitch">${esc(S.about.title)}</span><br><span class="glitch">${esc(S.name)}.</span>`;
$('aboutText').textContent=S.about.text;$('chipsTitle').textContent=S.about.chipsTitle;
$('chips').innerHTML=S.about.chips.map((c,i)=>`<span class="rv" style="--d:${1.2+i*.08}s">${esc(c)}</span>`).join('');
$('polaCap').textContent=S.about.caption;
if(S.aboutImage)$('aboutImg').src=S.aboutImage;else $('aboutImg').remove();
document.querySelector('.about-copy').classList.add('rv','l');
document.querySelector('.polaroid-wrap').classList.add('rv','r');
head($('svcHead'),S.services);
$('svcList').innerHTML=S.services.items.map((s,i)=>`<div class="svc rv ${i%2?'r':'l'}" style="--d:${i*.08}s"><div class="ic">${s.icon}</div><h3>${esc(s.title)}${s.note?`<small>${esc(s.note)}</small>`:''}</h3><div class="pw"><em>${esc(S.services.priceLabel||'')}</em><span class="price">${esc(s.price)}</span></div><span class="go">→</span></div>`).join('');
head($('skHead'),S.skills);
$('skGrid').innerHTML=S.skills.items.map((s,i)=>`<div class="skill rv ${i%2?'r':'l'}" style="--d:${Math.floor(i/2)*.12}s"><div><b>${esc(s.name)}</b><small>${esc(s.sub)}</small></div><span class="lvl">${esc(s.level)}</span></div>`).join('');
head($('toolHead'),S.tools);
$('toolRow').innerHTML=S.tools.items.map((t,i)=>`<div class="tool rv" style="--d:${i*.08}s"><div class="s" style="color:${t.color}">${esc(t.sym)}</div><span>${esc(t.name)}</span><small>${esc(t.sub||'')}</small></div>`).join('');
const C=S.contact;head($('ctHead'),C);
$('wa').classList.add('rv');$('form').classList.add('rv');$('wa').href=C.whatsappLink;
$('wa').innerHTML=`<span class="w">✆</span><div><small>${esc(C.whatsappLabel)}</small><b>${esc(C.whatsapp)}</b></div>`;
$('form').innerHTML=`<div><label>YOUR NAME</label><input id="fn" required placeholder="${esc(C.namePlaceholder)}"></div><div><label>YOUR EMAIL</label><input id="fe" type="email" required placeholder="${esc(C.emailPlaceholder)}"></div><div class="full"><label>MESSAGE &amp; PROJECT SCOPE</label><textarea id="fm" required placeholder="${esc(C.messagePlaceholder)}"></textarea></div><button class="send">${esc(C.button)}</button>`;
$('form').addEventListener('submit',e=>{e.preventDefault();
 location.href=`mailto:${C.email}?subject=${encodeURIComponent('Project enquiry from '+$('fn').value)}&body=${encodeURIComponent($('fm').value+'\n\n— '+$('fn').value+' ('+$('fe').value+')')}`;});
$('foot').textContent=`© ${new Date().getFullYear()} ${S.name}. All rights reserved.`;
setTimeout(()=>$('nav').classList.add('in'),200);

/* ---------- smooth (inertia) scroll + velocity warp ---------- */
const sm=$('smooth'),fine=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=scrollY,vel=0;
const secs=[...$$('#smooth main > section')];
if(fine){
 sm.classList.add('on');
 const setH=()=>document.body.style.height=sm.getBoundingClientRect().height+'px';
 setH();new ResizeObserver(setH).observe(sm);addEventListener('load',setH);
}
const links=[...$$('#navLinks a')];
links.concat([$('logo'),$('navCta'),$('cta1'),$('cta2'),$('cta3')]).forEach(a=>a.addEventListener('click',e=>{
 const id=a.getAttribute('href');if(!id||id[0]!=='#')return;
 if(id==='#certs'){e.preventDefault();openCert();return}const t=document.querySelector(id);if(!t)return;
 e.preventDefault();const y=id==='#top'?0:t.getBoundingClientRect().top+(fine?cur:scrollY)-70;scrollTo({top:y,behavior:fine?'auto':'smooth'});}));

/* ---------- certificates vault ---------- */
const CM=$('certModal'),CG=$('certGrid'),CT=S.certificates;
$('certEyebrow').textContent=CT.eyebrow;$('certTitle').textContent=CT.title;
CG.innerHTML=CT.items.map((c,i)=>`<button class="cert" data-i="${i}">${c.image?`<img src="${esc(c.image)}" alt="${esc(c.title)}">`:`<div class="paper"><div class="seal">★</div><small>CERTIFICATE OF ACHIEVEMENT</small><b>${esc(c.title)}</b><span>${esc(c.issuer)}</span><em>${esc(c.year)}</em></div>`}<i class="shine"></i></button>`).join('');
function openCert(){
 CM.classList.add('open');CM.setAttribute('aria-hidden','false');
 const gr=CG.getBoundingClientRect(),cx0=gr.left+gr.width/2,cy0=gr.top+gr.height/2;
 CG.querySelectorAll('.cert').forEach((c,i,a)=>{const r=c.getBoundingClientRect();
  c.style.setProperty('--fx',(cx0-(r.left+r.width/2))+'px');c.style.setProperty('--fy',(cy0-(r.top+r.height/2))+'px');
  c.style.setProperty('--rot',((i-(a.length-1)/2)*7)+'deg');c.style.setProperty('--d',(.25+i*.09)+'s');
  c.classList.remove('deal');void c.offsetWidth;c.classList.add('deal')})}
function closeCert(){$('certZoom').classList.remove('on');CM.classList.remove('open');CM.setAttribute('aria-hidden','true')}
$('certX').addEventListener('click',closeCert);$('certBg').addEventListener('click',closeCert);
addEventListener('keydown',e=>{if(e.key==='Escape'){$('certZoom').classList.contains('on')?$('certZoom').classList.remove('on'):closeCert()}});
CG.addEventListener('click',e=>{const b=e.target.closest('.cert');if(!b)return;const it=CT.items[+b.dataset.i];
 if(it.link){window.open(it.link,'_blank','noopener');return}
 $('certZoomCard').innerHTML=b.innerHTML;$('certZoom').classList.add('on')});
$('certZoom').addEventListener('click',()=>$('certZoom').classList.remove('on'));
CG.addEventListener('mousemove',e=>{const b=e.target.closest('.cert');if(!b)return;const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;b.style.setProperty('--tx',(x*16)+'deg');b.style.setProperty('--ty',(-y*16)+'deg')});
CG.addEventListener('mouseout',e=>{const b=e.target.closest('.cert');if(b){b.style.setProperty('--tx','0deg');b.style.setProperty('--ty','0deg')}});

/* ---------- reveal ---------- */
const grid=$('projGrid');
function prepFly(){const gw=grid.offsetWidth,gh=grid.offsetHeight;
 grid.querySelectorAll('.card').forEach(c=>{c.style.setProperty('--fx',(gw/2-(c.offsetLeft+c.offsetWidth/2))+'px');c.style.setProperty('--fy',(gh*.18-(c.offsetTop+c.offsetHeight/2))+'px')})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
 const t=e.target;
 if(t===grid){prepFly();t.querySelectorAll('.card').forEach(c=>c.classList.add('in'));io.unobserve(t);return}
 t.classList.add('in');
 if(t.classList.contains('glitch'))t.classList.add('run');
 t.querySelectorAll('.glitch').forEach(g=>g.classList.add('run'));
 t.querySelectorAll('[data-n]').forEach(count);
 io.unobserve(t)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.glitch').forEach(el=>io.observe(el));io.observe(grid);
function count(el){const n=+el.dataset.n,t0=performance.now(),d=2200,b=el.parentElement;b.classList.add('roll');
 (function f(t){const p=Math.min(1,(t-t0)/d);
  if(p<.72)el.textContent=Math.round(n*(.45+Math.random()*.7));
  else{el.textContent=Math.round(n*(1-Math.pow(1-(p-.72)/.28,3)*.08));}
  if(p<1)requestAnimationFrame(f);else{el.textContent=n;b.classList.remove('roll')}})(t0)}

/* ---------- main loop ---------- */
const hero=$('hero'),skewEls=secs.filter(s=>s!==hero);
function frame(){
 const target=scrollY;
 if(fine){const prev=cur;cur+=(target-cur)*.085;if(Math.abs(target-cur)<.05)cur=target;vel=cur-prev;
  sm.style.transform=`translate3d(0,${-cur.toFixed(2)}px,0)`;
  const v=Math.max(-40,Math.min(40,(target-cur)*.5));
  skewEls.forEach(s=>s.style.transform=`skewY(${(v*.045).toFixed(3)}deg)`);
  sm.style.filter=Math.abs(v)>6?`blur(${Math.min(2.2,(Math.abs(v)-6)*.07).toFixed(2)}px)`:'';
 }else cur=target;
 hero.style.setProperty('--p',Math.max(0,Math.min(1,cur/(innerHeight*.85))).toFixed(3));
 {const st=$('stats'),r=st.getBoundingClientRect(),t=Math.max(0,Math.min(1,(innerHeight*.45-r.top)/(innerHeight*.45)));
  st.style.transform=t>0?`perspective(900px) rotateX(${(t*38).toFixed(1)}deg) translateY(${(-t*30).toFixed(0)}px)`:'';st.style.opacity=(1-t*.6).toFixed(2)}
 const y=innerHeight*.4;let act=-1;
 secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>y)act=i});
 const map={projects:0,about:1,services:2,skills:3,contact:5};
 links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));a.classList.toggle('on',!!s&&s.getBoundingClientRect().top<=y&&s.getBoundingClientRect().bottom>y)});
 requestAnimationFrame(frame)}
frame();
// card tilt + mouse glow
$$('.card').forEach(c=>{
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(14px)`});
 c.addEventListener('mouseleave',()=>c.style.transform='')});
addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 document.querySelector('.g1').style.translate=`${x*50}px ${y*50}px`;});

/* ---------- embers (small sparks + big glowing orbs) ---------- */
const cv=$('embers'),cx=cv.getContext('2d'),dpr=devicePixelRatio||1;let W,H;const P=[];
const rs=()=>{W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr};rs();addEventListener('resize',rs);
const mk=()=>{const big=Math.random()<.09;return{x:Math.random()*W,y:Math.random()*H,r:(big?Math.random()*5+4:Math.random()*2+.5)*dpr,vx:(Math.random()-.5)*.3,vy:-(Math.random()*.45+.08)*(big?.6:1),ph:Math.random()*6,big}};
for(let i=0;i<130;i++)P.push(mk());
(function loop(){cx.clearRect(0,0,W,H);
 for(const p of P){p.x+=p.vx+Math.sin(p.ph+=.012)*.18;p.y+=p.vy-vel*.05*dpr;
  if(p.y<-40)p.y=H+40;if(p.y>H+40)p.y=-40;
  const a=.4+.6*Math.abs(Math.sin(p.ph*1.2)),R=p.r*(p.big?4.5:3);
  const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,R);
  g.addColorStop(0,p.big?`rgba(255,200,110,${a})`:`rgba(255,110,60,${a})`);
  g.addColorStop(p.big?.25:.35,p.big?`rgba(255,70,25,${a*.7})`:`rgba(255,50,20,${a*.4})`);g.addColorStop(1,'rgba(255,30,10,0)');
  cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,R,0,7);cx.fill()}
 requestAnimationFrame(loop)})();
})();
