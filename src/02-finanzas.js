/* ---------- motor financiero: funciones puras, sin pantalla ni guardado ----------
   Dinero en pesos enteros. Los préstamos se calculan en centavos enteros.
   mov: {id, t:'g' gasto|'i' ingreso|'m' traslado o pago, a, d, acc, to, cat, n, q,
         balanceEffect:'apply'|'already_applied',      ¿mueve el saldo de hoy?
         debtPending, debtQ, debtFrom,                 compra vieja de la que aún se debe una parte
         fx, fd,                                       pago del fijo fx que vencía el día fd
         xc, xe:'plazo'|'cuota'}                       abono extraordinario a capital
   cuenta: {id, kind:'cash'|'card'|'debt', open, since, cut, pay, pay2, freq, openPay, rate, rt, limit, tope,
            cap0, start, n, paid0, next0}              los últimos cinco, solo préstamos con plan */
const P2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+P2(d.getMonth()+1)+'-'+P2(d.getDate());
const D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const today=()=>ymd(new Date()),addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return ymd(d)};
const atDay=(y,m,day)=>{const l=new Date(y,m+1,0).getDate();return ymd(new Date(y,m,Math.min(day,l),12))};
const diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const corta=s=>{const d=D(s);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)};
const cuando=s=>{const n=diff(today(),s);return n===0?'hoy':n===1?'mañana':n===-1?'ayer':n>1&&n<7?'el '+DIA[D(s).getDay()]+' '+D(s).getDate():'el '+corta(s)};
const fmt=n=>(n<0?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('es-CO').replace(/,/g,'.');
const isDebt=a=>a&&a.kind!=='cash';
const masMes=(d,k,day)=>{const x=D(d);return atDay(x.getFullYear(),x.getMonth()+k,day)};
const suma=(l,f)=>l.reduce((s,x)=>s+f(x),0);

/* ----- efecto en el saldo ----- */
const aplica=m=>m.balanceEffect!=='already_applied';
// Lo que el movimiento le hizo a la cuenta en la vida real, sin importar si ya estaba en el saldo
const efecto=(m,id)=>m.acc===id?(m.t==='i'?m.a:-m.a):m.t==='m'&&m.to===id?m.a:0;
const toca=(m,id)=>m.acc===id||(m.t==='m'&&m.to===id);
// Una compra vieja de la que se debe una parte suma a la deuda solo esa parte
const deudaDe=m=>m.debtPending!=null?m.debtPending:m.a;

/* ----- fechas de corte y pago ----- */
function corte(c,d){const x=D(d);const r=atDay(x.getFullYear(),x.getMonth(),c.cut);return r<d?masMes(d.slice(0,8)+'01',1,c.cut):r}
const quin=c=>c.freq==='quin'&&c.pay2>0;
function pagoTras(c,d,incl){const x=D(d),r=[];for(const k of[0,1])for(const day of quin(c)?[c.pay,c.pay2]:[c.pay])r.push(atDay(x.getFullYear(),x.getMonth()+k,day));return r.sort().find(p=>p>d||(incl&&p===d))}
// Tasa por periodo de pago. rt: 'ea' efectiva anual, 'mv' mensual
function tasa(c){const r=(c.rate||0)/100;if(!(r>0))return 0;const m=c.rt==='mv'?r:Math.pow(1+r,1/12)-1;return quin(c)?Math.pow(1+m,.5)-1:m}

/* ----- préstamos: tabla de amortización -----
   Cada cuota paga primero su interés (saldo x tasa del periodo) y el resto baja el capital.
   Los pagos llenan las cuotas de la más vieja a la más nueva. Los abonos extraordinarios van directo a capital. */
const conPlan=c=>c&&c.kind==='debt'&&c.pay>0&&c.openPay>0;
const cent=x=>Math.round(x*100),peso=x=>Math.round(x/100);
// Cuota fija que termina una deuda en n pagos
const cuotaFija=(b,i,n)=>n>0?(i?b*i/(1-Math.pow(1+i,-n)):b/n):0;
// Capital que queda según el plan después de k cuotas
function trasCuotas(cap,i,cuota,k){let B=cent(cap);const Q=cent(cuota);for(let j=0;j<k&&B>0;j++){const x=Math.round(B*i);B-=Math.min(Q,B+x)-x}return Math.max(0,B)/100}
function amortiza(c,movs,t=today()){const i=tasa(c),base=cent(c.open),reg=[],ext=[];
 for(const m of movs){if(!aplica(m))continue;if(m.t==='m'&&m.to===c.id||m.t==='i'&&m.acc===c.id)(m.xc?ext:reg).push(m);else if(m.acc===c.id)ext.push({...m,a:-m.a})}
 const f=(a,b)=>a.d<b.d?-1:a.d>b.d?1:0;ext.sort(f);reg.sort(f);let pool=cent(suma(reg,m=>m.a)),B=Math.max(0,base),Q=cent(c.openPay),p=c.next0||pagoTras(c,c.since,true),x=0,nunca=false;const cu=[],nPl=c.n?Math.max(1,c.n-(c.paid0||0)):0;
 const abona=m=>{const v=Math.min(B,cent(m.a));B-=v;m.v=v;if(m.xe==='cuota'&&m.a>0){const real=restan(B+v,i,Q),plan=nPl?nPl-cu.length:0,q=plan>0&&real>0?Math.min(plan,real):plan||real;if(q>0)Q=Math.ceil(cuotaFija(B,i,q)/100)*100}};
 for(let k=1;k<=1200;k++){while(x<ext.length&&ext[x].d<=p){ext[x]={...ext[x]};abona(ext[x++])}if(B<=0)break;
  const int=p<=c.since&&!c.cap0?0:Math.round(B*i);let v=Math.min(Q,B+int);if(v<=int&&B+int>Q){nunca=true;if(k>120)break}
  const ci=Math.min(int,v),cap=v-ci;cu.push({k:(c.paid0||0)+k,p,v,int:ci,cap,antes:B,queda:B-cap,pag:0});B-=cap;p=pagoTras(c,p)}
 while(x<ext.length){const m=ext[x]={...ext[x]};x++;const v=Math.min(B,cent(m.a));B-=v;m.v=v}
 for(const q of cu){q.pag=Math.min(q.v,pool);pool-=q.pag;q.est=q.pag>=q.v?'pagada':q.p<t?'vencida':'pendiente'}
 const pi=q=>Math.min(q.int,q.pag),capPag=suma(cu,q=>q.pag-pi(q)),capital=base-suma(ext,m=>m.a<0?cent(m.a):m.v)-capPag,caus=suma(cu.filter(q=>q.p<=t),q=>q.int-pi(q)),fut=suma(cu.filter(q=>q.p>t),q=>q.int-pi(q)),pd=cu.filter(q=>q.pag<q.v);
 return{saldo:peso(capital+caus-pool),capital:peso(capital),causado:peso(caus),futuro:peso(fut),total:peso(suma(pd,q=>q.v-q.pag)),cuotas:cu.map(q=>({...q,v:peso(q.v),int:peso(q.int),cap:peso(q.cap),queda:peso(q.queda),pag:peso(q.pag)})),
  restan:pd.length,hechas:(c.paid0||0)+cu.length-pd.length,cuota:peso(Q),fin:pd.length?pd[pd.length-1].p:null,prox:pd[0]?{p:pd[0].p,a:peso(pd[0].v-pd[0].pag)}:null,nunca,
  todas:cu.map(q=>({p:q.p,tot:peso(q.v),a:peso(q.v-q.pag),int:peso(q.int-pi(q)),fact:q.p<=t,it:[]})),bills:pd.map(q=>({p:q.p,a:peso(q.v-q.pag),int:peso(q.int-pi(q))}))}}
function restan(B,i,Q){let n=0;while(B>0&&n<1200){const x=Math.round(B*i);if(Q<=x)return 0;B-=Math.min(Q,B+x)-x;n++}return n}
// Qué pasaría con un abono extraordinario hoy
function simAbono(c,movs,a,xe){const x=amortiza(c,movs),y=amortiza(c,movs.concat({id:'sim',t:'m',a,d:today(),to:c.id,acc:'',xc:true,xe}));return{antes:x,luego:y,baja:x.capital-y.capital,ahorro:Math.max(0,x.futuro+x.causado-y.futuro-y.causado),menos:x.restan-y.restan}}

/* ----- tarjetas y deudas sin cuota fija -----
   Recorre los cortes en orden: cobra cada cuota con su interés y descuenta los abonos de lo más viejo a lo más nuevo.
   Compras a 1 cuota no pagan interés, salvo que se atrasen. */
function simula(c,movs,t=today()){if(conPlan(c))return amortiza(c,movs,t);const i=tasa(c);let sum=c.open;const mine=[];
 for(const m of movs){if(!aplica(m))continue;if(m.t==='m'&&m.to===c.id||m.t==='i'&&m.acc===c.id){sum-=m.a;mine.push([m.d,-m.a])}else if(m.acc===c.id){const v=deudaDe(m),pa=m.debtPending!=null,n=pa?m.debtQ:m.q;sum+=v;if(v>0)mine.push([pa?m.debtFrom||m.d:m.d,v,n>1?n:1,m.id])}}
 if(!c.pay)return{saldo:sum,bills:[],todas:[],lotes:[],pag:0};
 mine.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);const start=mine.length&&mine[0][0]<c.since?mine[0][0]:c.since,p0=pagoTras(c,c.since,true);
 const lots=[],bills=[];let cr=c.open<0?-c.open:0,op=Math.max(0,c.open),x=0,ints=0;const fijo=c.openPay>0&&c.openPay<c.open;
 const abona=a=>{for(const b of bills){const u=Math.min(a,b.a);b.a-=u;a-=u}cr+=a};
 let C=c.cut?masMes(corte(c,start),-1,c.cut):pagoTras(c,start,true);
 for(let k=0;k<900;k++){const p=c.cut?pagoTras(c,C):C,pre=C<=c.since,it=[];
  while(x<mine.length&&mine[x][0]<=C){const m=mine[x++];if(m[1]<0)abona(-m[1]);else lots.push({id:m[3],r:m[1],n:m[2],per:Math.floor(m[1]/m[2]),left:m[2],cu:[]})}
  let cap=0,int=0,libre=cr;const neto=r=>{const n=Math.max(0,r-libre);libre=Math.max(0,libre-r);return n};
  if(!pre&&i&&C<=t)for(const b of bills)if(b.p<C)int+=b.a*i;
  if(op>0&&p>=p0){if(!fijo){cap+=op;it.push({id:null,k:1,n:1,cap:op,int:0});op=0}else{const n=pre?0:Math.round(neto(op)*i),q=op+n<=c.openPay?op:Math.max(0,c.openPay-n);cap+=q;int+=n;op-=q;it.push({id:null,k:0,n:0,cap:q,int:n})}}
  for(const l of lots){if(!l.left)continue;let li=0;if(l.n>1&&!pre)li=neto(l.r)*i;int+=li;const q=l.left===1?l.r:l.per;cap+=q;l.r-=q;l.left--;const e={id:l.id,k:l.n-l.left,n:l.n,cap:q,int:Math.round(li),p,C};it.push(e);l.cu.push(e)}
  int=Math.round(int);if(C<=t)ints+=int;const a=cap+int,u=Math.min(cr,a);cr-=u;if(a>0)bills.push({p,C,tot:a,a:a-u,int,fact:C<=t,it});
  if(C>t&&x>=mine.length&&op<=0&&lots.every(l=>!l.left))break;
  C=c.cut?masMes(C,1,c.cut):pagoTras(c,C)}
 const by={};for(const b of bills){const o=by[b.p]=by[b.p]||{p:b.p,C:b.C,tot:0,a:0,int:0,fact:b.fact,it:[]};o.tot+=b.tot;o.a+=b.a;o.int+=Math.min(b.int,b.a);o.it.push(...b.it)}
 const todas=Object.keys(by).sort().map(k=>by[k]);for(const l of lots)for(const e of l.cu){const b=by[e.p];e.est=b.a<=0?'pagada':e.p<t?'vencida':e.C<=t?'por pagar':'pendiente'}
 return{saldo:sum+ints,bills:todas.filter(b=>b.a>0).map(({p,a,int})=>({p,a,int})),todas,lotes:lots}}
