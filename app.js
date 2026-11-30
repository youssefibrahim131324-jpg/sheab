(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ar=(n,f=0)=>Number(n).toLocaleString('ar-EG',{minimumFractionDigits:f,maximumFractionDigits:f,useGrouping:true});
const egp=n=>ar(Math.round(n))+' ج';
const T=[
{id:'snorkel',d:3,t:'سنوركلينج على الشعاب',l:'اسبح فوق الشعاب. المعدات علينا.',lvl:'مبتدئ',dur:'٢ ساعة',p:650,img:'reef'},
{id:'first',d:6,t:'أول غطسة',l:'مدرب معاك. ومن غير شهادة.',lvl:'بدون خبرة',dur:'٣ ساعات',p:1400,img:'diver'},
{id:'turtle',d:8,t:'رحلة السلاحف',l:'سلاحف خضراء في خليج هادي.',lvl:'كل المستويات',dur:'نصف يوم',p:1100,img:'turtle'},
{id:'night',d:12,t:'غطسة الليل',l:'كشاف. وبحر تاني خالص.',lvl:'غواص معتمد',dur:'٣ ساعات',p:1500,img:'lion'},
{id:'reef',d:20,t:'جدار الشعاب',l:'أنيمون وأسماك مهرج على الجدار.',lvl:'غواص معتمد',dur:'يوم كامل',p:1800,img:'clown'},
{id:'wreck',d:30,t:'الحطام الغارق',l:'سفينة نايمة على القاع.',lvl:'متقدم',dur:'يومان على يخت',p:4800,img:'wreck'}
];
const C=[
{id:'c0',d:6,t:'Discover',l:'يوم واحد. من غير شهادة.',lvl:'تجربة غطس',dur:'١ يوم',p:1400,img:'diver'},
{id:'c1',d:18,t:'Open Water',l:'من الصفر لغواص معتمد.',lvl:'المستوى الأول',dur:'٣ إلى ٤ أيام',p:9500,img:'reef'},
{id:'c2',d:30,t:'Advanced',l:'عمق وملاحة وغطس ليلي.',lvl:'المتقدم',dur:'٢ إلى ٣ أيام',p:8200,img:'wreck'},
{id:'c3',d:30,t:'Rescue',l:'تتعلم تنقذ غيرك.',lvl:'الإنقاذ',dur:'٣ أيام',p:8800,img:'lion'}
];
const all=[...T,...C];const byId=id=>all.find(x=>x.id===id);
const im=k=>`img/${k}.jpg`;

/* ---------- templates ---------- */
const ph=(src,alt='',vid)=>`<div class="ph rv"><div class="pi">${vid?`<video muted loop autoplay playsinline poster="vid/${vid}-poster.jpg" src="vid/${vid}.mp4"></video>`:`<img loading="lazy" src="${src}" alt="${alt}">`}</div></div>`;
const st=(x,i,course)=>`<section class="st ${i%2?'b':'a'}" data-depth="${x.d}" id="${x.id}">
<div class="num" aria-hidden="true">${ar(x.d)}</div>${ph(im(x.img),x.t)}
<div class="tx rv d1"><span class="kick">${ar(x.d)} م · ${x.lvl}</span><h2>${x.t}</h2><p>${x.l}</p><div class="mt"><span>${x.dur}</span><b>${egp(x.p)}</b></div><a class="btn" href="#/book?trip=${x.id}">${course?'احجز الكورس':'احجز الغطسة دي'}</a></div></section>`;
const frag=(d,t,extra='')=>`<section class="frag rv ${extra?'vid':''}"><span class="kick">${ar(d)} م</span><h3>${t}</h3>${extra}</section>`;
const pages={
home:()=>`<section class="surf" data-depth="0"><div class="rv"><span class="kick">٠ م · السطح</span><h1>شِعاب</h1><p>البحر الأحمر من تحت. انزل.</p></div>${ph(im('boat'),'مركب غوص')}<div class="cue">انزل</div></section>
${st(T[0],0)}${frag(5,'الأحمر بيختفي')}${st(T[1],1)}${st(T[2],0)}${st(T[3],1)}
${frag(16,'الشعاب بتتحرك','<div class="ph" style="max-width:520px;margin-top:2rem"><div class="pi"><video muted loop autoplay playsinline poster="vid/reef-poster.jpg" src="vid/reef.mp4"></video></div></div>')}
${st(T[4],0)}${frag(26,'سكوت')}${st(T[5],1)}
<section class="up"><h2 class="rv">خلصت نزلتك؟</h2><p class="rv d1">اطلع، واحجز اللي عجبك.</p><div class="row rv d2"><a class="btn" href="#/book">احجز</a><a class="btn ghost" href="#/courses">اتعلم تغوص</a><button class="btn ghost" id="upb">اطلع لفوق</button></div><div class="foot">شِعاب · غوص وسنوركلينج على البحر الأحمر · ٧ صباحًا إلى ٦ مساءً</div></section>`,
trips:()=>`<section class="pg" data-depth="0"><span class="kick">الرحلات</span><h1 class="rv">ست نزلات</h1><p>اختار عمقك.</p></section>${T.map((x,i)=>st(x,i)).join('')}`,
courses:()=>`<section class="pg" data-depth="0"><span class="kick">الدورات</span><h1 class="rv">اتعلم تغوص</h1><p>أربع مراحل. مدرب واحد معاك.</p></section>${C.map((x,i)=>st(x,i,1)).join('')}`,
gallery:()=>{const G=[[0,'boat'],[3,'reef'],[6,'diver'],[8,'turtle'],[12,'lion'],[20,'clown'],[30,'wreck']];
 const v=(d,n)=>`<section class="gi" data-depth="${d}"><div class="cap">${ar(d)}</div><div class="ph rv"><div class="pi"><video muted loop autoplay playsinline poster="vid/${n}-poster.jpg" src="vid/${n}.mp4"></video></div></div></section>`;
 const g=(d,k)=>`<section class="gi" data-depth="${d}"><div class="cap">${ar(d)}</div>${ph(im(k))}</section>`;
 return `<section class="pg" data-depth="0"><span class="kick">المعرض</span><h1 class="rv">من تحت</h1><p>من السطح لحد ٣٠ متر.</p></section>${g(0,'boat')}${g(3,'reef')}${v(5,'reef')}${g(6,'diver')}${g(8,'turtle')}${g(12,'lion')}${v(16,'diver')}${g(20,'clown')}${g(30,'wreck')}<div style="height:200px"></div>`},
book:q=>{const course=q.trip&&/^c\d$/.test(q.trip);const cur=byId(q.trip)||T[1];
 const ticks=T.map(x=>`<button type="button" class="tk" data-id="${x.id}" style="left:${x.d/30*100}%"><b>${ar(x.d)}</b>${x.t.split(' ')[0]}</button>`).join('');
 return `<section class="bk"><div class="bd" id="bd">${ar(cur.d)}</div>
<div class="bt"><span class="kick">${course?'الكورس':'اسحب لحد العمق اللي عايزه'}</span><h2 id="bn">${cur.t}</h2><p id="bl">${cur.l}</p></div>
${course?'':`<div class="ruler"><input type="range" id="rg" min="0" max="30" step="0.5" value="${cur.d}" aria-label="العمق">${ticks}</div>`}
<form id="f" novalidate><input type="hidden" id="trip" value="${cur.id}">
<div class="two"><div class="fld"><label>التاريخ</label><input type="date" id="date" required></div><div class="fld"><label>عدد الأفراد</label><input type="number" id="n" min="1" max="20" value="${q.n||2}"></div></div>
<div class="two"><div class="fld"><label>الاسم</label><input id="name" required autocomplete="name"></div><div class="fld"><label>موبايل</label><input id="ph" type="tel" inputmode="tel" required autocomplete="tel" placeholder="01XXXXXXXXX"></div></div>
<div class="err" id="err"></div>
<div class="tot"><div><small id="td">الإجمالي</small><b id="tt"></b></div><button class="btn" type="submit">أكد الحجز</button></div></form></section>`}
};

/* ---------- dive engine ---------- */
const SEA=[[0,[30,200,200]],[3,[15,165,191]],[8,[10,127,168]],[12,[7,93,134]],[20,[4,58,92]],[30,[1,16,28]]];
const col=d=>{d=Math.max(0,Math.min(30,d));for(let i=1;i<SEA.length;i++){if(d<=SEA[i][0]){const[a,ca]=SEA[i-1],[b,cb]=SEA[i],t=(d-a)/(b-a||1);return ca.map((v,k)=>Math.round(v+(cb[k]-v)*t))}}return SEA[5][1]};
let anchors=[[0,0]],fixed=null,dT=0,dD=0,lastY=0,vel=0,view='home',dPrev=-1;
function calc(){anchors=[[0,0]];$$('[data-depth]').forEach(el=>{const r=el.getBoundingClientRect(),y=r.top+scrollY+r.height/2-innerHeight/2;if(y>anchors[anchors.length-1][0]+1)anchors.push([Math.max(0,y),+el.dataset.depth])})}
function depthAt(y){if(fixed!=null)return fixed;const a=anchors;if(y<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(y<=a[i][0]){const[y0,d0]=a[i-1],[y1,d1]=a[i];return d0+(d1-d0)*(y-y0)/(y1-y0)}return a[a.length-1][1]}
const sea=$('#sea'),rays=$$('.rays'),vig=$('#vig'),cv=$('#cv'),cx=cv.getContext('2d');
let W=0,H=0,dpr=Math.min(2,devicePixelRatio||1);
function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr}
addEventListener('resize',()=>{size();calc()});size();
const P=Array.from({length:150},()=>({x:Math.random(),y:Math.random(),z:Math.random()*.9+.1,s:Math.random()*6.3}));
const B=[];
function paint(d,dy){
 const a=col(d-2),b=col(d+8);sea.style.background=`linear-gradient(rgb(${a}),rgb(${b}))`;
 const ro=Math.max(0,1-d/14);rays.forEach(r=>r.style.opacity=ro);vig.style.opacity=Math.min(1,d/30)*.9;
 document.querySelector('meta[name=theme-color]').content=`rgb(${a})`;
 // HUD
 $('#hd').textContent=ar(d,1);$('#hp').textContent=ar(1+d/10,1);const air=Math.round(200-2.9*d);$('#ha').textContent=ar(air);$('#hab').style.width=air/2+'%';$('#ht').textContent=ar(Math.round(28-d*.13));
 // particles
 cx.clearRect(0,0,W,H);const tt=performance.now()/1000;const dark=.45+d/30*.55;
 for(const p of P){p.y-=(.00006+Math.abs(vel)*.0004*0)+(dy/innerHeight)*p.z*1.1*(dy>0?1:1);p.s+=.01;
  if(p.y<-.02)p.y+=1.04;if(p.y>1.02)p.y-=1.04;
  const x=(p.x+Math.sin(p.s)*.004)*W,y=p.y*H;cx.globalAlpha=(.12+p.z*.4)*dark;cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,p.z*2.4*dpr,0,6.3);cx.fill()}
 if(Math.abs(dy)>4&&Math.random()<.35&&B.length<22)B.push({x:.5+(Math.random()-.5)*.3,y:1.02,r:2+Math.random()*5,s:Math.random()*6});
 cx.lineWidth=1.3*dpr;cx.strokeStyle='#fff';
 for(let i=B.length-1;i>=0;i--){const q=B[i];q.y-=.006+q.r*.0007;q.s+=.08;q.x+=Math.sin(q.s)*.0012;if(q.y<-.05){B.splice(i,1);continue}cx.globalAlpha=.5;cx.beginPath();cx.arc(q.x*W,q.y*H,q.r*dpr,0,6.3);cx.stroke()}
 cx.globalAlpha=1;
}
let cta='';
function hudCta(d){const hc=$('#hc');let txt,href,hot=false;
 if(view==='book'){txt='اطلع لفوق';href='#/';}
 else{const lst=view==='courses'?C:T;let best=null,bd=9;lst.forEach(x=>{const k=Math.abs(x.d-d);if(k<bd){bd=k;best=x}});
  if(best&&bd<1.4&&view!=='gallery'){txt=`احجز ${ar(best.d)} م · ${best.t.split(' ')[0]}`;href='#/book?trip='+best.id;hot=true}
  else if(view==='home'){txt='كمّل نزول';href='#/book'}else{txt='احجز';href='#/book'}}
 if(txt+href!==cta){cta=txt+href;hc.textContent=txt;hc.href=href;hc.classList.toggle('hot',hot)}}
