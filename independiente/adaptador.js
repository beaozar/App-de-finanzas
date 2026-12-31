// Da a la app la misma interfaz de datos que tiene dentro de Claude, pero con Supabase y Google.
// La app no cambia: solo cambia quién responde a window.claude.use(...)
(function(g){
const cod=e=>{const c=e&&e.code;return Object.assign(new Error((e&&e.message)||'error'),{code:c==='P0002'||c==='42501'||c==='23514'?'invalid_argument':'unavailable'})};
function creaDatos(sb,uid){
 const cols={},raiz='data/users/'+uid;
 const rel=p=>{if(p!==raiz&&!p.startsWith(raiz+'/'))throw Object.assign(new Error('ruta ajena'),{code:'invalid_argument'});return p===raiz?'raiz':p.slice(raiz.length+1)};
 const de=c=>cols[c]=cols[c]||{docs:new Map(),subs:new Set(),lista:false,v:0};
 const avisa=c=>{const o=de(c);if(!o.lista)return;const docs=[...o.docs].map(([id,d])=>({id,data:()=>structuredClone(d)}));for(const s of o.subs)s.ok({docs,metadata:{fromCache:false}})};
 async function trae(c){const o=de(c),v=++o.v,m=new Map();for(let i=0;;i+=500){const{data,error}=await sb.from('documentos').select('id,data').eq('owner',uid).eq('col',c).eq('borrado',false).order('id').range(i,i+499);if(error)throw cod(error);for(const r of data)m.set(r.id,r.data);if(data.length<500)break}
  if(v!==o.v)return;o.docs=m;o.lista=true;avisa(c)}
 const guarda=async(c,id,data,modo)=>{const{data:r,error}=await sb.rpc('guarda',{p_col:c,p_id:id,p_data:data,p_modo:modo});if(error)throw cod(error);const o=de(c);o.v++;o.docs.set(id,r);if(o.lista)avisa(c);else if(o.subs.size)trae(c).catch(()=>{})};
 const refresca=()=>{for(const c in cols)if(cols[c].subs.size)trae(c).catch(()=>{})};
 return{refresca,db:{collection(p){const c=rel(p);return{
  doc:id=>({
   get:async()=>{const{data,error}=await sb.from('documentos').select('data').eq('owner',uid).eq('col',c).eq('id',id).eq('borrado',false).maybeSingle();if(error)throw cod(error);return{exists:!!data,data:()=>data?data.data:undefined}},
   // Los meses se mezclan siempre: si otro celular creó el mes hace un instante, no se pierde
   set:d=>guarda(c,id,d,/(^|\/)movs$/.test(c)?'une':'pone'),
   update:d=>guarda(c,id,d,'cambia'),
   delete:async()=>{const{error}=await sb.from('documentos').update({borrado:true,actualizado:new Date().toISOString()}).eq('owner',uid).eq('col',c).eq('id',id);if(error)throw cod(error);const o=de(c);o.v++;o.docs.delete(id);avisa(c)}}),
  onSnapshot(ok,mal){const o=de(c),s={ok};o.subs.add(s);trae(c).catch(e=>mal&&mal(e));return()=>o.subs.delete(s)}}}}}
}
async function arranca(cfg){
 const sb=g.supabase.createClient(cfg.url,cfg.clavePublica,{auth:{flowType:'pkce'}});let listo;const sesion=new Promise(r=>listo=r);
 const baja=async o=>{const a=document.createElement('a'),u=URL.createObjectURL(o.data instanceof Blob?o.data:new Blob([o.data],{type:o.type||'text/plain'}));a.href=u;a.download=o.filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
 g.claude={use:async n=>{if(n==='downloads')return{save:baja};if(n!=='db'&&n!=='user')return null;const s=await sesion;return n==='db'?s.db:{id:async()=>s.uid}}};
 const muestra=t=>{let p=document.getElementById('google');if(!p){p=document.createElement('div');p.id='google';p.innerHTML='<div><h1>Milo y Dorito</h1><p id="gtxt"></p><button type="button">Entrar con Google</button></div>';document.body.append(p);p.querySelector('button').onclick=async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)muestra('No pude abrir Google. Intenta otra vez.')}}document.getElementById('gtxt').textContent=t};
 let yo=null;const entra=s=>{const u=s&&s.user;if(!u){if(yo)location.reload();return muestra('Entra para ver tus finanzas.')}if(yo){if(yo!==u.id)location.reload();return}yo=u.id;const p=document.getElementById('google');if(p)p.remove();
  const d=creaDatos(sb,u.id);listo({db:d.db,uid:u.id});let t;sb.channel('mios').on('postgres_changes',{event:'*',schema:'public',table:'documentos',filter:'owner=eq.'+u.id},()=>{clearTimeout(t);t=setTimeout(d.refresca,300)}).subscribe();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)d.refresca()});
  const b=document.createElement('button');b.id='sale';b.type='button';b.textContent='Cerrar sesión de Google';b.onclick=()=>sb.auth.signOut();document.getElementById('app').append(b)};
 const{data}=await sb.auth.getSession();entra(data&&data.session);sb.auth.onAuthStateChange((e,s)=>{if(e==='SIGNED_IN'||e==='SIGNED_OUT')setTimeout(()=>entra(s),0)});
}
g.MiloDorito={creaDatos,arranca};if(typeof module==='object')module.exports=g.MiloDorito;
})(typeof window==='object'?window:globalThis);
