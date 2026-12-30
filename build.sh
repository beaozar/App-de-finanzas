#!/usr/bin/env bash
# Une los archivos de src/ en un solo index.html
set -euo pipefail
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>'; echo '{'; cat src/cats.js src/core.js src/app.js; echo '}'; echo '</script>'; echo '</body></html>'; } > index.html
