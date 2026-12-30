# Finanzas con Milo y Dorito

App personal para anotar ingresos y gastos, llevar cuentas y tarjetas de crédito, y saber cuánto queda después de los próximos pagos. Incluye deudas quincenales, intereses aproximados, usuarios con clave de 4 números, sonidos y color rosado o azul.

## Archivos

- `index.html`: la app completa, en un solo archivo.
- `src/head.html`: estructura, estilos y pantalla de entrada.
- `src/cats.js`: dibujos de Milo y Dorito.
- `src/core.js`: cálculos de saldos, cuotas, intereses, proyección y lectura de texto.
- `src/app.js`: pantallas, formularios y guardado.
- `src/sound.js`: maullidos y sonidos, generados sin archivos de audio.
- `src/gate.js`: entrada con la patita, usuarios y clave.
- `build.sh`: une `src/` en `index.html`. Ejecútalo después de cambiar algo en `src/`.

## Guardado de datos

La app guarda los datos con la base de datos de los artefactos de Claude. Si abres `index.html` fuera de Claude, funciona, pero lo que anotes se borra al cerrar.

Este repositorio contiene solo código, sin datos financieros.
