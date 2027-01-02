/* ===== config.js ===== */
/* إعدادات الحسابات والمزامنة (اختياري).
   اتركها فارغة = الموقع يعمل كما هو: كل شيء محلي ولا يظهر أي زر حساب.
   لتفعيل الحسابات: املأ القيمتين من Supabase → Project Settings → API
   (انظر README → «تفعيل الحسابات»).
   مفتاح anon عام بطبيعته ومحميّ بقواعد RLS في قاعدة البيانات — ليس سرًّا.
   أما service_role فلا يوضع هنا أبدًا. */
window.KN_CONFIG = {
  supabaseUrl:     'https://lrmotrnfqqljqxnkqmnb.supabase.co',   // المشروع: karriere-navigator، فرانكفورت
  supabaseAnonKey: 'sb_publishable_j0FBjeSGhbIW7YBb6LfVSg_oGoIprj2',   // مفتاح عام (publishable)

  /* الدفع (Lemon Squeezy) — يعمل فقط مع الحسابات، ويتفعّل حين يوجد رابط دفع واحد على الأقل.
     checkoutUrl: رابط الشراء من Lemon Squeezy → Products → Share (مثال: https://متجرك.lemonsqueezy.com/buy/xxxxxxxx-...)
     portalUrl:   صفحة إدارة الاشتراك والإلغاء → https://متجرك.lemonsqueezy.com/billing
     الأسعار تُعرض كنص فقط؛ السعر الفعلي هو ما تضبطه في Lemon Squeezy. */
  /* الكتابة بالذكاء الاصطناعي (سيرة + رسالة من إعلان الوظيفة): true بعد نشر الدالة supabase/functions/ai-tailor
     (انظر README → «تفعيل الذكاء الاصطناعي»). مع false تعمل المسودة المحلية فقط. */
  ai: false,

  portalUrl: '',
  plans: [
    { id:'monthly', ar:'شهري', price:'4,99 €', per:'/ شهر', checkoutUrl:'' },
    { id:'yearly',  ar:'سنوي', price:'29 €',   per:'/ سنة', note:'الأوفر', checkoutUrl:'' }
  ]
};
const KN_ACCOUNTS = !!(window.KN_CONFIG.supabaseUrl && window.KN_CONFIG.supabaseAnonKey);
const KN_AI = KN_ACCOUNTS && !!window.KN_CONFIG.ai;
const KN_PAY = KN_ACCOUNTS && window.KN_CONFIG.plans.some(p=>p.checkoutUrl);