let phs=[];
function loop(){
 const y=scrollY,dy=y-lastY;lastY=y;vel+=(dy-vel)*.2;
 dT=depthAt(y);dD+=(dT-dD)*.09;
 if(Math.abs(dD-dPrev)>.001||Math.abs(dy)>0||true){paint(dD,dy);hudCta(dD);deco(dD);audioUpdate(dD,dy);dPrev=dD}
 const vh=innerHeight;for(const el of phs){const r=el.parentElement.getBoundingClientRect();const c=(r.top+r.height/2-vh/2)/vh;if(Math.abs(c)<1.6)el.style.transform=`translateY(${(c*-70).toFixed(1)}px)`}
 requestAnimationFrame(loop)}
addEventListener('mousemove',e=>{const s=document.documentElement.style;s.setProperty('--mx',(e.clientX/innerWidth-.5)*2);s.setProperty('--my',(e.clientY/innerHeight-.5)*2)});


/* ---------- decompression (Buhlmann ZHL-16C N2, GF high 0.85) ---------- */
const HT=[5,8,12.5,18.5,27,38.3,54.3,77,109,146,187,239,305,390,498,635],
 ZA=[1.1696,1,.8618,.7562,.62,.5043,.441,.4,.375,.35,.3295,.3065,.2835,.261,.248,.2327],
 ZB=[.5578,.6514,.7222,.7825,.8126,.8434,.8693,.891,.9092,.9222,.9319,.9403,.9477,.9544,.9602,.9653];
