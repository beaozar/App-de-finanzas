# Finanzas con Milo y Dorito

App personal de ingresos, gastos, cuentas, tarjetas, préstamos y pagos, con dos gatos. Funciona de dos maneras con el mismo código:

- **Dentro de Claude** (la versión en uso): `index.html` y `xlsx.full.min.js`. Guarda en la base privada del artefacto.
- **Independiente**, con Google y Supabase: carpeta `independiente/`. Está preparada y probada en local, sin desplegar.

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/00-pagina.html` | Estructura y estilos |
| `src/01-gatos.js`, `12-sonidos.js` | Dibujos, animaciones y sonidos |
| `src/02-finanzas.js` | Todos los cálculos, sin pantallas ni guardado |
| `src/03-texto.js` | Lee frases y mensajes de bancos |
| `src/10-base.js`, `11-datos.js` | Categorías, estado, guardado, reintentos |
| `src/20-pantallas.js`, `30-movimientos.js`, `45-detalle.js`, `50-calendario.js`, `55-progreso.js` | Pantallas |
| `src/60-formularios.js`, `70-eventos.js` | Formularios y botones |
| `src/75-excel.js`, `76-plan-y-recibo.js`, `77-mensajes.js`, `78-respaldo.js` | Importar, plan de deudas, foto, mensajes, copias |
| `src/90-entrada.js`, `99-arranque.js` | Usuarios, clave, atajos del widget |

## Ejecutar y probar

```
bash build.sh                       # arma index.html
node --test tests/finanzas.test.js tests/texto.test.js
python3 tests/navegador.py          # recorrido en Chrome (pip install playwright)
cd independiente && npm ci && cd .. && node --test tests/base-datos.test.js
bash independiente/armar.sh && python3 tests/independiente.py
```

Abrir `index.html` suelto funciona, pero no guarda.

## Estructura de datos

Valores en pesos enteros (el capital original de un préstamo admite centavos). Todos los campos nuevos son opcionales: **no hay migración que ejecutar**, y un movimiento sin `balanceEffect` se trata como `"apply"`.

- **Movimiento**: `id, t (g|i|x), a, d, acc, to, cat, n, q`. Nuevos: `balanceEffect ("apply"|"already_applied")`, `debtPending`, `debtQ`, `debtFrom` (parte de una compra vieja que aún se debe), `fx` + `fd` (pago fijo y vencimiento que cubre), `xc`/`xe` (abono a capital), `src` (origen), `h` (hasta 5 versiones anteriores), `del` (eliminado, recuperable).
- **Cuenta**: nuevos `l4` (últimos 4), `tope`, `conc[]` (conciliaciones), `ext` (extracto confirmado), y para préstamos `cap0, start, n, paid0, next0, rateOk`.
- **Pago fijo**: nuevos `d1, d2` (quincena) y `skip[]` (vencimientos cancelados).
- **Meta**: nuevos `res` (plata apartada) y `h[]` (historial del ahorro).

## Desplegar la versión independiente

Se eligió Supabase porque reúne Postgres, entrada con Google y permisos por fila: la separación entre personas la aplica la base de datos, no la página. No hace falta un servidor propio.

1. Crea un proyecto en supabase.com.
2. En **SQL Editor**, pega y ejecuta `independiente/base.sql`.
3. En **Google Cloud Console**, crea un cliente OAuth de tipo aplicación web. Como URI de redirección usa la que muestra Supabase en **Authentication > Providers > Google**.
4. Pega el identificador y el secreto de Google en esa pantalla de Supabase. Nunca en este código.
5. En **Authentication > URL Configuration**, agrega la dirección donde vivirá la app.
6. En `independiente/configuracion.js`, pon la URL del proyecto y la clave **pública**. Nunca la clave secreta (`service_role`).
7. Ejecuta `bash independiente/armar.sh` y sube la carpeta `sitio/` a un alojamiento de páginas estáticas con HTTPS.
8. Pasa tus datos: en la app de Claude, **Ajustes > Descargar copia**; en la nueva, **Ajustes > Restaurar**.
9. Entra con dos cuentas de Google distintas y comprueba que ninguna ve los datos de la otra.

Para borrar una clave de 4 números olvidada, ejecuta en SQL Editor, con el nombre del usuario:
`update documentos set data = data - 'hash' where col = 'raiz' and data->>'k' = 'prof' and data->>'name' = 'NOMBRE';`

La lectura de fotos y la clasificación con Claude solo funcionan dentro de Claude.

## Seguridad

La clave de 4 números es un bloqueo de pantalla, no protege los datos por sí sola. No se guardan números completos de tarjeta, CVV, claves del banco ni el texto de los mensajes. Este repositorio no contiene datos financieros.
