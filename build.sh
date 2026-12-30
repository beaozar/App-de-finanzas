#!/usr/bin/env bash
# Une los archivos de src/ en un solo index.html
set -euo pipefail
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>'; echo '{'; cat src/cats.js src/core.js; awk '/^\/\* -+ datos/{while((getline l < "src/sound.js")>0)print l; print ""} {print}' src/app.js | awk '/^function start\(d\)/{while((getline l < "src/gate.js")>0)print l; print ""} {print}'; echo '}'; echo '</script>'; echo '</body></html>'; } > index.html