const PS=1.013,WV=.0627,P0=(PS-WV)*.79,GF=.85;
let tis=HT.map(()=>P0),diveMin=0;
const Msurf=i=>PS+GF*(PS/ZB[i]+ZA[i]-PS);
function step(d,dtMin){const pa=(PS+d/10-WV)*.79;for(let i=0;i<16;i++)tis[i]=pa+(tis[i]-pa)*Math.exp(-Math.LN2/HT[i]*dtMin)}
function ndl(d){const pa=(PS+d/10-WV)*.79;let best=Infinity;
 for(let i=0;i<16;i++){const M=Msurf(i);if(tis[i]>=M){best=0;break}if(pa>M){const t=-Math.log((M-pa)/(tis[i]-pa))/(Math.LN2/HT[i]);if(t<best)best=t}}return best}
function pgroup(){let g=0;for(let i=0;i<16;i++){const M=Msurf(i);g=Math.max(g,(tis[i]-P0)/(M-P0))}return String.fromCharCode(65+Math.min(25,Math.max(0,Math.floor(g*26))))}
const SIM=20;let lastT=performance.now(),decoAcc=0;
function deco(d){const now=performance.now(),dt=Math.min(.25,(now-lastT)/1000);lastT=now;
 step(d,dt*SIM/60);if(d>.5)diveMin+=dt*SIM/60;decoAcc+=dt;
 if(decoAcc>.3){decoAcc=0;const n=ndl(d),w=$('#ndw');
  $('#hn').textContent=n===Infinity||n>99?'٩٩+':ar(Math.floor(n));$('#hg').textContent=pgroup();
  w.classList.toggle('w',n<=5&&n>0);w.classList.toggle('x',n<=0)}}
