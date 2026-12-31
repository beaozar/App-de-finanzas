/* ---------- escritura rápida ---------- */
let qultimo=null;
function qprev(){const v=$('qtext').value.trim(),p=$('qprev');qultimo=null;if(!v){p.textContent='También entiende “uber 12 mil ayer”, “zapatos 240.000 a 3 cuotas” o “80 mil en comida hace dos semanas, ya estaba descontado”.';return null}const r=leer(v,G.accs,G.movs,LS.get('last'));
 if(!r.a){p.textContent='Falta el valor.';return null}const ya=r.be==='already_applied',L=(a,b)=>`<span><span class="mut">${a}</span> <b>${b}</b></span>`;
 p.innerHTML=`<span class="fichaq">${L('',r.t==='i'?'Ingreso':r.t==='m'?'Pago a '+esc(aname(r.to)):'Gasto')}${L('de',fmt(r.a))}${r.t==='m'?'':L('en',cinfo(r.cat)[0])}${L(r.t==='i'?'a':'con',esc(aname(r.acc)))}${L('fecha:',cuando(r.d))}${r.q>1?L('a',r.q+' cuotas'):''}${L('saldo:',ya?'no cambia':r.duda?'¿cambia?':r.t==='i'?'suma':esDeuda(r.acc)?'sube tu deuda':'se descuenta')}</span>${r.duda?'<span class="out" style="display:block">Es de hace varios días. Toca el chulo y te pregunto si ya estaba en tu saldo.</span>':''}<button class="link" type="button" id="qedit">Cambiar algo</button>`;return qultimo=r}
const qAbre=()=>{const r=leer($('qtext').value,G.accs,G.movs,LS.get('last'));abrir('mov',{...r,t:r.t==='m'?'p':r.t,quick:1})};

