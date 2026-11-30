(function(){
const Q=new URLSearchParams(location.search),FLAT=Q.get('flat')==='1'||Q.get('all')==='1'||Q.get('solo')==='1';
// page depth gauge
const dg=document.createElement('div');dg.id='dg';dg.innerHTML='<span id="dgn">0 M</span><i><b id="dgb"></b></i><span>30</span>';document.body.appendChild(dg);
const hd=document.getElementById('hd');
function dgu(){const p=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));document.getElementById('dgn').textContent=Math.round(p*30)+' M';document.getElementById('dgb').style.top=(p*100)+'%';if(hd)hd.textContent=(p*30).toFixed(1)+' M'}
addEventListener('scroll',dgu);dgu();
// map
const P=[{n:'الغردقة',e:'HURGHADA',x:300,y:300,t:'جزر ورحلات مركب',d:'رحلات يوم كامل بالمركب، سنوركلينج وأول غطسة. بداية مناسبة للمبتدئين.',tg:['مبتدئ','سنوركلينج','يوم كامل']},
{n:'الأجراس',e:'DAHAB',x:262,y:118,t:'غطسة جدارية',d:'موقع جداري عميق. للغواصين المتقدمين مع خطة واضحة ومدرب.',tg:['متقدم','جدار','مدرب']},
{n:'رأس محمد',e:'RAS MOHAMMED',x:290,y:70,t:'محمية طبيعية',d:'جدران مرجان وأسماك ملونة عند طرف سيناء. مستويات مختلفة حسب النقطة.',tg:['محمية','مرجان','مستويات']},
{n:'ثيستلجورم',e:'THISTLEGORM',x:292,y:212,t:'حطام سفينة',d:'سفينة غارقة من أشهر مواقع الغطس في البحر الأحمر. للغواصين المعتمدين.',tg:['حطام','معتمد']},
{n:'مرسى علم',e:'MARSA ALAM',x:178,y:392,t:'سلاحف وأعشاب بحرية',d:'مياه هادية وفرصة لمشاهدة السلاحف قرب الأعشاب البحرية.',tg:['كل المستويات','سلاحف']}];
const pg=document.getElementById('pins'),mc=document.getElementById('mc');
if(pg){pg.innerHTML=P.map((p,i)=>`<g class="pin" data-i="${i}" transform="translate(${p.x} ${p.y})"><circle class="r" r="5" cy="0"/><circle class="c" r="5"/><text x="12" y="4">${p.n}</text></g>`).join('');
function sel(i){const p=P[i];pg.querySelectorAll('.pin').forEach((e,j)=>e.classList.toggle('on',i===j));mc.innerHTML=`<span class="mono" style="color:var(--sand)">${p.e}</span><h3 class="ser">${p.n} · ${p.t}</h3><p>${p.d}</p><div class="tags">${p.tg.map(x=>'<span>'+x+'</span>').join('')}</div>`}
pg.querySelectorAll('.pin').forEach(e=>{e.onclick=()=>sel(+e.dataset.i);e.onmouseenter=()=>sel(+e.dataset.i)});sel(3)}
// fish school
const cv=document.getElementById('fish');
if(cv){const c=cv.getContext('2d');let W,H;const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};rs();addEventListener('resize',rs);
let mx=-999,my=-999;cv.parentNode.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top});cv.parentNode.addEventListener('pointerleave',()=>{mx=-999});
const F=[];for(let i=0;i<70;i++)F.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*2,vy:(Math.random()-.5),s:5+Math.random()*5});
function st(){cv.style.pointerEvents='none';c.clearRect(0,0,W,H);
for(const f of F){let ax=0,ay=0,n=0,cx=0,cy=0,sx=0,sy=0;for(const g of F){if(g===f)continue;const dx=g.x-f.x,dy=g.y-f.y,d=dx*dx+dy*dy;if(d<9000){n++;cx+=g.x;cy+=g.y;sx+=g.vx;sy+=g.vy;if(d<400){ax-=dx*.002;ay-=dy*.002}}}
if(n){ax+=(cx/n-f.x)*.0004+(sx/n-f.vx)*.03;ay+=(cy/n-f.y)*.0004+(sy/n-f.vy)*.03}
const dx=f.x-mx,dy=f.y-my,d=Math.hypot(dx,dy);if(d<160){ax+=dx/d*.35;ay+=dy/d*.35}
ax+=Math.sin(f.y*.01+performance.now()/2000)*.01;
f.vx+=ax;f.vy+=ay;const sp=Math.hypot(f.vx,f.vy),m=3.2;if(sp>m){f.vx*=m/sp;f.vy*=m/sp}if(sp<.8){f.vx*=1.1;f.vy*=1.1}
f.x+=f.vx;f.y+=f.vy;if(f.x<-20)f.x=W+20;if(f.x>W+20)f.x=-20;if(f.y<-20)f.y=H+20;if(f.y>H+20)f.y=-20;
const a=Math.atan2(f.vy,f.vx);c.save();c.translate(f.x,f.y);c.rotate(a);c.fillStyle='rgba(232,217,168,.85)';c.beginPath();c.moveTo(f.s*1.6,0);c.quadraticCurveTo(0,-f.s*.8,-f.s*1.4,0);c.quadraticCurveTo(0,f.s*.8,f.s*1.6,0);c.moveTo(-f.s*1.2,0);c.lineTo(-f.s*2.2,-f.s*.7);c.lineTo(-f.s*2.2,f.s*.7);c.fill();c.restore()}
requestAnimationFrame(st)}
for(let i=0;i<120;i++){/*warm up*/}
st()}
})();
(function(){const d=document.getElementById('descent'),g=document.getElementById('dg');if(!d||!g)return;function f(){const r=d.getBoundingClientRect();g.classList.toggle('hid',r.top<innerHeight*.5&&r.bottom>innerHeight*.5)}addEventListener('scroll',f);f()})();

// v12 sea ambience (WebAudio, index only)
(function(){const b=document.createElement('button');b.className='seasnd';b.id='seabtn';b.innerHTML='<i></i> صوت البحر';document.body.appendChild(b);
let ctx=null,nodes=null;
function build(){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
const len=ctx.sampleRate*4,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let last=0;
for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2}
const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
const g=ctx.createGain();g.gain.value=0;
const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.09;lg.gain.value=.035;
lfo.connect(lg);lg.connect(g.gain);src.connect(f);f.connect(g);g.connect(ctx.destination);
src.start();lfo.start();g.gain.linearRampToValueAtTime(.075,ctx.currentTime+2.5);nodes=[src,lfo,g]}
b.onclick=()=>{if(nodes){const g=nodes[2];g.gain.linearRampToValueAtTime(0,ctx.currentTime+.8);const nn=nodes;nodes=null;setTimeout(()=>nn.slice(0,2).forEach(n=>{try{n.stop()}catch(e){}}),1000);b.classList.remove('on')}else{build();b.classList.add('on')}}})();