// Si el banco ya confirmó el extracto, ese valor manda sobre la estimación
function conExtracto(c,movs,s){const e=c.ext;if(!e||!e.p||c.kind!=='card')return s.bills;const pg=suma(movs.filter(m=>aplica(m)&&m.d>e.C&&(m.t==='m'&&m.to===c.id||m.t==='i'&&m.acc===c.id)),m=>m.a),a=Math.max(0,e.total-pg);let v=false;const r=s.bills.map(b=>b.p===e.p?(v=true,{...b,a,int:Math.min(b.int,a),ok:true}):b);if(!v&&a>0&&e.p>=addD(today(),-60))r.push({p:e.p,a,int:0,ok:true});return r.filter(b=>b.a>0).sort((x,y)=>x.p<y.p?-1:1)}
const cuotas=(c,movs)=>conExtracto(c,movs,simula(c,movs));
function saldo(acc,movs,t){if(isDebt(acc))return simula(acc,movs,t).saldo;let s=acc.open;for(const m of movs)if(aplica(m))s+=efecto(m,acc.id);return s}
// Qué parte es capital, qué interés ya se causó y cuál es futuro (todavía no se debe)
function partesDeuda(c,movs){const s=simula(c,movs);if(conPlan(c))return{saldo:s.saldo,capital:s.capital,causado:s.causado,futuro:s.futuro,total:s.total};const caus=suma(s.todas.filter(b=>b.fact),b=>b.int),fut=suma(s.todas.filter(b=>!b.fact),b=>b.int),v=Math.max(0,s.saldo);return{saldo:v,capital:Math.max(0,v-caus),causado:caus,futuro:fut,total:c.pay?suma(s.todas,b=>b.a):v}}
// Saldo inicial necesario para que el saldo de hoy sea el que confirmó la persona
function ajusta(c,movs,now){let o=now;for(let k=0;k<40;k++){const e=now-saldo({...c,open:o},movs);if(!e)break;o+=e}return o}
// Saldo de una cuenta en una fecha pasada. Se camina hacia atrás desde el saldo confirmado de hoy:
// un gasto "ya descontado" sí salió ese día, así que antes de él había más plata. Así cuadra siempre con el saldo actual.
const desdeCuando=(a,movs)=>movs.reduce((d,m)=>toca(m,a.id)&&m.d<d?m.d:d,a.since||today());
function saldoEn(a,movs,d){let s=saldo(a,movs);for(const m of movs)if(m.d>d)s-=efecto(m,a.id);return s}
// Compra a cuotas: primera cuota (la más alta), última e interés total
const estima=(a,n,i)=>n>1&&i?{una:Math.round(a/n+a*i),ult:Math.round(a/n*(1+i)),int:Math.round(a*i*(n+1)/2)}:{una:Math.round(a/n),ult:Math.round(a/n),int:0};
function plazo(a,m,i){let n=0,int=0;while(a>0&&n<600){const x=a*i;if(m<=x)return{n:0,x:Math.round(x)};int+=x;a=a+x-m;n++}return{n,int:Math.round(int)}}

