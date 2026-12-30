/* ---------- fechas y dinero ---------- */
const P2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+P2(d.getMonth()+1)+'-'+P2(d.getDate());
const D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const today=()=>ymd(new Date()),addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return ymd(d)};
const atDay=(y,m,day)=>{const l=new Date(y,m+1,0).getDate();return ymd(new Date(y,m,Math.min(day,l),12))};
const diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const corta=s=>{const d=D(s);return d.getDate()+' '+MES[d.getMonth()].slice(0,3)};
const cuando=s=>{const n=diff(today(),s);return n===0?'hoy':n===1?'mañana':n===-1?'ayer':n>1&&n<7?'el '+DIA[D(s).getDay()]+' '+D(s).getDate():'el '+corta(s)};
const fmt=n=>(n<0?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('es-CO').replace(/,/g,'.');

/* ---------- cálculos: funciones puras ---------- */
// mov: {id,t:'g'|'i'|'m',a,d,acc,to,cat,n,q,u}   cuenta: {id,kind:'cash'|'card'|'debt',open,openPay,since,cut,pay,limit,rate,rt,freq,pay2}
const isDebt=a=>a&&a.kind!=='cash';
const masMes=(d,k,day)=>{const x=D(d);return atDay(x.getFullYear(),x.getMonth()+k,day)};
function corte(c,d){const x=D(d);const r=atDay(x.getFullYear(),x.getMonth(),c.cut);return r<d?masMes(d.slice(0,8)+'01',1,c.cut):r}
// Siguiente fecha de pago. Una deuda quincenal tiene dos días de pago (pay y pay2)
const quin=c=>c.freq==='quin'&&c.pay2>0;
function pagoTras(c,d,incl){const x=D(d),r=[];for(const k of[0,1])for(const day of quin(c)?[c.pay,c.pay2]:[c.pay])r.push(atDay(x.getFullYear(),x.getMonth()+k,day));return r.sort().find(p=>p>d||(incl&&p===d))}
// Tasa por periodo de pago. rt: 'ea' efectiva anual, 'mv' mensual
function tasa(c){const r=(c.rate||0)/100;if(!(r>0))return 0;const m=c.rt==='mv'?r:Math.pow(1+r,1/12)-1;return quin(c)?Math.pow(1+m,.5)-1:m}
// Recorre los cortes en orden: cobra cada cuota con su interés y descuenta los abonos de lo más viejo a lo más nuevo.
// Compras a 1 cuota no pagan interés, salvo que se atrasen. La cuota de la deuda inicial (openPay) ya incluye el interés.
function simula(c,movs){const t=today(),i=tasa(c);let sum=c.open;const mine=[];
 for(const m of movs){if(m.t==='m'&&m.to===c.id||m.t==='i'&&m.acc===c.id){sum-=m.a;mine.push([m.d,-m.a])}else if(m.acc===c.id){sum+=m.a;mine.push([m.d,m.a,m.q>1?m.q:1])}}
 if(!c.pay)return{saldo:sum,bills:[]};
 mine.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);const start=mine.length&&mine[0][0]<c.since?mine[0][0]:c.since,p0=pagoTras(c,c.since,true);
 const lots=[],bills=[];let cr=c.open<0?-c.open:0,op=Math.max(0,c.open),x=0,ints=0;const fijo=c.openPay>0&&c.openPay<c.open;
 const abona=a=>{for(const b of bills){const u=Math.min(a,b.a);b.a-=u;a-=u}cr+=a};
 let C=c.cut?masMes(corte(c,start),-1,c.cut):pagoTras(c,start,true);
 for(let k=0;k<900;k++){const p=c.cut?pagoTras(c,C):C,pre=C<=c.since;
  while(x<mine.length&&mine[x][0]<=C){const m=mine[x++];if(m[1]<0)abona(-m[1]);else lots.push({r:m[1],n:m[2],per:Math.floor(m[1]/m[2]),left:m[2]})}
  let cap=0,int=0,libre=cr;const base=r=>{const n=Math.max(0,r-libre);libre=Math.max(0,libre-r);return n};
  if(!pre&&i&&C<=t)for(const b of bills)if(b.p<C)int+=b.a*i;
  if(op>0&&p>=p0){if(!fijo){cap+=op;op=0}else{const n=pre?0:Math.round(base(op)*i),q=op+n<=c.openPay?op:Math.max(0,c.openPay-n);cap+=q;int+=n;op-=q}}
  for(const l of lots){if(!l.left)continue;if(l.n>1&&!pre)int+=base(l.r)*i;const q=l.left===1?l.r:l.per;cap+=q;l.r-=q;l.left--}
  int=Math.round(int);if(C<=t)ints+=int;const a=cap+int,u=Math.min(cr,a);cr-=u;if(a>0)bills.push({p,a:a-u,int});
  if(C>t&&x>=mine.length&&op<=0&&lots.every(l=>!l.left))break;
  C=c.cut?masMes(C,1,c.cut):pagoTras(c,C)}
 const by={};for(const b of bills)if(b.a>0){const o=by[b.p]=by[b.p]||{p:b.p,a:0,int:0};o.a+=b.a;o.int+=Math.min(b.int,b.a)}
 return{saldo:sum+ints,bills:Object.keys(by).sort().map(k=>by[k])}}
