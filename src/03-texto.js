/* ---------- entender lo que la persona escribe o pega ---------- */
const CLAVES={mercado:'mercado|supermercado|exito|d1|ara|jumbo|carulla|olimpica|fruver|tienda|panaderia|pan',comida:'almuerzo|cena|desayuno|comida|restaurante|cafe|domicilio|hamburguesa|pizza|sushi|helado|onces|snack|corrientazo|brunch',transporte:'uber|taxi|didi|bus|transmilenio|gasolina|parqueadero|peaje|indrive|cabify|metro|pasaje',casa:'arriendo|administracion|mueble|ferreteria|aseo|hogar|cortinas',servicios:'luz|agua|gas|internet|celular|energia|plan de datos|claro|movistar|tigo|recibo',salud:'medico|medicina|farmacia|drogueria|cita|eps|odontologo|terapia|gimnasio|gym|examen',gatos:'gato|gatos|gatitos|milo|dorito|arena|veterinari[oa]|concentrado|purina|churu',ropa:'ropa|zapatos|unas|pelo|peluqueria|maquillaje|skincare|zara|shein|crema',ocio:'cine|bar|fiesta|concierto|cerveza|rumba|juego|salida|entradas|libro',subs:'netflix|spotify|disney|hbo|youtube|icloud|canva|prime|suscripcion|claude',viajes:'viaje|vuelo|hotel|tiquete|tiquetes|airbnb|maleta',estudio:'curso|universidad|colegio|clase|matricula|cuaderno',regalos:'regalo|cumpleanos|detalle|flores|donacion'};
const NUM={un:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,quince:15};
// "hace dos semanas", "el lunes", "el 12 de diciembre", "ayer": devuelve la fecha y la quita del texto
function fechaTexto(cut){let m;const t=today(),x=D(t);
 if(m=cut(/\bhace\s+(\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince)\s+(dia|semana|mes|ano)(?:e?s)?\b/)){const n=NUM[m[1]]||+m[1];return m[2]==='dia'?addD(t,-n):m[2]==='semana'?addD(t,-7*n):m[2]==='mes'?masMes(t,-n,x.getDate()):masMes(t,-12*n,x.getDate())}
 if(m=cut(/\b(?:el\s+)?(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)(?:\s+(?:de|del)\s+(20\d\d))?\b/)){const mo=MES.indexOf(m[2]);let y=+m[3]||x.getFullYear(),d=atDay(y,mo,+m[1]);if(!m[3]&&d>t)d=atDay(y-1,mo,+m[1]);return d}
 if(m=cut(/\bel\s+(?:pasado\s+)?(lunes|martes|miercoles|jueves|viernes|sabado|domingo)(?:\s+pasado)?\b/)){const w=['domingo','lunes','martes','miercoles','jueves','viernes','sabado'].indexOf(m[1]);return addD(t,-(((x.getDay()-w+7)%7)||7))}
 if(m=cut(/\bel\s+(?:dia\s+)?(\d{1,2})\b(?!\s*(?:mil|k|millon|[.,]\d))/)){if(+m[1]>=1&&+m[1]<=31){const d=masMes(t.slice(0,8)+'01',0,+m[1]);return d<=t?d:masMes(t.slice(0,8)+'01',-1,+m[1])}}
 if(cut(/\bla semana pasada\b/))return addD(t,-7);if(cut(/\bel mes pasado\b/))return masMes(t,-1,x.getDate());
 if(cut(/\b(anteayer|antier)\b/))return addD(t,-2);if(cut(/\bayer\b/))return addD(t,-1);cut(/\bhoy\b/);return null}
