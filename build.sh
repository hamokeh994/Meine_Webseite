#!/usr/bin/env bash
# يعيد تجميع الموقع في ملف واحد قابل للمشاركة: dist/karriere-navigator.html
# الاستخدام:  ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
# رقم نسخة لكل ملف (من محتواه) حتى لا يعرض المتصفح ملفات قديمة بعد التحديث
python3 - <<'PY'
import re,hashlib
h=open('index.html',encoding='utf-8').read()
def v(m): return '%s?v=%s"' % (m[1], hashlib.md5(open(m[2],'rb').read()).hexdigest()[:8])
n=re.sub(r'((?:src|href)="(assets/[^"?]+\.(?:js|css)))(?:\?v=\w+)?"', v, h)
if n!=h: open('index.html','w',encoding='utf-8').write(n)
PY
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
