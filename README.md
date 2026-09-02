# Karriere Navigator — بنية الموقع

موقع صفحة واحدة (SPA) ثنائي اللغة (عربي/ألماني) يعمل بالكامل في المتصفح
بدون أي خادم خلفي. كل البيانات تُحفظ محليًا في `localStorage`.

## النشر على GitHub Pages

الموقع ثابت بالكامل (static) — لا يحتاج بناء. `index.html` في الجذر يكفي.

```bash
cd "Meine Website"
git init -b main
git add .
git commit -m "Karriere Navigator — erste Version"
git remote add origin https://github.com/<اسم-المستخدم>/<اسم-المستودع>.git
git push -u origin main
```

ثم في GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `root`** → Save.
بعد دقيقة يصير الموقع على `https://<اسم-المستخدم>.github.io/<اسم-المستودع>/`.

- ملف `.nojekyll` موجود ليتخطّى GitHub معالجة Jekyll.
- `.gitignore` يستبعد `dist/` و `*.bak` و `.DS_Store` و `.claude/` — فلا تُرفع إلى GitHub.
- `karriere-navigator_7.original.html.bak` يبقى على جهازك فقط كنسخة أمان (غير مرفوع).
- لا حاجة لملف 404: التطبيق يعمل كله من `index.html` بدون توجيه عبر الروابط.

## التشغيل محليًا

```bash
cd "Meine Website"
python3 -m http.server 8777
# ثم افتح: http://localhost:8777/index.html
```

## الملفات

```
index.html            الصفحة الرئيسية — <head> + الهيكل + ربط الأصول فقط
assets/
  css/styles.css      نظام التصميم كامل (19 طبقة، انظر الفهرس أسفله)
  js/                 منطق التطبيق — 33 وحدة تُحمّل بالترتيب الرقمي
dist/
  karriere-navigator.html   نسخة ملف-واحد للمشاركة (تُولَّد عبر build.sh)
build.sh              يعيد تجميع كل شيء في ملف dist واحد
karriere-navigator_7.original.html.bak   النسخة الأصلية قبل التقسيم
```

> الترتيب الرقمي لملفات `assets/js` **مهم** — الوحدات تتشارك نطاقًا عامًا واحدًا،
> و`33-p21_boot.js` يجب أن يبقى الأخير (يستدعي `renderNav()` و `go('home')`).

## فهرس وحدات JavaScript

| # | ملف | المحتوى |
|---|-----|---------|
| 01 | p3_careers | قاعدة معرفة المهن والمجالات (`CAREERS`, `FIELDS`) |
| 02 | p4_content | نصوص شرح المسارات (`CONTENT`) |
| 03 | p11_data2 | روابط ومصادر رسمية، قوانين الإقامة، منظمات التطوع |
| 04 | p5_core | النواة: الحالة `S`، `save()`، `go()`، `esc()`، `ic()` |
| 05 | p6_screens1 | الرئيسية، onboarding، معالج التشخيص |
| 06 | p7_search | شاشة البحث عن عمل/تدريب |
| 07 | p8a_read | قارئ المستندات |
| 08 | p8_cv | بناء ومراجعة السيرة الذاتية |
| 09 | p9_screens2 | رسالة التقديم، تحضير المقابلة، متتبّع الطلبات |
| 10 | p10_export | تصدير التقرير الكامل PDF/طباعة |
| 11 | p12_screens3 | شاشات إضافية (لوحة التقدّم) |
| 12 | p13_grants | المنح والدعم المالي |
| 13–15 | p14a/b/c_glossary | قاموس المصطلحات + واجهته |
| 16–20 | p15a–e_berufe | بطاقات المهن التفصيلية |
| 21 | p16_legal | الصفحات القانونية / عن المنصة |
| 22–23 | p17a/b_interview | بنك أسئلة المقابلة |
| 24 | p18_berufe_ui | واجهة تصفّح المهن |
| 25 | p19_ivbank_ui | واجهة بنك المقابلات |
| 26 | p20_jobs_gehalt | حاسبة الرواتب والحزمة |
| 27 | p20b_printall | طباعة كل الأقسام |
| 28 | p22_wege | المسارات (Umschulung، Quereinstieg، EQ…) |
| 29 | p23_weiter | التعليم المستمر (Weiterbildung) |
| 30 | p24_saetze | جمل وعبارات جاهزة |
| 31 | p25_leben | الحياة في ألمانيا (سكن، تطوع…) |
| 32 | p26_home | مكوّنات الصفحة الرئيسية |
| 33 | p21_boot | الإقلاع — يجب أن يبقى الأخير |

## فهرس طبقات CSS (`assets/css/styles.css`)

1 tokens · 2 base · 3 typography · 4 layout · 5 nav · 6 buttons · 7 forms ·
8 cards · 9 badges · 10 alerts · 11 progress · 12 wizard · 13 dashboard ·
14 timeline · 15 data · 16 states · 17 motion · 18 responsive · 19 print

قاعدة النظام: لا لون ولا مقاس مكتوب داخل مكوّن — كل شيء من متغيّرات `:root`.

## كيف أغيّر شيئًا؟

- **لون أو مسافة** → `assets/css/styles.css` طبقة 1 (tokens).
- **نص مهنة أو راتب** → `assets/js/01-p3_careers.js`.
- **رابط رسمي** → `assets/js/03-p11_data2.js`.
- **شاشة كاملة** → الوحدة المقابلة في الجدول أعلاه.
- بعد أي تعديل: حدّث الصفحة، وإن أردت نسخة مشاركة شغّل `./build.sh`.

## الأمان

- لا `eval` ولا `fetch` ولا نداءات خارجية — الخط الوحيد من Google Fonts.
- ترويسة `Content-Security-Policy` في `index.html` تمنع أي سكربت خارجي.
- كل الروابط الخارجية تستخدم `rel="noopener noreferrer"`.
- كل إدخال مستخدم يمرّ عبر `esc()` قبل الإدراج في DOM.
- لا بيانات شخصية تُرسل لأي جهة — كل شيء في متصفح المستخدم فقط.
