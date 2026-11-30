(function(){
const Q=new URLSearchParams(location.search),FLAT=Q.get('flat')==='1'||Q.get('all')==='1'||Q.get('solo')==='1';
if(FLAT)document.body.classList.add('flat');if(Q.get('only'))document.body.classList.add('only');
// progress
const pg=document.createElement('div');pg.id='prog';document.body.appendChild(pg);
addEventListener('scroll',()=>{pg.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight||1)*100)+'%'});
// preloader (home only, not in flat/screenshot mode)
const home=/index\.html$|\/$/.test(location.pathname);
if(home&&!FLAT&&!sessionStorage.sh){const p=document.createElement('div');p.id='pre';p.innerHTML='<b>شِعاب</b><i></i><em id="pren" class="mono">٠٪</em><small class="mono" style="color:#e8d9a8">DESCENDING…</small>';document.body.appendChild(p);let pn=0;const pi=setInterval(()=>{pn=Math.min(100,pn+9);document.getElementById('pren').textContent=pn.toLocaleString('ar-EG')+'٪';if(pn>=100)clearInterval(pi)},90);setTimeout(()=>p.classList.add('go'),1100);setTimeout(()=>p.remove(),2300);sessionStorage.sh=1}
// split hero title
document.querySelectorAll('.hero h1,.phero h1,.sec h2.h,.jr-h h2').forEach(h=>{const parts=h.innerHTML.split('<br>');let i=0;h.innerHTML=parts.map(l=>l.trim().split(/\s+/).map(w=>'<span class="w"><span style="--i:'+(i++)+'">'+w+'</span></span>').join(' ')).join('<br>');if(!h.closest('.hero,.phero')){h.classList.add('rv');if(window.rv)window.rv()}});
setTimeout(()=>document.querySelectorAll('.hero .w>span,.phero .w>span').forEach(s=>{s.style.animation='none';s.style.transform='none'}),3500);
// cursor
const cu=document.createElement('div');cu.id='cur';document.body.appendChild(cu);let cx=0,cy=0,tx=0,ty=0;
addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});(function f(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(f)})();
document.addEventListener('pointerover',e=>{cu.classList.toggle('big',!!e.target.closest('a,button,.card,.sp>div,summary'));const onCard=!!e.target.closest('.card');cu.classList.toggle('txt',onCard);cu.textContent=onCard?'شوف':''});
// magnetic buttons + tilt
document.querySelectorAll('.btn,.bk').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.18+'px,'+(e.clientY-r.top-r.height/2)*.25+'px)'});b.addEventListener('pointerleave',()=>b.style.transform='')});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');document.querySelectorAll('.card.tl').forEach(x=>{if(x!==c){x.classList.remove('tl');x.style.transform=''}});if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');c.classList.add('tl');c.style.transform='perspective(800px) rotateY('+((e.clientX-r.left)/r.width-.5)*-6+'deg) rotateX('+((e.clientY-r.top)/r.height-.5)*6+'deg) translateY(-6px)'}});
// horizontal scroller
const hs=document.getElementById('hs');
if(hs&&!FLAT){const tr=hs.querySelector('.tr'),bar=hs.querySelector('.bar b');let t=0,c=0;
const upd=()=>{const r=hs.getBoundingClientRect(),tot=hs.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot));t=p};
addEventListener('scroll',upd);upd();if(Q.get('only')&&Q.get('hp')!==null)t=+Q.get('hp');(function l(){c=Q.get('hp')!==null?t:c+(t-c)*.1;const mx=tr.scrollWidth-innerWidth;tr.style.transform='translateX('+(c*Math.max(0,mx))+'px)';bar.style.width=c*100+'%';requestAnimationFrame(l)})()}
// day steps
const sp=[...document.querySelectorAll('.stp')];if(sp.length){const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});sp.forEach(s=>FLAT?s.classList.add('on'):o.observe(s))}
// parallax
const px=[...document.querySelectorAll('.qt .ph')];addEventListener('scroll',()=>px.forEach(p=>{const r=p.parentNode.getBoundingClientRect();p.style.transform='translateY('+(r.top*-.12)+'px)'}));
// species tap on touch
document.querySelectorAll('.sp>div').forEach(d=>d.addEventListener('click',()=>d.classList.toggle('open')));

