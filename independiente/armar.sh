#!/usr/bin/env bash
# Crea sitio/ con la app lista para subir a cualquier alojamiento de páginas estáticas.
set -euo pipefail
cd "$(dirname "$0")/.."
bash build.sh
rm -rf sitio && mkdir sitio
[ -d independiente/node_modules/@supabase/supabase-js ] || (cd independiente && npm ci --silent)
cp independiente/node_modules/@supabase/supabase-js/dist/umd/supabase.js independiente/adaptador.js independiente/configuracion.js xlsx.full.min.js sitio/
python3 - <<'PY'
s=open('index.html',encoding='utf-8').read()
def cambia(a,b):
    global s
    assert a in s,a
    s=s.replace(a,b)
cambia('Tus datos están en la cuenta de Claude con la que abriste la app, y ninguna otra cuenta puede leerlos.','Tus datos están en la cuenta de Google con la que entraste, y ninguna otra cuenta puede leerlos desde la app.')
cambia('comparten esta misma cuenta','comparten este mismo dispositivo')
cambia('Aquí no puedo leer fotos. Abre la app desde tu cuenta de Claude, en la versión más reciente.','La lectura de fotos solo funciona en la versión dentro de Claude.')
cambia('Escríbele a Claude en el chat: “olvidé mi clave de la app”.','Pídele a quien administra la app que borre tu clave (está en las instrucciones).')
cambia('Abre la app desde tu cuenta de Claude.','Entra con Google para guardar.')
cambia('le pido a Claude que la clasifique: ve la descripción, no el valor.','la clasificas tú antes de guardar.')
antes='''<style>#google{position:fixed;inset:0;z-index:99;display:grid;place-items:center;text-align:center;background:#ffe3e8;color:#33242b;font-family:Inter,system-ui,sans-serif;padding:24px}#google button{min-height:52px;padding:0 28px;border:0;border-radius:26px;background:#d63369;color:#fff;font:600 17px Inter,system-ui,sans-serif;cursor:pointer}#sale{display:block;margin:24px auto 0;min-height:44px;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer}</style>
<script src="supabase.js"></script><script src="configuracion.js"></script><script src="adaptador.js"></script><script>MiloDorito.arranca(CONFIG)</script>
'''
i=s.rindex('<script>\n{'); s=s[:i]+antes+s[i:]
if not s.lstrip().lower().startswith('<!doctype'): s='<!doctype html>\n'+s
open('sitio/index.html','w',encoding='utf-8').write(s)
PY
echo "Listo: carpeta sitio/"
