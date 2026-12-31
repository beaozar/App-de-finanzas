/* ---------- entrada: patita, usuario y clave ---------- */
let gate={v:'launch'},yo=null;
const profs=()=>Object.values(rootItems).filter(x=>x.k==='prof').sort((a,b)=>a.at-b.at);
const enc=s=>new TextEncoder().encode(s),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function huella(pin,salt){const k=await crypto.subtle.importKey('raw',enc(pin),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc(salt),iterations:200000},k,256))}
const nuevaSal=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const avatar=w=>cat(w||'milo','head');
function verGate(){const g=$('gate');g.hidden=!gate;$('app').inert=$('nav').inert=!!gate;document.body.style.overflow=gate?'hidden':'';if(!gate){g.innerHTML='';return}
 const v=gate.v,volver=t=>`<button class="link" data-g="volver">${t||'Volver'}</button>`;let h='';
 if(v==='launch')h=`<button class="icono" data-g="entrar" aria-label="Entrar a la app">${paw()}</button><h1>Milo y Dorito</h1><p class="mut">Toca la patita para entrar</p><div class="asoma">${cat('milo','peek')}${cat('dorito','peek')}</div>`;
 if(v==='espera')h=`${cat('milo','sleep').replace('<svg','<svg width="210"')}<h1>${mode==='err'?'No pude abrir tus datos':'Un momento'}</h1><p class="mut">${mode==='err'?'Revisa tu conexión, cierra la app y vuelve a abrirla.':mode==='slow'?'Está tardando más de lo normal. Sigo intentando.':'Milo y Dorito están abriendo la puerta.'}</p>`;
 if(v==='quien')h=`<h1>¿Quién entra?</h1><div class="quien">${profs().map(p=>`<button data-g="soy" data-id="${esc(p.id)}">${avatar(p.who)}<span class="ell" style="max-width:100%">${esc(p.name)}</span></button>`).join('')}<button class="mas" data-g="crear">${ic('plus')}Nuevo usuario</button></div>`;
 if(v==='crear')h=`${avatar(gate.who).replace('<svg','<svg width="120"')}<h1>${profs().length?'Nuevo usuario':'Crea tu usuario'}</h1>${!profs().length&&hayViejos()?'<p class="mut">Lo que ya anotaste quedará en este usuario.</p>':''}<div class="f"><label for="gname">¿Cómo te llamas?</label><input id="gname" maxlength="24" autocomplete="off" value="${esc(gate.name||'')}"></div><div class="seg">${[['milo','Milo'],['dorito','Dorito']].map(w=>`<button data-g="who" data-v="${w[0]}" ${press(gate.who===w[0])}>${w[1]}</button>`).join('')}</div><p class="err msg" id="gmsg" role="alert"></p><button class="btn" style="width:100%" data-g="sigue">Seguir</button>${profs().length?volver():''}`;
 if(v==='pin'){const p=gate.p;h=`${avatar(p?p.who:gate.who).replace('<svg','<svg width="96"')}<h1>${{entra:'Hola, '+esc(p?p.name:''),vieja:'Tu clave actual',nueva:'Elige tu clave',otra:'Repite tu clave'}[gate.paso]}</h1><p class="mut msg" id="gmsg" role="alert">${gate.msg||{entra:'Escribe tus 4 números para desbloquear',vieja:'Escríbela para poder cambiarla',nueva:'4 números que recuerdes',otra:'Para estar seguros'}[gate.paso]}</p><div class="dots" id="dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button class="x" data-g="volver">Volver</button><button data-n="0">0</button><button class="x" data-g="borra">Borrar</button></div>${gate.paso==='entra'?'<button class="link" data-g="olvido">Olvidé mi clave</button>':''}`}
 g.innerHTML='<div class="in">'+h+'</div>'}
const puntos=()=>{const d=$('dots');if(d)[...d.children].forEach((x,i)=>x.classList.toggle('on',i<gate.pin.length))};
const dice=m=>{const e=$('gmsg');if(e)e.textContent=m};
const hayViejos=()=>Object.values(rootItems).some(x=>x.k==='acc'||x.k==='fix'||x.k==='goal');
function irA(v,x={}){gate={v,...x};verGate();if(v==='crear')$('gname').focus()}
// Decide qué mostrar después de la patita
function sigue1(){if(mode==='mem'){gate=null;verGate();return paint()}const l=profs();if(mode==='err'||(!rootReady&&!l.length))return irA('espera');if(!l.length)return irA('crear',{who:'milo',name:(rootItems.cfg||{}).name||''});l.length===1?pideClave(l[0]):irA('quien')}
function pideClave(p){irA('pin',p.hash?{p,paso:'entra',pin:''}:{p,paso:'nueva',pin:'',msg:'Crea una clave nueva de 4 números'})}
const espera=id=>{const x=JSON.parse(LS.get('no-'+id)||'{"n":0,"t":0}');return x};
async function completa(){const g=gate,pin=g.pin;g.ocupado=true;const mal=(m,x)=>{g.pin='';g.ocupado=false;Object.assign(g,x||{});if(gate!==g)return;verGate();dice(m);$('dots').classList.add('mal');suena('error')};
 try{if(g.paso==='entra'||g.paso==='vieja'){const no=espera(g.p.id);if(Date.now()<no.t)return mal('Demasiados intentos. Espera '+Math.ceil((no.t-Date.now())/1000)+' segundos.');
   if(await huella(pin,g.p.salt)!==g.p.hash){const n=no.n+1;LS.set('no-'+g.p.id,JSON.stringify({n,t:n>=5?Date.now()+30000:0}));return mal(n>=5?'Demasiados intentos. Espera 30 segundos.':'Esa no es la clave. Intenta otra vez.')}
   LS.set('no-'+g.p.id,'{"n":0,"t":0}');if(gate!==g)return;if(g.paso==='vieja')return irA('pin',{p:g.p,paso:'nueva',pin:'',cambio:1});return entra(g.p)}
  if(g.paso==='nueva')return irA('pin',{...g,ocupado:false,paso:'otra',uno:pin,pin:'',msg:''});
  if(pin!==g.uno)return mal('No coinciden. Elige tu clave otra vez.',{paso:'nueva',uno:null,msg:''});
  const salt=nuevaSal(),hash=await huella(pin,salt),p=g.p?{...g.p,salt,hash}:{id:'p'+uid(),k:'prof',name:g.name,who:g.who,salt,hash,legacy:!profs().length,at:Date.now()};
  try{await queue('i'+p.id,()=>rootCol.doc(p.id).set(p))}catch(e){return mal(e&&e.code==='invalid_argument'?'Con este enlace solo puedes mirar. Pide que te inviten con permiso de edición.':'No se pudo guardar. Intenta otra vez.',{paso:'nueva',uno:null,msg:''})}
  if(g.cambio){gate=null;verGate();return toast('Clave cambiada')}entra(p)
 }catch(e){mal('No pude revisar la clave en este navegador.')}}
