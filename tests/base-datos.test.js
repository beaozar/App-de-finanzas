// Ejecuta base.sql en un Postgres real (PGlite) y prueba el adaptador contra él.
// Necesita: cd independiente && npm ci
const test=require('node:test'),as=require('node:assert/strict'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..','independiente'),{PGlite}=require(path.join(R,'node_modules/@electric-sql/pglite')),{creaDatos}=require(path.join(R,'adaptador.js'));
const A='00000000-0000-0000-0000-00000000000a',B='00000000-0000-0000-0000-00000000000b';let pg;
// Actúa como la API: cada consulta corre con el rol y la sesión de una persona
const como=(uid,f)=>pg.transaction(async t=>{await t.query("select set_config('test.uid',$1,true)",[uid||'']);await t.exec('set local role '+(uid?'authenticated':'anon'));return f(t)});
function cliente(uid){const corre=async f=>{try{return{data:await como(uid,f),error:null}}catch(e){return{data:null,error:{code:e.code,message:e.message}}}};
 return{rpc:(n,a)=>corre(async t=>(await t.query('select public.guarda($1,$2,$3,$4) r',[a.p_col,a.p_id,a.p_data,a.p_modo])).rows[0].r),
 from:()=>{const w=[],v=[];let cambio=null,lim='',uno=false;const q={select:()=>q,update:o=>{cambio=o;return q},eq:(k,x)=>{v.push(x);w.push(`${k}=$${v.length}`);return q},order:()=>q,range:(a,b)=>{lim=` order by id limit ${b-a+1} offset ${a}`;return q},maybeSingle:()=>{uno=true;return q},
  then:(ok,no)=>corre(async t=>{const sql=cambio?`update public.documentos set borrado=true where ${w.join(' and ')}`:`select id,data from public.documentos where ${w.join(' and ')}${lim}`;const r=(await t.query(sql,v)).rows;return uno?r[0]||null:r}).then(ok,no)};return q}}}
test.before(async()=>{pg=new PGlite();await pg.exec(`create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);insert into auth.users values('${A}'),('${B}');
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('test.uid',true),'')::uuid$$;grant usage on schema auth,public to anon,authenticated;create publication supabase_realtime;`);
 const s=fs.readFileSync(path.join(R,'base.sql'),'utf8');await pg.exec(s);await pg.exec(s)});
const mov=(id,a)=>({id,t:'g',a,d:'2026-12-01',acc:'x'});
test('guardar, leer, mezclar y borrar con el adaptador',async()=>{const{db}=creaDatos(cliente(A),A),c=db.collection('data/users/'+A+'/lists/movs'),d=c.doc('2026-12');
 as.equal((await d.get()).exists,false);await as.rejects(d.update({items:{}}),{code:'invalid_argument'});await d.set({items:{m1:mov('m1',100)}});await d.update({items:{m2:mov('m2',200),m1:{a:150}}});
 as.deepEqual((await d.get()).data().items,{m1:mov('m1',150),m2:mov('m2',200)});await d.update({items:{m2:null}});as.equal((await d.get()).data().items.m2,null);
 const i=db.collection('data/users/'+A);await i.doc('a1').set({k:'acc',name:'Uno',l4:'1'});await i.doc('a1').set({k:'acc',name:'Dos'});as.deepEqual((await i.doc('a1').get()).data(),{k:'acc',name:'Dos'});await i.doc('a1').delete();as.equal((await i.doc('a1').get()).exists,false);
 as.equal((await pg.query("select count(*)::int n from documentos where id='a1'")).rows[0].n,1,'borrar conserva la fila')});
test('dos celulares crean el mismo mes a la vez y no se pisan',async()=>{const x=creaDatos(cliente(A),A).db,y=creaDatos(cliente(A),A).db,p='data/users/'+A+'/lists/movs';await Promise.all([x.collection(p).doc('2027-01').set({items:{x:mov('x',1)}}),y.collection(p).doc('2027-01').set({items:{y:mov('y',2)}})]);as.deepEqual(Object.keys((await x.collection(p).doc('2027-01').get()).data().items).sort(),['x','y'])});
test('onSnapshot entrega lo guardado',async()=>{const c=creaDatos(cliente(A),A).db.collection('data/users/'+A);let n=[];await new Promise(r=>c.onSnapshot(s=>{n.push(s.docs.map(d=>d.id));r()}));await c.doc('zz').set({k:'goal'});as.ok(n.at(-1).includes('zz'))});
test('prueba 9: otra persona no puede ver ni cambiar datos cambiando el identificador',async()=>{
 as.deepEqual(await como(B,async t=>(await t.query('select * from documentos')).rows),[]);as.deepEqual(await como(B,async t=>(await t.query('select * from documentos where owner=$1',[A])).rows),[]);
 as.equal(await como(B,async t=>(await t.query("update documentos set data='{}' where owner=$1",[A])).affectedRows),0);
 await as.rejects(como(B,t=>t.query("insert into documentos(owner,col,id,data) values($1,'raiz','mio','{}')",[A])),/row-level security/);
 await como(B,t=>t.query("insert into documentos(col,id,data) values('raiz','b','{}')"));await as.rejects(como(B,t=>t.query("update documentos set owner=$1 where id='b'",[A])),/row-level security/);
 const falso=creaDatos(cliente(B),A).db.collection('data/users/'+A+'/lists/movs').doc('2026-12');as.equal((await falso.get()).exists,false);await as.rejects(falso.update({items:{m1:{a:1}}}),{code:'invalid_argument'});
 as.throws(()=>creaDatos(cliente(B),B).db.collection('data/users/'+A),{code:'invalid_argument'});
 as.equal((await creaDatos(cliente(A),A).db.collection('data/users/'+A+'/lists/movs').doc('2026-12').get()).data().items.m1.a,150)});
test('sin sesión no hay acceso, y nadie puede borrar filas',async()=>{await as.rejects(como(null,t=>t.query('select * from documentos')),/permission denied/);await as.rejects(como(null,t=>t.query("select public.guarda('raiz','x','{}')")),/permission denied/);await as.rejects(como(A,t=>t.query('delete from documentos')),/permission denied/)});
