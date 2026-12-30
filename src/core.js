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
// mov: {id,t:'g'|'i'|'m',a,d,acc,to,cat,n,q,u}   cuenta: {id,kind:'cash'|'card'|'debt',open,openPay,since,cut,pay,limit}
const isDebt=a=>a&&a.kind!=='cash';
function saldo(acc,movs){let s=0;for(const m of movs){if(m.acc===acc.id)s+=m.t==='i'?m.a:-m.a;if(m.t==='m'&&m.to===acc.id)s+=m.a}return isDebt(acc)?acc.open-s:acc.open+s}
function corte(c,d){const x=D(d);let r=atDay(x.getFullYear(),x.getMonth(),c.cut);return r<d?atDay(x.getFullYear(),x.getMonth()+1,c.cut):r}
function pagoTras(c,d,incl){const x=D(d);let r=atDay(x.getFullYear(),x.getMonth(),c.pay);return r<d||(r===d&&!incl)?atDay(x.getFullYear(),x.getMonth()+1,c.pay):r}
const masMes=(d,k,day)=>{const x=D(d);return atDay(x.getFullYear(),x.getMonth()+k,day)};
// Lo facturado por fecha de pago, menos lo abonado (se descuenta de lo más viejo a lo más nuevo)
function cuotas(c,movs){if(!c.pay)return[];const by={};const add=(p,a)=>by[p]=(by[p]||0)+a;let paid=0;
 if(c.open>0){const m=c.openPay>0?Math.min(c.openPay,c.open):c.open;const p0=pagoTras(c,c.since,true);let r=c.open;for(let k=0;r>0&&k<360;k++){const a=Math.min(m,r);add(masMes(p0,k,c.pay),a);r-=a}}else paid-=c.open;
 for(const m of movs){
  if(m.t==='m'&&m.to===c.id||m.t==='i'&&m.acc===c.id)paid+=m.a;
  else if(m.acc===c.id){const n=m.q>1?m.q:1,b=Math.floor(m.a/n),k0=c.cut?corte(c,m.d):m.d;for(let k=0;k<n;k++)add(pagoTras(c,c.cut?masMes(k0,k,c.cut):masMes(k0,k,D(k0).getDate())),k===n-1?m.a-b*(n-1):b)}}
 return Object.keys(by).sort().map(p=>{const u=Math.min(paid,by[p]);paid-=u;return{p,a:by[p]-u}}).filter(x=>x.a>0)}
function sig(f,d){const x=D(d),y=x.getFullYear(),m=x.getMonth();
 if(f.freq==='sem')return addD(d,7);if(f.freq==='anio')return atDay(y+1,m,f.day);
 if(f.freq==='quin'){const a=(Math.min(f.day,30)-1)%15+1;return x.getDate()<=a?atDay(y,m,a+15):atDay(y,m+1,a)}
 return atDay(y,m+1,f.day)}
function veces(f,until){const r=[];let d=f.next;for(let i=0;d<=until&&i<400;i++){r.push(d);if(f.freq==='una')break;d=sig(f,d)}return r}
// Todo lo que entra y sale hasta una fecha
function proyeccion(accs,fixes,movs,until,conIng){const t=today(),ev=[],virt=[],by=Object.fromEntries(accs.map(a=>[a.id,a]));
 for(const f of fixes)for(const d of veces(f,until)){const card=isDebt(by[f.acc]);if(card&&f.t==='g')virt.push({t:'g',a:f.a,d:d<t?t:d,acc:f.acc,q:1});
  if(f.t==='i'&&!conIng)continue;ev.push({k:'fix',id:f.id,name:f.name,cat:f.cat,t:f.t,d,a:f.a,x:f.t==='i'?f.a:card?0:-f.a,en:card?by[f.acc].name:''})}
 for(const c of accs)if(isDebt(c))for(const q of cuotas(c,movs.concat(virt)))if(q.p<=until)ev.push({k:'due',id:c.id,name:c.name,t:'p',d:q.p,a:q.a,x:-q.a});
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
