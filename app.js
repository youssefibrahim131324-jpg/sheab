(function(){
const S=window.SHEAB||{};
const th=localStorage.getItem('sheab-theme');if(th)document.body.classList.add(th);
if(localStorage.getItem('sheab-abyss')==='1')document.body.classList.add('abyss');
const nav=[['index.html','الرئيسية'],['trips.html','الرحلات'],['courses.html','الكورسات'],['sites.html','المواقع'],['journal.html','يوميات'],['about.html','قصتنا'],['book.html','احجز']];
const page=location.pathname.split('/').pop()||'index.html';
const h=document.getElementById('hdr');
if(h){h.className='top';h.innerHTML='<a href="index.html"><b class="ser">شِعاب</b></a><nav id="nv">'+nav.map(n=>`<a href="${n[0]}" class="${n[0]===page?'on':''}">${n[1]}</a>`).join('')+'</nav><a class="bk" href="book.html">احجز</a><button class="menu" id="mb" aria-label="menu">☰</button>';
document.getElementById('mb').onclick=()=>document.getElementById('nv').classList.toggle('open');
addEventListener('scroll',()=>h.classList.toggle('sc',scrollY>40));}
const f=document.getElementById('ftr');
if(f)f.innerHTML='<div class="fg"><div><h5 class="ser" style="font-size:26px">شِعاب</h5>مركز غوص على البحر الأحمر: رحلات وسنوركلينج وكورسات بمجموعات صغيرة، ومدرب معاك من أول نزلة.<div style="margin-top:14px"><h5>نشرة البحر</h5><form id="nl" style="display:flex;gap:8px;max-width:340px"><input name="email" type="email" required placeholder="إيميلك" style="flex:1;min-width:0;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25);color:#fff;padding:8px 10px;font-family:inherit"><button style="background:var(--sand);border:0;color:var(--ink);padding:8px 14px;font-weight:700;cursor:pointer;font-family:inherit">اشترك</button></form><small id="nlm" style="margin-top:6px"></small></div></div><div><h5>صفحات</h5>'+nav.map(n=>`<a href="${n[0]}">${n[1]}</a><br>`).join('')+'</div><div><h5>تواصل</h5>رقم المركز: +20 150 872 3611<br><a href="admin.html">لوحة الطلبات</a><div class="ths" id="ths"><small>لون الموقع:</small><button data-th="" style="background:linear-gradient(135deg,#e8d9a8 50%,#0e5a63 50%)" aria-label="رملي"></button><button data-th="th-coral" style="background:linear-gradient(135deg,#f0b59a 50%,#a33d2a 50%)" aria-label="مرجاني"></button><button data-th="th-lagoon" style="background:linear-gradient(135deg,#bfe3c8 50%,#1d6e4a 50%)" aria-label="لاجوني"></button><button id="abyssbtn">وضع الأعماق</button><button id="fontbtn">خط أكبر</button><button id="copybtn">انسخ لينك الصفحة</button></div></div></div><small>الصور من Wikimedia Commons: '+(S.credits||[]).map(c=>c[0]+' ('+c[1]+')').join('، ')+'.</small>';
const ths=document.getElementById('ths');if(ths){const cur=localStorage.getItem('sheab-theme')||'';ths.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.th===cur);b.onclick=()=>{document.body.classList.remove('th-coral','th-lagoon');if(b.dataset.th)document.body.classList.add(b.dataset.th);localStorage.setItem('sheab-theme',b.dataset.th);ths.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}})}
if(localStorage.getItem('sheab-bigfont')==='1')document.body.classList.add('bigfont');
const cb=document.getElementById('copybtn');if(cb)cb.onclick=()=>{const u=location.href;const done=()=>{cb.textContent='اتنسخ ✓';setTimeout(()=>cb.textContent='انسخ لينك الصفحة',1600)};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done).catch(()=>{const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();done()})}else{const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();done()}};
const fb=document.getElementById('fontbtn');if(fb){fb.classList.toggle('on',document.body.classList.contains('bigfont'));fb.onclick=()=>{const on=document.body.classList.toggle('bigfont');fb.classList.toggle('on',on);localStorage.setItem('sheab-bigfont',on?'1':'0')}}
const ab=document.getElementById('abyssbtn');if(ab){ab.classList.toggle('on',document.body.classList.contains('abyss'));ab.onclick=()=>{const on=document.body.classList.toggle('abyss');ab.classList.toggle('on',on);localStorage.setItem('sheab-abyss',on?'1':'0')}}
// v17 command palette
(function(){const pal=document.createElement('div');pal.id='pal';pal.innerHTML='<div class="pal-b"><input id="palin" placeholder="دوّر أو اكتب أمر..."><div class="pal-l" id="pall"></div></div>';document.body.appendChild(pal);
const kb=document.createElement('button');kb.className='pal-k';kb.textContent='Ctrl+K';kb.setAttribute('aria-label','فتح الأوامر');document.body.appendChild(kb);
const CMDS=[['الرئيسية','صفحة','index.html'],['الرحلات','صفحة','trips.html'],['الكورسات','صفحة','courses.html'],['المواقع','صفحة','sites.html'],['يوميات','صفحة','journal.html'],['قصتنا','صفحة','about.html'],['احجز','صفحة','book.html'],['لوحة الطلبات','صفحة','admin.html'],
['وضع الأعماق','تبديل',()=>{const b=document.getElementById('abyssbtn');if(b)b.click()}],
['لون رملي','ثيم',()=>setTh('')],['لون مرجاني','ثيم',()=>setTh('th-coral')],['لون لاجوني','ثيم',()=>setTh('th-lagoon')]];
function setTh(v){const b=document.querySelector('#ths button[data-th="'+v+'"]');if(b)b.click()}
let list=[],sel=0;
function draw(q){list=CMDS.filter(c=>!q||c[0].includes(q));sel=0;
pall.innerHTML=list.length?list.map((c,i)=>'<div class="pal-i'+(i===sel?' sel':'')+'" data-i="'+i+'"><span>'+c[0]+'</span><small>'+c[1]+'</small></div>').join(''):'<div class="pal-i"><span>لا نتائج</span></div>'}
function open(){pal.classList.add('on');palin.value='';draw('');setTimeout(()=>palin.focus(),30)}
function close(){pal.classList.remove('on')}
function go(c){if(!c)return;close();if(typeof c[2]==='string')location.href=c[2];else c[2]()}
kb.onclick=open;
pal.onclick=e=>{if(e.target===pal)close()};
pall.onclick=e=>{const it=e.target.closest('.pal-i');if(it&&it.dataset.i!=null)go(list[+it.dataset.i])};
palin.oninput=()=>draw(palin.value.trim());
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('on')?close():open()}
if(!pal.classList.contains('on'))return;
if(e.key==='Escape')close();
if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+list.length)%Math.max(1,list.length);pall.querySelectorAll('.pal-i').forEach((x,i)=>x.classList.toggle('sel',i===sel));pall.querySelector('.sel')?.scrollIntoView({block:'nearest'})}
if(e.key==='Enter')go(list[sel])});
window.__pal={open,close,cmds:()=>CMDS.length,list:()=>list.map(x=>x[0])}})();
const nl=document.getElementById('nl');if(nl)nl.onsubmit=e=>{e.preventDefault();const a=JSON.parse(localStorage.getItem('sheab_news')||'[]');a.unshift({email:nl.email.value,at:new Date().toISOString()});localStorage.setItem('sheab_news',JSON.stringify(a));document.getElementById('nlm').textContent='تمام، سجلنا إيميلك.';nl.reset()};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const ALL=/[?&]all=1/.test(location.search);function rv(){document.querySelectorAll('.rv:not(.in)').forEach(e=>{const sib=[...e.parentElement.children].filter(x=>x.classList&&x.classList.contains('rv'));e.style.setProperty('--d',(Math.max(0,sib.indexOf(e))*.09)+'s');ALL?e.classList.add('in'):io.observe(e)})}rv();window.rv=rv;
// bubbles
window.bubbles=function(cv,speed){const c=cv.getContext('2d');let W,H,bs=[];function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
for(let i=0;i<46;i++)bs.push({x:Math.random(),y:Math.random(),r:1+Math.random()*4,v:.1+Math.random()*.5,w:Math.random()*6});
(function a(t){c.clearRect(0,0,W,H);const sp=typeof speed==='function'?speed():1;bs.forEach(b=>{b.y-=b.v*.0016*sp*(1+b.r/3);if(b.y<-.05){b.y=1.05;b.x=Math.random()}
const x=b.x*W+Math.sin(t/900+b.w)*10,y=b.y*H;c.beginPath();c.arc(x,y,b.r,0,7);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.stroke();c.fillStyle='rgba(255,255,255,.08)';c.fill()});requestAnimationFrame(a)})(0)};
window.money=n=>n.toLocaleString('ar-EG')+' ج.م';
window.tripCard=t=>`<div class="card rv" data-id="${t.id}"><div class="im"><div style="background-image:url(img/${t.img}.jpg)"></div></div><div class="bd"><h4 class="ser">${t.t}</h4><div class="meta"><span>${t.lvl}</span><span>${t.depth}</span><span>${t.dur}</span></div><p>${t.d}</p><div class="ft"><span>${money(t.price)} <small style="font-weight:400;color:#4a5f64">(مثال)</small></span><a href="book.html?trip=${t.id}">اطلب</a></div></div></div>`;
})();
