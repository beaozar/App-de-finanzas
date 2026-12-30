/* ---------- iconos y categorías ---------- */
const IC={home:'<path d="M4 11l2-7 4 3h4l4-3 2 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h3"/>',chart:'<path d="M5 20v-7M12 20V5M19 20v-10"/>',eye:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/>',eyex:'<path d="M3 10c2 3 5.500 5 9 5s7-2 9-5M6 13.500 4.500 16M10 15l-.6 3M14 15l.6 3M18 13.500l1.500 2.500"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',go:'<path d="M5 12h14M13 6l6 6-6 6"/>',l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',
mercado:'<path d="M4 9h16l-1.500 10a2 2 0 0 1-2 1.500h-9a2 2 0 0 1-2-1.500ZM8 9l3-5M16 9l-3-5"/>',comida:'<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21v-7M17 14c-3 0-3-11 0-11Z"/>',transporte:'<path d="M3 17v-4l3-1 2-5h8l2 5 3 1v4h-2M9 17h6M3 17h2M6 12h12"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',casa:'<path d="M4 11l8-7 8 7v9H4ZM10 20v-5h4v5"/>',servicios:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z"/>',salud:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11Z"/>',ropa:'<path d="M8 4 3 8l2 4 2-1v9h10v-9l2 1 2-4-5-4a4 4 0 0 1-8 0Z"/>',ocio:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',subs:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M10.500 8.500v5l4-2.500ZM8 21h8"/>',viajes:'<path d="M3 13l18-8-6 15-3-6Z"/>',estudio:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14"/>',regalos:'<path d="M4 9h16v4H4ZM6 13v7h12v-7M12 9v11M12 9C7 9 7 4 9.500 4S12 9 12 9s0-5 2.500-5S17 9 12 9"/>',otros:'<path d="M6 12h.01M12 12h.01M18 12h.01"/>',sueldo:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',freelance:'<path d="M4 20l1-4L16 5l3 3L8 19ZM14 7l3 3"/>',venta:'<path d="M4 12V4h8l8 8-8 8ZM8 8h.01"/>',otrosi:'<path d="M12 5v14M6 13l6 6 6-6"/>',mover:'<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',meta:'<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',sale:'<rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',ok:'<path d="M5 13l4 4L19 7"/>'};
const ic=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const GC={mercado:['Mercado','#d9f2df'],comida:['Comida','#ffe2c4'],transporte:['Transporte','#d9ebff'],casa:['Casa','#ffd9e2'],servicios:['Servicios','#fff0b8'],salud:['Salud','#ffd2d2'],gatos:['Milo y Dorito','#ffe1bd'],ropa:['Ropa y belleza','#fbd5f0'],ocio:['Diversión','#e4dbff'],subs:['Suscripciones','#d5f0f0'],viajes:['Viajes','#d3ecff'],estudio:['Estudio','#e3f0c8'],regalos:['Regalos','#ffdccf'],otros:['Otros','#ece4e7']};
const ICAT={sueldo:['Sueldo','#d9f2df'],freelance:['Freelance','#e4dbff'],venta:['Ventas','#fff0b8'],regalos:['Regalos','#ffdccf'],otrosi:['Otros ingresos','#d5f0f0']};
const cinfo=k=>GC[k]||ICAT[k]||GC.otros;
const ear=(k,col,inner)=>`<span class="ear"><svg class="e" viewBox="0 0 48 48" aria-hidden="true"><path d="M7 7c0-3 2-3 4-2l8 5h10l8-5c2-1 4-1 4 2l1 14c3 13-4 23-18 23S3 34 6 21Z" fill="${col}"/></svg>${inner||ic(IC[k]?k:'otros','i')}</span>`;
const cear=k=>k==='gatos'?ear('',GC.gatos[1],cat('dorito','head','c')):ear(k,cinfo(k)[1]);
const COL=['#ffb3c6','#ffd98f','#cfc1ff','#b9e6c9','#ffc9a3','#b8dcff'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=i=>document.getElementById(i),uid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const LS={get(k){try{return localStorage.getItem('md-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('md-'+k,v)}catch{}}};

/* ---------- datos ---------- */
const clean=()=>({items:{},months:{}});
let S=clean(),real=S,mode='load',db=null,quien=null,rootCol,rootItems={},rootReady=false,legacyFn=null,itemsCol,movsCol,ready={i:false,m:false},demo=false;
let ui={tab:'inicio',hz:'15',hd:'',ing:true,mes:today().slice(0,7),mf:'todo',seg:'mes',pick:null,sheet:null,q:'',tip:0},hide=LS.get('hide')==='1';
const $m=n=>hide?'$ •••••':fmt(n);
let G={};
function calc(){const it=Object.values(S.items);const byId={};for(const ym in S.months)for(const m of Object.values(S.months[ym]))if(m&&(!byId[m.id]||byId[m.id].u<m.u))byId[m.id]=m;
 G.movs=Object.values(byId).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.u-b.u);G.all=it.filter(x=>x.k==='acc');const srt=(a,b)=>(a.at||0)-(b.at||0);
 G.accs=G.all.filter(x=>!x.off).sort(srt);G.fix=it.filter(x=>x.k==='fix'&&!x.off).sort((a,b)=>a.next<b.next?-1:1);G.goals=it.filter(x=>x.k==='goal').sort(srt);G.cfg=S.items.cfg||{k:'cfg',name:'',bud:{}};
 G.cash=G.accs.filter(a=>!isDebt(a));G.debt=G.accs.filter(isDebt);G.bal={};for(const a of G.all)G.bal[a.id]=saldo(a,G.movs);
 G.disp=G.cash.reduce((s,a)=>s+G.bal[a.id],0);G.owe=G.debt.reduce((s,a)=>s+Math.max(0,G.bal[a.id]),0)}
const A=id=>S.items[id],aname=id=>A(id)?A(id).name:'Sin cuenta';
const chain={};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function queue(key,fn){const run=async()=>{try{await fn()}catch(e){if(e&&e.code==='unavailable'){await wait(500+Math.random()*700);await fn()}else throw e}};
 return chain[key]=(chain[key]||Promise.resolve()).catch(()=>{}).then(run)}
const fail=()=>toast('No se pudo guardar. Revisa tu conexión e intenta otra vez.');
const mem=()=>demo||mode==='mem';
const lee=s=>{const o={};s.docs.forEach(d=>{const v=d.data();if(v&&v.k)o[d.id]={...v,id:d.id}});return o};
function put(x){if(mem()){S.items[x.id]=x;return paint()}const c=itemsCol;return queue('i'+x.id,()=>c.doc(x.id).set(x)).catch(fail)}
function del(id){if(mem()){delete S.items[id];return paint()}const c=itemsCol;return queue('i'+id,()=>c.doc(id).delete()).catch(fail)}
const made=new Set();
function mset(ym,id,v){if(mem()){(S.months[ym]=S.months[ym]||{})[id]=v;return paint()}
 const c=movsCol,R=real,mk=(yo&&yo.id)+ym;return queue('m'+mk,async()=>{const r=c.doc(ym);if(R.months[ym]||made.has(mk))await r.update({items:{[id]:v}});else{const g=await r.get();if(g.exists)await r.update({items:{[id]:v}});else await r.set({items:{[id]:v}});made.add(mk)}}).catch(fail)}
const norm=m=>({id:m.id||uid(),t:m.t,a:m.a,d:m.d,acc:m.acc||null,to:m.t==='m'?m.to:null,cat:m.t==='m'?null:m.cat,n:m.n||'',q:m.t==='g'&&isDebt(A(m.acc))?m.q||1:1,c:m.c||today(),u:Date.now()});
async function putMov(m,old){await mset(m.d.slice(0,7),m.id,m);if(old&&old.d.slice(0,7)!==m.d.slice(0,7))await mset(old.d.slice(0,7),m.id,null)}
const delMov=m=>mset(m.d.slice(0,7),m.id,null);
const canSave=()=>{if(mem()||mode==='db')return true;toast('Todavía estoy abriendo tus datos. Intenta en unos segundos.');return false};

async function connect(pid){const t=setTimeout(()=>{if(!yo&&mode==='load'){mode='slow';if(gate&&gate.v==='espera')verGate()}},10000);
 const fin=m=>{clearTimeout(t);if(!yo||m==='err')mode=m;if(gate){if(gate.v==='espera')sigue1()}else if(!yo&&!demo&&m!=='mem')irA('launch');else paint()};
 try{const c=window.claude;const[d,user]=c&&c.use?await Promise.all([c.use('db'),c.use('user')]):[null,null];quien=d&&user?await user.id():null;if(!quien)return fin('mem');
  db=d;rootCol=db.collection('data/users/'+quien);
  rootCol.onSnapshot(s=>{rootItems=lee(s);const ok=!s.metadata.fromCache,pri=!rootReady&&ok;if(ok)rootReady=true;if(yo&&rootItems[yo.id])yo=rootItems[yo.id];if(legacyFn)legacyFn(rootItems,rootReady);
   if(pid&&rootItems[pid]){const p=rootItems[pid];pid=null;clearTimeout(t);return entra(p,true)}if(pri){pid=null;fin('db')}else if(gate&&gate.v==='espera'&&profs().length)sigue1();else if(gate&&gate.v==='quien')verGate()},()=>fin('err'))
 }catch(e){fin('err')}}

function ejemplo(){const t=today(),x=clean(),n=D(t),y=n.getFullYear(),m=n.getMonth(),it=o=>x.items[o.id]=o;let at=1;
 const pay=pagoTras({pay:D(addD(t,5)).getDate()},t);const pd=D(pay).getDate(),cd=D(addD(pay,-15)).getDate(),old=addD(t,-70);
 it({id:'cfg',k:'cfg',name:'',bud:{comida:350000,mercado:450000,gatos:200000,ocio:180000}});
 it({id:'a1',k:'acc',kind:'cash',name:'Cuenta de ahorros',bank:'Mi banco',open:900000,since:old,col:0,who:'milo',at:at++});
 it({id:'a2',k:'acc',kind:'cash',name:'Efectivo',bank:'',open:120000,since:old,col:3,who:'dorito',at:at++});
 it({id:'c1',k:'acc',kind:'card',name:'Tarjeta Gold',bank:'Mi banco',open:1200000,openPay:200000,since:addD(t,-20),rate:25,rt:'ea',limit:4000000,cut:cd,pay:pd,col:1,who:'milo',at:at++});
 it({id:'c2',k:'acc',kind:'card',name:'Tarjeta Rosa',bank:'',open:150000,openPay:0,since:addD(t,-20),limit:1500000,cut:cd,pay:pd,col:2,who:'dorito',at:at++});
 it({id:'d1',k:'acc',kind:'debt',name:'Préstamo del banco',bank:'',open:1200000,openPay:150000,since:t,freq:'quin',pay:15,pay2:30,rate:1.8,rt:'mv',col:5,who:'milo',at:at++});
 const nx=(d,f)=>({...f,k:'fix',day:D(addD(t,d)).getDate(),next:addD(t,d)});
 it(nx(9,{id:'f1',t:'g',name:'Arriendo',a:850000,freq:'mes',acc:'a1',cat:'casa'}));it(nx(6,{id:'f2',t:'i',name:'Sueldo',a:1900000,freq:'quin',acc:'a1',cat:'sueldo'}));it(nx(3,{id:'f3',t:'g',name:'Internet',a:89000,freq:'mes',acc:'a1',cat:'servicios'}));it(nx(12,{id:'f4',t:'g',name:'Música',a:18900,freq:'mes',acc:'c2',cat:'subs'}));
 it({id:'g1',k:'goal',name:'Fondo de emergencia',target:3000000,saved:850000,at:1});
 const L=[[0,'g',24000,'a1','comida','Almuerzo'],[0,'g',12500,'a2','transporte','Taxi'],[1,'g',138000,'a1','mercado','Mercado de la semana'],[2,'g',76000,'c2','gatos','Concentrado y arena'],[3,'g',42000,'c1','comida','Cena'],[4,'g',240000,'c1','ropa','Zapatos',3],[5,'g',9000,'a2','comida','Café'],[7,'g',95000,'a1','servicios','Luz'],[9,'i',1900000,'a1','sueldo','Sueldo'],[11,'g',58000,'a1','ocio','Cine'],[14,'g',126000,'a1','mercado','Mercado'],[18,'g',850000,'a1','casa','Arriendo'],[24,'i',1900000,'a1','sueldo','Sueldo'],[29,'g',64000,'a1','salud','Droguería'],[33,'g',150000,'a1','mercado','Mercado'],[41,'g',850000,'a1','casa','Arriendo'],[44,'g',52000,'a2','comida','Pizza'],[52,'g',190000,'a1','ropa','Chaqueta']];
 L.forEach((l,i)=>{const d=addD(t,-l[0]),id='m'+i;(x.months[d.slice(0,7)]=x.months[d.slice(0,7)]||{})[id]={id,t:l[1],a:l[2],d,acc:l[3],to:null,cat:l[4],n:l[5],q:l[6]||1,c:d,u:100-i}});return x}
function setDemo(on){demo=on;S=on?ejemplo():real;paint();scrollTo(0,0)}

/* ---------- pintar ---------- */
const HZ=[['7','7 días'],['15','15 días'],['mes','Fin de mes'],['30','30 días'],['x','Otra fecha']];
function hasta(){const t=today(),n=D(t);if(ui.hz==='mes')return atDay(n.getFullYear(),n.getMonth(),31);if(ui.hz==='x')return ui.hd&&ui.hd>=t?ui.hd:addD(t,30);return addD(t,+ui.hz)}
const press=b=>`aria-pressed="${!!b}"`;
const movRow=m=>{const c=cinfo(m.cat),mv=m.t==='m',deb=mv&&isDebt(A(m.to));return`<button class="row item" data-mov="${esc(m.id)}">${mv?ear('mover','#e4dbff'):cear(m.cat)}<span class="grow"><b class="ell">${esc(m.n||(mv?(deb?'Pago a '+aname(m.to):'A '+aname(m.to)):c[0]))}</b><span class="sm mut ell">${esc(mv?'Desde '+aname(m.acc):c[0]+' · '+aname(m.acc))}${m.q>1?' · '+m.q+' cuotas':''}</span></span><b class="num ${m.t==='i'?'in':''}">${m.t==='i'?'+':mv?'':'−'}${$m(m.a)}</b></button>`};
const evRow=e=>{const late=e.d<today();return`<div class="row item ${late?'r':e.t==='i'?'y':e.k==='due'?'l':''}">${e.k==='due'?ear('card','#fff'):e.t==='i'?ear(e.cat,'#fff'):cear(e.cat)}<span class="grow"><b class="ell">${esc(e.name)}</b><span class="sm ${late?'out':'mut'} ell">${late?(e.t==='i'?'Esperado ':'Venció '):e.t==='i'?'Llega ':'Vence '}${cuando(e.d)}${e.en?' · va a '+esc(e.en):''}</span>${e.int?`<span class="sm mut" style="display:block">Incluye unos ${$m(e.int)} de interés</span>`:''}<b class="num">${e.t==='i'?'+':''}${$m(e.a)}</b></span><button class="btn s mini" data-ev="${e.k}" data-id="${esc(e.id)}" data-a="${e.a}">${e.t==='i'?'Llegó':'Pagar'}</button></div>`};

function pintaNota(){let h='';if(demo)h='<span>Estás viendo datos de ejemplo. Nada de esto se guarda.</span><button class="link" data-demo="0">Salir</button>';
 else if(mode==='slow')h='<span>Tus datos están tardando en abrir. Sigo intentando.</span>';else if(mode==='err')h='<span>Perdí la conexión con tus datos. Cierra y vuelve a abrir la app para seguir anotando.</span>';
 else if(mode==='mem')h='<span>Aquí no puedo guardar: lo que anotes se borra al cerrar. Abre la app desde tu cuenta de Claude.</span>';$('note').innerHTML=h;$('note').hidden=!h}

function pinta(){const h=ui.tab==='inicio',load=mode==='load'&&!demo;
 for(const t of['inicio','movs','cuentas','progreso'])$('s-'+t).hidden=t!==ui.tab;
 $('nav').innerHTML=[['inicio','home','Inicio'],['movs','list','Movimientos'],0,['cuentas','card','Cuentas'],['progreso','chart','Progreso']].map(n=>n?`<button data-tab="${n[0]}" ${ui.tab===n[0]?'aria-current="page"':''}>${ic(n[1])}${n[2]}</button>`:`<button id="plus" data-new="g" aria-label="Agregar movimiento"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 6c0-3 2-3 4-2l8 5h10l8-5c2-1 4-1 4 2l1 15c3 13-4 23-18 23S3 34 6 21Z" fill="var(--btn)"/><path d="M24 18v16M16 26h16" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></svg></button>`).join('');
 $('eye').innerHTML=ic(hide?'eyex':'eye');$('eye').setAttribute('aria-label',hide?'Mostrar valores':'Ocultar valores');pintaNota();
 $('quick').hidden=!h||load||!G.accs.length;
 if(h)pintaInicio(load);if(ui.tab==='movs')pintaMovs();if(ui.tab==='cuentas')pintaCuentas();if(ui.tab==='progreso')pintaProg()}
const tema=c=>{const r=document.documentElement;if(c==='azul')r.dataset.color='azul';else delete r.dataset.color;LS.set('color',c||'rosa')};
const paint=()=>{setTimeout(usaAtajo,0);calc();if(!gate&&(demo||mode==='db'||mode==='mem'))tema(G.cfg.color);pinta();qprev()};

function pintaInicio(load){const d=new Date(),hr=d.getHours(),nm=yo&&!demo?yo.name:'',sal=hr<12?'Buenos días':hr<19?'Buenas tardes':'Buenas noches';
 const hola=`<div class="hello"><div><h1>${nm?'Hola,<br>'+esc(nm):'Hola'}</h1><p class="mut" style="margin-top:6px">${DIA[d.getDay()].replace(/^./,c=>c.toUpperCase())} ${d.getDate()} de ${MES[d.getMonth()]}</p></div><div class="duo" style="padding:0;flex:none"><button data-miau="milo" aria-label="Saludar a Milo">${cat('milo','sit')}</button><button data-miau="dorito" aria-label="Saludar a Dorito">${cat('dorito','sit')}</button></div></div>`;
 if(load){$('hi').innerHTML=hola+`<div class="hero"><p class="big">Un momento…</p><p>Milo y Dorito están abriendo tus cuentas.</p></div>`;$('home').innerHTML='';return}
 if(!G.accs.length){$('hi').innerHTML=hola+`<div class="hero"><h2 style="font-size:26px">Armemos tu cuenta clara</h2><p style="margin:8px 0 16px">Dinos cuánto tienes y cuánto debes hoy. Desde ahí, Milo y Dorito llevan la cuenta contigo.</p><div class="acts2"><button class="btn" data-newacc="cash">Empezar</button><button class="btn w" data-demo="1">Ver ejemplo</button></div></div>`;
  $('home').innerHTML=`<ul class="start">${[['cash','sueldo','#d9f2df','Tu cuenta de débito','Bancos, ahorros o efectivo'],['card','card','#ffd9e2','Tus tarjetas de crédito','Con su deuda, corte y fecha de pago'],['fix','servicios','#fff0b8','Tus pagos fijos','Arriendo, servicios, y también tu sueldo']].map(x=>`<li><button class="row item" ${x[0]==='fix'?'data-newfix="g"':`data-newacc="${x[0]}"`}>${ear(x[1],x[2])}<span class="grow"><b>${x[3]}</b><br><span class="sm mut">${x[4]}</span></span>${ic('r')}</button></li>`).join('').replace(/<svg class="" /g,'<svg width="22" ')}</ul>`;return}
 const ap=G.goals.reduce((s,g)=>s+g.saved,0),net=G.disp-G.owe;
 $('hi').innerHTML=hola+`<div class="hero"><p>Dinero disponible</p><p class="big num">${$m(G.disp)}</p><div class="two"><div>Debes en total<b class="num">${$m(G.owe)}</b></div><div>${net>=0?'Te sobra tras saldar todo':'Te falta para saldar todo'}<b class="num">${$m(Math.abs(net))}</b></div></div><div class="acts2"><button class="btn" data-new="g">Gasto</button><button class="btn w" data-new="i">Ingreso</button></div></div>`;
 const u=hasta(),p=proyeccion(G.accs,G.fix,G.movs,u,ui.ing),sum=f=>p.ev.filter(f).reduce((s,e)=>s+Math.abs(e.x),0),ent=sum(e=>e.x>0),sal2=sum(e=>e.x<0),days=Math.max(1,diff(today(),u));
 const bad=p.min<0?`<p class="out" style="font-weight:600">Ojo: ${cuando(p.minD)} te faltarían ${$m(-p.min)}.</p>`:p.min>0&&p.ev.length?`<p class="mut">Puedes gastar hasta <b class="num" style="color:var(--ink)">${$m(Math.floor(p.min/days/100)*100)}</b> por día sin quedarte en rojo.</p>`:'';
 const prox=proyeccion(G.accs,G.fix,G.movs,addD(today(),35),true).ev,show=ui.more?prox:prox.slice(0,4);
 $('home').innerHTML=`<div><div class="sec"><h2>Después de pagar</h2></div><div class="card after"><div class="chips">${HZ.map(z=>`<button class="chip" data-hz="${z[0]}" ${press(ui.hz===z[0])}>${z[1]}</button>`).join('')}</div>${ui.hz==='x'?`<div class="f" style="margin-top:12px"><label for="hd">¿Hasta qué día?</label><input type="date" id="hd" min="${today()}" value="${u}"></div>`:''}
 <p style="margin-top:14px">${'El '+D(u).getDate()+' de '+MES[D(u).getMonth()]} te quedarían</p><p class="big num ${p.fin<0?'out':''}">${$m(p.fin)}</p>${bad}<svg class="step" id="step" role="img" aria-label="Cómo cambia tu dinero hasta esa fecha"></svg>
 <div class="lines num"><div><span>Tienes hoy</span><b>${$m(p.disp)}</b></div>${ui.ing?`<div><span>Ingresos que esperas</span><b class="in">+${$m(ent)}</b></div>`:''}<div><span>Pagos y tarjetas</span><b>−${$m(sal2)}</b></div></div>
 <button class="link" data-ing>${ui.ing?'Calcular sin contar ingresos':'Contar también los ingresos'}</button></div></div>
 <div><div class="sec"><h2>Próximos pagos</h2><button class="link" data-newfix="g">Agregar</button></div>${show.length?show.map(evRow).join('')+(prox.length>4?`<button class="link" data-more>${ui.more?'Ver menos':'Ver '+(prox.length-4)+' más'}</button>`:''):`<div class="card empty">${cat('milo','sleep')}<p>Nada por pagar en los próximos 35 días. Agrega tus pagos fijos y te aviso aquí.</p></div>`}
 ${G.debt.length?`<div class="sec"><h2>Cuánto debes</h2><button class="link" data-tab="cuentas">Ver todo</button></div><div class="card">${G.debt.map(c=>{const b=Math.max(0,G.bal[c.id]),pc=c.limit?b/c.limit*100:0;return`<button class="row" style="padding:7px 0" data-acc="${esc(c.id)}"><span class="grow"><span class="row" style="justify-content:space-between"><span class="ell">${esc(c.name)}</span><b class="num">${$m(b)}</b></span>${c.limit?`<span class="bar" style="display:block;margin-top:6px"><i style="width:${Math.min(100,pc)}%"></i></span>`:''}</span></button>`}).join('')}</div>`:''}
 ${tip()}</div>`;
 drawStep(p,u)}
function drawStep(p,u){const s=$('step');if(!s)return;const w=s.clientWidth||300,h=92,t=today(),n=Math.max(1,diff(t,u)),v=p.pts.map(x=>x[1]),mx=Math.max(...v,0),mn=Math.min(...v,0),X=d=>4+diff(t,d)/n*(w-8),Y=a=>10+(mx-a)/((mx-mn)||1)*(h-34);
 let d='M'+X(t)+' '+Y(p.pts[0][1]);p.pts.slice(1).forEach(q=>d+='H'+X(q[0])+'V'+Y(q[1]));d+='H'+(w-4);
 s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.innerHTML=`<path d="${d}V${Y(0)}H4Z" fill="var(--pk2)" opacity=".6"/><path d="M4 ${Y(0)}H${w-4}" stroke="var(--pk)" stroke-dasharray="3 5"/><path d="${d}" fill="none" stroke="var(--btn)" stroke-width="3" stroke-linejoin="round"/><circle cx="${w-5}" cy="${Y(v[v.length-1])}" r="5" fill="var(--btn)" stroke="var(--card)" stroke-width="2"/><text x="4" y="${h-1}" font-size="13" fill="var(--mut)">Hoy</text><text x="${w-4}" y="${h-1}" font-size="13" text-anchor="end" fill="var(--mut)">${corta(u)}</text>`}
const ro=new ResizeObserver(()=>{if(ui.tab==='inicio'&&$('step')){const u=hasta();drawStep(proyeccion(G.accs,G.fix,G.movs,u,ui.ing),u)}});

function tips(){const r=[],t=today(),ym=t.slice(0,7),g=G.movs.filter(m=>m.t==='g'),gm=g.filter(m=>m.d.startsWith(ym)),by={};gm.forEach(m=>by[m.cat]=(by[m.cat]||0)+m.a);const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];
 for(const k in G.cfg.bud||{})if(G.cfg.bud[k]&&by[k]>G.cfg.bud[k])r.push(`Te pasaste del presupuesto de ${cinfo(k)[0]} por ${$m(by[k]-G.cfg.bud[k])}.`);
 for(const c of G.debt)if(c.limit&&G.bal[c.id]/c.limit>.7)r.push(`${c.name} ya va en el ${Math.round(G.bal[c.id]/c.limit*100)}% del cupo. Mejor dejarla descansar.`);
 if(top)r.push(`Este mes lo que más pesa es ${cinfo(top[0])[0]}: ${$m(top[1])}.`);
 if(by.gatos)r.push(`Este mes nos has consentido con ${$m(by.gatos)}. ¡Gracias!`);
 if(!G.fix.length)r.push('Agrega tu arriendo, servicios y sueldo como fijos: así te digo cuánto te queda de verdad.');
 if(!g.some(m=>m.c===t))r.push('Hoy no has anotado gastos. Si compraste algo, escríbelo antes de que se te olvide.');
 r.push('Comprar a una cuota casi siempre sale más barato que a varias: muchas tarjetas no cobran interés en la primera.');return r}
function tip(){const l=tips(),i=ui.tip%l.length,w=i%2?'dorito':'milo';return`<button class="tip" data-tip>${cat(w,'peek')}<p><b>${w==='milo'?'Milo':'Dorito'} dice</b>${esc(l[i])}</p></button>`}

function pintaMovs(){const[y,m]=ui.mes.split('-').map(Number),ms=G.movs.filter(x=>x.d.startsWith(ui.mes)),s=t=>ms.filter(x=>x.t===t).reduce((a,x)=>a+x.a,0),i=s('i'),g=s('g');
 $('mtop').innerHTML=`<div class="mon"><button class="ib" data-mes="-1" aria-label="Mes anterior">${ic('l')}</button><b>${MES[m-1].replace(/^./,c=>c.toUpperCase())} ${y}</b><button class="ib" data-mes="1" aria-label="Mes siguiente">${ic('r')}</button></div><div class="tri sm"><div>Entró<b class="num in">${$m(i)}</b></div><div>Gastaste<b class="num">${$m(g)}</b></div><div>Balance<b class="num ${i-g<0?'out':''}">${$m(i-g)}</b></div></div><div class="chips" style="margin-bottom:10px">${[['todo','Todos'],['g','Gastos'],['i','Ingresos'],['m','Pagos y traslados']].map(f=>`<button class="chip" data-mf="${f[0]}" ${press(ui.mf===f[0])}>${f[1]}</button>`).join('')}</div>`;listaMovs()}
function listaMovs(){const q=plano($('msearch').value.trim());let l=(q?G.movs:G.movs.filter(x=>x.d.startsWith(ui.mes))).filter(m=>ui.mf==='todo'||m.t===ui.mf);if(q)l=l.filter(m=>plano([m.n,m.t==='m'?'pago':cinfo(m.cat)[0],aname(m.acc),m.to?aname(m.to):'',m.a].join(' ')).includes(q));
 l=l.slice(-300).reverse();let d='',h='';for(const m of l){if(m.d!==d){d=m.d;const n=diff(d,today());h+=`<div class="day"><span>${n===0?'Hoy':n===1?'Ayer':DIA[D(d).getDay()].replace(/^./,c=>c.toUpperCase())+' '+corta(d)}${q?' '+d.slice(0,4):''}</span><span class="num">${(g=>g?$m(-g):'')(l.filter(x=>x.d===d&&x.t==='g').reduce((s,x)=>s+x.a,0))}</span></div>`}h+=movRow(m)}
 $('mlist').innerHTML=h||`<div class="card empty">${cat('dorito','sleep')}<p>${q?'No encontré nada con esa búsqueda.':'Aún no hay movimientos aquí.'}</p>${q?'':'<button class="btn" data-new="g">Anotar el primero</button>'}</div>`}

function pintaCuentas(){const plast=a=>{const b=G.bal[a.id],c=isDebt(a),du=c?cuotas(a,G.movs):[],nx=du[0],late=nx&&nx.p<today();return`<div class="plast" style="background:${COL[a.col||0]}">${cat(a.who||'milo','head','face')}<h3>${esc(a.name)}</h3><p class="sm">${esc(a.bank||(a.kind==='cash'?'Disponible':a.kind==='card'?'Tarjeta de crédito':'Deuda'))}${a.freq==='quin'?' · cada quincena':''}</p><p class="big num" style="margin-top:10px">${$m(b)}</p>
 ${c&&a.limit?`<div class="bar"><i style="width:${Math.max(0,Math.min(100,b/a.limit*100))}%"></i></div><p class="kv"><span>Usaste ${Math.round(b/a.limit*100)}%</span><span class="num">Libre ${$m(a.limit-b)}</span></p>`:''}
 ${nx?`<p style="margin-top:8px">${late?'Venció':'Próximo pago'} ${cuando(nx.p)}: <b class="num">${$m(nx.a)}</b>${nx.int?`<br><span class="sm">Incluye unos ${$m(nx.int)} de interés</span>`:''}</p>`:c&&a.pay&&b<=0?'<p style="margin-top:8px"><b>Al día.</b> No debes nada aquí.</p>':''}
 <div class="acts">${c?`<button class="btn mini" data-ev="due" data-id="${esc(a.id)}" data-a="${nx?nx.a:0}">Pagar</button>`:`<button class="btn mini" data-new="m" data-from="${esc(a.id)}">Pasar plata</button>`}<button class="btn w mini" data-acc="${esc(a.id)}">Editar</button></div></div>`};
 const blk=(t,k,l,add,vac)=>`<div><div class="sec"><h2>${t}</h2><button class="link" data-newacc="${k}">${add}</button></div>${l.length?l.map(plast).join(''):`<div class="card mut">${vac}</div>`}</div>`;
 const FQ={mes:'cada mes',quin:'cada quincena',sem:'cada semana',anio:'cada año',una:'una sola vez'};
 $('cuentas').innerHTML=`<div class="tri sm" style="grid-template-columns:1fr 1fr;margin-top:0"><div>Tienes<b class="num in">${$m(G.disp)}</b></div><div>Debes<b class="num out">${$m(G.owe)}</b></div></div><div class="g2">${blk('Débito y efectivo','cash',G.cash,'Agregar','Agrega tu cuenta de débito para saber cuánto tienes.')+blk('Tarjetas de crédito','card',G.debt.filter(a=>a.kind==='card'),'Agregar','Agrega tus tarjetas para ver su deuda y su próximo pago.')+blk('Préstamos y otras deudas','debt',G.debt.filter(a=>a.kind==='debt'),'Agregar','¿Un crédito o le debes a alguien? Anótalo aquí.')}
 <div><div class="sec"><h2>Pagos e ingresos fijos</h2><button class="link" data-newfix="g">Agregar</button></div>${G.fix.length?G.fix.map(f=>`<button class="row item" data-fix="${esc(f.id)}">${cear(f.cat)}<span class="grow"><b class="ell">${esc(f.name)}</b><span class="sm mut ell">${FQ[f.freq]} · próximo ${cuando(f.next)}</span></span><b class="num ${f.t==='i'?'in':''}">${f.t==='i'?'+':''}${$m(f.a)}</b></button>`).join(''):'<div class="card mut">Arriendo, servicios, suscripciones y tu sueldo van aquí.</div>'}</div></div>`}

function pintaProg(){const t=today(),n=D(t),y=n.getFullYear(),mo=n.getMonth();let bs=[],prev,ini;
 if(ui.seg==='sem'){ini=addD(t,-((n.getDay()+6)%7));for(let i=0;i<7;i++){const d=addD(ini,i);bs.push([d,d,'LMMJVSD'[i],DIA[(i+1)%7]+' '+D(d).getDate()])}prev=[addD(ini,-7),addD(t,-7),'la semana pasada a esta altura']}
 else if(ui.seg==='mes'){ini=ymd(new Date(y,mo,1,12));const l=new Date(y,mo+1,0).getDate();for(let i=1;i<=l;i++){const d=ymd(new Date(y,mo,i,12));bs.push([d,d,i===1||i%5===0&&i<30||i===l&&l<30?i:'',i+' de '+MES[mo]])}prev=[ymd(new Date(y,mo-1,1,12)),atDay(y,mo-1,n.getDate()),'el mes pasado a esta altura']}
 else{ini=y+'-01-01';for(let i=0;i<12;i++)bs.push([ymd(new Date(y,i,1,12)),atDay(y,i,31),MES[i][0].toUpperCase(),MES[i]]);prev=[y-1+'-01-01',atDay(y-1,mo,n.getDate()),'el año pasado a esta altura']}
 const fin=bs[bs.length-1][1],g=G.movs.filter(m=>m.t==='g'),en=(a,b)=>g.filter(m=>m.d>=a&&m.d<=b),tot=l=>l.reduce((s,m)=>s+m.a,0),act=en(ini,fin),T=tot(act),Pv=tot(en(prev[0],prev[1])),vals=bs.map(b=>tot(en(b[0],b[1]))),mx=Math.max(...vals,1);
 let pk=ui.pick;if(pk==null||pk>=bs.length)pk=bs.findIndex(b=>t>=b[0]&&t<=b[1]);
 const by={};act.forEach(m=>by[m.cat]=(by[m.cat]||0)+m.a);const bud=ui.seg==='mes'?G.cfg.bud||{}:{};for(const k in bud)if(bud[k]&&!by[k])by[k]=0;const cs=Object.entries(by).sort((a,b)=>b[1]-a[1]),cm=cs.length?Math.max(cs[0][1],1):1;
 const dias=new Set(G.movs.map(m=>m.c));let ra=0,dd=dias.has(t)?t:addD(t,-1);while(dias.has(dd)){ra++;dd=addD(dd,-1)}
 $('prog').innerHTML=`<div class="seg">${[['sem','Semana'],['mes','Mes'],['anio','Año']].map(s=>`<button data-seg="${s[0]}" ${press(ui.seg===s[0])}>${s[1]}</button>`).join('')}</div><div class="g2"><div>
 <div class="card" style="margin-top:12px;background:var(--pk2)"><p>Gastaste</p><p class="num" style="font-size:36px;font-weight:800;line-height:1.15;letter-spacing:-.02em">${$m(T)}</p><p class="sm">${Pv?(T<=Pv?`${$m(Pv-T)} menos que ${prev[2]}`:`${$m(T-Pv)} más que ${prev[2]}`):'Los pagos de tarjeta no se suman aquí, porque cada compra ya cuenta.'}</p>
 <div class="cols">${bs.map((b,i)=>`<button data-pick="${i}" ${press(i===pk)} aria-label="${b[3]}: ${hide?'oculto':fmt(vals[i])}"><i style="height:${vals[i]/mx*100}%"></i><span>${b[2]}</span></button>`).join('')}</div><p class="sm">${bs[pk][3].replace(/^./,c=>c.toUpperCase())}: <b class="num">${$m(vals[pk])}</b></p></div>
 <div class="row card" style="margin-top:12px;background:var(--yl)">${paw('pw').replace('<svg','<svg width="44" style="color:#e2752a;flex:none"')}<span><b style="font-size:22px">${ra} ${ra===1?'día seguido':'días seguidos'}</b><br>${ra?'anotando tus movimientos':'Anota algo hoy y empieza tu racha'}</span></div></div>
 <div><div class="sec"><h2>En qué se va</h2></div><div class="card">${cs.length?cs.map(([k,v])=>{const b=bud[k],o=b&&v>b;return`<button class="row catrow" data-bud="${k}">${cear(k)}<span class="grow"><span class="row" style="justify-content:space-between"><span class="ell">${cinfo(k)[0]}</span><b class="num ${o?'out':''}">${$m(v)}</b></span><span class="bar" style="display:block"><i style="width:${Math.min(100,v/(b||cm)*100)}%;background:${o?'var(--red)':b?'#8f7be0':'var(--fill)'}"></i></span>${b?`<span class="sm ${o?'out':'mut'}">${o?'Te pasaste '+$m(v-b):'Te quedan '+$m(b-v)+' de '+$m(b)}</span>`:''}</span></button>`}).join('')+'<p class="sm mut" style="padding-top:8px">Toca una categoría para ponerle presupuesto del mes.</p>':'<p class="mut">Cuando anotes gastos, aquí verás en qué se te va la plata.</p>'}</div>
 <div class="sec"><h2>Metas de ahorro</h2><button class="link" data-newgoal>Agregar</button></div>${G.goals.length?G.goals.map(x=>{const p=x.target?Math.min(100,x.saved/x.target*100):0;return`<button class="card" style="width:100%;text-align:left;margin-bottom:8px" data-goal="${esc(x.id)}"><span class="row" style="justify-content:space-between"><b class="ell">${esc(x.name)}</b><b>${Math.floor(p)}%</b></span><span class="bar" style="display:block;margin:10px 0 6px"><i style="width:${p}%;background:#3aa56f"></i></span><span class="sm mut num">${$m(x.saved)} de ${$m(x.target)}</span></button>`}).join(''):'<div class="card mut">Un viaje, un fondo de emergencia, un rascador gigante: ponle nombre y valor.</div>'}</div></div>`}

/* ---------- hojas ---------- */
const mon=(id,l,v,h,big)=>`<div class="f ${big?'amt':''}"><label for="${id}">${l}</label><input class="money" id="${id}" inputmode="numeric" placeholder="$0" value="${v?fmt(v):''}">${h?`<small>${h}</small>`:''}</div>`;
const txt=(id,l,v,ph,h,x='')=>`<div class="f"><label for="${id}">${l}</label><input id="${id}" value="${esc(v)}" placeholder="${ph||''}" ${x}>${h?`<small>${h}</small>`:''}</div>`;
const opts=(k,l,v)=>l.map(o=>`<button type="button" class="chip" id="o-${k}-${esc(o[0])}" data-set="${k}" data-v="${esc(o[0])}" ${press(String(v)===String(o[0]))}>${esc(o[1])}</button>`).join('');
const pick=(k,lb,l,v)=>`<div class="f"><span class="lb">${lb}</span><div class="chips">${opts(k,l,v)}</div></div>`;
const segs=(k,l,v)=>`<div class="seg" style="background:var(--pk3)">${l.map(o=>`<button type="button" id="o-${k}-${o[0]}" data-set="${k}" data-v="${o[0]}" ${press(v===o[0])}>${o[1]}</button>`).join('')}</div>`;
const catg=(set,v)=>`<div class="f"><span class="lb">Categoría</span><div class="cats">${Object.keys(set).map(k=>`<button type="button" id="o-cat-${k}" data-set="cat" data-v="${k}" ${press(v===k)}>${cear(k)}${set[k][0]}</button>`).join('')}</div></div>`;
const L2=l=>l.map(a=>[a.id,a.name]);
const btns=(ed,x='')=>`<p class="err" id="err" role="alert" hidden></p><div class="acts2">${ed?`<button type="button" class="btn s" id="sdel" style="flex:none">${ed}</button>`:''}${x}<button class="btn" id="ssave">Guardar</button></div>`;
const FORM={
 mov(d){const p=d.t==='p';const debtTo=A(d.to),du=p&&debtTo?cuotas(debtTo,G.movs)[0]:0;return[d.id?'Editar movimiento':'Anotar',segs('t',[['g','Gasto'],['i','Ingreso'],['p','Pagar deuda'],['m','Traslado']],d.t)+mon('a','¿Cuánto?',d.a,'',1)+
  (p?pick('to','¿Qué deuda pagas?',L2(G.debt),d.to)+(debtTo&&(du||G.bal[d.to]>0)?`<div class="chips">${du?`<button type="button" class="chip" data-fill="${du.a}">Lo de este pago: ${$m(du.a)}</button>`:''}<button type="button" class="chip" data-fill="${Math.max(0,G.bal[d.to])}">Todo: ${$m(G.bal[d.to])}</button></div>`:'')+(G.debt.length?'':'<p class="mut">Aún no tienes tarjetas ni deudas registradas.</p>'):'')+
  (d.t==='g'?catg(GC,d.cat):d.t==='i'?catg(ICAT,d.cat):'')+
  pick('acc',d.t==='i'?'¿A dónde llegó?':d.t==='g'?'¿Con qué pagaste?':'¿De dónde sale?',L2(d.t==='g'?G.accs.filter(a=>a.kind!=='debt'):d.t==='m'?G.accs.filter(a=>a.kind!=='debt'):G.cash),d.acc)+
  (d.t==='m'?pick('to','¿A dónde va?',L2(G.cash.filter(a=>a.id!==d.acc)),d.to):'')+
  (d.t==='g'&&A(d.acc)&&A(d.acc).kind==='card'?pick('q','¿A cuántas cuotas?',[...new Set([1,2,3,6,12,18,24,36,d.q||1])].sort((a,b)=>a-b).map(n=>[n,n]),d.q||1):'')+
  '<p class="est" id="est" hidden></p>'+`<div class="f2">${txt('d','Fecha',d.d,'','','type="date"')}${txt('n','Nota',d.n,'Opcional','','maxlength="80"')}</div>`+btns(d.id&&'Borrar',d.id?'':'<button type="button" class="btn s" id="sotro">Guardar y otro</button>')]},
 acc(d){const c=d.kind==='card',b=d.kind==='debt';return[d.id?'Editar '+esc(d.name||''):c?'Nueva tarjeta':b?'Nueva deuda':'Nueva cuenta',(d.id?'':segs('kind',[['cash','Débito'],['card','Tarjeta'],['debt','Otra deuda']],d.kind))+txt('name','Nombre',d.name,c?'Mastercard Gold':b?'Préstamo de mamá':'Ahorros','','maxlength="40"')+txt('bank',b?'Entidad o persona':'Banco',d.bank,'Opcional','','maxlength="40"')+
  mon('now',c||b?'¿Cuánto debes hoy?':'¿Cuánto tienes hoy?',d.now,c||b?'Lo que anotes después se suma o resta solo.':'')+
  (b?pick('freq','¿Cada cuánto la pagas?',[['mes','Cada mes'],['quin','Cada quincena']],d.freq||'mes'):'')+
  (c||b?mon('openPay',d.freq==='quin'&&b?'¿Cuánto pagas cada quincena?':'De esa deuda, ¿cuánto pagas al mes?',d.openPay,'Con intereses incluidos. Si lo dejas vacío, cuento toda la deuda para el próximo pago.'):'')+
  (c?`<div class="f2">${txt('cut','Día de corte',d.cut||'','15','','inputmode="numeric" maxlength="2"')}${txt('pay','Día de pago',d.pay||'','30','','inputmode="numeric" maxlength="2"')}</div><p class="sm mut">Los dos salen en tu extracto. No necesito el número de la tarjeta.</p>`:b?(d.freq==='quin'?`<div class="f2">${txt('pay','Primer día de pago',d.pay||'','15','','inputmode="numeric" maxlength="2"')}${txt('pay2','Segundo día',d.pay2||'','30','','inputmode="numeric" maxlength="2"')}</div>`:txt('pay','Día de pago de cada mes',d.pay||'','Opcional','','inputmode="numeric" maxlength="2"')):'')+
  (c||b?`<div class="f2">${txt('rate','Interés (%)',d.rate||'','Opcional','','inputmode="decimal" maxlength="6"')}<div class="f"><span class="lb">Ese interés es</span>${segs('rt',[['ea','Anual'],['mv','Mensual']],d.rt||'ea')}</div></div><p class="sm mut">En el extracto, la tasa anual sale como E.A. y la mensual como M.V.</p><p class="est" id="est" hidden></p>`:'')+
  (c?mon('limit','Cupo total',d.limit,'Opcional, para ver cuánto te queda libre.'):'')+
  `<div class="f"><span class="lb">¿Quién la cuida?</span><div class="chips">${opts('who',[['milo','Milo'],['dorito','Dorito']],d.who)}</div></div><div class="f"><span class="lb">Color</span><div class="chips">${COL.map((h,i)=>`<button type="button" class="sw" id="o-col-${i}" data-set="col" data-v="${i}" ${press(+d.col===i)} aria-label="Color ${i+1}" style="background:${h}"></button>`).join('')}</div></div>`+btns(d.id&&'Quitar')]},
 fix(d){return[d.id?'Editar fijo':'Nuevo pago o ingreso fijo',segs('t',[['g','Pago'],['i','Ingreso']],d.t)+mon('a','¿Cuánto?',d.a,'',1)+txt('name','Nombre',d.name,d.t==='i'?'Sueldo':'Arriendo','','maxlength="40"')+pick('freq','¿Cada cuánto?',[['mes','Mes'],['quin','Quincena'],['sem','Semana'],['anio','Año'],['una','Una vez']],d.freq)+txt('next','Próxima fecha',d.next,'','','type="date"')+pick('acc',d.t==='i'?'¿A dónde llega?':'¿Con qué se paga?',L2(d.t==='i'?G.cash:G.accs.filter(a=>a.kind!=='debt')),d.acc)+catg(d.t==='i'?ICAT:GC,d.cat)+btns(d.id&&'Borrar')]},
 goal(d){return[d.id?'Editar meta':'Nueva meta',txt('name','¿Para qué ahorras?',d.name,'Viaje a la playa','','maxlength="40"')+mon('target','¿Cuánto necesitas?',d.target)+mon('saved','Ya tienes ahorrado',d.saved)+(d.id?mon('plus','Sumar hoy',d.plus,'Lleva la cuenta de tu meta. No mueve plata de tus cuentas.'):'')+btns(d.id&&'Borrar')]},
 bud(d){return['Presupuesto de '+cinfo(d.cat)[0],mon('a','¿Cuánto quieres gastar máximo al mes?',d.a,'Déjalo vacío para quitar el presupuesto.',1)+btns()]},
 cfg(d){return['Ajustes',`<div class="f"><span class="lb">Color</span>${segs('color',[['rosa','Rosada'],['azul','Azul']],G.cfg.color||'rosa')}</div><div class="f"><span class="lb">Maulliditos y sonidos</span>${segs('son',[['1','Con sonido'],['0','En silencio']],son?'1':'0')}</div>`+(yo&&!demo?txt('name','Tu nombre',d.name,'','','maxlength="24"')+btns()+`<div class="acts2"><button type="button" class="btn s" id="cclave">Cambiar clave</button><button type="button" class="btn s" id="csalir">Salir</button></div>`:'')+`<div class="f"><span class="lb">Tus datos</span><small style="margin:0 0 10px">Se guardan en la cuenta de Claude con la que abriste la app. La clave separa a quienes la comparten, pero no es la seguridad de un banco: no anotes aquí claves ni números de tarjeta.</small><button type="button" class="btn s" id="csv">Descargar movimientos</button></div>`+(demo?'':`<button type="button" class="link" data-demo="1" style="justify-self:start">Ver la app con datos de ejemplo</button>`)]}
};
// Cuenta aproximada en vivo, debajo de los campos
const nrate=v=>parseFloat(String(v||0).replace(',','.'))||0;
function pintaEst(){const e=$('est'),s=ui.sheet;if(!e||!s)return;const d=s.d;let m='';
 if(s.kind==='mov'&&d.t==='g'&&d.a&&d.q>1&&A(d.acc)&&A(d.acc).kind==='card'){const i=tasa(A(d.acc)),x=estima(d.a,d.q,i);m=i?`Pagarías unos ${fmt(x.una)} la primera cuota y ${fmt(x.ult)} la última. En intereses se te irían cerca de ${fmt(x.int)}.`:`Serían ${d.q} cuotas de ${fmt(x.una)}, sin contar intereses. Para incluirlos, ponle el % a esta tarjeta en Cuentas.`}
 if(s.kind==='acc'&&d.kind!=='cash'&&d.now>0&&nrate(d.rate)){const q=d.freq==='quin'&&d.kind==='debt',i=tasa({rate:nrate(d.rate),rt:d.rt||'ea',freq:q?'quin':'mes',pay:1,pay2:2}),per=q?'quincena':'mes',g=Math.round(d.now*i);
  if(d.openPay&&d.openPay<d.now){const p=plazo(d.now,d.openPay,i);m=p.n&&p.n<600?`Con ese pago terminas en unos ${p.n} ${q?'pagos quincenales':'meses'} y pagas cerca de ${fmt(p.int)} de interés.`:`Con ese pago no alcanzas a bajar la deuda: solo el interés de cada ${per} es de unos ${fmt(g)}.`}else m=`Si no pagas todo, el interés sería de unos ${fmt(g)} cada ${per}.`}
 e.textContent=m;e.hidden=!m}
function abrir(kind,d){if(!canSave()&&kind!=='cfg')return;ui.sheet={kind,d};pintaHoja();if(!$('sheet').open)$('sheet').showModal();$('sheet').scrollTop=0;if(kind==='mov'&&!d.a)$('a').focus()}
function pintaHoja(){const{kind,d}=ui.sheet,[t,h]=FORM[kind](d);const f=document.activeElement&&document.activeElement.id,sc=[...$('sform').querySelectorAll('.chips')].map(c=>c.scrollLeft);$('stitle').textContent='';$('stitle').innerHTML=t;$('sform').innerHTML=h;pintaEst();$('sform').querySelectorAll('.chips').forEach((c,i)=>{if(sc[i])c.scrollLeft=sc[i]});if(f&&$('sform').querySelector('#'+CSS.escape(f)))$(f).focus()}
const cerrar=()=>{ui.sheet=null;if($('sheet').open)$('sheet').close()};
const defAcc=l=>{const x=LS.get('last');return(l.find(a=>a.id===x)||l[0]||{}).id||null};
function nuevo(t,x={}){if(!G.accs.length)return abrir('acc',nuevaCta('cash'));abrir('mov',{t,a:0,d:today(),n:'',q:1,cat:t==='i'?'sueldo':'comida',acc:t==='g'?defAcc(G.accs.filter(a=>a.kind!=='debt')):defAcc(G.cash),to:null,...x})}
const nuevaCta=k=>({kind:k,name:'',bank:'',now:0,openPay:0,limit:0,freq:'mes',rt:'ea',rate:'',col:G.accs.length%6,who:G.accs.length%2?'dorito':'milo'});
const err=m=>{suena('error');const e=$('err');e.textContent=m;e.hidden=false;e.scrollIntoView({block:'nearest'});return false};
const SAVE={
 mov(d){if(!d.a)return err('Escribe cuánto fue.');if(!d.d)return err('Elige la fecha.');const mv=d.t==='p'||d.t==='m';if(!A(d.acc))return err(mv?'Elige de dónde sale la plata.':'Elige una cuenta.');if(mv&&!A(d.to))return err(d.t==='p'?'Elige qué deuda pagas.':'Elige a dónde va.');if(mv&&d.acc===d.to)return err('Elige dos cuentas distintas.');
  const old=d.id&&G.movs.find(m=>m.id===d.id),m=norm({...d,t:mv?'m':d.t}),fx=d.fix&&S.items[d.fix];putMov(m,old);LS.set('last',m.acc);suena(m.t==='i'?'ingreso':m.t==='m'?'pago':'gasto');if(fx)put(fx.freq==='una'?{...fx,off:true}:{...fx,next:sig(fx,fx.next)});
  toast(old?'Movimiento actualizado':m.t==='i'?'Ingreso guardado':m.t==='m'?(isDebt(A(m.to))?'Pago guardado':'Traslado guardado'):'Gasto guardado',()=>{if(old)putMov({...old,u:Date.now()},m);else delMov(m);if(fx)put(fx)});return true},
 acc(d){if(!d.name.trim())return err('Ponle un nombre.');const c=d.kind==='card',b=d.kind==='debt',ok=x=>x>=1&&x<=31,cut=+d.cut||0,pay=+d.pay||0;if(c&&(!ok(cut)||!ok(pay)))return err('Escribe el día de corte y el de pago, entre 1 y 31.');if(b&&d.pay&&!ok(pay))return err('El día de pago va entre 1 y 31.');
  const qn=b&&d.freq==='quin',pay2=qn?+d.pay2||0:0,rate=c||b?nrate(d.rate):0,rt=d.rt==='mv'?'mv':'ea';if(qn&&(!ok(pay)||!ok(pay2)||pay===pay2))return err('Escribe los dos días en que pagas, por ejemplo 15 y 30.');if(rate<0||rate>(rt==='mv'?10:120))return err(rt==='mv'?'Ese interés mensual es muy alto. ¿Será el anual?':'Revisa el interés: va entre 0 y 120.');
  const old=d.id&&S.items[d.id],x={id:d.id||uid(),k:'acc',kind:d.kind,name:d.name.trim(),bank:(d.bank||'').trim(),open:d.now,openPay:c||b?d.openPay||0:0,limit:c?d.limit||0:0,cut:c?cut:0,pay:c||b?pay:0,pay2,freq:qn?'quin':'mes',rate,rt,since:old?old.since:today(),col:+d.col,who:d.who,at:old?old.at:Date.now()};
  if(old)x.open=isDebt(x)?ajusta(x,G.movs,d.now):d.now-(G.bal[d.id]-old.open);put(x);suena('guardar');toast(old?'Cambios guardados':'Listo, ya la estoy cuidando',old?()=>put(old):null);return true},
 fix(d){if(!d.a)return err('Escribe el valor.');if(!d.name.trim())return err('Ponle un nombre.');if(!d.next)return err('Elige la próxima fecha.');if(!A(d.acc))return err(G.accs.length?'Elige una cuenta.':'Primero agrega una cuenta.');const old=d.id&&S.items[d.id];put({id:d.id||uid(),k:'fix',t:d.t,a:d.a,name:d.name.trim(),freq:d.freq,next:d.next,day:old&&old.next===d.next?old.day:D(d.next).getDate(),acc:d.acc,cat:d.cat});suena('guardar');toast('Fijo guardado',old?()=>put(old):null);return true},
 goal(d){if(!d.name.trim())return err('Ponle un nombre.');if(!d.target)return err('Escribe cuánto necesitas.');const old=d.id&&S.items[d.id];put({id:d.id||uid(),k:'goal',name:d.name.trim(),target:d.target,saved:(d.saved||0)+(d.plus||0),at:old?old.at:Date.now()});suena(d.plus?'ingreso':'guardar');toast('Meta guardada',old?()=>put(old):null);return true},
 bud(d){suena('guardar');put({...G.cfg,id:'cfg',bud:{...G.cfg.bud,[d.cat]:d.a||0}});return true},
 cfg(d){const n=(d.name||'').trim();if(!yo||demo)return true;if(!n)return err('Escribe tu nombre.');if(profs().some(p=>p.id!==yo.id&&plano(p.name)===plano(n)))return err('Ya hay un usuario con ese nombre.');const p=yo={...yo,name:n};queue('i'+p.id,()=>rootCol.doc(p.id).set(p)).catch(fail);suena('guardar');paint();return true}
};
function borrar(){suena('borrar');const{kind,d}=ui.sheet;if(kind==='mov'){const m=G.movs.find(x=>x.id===d.id);cerrar();if(m){delMov(m);toast('Movimiento borrado',()=>putMov({...m,u:Date.now()}))}return}
 const old=S.items[d.id];cerrar();if(!old)return;if(kind==='acc'){put({...old,off:true});toast('Quité '+old.name+'. Sus movimientos siguen en tu historial.',()=>put(old))}else{del(d.id);toast('Borrado',()=>put(old))}}
let tt;function toast(m,undo){clearTimeout(tt);const e=$('toast');e.innerHTML='<span></span>'+(undo?'<button>Deshacer</button>':'<i style="width:10px"></i>');e.firstChild.textContent=m;if(undo)e.lastChild.onclick=()=>{e.hidden=true;undo()};e.hidden=false;tt=setTimeout(()=>e.hidden=true,6000)}

/* ---------- escritura rápida ---------- */
function qprev(){const v=$('qtext').value.trim(),p=$('qprev');if(!v){p.textContent='También entiende “uber 12 mil ayer” o “zapatos 240.000 a 3 cuotas”.';return null}const r=leer(v,G.accs,G.movs,LS.get('last'));
 if(!r.a){p.textContent='Falta el valor.';return null}p.innerHTML=`<b style="color:var(--ink)">${r.t==='i'?'Ingreso':r.t==='m'?'Pago a '+esc(aname(r.to)):'Gasto'} de ${fmt(r.a)}</b>${r.t==='m'?'':' en '+cinfo(r.cat)[0]} · ${esc(aname(r.acc))}${r.q>1?' · '+r.q+' cuotas':''}${r.d!==today()?' · '+cuando(r.d):''} <button class="link" type="button" id="qedit">Cambiar</button>`;return r}

/* ---------- eventos ---------- */
$('brand').innerHTML=paw()+'Milo y Dorito';$('gear').innerHTML=ic('gear');$('salir').innerHTML=ic('sale');$('sclose').innerHTML=ic('x');$('qform').querySelector('button').innerHTML=ic('ok');
const editar=m=>abrir('mov',{...m,t:m.t==='m'&&isDebt(A(m.to))?'p':m.t});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset,go=()=>pinta();
 if(b.id==='eye'){hide=!hide;LS.set('hide',hide?1:0);go()}else if(b.id==='gear')abrir('cfg',{name:yo?yo.name:''});else if(b.id==='sclose')cerrar();
 else if(b.id==='qedit'){const r=leer($('qtext').value,G.accs,G.movs,LS.get('last'));abrir('mov',{...r,t:r.t==='m'?'p':r.t,quick:1})}
 else if(b.id==='sdel')borrar();else if(b.id==='sotro'){const{d}=ui.sheet;if(SAVE.mov(d)){ui.sheet.d={...d,a:0,n:'',q:1,fix:null};pintaHoja();$('sheet').scrollTop=0;$('a').focus()}}
 else if(b.id==='csv')csv();else if(b.id==='salir'||b.id==='csalir'){if(demo)setDemo(false);suena('toque');yo?salir():irA('launch')}
 else if(b.id==='cclave'){cerrar();irA('pin',{p:yo,paso:'vieja',pin:''})}
 else if(s.set==='color'){if(!canSave())return;put({...G.cfg,k:'cfg',id:'cfg',color:s.v});G.cfg={...G.cfg,color:s.v};tema(s.v);suena('toque');pintaHoja()}
 else if(s.set==='son'){son=s.v==='1';LS.set('son',s.v);pintaHoja();suena('entrar')}
 else if(s.demo){cerrar();setDemo(s.demo==='1')}
 else if(s.tab){suena('toque');ui.tab=s.tab;go();scrollTo(0,0)}
 else if(s.new)nuevo(s.new,s.from?{acc:s.from}:{});else if(s.newacc)abrir('acc',nuevaCta(s.newacc));
 else if(s.newfix)G.accs.length?abrir('fix',{t:'g',a:0,name:'',freq:'mes',next:today(),acc:defAcc(G.cash),cat:'casa'}):abrir('acc',nuevaCta('cash'));
 else if('newgoal'in s)abrir('goal',{name:'',target:0,saved:0});
 else if(s.mov){const m=G.movs.find(x=>x.id===s.mov);m&&editar(m)}
 else if(s.acc){const a=A(s.acc);a&&abrir('acc',{...a,now:G.bal[a.id]})}else if(s.fix)abrir('fix',{...A(s.fix)});else if(s.goal)abrir('goal',{...A(s.goal),plus:0});else if(s.bud)abrir('bud',{cat:s.bud,a:(G.cfg.bud||{})[s.bud]||0});
 else if(s.ev==='due')nuevo('p',{to:s.id,a:+s.a||0});else if(s.ev==='fix'){const f=A(s.id);nuevo(f.t,{a:f.a,n:f.name,cat:f.cat,acc:f.acc,fix:f.id})}
 else if(s.hz){ui.hz=s.hz;go()}else if('ing'in s){ui.ing=!ui.ing;go()}else if('more'in s){ui.more=!ui.more;go()}
 else if('tip'in s){ui.tip++;suena(ui.tip%tips().length%2?'dorito':'milo');go()}else if(s.miau){ui.tip++;suena(s.miau);toast(s.miau==='milo'?'Milo: miau. ¿Ya anotaste lo de hoy?':'Dorito: ¡miau miau! Estoy pendiente de tus cuentas.')}
 else if(s.mes){const[y,m]=ui.mes.split('-').map(Number);ui.mes=ymd(new Date(y,m-1+ +s.mes,1,12)).slice(0,7);go()}else if(s.mf){ui.mf=s.mf;go()}
 else if(s.seg){ui.seg=s.seg;ui.pick=null;go()}else if(s.pick){ui.pick=+s.pick;go();document.querySelector(`[data-pick="${s.pick}"]`).focus()}
 else if(s.fill){ui.sheet.d.a=+s.fill;$('a').value=fmt(+s.fill)}
 else if(s.set){const d=ui.sheet.d;d[s.set]=s.set==='q'||s.set==='col'?+s.v:s.v;if(s.set==='t'){if(d.t==='i'&&!ICAT[d.cat])d.cat='sueldo';if(d.t==='g'&&!GC[d.cat])d.cat=ui.sheet.kind==='fix'?'casa':'comida';if(d.t!=='g'&&!(d.t==='m')&&isDebt(A(d.acc)))d.acc=defAcc(G.cash);if(d.t==='p')d.to=isDebt(A(d.to))?d.to:(G.debt[0]||{}).id;if(d.t==='m'&&isDebt(A(d.to)))d.to=null}
  if(s.set==='kind'&&!d.name)d.now=0;pintaHoja()}
});
const money=e=>{const n=+e.value.replace(/\D/g,'').slice(0,12);const neg=/^\s*[-−]/.test(e.value);e.value=n?fmt(neg?-n:n):'';e.setSelectionRange(e.value.length,e.value.length);return neg?-n:n};
$('sform').addEventListener('input',e=>{const t=e.target,d=ui.sheet&&ui.sheet.d;if(!d)return;d[t.id]=t.classList.contains('money')?money(t):t.value;pintaEst()});
$('sform').addEventListener('submit',e=>{e.preventDefault();const s=ui.sheet;if(!s)return;const q=s.d.quick;if(SAVE[s.kind](s.d)){if(q){$('qtext').value='';ui.q='';qprev()}cerrar()}});
$('sheet').addEventListener('close',()=>{ui.sheet=null});$('sheet').addEventListener('click',e=>{if(e.target===$('sheet'))cerrar()});
$('qtext').addEventListener('input',()=>{ui.q=$('qtext').value;qprev()});
$('qform').addEventListener('submit',e=>{e.preventDefault();if(!canSave())return;const r=qprev();if(!r||!r.acc)return $('qtext').focus();const m=norm(r);putMov(m);LS.set('last',m.acc);suena(m.t==='i'?'ingreso':m.t==='m'?'pago':'gasto');$('qtext').value='';ui.q='';qprev();toast((m.t==='i'?'Ingreso':m.t==='m'?'Pago':'Gasto')+' de '+fmt(m.a)+' guardado',()=>delMov(m))});
$('msearch').addEventListener('input',listaMovs);
document.addEventListener('change',e=>{if(e.target.id==='hd'&&e.target.value){ui.hd=e.target.value;pinta()}});
async function csv(){const q=s=>'"'+String(s??'').replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')+'"',T={g:'Gasto',i:'Ingreso',m:'Pago o traslado'};const out='\ufeff'+['Fecha;Tipo;Valor;Categoría;Cuenta;Destino;Cuotas;Nota',...G.movs.map(m=>[m.d,T[m.t],m.a,q(m.cat?cinfo(m.cat)[0]:''),q(aname(m.acc)),q(m.to?aname(m.to):''),m.q,q(m.n)].join(';'))].join('\r\n');
 try{const d=window.claude&&await window.claude.use('downloads');if(!d)throw 0;await d.save({filename:'movimientos-'+today()+'.csv',data:out})}catch(e){try{await navigator.clipboard.writeText(out);cerrar();toast('No pude descargar el archivo, así que copié tus movimientos. Pégalos en Excel.')}catch{cerrar();toast('No pude descargar tus movimientos aquí.')}}}
// Atajos del widget: #gasto, #ingreso, #gasto-comida... Abren el formulario apenas haya sesión
let atajo=null;
function leeAtajo(){const m=/^#(gasto|ingreso)(?:-([a-z]+))?$/.exec(location.hash);if(!m)return;const t=m[1]==='gasto'?'g':'i',set=t==='g'?GC:ICAT;atajo={t,cat:set[m[2]]?m[2]:null};try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
function usaAtajo(){if(!atajo||gate||demo||!(mode==='db'||mode==='mem'))return;const x=atajo;atajo=null;if($('sheet').open)cerrar();nuevo(x.t,x.cat?{cat:x.cat}:{})}
addEventListener('hashchange',()=>{leeAtajo();if(!atajo)return;if(gate&&gate.v==='launch')sigue1();else usaAtajo()});
function start(d){tema(LS.get('color'));let pid=null;if(d&&d.ui){ui={...ui,...d.ui};pid=d.yo;$('qtext').value=ui.q||'';if(pid||d.demo||d.dentro)gate=null}if(d&&d.demo){demo=true;S=ejemplo()}
 leeAtajo();if(atajo&&gate)gate={v:'espera'};
 verGate();paint();ro.observe($('app'));if(ui.sheet&&!gate){pintaHoja();$('sheet').showModal()}connect(pid)}
let dia=today(),fuera=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){fuera=Date.now();return}if(yo&&!demo&&fuera&&Date.now()-fuera>3e5)salir();if(dia!==today()){dia=today();ui.mes=dia.slice(0,7);paint()}});
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({ui,demo,yo:yo&&yo.id,dentro:!gate}));if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