window.__sheabDeco={ndl,pgroup,step,reset:()=>{tis=HT.map(()=>P0)},get tis(){return tis}};

/* ---------- underwater sound (Web Audio, no files) ---------- */
let AC=null,AU={},soundOn=localStorage.getItem('sheab-snd')==='1';
function audioInit(){if(AC)return;AC=new (window.AudioContext||window.webkitAudioContext)();
 const len=AC.sampleRate*4,buf=AC.createBuffer(1,len,AC.sampleRate),ch=buf.getChannelData(0);let last=0;
 for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;ch[i]=last*3.5}
 const src=AC.createBufferSource();src.buffer=buf;src.loop=true;
 AU.lp=AC.createBiquadFilter();AU.lp.type='lowpass';AU.lp.frequency.value=4000;AU.lp.Q.value=.7;
 AU.hp=AC.createBiquadFilter();AU.hp.type='highpass';AU.hp.frequency.value=300;
 AU.g=AC.createGain();AU.g.gain.value=0;
 src.connect(AU.hp).connect(AU.lp).connect(AU.g).connect(AC.destination);src.start();
 AU.lfo=AC.createOscillator();AU.lfo.frequency.value=.18;AU.lfoG=AC.createGain();AU.lfoG.gain.value=500;AU.lfo.connect(AU.lfoG).connect(AU.lp.frequency);AU.lfo.start();
 AU.sub=AC.createOscillator();AU.sub.type='sine';AU.sub.frequency.value=52;AU.sg=AC.createGain();AU.sg.gain.value=0;AU.sub.connect(AU.sg).connect(AC.destination);AU.sub.start();
}
function blip(d){if(!AC||!soundOn)return;const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=Math.max(500,3000-d*90);
 const t=AC.currentTime,b=500+Math.random()*700;o.frequency.setValueAtTime(b,t);o.frequency.exponentialRampToValueAtTime(b*2.2,t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05*(1-d/40),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.12);
 o.connect(g).connect(f).connect(AC.destination);o.start(t);o.stop(t+.14)}
