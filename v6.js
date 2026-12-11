// v6: "Pioggia di parole" - gioco arcade a tempo reale: le risposte cadono, Verde tocca quella giusta
const RT={pl:{t:'Deszcz słów',sc:'Wynik',bs:'Rekord',hi:'Łap właściwą odpowiedź!'},en:{t:'Word rain',sc:'Score',bs:'Best',hi:'Catch the right answer!'},it:{t:'Pioggia di risposte',sc:'Punteggio',bs:'Record',hi:'Prendi la risposta giusta!'}};
document.head.insertAdjacentHTML('beforeend','<style>.ar{position:relative;height:min(56vh,430px);border-radius:24px;overflow:hidden;background:linear-gradient(#bfe9ff,#eaf8ff);border-bottom:12px solid #6bbf59;touch-action:manipulation}.bb{position:absolute;top:0;left:0;min-width:96px;max-width:46%;padding:12px 16px;border-radius:30px;font-size:26px;background:#fff;border:4px solid #2f8fe0;color:#17332a;box-shadow:0 4px 0 rgba(0,0,0,.2);will-change:transform}.bb.good{background:#d6f5df;border-color:#2da44e}.bb.bad{background:#ffd9db;border-color:#e5484d}.bb.pop{background:#ffe27a;border-color:#ffc93c}.pt{background:rgba(255,255,255,.94);border-radius:22px;padding:8px 14px;text-align:center;font-size:21px;margin:8px 0;color:#17332a}.pt .em{font-size:44px;min-height:0;margin:2px 0}.rh{display:flex;justify-content:space-between;align-items:center;font-size:24px;font-weight:bold}</style>');
function rush(id){const w=WORLDS.find(x=>x.id==id),D=WD[id],B=lb(id),R=RT[id]||RT.it,G=Symbol(),g={h:3,sc:0,lock:0,done:0,bs:[],q:null,tok:G};rush.g=g;th(id);
$('#app').innerHTML=`<button class=back onclick="world('${id}')">⬅ ${D.menu}</button><div class=rh><span id=hh>${hearts(3)}</span><span style="background:#ffc93c;border-radius:16px;padding:4px 14px" id=sc>⭐ 0</span></div><div class=pt id=pt></div><div class=ar id=ar></div>`;
const ar=$('#ar');
const mq=()=>{for(let n=0;n<40;n++){const t=pk(w.t),T0=T[t];if(!T0)continue;const s=st(t);let q;try{q=T0.g?T0.g(s.ok):T0.b(pk(T0.pool.slice(0,Math.min(T0.pool.length,5+s.ok))),T0.pool)}catch(e){continue}if(q.type=='w'||q.tx||q.mem||!q.o||q.o.length<2||q.o.length>4)continue;q.t=t;return q}};
const hud=()=>{$('#hh').textContent=hearts(g.h);$('#sc').textContent='⭐ '+g.sc};
const sp=()=>42+Math.min(110,g.sc*6);
const rd=()=>{if(g.tok!==G||g.done)return;g.bs.forEach(b=>b.e.remove());g.bs=[];const q=g.q=mq(),ops=sh(q.o),n=ops.length;$('#pt').innerHTML=`${R.hi}<br><b>${q.p}</b><div class=em>${q.em||''}</div>`;if(q.sp)say(q.sp.t,q.sp.l);
ops.forEach((o,i)=>{const e=document.createElement('button');e.className='bb';e.textContent=o;e.style.left=((i+.5)/n*100)+'%';ar.appendChild(e);const b={e,o,y:-60-rnd(140)-(i%2)*40};g.bs.push(b);e.onclick=()=>tap(b)})};
const isC=b=>nz(b.o)==nz(g.q.a);
const tap=b=>{if(g.lock||g.done||b.e.disabled)return;const s=st(g.q.t);
if(isC(b)){g.sc++;s.ok++;s.r.push(1);s.r=s.r.slice(-10);b.e.classList.add('pop');beep(660);if(g.q.say)say(g.q.say.t,g.q.say.l);g.lock=1;hud();setTimeout(()=>{g.lock=0;rd()},500)}
else{g.h--;s.ko++;s.r.push(0);s.r=s.r.slice(-10);b.e.disabled=1;b.e.classList.add('bad');beep(200);hud();if(g.h<=0)over()}save()};
const miss=c=>{g.h--;g.lock=1;c.e.classList.add('good');beep(200);hud();if(g.h<=0)return over();setTimeout(()=>{g.lock=0;rd()},900)};
const over=()=>{g.done=1;S.best=S.best||{};const bs=S.best[id]=Math.max(S.best[id]||0,g.sc),c=g.sc*2;S.coins=(S.coins||0)+c;save();
$('#app').innerHTML=`<div class="res card"><div class=big>🌧️</div><h1>${R.sc}: ${g.sc} ⭐</h1><p style="font-size:22px">${R.bs}: ${bs} · +${c} 🪙</p><div class=mas2 style="display:inline-block">${D.m.replace('class=ch',g.sc>=5?'class="ch hp"':'class="ch"')}</div><button class=go style="--c:#2f8fe0" onclick="rush('${id}')">🔁 ${B.ag}</button><button class=back onclick="world('${id}')">🗺️ ${B.map}</button></div>`;[392,523,659].forEach((f,i)=>setTimeout(()=>beep(f),i*140));if(g.sc>=5)rain(40)};
let last=performance.now();const loop=t=>{if(g.tok!==G||g.done||!$('#ar'))return;const dt=Math.min(.05,(t-last)/1000);last=t;if(!g.lock){const H=ar.clientHeight;g.bs.forEach(b=>{if(b.e.disabled)return;b.y+=sp()*dt;b.e.style.transform=`translate(-50%,${b.y}px)`});const c=g.bs.find(isC);if(c&&c.y>H-64)miss(c)}requestAnimationFrame(loop)};
rd();requestAnimationFrame(loop)}
const _w6=world;world=function(id){_w6(id);const t=document.querySelector('.tl'),R=RT[id]||RT.it;if(t)t.insertAdjacentHTML('afterbegin',`<button class=tp onclick="rush('${id}')"><span>🌧️ ${R.t}</span></button>`)};
home();
