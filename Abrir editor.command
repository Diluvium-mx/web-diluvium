#!/bin/zsh
# Doble clic: enciende el editor de la página (npm run dev) y lo abre en Google Chrome.
# Deja abierta esta ventana de Terminal mientras usas el editor: si la cierras, el editor se apaga.
# Si el editor ya estaba encendido, solo abre Chrome.

cd "$(dirname "$0")" || exit 1
[ -f ~/.zprofile ] && source ~/.zprofile
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

DIRECCION="http://localhost:3100/editor"

if lsof -nP -iTCP:3100 -sTCP:LISTEN >/dev/null 2>&1; then
  if [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 90 "$DIRECCION")" != "500" ]; then
    echo "El editor ya estaba encendido. Abriendo Chrome…"
    open -a "Google Chrome" "$DIRECCION"
    exit 0
  fi
  # Encendido pero todas las páginas dan error 500 (pasó el 26-nov-2026: un archivo de la memoria del servidor quedó
  # a medio escribir). Se apaga, se borra esa memoria (.next/dev; Next.js la vuelve a crear) y se enciende de nuevo.
  echo "El editor estaba encendido pero con un error. Lo reinicio…"
  pkill -f "$PWD/node_modules/.bin/next dev" 2>/dev/null
  kill $(lsof -nP -t -iTCP:3100 -sTCP:LISTEN) 2>/dev/null
  sleep 2
  rm -rf .next/dev
fi

# Si la memoria del servidor quedó a medio escribir, se borra antes de encender (Next.js la vuelve a crear).
if [ -f .next/dev/prerender-manifest.json ] && ! node -e 'JSON.parse(require("fs").readFileSync(".next/dev/prerender-manifest.json","utf8"))' 2>/dev/null; then
  echo "Limpiando la memoria del editor…"
  rm -rf .next/dev
fi

echo "Encendiendo el editor… (deja esta ventana abierta mientras lo usas)"
# Cuando el editor responda, se abre en Chrome.
( until curl -s -o /dev/null "$DIRECCION"; do sleep 1; done; open -a "Google Chrome" "$DIRECCION" ) &
npm run dev