const cuotas=(c,movs)=>simula(c,movs).bills;
function saldo(acc,movs){if(isDebt(acc))return simula(acc,movs).saldo;let s=acc.open;for(const m of movs){if(m.acc===acc.id)s+=m.t==='i'?m.a:-m.a;if(m.t==='m'&&m.to===acc.id)s+=m.a}return s}
// Deuda inicial necesaria para que el saldo de hoy sea el que escribió la persona
function ajusta(c,movs,now){let o=now;for(let k=0;k<30;k++){const e=now-saldo({...c,open:o},movs);if(!e)break;o+=e}return o}
// Compra a cuotas: primera cuota (la más alta) e interés total
const estima=(a,n,i)=>n>1&&i?{una:Math.round(a/n+a*i),ult:Math.round(a/n*(1+i)),int:Math.round(a*i*(n+1)/2)}:{una:Math.round(a/n),ult:Math.round(a/n),int:0};
// En cuántos pagos termina una deuda con cuota fija. 0: nunca
function plazo(a,m,i){let n=0,int=0;while(a>0&&n<600){const x=a*i;if(m<=x)return{n:0,x:Math.round(x)};int+=x;a=a+x-m;n++}return{n,int:Math.round(int)}}
function sig(f,d){const x=D(d),y=x.getFullYear(),m=x.getMonth();
 if(f.freq==='sem')return addD(d,7);if(f.freq==='anio')return atDay(y+1,m,f.day);
 if(f.freq==='quin'){const a=(Math.min(f.day,30)-1)%15+1;return x.getDate()<=a?atDay(y,m,a+15):atDay(y,m+1,a)}
 return atDay(y,m+1,f.day)}
function veces(f,until){const r=[];let d=f.next;for(let i=0;d<=until&&i<400;i++){r.push(d);if(f.freq==='una')break;d=sig(f,d)}return r}
// Todo lo que entra y sale hasta una fecha
function proyeccion(accs,fixes,movs,until,conIng){const t=today(),ev=[],virt=[],by=Object.fromEntries(accs.map(a=>[a.id,a]));
 for(const f of fixes)for(const d of veces(f,until)){const card=isDebt(by[f.acc]);if(card&&f.t==='g')virt.push({t:'g',a:f.a,d:d<t?t:d,acc:f.acc,q:1});
  if(f.t==='i'&&!conIng)continue;ev.push({k:'fix',id:f.id,name:f.name,cat:f.cat,t:f.t,d,a:f.a,x:f.t==='i'?f.a:card?0:-f.a,en:card?by[f.acc].name:''})}
 for(const c of accs)if(isDebt(c))for(const q of cuotas(c,movs.concat(virt)))if(q.p<=until)ev.push({k:'due',id:c.id,name:c.name,t:'p',d:q.p,a:q.a,x:-q.a,int:q.int});
 ev.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:b.x-a.x);
 const disp=accs.filter(a=>!isDebt(a)).reduce((s,a)=>s+saldo(a,movs),0);let s=disp,min=disp,minD=t;const pts=[[t,disp]];
 for(const e of ev){s+=e.x;const d=e.d<t?t:e.d;if(e.x){pts.push([d,s])}if(s<min){min=s;minD=d}}
 return{ev,disp,fin:s,min,minD,pts}}

