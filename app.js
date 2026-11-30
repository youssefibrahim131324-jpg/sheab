(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ar=n=>Number(n).toLocaleString('ar-EG');
const egp=n=>ar(Math.round(n))+' ج';
const T={
snorkel:{t:'سنوركلينج على الشعاب',k:'a',lvl:'مبتدئ',depth:3,dur:'٢ ساعة',price:650,img:'reef'},
first:{t:'أول غطسة',k:'a',lvl:'بدون خبرة',depth:6,dur:'٣ ساعات',price:1400,img:'diver'},
turtle:{t:'رحلة السلاحف',k:'a',lvl:'كل المستويات',depth:8,dur:'نصف يوم',price:1100,img:'turtle'},
reef:{t:'جدار الشعاب',k:'b',lvl:'غواص معتمد',depth:20,dur:'يوم كامل',price:1800,img:'clown'},
night:{t:'غطسة الليل',k:'b',lvl:'غواص معتمد',depth:12,dur:'٣ ساعات',price:1500,img:'lion'},
wreck:{t:'الحطام الغارق',k:'b',lvl:'متقدم',depth:30,dur:'يومان على يخت',price:4800,img:'wreck'}
};
const C=[
{n:'٠١',t:'Discover',a:'تجربة غطس',d:'يوم واحد. من غير شهادة.',days:'١ يوم',price:1400,img:'diver'},
{n:'٠٢',t:'Open Water',a:'المستوى الأول',d:'من الصفر لغواص معتمد.',days:'٣–٤ أيام',price:9500,img:'reef'},
{n:'٠٣',t:'Advanced',a:'المتقدم',d:'عمق وملاحة وليل.',days:'٢–٣ أيام',price:8200,img:'wreck'},
{n:'٠٤',t:'Rescue',a:'الإنقاذ',d:'تتعلم تنقذ غيرك.',days:'٣ أيام',price:8800,img:'lion'}
];
const S=[{n:'الشعاب القريبة',z:'ضحل',m:12,d:'أول مكان تتعلم فيه.'},{n:'حدائق الأنيمون',z:'متوسط',m:20,d:'أسماك المهرج في بيتها.'},{n:'خليج السلاحف',z:'ضحل',m:8,d:'عشب بحري وسلاحف خضراء.'},{n:'الحطام',z:'عميق',m:30,d:'سفينة نايمة على القاع.'}];
const im=k=>`img/${k}.jpg`;
const card=(id,i=0)=>{const x=T[id];return `<a class="card rv d${i%4}" href="#/book?trip=${id}" data-tilt><img loading="lazy" src="${im(x.img)}" alt="${x.t}"><span class="tag">${x.lvl}</span><div class="tx"><h3>${x.t}</h3><div class="m"><span>${x.dur} · ${ar(x.depth)} م</span><span>${egp(x.price)}</span></div></div></a>`};

/* ---------- wizard ---------- */
const W={lvl:null,days:null,n:2,step:0};
const plan=()=>{
 const{lvl,days}=W;let items=[],title,why;
 if(lvl==='none'){
  if(days===1){items=[['first']];title='أول غطسة';why='نزلة هادية مع مدرب مخصوص ليك.'}
  else if(days===2){items=[['first'],['turtle']];title='غطسة وسلاحف';why='يوم تتعلم، ويوم تتفرج.'}
  else{items=[['c',1]];title='كورس Open Water';why='في ٣–٤ أيام تطلع بشهادة غوص.'}
 }else if(lvl==='basic'){
  if(days===1){items=[['reef']];title='جدار الشعاب';why='يوم كامل على جدار شعاب وأنيمون.'}
  else if(days===2){items=[['reef'],['night']];title='نهار وليل';why='نفس الشعاب، بس بالنهار وبالكشاف.'}
  else{items=[['c',2]];title='كورس Advanced';why='ترفع مستواك لحد ٣٠ متر.'}
 }else{
  if(days===1){items=[['reef']];title='جدار الشعاب';why='غطستين على أحسن جدار.'}
  else if(days===2){items=[['wreck']];title='الحطام الغارق';why='يومين على يخت، لحد ٣٠ متر.'}
  else{items=[['wreck'],['reef']];title='حطام وشعاب';why='يخت للحطام، ويوم على الجدار.'}
 }
 const rows=items.map(([a,b])=>a==='c'?{t:C[b].t,p:C[b].price,img:C[b].img}:{t:T[a].t,p:T[a].price,img:T[a].img,id:a});
 const pp=rows.reduce((s,r)=>s+r.p,0);const disc=W.n>=4?.1:0;
 return{rows,title,why,pp,disc,total:pp*W.n*(1-disc),id:rows[0].id||'first'};
};
function wz(){
 const el=$('#wz');if(!el)return;
 const bar=`<div class="prog">${[0,1,2,3].map(i=>`<i class="${i<=W.step?'on':''}"></i>`).join('')}</div>`;
 let h='';
 if(W.step===0)h=`<div class="step"><div class="q">إيه مستواك؟</div><div class="opts">
  <button class="opt" data-a="lvl" data-v="none">أول مرة <small>من غير شهادة</small></button>
  <button class="opt" data-a="lvl" data-v="basic">غواص معتمد <small>Open Water</small></button>
  <button class="opt" data-a="lvl" data-v="adv">غواص متقدم <small>Advanced +</small></button></div></div>`;
 else if(W.step===1)h=`<div class="step"><div class="q">كام يوم؟</div><div class="opts">
  <button class="opt" data-a="days" data-v="1">يوم واحد</button>
  <button class="opt" data-a="days" data-v="2">يومين</button>
  <button class="opt" data-a="days" data-v="3">٣ أيام أو أكتر</button></div><button class="back" data-a="back">رجوع</button></div>`;
 else if(W.step===2)h=`<div class="step"><div class="q">كام فرد؟</div><div class="stp"><button data-a="n" data-v="1" aria-label="زيادة">+</button><b>${ar(W.n)}</b><button data-a="n" data-v="-1" aria-label="نقص">−</button></div>
  <button class="btn" data-a="go">اعرض رحلتي</button><br><button class="back" data-a="back">رجوع</button></div>`;
 else{const p=plan();
  h=`<div class="step res"><div class="pics">${p.rows.map(r=>`<div><img src="${im(r.img)}" alt=""></div>`).join('')}</div>
  <h3>${p.title}</h3><p>${p.why}</p>
  <div>${p.rows.map(r=>`<div class="row"><span>${r.t}</span><span>${egp(r.p)}</span></div>`).join('')}
  <div class="row"><span>${ar(W.n)} ${W.n<11?'أفراد':'فرد'}</span><span>${p.disc?'خصم ١٠٪ للمجموعة':'للفرد'}</span></div></div>
  <div class="tot"><div><small>الإجمالي</small><br><b>${egp(p.total)}</b></div><a class="btn mag" href="#/book?trip=${p.id}&n=${W.n}">احجز</a></div>
  <button class="back" data-a="reset">ابدأ من جديد</button></div>`}
 el.innerHTML=bar+h;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='lvl'){W.lvl=v;W.step=1}else if(a==='days'){W.days=+v;W.step=2}
 else if(a==='n'){W.n=Math.min(12,Math.max(1,W.n+ +v))}else if(a==='go')W.step=3;
 else if(a==='back')W.step--;else if(a==='reset'){W.step=0;W.lvl=W.days=null}
 wz();
});