function tecla(n){if(!gate||gate.v!=='pin'||gate.ocupado||gate.pin.length>3)return;gate.pin+=n;suena('tecla',gate.pin.length);puntos();if(gate.pin.length===4)setTimeout(completa,120)}
let sueltas=[];
function entra(p,callado){sueltas.forEach(f=>f());sueltas=[];yo=p;demo=false;S=real=clean();ready={i:false,m:false};mode='load';
 const raiz='data/users/'+quien;itemsCol=p.legacy?rootCol:db.collection(raiz+'/'+p.id+'/items');movsCol=db.collection(raiz+(p.legacy?'/lists/movs':'/'+p.id+'/movs'));made.clear();
 const R=real,t=setTimeout(()=>{if(real===R&&mode==='load'){mode='slow';paint()}},10000);
 const done=()=>{if(real!==R)return;if(ready.i&&ready.m){clearTimeout(t);mode='db'}if(!demo)paint()},bad=()=>{if(real!==R)return;clearTimeout(t);mode='err';paint()};
 const items=(o,ok)=>{R.items=o;if(ok)ready.i=true;done()};
 if(p.legacy){legacyFn=items;items(rootItems,rootReady)}else{legacyFn=null;sueltas.push(itemsCol.onSnapshot(s=>items(lee(s),!s.metadata.fromCache),bad))}
 sueltas.push(movsCol.onSnapshot(s=>{const o={};s.docs.forEach(d=>o[d.id]={...(d.data().items||{})});R.months=o;if(!s.metadata.fromCache)ready.m=true;done()},bad));
 LS.set('yo',p.id);gate=null;verGate();if(!callado){ui.tab='inicio';scrollTo(0,0);suena('entrar')}paint()}
function salir(){sueltas.forEach(f=>f());sueltas=[];legacyFn=null;yo=null;cerrar();$('toast').hidden=true;$('qtext').value='';ui.q='';$('msearch').value='';ui.tab='inicio';ui.det=null;ui.dets={};ui.sc={};S=real=clean();demo=false;mode=rootReady?'db':'load';paint();const l=profs();l.length===1?pideClave(l[0]):irA('quien')}
$('gate').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();if(b.dataset.n)return tecla(b.dataset.n);const a=b.dataset.g;
 if(a==='entrar'){suena(Math.random()<.5?'milo':'dorito');b.classList.add('va');setTimeout(sigue1,560)}
 else{suena('toque');
  if(a==='soy')pideClave(rootItems[b.dataset.id]);if(a==='crear')irA('crear',{who:profs().length%2?'dorito':'milo'});
  if(a==='who'){gate.name=$('gname').value;gate.who=b.dataset.v;verGate()}
  if(a==='sigue'){const n=$('gname').value.trim();if(!n)return dice('Escribe tu nombre.');if(profs().some(p=>plano(p.name)===plano(n)))return dice('Ya hay un usuario con ese nombre.');irA('pin',{paso:'nueva',pin:'',name:n,who:gate.who})}
  if(a==='borra'&&!gate.ocupado){gate.pin=gate.pin.slice(0,-1);puntos()}
  if(a==='olvido')dice('Escríbele a Claude en el chat: “olvidé mi clave de la app”. Tus datos no se pierden.');
  if(a==='volver'){if(gate.cambio||gate.paso==='vieja'){gate=null;verGate()}else if(gate.v==='pin'&&!gate.p)irA('crear',{who:gate.who,name:gate.name});else profs().length?irA('quien'):irA('launch')}}});
document.addEventListener('keydown',e=>{if(!gate)return;if(gate.v==='pin'){if(/^\d$/.test(e.key))tecla(e.key);else if(e.key==='Backspace'&&!gate.ocupado){gate.pin=gate.pin.slice(0,-1);puntos()}}else if(e.key==='Enter'&&e.target.id==='gname')$('gate').querySelector('[data-g=sigue]').click()});
