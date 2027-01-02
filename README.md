# Karriere Navigator — بنية الموقع

موقع صفحة واحدة (SPA) ثنائي اللغة (عربي/ألماني) يعمل بالكامل في المتصفح
بدون أي خادم خلفي. كل البيانات تُحفظ محليًا في `localStorage`.
حسابات المزامنة بين الأجهزة **اختيارية ومغلقة افتراضيًا** (انظر «تفعيل الحسابات»).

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
| 32j | p35_worldmap | خريطة الفروقات: استكشف · «سفرة» · تحدَّ نفسك |
| 32k | p36_travel_data | بيانات سفرة: العواصم، نقاط العبور الحدودية، شبكة الممرات البحرية |
| 32l | p37_travel | منطق سفرة: زمن الجو/البر/البحر، تلوين الخريطة، السباق |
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

## الحسابات (مفعّلة في `00-config.js`)

المشروع: `karriere-navigator` في Supabase، المنطقة **Frankfurt (eu-central-1)**، والجداول من `supabase/schema.sql`.
لإيقاف الحسابات أفرغ `supabaseUrl` و`supabaseAnonKey`. لا تضع مفتاح `service_role`/`secret` في الموقع أبدًا.

قبل النشر للعامة:

1. خدمة إرسال (Brevo): Authentication → Emails → SMTP Settings. بدونها يصل البريد لأعضاء المشروع فقط.
2. قالبا «Magic link or OTP» و«Confirm sign up»: أضف `{{ .Token }}` ليصل الرقم مع الرابط.
3. اتفاقية معالجة البيانات (DPA/AVV) مع Supabase وBrevo — نص Datenschutz (البند 4a) يذكرها.

كيف تعمل المزامنة: `32e-p30_account.js` — دخول برقم أو رابط يصل بالبريد، بلا كلمة سر، حفظ كائن الحالة `S` في جدول
`profiles` بعد ثانيتين من آخر تعديل، وعند تعارض بين جهاز وحساب يختار المستخدم ونُبقي نسخة احتياطية
محلية. جدول `entitlements` لحالة الاشتراك: القراءة فقط من المتصفح، والكتابة من webhook الدفع لاحقًا.

## تفعيل الدفع (اختياري، يحتاج الحسابات أولًا)

بلا رابط دفع في `00-config.js` لا يوجد قفل ولا أزرار ولا صفحات اشتراك. المنطق:
المجاني = كل شيء عدا التصدير؛ **Pro = التصدير** (Word وPDF والطباعة). الإشعارات القانونية تبقى مجانية.
لتغيير ما هو مدفوع عدّل `32f-p31_pro.js` (الدالتان `printBlock`/`saveFile` المغلّفتان).