const YA=/[,;]?\s*(?:\by\s+|\bpero\s+|\bque\s+)?(?:\b(?:ese dinero|esa plata|eso)\s+)?\bya\s+(?:me\s+|se\s+)?(?:lo\s+|la\s+|los\s+)?(?:estaban?|esta|habia|fue|fueron|tenia|esta?|salio)?\s*(?:descontad[oa]s?|descontaron|desconte|descontaron|restad[oa]s?|sumad[oa]s?|incluid[oa]s?|contad[oa]s?)\b|\bhistoric[oa]\b/;
function leer(txt,accs,movs,last){let s=' '+plano(txt)+' ',o=txt.normalize('NFC');const r={t:'g',a:0,d:today(),q:1,n:'',cat:'otros',acc:null,to:null,be:'apply'};
 const cut=re=>{const m=re.exec(plano(o));if(m)o=o.slice(0,m.index)+' '+o.slice(m.index+m[0].length);return m};
 let m;if(cut(YA))r.be='already_applied';const fe=fechaTexto(cut);if(fe)r.d=fe;
 if(m=cut(/(?:\b(?:a|en)\s+)?\b(\d{1,2})\s+cuotas?\b/))r.q=Math.max(1,+m[1]);
 const AM=/\$?\s*(\d[\d.,]*)\s*(millones|millon|mill|mil|k|m)?(?![\w])(?:\s+pesos)?/g,val=m=>{const x=m[1].replace(/[.,]+$/,''),u=m[2];if(!u)return +x.replace(/[.,]/g,'');const y=/^\d{1,3}([.,]\d{3})+$/.test(x)&&(u==='mil'||u==='k')?+x.replace(/[.,]/g,''):parseFloat(x.replace(',','.'));return Math.round(y*(u==='mil'||u==='k'?1e3:1e6))};
 const am=[...plano(o).matchAll(AM)].map(m=>[val(m),m]).sort((a,b)=>b[0]-a[0])[0];if(am){r.a=am[0];o=o.slice(0,am[1].index)+' '+o.slice(am[1].index+am[1][0].length)}
 const hit=(l)=>{let b=null,bl=0;for(const a of l)for(const w of plano(a.name+' '+(a.bank||'')).split(/[^a-z0-9]+/))if(w.length>3&&!/^(cuenta|ahorros|tarjeta|credito|debito|banco)$/.test(w)&&w.length>bl&&new RegExp('\\b'+w+'\\b').test(s)){b=a;bl=w.length}return b};
 const cash=accs.filter(a=>!isDebt(a)),deb=accs.filter(isDebt);
 if(/\b(sueldo|salario|nomina|quincena|me pag(o|aron)|me consignaron|me transfirieron|recibi|ingreso|ingresos|vendi|venta|freelance|prima|cesantias|reembolso|me dieron)\b/.test(s)){r.t='i';r.cat=/sueldo|salario|nomina|quincena|prima|cesantias/.test(s)?'sueldo':/freelance|proyecto/.test(s)?'freelance':/vend|venta/.test(s)?'venta':'otrosi'}
 const d=hit(deb);
 if(r.t==='g'&&d&&/\b(pago|pague|abono|abone|pagar)\b/.test(s)&&!/\b(con|en) (la |el |mi )?(tarjeta )?/.test(s.slice(s.search(/pag|abon/)).split(plano(d.name).split(' ')[0])[0]+' ')){r.t='m';r.to=d.id;r.cat=null;r.acc=(hit(cash)||cash.find(a=>a.id===last)||cash[0]||{}).id}
 else{const a=hit(r.t==='i'?cash:accs)||(/\btarjeta\b/.test(s)&&r.t==='g'&&deb.find(x=>x.kind==='card'))||(/\befectivo\b/.test(s)&&cash.find(x=>/efectivo/i.test(x.name)))||(r.q>1&&deb.find(x=>x.kind==='card'))||(r.t==='i'?cash:accs).find(x=>x.id===last)||cash[0]||accs[0];r.acc=a&&a.id;
  if(a){const n=plano(a.name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');cut(new RegExp('\\b(?:con|en|de|desde)\\s+(?:la\\s+|el\\s+|mi\\s+)*(?:tarjeta\\s+)?(?:'+n+'|'+n.split(' ').filter(w=>w.length>3).join('|')+'|tarjeta|efectivo)\\b'))}}
 cut(/^\s*(?:gaste|compre|pague|anota|registra|recibi|me pagaron|me consignaron)\b(?:\s+(?:en|por|un|una|unos|unas|mi|el|la|los|las))?\b/);cut(/^\s*(?:mi|el|la|en|de|por)\b/);
 r.n=o.replace(/\s+/g,' ').replace(/[\s,;.]+$/,'').trim().replace(/\s+(con|en|de|por|a|la|el)$/i,'');r.n=r.n.charAt(0).toUpperCase()+r.n.slice(1);
 if(r.t==='g'){const k=plano(r.n),pr=k&&[...movs].reverse().find(x=>x.t==='g'&&plano(x.n||'')===k);if(pr)r.cat=pr.cat;else for(const c in CLAVES)if(new RegExp('\\b('+CLAVES[c]+')s?\\b').test(s)){r.cat=c;break}}
 if(r.t==='m')r.n='';r.duda=r.be==='apply'&&diff(r.d,today())>2;return r}


/* ----- mensajes de bancos colombianos -----
   Se usa el texto una vez y se descarta: solo queda el valor, el comercio, la fecha y la cuenta. */
const BANCOS=[['Bancolombia',/bancolombia/],['Nequi',/nequi/],['Daviplata',/daviplata/],['Davivienda',/davivienda/],['BBVA',/bbva/],['Banco de Bogotá',/banco de bogota/],['Scotiabank Colpatria',/colpatria|scotiabank/],['RappiCard',/rappi\s?card|rappipay/],['Falabella',/falabella/],['Itaú',/itau/],['AV Villas',/av villas/],['Banco de Occidente',/banco de occidente/],['Banco Popular',/banco popular/],['Caja Social',/caja social/],['Nu',/\bnu\b/],['Lulo',/lulo/]];
// "35.000", "35,000", "35.000,00" y "35,000.00" son treinta y cinco mil
function plata(s){s=String(s).replace(/[^\d.,]/g,'').replace(/[.,]+$/,'');const p=s.lastIndexOf('.'),q=s.lastIndexOf(',');if(p>=0&&q>=0)s=(p>q?s.replace(/,/g,''):s.replace(/\./g,'').replace(',','.'));else if(p>=0||q>=0)s=/^\d{1,3}([.,]\d{3})+$/.test(s)?s.replace(/[.,]/g,''):s.replace(',','.');return Math.round(parseFloat(s))||0}
function leeBanco(txt,accs){const o=String(txt).normalize('NFC').replace(/\s+/g,' ').trim(),s=plano(o);
 if(/\b(codigo|clave dinamica|token|otp)\b/.test(s)&&!/\b(compra|compraste|retir|transfer|pag)/.test(s))return{no:'clave'};
 if(/\b(rechazad[ao]|declinad[ao]|no (fue )?exitos[ao]|no aprobad[ao]|fallid[ao])\b/.test(s))return{no:'rechazada'};
 const mv=/(?:\$|\bcop|\bpor|\bde)\s*\$?\s*(\d[\d.,]*\d|\d)/.exec(s)||[],a=plata(mv[1]||'');if(!a||a<50)return{no:'valor'};
 const b=BANCOS.find(x=>x[1].test(s)),l4=(/(?:\*+|terminad[ao] en|finalizad[ao] en|producto|cuenta|tarjeta)\s*\*{0,4}\s*(\d{4})\b/.exec(s)||[])[1]||'',cred=/t\.? ?cred|credito|\btc\b/.test(s),deb=/t\.? ?deb|debito|ahorros|cta/.test(s);
 const avance=/\bavance\b/.test(s),ret=/\bretir/.test(s),ent=/\b(recibiste|recibio|te enviaron|te transfirio|consignacion|consignaron|abono de nomina|pago de nomina|nomina|abonaron|ingreso a tu|te llego)\b/.test(s)&&!/\b(enviaste|compraste|pagaste)\b/.test(s),pagT=/\bpag(o|aste)\b.*\b(tarjeta|t\.? ?cred|tc)\b/.test(s)&&!/\bcompra/.test(s)&&!/\bcon (tu |la )?(tarjeta|t\.)/.test(s);
 let m=/\b(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})\b/.exec(s),d=null;if(m){const y=+m[3]<100?2000+ +m[3]:+m[3];if(+m[2]<=12&&+m[1]<=31)d=atDay(y,+m[2]-1,+m[1])}else if(m=/\b(20\d\d)[/-](\d\d)[/-](\d\d)\b/.exec(s))d=atDay(+m[1],+m[2]-1,+m[3]);if(d&&d>today())d=null;
 const cm=/\b(?:en|a|de)\s+([a-z0-9&*.' -]{3,40}?)(?=\s+(?:con|desde|el|por|a las|tarjeta|cuenta|producto|en tu|a tu|fecha|hora)\b|[,;]|\. |\.$|$)/g;let n='',q;const lista=[];while(q=cm.exec(s)){const x=o.slice(q.index+q[0].length-q[1].length,q.index+q[0].length).trim();if(!/^(tu|su|la|el|una|cop|pesos|\$|\d+$|compra|bancolombia|nequi|\d[\d.,]*)/i.test(x))lista.push(x)}n=(lista[0]||'').replace(/\s+a\s+\d+\s+cuotas.*$/i,'').replace(/\s*\*?\d{4,}$/,'').replace(/[ .]+$/,'');
 const cu=/\ba?\s*(\d{1,2})\s+cuotas\b/.exec(s),usa=accs.filter(x=>x.kind!=='debt'),nom=x=>plano(x.name+' '+(x.bank||''));let acc=l4&&usa.find(x=>x.l4===l4),por=acc?'digitos':'';
 if(!acc&&b){const c=usa.filter(x=>b[1].test(nom(x))),k=c.filter(x=>cred?x.kind==='card':deb||ent||ret?x.kind==='cash':true);acc=(k.length===1?k:c.length===1?c:[])[0];if(acc)por='banco'}
 const ef=accs.find(x=>x.kind==='cash'&&/efectivo/.test(plano(x.name))),r={a,d:d||today(),sinF:!d,banco:b?b[0]:'',l4,acc:acc?acc.id:null,por,n:n?n.charAt(0).toUpperCase()+n.slice(1).toLowerCase():'',q:cu&&acc&&acc.kind==='card'?+cu[1]:1,be:'apply'};
 if(ent)return{...r,t:'i',cat:/nomina/.test(s)?'sueldo':'otrosi',n:r.n||(/nomina/.test(s)?'Nómina':'Transferencia recibida')};
 if((ret||avance)&&ef&&acc&&ef.id!==acc.id)return{...r,t:'m',to:ef.id,n:avance?'Avance':'Retiro'};
 if(pagT){const t=accs.filter(x=>x.kind==='card'),c=t.find(x=>l4&&x.l4===l4)||(t.length===1?t[0]:null);return{...r,t:'m',pago:1,acc:acc&&acc.kind==='cash'?acc.id:null,to:c?c.id:null,n:''}}
 let cat='otros';for(const c in CLAVES)if(new RegExp('\\b('+CLAVES[c]+')s?\\b').test(plano(r.n))){cat=c;break}
 return{...r,t:'g',cat,n:r.n||(ret?'Retiro':/transfer|enviaste/.test(s)?'Transferencia':'Compra')}}
const separaMensajes=t=>{const p=String(t).split(/\n\s*\n|\r\n\s*\r\n|\n(?=\s*(?:bancolombia|nequi|davivienda|daviplata|bbva|rappi|nu|scotiabank)\b)/i).map(x=>x.trim()).filter(Boolean);return p};