/* ----- pagos e ingresos fijos -----
   Cada vencimiento se identifica con fijo+fecha. Está pagado si existe un movimiento con ese par: una sola escritura. */
function sig(f,d){const x=D(d),y=x.getFullYear(),m=x.getMonth();
 if(f.freq==='sem')return addD(d,7);if(f.freq==='anio')return atDay(y+1,m,f.day);
 if(f.freq==='quin'){if(f.d1&&f.d2)return[0,1].flatMap(k=>[f.d1,f.d2].map(q=>atDay(y,m+k,q))).sort().find(q=>q>d);const a=(Math.min(f.day,30)-1)%15+1;return x.getDate()<=a?atDay(y,m,a+15):atDay(y,m+1,a)}
 return atDay(y,m+1,f.day)}
const llaveF=(id,d)=>id+'|'+d,idPago=(id,d)=>'p'+id+d.replace(/-/g,'');
const pagados=movs=>{const r={};for(const m of movs)if(m.fx&&m.fd)r[llaveF(m.fx,m.fd)]=m;return r};
function vencimientos(f,hasta,pag,t=today()){const r=[];let d=f.next;for(let i=0;d<=hasta&&i<800;i++){const m=pag[llaveF(f.id,d)];r.push({d,m,est:m?'pagado':(f.skip||[]).includes(d)?'cancelado':d<t?'vencido':'pendiente'});if(f.freq==='una')break;d=sig(f,d)}return r}
const porVencer=(f,hasta,pag)=>vencimientos(f,hasta,pag).filter(v=>v.est==='pendiente'||v.est==='vencido');
function proximo(f,pag){let d=f.next;for(let i=0;i<800;i++){if(!pag[llaveF(f.id,d)]&&!(f.skip||[]).includes(d))return d;if(f.freq==='una')return null;d=sig(f,d)}return d}
const alMes=f=>f.a*({mes:1,quin:2,sem:52/12,anio:1/12}[f.freq]||0);