/* ---------- eventos ---------- */
$('brand').innerHTML=paw()+'Milo y Dorito';$('gear').innerHTML=ic('gear');$('salir').innerHTML=ic('sale');$('sclose').innerHTML=ic('x');$('qform').querySelector('button:not([type])').innerHTML=ic('ok');$('qform').querySelector('.cam').innerHTML=ic('cam');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset,go=()=>pinta();
 if(b.id==='eye'){hide=!hide;LS.set('hide',hide?1:0);go()}else if(b.id==='gear')abrir('cfg',{name:yo?yo.name:''});else if(b.id==='sclose')cerrar();
 else if(b.id==='qedit')qAbre();
 else if(b.id==='sdel')borrar(b);else if(b.id==='sotro'){const{d}=ui.sheet;if(SAVE.mov(d)){ui.sheet.d={...d,a:0,n:'',q:1,av:'',avh:'',src:null,debtPending:0};pintaHoja();$('sheet').scrollTop=0;$('a').focus()}}
 else if(b.id==='csv')csv();else if(b.id==='salir'||b.id==='csalir'){if(demo)setDemo(false);suena('toque');yo?salir():irA('launch')}
 else if(b.id==='cclave'){cerrar();irA('pin',{p:yo,paso:'vieja',pin:''})}
 else if(s.set==='color'){if(!canSave())return;ponCfg({color:s.v});G.cfg={...G.cfg,color:s.v};tema(s.v);suena('toque');pintaHoja()}
 else if(s.set==='son'){son=s.v==='1';LS.set('son',s.v);pintaHoja();suena('entrar')}
 else if(s.set==='ani'){LS.set('ani',s.v);quieto();pintaHoja()}
 else if(b.id==='bcopia')bajaCopia();else if(b.id==='brest')$('frest').click()
 else if('reintenta'in s)reintenta();else if('mas'in s){const a=ui.tab==='det'&&A(ui.det);nuevo('g',a&&a.kind!=='debt'?{acc:a.id}:ui.tab==='cal'&&ui.dia<=today()?{d:ui.dia}:{})}
 else if('volver'in s)irTab(ui.from||'cuentas',true);else if(s.det){if($('sheet').open)cerrar();suena('toque');abreDet(s.det)}
 else if(s.hoja){const k=s.hoja,a=A(ui.det);if(k==='ext'){const C=[...G.inf[a.id].todas].reverse().find(x=>x.fact);if(!C)return toast('Aún no hay un corte para confirmar.');const e=a.ext&&a.ext.p===C.p?a.ext:{};abrir('ext',{p:C.p,C:C.C,total:e.total||0,min:e.min||0})}else abrir(k,k==='conc'?{real:null}:k==='abono'?{x:0,xe:'plazo'}:{})}
 else if(s.dper){detF().per=s.dper;const f=detF();if(s.dper==='x'){f.d1=f.d1||periodo('mes')[0];f.d2=f.d2||today()}go()}else if(s.dtipo){detF().tipo=s.dtipo;go()}else if('csvcta'in s)csvCta();
 else if(s.lote){ui.lote=ui.lote===s.lote?null:s.lote;go()}else if('tabla'in s){ui.tabla=ui.tabla===ui.det?null:ui.det;go()}
 else if(s.cmes){const[y,m]=ui.cal.split('-').map(Number);ui.cal=atDay(y,m-1+ +s.cmes,1).slice(0,7);go()}else if(s.dia){ui.dia=s.dia;go()}
 else if(s.cancela){const f=S.items[s.cancela];confirma(parche(f.id,{skip:[...(f.skip||[]),s.d].slice(-60)}),'Listo, esta vez no cuenta.',()=>confirma(parche(f.id,{skip:f.skip||[]}),'De vuelta'))}else if(s.reactiva){const f=S.items[s.reactiva];confirma(parche(f.id,{skip:(f.skip||[]).filter(x=>x!==s.d)}),'Vuelve a estar pendiente.')}
 else if(s.reversa){abrir('ver',{id:s.reversa,conf:1})}else if('versi'in s){ui.sheet.d.conf=1;suena('toque');pintaHoja()}else if('verno'in s){ui.sheet.d.conf=0;pintaHoja()}
 else if(s.elim){const m=G.movs.find(x=>x.id===s.elim);cerrar();if(m){suena('borrar');confirma(delMov(m),m.fx?'Revertido: vuelve a estar pendiente.':'Movimiento eliminado.',()=>confirma(vuelve(m),'De vuelta'))}}
 else if(s.editar){const m=G.movs.find(x=>x.id===s.editar);m&&editar(m)}else if(s.vuelve){const m=G.del.find(x=>x.id===s.vuelve);cerrar();if(m)confirma(vuelve(m),'Movimiento recuperado.')}
 else if(s.demo){cerrar();setDemo(s.demo==='1')}
 else if(s.tab){suena('toque');if($('sheet').open)cerrar();irTab(s.tab)}
 else if(s.new)nuevo(s.new,s.from?{acc:s.from}:{});else if(s.newacc)abrir('acc',nuevaCta(s.newacc));
 else if(s.newfix)G.accs.length?abrir('fix',{t:'g',a:0,name:'',freq:'mes',next:s.d&&s.d>=today()?s.d:today(),acc:defAcc(G.cash),cat:'casa'}):abrir('acc',nuevaCta('cash'));
 else if('newgoal'in s)abrir('goal',{name:'',target:0,saved:0});
 else if(s.mov){const m=G.movs.find(x=>x.id===s.mov);m&&abrir('ver',{id:m.id})}
 else if(s.acc){const a=A(s.acc);a&&abrir('acc',{...a,now:G.bal[a.id],modo:a.cap0?'plan':'simple',rok:a.rateOk===false?'0':'1'})}else if(s.fix){const f=A(s.fix),x=proximo(f,G.pag)||f.next;let e={};if(f.freq==='quin'&&!f.d1){const q=(Math.min(f.day,30)-1)%15+1;e={d1:q,d2:q+15}}abrir('fix',{...f,...e,next:x,prox:x})}else if(s.goal)abrir('goal',{...A(s.goal),plus:0,rs:A(s.goal).res?'1':'0'});else if(s.bud)abrir('bud',{cat:s.bud,a:(G.cfg.bud||{})[s.bud]||0});
 else if(s.ev==='due')nuevo('p',{to:s.id,a:+s.a||0});else if(s.ev==='fix'){const f=A(s.id);nuevo(f.t,{a:f.a,n:f.name,cat:f.cat,acc:f.acc,fx:f.id,fd:s.d})}
 else if(s.hz){ui.hz=s.hz;go()}else if('ing'in s){ui.ing=!ui.ing;go()}else if('more'in s){ui.more=!ui.more;go()}
 else if('tip'in s){ui.tip++;suena(ui.tip%tips().length%2?'dorito':'milo');go()}else if(s.miau){ui.tip++;suena(s.miau);toast(s.miau==='milo'?'Milo: miau. ¿Ya anotaste lo de hoy?':'Dorito: ¡miau miau! Estoy pendiente de tus cuentas.')}
 else if(s.mes){const[y,m]=ui.mes.split('-').map(Number);ui.mes=ymd(new Date(y,m-1+ +s.mes,1,12)).slice(0,7);go()}else if(s.mf){ui.mf=s.mf;go()}
 else if(s.seg){ui.seg=s.seg;ui.pick=null;go()}else if(s.pick){ui.pick=+s.pick;go();document.querySelector(`[data-pick="${s.pick}"]`).focus()}
 else if(s.fill){ui.sheet.d.a=+s.fill;$('a').value=fmt(+s.fill);pintaEst()}
 else if(s.set){const d=ui.sheet.d;d[s.set]=/^(q|col|debtQ)$/.test(s.set)?+s.v:s.v;if(d.be==='partial'&&!(d.t==='g'&&esDeuda(d.acc)))d.be='apply';if(s.set==='freq'&&ui.sheet.kind==='fix'&&s.v==='quin'&&!d.id){d.d1=d.d1||15;d.d2=d.d2||30;d.next=sig({freq:'quin',d1:+d.d1,d2:+d.d2},addD(today(),-1))}if(s.set==='t'){if(d.t==='i'&&!ICAT[d.cat])d.cat='sueldo';if(d.t==='g'&&!GC[d.cat])d.cat=ui.sheet.kind==='fix'?'casa':'comida';if(d.t!=='g'&&!(d.t==='m')&&isDebt(A(d.acc)))d.acc=defAcc(G.cash);if(d.t==='p')d.to=isDebt(A(d.to))?d.to:(G.debt[0]||{}).id;if(d.t==='m'&&isDebt(A(d.to)))d.to=null}
  if(s.set==='kind'&&!d.name)d.now=0;pintaHoja()}
});
const money=e=>{const g=e.value.replace(/\D/g,'').slice(0,12),neg=/^\s*[-−]/.test(e.value)&&/^(now|real)$/.test(e.id),n=+g;e.value=g===''?'':fmt(neg?-n:n);e.setSelectionRange(e.value.length,e.value.length);return g===''?(e.id==='real'?null:0):neg?-n:n};
$('sform').addEventListener('input',e=>{const t=e.target,d=ui.sheet&&ui.sheet.d;if(!d)return;d[t.id]=t.classList.contains('money')?money(t):t.value;if(t.id==='now')d.nowT=true;pintaEst()});
$('sform').addEventListener('submit',e=>{e.preventDefault();const s=ui.sheet;if(!s)return;const q=s.d.quick;if(SAVE[s.kind](s.d)){if(q){$('qtext').value='';ui.q='';qprev()}cerrar()}});
$('sheet').addEventListener('close',()=>{ui.sheet=null});$('sheet').addEventListener('click',e=>{if(e.target===$('sheet'))cerrar()});
$('qtext').addEventListener('input',()=>{ui.q=$('qtext').value;qprev()});
$('qform').addEventListener('submit',e=>{e.preventDefault();if(!canSave())return;const r=qprev();if(!r||!r.acc)return $('qtext').focus();if(r.duda)return qAbre();const m=norm({...r,balanceEffect:r.be}),ex=avisoTope(m);LS.set('last',m.acc);suena(m.t==='i'?'ingreso':m.t==='m'?'pago':'gasto');$('qtext').value='';ui.q='';qprev();confirma(putMov(m),(m.t==='i'?'Ingreso':m.t==='m'?'Pago':'Gasto')+' de '+fmt(m.a)+' guardado'+(aplica(m)?'.':', sin tocar tu saldo.')+ex,()=>confirma(delMov(m),'Deshecho'),m.t==='i'?'ingreso':m.t==='m'?'tarea':'gasto')});
$('msearch').addEventListener('input',listaMovs);
$('dsearch').addEventListener('input',()=>{detF().q=$('dsearch').value;listaDet()});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='hd'&&t.value){ui.hd=t.value;pinta()}if(t.id==='dcats'){detF().cat=t.value;listaDet()}if((t.id==='dd1'||t.id==='dd2')&&t.value){detF()[t.id==='dd1'?'d1':'d2']=t.value;listaDet()}if(t.id==='frest'&&t.files[0])restaura(t.files[0])});
const quieto=()=>document.documentElement.toggleAttribute('data-quieto',LS.get('ani')==='0');
