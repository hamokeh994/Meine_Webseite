/* ===== p31_pro.js ===== */
/* ================= الاشتراك Pro (Lemon Squeezy) =================
   - مغلق ما لم يوجد رابط دفع في 00-config.js (KN_PAY=false): لا قفل ولا أزرار ولا صفحات.
   - الشراء: رابط Lemon Squeezy يحمل بريد المستخدم ومعرّفه (custom user_id). المتصفح لا يقرّر من هو Pro:
     الـwebhook (supabase/functions/lemonsqueezy-webhook) يكتب في جدول entitlements، والمتصفح يقرأ فقط.
   - الإلغاء وإدارة الدفع: صفحة Lemon Squeezy (portalUrl) — متاحة بلا تسجيل دخول.
   - المجاني: التشخيص والتصفّح والبحث والمعجم والمصادر والحساب والمزامنة.
     المدفوع: كل التصدير (طباعة/PDF وتنزيل Word). الإشعارات القانونية تبقى مجانية دائمًا. */

const PRO_FEATURES = [
  'تنزيل السيرة الذاتية ورسالة التقديم والخطة كملفات Word',
  'الطباعة وحفظ PDF لكل الأقسام (المهن، المقابلات، الرواتب، المنح…)',
  'تصدير المعجم وبطاقات الحفظ',
  'كل ما يُضاف لاحقًا من أدوات التصدير'
];
let _freeExport = false;

function proCfg(){ return (window.KN_CONFIG||{}); }
function proPlans(){ return (proCfg().plans||[]).filter(p=>p.checkoutUrl); }
function proCheckoutUrl(p){
  const u = p.checkoutUrl;
  return u + (u.indexOf('?')<0?'?':'&') +
    'checkout[email]='+encodeURIComponent((AUTH.user&&AUTH.user.email)||'')+
    '&checkout[custom][user_id]='+encodeURIComponent(AUTH.user.id);
}
function proEndLabel(){
  if(!ENT || !ENT.current_period_end) return '';
  return deDatum(new Date(ENT.current_period_end));
}

/* ---------- القفل ---------- */
function requirePro(featureAr){
  if(!KN_PAY || PRO) return true;
  proSheet(featureAr);
  return false;
}
function proSheet(featureAr){
  openSheet('<h3>'+esc(featureAr||'هذه الميزة')+' ضمن Pro</h3>'+
    '<p class="small muted" style="margin-top:8px">التشخيص والتصفّح والبحث والمعجم والمصادر والمزامنة بين أجهزتك كلها مجانية. التصدير هو ما يحتاج Pro.</p>'+
    '<div class="stack" style="margin-top:14px">'+
    '<button class="btn block" onclick="closeSheet();go(\'pro\')">اطّلع على Pro</button>'+
    '<button class="btn ghost block" onclick="closeSheet()">ليس الآن</button></div>');
}
if(KN_PAY){
  const _printBlock = printBlock, _saveFile = saveFile;
  printBlock = function(html, opts){
    if(!_freeExport && !requirePro('الطباعة وحفظ PDF')) return;
    return _printBlock(html, opts);
  };
  saveFile = async function(name, data, fallback){
    if(!_freeExport && !requirePro('تنزيل الملفات')) return false;
    return _saveFile(name, data, fallback);
  };
  /* الإشعارات القانونية مجانية دائمًا */
  const _pl = printLegal, _dl = dlLegalDocx;
  printLegal = function(){ _freeExport = true; try{ _pl(); } finally{ _freeExport = false; } };
  dlLegalDocx = async function(){ _freeExport = true; try{ await _dl(); } finally{ _freeExport = false; } };
}

/* ---------- بطاقة الاشتراك داخل «حسابي» ---------- */
function proCardPart(){
  if(!KN_PAY) return '';
  const portal = proCfg().portalUrl;
  if(PRO){
    const end = proEndLabel();
    const canceled = ENT && ENT.status==='canceled';
    return '<div class="note good" style="margin-top:12px">'+ic('check',18)+'<div><b>اشتراك Pro فعّال</b>'+
      (canceled ? ' — أُلغي ولن يتجدّد، ويبقى فعّالًا حتى <span class="num">'+esc(end)+'</span>.' :
       (end ? ' — يتجدّد/يُراجَع في <span class="num">'+esc(end)+'</span>.' : '.'))+'</div></div>'+
      (portal ? '<div class="row" style="margin-top:10px">'+extLink(portal,'إدارة الاشتراك أو إلغاؤه',true)+'</div>' : '');
  }
  return '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+
    '<button class="btn sm" onclick="go(\'pro\')">رقِّ إلى Pro</button>'+
    '<button class="btn ghost sm" onclick="proRecheck(true)">تحقّق من اشتراكي</button></div>';
}