/* ---------- entender lo que escribe ---------- */
const plano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const CLAVES={mercado:'mercado|supermercado|exito|d1|ara|jumbo|carulla|olimpica|fruver|tienda|panaderia|pan',comida:'almuerzo|cena|desayuno|comida|restaurante|cafe|domicilio|hamburguesa|pizza|sushi|helado|onces|snack|corrientazo|brunch',transporte:'uber|taxi|didi|bus|transmilenio|gasolina|parqueadero|peaje|indrive|cabify|metro|pasaje',casa:'arriendo|administracion|mueble|ferreteria|aseo|hogar|cortinas',servicios:'luz|agua|gas|internet|celular|energia|plan de datos|claro|movistar|tigo|recibo',salud:'medico|medicina|farmacia|drogueria|cita|eps|odontologo|terapia|gimnasio|gym|examen',gatos:'gato|gatos|gatitos|milo|dorito|arena|veterinari[oa]|concentrado|purina|churu',ropa:'ropa|zapatos|unas|pelo|peluqueria|maquillaje|skincare|zara|shein|crema',ocio:'cine|bar|fiesta|concierto|cerveza|rumba|juego|salida|entradas|libro',subs:'netflix|spotify|disney|hbo|youtube|icloud|canva|prime|suscripcion|claude',viajes:'viaje|vuelo|hotel|tiquete|tiquetes|airbnb|maleta',estudio:'curso|universidad|colegio|clase|matricula|cuaderno',regalos:'regalo|cumpleanos|detalle|flores|donacion'};
function leer(txt,accs,movs,last){let s=' '+plano(txt)+' ',o=txt.normalize('NFC');const r={t:'g',a:0,d:today(),q:1,n:'',cat:'otros',acc:null,to:null};
 const cut=re=>{const m=re.exec(plano(o));if(m)o=o.slice(0,m.index)+' '+o.slice(m.index+m[0].length);return m};
 let m;if(m=cut(/(?:\b(?:a|en)\s+)?\b(\d{1,2})\s+cuotas?\b/))r.q=Math.max(1,+m[1]);
 const AM=/\$?\s*(\d[\d.,]*)\s*(millones|millon|mill|mil|k|m)?(?![\w])(?:\s+pesos)?/g,val=m=>{const x=m[1].replace(/[.,]+$/,''),u=m[2];if(!u)return +x.replace(/[.,]/g,'');const y=/^\d{1,3}([.,]\d{3})+$/.test(x)&&(u==='mil'||u==='k')?+x.replace(/[.,]/g,''):parseFloat(x.replace(',','.'));return Math.round(y*(u==='mil'||u==='k'?1e3:1e6))};
 const am=[...plano(o).matchAll(AM)].map(m=>[val(m),m]).sort((a,b)=>b[0]-a[0])[0];if(am){r.a=am[0];o=o.slice(0,am[1].index)+' '+o.slice(am[1].index+am[1][0].length)}
 if(cut(/\b(anteayer|antier)\b/))r.d=addD(today(),-2);else if(cut(/\bayer\b/))r.d=addD(today(),-1);else cut(/\bhoy\b/);
 const hit=(l)=>{let b=null,bl=0;for(const a of l)for(const w of plano(a.name+' '+(a.bank||'')).split(/[^a-z0-9]+/))if(w.length>3&&!/^(cuenta|ahorros|tarjeta|credito|debito|banco)$/.test(w)&&w.length>bl&&new RegExp('\\b'+w+'\\b').test(s)){b=a;bl=w.length}return b};
 const cash=accs.filter(a=>!isDebt(a)),deb=accs.filter(isDebt);
 if(/\b(sueldo|salario|nomina|quincena|me pag(o|aron)|me consignaron|me transfirieron|recibi|ingreso|ingresos|vendi|venta|freelance|prima|cesantias|reembolso|me dieron)\b/.test(s)){r.t='i';r.cat=/sueldo|salario|nomina|quincena|prima|cesantias/.test(s)?'sueldo':/freelance|proyecto/.test(s)?'freelance':/vend|venta/.test(s)?'venta':'otrosi'}
 const d=hit(deb);
 if(r.t==='g'&&d&&/\b(pago|pague|abono|abone|pagar)\b/.test(s)&&!/\b(con|en) (la |el |mi )?(tarjeta )?/.test(s.slice(s.search(/pag|abon/)).split(plano(d.name).split(' ')[0])[0]+' ')){r.t='m';r.to=d.id;r.cat=null;r.acc=(hit(cash)||cash.find(a=>a.id===last)||cash[0]||{}).id}
 else{const a=hit(r.t==='i'?cash:accs)||(/\btarjeta\b/.test(s)&&r.t==='g'&&deb.find(x=>x.kind==='card'))||(/\befectivo\b/.test(s)&&cash.find(x=>/efectivo/i.test(x.name)))||(r.q>1&&deb.find(x=>x.kind==='card'))||(r.t==='i'?cash:accs).find(x=>x.id===last)||cash[0]||accs[0];r.acc=a&&a.id;
  if(a){const n=plano(a.name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');cut(new RegExp('\\b(?:con|en|de|desde)\\s+(?:la\\s+|el\\s+|mi\\s+)*(?:tarjeta\\s+)?(?:'+n+'|'+n.split(' ').filter(w=>w.length>3).join('|')+'|tarjeta|efectivo)\\b'))}}
 r.n=o.replace(/\s+/g,' ').trim().replace(/\s+(con|en|de|por|a|la|el)$/i,'');r.n=r.n.charAt(0).toUpperCase()+r.n.slice(1);
 if(r.t==='g'){const k=plano(r.n),pr=k&&[...movs].reverse().find(x=>x.t==='g'&&plano(x.n||'')===k);if(pr)r.cat=pr.cat;else for(const c in CLAVES)if(new RegExp('\\b('+CLAVES[c]+')s?\\b').test(s)){r.cat=c;break}}
 if(r.t==='m')r.n='';return r}
