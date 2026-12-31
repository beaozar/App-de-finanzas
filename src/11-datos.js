/* ---------- datos: guardado confirmado, sin perder ni duplicar ----------
   items: un documento por cuenta, fijo, meta y ajustes.  months: un documento por mes con un mapa {id: movimiento}.
   Cada movimiento se escribe solo (mezcla por id), así dos dispositivos no se pisan. */
const clean=()=>({items:{},months:{}});
let S=clean(),real=S,mode='load',db=null,quien=null,rootCol,rootItems={},rootReady=false,legacyFn=null,itemsCol,movsCol,ready={i:false,m:false},demo=false;
let ui={tab:'inicio',from:'cuentas',det:null,dets:{},sc:{},hz:'15',hd:'',ing:true,mes:today().slice(0,7),mf:'todo',cal:today().slice(0,7),dia:today(),seg:'mes',pick:null,sheet:null,q:'',tip:0},hide=LS.get('hide')==='1';
const $m=n=>hide?'$ •••••':fmt(n);
let G={};
function calc(){const it=Object.values(S.items);const byId={};for(const ym in S.months)for(const m of Object.values(S.months[ym]))if(m&&(!byId[m.id]||byId[m.id].u<m.u))byId[m.id]=m;
 const todos=Object.values(byId);G.del=todos.filter(m=>m.del);G.movs=todos.filter(m=>!m.del).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.u-b.u);G.all=it.filter(x=>x.k==='acc');const srt=(a,b)=>(a.at||0)-(b.at||0);
 G.pag=pagados(G.movs);G.accs=G.all.filter(x=>!x.off).sort(srt);G.fix=it.filter(x=>x.k==='fix'&&!x.off&&proximo(x,G.pag)).map(x=>({...x,prox:proximo(x,G.pag)})).sort((a,b)=>a.prox<b.prox?-1:1);G.goals=it.filter(x=>x.k==='goal').sort(srt);G.cfg=S.items.cfg||{k:'cfg',name:'',bud:{}};
 G.cash=G.accs.filter(a=>!isDebt(a));G.debt=G.accs.filter(isDebt);G.bal={};G.inf={};for(const a of G.all)G.bal[a.id]=isDebt(a)?(G.inf[a.id]=simula(a,G.movs)).saldo:saldo(a,G.movs);
 G.disp=suma(G.cash,a=>G.bal[a.id]);G.owe=suma(G.debt,a=>Math.max(0,G.bal[a.id]));G.pd={};for(const a of G.debt)G.pd[a.id]=partesDeuda(a,G.movs)}
const A=id=>S.items[id],aname=id=>A(id)?A(id).name:'Sin cuenta',esDeuda=id=>!!isDebt(A(id));
const wait=ms=>new Promise(r=>setTimeout(r,ms)),nada=()=>{};
/* Cola por documento: una escritura a la vez. Lo que falla queda guardado para reintentar y se avisa. */
const chain={};let pend=0,fallas=[];
function queue(key,fn){const run=async()=>{try{await fn()}catch(e){if(e&&e.code==='unavailable'){await wait(500+Math.random()*700);await fn()}else throw e}};
 pend++;pintaSync();const p=chain[key]=(chain[key]||Promise.resolve()).catch(nada).then(run);
 p.then(()=>{pend--;pintaSync()},e=>{pend--;fallas.push({key,fn,e});pintaSync()});return p}
