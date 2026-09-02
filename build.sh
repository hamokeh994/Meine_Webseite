#!/usr/bin/env bash
# يعيد تجميع الموقع في ملف واحد قابل للمشاركة: dist/karriere-navigator.html
# الاستخدام:  ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist
OUT=dist/karriere-navigator.html
{
  # كل ما قبل وسم ربط الـCSS
  sed -n '1,/assets\/css\/styles.css/p' index.html | sed '$d'
  echo '<style>'
  cat assets/css/styles.css
  echo '</style>'
  # جسم الصفحة حتى قبل أول وسم <script src>
  sed -n '/<\/head>/,/<script src=/p' index.html | sed '1d;$d'
  echo '<script>'
  for f in assets/js/*.js; do echo "/* --- $f --- */"; cat "$f"; echo; done
  echo '</script>'
  echo '</body>'
  echo '</html>'
} > "$OUT"
echo "تم: $OUT ($(wc -c < "$OUT") بايت)"
