"""Pruebas en un navegador real con una base de datos simulada que imita la de los artefactos.
Uso: python3 tests/navegador.py   (requiere playwright y Chrome)"""
import json,re,os,datetime as dt
from playwright.sync_api import sync_playwright
AQUI=os.path.dirname(os.path.abspath(__file__)); U='file://'+os.path.join(AQUI,'..','index.html'); FOTOS=os.environ.get('FOTOS','/tmp')
MOCK='''(()=>{const st=JSON.parse(window.name||'{}'),subs=[];let falla=0;window.__falla=n=>falla=n;const id=window.__quien||'u1';const save=()=>{window.name=JSON.stringify(st);subs.slice().forEach(f=>f())};
const pre=()=>{if(falla>0){falla--;throw{code:'resource_exhausted'}}};const mio=p=>{const m=/^data\\/users\\/([^/]+)/.exec(p);return m&&m[1]===id};
const mg=(a,b)=>{for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k]))mg(a[k],b[k]);else a[k]=b[k]}};const cp=x=>JSON.parse(JSON.stringify(x));
const col=p=>{if(p.split('/').length%2==0)throw TypeError(p);const ok=()=>{if(!mio(p))throw{code:'invalid_argument'}};return{doc:i=>({get:async()=>({exists:mio(p)&&!!st[p+'/'+i],data:()=>st[p+'/'+i]}),set:async d=>{ok();pre();st[p+'/'+i]=cp(d);save()},update:async d=>{ok();pre();if(!st[p+'/'+i])throw{code:'invalid_argument'};mg(st[p+'/'+i],cp(d));save()},delete:async()=>{ok();pre();delete st[p+'/'+i];save()}}),onSnapshot:f=>{const g=()=>f({metadata:{fromCache:false},docs:!mio(p)?[]:Object.keys(st).filter(k=>k.startsWith(p+'/')&&k.split('/').length==p.split('/').length+1).map(k=>({id:k.split('/').pop(),data:()=>cp(st[k])}))});subs.push(g);setTimeout(g,30);return()=>subs.splice(subs.indexOf(g),1)}}};
window.claude={use:async n=>n==='db'?{collection:col}:n==='user'?{id:async()=>id}:n==='downloads'?{save:async o=>{window.__bajado={n:o.filename,d:typeof o.data==='string'?o.data:'blob'}}}:null}})()'''
hoy=dt.date.today(); d=lambda n:(hoy+dt.timedelta(days=n)).isoformat(); ym=hoy.isoformat()[:7]
# Datos con la forma de la versión anterior: sin balanceEffect ni ningún campo nuevo
VIEJOS={"data/users/u1/a9":{"k":"acc","kind":"cash","name":"Bancolombia","bank":"Bancolombia","open":1525000,"since":d(0),"col":0,"who":"milo","at":1},
"data/users/u1/n9":{"k":"acc","kind":"cash","name":"Nequi","bank":"","open":200000,"since":d(0),"col":3,"who":"dorito","at":2},
"data/users/u1/c9":{"k":"acc","kind":"card","name":"Tarjeta Coral","bank":"","open":180000,"openPay":0,"limit":1000000,"cut":15,"pay":2,"since":d(0),"col":1,"who":"dorito","at":3},
"data/users/u1/f9":{"k":"fix","t":"g","a":90000,"name":"Internet","freq":"mes","next":d(0),"day":hoy.day,"acc":"a9","cat":"servicios"},
"data/users/u1/cfg":{"k":"cfg","name":"","bud":{"comida":300000}},
"data/users/u1/lists/movs/"+ym:{"items":{"m1":{"id":"m1","t":"g","a":25000,"d":d(0),"acc":"a9","to":None,"cat":"comida","n":"Almuerzo","q":1,"c":d(0),"u":1}}}}
fallos=[]
def es(nombre,ve,espera):
    ok=(espera(ve) if callable(espera) else ve==espera); print(('ok   ' if ok else 'MAL  ')+nombre+('' if ok else f'  -> {ve!r}')); 
    if not ok: fallos.append(nombre)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    c=b.new_context(viewport={'width':390,'height':844},locale='es-CO',timezone_id='America/Bogota'); c.route('https://**',lambda r:r.abort())
    g=c.new_page(); g.set_default_timeout(5000); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('about:blank'); g.evaluate("x=>{window.name=x}",json.dumps(VIEJOS)); g.add_init_script(MOCK); g.goto(U); g.wait_for_timeout(300)
    T=lambda s:' '.join(g.inner_text(s).split()); W=lambda n=250:g.wait_for_timeout(n); foto=lambda n,f=False:g.screenshot(path=f'{FOTOS}/{n}.png',full_page=f); st=lambda:json.loads(g.evaluate('window.name'))
    pin=lambda s:[g.click(f'.pad [data-n="{x}"]') for x in s]
    def crear(n,k): g.fill('#gname',n); g.click('[data-g=sigue]'); pin(k); W(500); pin(k); W(900)
    def entrar(): g.click('[data-g=entrar]'); W(750)
    tab=lambda t:(g.click(f'nav [data-tab={t}]'),W(80)); disp=lambda:T('.hero .big'); mes=lambda:T('#mtop .tri div:nth-child(2) b')
    movs=lambda:[m for k,v in st().items() if '/movs' in k for m in v['items'].values() if m and not m.get('del')]
    entrar(); crear('Ana','1234')
    es('Migración: los datos viejos se conservan igual',disp(),'$1.700.000'); foto('1-inicio',True)
    # 1 y 2
    g.fill('#qtext','almuerzo 50.000 con bancolombia'); g.press('#qtext','Enter'); W(); es('Prueba 1: gasto de 50.000',disp(),'$1.650.000'); es('Aviso solo tras confirmar',T('#toast'),lambda s:'guardado' in s)
    g.click('#toast button'); W(); es('Deshacer el gasto',disp(),'$1.700.000')
    g.fill('#qtext','Gasté 80 mil en comida hace dos semanas y ya estaba descontado'); W(50); es('Vista previa dice que el saldo no cambia',T('#qprev'),lambda s:'no cambia' in s and '80.000' in s); foto('2-rapido'); g.press('#qtext','Enter'); W()
    es('Prueba 2: gasto histórico, saldo igual',disp(),'$1.700.000'); m=[x for x in movs() if x['a']==80000][0]; es('Guarda el campo explícito',(m['balanceEffect'],m['d']),('already_applied',d(-14)))
    g.fill('#qtext','restaurante 30 mil hace 10 dias'); g.press('#qtext','Enter'); W(); es('Efecto dudoso: abre el formulario y pregunta',(g.is_visible('#sheet'),'ya lo refleja' in T('#est')),(True,True)); foto('3-form'); g.click('#o-be-already_applied'); g.click('#ssave'); W(); es('Histórico desde el formulario',disp(),'$1.700.000')
    tab('movs'); g.click('[data-mf=ya]'); W(50)
    if hoy.day<15: g.click('[data-mes="-1"]'); W(50)
    es('Etiqueta Ya descontado',T('#mlist'),lambda s:'Ya descontado' in s); foto('4-movs'); g.click('[data-mf=todo]')
    # cambiar de opinión
    g.fill('#msearch','80.000'); W(80); g.click('#mlist [data-mov]'); W(); es('Detalle explica el efecto',T('#sform'),lambda s:'ya estaba incluido' in s); foto('5-detalle-mov'); g.click('[data-editar]'); g.click('#o-be-apply'); g.click('#ssave'); W(); tab('inicio'); es('Cambia a que sí afecta: recalcula una vez',disp(),'$1.620.000')
    tab('movs'); g.click('#mlist [data-mov]'); g.click('[data-editar]'); g.click('#o-be-already_applied'); g.click('#ssave'); W(); tab('inicio'); es('Y de vuelta, sin duplicar',(disp(),len([x for x in movs() if x['a']==80000])),('$1.700.000',1))
    # 4 transferencia desde el detalle; 3 filtro
    tab('cuentas'); foto('6-cuentas',True); g.evaluate('scrollTo(0,120)'); g.click('.abre[aria-label="Abrir Bancolombia"]',position={'x':40,'y':60}); W(); es('Tocar la cuenta abre su detalle, no la edición',(g.is_visible('#s-det'),g.is_visible('#sheet')),(True,False))
    g.click('#dtop [data-new=m]'); g.fill('#a','100000'); g.click('#sform [data-set=to]:has-text("Nequi")'); es('La cuenta ya viene elegida',T('#sform [data-set=acc][aria-pressed=true]'),'Bancolombia'); g.click('#ssave'); W(); es('Prueba 4: baja en Bancolombia',T('.plast.det .big'),'$1.400.000'); es('Aparece como salida',T('#dlist'),lambda s:'−$100.000' in s and 'Hacia Nequi' in s); foto('7-detalle',True)
    g.click('[data-dtipo=tr]'); es('Filtro de transferencias',g.locator('#dlist [data-mov]').count(),1); g.fill('#dsearch','zzz'); W(50); es('Búsqueda sin resultados',T('#dlist'),lambda s:'No hay movimientos' in s); g.fill('#dsearch','100.000'); W(50); es('Busca por valor',g.locator('#dlist [data-mov]').count(),1); g.click('[data-csvcta]'); W(); es('Exporta el CSV de la cuenta',g.evaluate('__bajado.d'),lambda s:'-100000' in s and 'Almuerzo' not in s); g.fill('#dsearch',''); g.click('[data-dtipo=todo]')
    g.click('[data-volver]'); W(); es('Volver conserva la posición',g.evaluate('scrollY'),lambda y:y>50); g.click('.abre[aria-label="Abrir Nequi"]',position={'x':40,'y':60}); W(); es('Prueba 4: sube en Nequi',(T('.plast.det .big'),'+$100.000' in T('#dlist')),('$300.000',True)); es('Prueba 3: Nequi solo ve lo suyo',T('#dlist'),lambda s:'Almuerzo' not in s and 'Restaurante' not in s); tab('inicio'); es('El total no cambió',disp(),'$1.700.000')
    # 5 pago de tarjeta
    tab('movs'); g.fill('#msearch',''); g.evaluate("document.querySelector('[data-mf=todo]').click()"); 
    if hoy.day<15: g.click('[data-mes="1"]')
    W(80); antes=mes(); tab('cuentas'); g.click('.plast:has-text("Coral") [data-ev=due]'); g.fill('#a','50000'); g.click('#sform [data-set=acc]:has-text("Bancolombia")'); g.click('#ssave'); W(); tab('inicio'); es('Prueba 5: baja el efectivo',disp(),'$1.650.000'); es('Prueba 5: baja la deuda',g.evaluate("document.querySelector('.card .cifra b').innerText"),'$130.000'); tab('movs'); es('Prueba 5: el gasto no se duplica',mes(),antes)
    # 6 obligación
    tab('cal'); foto('8-calendario',True); es('Calendario muestra el pago',T('#cal'),lambda s:'Internet' in s and '90.000' in s); g.click('#cal [data-ev=fix]'); es('Viene con la fecha del vencimiento',T('#stitle'),'Marcar como pagado'); g.click('#ssave'); W(); es('Prueba 6: queda pagado',T('#cal'),lambda s:'Pagado' in s and 'Revertir' in s); tab('inicio'); es('Prueba 6: una sola salida',disp(),'$1.560.000')
    g.click('[data-hz="7"]'); W(80); es('Prueba 6: ya no está en la proyección',T('#home .lines'),lambda s:'90.000' not in s); n=len([x for x in movs() if x['a']==90000]); es('Prueba 6: un solo movimiento',n,1)
    tab('cal'); g.click('[data-reversa]'); W(80); g.click('[data-elim]'); W(); es('Revertir devuelve plata y pendiente',(T('#cal'),),lambda s:'Vence hoy' in s[0]); tab('inicio'); es('Saldo tras revertir',disp(),'$1.650.000')
    tab('cal'); g.click('[data-cancela]'); W(); es('Cancelar un vencimiento',T('#cal'),lambda s:'Cancelado' in s); g.click('[data-reactiva]'); W()
    # 7 préstamo del ejemplo
    tab('cuentas'); g.click('[data-newacc=debt]'); g.click('#o-modo-plan'); g.fill('#name','Préstamo ejemplo'); g.fill('#cap0','20.000.000,50'); g.fill('#start',d(-20)); g.fill('#openPay','445000'); g.fill('#n','60'); g.fill('#paid0','1'); g.fill('#pay',str((hoy-dt.timedelta(days=5)).day)); g.fill('#rate','12'); g.click('#o-rok-0'); es('Prueba 7: el formulario reproduce el plan',T('#est'),lambda s:'$19.744.776' in s and '58 cuotas' in s and '$25.750.533' in s); foto('9-prestamo-form',True); g.click('#ssave'); W(); g.click('.abre[aria-label="Abrir Préstamo ejemplo"]',position={'x':40,'y':60}); W()
    es('Prueba 7: debes hoy solo el capital',T('.plast.det .big'),'$19.744.776'); es('Futuros aparte y tasa por confirmar',T('#dtop'),lambda s:'$6.005.757' in s and '$25.750.533' in s and 'Tasa por confirmar' in s); foto('10-prestamo',True)
    g.click('#dtop [data-ev=due]'); g.fill('#a','445000'); g.click('#ssave'); W(); es('Prueba 7: la cuota separa capital e interés',(T('.plast.det .big'),'57' in T('.datos')),('$19.487.130',True))
    g.click('.plast [data-hoja=abono]'); g.fill('#x','3000000'); es('Simula un abono',T('#abr'),lambda s:'Ahorrarías' in s); foto('11-abono'); g.click('#sclose')
    # tarjeta a cuotas
    tab('cuentas'); g.click('.abre[aria-label="Abrir Tarjeta Coral"]',position={'x':40,'y':60}); W(); g.click('#dtop [data-new=g]'); g.fill('#a','600000'); g.click('#o-q-3'); g.fill('#n','Nevera'); g.click('#ssave'); W(); es('Compra a cuotas en el detalle',T('#dtop'),lambda s:'0 de 3 cuotas pagadas' in s and 'Nevera' in s); g.click('[data-lote]'); foto('12-tarjeta',True); g.click('#dtop [data-new=g]'); g.fill('#a','300000'); g.click('#o-be-partial'); g.fill('#debtPending','100000'); g.click('#ssave'); W(); es('Compra vieja con una parte pendiente',T('.plast.det .big'),'$830.000')
    g.click('.plast [data-hoja=conc]'); g.fill('#real','840000'); es('Conciliar muestra la diferencia',T('#cdif'),lambda s:'$10.000' in s); g.click('#ssave'); W(); es('Saldo conciliado',T('.plast.det .big'),'$840.000')
    # mensajes
    g.click('#gear'); g.click('[data-hoja=msg]'); g.fill('#mtxt','Bancolombia informa compra por $35.000 en EXITO con tarjeta terminada en 1234'); g.click('#ssave'); W(80); es('Mensaje: vista previa',(g.input_value('#a'),g.input_value('#n'),'Revisa' in T('.est >> nth=0')),('$35.000','Exito',True)); foto('13-mensaje'); g.click('#sform [data-set=acc]:has-text("Bancolombia")'); g.click('#ssave'); W(); es('No guarda el mensaje completo','terminada' in g.evaluate('window.name'),False)
    g.click('#gear'); g.click('[data-hoja=msg]'); g.fill('#mtxt','Bancolombia informa compra por $35.000 en EXITO con tarjeta terminada en 1234'); g.click('#ssave'); W(80); es('Mensaje repetido avisa',T('.est >> nth=0'),lambda s:'Puede ser el mismo' in s); g.click('#sclose')
    # topes
    tab('cuentas'); g.click('.plast:has-text("Nequi") [data-det] >> nth=1'); g.click('#dtop [data-acc]'); g.fill('#tope','100000'); g.click('#ssave'); W(); g.click('#dtop [data-new=g]'); g.fill('#a','92000'); g.click('#ssave'); W(); es('Tope: alerta al 90%',T('#toast'),lambda s:'92%' in s)
    # fallo de guardado
    g.evaluate('__falla(2)'); tab('inicio'); a=disp(); g.fill('#qtext','cafe 4.000 con bancolombia'); g.press('#qtext','Enter'); W(300); es('Si falla, no dice guardado',(T('#toast'),T('#note')),lambda s:'No se guardó' in s[0] and 'Reintentar' in s[1]); es('Y el saldo no miente',disp(),a); g.evaluate('__falla(0)'); g.click('[data-reintenta]'); W(); es('Reintentar lo guarda',(disp()!=a,g.is_visible('#note')),(True,False))
    # eliminar y recuperar
    tab('movs'); g.fill('#msearch','cafe'); W(80); g.click('#mlist [data-mov]'); g.click('[data-versi]'); g.click('[data-elim]'); W(); tab('inicio'); es('Eliminar recalcula',disp(),a); g.click('#gear'); g.click('[data-hoja=papel]'); g.click('[data-vuelve]'); W(); es('Recuperar un eliminado',disp()!=a,True)
    # 10 corregir todo a la vez
    antes=len(movs()); tab('movs'); g.click('#mlist [data-mov]'); g.click('[data-editar]'); g.fill('#a','6000'); g.fill('#d',d(-40)); g.click('#sform [data-set=acc]:has-text("Nequi")'); g.click('#ssave'); W(); es('Prueba 10: sin duplicados',len(movs()),antes); x=[m for m in movs() if m['n']=='Cafe'][0]; es('Prueba 10: guarda la versión anterior',(x['a'],x['h'][-1]['a']),(6000,4000)); g.fill('#msearch','')
    # 8 persistencia
    tab('inicio'); a=(disp(),len(movs())); g.goto(U); W(300); entrar(); pin('1234'); W(900); es('Prueba 8: al reabrir todo sigue',(disp(),len(movs())),a)
    # copia
    g.click('#gear'); g.click('#bcopia'); W(); cop=g.evaluate('__bajado.d'); es('Copia sin claves',('hash' in cop,'milo-y-dorito' in cop),(False,True)); g.click('#sclose')
    for t in ('progreso','cal','cuentas','movs'): tab(t); foto('t-'+t,True)
    # 9 usuarios
    g.click('#salir'); W(); g.click('[data-g=volver]'); g.click('[data-g=crear]'); crear('Otra','4321'); es('Prueba 9: otro usuario empieza vacío',T('#hi'),lambda s:'Armemos' in s); open('/tmp/copia.json','w').write(cop); g.click('#gear'); g.set_input_files('#frest','/tmp/copia.json'); W(500); es('Restaurar una copia da los mismos saldos',disp(),a[0]); g.click('#gear'); g.set_input_files('#frest','/tmp/copia.json'); W(300); es('Restaurar dos veces no duplica',T('#toast'),lambda s:'Ya tenías todo' in s)
    e2=c.new_page(); e2.goto('about:blank'); e2.evaluate("x=>{window.name=x}",g.evaluate('window.name')); e2.add_init_script("window.__quien='u2';"+MOCK); e2.goto(U); e2.wait_for_timeout(300); e2.click('[data-g=entrar]'); e2.wait_for_timeout(800); es('Prueba 9: otra cuenta de Claude no ve usuarios ni datos',e2.inner_text('#gate h1'),'Crea tu usuario'); e2.close()
    # demo, tamaños
    g.click('#gear'); g.click('[data-demo="1"]'); W(200)
    for t in ('inicio','movs','cuentas','cal','progreso'): tab(t); foto('d-'+t,True)
    for w in (320,360,390,700,1280):
        g.set_viewport_size({'width':w,'height':844}); 
        for t in ('inicio','movs','cuentas','cal','progreso'):
            tab(t); a=g.evaluate('document.documentElement.scrollWidth'); 
            if a>w: es(f'Cabe en {w}px: {t}',a,w)
        tab('cuentas'); 
        for i in range(g.locator('.abre').count()):
            g.locator('.abre').nth(i).click(position={'x':30,'y':60}); W(60); a=g.evaluate('document.documentElement.scrollWidth')
            if a>w: es(f'Detalle {i} cabe en {w}px',a,w)
            if w==1280 and i==2: foto('d-ancho-det')
            g.click('[data-volver]'); W(40)
        if w==1280: tab('inicio'); foto('d-ancho')
    es('Sin errores de código',er,[]); b.close()
print(f'\n{len(fallos)} fallos'); raise SystemExit(bool(fallos))