/* ----- proyección ----- */
function proyeccion(accs,fixes,movs,until,conIng){const t=today(),ev=[],virt=[],by=Object.fromEntries(accs.map(a=>[a.id,a])),pag=pagados(movs);
 for(const f of fixes)for(const{d}of porVencer(f,until,pag)){const card=isDebt(by[f.acc]);if(card&&f.t==='g')virt.push({t:'g',a:f.a,d:d<t?t:d,acc:f.acc,q:1});
  if(f.t==='i'&&!conIng)continue;ev.push({k:'fix',id:f.id,name:f.name,cat:f.cat,t:f.t,d,a:f.a,x:f.t==='i'?f.a:card?0:-f.a,en:card?by[f.acc].name:''})}
 for(const c of accs)if(isDebt(c))for(const q of cuotas(c,movs.concat(virt)))if(q.p<=until)ev.push({k:'due',id:c.id,name:c.name,t:'p',d:q.p,a:q.a,x:-q.a,int:q.int,ok:q.ok});
 ev.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:b.x-a.x);
 const disp=suma(accs.filter(a=>!isDebt(a)),a=>saldo(a,movs));let s=disp,min=disp,minD=t;const pts=[[t,disp]];
 for(const e of ev){s+=e.x;const d=e.d<t?t:e.d;if(e.x)pts.push([d,s]);if(s<min){min=s;minD=d}}
 return{ev,disp,fin:s,min,minD,pts}}
