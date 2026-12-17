// v9: niente ripetizioni (deduplica contenuti, memoria delle ultime domande), stato offline, controlli
const qk=q=>(q.sp?q.sp.t:q.em+'|'+(q.o?[...q.o].sort():''))+'|'+(q.tx?q.p:'')+'|'+q.a;
(()=>{const VP=['pvoc','pzw','pje','pub','pza','ptr'],VE=['ean','eco','efa','enu','ecasa','ezw','efru','ecl','ejob','etra'];
const dd=ids=>{const sw=new Set,se=new Set;ids.forEach(id=>{const t=T[id];if(t&&t.pool)t.pool=t.pool.filter(i=>{if(sw.has(i[0])||se.has(i[2]))return false;sw.add(i[0]);se.add(i[2]);return true})})};dd(VP);dd(VE);
Object.keys(T).forEach(id=>{const t=T[id];if(!t.pool||VP.includes(id)||VE.includes(id))return;const s=new Set;t.pool=t.pool.filter(i=>{const k=Array.isArray(i)?i[0]:i;if(s.has(k))return false;s.add(k);return true})});
const p=new Set(T.plur.pool.map(i=>i[0]));T.plur2.pool=T.plur2.pool.filter(i=>!p.has(i[0]))})();
const capN=t=>typeof t=='string'&&T[t]&&T[t].pool?Math.max(5,Math.min(10,T[t].pool.length)):99;
const _mk=mkq;mkq=function(){L.sn=L.sn||new Set;let q;for(let n=0;n<40;n++){q=_mk();const k=qk(q);if(!L.sn.has(k)){L.sn.add(k);return q}}return q};
const _p9=parent;parent=function(){_p9();$('#app').insertAdjacentHTML('beforeend','<div class=pnl><h3>Uso offline · versione 22</h3><p id=ot>controllo…</p></div>');(async()=>{let n=0,sw=0;try{const r=await navigator.serviceWorker.getRegistration();sw=!!(r&&r.active)}catch(e){}try{for(const k of await caches.keys())n+=(await(await caches.open(k)).keys()).length}catch(e){}const e=$('#ot');if(e)e.textContent=sw&&n>=14?`✅ Pronta per l'uso senza internet (${n} file salvati sul tablet).`:'⚠️ Non ancora salvata per l\'uso offline: apri l\'app una volta con internet, poi chiudila e riaprila.'})()};
home();