/* ---------- صفحة Pro ---------- */
SCREENS.pro = function(){
  const plans = proPlans();
  let h = pageHead('Pro — تصدير بلا حدود','التشخيص والتصفّح والبحث والمعجم والمزامنة تبقى مجانية. Pro يفتح كل أدوات التصدير: Word و PDF.','Pro');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  if(!KN_PAY){
    return h+'<div class="note info">'+ic('info',18)+'<div>الاشتراك غير متاح حاليًا.</div></div></div>';
  }
  if(PRO){
    h += '<div class="card pad-lg">'+proCardPart()+'<div class="row" style="margin-top:12px"><button class="btn ghost" onclick="go(\'profile\')">حسابي</button></div></div>';
  } else {
    h += '<div class="card pad-lg"><h3>ماذا يشمل Pro؟</h3><ul class="ticks" style="margin-top:12px">'+
      PRO_FEATURES.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
    if(!AUTH){
      h += '<div class="note info">'+ic('info',18)+'<div>الاشتراك مرتبط بحسابك حتى يعمل على كل أجهزتك. <b>سجّل الدخول أولًا</b>.</div></div>'+
        '<button class="btn lg block" onclick="go(\'profile\')">سجّل الدخول / أنشئ حسابًا</button>';
    } else {
      h += '<div class="grid c2">'+plans.map(p=>
        '<div class="card pad-lg"><div class="row" style="justify-content:space-between"><h3>'+esc(p.ar)+'</h3>'+(p.note?'<span class="pill green">'+esc(p.note)+'</span>':'')+'</div>'+
        '<p style="margin-top:10px"><b class="num" style="font-size:1.6rem">'+esc(p.price)+'</b> <span class="muted">'+esc(p.per||'')+'</span></p>'+
        '<p class="tiny" style="margin-top:6px">السعر شامل ضريبة القيمة المضافة حيث تنطبق. يتجدّد تلقائيًا ويمكنك الإلغاء في أي وقت.</p>'+
        '<a class="btn block" style="margin-top:12px" href="'+esc(proCheckoutUrl(p))+'" target="_blank" rel="noopener noreferrer" onclick="proWatch()">اشترك '+esc(p.ar)+' '+ic('ext',14)+'</a></div>').join('')+'</div>'+
        '<div class="note info">'+ic('info',18)+'<div>بعد الدفع ارجع إلى هذه الصفحة؛ يتفعّل اشتراكك خلال لحظات تلقائيًا. إن لم يحدث اضغط «تحقّق من اشتراكي». <button class="linkbtn" onclick="proRecheck(true)">تحقّق من اشتراكي</button></div></div>';
    }
  }
  h += '<div class="card pad-lg"><h3>معلومات قانونية</h3><ul class="ticks" style="margin-top:10px">'+
    '<li>الدفع والفوترة تتم عبر <b>Lemon Squeezy</b> (البائع المسجَّل — Merchant of Record)، وتنطبق شروطهم على عملية الدفع.</li>'+
    '<li>الاشتراك يتجدّد تلقائيًا حتى تُلغيه. الإلغاء يمنع التجديد القادم، ويبقى Pro فعّالًا حتى نهاية الفترة المدفوعة.</li>'+
    '<li>معلومات حق العدول (Widerruf) للمحتوى الرقمي تظهر لك أثناء الدفع.</li></ul>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+
      '<button class="btn soft sm" onclick="go(\'bedingungen\')">شروط الاستخدام</button>'+
      '<button class="btn soft sm" onclick="go(\'kuendigen\')">إلغاء الاشتراك</button>'+
      '<button class="btn soft sm" onclick="go(\'datenschutz\')">Datenschutz</button></div></div>';
  h += '</div>';
  return h;
};

/* ---------- زر الإلغاء (§ 312k BGB): متاح بلا تسجيل دخول ---------- */
SCREENS.kuendigen = function(){
  const portal = proCfg().portalUrl;
  let h = pageHead('Verträge hier kündigen · إلغاء الاشتراك','تستطيع إلغاء اشتراكك في أي وقت، حتى بدون تسجيل الدخول إلى هذا الموقع.','Kündigung');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><h3>كيف تلغي؟</h3><ol class="steps" style="margin-top:12px">'+
    '<li>اضغط الزر أدناه لتفتح صفحة إدارة الاشتراك لدى Lemon Squeezy.</li>'+
    '<li>اكتب البريد الإلكتروني الذي اشتركت به؛ سيصلك رابط دخول.</li>'+
    '<li>اختر الاشتراك ثم «إلغاء». يبقى Pro فعّالًا حتى نهاية الفترة المدفوعة.</li></ol>'+
    (portal ? '<div class="row" style="margin-top:14px">'+extLink(portal,'Kündigung / Abo verwalten — إدارة الاشتراك')+'</div>'
            : '<div class="note warn" style="margin-top:12px">'+ic('alert',18)+'<div>رابط الإدارة غير مضبوط بعد.</div></div>')+
    '</div>';
  h += '<div class="card pad-lg"><h3>طرق أخرى</h3><ul class="ticks" style="margin-top:10px">'+
    '<li>في كل رسالة إيصال من Lemon Squeezy رابط «Manage subscription».</li>'+
    '<li>أو راسلنا على البريد المذكور في <button class="linkbtn" onclick="go(\'impressum\')">Impressum</button> مع بريد اشتراكك، وسنساعدك.</li></ul></div>';
  h += '</div>';
  return h;
};

