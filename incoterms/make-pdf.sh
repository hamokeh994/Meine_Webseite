#!/bin/bash
# يولّد ملفات PDF من الصفحة نفسها. شغّله بعد أي تعديل على النصوص أو الرسومات.
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT=4199; TMP=$(mktemp -d)
python3 -m http.server $PORT >/dev/null 2>&1 & SRV=$!
trap 'kill $SRV; rm -rf "$TMP"' EXIT
sleep 1
for L in ar de en; do
  mkdir -p pdf/$L
  for C in ALL EXW FCA FAS FOB CFR CIF CPT CIP DAP DPU DDP; do
    N=$([ $C = ALL ] && echo Incoterms || echo Incoterms-$C)
    "$CHROME" --headless --user-data-dir="$TMP" --no-pdf-header-footer --virtual-time-budget=4000 \
      --print-to-pdf="pdf/$L/$N.pdf" "http://localhost:$PORT/?lang=$L&pdf=$C" 2>/dev/null
  done
done
ls pdf/*/*.pdf | wc -l