function audioUpdate(d,dy){if(!AC)return;const t=AC.currentTime,k=d/30;
 const on=soundOn?1:0;
 AU.lp.frequency.setTargetAtTime(4200-k*3750,t,.3);AU.lfoG.gain.setTargetAtTime(500*(1-k*.85),t,.5);AU.lfo.frequency.setTargetAtTime(.2-k*.12,t,.5);
 AU.hp.frequency.setTargetAtTime(380-k*300,t,.4);
 AU.g.gain.setTargetAtTime(on*(.16+k*.18+Math.min(.1,Math.abs(dy)*.004)),t,.25);
 AU.sg.gain.setTargetAtTime(on*k*.09,t,.5);
 if(on&&Math.abs(dy)>6&&Math.random()<.05)blip(d)}
function setSound(v,save=true){soundOn=v;if(save)localStorage.setItem('sheab-snd',v?'1':'0');const b=$('#snd');b.textContent='الصوت: '+(v?'شغّال':'مكتوم');b.setAttribute('aria-pressed',v)}
$('#snd').onclick=()=>{audioInit();if(AC.state==='suspended')AC.resume();setSound(!soundOn)};
setSound(false,false);
addEventListener('pointerdown',()=>{if(localStorage.getItem('sheab-snd')==='1'&&!AC){audioInit();AC.resume();setSound(true)}},{once:true});