/* ---------- pages ---------- */
const pages={
home:()=>`
<section class="hero" id="hero"><video autoplay muted loop playsinline poster="vid/reef-poster.jpg"><source src="vid/reef.mp4" type="video/mp4"></video>
 <div class="in"><h1 class="rv">شِعاب</h1><p class="rv d1">البحر الأحمر من تحت.</p><a class="btn mag rv d2" href="#pick">اختار رحلتك</a></div><span class="cue">انزل</span></section>
<section class="wrap" style="background:var(--sea)"><div class="stmt" id="stmt">${'كل غطسة هنا بتبدأ بـ سكوت وبعدين ألوان'.split(' ').map(w=>`<span>${w==='سكوت'||w==='ألوان'?'<em>'+w+'</em>':w}</span>`).join(' ')}</div></section>
<section style="background:linear-gradient(var(--sea),var(--dp));padding-bottom:10vh"><div class="wrap" style="padding-bottom:5vh"><div class="sec-h"><div><span class="kick">الرحلات</span><h2 class="rv">اختار نزلتك</h2></div><a class="btn ghost" href="#/trips">كل الرحلات</a></div></div>
 <div class="strip">${Object.keys(T).map(card).join('')}</div></section>
<section class="pick" id="pick"><div class="wrap"><div class="box"><div><span class="kick">٣ خطوات</span><h2 class="rv">اعرف رحلتك في دقيقة</h2><p class="lead rv d1">مستواك وأيامك وعددكم. والباقي علينا.</p></div><div class="wz rv d2" id="wz"></div></div></div></section>
<section class="sites"><div class="wrap"><div class="sec-h"><div><span class="kick">المواقع</span><h2 class="rv">كل ما تنزل أعمق</h2></div></div>
 ${S.map((s,i)=>`<div class="site rv"><div class="n">${ar(s.m)}<small> م</small></div><div><h3>${s.n}</h3><p style="opacity:.7">${s.d}</p></div><div class="bar" style="--w:${s.m/30*100}%"><i></i></div><div class="z">${s.z}</div></div>`).join('')}</div></section>
<section class="cta"><img loading="lazy" src="img/boat.jpg" alt=""><div class="in"><h2 class="rv">المركب مستنيك</h2><a class="btn mag rv d1" href="#/book">احجز مكانك</a></div></section>`,
trips:()=>`<div class="ph"><span class="kick">الرحلات</span><h1>اختار نزلتك</h1><p>من أول مرة لحد الحطام.</p></div>
<div class="filters"><button class="f on" data-f="all">الكل</button><button class="f" data-f="a">مبتدئين</button><button class="f" data-f="b">غواصين معتمدين</button></div>
<div class="grid" id="tg">${Object.keys(T).map(card).join('')}</div>`,
courses:()=>`<div class="ph"><span class="kick">الدورات</span><h1>اتعلم تغوص</h1><p>أربع مراحل. مدرب واحد معاك.</p></div>
${C.map(c=>`<a class="course rv" href="#/book?trip=c${+c.n.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))-1}" data-img="${c.img}"><div class="n">${c.n}</div><div><h3>${c.t}<small>${c.a}</small></h3><p>${c.d}</p></div><div class="r"><b>${egp(c.price)}</b>${c.days}</div></a>`).join('')}
<div class="hov" id="hov"><img alt=""></div>`,
gallery:()=>`<div class="ph"><span class="kick">المعرض</span><h1>من تحت</h1></div>
<div class="mas">${['reef','turtle','clown','diver','wreck','lion','boat'].map(k=>`<figure class="rv" data-src="${im(k)}"><img loading="lazy" src="${im(k)}" alt=""></figure>`).join('')}
<figure class="rv" data-vid="vid/reef.mp4"><video muted loop autoplay playsinline src="vid/reef.mp4" poster="vid/reef-poster.jpg"></video></figure>
<figure class="rv" data-vid="vid/diver.mp4"><video muted loop autoplay playsinline src="vid/diver.mp4" poster="vid/diver-poster.jpg"></video></figure></div>`,
book:q=>{
 const opts=Object.keys(T).map(k=>`<option value="${k}">${T[k].t}</option>`).join('')+C.map((c,i)=>`<option value="c${i}">كورس ${c.t}</option>`).join('');
 return `<div class="ph"><span class="kick">الحجز</span><h1>احجز مكانك</h1><p>املا البيانات وهنكلمك نأكد.</p></div>
<div class="bk" id="bk"><form id="f" novalidate>
 <div class="fld"><label>الرحلة</label><select id="trip">${opts}</select></div>
 <div class="two"><div class="fld"><label>التاريخ</label><input type="date" id="date" required></div><div class="fld"><label>عدد الأفراد</label><input type="number" id="n" min="1" max="20" value="${q.n||2}"></div></div>
 <div class="two"><div class="fld"><label>الاسم</label><input id="name" required autocomplete="name"></div><div class="fld"><label>موبايل</label><input id="ph" type="tel" inputmode="tel" required autocomplete="tel" placeholder="01XXXXXXXXX"></div></div>
 <button class="btn mag" type="submit" style="justify-self:start">أكد الحجز</button><p id="err" style="color:var(--co)"></p></form>
 <aside class="sum"><img id="si" alt=""><div class="b"><h3 id="st"></h3><div class="row"><span>للفرد</span><span id="sp"></span></div><div class="row"><span id="sd"></span><span id="sdv"></span></div><div class="tot" style="margin-top:1rem"><div><small>الإجمالي</small><br><b id="stt"></b></div></div></div></aside></div>`}
};
const item=id=>id[0]==='c'?{t:'كورس '+C[+id.slice(1)].t,p:C[+id.slice(1)].price,img:C[+id.slice(1)].img}:{t:T[id].t,p:T[id].price,img:T[id].img};

