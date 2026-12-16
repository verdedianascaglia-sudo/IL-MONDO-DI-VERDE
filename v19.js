// v19: REVISIONE DELLE LINGUE (correzioni grammaticali e di senso) + segnalazione frasi dubbie per i genitori
// ---- POLACCO ----
// "dużo + liczba mnoga" richiede il genitivo (dużo kotów): usiamo "To są ..." che vuole il nominativo
T.ppl.b=(i,all)=>({p:'Wybierz liczbę mnogą',em:`To jest ${i[0]}. To są ___.`,a:i[1],o:w3(i[1],all.map(x=>x[1])),ex:`To jest ${i[0]}. To są ${i[1]}.`,say:{t:i[1],l:'pl'}});
// aggettivi sensati: niente "stara mama" ecc.
T.prod.g=()=>{const n=pk(PN),k='mfn'.indexOf(n[1]),ix=n[0]=='mama'?[0,4]:['dziecko','kot','pies'].includes(n[0])?[0,1,2,4]:[0,1,2,3,4,5],a=PA[pk(ix)],R=['męski','żeński','nijaki'][k];return{p:'Wybierz właściwą formę',em:`To jest ___ ${n[0]}.`,a:a[k],o:[...a],ex:`„${n[0]}” to rodzaj ${R}: ${a[k]} ${n[0]}.`,say:{t:`To jest ${a[k]} ${n[0]}`,l:'pl'}}};
// zwierzęta z sensownymi kolorami i zajęciami
const PA2=[['kot','kota','m',['czarny','biały','szary','rudy'],['spać','bawić się','jeść']],['pies','psa','m',['brązowy','czarny','biały'],['biegać','bawić się','spać']],['królik','królika','m',['biały','szary','brązowy'],['skakać','jeść','spać']],['chomik','chomika','m',['brązowy','biały','szary'],['biegać','jeść','spać']],['koń','konia','m',['brązowy','czarny','biały'],['biegać','jeść']],['papuga','papugę','f',['zielona','czerwona','żółta','niebieska'],['śpiewać','latać','jeść']],['rybka','rybkę','f',['złota','żółta','czerwona','niebieska'],['pływać','jeść']],['żaba','żabę','f',['zielona'],['skakać','pływać']]],PGM=['czarny','biały','szary','rudy','brązowy','zielony','żółty','niebieski','czerwony'],PGF=['czarna','biała','szara','ruda','brązowa','zielona','żółta','niebieska','czerwona','złota'];
T.pgen.g=()=>{const N=pk(PNM),a=pk(PA2),f=a[2]=='f'?1:0,c=pk(a[3]),tx=`${N} ma ${a[1]}. ${cap(a[0])} jest ${c}. ${cap(a[0])} lubi ${pk(a[4])}.`,r=rnd(3);
if(r==0)return rdq('pl',tx,`Co ma ${N}?`,a[1],PA2.map(x=>x[1]),`Poprawna odpowiedź: ${a[1]}.`);
if(r==1)return rdq('pl',tx,`${f?'Jaka':'Jaki'} jest ${a[0]}?`,c,f?PGF:PGM,`Poprawna odpowiedź: ${c}.`);
return rdq('pl',tx,`Kto ma ${a[1]}?`,N,PNM,`Poprawna odpowiedź: ${N}.`)};
// wielka litera tylko dla imion
T.pczas.g=()=>{const v=pk(PTV),t=pk(PTW),N=pk(['Ala','Ola','Zosia','Ania','mama','babcia']),a=v[t[1]];return{p:'Uzupełnij zdanie',em:`${t[0]} ${N} ___ ${v[3]}.`,a,o:[v[0],v[1],v[2]],ex:`${t[0]} = ${['teraz','czas przeszły','czas przyszły'][t[1]]}: ${a}.`,say:{t:`${t[0]} ${N} ${a} ${v[3]}.`,l:'pl'}}};
PWM[2][1]='okulary przeciwsłoneczne';
T.pemo.pool=T.pemo.pool.filter(i=>i[0]!='spocony');if(WM.pl)WM.pl.delete('spocony');
T.prym.pool=T.prym.pool.filter(i=>i[0]!='dom');T.prym.pool.push(['ząb','dąb'],['kura','góra']);
// ---- INGLESE ----
T.epl.b=i=>{const bad={fish:['fishs','fishies'],sheep:['sheeps','sheepes'],mouse:['mouses','mousies']}[i[0]]||[...new Set([i[0]+'s',i[0]+'es',i[0]+'ies',i[0]+'en'])].filter(x=>x!=i[1]).slice(0,2);return{p:'Choose the plural',em:`one ${i[0]}, two ___`,a:i[1],o:[i[1],...bad],ex:`One ${i[0]}, two ${i[1]}.`,say:{t:`One ${i[0]}, two ${i[1]}.`,l:'en'}}};
const lc=p=>p=='I'||p=='Tom'?p:p.toLowerCase();
T.epast.g=()=>{const v=pk(EPA),p=lc(pk(['I','You','We','They','He','She','My mum','Tom'])),irr=EPA.indexOf(v)>7,w=v[0].endsWith('e')?v[0]+'d':v[0]+'ed';return{p:'Complete the sentence',em:`Yesterday, ${p} ___ ${v[2]}.`,a:v[1],o:[v[1],v[0],irr?w:v[0]+'ing'],ex:`Yesterday = the past: ${v[1]}.`,say:{t:`Yesterday, ${p} ${v[1]} ${v[2]}.`,l:'en'}}};
T.etense.g=()=>{const v=pk(ETV),t=pk(ETW),p=lc(pk(['I','We','They','You'])),a=v[t[1]];return{p:'Complete the sentence',em:`${t[0]}, ${p} ___ ${v[3]}.`,a,o:[v[0],v[1],v[2]],ex:`${t[0]} = ${['now','the past','the future'][t[1]]}: ${a}.`,say:{t:`${t[0]}, ${p} ${a} ${v[3]}.`,l:'en'}}};
T.edz.b=i=>({type:'w',l:'en',p:'Listen and write the sentence',em:'🔊',a:i,sp:{t:i,l:'en'},auto:1,ex:'Correct sentence: '+i+(/^(What|How|Who|Where|When|Why|Do|Does|Is|Are|Can)\b/.test(i)?'?':'.')});
const EA2=[['cat',['black','white','grey','orange'],['sleep','play','eat']],['dog',['brown','black','white'],['run','play','sleep']],['rabbit',['white','grey','brown'],['jump','eat','sleep']],['hamster',['brown','white','grey'],['run','eat','sleep']],['parrot',['green','red','yellow','blue'],['sing','fly','eat']],['fish',['orange','yellow','red','blue'],['swim','eat']],['frog',['green'],['jump','swim']]],EAC2=['black','white','grey','orange','brown','green','red','yellow','blue'];
T.egen.g=()=>{const N=pk(EN2),a=pk(EA2),c=pk(a[1]),tx=`${N} has a ${a[0]}. The ${a[0]} is ${c}. It likes to ${pk(a[2])}.`,r=rnd(3);
if(r==0)return rdq('en',tx,`What does ${N} have?`,`a ${a[0]}`,EA2.map(x=>'a '+x[0]),`The answer is: a ${a[0]}.`);
if(r==1)return rdq('en',tx,`What colour is the ${a[0]}?`,c,EAC2,`The answer is: ${c}.`);
return rdq('en',tx,`Who has a ${a[0]}?`,N,EN2,`The answer is: ${N}.`)};
T.ething.pool=T.ething.pool.map(i=>i[0]=='gift box'?['box','','📦']:i);if(WM.en){WM.en.delete('gift box');WM.en.set('box','📦')}
// ---- ITALIANO ----
T.agg2.g=()=>{const n=pk(AN),s=pk(AS),m=n[2]=='m',pl=rnd(2),F=['o','a','i','e'].map(e=>s+e),k=(pl?2:0)+(m?0:1),a=F[k],D=(pl?(m?'I':'Le'):(m?'Il':'La'))+' '+n[pl?1:0];return{p:"Scegli l'aggettivo giusto",em:`${D} ${pl?'sono':'è'} ___.`,a,o:w3(a,F),ex:`«${n[pl?1:0]}» è ${m?'maschile':'femminile'} ${pl?'plurale':'singolare'}: ${a}.`}};
const RW=new Set(['casi','meli','peri','pesche','gatte','bambine','nonne','mane','ragazze','porti','torti']);
T.plur.pool=T.plur.pool.map(i=>{const j=i.slice(),st=i[0].slice(0,-1);[2,3].forEach(k=>{if(RW.has(j[k]))j[k]=st+'ie'});if(j[2]==j[3])j[3]=i[0]+'s';return j});
T.plur2.b=i=>{const s=i[0].slice(0,-1),pl=s+(i[1]=='a'?'e':'i'),w=i[1]=='o'?[s+'es',s+'os']:i[1]=='a'?[s+'as',s+'es']:[s+'es',s+'is'];return{p:'Qual è il plurale?',em:i[0],a:pl,o:[pl,...w],ex:`${i[0]} → ${pl}: ${i[1]=='o'?'-o diventa -i':i[1]=='a'?'-a diventa -e':'-e diventa -i'}.`}};
const IA2=[['gatto','m',['nero','bianco','grigio','rosso'],['dormire','giocare','mangiare']],['cane','m',['marrone','nero','bianco'],['correre','giocare','dormire']],['coniglio','m',['bianco','grigio','marrone'],['saltare','mangiare','dormire']],['criceto','m',['marrone','bianco','grigio'],['correre','mangiare','dormire']],['cavallo','m',['marrone','nero','bianco'],['correre','mangiare']],['pesce','m',['rosso','giallo','blu','arancione'],['nuotare','mangiare']],['tartaruga','f',['verde','marrone'],['mangiare','dormire','nuotare']],['rana','f',['verde'],['saltare','nuotare']],['mucca','f',['bianco','marrone','nero'],['mangiare','dormire']],['farfalla','f',['giallo','rosso','blu'],['volare']]],IC2=[...IC,['blu','blu'],['arancione','arancione']];
T.lgen.g=()=>{const N=pk(IN),a=pk(IA2),f=a[1]=='f'?1:0,cm=pk(a[2]),c=IC2.find(x=>x[0]==cm)[f],ind=x=>(x[1]=='f'?'una ':'un ')+x[0],tx=`${N} ha ${ind(a)}. ${f?'La':'Il'} ${a[0]} è ${c}. ${f?'La':'Il'} ${a[0]} ama ${pk(a[3])}.`,r=rnd(3);
if(r==0)return rdq('it',tx,`Cosa ha ${N}?`,ind(a),IA2.map(ind),'La risposta giusta è: '+ind(a)+'.');
if(r==1)return rdq('it',tx,`Di che colore è ${f?'la':'il'} ${a[0]}?`,c,IC2.map(x=>x[f]),'La risposta giusta è: '+c+'.');
return rdq('it',tx,`Chi ha ${ind(a)}?`,N,IN,'La risposta giusta è: '+N+'.')};
// ---- segnalazione di frasi dubbie (per un controllo con un madrelingua) ----
document.head.insertAdjacentHTML('beforeend','<style>.flg{position:absolute;top:6px;right:10px;background:none;font-size:20px;opacity:.28;padding:4px 8px;color:#17332a}.flg:active{opacity:1}</style>');
const _s19=show;show=function(q){_s19(q);const m=document.querySelector('.qa');if(m&&!document.querySelector('.flg')){const b=document.createElement('button');b.className='flg';b.textContent='⚑';b.title='Segnala';b.onclick=e=>{e.stopPropagation();S.flags=S.flags||[];if(S.flags.length<100&&!S.flags.some(f=>f.p==q.p&&f.em==q.em&&f.a==q.a))S.flags.push({l:wOf(q),t:q.t,p:q.p,em:q.em,tx:q.tx,a:q.a,o:q.o});save();b.textContent='✓';toast('⚑')};m.appendChild(b)}};
const _p19=parent;parent=function(){_p19();const F=S.flags||[],a=$('#app'),p=a.querySelector('p'),txt=F.map(f=>`[${f.l}/${f.t}] ${f.p} ${f.em||''} ${f.tx?'«'+f.tx+'» ':''}→ ${f.a}`).join('\n');const d=document.createElement('div');d.className='pnl';d.innerHTML=`<h3>⚑ Frasi segnalate (${F.length})</h3><p style="font-size:14px">Durante il gioco il piccolo ⚑ in alto a destra segnala una domanda che non ti convince. Qui puoi copiarle e farle controllare a un madrelingua.</p>${F.length?`<textarea id=fgt rows=4 readonly>${txt.replace(/</g,'&lt;')}</textarea><button onclick="try{navigator.clipboard.writeText($('#fgt').value)}catch(e){$('#fgt').select()}">📋 Copia</button><button onclick="S.flags=[];save();parent()">🗑 Svuota</button>`:''}`;if(p)p.after(d)};
home();
