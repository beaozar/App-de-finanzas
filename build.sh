#!/usr/bin/env bash
# Une los módulos de src/ en un solo index.html. Todo vive en un mismo bloque, en el orden de su número.
set -euo pipefail
cd "$(dirname "$0")"
{ cat src/00-pagina.html; echo '<script>'; echo '{'; cat src/[0-9]*.js; echo '}'; echo '</script>'; echo '</body></html>'; } > index.html