// Disponible, comprometido y libre hasta una fecha. Cada peso se resta una sola vez.
function libre(accs,fixes,movs,goals,until){const p=proyeccion(accs,fixes,movs,until,false),pagos=suma(p.ev,e=>e.x<0?-e.x:0),reservas=suma(goals.filter(g=>g.res),g=>g.saved||0);return{disp:p.disp,pagos,reservas,comp:pagos+reservas,libre:p.disp-pagos-reservas,ev:p.ev.filter(e=>e.x<0)}}
// Calendario: todo lo programado entre dos fechas, con su estado
function eventos(accs,fixes,movs,a,b){const t=today(),r=[],by=Object.fromEntries(accs.map(x=>[x.id,x])),pag=pagados(movs),vis=new Set();
 for(const f of fixes)for(const v of vencimientos(f,b,pag)){vis.add(llaveF(f.id,v.d));if(v.d>=a)r.push({k:'fix',id:f.id,name:f.name,cat:f.cat,t:f.t,d:v.d,a:v.m?v.m.a:f.a,est:v.est,mov:v.m&&v.m.id,en:isDebt(by[f.acc])?by[f.acc].name:''})}
 for(const k in pag){const m=pag[k];if(!vis.has(k)&&m.fd>=a&&m.fd<=b)r.push({k:'fix',id:m.fx,name:m.n||'Pago fijo',cat:m.cat,t:m.t,d:m.fd,a:m.a,est:'pagado',mov:m.id,en:''})}
 for(const c of accs)if(isDebt(c)){const s=simula(c,movs),ok=Object.fromEntries(conExtracto(c,movs,s).map(q=>[q.p,q]));for(const q of s.todas)if(q.p>=a&&q.p<=b){const w=ok[q.p],pd=w?w.a:0;r.push({k:'due',id:c.id,name:c.name,t:'p',d:q.p,a:pd||q.tot,est:!pd?'pagado':q.p<t?'vencido':'pendiente',int:w?w.int:0,ok:w&&w.ok})}}
 return r.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0)}