/* ---------- router ---------- */
const app=$('#app');let io;
function route(){
 const raw=(location.hash||'#/').slice(1);const[path,qs]=raw.split('?');const q=Object.fromEntries(new URLSearchParams(qs||''));
 const name=({'/':'home','':'home','/trips':'trips','/courses':'courses','/gallery':'gallery','/book':'book'})[path]||'home';
 $('#veil').classList.add('on');
 setTimeout(()=>{
  view=name;fixed=null;document.body.classList.toggle('bkv',name==='book');app.innerHTML=pages[name](q);scrollTo(0,0);lastY=0;
  $$('#links a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+path));
  if(io)io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
  $$('.rv',app).forEach(el=>io.observe(el));phs=$$('.pi',app);
  document.body.style.minHeight='';
  if(name==='home'){const u=$('#upb');if(u)u.onclick=()=>scrollTo({top:0,behavior:'smooth'})}
  if(name==='book')book(q);
  calc();setTimeout(calc,600);setTimeout(calc,1800);
  dD=name==='book'?fixed??dD:0;if(name!=='book')dD=0;
  $('#veil').classList.remove('on');
 },280);
}
addEventListener('hashchange',route);
addEventListener('load',()=>setTimeout(calc,300));

function book(q){
 const f=$('#f'),rg=$('#rg');let cur=byId(q.trip)||T[1];
 const d=$('#date');const t=new Date();t.setDate(t.getDate()+1);d.min=d.value=t.toISOString().slice(0,10);
 const upd=()=>{const n=Math.max(1,+$('#n').value||1),dc=n>=4?.1:0;$('#tt').textContent=egp(cur.p*n*(1-dc));$('#td').textContent=dc?'الإجمالي · خصم المجموعة ١٠٪':`الإجمالي · ${ar(n)} ${n<11?'أفراد':'فرد'}`;
  $('#bd').textContent=ar(cur.d);$('#bn').textContent=cur.t;$('#bl').innerHTML=cur.l+'<span class="pr">'+egp(cur.p)+'</span>';$('#trip').value=cur.id;fixed=rg?+rg.value:cur.d;
  $$('.tk').forEach(k=>k.classList.toggle('on',k.dataset.id===cur.id))};
 if(rg){const pick=v=>T.reduce((a,x)=>Math.abs(x.d-v)<Math.abs(a.d-v)?x:a,T[0]);
  rg.oninput=()=>{cur=pick(+rg.value);upd();$('#bd').textContent=ar(+rg.value)};
  rg.onchange=()=>{cur=pick(+rg.value);rg.value=cur.d;upd()};
  $$('.tk').forEach(k=>k.onclick=()=>{cur=byId(k.dataset.id);rg.value=cur.d;upd()})}
 f.addEventListener('input',upd);upd();
 f.onsubmit=e=>{e.preventDefault();const nm=$('#name').value.trim(),phn=$('#ph').value.replace(/\D/g,'');
  if(nm.length<2){$('#err').textContent='اكتب اسمك';return}
  if(!/^01[0-25]\d{8}$/.test(phn)){$('#err').textContent='اكتب رقم موبايل مصري صحيح';return}
  const ref='SH-'+Math.random().toString(36).slice(2,7).toUpperCase();
  try{const a=JSON.parse(localStorage.getItem('sheab-bookings')||'[]');a.push({ref,trip:cur.id,date:d.value,n:+$('#n').value,name:nm});localStorage.setItem('sheab-bookings',JSON.stringify(a))}catch(_){}
  $('.bk').innerHTML=`<div class="ok"><h2>تمام يا ${nm.split(' ')[0]}</h2><p>سجلنا نزلتك. هنكلمك نأكد الميعاد.</p><div class="ref">${ref}</div><a class="btn" href="#/">اطلع لفوق</a></div>`;fixed=0;scrollTo(0,0)};
}
route();loop();
})();