// god rays on heroes
window.rays=function(host){const cv=document.createElement('canvas');cv.className='rays';host.appendChild(cv);const c=cv.getContext('2d');let W,H;const rs=()=>{W=cv.width=host.offsetWidth;H=cv.height=host.offsetHeight};rs();addEventListener('resize',rs);
const R=[];for(let i=0;i<5;i++)R.push({x:.12+i*.19,w:.05+Math.random()*.05,sp:.0003+Math.random()*.0005,o:.05+Math.random()*.07});
(function a(t){c.clearRect(0,0,W,H);R.forEach(r=>{const x=(r.x+Math.sin(t*r.sp)*.06)*W,w=r.w*W;const g=c.createLinearGradient(x,0,x+w+H*.45,H);g.addColorStop(0,'rgba(255,255,255,'+r.o+')');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,0);c.lineTo(x+w,0);c.lineTo(x+w+H*.45,H);c.lineTo(x+H*.45,H);c.closePath();c.fill()});requestAnimationFrame(a)})(0)};
if(!FLAT)document.querySelectorAll('.hero,.phero').forEach(h=>{h.style.position='relative';rays(h)});
// depth gauge on inner pages (home has its own via extras2.js)
if(!/index\.html$|\/$/.test(location.pathname)&&!document.getElementById('dg')){const dg=document.createElement('div');dg.id='dg';dg.innerHTML='<span id="dgn">0.0 M</span><i><b id="dgb"></b></i><span>30</span>';document.body.appendChild(dg);addEventListener('scroll',()=>{const p=Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight||1));document.getElementById('dgn').textContent=(p*30).toFixed(1)+' M';document.getElementById('dgb').style.height=(p*100)+'%'});dispatchEvent(new Event('scroll'))}
// velocity skew on home hero title
let _ly=scrollY,_vel=0;addEventListener('scroll',()=>{_vel=scrollY-_ly;_ly=scrollY});
(function _sk(){_vel*=.88;const h=document.querySelector('.hero h1');if(h)h.style.transform='skewY('+Math.max(-3,Math.min(3,_vel*.05)).toFixed(2)+'deg)';requestAnimationFrame(_sk)})();
// lightbox for journal figures
const jimgs=[...document.querySelectorAll('.jr-f img')];
if(jimgs.length){let ji=0;
const AR2='٠١٢٣٤٥٦٧٨٩',toAr=n=>String(n).replace(/\d/g,d=>AR2[d]);
const lb=document.createElement('div');lb.id='lb';lb.innerHTML='<button class="nav nx" aria-label="next">‹</button><button class="nav pv2" aria-label="prev">›</button><img src="" alt=""><span class="mono" id="lbc"></span><div class="cnt" id="lbn"></div><b>×</b>';document.body.appendChild(lb);
const li=lb.querySelector('img'),lc=lb.querySelector('#lbc'),ln=lb.querySelector('#lbn');
function show(i){ji=(i+jimgs.length)%jimgs.length;const im=jimgs[ji];li.src=im.src;li.alt=im.alt||'';lc.textContent=im.nextElementSibling?im.nextElementSibling.textContent:'';ln.textContent=toAr(ji+1)+' من '+toAr(jimgs.length);lb.dataset.i=ji}
function openLb(i){show(i);lb.classList.add('on');document.body.style.overflow='hidden'}
function closeLb(){lb.classList.remove('on');document.body.style.overflow=''}
jimgs.forEach((im,i)=>{im.style.cursor='zoom-in';im.addEventListener('click',()=>openLb(i))});
lb.querySelector('.nx').onclick=e=>{e.stopPropagation();show(ji+1)};
lb.querySelector('.pv2').onclick=e=>{e.stopPropagation();show(ji-1)};
lb.onclick=e=>{if(e.target===lb||e.target.tagName==='B')closeLb()};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(ji+1);if(e.key==='ArrowRight')show(ji-1)});
const rp=document.createElement('div');rp.id='rp';document.body.appendChild(rp);
addEventListener('scroll',()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);rp.style.width=(p*100)+'%'},{passive:true})}// back to surface button
const sb=document.createElement('button');sb.id='surface';sb.textContent='اطلع للسطح ↑';sb.setAttribute('aria-label','الرجوع لأعلى الصفحة');sb.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(sb);
addEventListener('scroll',()=>sb.classList.toggle('show',scrollY>innerHeight*1.2));
// mobile cta
if(!/book\.html/.test(location.pathname)){const a=document.createElement('a');a.className='cta-m';a.href='book.html';a.textContent='اطلب رحلتك';document.body.appendChild(a)}
})();
(function(){const Q=new URLSearchParams(location.search),hp=Q.get('hp'),hs=document.getElementById('hs');if(hp!==null&&hs&&!Q.get('only'))addEventListener('load',()=>{scrollTo({top:hs.offsetTop+(+hp)*(hs.offsetHeight-innerHeight),behavior:'instant'});setTimeout(()=>dispatchEvent(new Event('scroll')),50)})})();

// v13 card tilt (desktop only)
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.addEventListener('mousemove',ev=>{const c=ev.target.closest&&ev.target.closest('.card');document.querySelectorAll('.card.tilting').forEach(x=>{if(x!==c){x.style.transform='';x.classList.remove('tilting')}});if(!c)return;const r=c.getBoundingClientRect(),dx=(ev.clientX-r.left)/r.width-.5,dy=(ev.clientY-r.top)/r.height-.5;c.classList.add('tilting');c.style.transform='perspective(900px) rotateY('+(-dx*6)+'deg) rotateX('+(dy*6)+'deg) translateY(-4px)'},{passive:true})}
