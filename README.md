# Finanzas con Milo y Dorito

App personal para anotar ingresos y gastos, llevar cuentas y tarjetas de crédito, y saber cuánto queda después de los próximos pagos.

## Archivos

- `index.html`: la app completa, en un solo archivo.
- `src/head.html`: estructura y estilos.
- `src/cats.js`: dibujos de Milo y Dorito.
- `src/core.js`: cálculos de saldos, cuotas, proyección y lectura de texto.
- `src/app.js`: pantallas, formularios y guardado.
- `build.sh`: une `src/` en `index.html`. Ejecútalo después de cambiar algo en `src/`.

## Guardado de datos

La app guarda los datos con la base de datos de los artefactos de Claude. Si abres `index.html` fuera de Claude, funciona, pero lo que anotes se borra al cerrar.

Este repositorio contiene solo código, sin datos financieros.
