// Atajos del widget: #gasto, #ingreso, #gasto-comida... Abren el formulario apenas haya sesión
let atajo=null;
function leeAtajo(){const m=/^#(gasto|ingreso)(?:-([a-z]+))?$/.exec(location.hash);if(!m)return;const t=m[1]==='gasto'?'g':'i',set=t==='g'?GC:ICAT;atajo={t,cat:set[m[2]]?m[2]:null};try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
function usaAtajo(){if(!atajo||gate||demo||!(mode==='db'||mode==='mem'))return;const x=atajo;atajo=null;if($('sheet').open)cerrar();nuevo(x.t,x.cat?{cat:x.cat}:{})}
addEventListener('hashchange',()=>{leeAtajo();if(!atajo)return;if(gate&&gate.v==='launch')sigue1();else usaAtajo()});
function start(d){tema(LS.get('color'));quieto();let pid=null;if(d&&d.ui){ui={...ui,...d.ui};pid=d.yo;$('qtext').value=ui.q||'';if(pid||d.demo||d.dentro)gate=null}if(d&&d.demo){demo=true;S=ejemplo()}
 leeAtajo();if(atajo&&gate)gate={v:'espera'};
 verGate();paint();ro.observe($('app'));if(ui.sheet&&!gate){pintaHoja();$('sheet').showModal()}connect(pid)}
let dia=today(),fuera=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){fuera=Date.now();return}if(yo&&!demo&&fuera&&Date.now()-fuera>3e5)salir();if(dia!==today()){dia=today();ui.mes=dia.slice(0,7);paint()}});
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({ui:ui.sheet&&/^(imp|rec|msg)$/.test(ui.sheet.kind)?{...ui,sheet:null}:ui,demo,yo:yo&&yo.id,dentro:!gate}));if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