1. أنشئ حساب [Lemon Squeezy](https://lemonsqueezy.com) ومتجرًا، ثم منتجًا باشتراك (شهري وسنوي).
   فعّل ضريبة القيمة المضافة عندهم (هم البائع المسجَّل ويتكفّلون بالفوترة والضريبة الأوروبية).
2. شغّل `supabase/payments.sql` في SQL Editor.
3. انشر الدالة (تحتاج [Supabase CLI](https://supabase.com/docs/guides/cli)):
   ```bash
   supabase functions deploy lemonsqueezy-webhook --no-verify-jwt
   supabase secrets set LEMONSQUEEZY_WEBHOOK_SECRET=اختر-سرًا-طويلًا-عشوائيًا
   ```
4. Lemon Squeezy → Settings → Webhooks → Add: الرابط
   `https://<مشروعك>.supabase.co/functions/v1/lemonsqueezy-webhook`، نفس السر، والأحداث: كل أحداث `subscription_*`.
5. في كل منتج: Share → انسخ رابط الشراء إلى `plans[].checkoutUrl`، وانسخ رابط
   `https://<متجرك>.lemonsqueezy.com/billing` إلى `portalUrl` في `00-config.js`.
   ولرجوع المشتري تلقائيًا للموقع ضع رابط موقعك كـ «Confirmation button link» في إعدادات المنتج.
6. جرّب أولًا في **Test mode** ببطاقة الاختبار 4242 4242 4242 4242، ثم بدّل إلى Live.
7. قبل الإطلاق: Gewerbeanmeldung، وملء `IMPRINT.vatNote` (Kleinunternehmer أو USt-IdNr.)،
   ومراجعة `bedingungen` (مسودة) مع مختص.

الأمان: المتصفح لا يكتب حالة الاشتراك أبدًا؛ فقط الـwebhook (بعد التحقق من توقيع HMAC) عبر service_role.

## تفعيل الذكاء الاصطناعي (اختياري)

أداة «سيرة ورسالة من إعلان» تعمل دائمًا بمحرّك **محلي مجاني** (تحليل الإعلان وإعادة ترتيب خبراتك). النص الكامل بالذكاء الاصطناعي
يحتاج الحسابات + مفتاح Claude API على الخادم (لا يوضع المفتاح في المتصفح أبدًا):

1. نفّذ `supabase/ai.sql` في SQL Editor (جدول حدّ الاستخدام اليومي).
2. أنشئ مفتاحًا من console.anthropic.com (واضبط سقف إنفاق شهري هناك)، ثم:
   ```bash
   supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
   supabase functions deploy ai-tailor
   ```
   اختياري: `ANTHROPIC_MODEL` (الافتراضي `claude-opus-5-5`؛ ضع `claude-sonnet-5-5` لتكلفة أقل)، `AI_DAILY_LIMIT` (5 مجانًا)،
   `AI_DAILY_LIMIT_PRO` (30)، `AI_REQUIRE_PRO=true` ليصير حصريًا للمشتركين، `ALLOWED_ORIGIN` (رابط موقعك).
3. في `00-config.js` اجعل `ai: true`. يظهر زر «اكتب بالذكاء الاصطناعي» وبند Datenschutz 4c تلقائيًا.

ضمانات التصميم: لا يُرسَل اسم المستخدم ولا بريده ولا هاتفه ولا عنوانه؛ الدالة تتحقق من تسجيل الدخول وتفرض حدًّا يوميًا؛
التعليمات تمنع اختراع أي خبرة أو مهارة وتُظهر الفجوات؛ وتعامل الإعلان كبيانات لا كأوامر. لم تُختبر الدالة مقابل API حقيقي
في بيئة التطوير — جرّبها بحساب تجريبي قبل الإطلاق.

## الأمان

- لا `eval`. النداءات الخارجية الوحيدة (عند تفعيل الحسابات فقط) إلى `*.supabase.co`.
- ترويسة `Content-Security-Policy` في `index.html` تمنع أي سكربت خارجي.
- كل الروابط الخارجية تستخدم `rel="noopener noreferrer"`.
- كل إدخال مستخدم يمرّ عبر `esc()` قبل الإدراج في DOM.
- لا بيانات شخصية تُرسل لأي جهة — كل شيء في متصفح المستخدم فقط.

## النشر على Vercel (بدون بناء)

الموقع ثابت: `index.html` + مجلد `assets/` في جذر المستودع، وملف `vercel.json` يضبط ذلك (ولا يوجد build).
`.vercelignore` يمنع نشر `supabase/` و`build.sh` و`dist/`.

1. ارفع المستودع إلى GitHub (انظر أعلاه).
2. في vercel.com: **Add New → Project → Import Git Repository** → اختر المستودع → **Framework Preset: Other** → Deploy.
3. أي `git push` إلى `main` ينشر نسخة جديدة تلقائيًا.

أو من الطرفية (يلزم Node): `npx vercel --prod` داخل مجلد المشروع.

## النشر

الموقع: https://karriere-navigator.github.io/ (المستودع `karriere-navigator/karriere-navigator.github.io`).
`./deploy.sh` يرفع `index.html` و`assets/` من آخر commit إليه. العنوان القديم
(`hamokeh994.github.io/Meine_Webseite/`) يُحدَّث بـ `git push origin main` ويحوّل الزوار إلى الجديد
(`assets/js/32zzzzzzzzzz-p70_move.js`).