/* ----- consultas ----- */
function periodo(per,d1,d2){const t=today(),x=D(t),y=x.getFullYear(),m=x.getMonth();if(per==='hoy')return[t,t];if(per==='sem'){const a=addD(t,-((x.getDay()+6)%7));return[a,addD(a,6)]}if(per==='mes')return[atDay(y,m,1),atDay(y,m,31)];if(per==='anio')return[y+'-01-01',y+'-12-31'];if(per==='x')return[d1||atDay(y,m,1),d2||t].sort();return['0000-01-01','9999-12-31']}
const plano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Movimientos de una cuenta y nada más. tipo: todo|i|g|tr|pago|ya
function filtraCuenta(movs,id,f,esDeuda,nombre=()=>''){const[a,b]=periodo(f.per,f.d1,f.d2),q=plano((f.q||'').trim()),nq=q.replace(/[.$\s]/g,'');
 return movs.filter(m=>{if(!toca(m,id)||m.d<a||m.d>b)return false;const pago=m.t==='m'&&(esDeuda(m.to)||esDeuda(m.acc));
  if(f.tipo==='i'&&m.t!=='i'||f.tipo==='g'&&m.t!=='g'||f.tipo==='tr'&&(m.t!=='m'||pago)||f.tipo==='pago'&&!pago||f.tipo==='ya'&&aplica(m))return false;if(f.cat&&m.cat!==f.cat)return false;
  return!q||plano([m.n,nombre(m)].join(' ')).includes(q)||(/^\d+$/.test(nq)&&String(m.a).includes(nq))})}
function resumenCuenta(l,id){const r={i:0,g:0,ent:0,sal:0,ya:0};for(const m of l){if(m.t==='i')r.i+=m.a;else if(m.t==='g')r.g+=m.a;else if(m.to===id)r.ent+=m.a;else r.sal+=m.a;if(!aplica(m))r.ya+=m.a}r.bal=r.i+r.ent-r.g-r.sal;return r}
// Consumo: lo que se gastó de verdad. Salida: la plata que salió de las cuentas. Pagar una tarjeta es salida, no consumo.
function consumoYSalida(movs,a,b,esDeuda){let con=0,sal=0,ya=0;for(const m of movs){if(m.d<a||m.d>b)continue;if(m.t==='g'){con+=m.a;if(!aplica(m))ya+=m.a;if(!esDeuda(m.acc))sal+=m.a}else if(m.t==='m'&&esDeuda(m.to)&&!esDeuda(m.acc))sal+=m.a}return{con,sal,ya}}
const usoTope=(c,movs,ym)=>{const v=suma(movs.filter(m=>m.t==='g'&&m.acc===c.id&&m.d.startsWith(ym)),m=>m.a),p=c.tope?v/c.tope*100:0;return{v,p,al:p>=100?100:p>=90?90:p>=70?70:0}};