function reintenta(){const l=fallas;fallas=[];for(const f of l)queue(f.key,f.fn).catch(nada);pintaNota()}
// Avisa "guardado" solo cuando la base de datos lo confirma
function confirma(p,msg,undo,cara){const t=setTimeout(()=>toast('Guardando…',null,null,true),350);return Promise.resolve(p).then(()=>{clearTimeout(t);toast(msg,undo,cara);return true},()=>{clearTimeout(t);suena('error');toast('No se guardó. Quedó pendiente: toca Reintentar arriba.');return false})}
const mem=()=>demo||mode==='mem';
const lee=s=>{const o={};s.docs.forEach(d=>{const v=d.data();if(v&&v.k)o[d.id]={...v,id:d.id}});return o};
const calla=p=>{p.catch(nada);return p};
function put(x){if(mem()){S.items[x.id]=x;paint();return Promise.resolve()}const c=itemsCol;return calla(queue('i'+x.id,()=>c.doc(x.id).set(x)))}
// Cambia solo unos campos, para no borrar lo que otro dispositivo haya cambiado en los demás
function parche(id,cambio,base){if(mem()){S.items[id]=mezcla(S.items[id]||base,cambio);paint();return Promise.resolve()}const c=itemsCol,hay=!!S.items[id];return calla(queue('i'+id,async()=>{if(hay||(await c.doc(id).get()).exists)await c.doc(id).update(cambio);else await c.doc(id).set({...base,...cambio})}))}
const mezcla=(a,b)=>{const o={...a},es=x=>x&&typeof x==='object'&&!Array.isArray(x);for(const k in b)o[k]=es(o[k])&&es(b[k])?mezcla(o[k],b[k]):b[k];return o};
const ponCfg=x=>parche('cfg',x,{id:'cfg',k:'cfg',name:'',bud:{}});
function del(id){if(mem()){delete S.items[id];paint();return Promise.resolve()}const c=itemsCol;return calla(queue('i'+id,()=>c.doc(id).delete()))}
const made=new Set();
function mmany(ym,o){if(mem()){S.months[ym]={...(S.months[ym]||{}),...o};paint();return Promise.resolve()}const c=movsCol,R=real,mk=(yo&&yo.id)+ym;return calla(queue('m'+mk,async()=>{const r=c.doc(ym);let hay=R.months[ym]||made.has(mk);if(!hay)hay=(await r.get()).exists;if(hay)await r.update({items:o});else await r.set({items:o});made.add(mk)}))}
const mset=(ym,id,v)=>mmany(ym,{[id]:v});
// Todos los campos siempre presentes: la mezcla en la base de datos no borra los que falten
const norm=m=>{const pa=m.balanceEffect!=='already_applied'&&m.debtPending!=null&&m.t==='g'&&esDeuda(m.acc);return{id:m.id||uid(),t:m.t,a:m.a,d:m.d,acc:m.acc||null,to:m.t==='m'?m.to:null,cat:m.t==='m'?null:m.cat,n:m.n||'',q:m.t==='g'&&esDeuda(m.acc)?m.q||1:1,c:m.c||today(),u:Date.now(),im:m.im||null,
 balanceEffect:m.balanceEffect==='already_applied'?'already_applied':'apply',debtPending:pa?m.debtPending:null,debtQ:pa?m.debtQ||1:null,debtFrom:pa?m.debtFrom||today():null,fx:m.fx||null,fd:m.fx?m.fd:null,xc:!!(m.t==='m'&&m.xc),xe:m.t==='m'&&m.xc?m.xe||'plazo':null,src:m.src||null,h:m.h||[],del:false}};
const CAMPOS=['t','a','d','acc','to','cat','n','q','balanceEffect','debtPending'];
const foto=m=>{const o={u:m.u};for(const k of CAMPOS)if(m[k]!=null&&m[k]!=='')o[k]=m[k];return o};
// Guarda conservando las últimas 5 versiones. Si cambia de mes, primero se escribe el nuevo y luego se retira el viejo.
async function putMov(m,old){if(old)m={...m,h:[...(old.h||[]),foto(old)].slice(-5)};await mset(m.d.slice(0,7),m.id,m);if(old&&old.d.slice(0,7)!==m.d.slice(0,7))await mset(old.d.slice(0,7),m.id,null);return m}
// Eliminar deja una marca con fecha: no cuenta en nada, pero se puede recuperar
const delMov=m=>mset(m.d.slice(0,7),m.id,{...norm(m),h:m.h||[],del:true,u:Date.now()});
const vuelve=m=>mset(m.d.slice(0,7),m.id,{...m,del:false,u:Date.now()});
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
function setDemo(on){demo=on;S=on?ejemplo():real;ui.tab='inicio';ui.det=null;paint();scrollTo(0,0)}