/* ---------- router ---------- */
const app=$('#app');let cleanup=[];
function route(){
 cleanup.forEach(f=>f());cleanup=[];
 const raw=(location.hash||'#/').slice(1);
 if(raw==='pick'||raw==='/pick'){return}
 const[path,qs]=raw.split('?');const q=Object.fromEntries(new URLSearchParams(qs||''));
 const name=({'/':'home','':'home','/trips':'trips','/courses':'courses','/gallery':'gallery','/book':'book'})[path]||'home';
 $('#veil').classList.add('on');
 setTimeout(()=>{
  app.innerHTML=pages[name](q);window.scrollTo(0,0);
  $$('#links a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+path));
  init(name,q);$('#veil').classList.remove('on');
 },name?260:0);
}
window.addEventListener('hashchange',route);

function init(name,q){
 // reveal
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});
 $$('.rv',app).forEach(el=>io.observe(el));cleanup.push(()=>io.disconnect());
 // tilt + magnetic
 bindFx();
 if(name==='home'){
  wz();
  const sp=$$('#stmt span');
  const onS=()=>{const y=scrollY,h=innerHeight,st=$('#stmt').getBoundingClientRect();const p=Math.min(1,Math.max(0,(h*.85-st.top)/(h*.6)));sp.forEach((s,i)=>s.classList.toggle('on',i<=p*sp.length));
   const v=$('#hero video');if(v&&y<h)v.style.transform=`translateY(${y*.25}px) scale(1.04)`;};
  addEventListener('scroll',onS,{passive:true});cleanup.push(()=>removeEventListener('scroll',onS));onS();
  $$('.site').forEach(s=>io.observe(s));
  const hv=$('#hero video');if(hv)hv.play().catch(()=>{});
 }
 if(name==='trips'){
  $$('.f').forEach(b=>b.onclick=()=>{$$('.f').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
   $('#tg').innerHTML=Object.keys(T).filter(k=>f==='all'||T[k].k===f).map(k=>card(k)).join('');$$('#tg .rv').forEach(el=>el.classList.add('vis'));bindFx()});
 }
 if(name==='courses'){
  const h=$('#hov'),hi=$('img',h);
  const mv=e=>{h.style.transform=`translate(${e.clientX-140}px,${e.clientY-180}px)`+(h.classList.contains('on')?'':' scale(.8)')};
  $$('.course').forEach(c=>{c.onmouseenter=()=>{hi.src=im(c.dataset.img);h.classList.add('on')};c.onmouseleave=()=>h.classList.remove('on')});
  addEventListener('mousemove',mv);cleanup.push(()=>removeEventListener('mousemove',mv));
 }
 if(name==='gallery'){
  $$('.mas figure').forEach(f=>f.onclick=()=>{const l=$('#lb');l.innerHTML=f.dataset.src?`<img src="${f.dataset.src}" alt="">`:`<video src="${f.dataset.vid}" autoplay controls loop playsinline></video>`;l.classList.add('on')});
  $('#lb').onclick=()=>{$('#lb').classList.remove('on');$('#lb').innerHTML=''};
 }
 if(name==='book')book(q);
}
function book(q){
 const f=$('#f'),sel=$('#trip');sel.value=q.trip&&(T[q.trip]||/^c[0-3]$/.test(q.trip))?q.trip:'first';
 const d=$('#date');const t=new Date();t.setDate(t.getDate()+1);d.min=d.value=t.toISOString().slice(0,10);
 const upd=()=>{const x=item(sel.value),n=Math.max(1,+$('#n').value||1),dc=n>=4?.1:0;
  $('#si').src=im(x.img);$('#st').textContent=x.t;$('#sp').textContent=egp(x.p);$('#sd').textContent=dc?'خصم المجموعة':'عدد الأفراد';$('#sdv').textContent=dc?'١٠٪':ar(n);$('#stt').textContent=egp(x.p*n*(1-dc))};
 ['change','input'].forEach(ev=>f.addEventListener(ev,upd));upd();
 f.onsubmit=e=>{e.preventDefault();const nm=$('#name').value.trim(),ph=$('#ph').value.replace(/\D/g,'');
  if(nm.length<2){$('#err').textContent='اكتب اسمك';return}
  if(!/^01[0-25]\d{8}$/.test(ph)){$('#err').textContent='اكتب رقم موبايل مصري صحيح';return}
  const ref='SH-'+Math.random().toString(36).slice(2,7).toUpperCase();
  try{const a=JSON.parse(localStorage.getItem('sheab-bookings')||'[]');a.push({ref,trip:sel.value,date:d.value,n:+$('#n').value,name:nm});localStorage.setItem('sheab-bookings',JSON.stringify(a))}catch(_){}
  $('#bk').innerHTML=`<div class="ok"><h2>تمام يا ${nm.split(' ')[0]}</h2><p>سجلنا طلبك وهنكلمك لتأكيد الميعاد.</p><div class="ref">${ref}</div><a class="btn" href="#/">الرئيسية</a></div>`};
}

/* ---------- fx ---------- */
function bindFx(){
 $$('[data-tilt]').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${-x*10}deg) rotateX(${y*10}deg)`};c.onmouseleave=()=>c.style.transform=''});
 $$('.mag').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`};b.onmouseleave=()=>b.style.transform=''});
}
const cur=$('#cur');
if(matchMedia('(pointer:fine)').matches){
 addEventListener('mousemove',e=>{cur.classList.add('on');cur.style.transform=`translate(${e.clientX-7}px,${e.clientY-7}px)`;cur.classList.toggle('big',!!e.target.closest('a,button,.card,figure'))});
}
const nav=$('#nav'),dn=$('#dn'),db=$('#dbar');
addEventListener('scroll',()=>{
 nav.classList.toggle('s',scrollY>40);
 const max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,scrollY/max):0;
 dn.textContent=ar(Math.round(p*30));db.style.setProperty('--p',p*100+'%');
 const c=(a,b,t)=>Math.round(a+(b-a)*t);
 const bg=`rgb(${c(10,2,p)},${c(93,19,p)},${c(112,26,p)})`;document.documentElement.style.setProperty('--bg',bg);
},{passive:true});
route();
})();
