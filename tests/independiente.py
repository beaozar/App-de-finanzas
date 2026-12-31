"""Abre sitio/ con un Supabase simulado y revisa entrada con Google, guardado, recarga y cierre de sesión."""
import os,http.server,threading,functools
from playwright.sync_api import sync_playwright
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sitio')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=S)); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{srv.server_port}/'
FALSO='''window.supabase={createClient(){const L=localStorage,g=()=>JSON.parse(L.t||'{}'),mg=(a,b)=>{for(const k in b)a[k]=b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])&&a[k]?mg(a[k],b[k]):b[k];return a};let cb;const ses=()=>L.u?{user:{id:L.u}}:null;
return{auth:{getSession:async()=>({data:{session:ses()}}),onAuthStateChange:f=>cb=f,signInWithOAuth:async o=>{L.prov=o.provider;L.u='u1';cb('SIGNED_IN',ses());return{}},signOut:async()=>{delete L.u;cb('SIGNED_OUT',null)}},channel:()=>({on(){return this},subscribe(){}}),
rpc:async(n,a)=>{const t=g(),k=a.p_col+'|'+a.p_id;if(a.p_modo=='cambia'&&!t[k])return{error:{code:'P0002'}};t[k]=a.p_modo=='pone'||!t[k]?a.p_data:mg(t[k],a.p_data);L.t=JSON.stringify(t);return{data:t[k]}},
from:()=>{const f={};let uno;const q={select:()=>q,eq:(k,v)=>(f[k]=v,q),order:()=>q,range:()=>q,maybeSingle:()=>(uno=1,q),update:()=>q,then:(ok)=>{const t=g(),r=Object.keys(t).filter(k=>k.startsWith(f.col+'|')&&(!f.id||k==f.col+'|'+f.id)).map(k=>({id:k.split('|')[1],data:t[k]}));return Promise.resolve({data:uno?r[0]||null:r}).then(ok)}};return q}}}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=b.new_context(viewport={'width':390,'height':844}); c.route('**/supabase.js',lambda r:r.fulfill(body=FALSO,content_type='text/javascript')); c.route('https://**',lambda r:r.abort())
    g=c.new_page(); g.set_default_timeout(5000); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto(U); g.wait_for_timeout(500); pin=lambda s:[g.click(f'.pad [data-n="{x}"]') for x in s]
    assert g.is_visible('#google'); g.screenshot(path='/tmp/f/google.png'); g.click('#google button'); g.wait_for_timeout(300); assert not g.is_visible('#google') and g.evaluate('localStorage.prov')=='google'
    g.click('[data-g=entrar]'); g.wait_for_timeout(800); g.fill('#gname','Ana'); g.click('[data-g=sigue]'); pin('1234'); g.wait_for_timeout(500); pin('1234'); g.wait_for_timeout(900)
    g.click('nav [data-tab=cuentas]'); g.click('#s-cuentas [data-newacc=cash] >> nth=0'); g.fill('#name','Banco'); g.fill('#now','500000'); g.click('#ssave'); g.wait_for_timeout(300); g.click('nav [data-tab=inicio]'); g.fill('#qtext','almuerzo 20.000'); g.press('#qtext','Enter'); g.wait_for_timeout(300); assert g.inner_text('.hero .big')=='$480.000'
    g.reload(); g.wait_for_timeout(500); g.click('[data-g=entrar]'); g.wait_for_timeout(800); pin('1234'); g.wait_for_timeout(900); assert g.inner_text('.hero .big')=='$480.000'
    g.click('#sale'); g.wait_for_timeout(700); assert g.is_visible('#google'); assert er==[],er; b.close(); print('ok: Google, guardado, recarga y salida')