/* ---------- شروط الاستخدام (مسودة تحتاج مراجعة قانونية) ---------- */
SCREENS.bedingungen = function(){
  const I = IMPRINT;
  let h = pageHead('Nutzungsbedingungen Pro · شروط الاستخدام','الشروط الخاصة باشتراك Pro.','Recht');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  const sec = (t, de, ar)=> '<div class="card pad-lg"><h3>'+t+'</h3>'+
    '<p class="de small" style="margin-top:10px; line-height:1.9">'+de+'</p>'+
    '<p class="small" style="margin-top:12px; line-height:1.9">'+ar+'</p></div>';
  h += sec('1 · Anbieter · المزوّد',
    esc(I.name)+', '+esc(I.street)+', '+esc(I.city)+', '+esc(I.email)+'. Vertragspartner für Zahlung und Abrechnung ist Lemon Squeezy (Merchant of Record); für den Kaufvertrag gelten zusätzlich deren Bedingungen.',
    'المزوّد هو صاحب الموقع، أما الدفع والفوترة فتتم عبر Lemon Squeezy بصفته البائع المسجَّل وتنطبق شروطه على عملية الشراء.');
  h += sec('2 · Leistung · الخدمة',
    'Pro schaltet die Export-Funktionen (Word-Dateien, Druck/PDF) der Anwendung frei. Alle übrigen Funktionen bleiben kostenlos. Inhalte dienen der allgemeinen Information und ersetzen keine Rechts- oder Berufsberatung.',
    'يفتح Pro أدوات التصدير (Word و PDF). باقي الميزات مجانية، والمحتوى معلومات عامة وليس استشارة قانونية أو مهنية.');
  h += sec('3 · Laufzeit und Kündigung · المدة والإلغاء',
    'Das Abonnement verlängert sich automatisch um den gewählten Zeitraum (monatlich oder jährlich), bis es gekündigt wird. Die Kündigung ist jederzeit mit Wirkung zum Ende des bezahlten Zeitraums möglich — über „Verträge hier kündigen" auf dieser Website, ohne Anmeldung.',
    'يتجدّد الاشتراك تلقائيًا حتى تلغيه، ويمكن الإلغاء في أي وقت ويسري عند نهاية الفترة المدفوعة، عبر صفحة «إلغاء الاشتراك» بلا تسجيل دخول.');
  h += sec('4 · Widerruf · حق العدول',
    'Bei digitalen Inhalten kann das Widerrufsrecht unter den gesetzlichen Voraussetzungen vorzeitig erlöschen. Die maßgeblichen Hinweise werden im Bestellvorgang von Lemon Squeezy angezeigt.',
    'في المحتوى الرقمي قد يسقط حق العدول مبكرًا بشروط قانونية، وتظهر لك المعلومات المعتمدة أثناء الدفع.');
  h += sec('5 · Haftung · المسؤولية',
    'Es gelten die gesetzlichen Regelungen. Für die Richtigkeit und Aktualität externer Quellen und Rechtsinformationen wird keine Gewähr übernommen (siehe Haftungsausschluss).',
    'تنطبق الأحكام القانونية العامة، ولا نضمن صحة أو حداثة المصادر الخارجية والمعلومات القانونية (انظر إخلاء المسؤولية).');
  h += '<p class="small muted">Stand · '+esc(I.updated)+'</p>';
  h += '</div>';
  return h;
};

/* ---------- التحقق بعد الدفع ---------- */
let proPoll = null;
function proWatch(){
  ACC_UI.waitPro = Date.now();
  clearInterval(proPoll);
  proPoll = setInterval(()=>{
    if(PRO || Date.now()-ACC_UI.waitPro > 180000){ clearInterval(proPoll); return; }
    proRecheck(false);
  }, 6000);
}
async function proRecheck(manual){
  if(!AUTH) return;
  const was = PRO;
  await accLoadPro();
  if(PRO !== was){ rerender(); toast(PRO ? 'تم تفعيل Pro — شكرًا لك!' : 'انتهى اشتراك Pro'); }
  else if(manual){ toast(PRO ? 'اشتراكك فعّال' : 'لم يصل الدفع بعد — انتظر لحظات وأعد المحاولة'); }
}
if(KN_PAY){
  document.addEventListener('visibilitychange', ()=>{
    if(document.visibilityState==='visible' && AUTH && ACC_UI.waitPro && !PRO) proRecheck(false);
  });
}
