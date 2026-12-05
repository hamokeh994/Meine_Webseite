/* ===== p28_status.js ===== */
/* ================= أين تعيش الآن؟ — ثلاث بوابات حسب مكان الإقامة =================
   ثلاث بطاقات كبيرة أعلى الصفحة الرئيسية (فوق الـHero) تحوّل الزائر إلى دليل شامل
   حسب وضعه: داخل ألمانيا / داخل الاتحاد الأوروبي خارج ألمانيا / خارج الاتحاد الأوروبي.
   المصادر: بوابات ألمانية رسمية (BAMF, Bundesagentur für Arbeit, Make it in Germany,
   Anerkennung in Deutschland/ZAB) وبوابات الاتحاد الأوروبي (Your Europe, EURES, Europass).
*/

const STATUS_ITEMS = [
  { val:'de', id:'res_de', ic:'home', ar:'عايش/ة بألمانيا الآن', de:'In Deutschland',
    sub:'تصريح إقامتك، حق العمل، الاعتراف بشهادتك، ودعم وكالة العمل — دليلك الكامل.', cta:'افتح دليل المقيمين في ألمانيا', tone:'' },
  { val:'eu', id:'res_eu', ic:'globe', ar:'عايش/ة بدولة أوروبية غير ألمانيا', de:'In der EU',
    sub:'حرية التنقل، منصة EURES، الاعتراف بمؤهلك، وكيف تنتقل للعمل أو الدراسة في ألمانيا.', cta:'افتح دليل المقيمين في الاتحاد الأوروبي', tone:'y' },
  { val:'outside', id:'res_outside', ic:'compass', ar:'عايش/ة برا الاتحاد الأوروبي', de:'Außerhalb der EU',
    sub:'البطاقة الزرقاء، بطاقة الفرص (Chancenkarte)، التأشيرات، والاعتراف بشهادتك قبل السفر.', cta:'افتح دليل القادمين من خارج الاتحاد', tone:'o' }
];
const STATUS_LABEL = {};
STATUS_ITEMS.forEach(s=> STATUS_LABEL[s.val]=s);

/* تسمية الوضع الحالي للعرض بأماكن أخرى بالمنصة (اللوحة، تقرير الخطة) */
function statusLocLabel(){
  const s = STATUS_LABEL[S.status];
  if(s) return s.ar;
  return S.onb.loc==='out' ? 'خارج ألمانيا' : 'داخل ألمانيا';
}

/* اختيار الوضع: يُحفظ في التخزين المحلي ويفتح الدليل مباشرة */
function setStatus(v){ S.status = v; save(); go('res_'+v); }
/* نفس الاختيار، لكن يبقى بنفس الصفحة (يُستخدم داخل بطاقة "خطوتك التالية") */
function setStatusQuiet(v){ S.status = v; save(); rerender(); }
function statusReset(){ S.status = null; save(); rerender(); }

/* بطاقة "خطوتك التالية فورًا" — تُستخدم بصفحة النتائج وصفحة تفاصيل المهنة،
   تجاوب مباشرة: يتقدّم قبل الانتقال ولا بعده؟ وشو أول ٣ خطوات فعلية. */
function nextStepsCard(careerName){
  if(!S.status){
    return '<div class="card pad-lg" style="border:1.5px dashed var(--green)">'+
      '<h3 style="margin-bottom:6px">خطوتك التالية فورًا</h3>'+
      '<p class="small muted">اختر وين عايش/ة حاليًا لنعطيك ترتيب خطوات دقيق — يتقدّم قبل ما ينتقل، ولا بعده؟</p>'+
      '<div class="row" style="margin-top:12px">'+
        STATUS_ITEMS.map(it=>'<button class="btn soft sm" onclick="setStatusQuiet(\''+it.val+'\')">'+ic(it.ic,14)+' '+esc(it.ar)+'</button>').join('')+
      '</div></div>';
  }
  const mode = S.status;
  const seq = mode==='outside' ? [
      'قدّم على '+(careerName?esc(careerName):'المهنة')+' من بلدك مباشرة (أو استخدم بطاقة الفرص Chancenkarte للمجيء والبحث من الداخل).',
      'بعد القبول: التأشيرة عبر السفارة الألمانية في بلدك — لا يمكن طلبها من داخل ألمانيا كسائح.',
      'بعد الوصول: تسجيل السكن (Anmeldung) خلال أسبوعين ثم بدء العمل أو التدريب.'
    ] : mode==='eu' ? [
      'ابدأ التقديم على '+(careerName?esc(careerName):'المهنة')+' الآن — تقدر تقدّم من بلدك أو تنتقل مباشرة وتبحث وأنت بألمانيا، بلا تأشيرة.',
      'عند الوصول (أو فورًا لو أنت أصلًا هناك): سجّل عنوانك (Anmeldung) خلال أسبوعين من مكتب المواطنين.',
      'افتح حسابًا بنكيًا وتأمينًا صحيًا، وابدأ العمل أو التدريب.'
    ] : [
      'قدّم على '+(careerName?esc(careerName):'المهنة')+' مباشرة — أنت أصلًا بألمانيا فلا داعي للانتظار.',
      'تأكد أن تصريح إقامتك الحالي يسمح بهذا العمل أو التدريب تحديدًا، وحدّثه إن لزم.',
      'بعد القبول: عقد، وبدء مباشر.'
    ];
  const s = STATUS_LABEL[mode];
  return '<div class="card pad-lg" style="border:1.5px solid var(--green)">'+
    '<div class="row" style="justify-content:space-between; align-items:center; margin-bottom:10px">'+
      '<h3>خطوتك التالية فورًا</h3><span class="pill teal">'+ic(s.ic,12)+' '+esc(s.ar)+'</span></div>'+
    '<div class="steps">'+seq.map((t,i)=>'<div class="step '+(i===0?'now':'')+'"><span class="dot">'+(i+1)+'</span><div><p class="small" style="line-height:1.8">'+t+'</p></div></div>').join('')+'</div>'+
    '<div class="row" style="margin-top:14px">'+
      '<button class="btn" onclick="go(\'roadmap\')">'+ic('map',16)+' افتح خطتك الكاملة خطوة بخطوة</button>'+
      '<button class="linkbtn sm" onclick="statusReset()">مش هالوضع؟ غيّره</button>'+
    '</div></div>';
}

function statusBox(it,i){
  return '<button class="hubcard statusbox '+(it.tone||'')+' popin" style="animation-delay:'+(i*70)+'ms" onclick="setStatus(\''+it.val+'\')">'+
    '<span class="hic">'+ic(it.ic,22)+'</span>'+
    '<span><b>'+esc(it.ar)+'</b><span class="hde">'+esc(it.de)+'</span></span>'+
    '<span class="hsub">'+esc(it.sub)+'</span>'+
    '<span class="hcta">'+esc(it.cta)+' '+ic('arrow',13)+'</span>'+
  '</button>';
}

function statusBoxes(){
  return '<section class="wrap statuswrap"><div class="statushead popin">'+
      '<span class="eyebrow">قبل ما تكمل</span>'+
      '<h2>وين عايش/ة حاليًا؟ اختر دليلك</h2>'+
      '<p class="muted small">كل وضع له قوانين وخطوات مختلفة — اختر الأقرب لحالتك لتشوف المعلومات الصحيحة فقط، وتترتب لك الصفحة كلها حولها.</p>'+
    '</div>'+
    '<div class="hub statusgrid">'+STATUS_ITEMS.map(statusBox).join('')+'</div>'+
  '</section>';
}

/* شريط مضغوط يظهر بدل المربعات الثلاثة بعد ما يختار المستخدم وضعه */
function statusBar(){
  const s = STATUS_LABEL[S.status]; if(!s) return '';
  return '<div class="wrap"><div class="statusbar popin">'+
      '<span class="sb-ic">'+ic(s.ic,18)+'</span>'+
      '<span class="sb-txt"><b>وضعك الحالي: '+esc(s.ar)+'</b><span class="hde">'+esc(s.de)+'</span></span>'+
      '<span class="sb-actions">'+
        '<button class="btn soft sm" onclick="go(\''+s.id+'\')">دليلك الكامل '+ic('arrow',12)+'</button>'+
        '<button class="linkbtn sm" onclick="toggleShowAllHubs()">'+(SHOW_ALL_HUBS?'اعرض المناسب لوضعك فقط':'اعرض كل الأقسام')+'</button>'+
        '<button class="linkbtn sm" onclick="statusReset()">غيّر وضعك</button>'+
      '</span>'+
    '</div>'+
    (!SHOW_ALL_HUBS?'<p class="tiny muted" style="margin:6px 2px 0">أخفينا أقسامًا لا تخص وضعك الحالي — اضغط «اعرض كل الأقسام» لو حابب تشوفها كلها.</p>':'')+
    '</div>';
}

/* ترتيب مجموعات الصفحة الرئيسية حسب وضع المستخدم */
const STATUS_GROUP_ORDER = {
  de:      ['ابدأ من هنا','المهن والتأهيل','التقديم والمقابلة','العمل والراتب','اللغة والمصطلحات','الحياة في ألمانيا','مراجع ومعلومات'],
  eu:      ['ابدأ من هنا','العمل والراتب','المهن والتأهيل','اللغة والمصطلحات','التقديم والمقابلة','الحياة في ألمانيا','مراجع ومعلومات'],
  outside: ['ابدأ من هنا','الحياة في ألمانيا','المهن والتأهيل','اللغة والمصطلحات','التقديم والمقابلة','العمل والراتب','مراجع ومعلومات']
};
function orderedHubs(){
  const order = STATUS_GROUP_ORDER[S.status];
  if(!order) return HUBS;
  return HUBS.slice().sort((a,b)=> order.indexOf(a.g) - order.indexOf(b.g));
}

/* بنود لا تخص هذا الوضع فعليًا — تُخفى افتراضيًا لتبقى الرئيسية مركّزة بلا ازدحام.
   السبب مكتوب جنب كل واحد ليكون القرار واضحًا وقابلًا للمراجعة لاحقًا. */
const STATUS_HIDE = {
  /* مقيم بألمانيا: صفحة "الطريق إلى ألمانيا" موجهة صراحة لمن هو خارجها */
  de:      ['abroad'],
  /* مواطن/مقيم اتحاد أوروبي: لا يحتاج تصريح إقامة (حرية تنقل)، ولا تأشيرة دخول */
  eu:      ['permits','abroad'],
  /* خارج الاتحاد: Umschulung و EQ يمرّان عبر جوبسنتر/وكالة العمل ويستلزمان تسجيلًا داخل ألمانيا،
     والتطوع (Ehrenamt/منظمات التطوع) مدخل يحتاج وجودًا فعليًا هناك */
  outside: ['eq','umschulung','ehrenamt','volunteer']
};

/* إظهار كل الأقسام رغم التصفية — يبقى بيد المستخدم دائمًا، لا حذف نهائي لأي قسم */
let SHOW_ALL_HUBS = false;
function toggleShowAllHubs(){ SHOW_ALL_HUBS = !SHOW_ALL_HUBS; rerender(); }

function visibleHubs(){
  const ordered = orderedHubs();
  if(!S.status || SHOW_ALL_HUBS) return ordered;
  const hide = STATUS_HIDE[S.status] || [];
  return ordered.map(sec=> Object.assign({}, sec, { items: sec.items.filter(it=> !hide.includes(it.id)) }))
    .filter(sec=> sec.items.length);
}

/* ================= بيانات مشتركة للدليل القانوني ================= */
const STATUS_DISC = '<div class="note bad">'+ic('alert',18)+'<div><b>هذه ليست استشارة قانونية أو هجرة.</b> المنصة تشرح المسارات العامة فقط بالاعتماد على مصادر رسمية، ولا تقيّم حالتك الشخصية ولا تعِد بنتيجة. المرجع النهائي دائمًا هو دائرة الأجانب (<span class="de">Ausländerbehörde</span>) المختصة أو السفارة/القنصلية الألمانية، أو الجهة الأوروبية الرسمية المذكورة أدناه.</div></div>';

function statusBody(id, title, sub, eyebrow, cards, bodies, srcNote){
  let h = pageHead(title, sub, eyebrow);
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += STATUS_DISC;
  h += cards.join('');
  h += '<div><h2 style="margin-bottom:12px">الجهات الرسمية</h2><div class="grid c2">'+
    bodies.map(b=>'<article class="entity"><div class="body"><h3>'+esc(b.n)+'</h3>'+
      '<div class="small muted">'+esc(b.ar)+'</div><p class="small" style="margin-top:8px">'+esc(b.d)+'</p>'+
      '</div><div class="foot">'+extLink(b.u,'افتح الموقع الرسمي',false)+'</div></article>').join('')+
    '</div></div>';
  h += '<div class="srcline">'+ic('info',12)+'<span>المصادر: '+esc(srcNote)+'</span><span class="dot-s"></span><span>آخر تحقق: '+num(CHECKED)+'</span></div>';
  h += '</div>';
  return h;
}

/* لو دخل المستخدم لدليل حالة عبر القائمة الجانبية مباشرة، نحفظ وضعه أيضًا لتترتب له الرئيسية */
function syncStatus(v){ if(S.status!==v){ S.status=v; save(); } }

function statusCard(title, bodyHtml){
  return '<div class="card pad-lg"><h3 style="margin-bottom:12px">'+title+'</h3>'+bodyHtml+'</div>';
}
function statusSteps(list){
  return '<div class="steps">'+list.map((s,i)=>'<div class="step"><span class="dot">'+(i+1)+'</span><div><h4>'+esc(s[0])+'</h4><p class="small muted" style="margin-top:3px">'+s[1]+'</p>'+(s[2]?'<button class="linkbtn" style="margin-top:5px" onclick="go(\''+s[2]+'\')">افتح داخل المنصة</button>':'')+'</div></div>').join('')+'</div>';
}

/* ================= 1) عايش/ة بألمانيا الآن ================= */
SCREENS.res_de = function(){
  syncStatus('de');
  const cards = [
    statusCard('من وين تبلش بالضبط — خطوة بخطوة',
      statusSteps([
        ['تأكّد شو نوع إقامتك الحالي وشو بيسمح لك فيه', 'الشرط الحاسم قبل أي شي — راجع نص المادة المطبوعة على بطاقتك.', 'permits'],
        ['حدّد مهنتك المستهدفة', 'اختبار "اكتشف مهنتك" بيرتبلك الأقرب فعليًا لوضعك.', 'assess'],
        ['قدّم مباشرة — أنت أصلًا بألمانيا', 'ما في انتقال ولا انتظار قبول من بلد ثاني، قدّم على الشركة أو مكان التدريب مباشرة.', 'jobs'],
        ['بعد القبول: تأكد العقد ما يغيّر غرض إقامتك', 'لو تحتاج تحديث الغرض (Zweckwechsel) احجز موعد بدائرة الأجانب.', null],
        ['ابدأ العمل أو التدريب', 'وتابع نسبة جاهزيتك وخطتك الكاملة من لوحتك.', 'dashboard']
      ])),
    statusCard('تصريح إقامتك يحدد حق عملك',
      '<p class="small" style="line-height:1.9">نوع تصريح الإقامة (<span class="de">Aufenthaltstitel</span>) المكتوب على بطاقتك هو ما يحدد إن كان بإمكانك العمل أو التدرّب أو لا، وبأي شروط. راجع القائمة الكاملة لكل الأنواع مع نص المادة القانونية الرسمية لكل واحد.</p>'+
      '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="go(\'permits\')">افتح دليل أنواع الإقامة الكامل</button></div>'),
    statusCard('بطاقة الفرص Chancenkarte — إن كانت إقامتك لغرض آخر',
      '<p class="small" style="line-height:1.9">منذ يونيو 2024، يتيح <span class="de">§ 20a AufenthG</span> نظام نقاط (المؤهل، اللغة، الخبرة، العمر، صلة بألمانيا) يسمح بالبقاء حتى 12 شهرًا للبحث عن عمل أو تدريب، مع إمكانية عمل جزئي أثناء ذلك. الحد الأدنى ست نقاط، والشروط والمبالغ المالية المطلوبة تُحدَّث سنويًا — تحقق منها في المصدر الرسمي قبل أي قرار.</p>'),
    statusCard('الاعتراف بشهادتك',
      '<p class="small" style="line-height:1.9">إن كانت مهنتك <b>منظَّمة</b> (طبيب، ممرض، معلم، محامٍ وغيرها) فلا يمكنك ممارستها قبل معادلة رسمية. إن كانت <b>غير منظَّمة</b> يمكنك العمل مباشرة، لكن الاعتراف بشهادتك المهنية يرفع راتبك ويقوّي طلبك. البوابة الرسمية <span class="de">Anerkennung in Deutschland</span> (تديرها BIBB) تعطيك الجهة المختصة بالضبط حسب مهنتك وولايتك، وقاعدة <span class="de">anabin</span> (ZAB) لمعادلة الشهادات الجامعية.</p>'),
    statusCard('دعم البحث عن عمل والاندماج',
      '<p class="small" style="line-height:1.9">وكالة العمل الاتحادية (<span class="de">Bundesagentur für Arbeit</span>) تقدّم استشارة مجانية لغير الألمان، وجوبسنتر إن كنت تتلقى بورغرغلد. دورات الاندماج (<span class="de">Integrationskurse</span>) عبر BAMF ترفع لغتك وتؤهلك لبعض التصاريح. أصحاب Duldung قد ينطبق عليهم <span class="de">Ausbildungsduldung (§ 60c)</span> أو <span class="de">Beschäftigungsduldung (§ 60d)</span> — استشر دائرة الأجانب مباشرة.</p>')
  ];
  const bodies = [
    { n:'BAMF — Bundesamt für Migration und Flüchtlinge', ar:'المكتب الاتحادي للهجرة واللاجئين', d:'دورات الاندماج، اللجوء، والاستشارة الرسمية بشأن الإقامة.', u:'https://www.bamf.de' },
    { n:'Bundesagentur für Arbeit', ar:'وكالة العمل الاتحادية', d:'استشارة مهنية، بحث الوظائف، جوبسنتر، وحساب البطالة.', u:'https://www.arbeitsagentur.de' },
    { n:'Anerkennung in Deutschland', ar:'بوابة الاعتراف بالشهادات (BIBB)', d:'تحقق من مهنتك والجهة المختصة بالمعادلة خطوة بخطوة.', u:'https://www.anerkennung-in-deutschland.de' },
    { n:'anabin (ZAB)', ar:'قاعدة تصنيف الشهادات الجامعية', d:'تحقق من تصنيف جامعتك وشهادتك الجامعية رسميًا.', u:'https://anabin.kmk.org' }
  ];
  return statusBody('res_de','مقيم/ة بألمانيا الآن<span class="muted" style="font-size:.6em"> · In Deutschland</span>',
    'دليل شامل لمن يعيش داخل ألمانيا حاليًا: حق العمل حسب إقامتك، الاعتراف بشهادتك، ودعم وكالة العمل — مبني على مصادر ألمانية رسمية.',
    'أين تعيش', cards, bodies, 'BAMF · Bundesagentur für Arbeit · Anerkennung in Deutschland (BIBB) · anabin (ZAB)');
};

/* ================= 2) عايش/ة بدولة أوروبية غير ألمانيا ================= */
SCREENS.res_eu = function(){
  syncStatus('eu');
  const cards = [
    statusCard('من وين تبلش بالضبط — خطوة بخطوة',
      statusSteps([
        ['حدّد مهنتك المستهدفة', 'اعتماد على اختبار "اكتشف مهنتك" ومستوى لغتك الحالي.', 'assess'],
        ['قرّر: تنتقل أولًا، ولا تقدّم من بلدك أولًا؟', 'الاثنان صحيحان — ما في تأشيرة تفرض عليك ترتيبًا معيّنًا. لو ماليًا الانتقال بلا عمل مضمون مريح إلك، انتقل وابحث وأنت هناك. لو بتفضّل الأمان، قدّم من بلدك وانتظر القبول.', null],
        ['ابحث عن فرص حقيقية', 'عبر EURES أو وكالة العمل الألمانية مباشرة من هذه المنصة.', 'jobs'],
        ['بعد القبول (أو فور الوصول): سجّل عنوانك', 'خلال أسبوعين من مكتب المواطنين (Bürgeramt/Einwohnermeldeamt) — هاي الخطوة الرسمية الوحيدة المطلوبة منك.', null],
        ['افتح حسابًا بنكيًا وتأمينًا صحيًا', 'الرقم الضريبي (Steuer-ID) بيوصلك بالبريد تلقائيًا بعد التسجيل.', null],
        ['ابدأ العمل أو التدريب', 'بلا أي انتظار لموافقة إقامة — حقك بالعمل تلقائي من أول يوم.', null]
      ])),
    statusCard('شو نوع الإقامة يلي بتحصل عليها بالضبط؟',
      '<p class="small" style="line-height:1.9">ما في «تصريح إقامة» (<span class="de">Aufenthaltstitel</span>) أصلًا بحالتك — عندك حق قانوني تلقائي بالإقامة والعمل اسمه <b>حق حرية التنقل</b> (<span class="de">Freizügigkeitsrecht</span> حسب <span class="de">FreizügG/EU</span>)، ما بيحتاج موافقة ولا بطاقة. أقصى شي ممكن يطلبوه منك عند التسجيل هو <span class="de">Anmeldebescheinigung</span> (شهادة تسجيل عنوان، مش تصريح إقامة). وبعد <b>5 سنين إقامة متواصلة وقانونية</b> بألمانيا، فيك تطلب (اختياريًا، مش إلزاميًا) <span class="de">Bescheinigung des Daueraufenthaltsrechts</span> — شهادة تثبت حقك بإقامة دائمة، تسهّل عليك أمور إدارية بس ما تضيف حقوقًا جديدة أصلًا عندك.</p>'),
    statusCard('البحث عن عمل أو تدريب',
      '<p class="small" style="line-height:1.9">منصة <span class="de">EURES</span> هي الشبكة الرسمية للاتحاد الأوروبي للتنقل الوظيفي بين الدول الأعضاء، وتربطك مباشرة بمستشارين ووظائف حقيقية في ألمانيا. يمكنك أيضًا استخدام كل أدوات البحث الألمانية العادية في هذه المنصة (وكالة العمل، Ausbildung.de وغيرها).</p>'+
      '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="go(\'jobs\')">ابحث عن وظيفة في ألمانيا</button></div>'),
    statusCard('الاعتراف بمؤهلك المهني',
      '<p class="small" style="line-height:1.9">للمهن المنظَّمة، يحكم الاعتراف التوجيه الأوروبي <span class="de">2005/36/EC</span> — إجراء موحّد داخل الاتحاد. لتوثيق مؤهلاتك وخبراتك بشكل معياري استخدم <span class="de">Europass</span>، ولمعادلة الشهادات الأكاديمية استخدم شبكة <span class="de">ENIC-NARIC</span>. للتأمين الصحي المؤقت أثناء البحث تفيدك البطاقة الأوروبية <span class="de">EHIC</span>، لكن العمل الدائم يحتاج تأمينًا صحيًا ألمانيًا.</p>'),
    statusCard('لست من مواطني الاتحاد لكن مقيم/ة في دولة أوروبية أخرى؟',
      '<p class="small" style="line-height:1.9">إن كان لديك إقامة دائمة في دولة اتحاد أوروبية (<span class="de">EU-Daueraufenthalt</span>) أو بطاقة زرقاء أوروبية صادرة من دولة أخرى، توجد قواعد خاصة للتنقل إلى ألمانيا (<span class="de">Mobilität</span>) قد تكون أسرع من التقديم من خارج الاتحاد بالكامل. راجع دائرة الأجانب الألمانية أو السفارة الألمانية في دولتك الحالية للتأكد من مسارك بالضبط.</p>')
  ];
  const bodies = [
    { n:'Your Europe (EU-Kommission)', ar:'بوابة أوروباك — بوابة المواطنين الرسمية', d:'كل حقوقك كمواطن أوروبي في العمل والإقامة والدراسة بأي دولة عضو.', u:'https://europa.eu/youreurope/citizens/index_de.htm' },
    { n:'EURES', ar:'شبكة التنقل الوظيفي الأوروبية', d:'وظائف حقيقية ومستشارون رسميون للانتقال للعمل داخل أوروبا.', u:'https://eures.europa.eu' },
    { n:'Europass', ar:'بوابة توثيق المؤهلات الأوروبية', d:'سيرة ذاتية أوروبية موحدة وتوثيق مهاراتك وشهاداتك.', u:'https://europass.eu' },
    { n:'Anerkennung in Deutschland', ar:'بوابة الاعتراف بالشهادات الألمانية', d:'خطوات معادلة شهادتك المهنية أو الأكاديمية في ألمانيا تحديدًا.', u:'https://www.anerkennung-in-deutschland.de' }
  ];
  return statusBody('res_eu','مقيم/ة بدولة أوروبية أخرى<span class="muted" style="font-size:.6em"> · In der EU</span>',
    'دليل شامل لمواطني الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية المقيمين خارج ألمانيا: حرية التنقل، البحث عن عمل عبر EURES، والاعتراف بمؤهلك — مبني على مصادر الاتحاد الأوروبي الرسمية.',
    'أين تعيش', cards, bodies, 'Your Europe · EURES · Europass · Anerkennung in Deutschland (BIBB)');
};

/* ================= 3) عايش/ة برا الاتحاد الأوروبي ================= */
SCREENS.res_outside = function(){
  syncStatus('outside');
  const cards = [
    statusCard('من وين تبلش بالضبط — خطوة بخطوة',
      statusSteps([
        ['حدّد مهنتك المستهدفة ومستوى لغتك', 'اختبار "اكتشف مهنتك" بيرتبلك الأقرب فعليًا، و B1 عادة هو شرط عام للتأشيرة.', 'assess'],
        ['اختر مسارك: تتقبّل أولًا، ولا تجي وتبحث؟', 'الافتراضي: تقدّم من بلدك على عمل/تدريب حقيقي وتاخد قبول قبل ما تنتقل — هيك أرخص وأضمن. البديل: بطاقة الفرص (Chancenkarte) تخليك تجي وتبحث من داخل ألمانيا لغاية 12 شهر لو حاصل عالنقاط المطلوبة.', null],
        ['ابدأ معادلة شهادتك من بلدك', 'ما تنتظر وصولك — البوابة الرسمية بتحدد الجهة المختصة بمهنتك بالضبط.', 'permits'],
        ['قدّم على فرص حقيقية', 'عبر وكالة العمل الألمانية أو Ausbildung.de، وجهّز CV و Anschreiben بالألماني.', 'jobs'],
        ['بعد القبول: قدّم على التأشيرة من بلدك فقط', 'عبر السفارة أو القنصلية الألمانية — ما تنطلب من داخل ألمانيا كسائح.', 'abroad'],
        ['بعد الوصول: سجّل سكنك وابدأ', 'Anmeldung خلال أسبوعين، حساب بنكي، تأمين صحي، رقم ضريبي، وبعدها تباشر العمل أو التدريب.', 'dashboard']
      ])),
    statusCard('قانون هجرة الكفاءات — مساراتك الرئيسية',
      '<p class="small" style="line-height:1.9">قانون هجرة العمالة الماهرة (<span class="de">Fachkräfteeinwanderungsgesetz</span>) يحدد عدة مسارات حسب مؤهلك:</p>'+
      '<ul class="ticks" style="margin-top:10px">'+
        '<li><b>البطاقة الزرقاء الأوروبية</b> (<span class="de">EU Blue Card, § 18g AufenthG</span>) — لأصحاب الشهادة الجامعية مع عرض عمل، براتب سنوي أدنى يُحدَّث كل عام (حوالي 50,700 يورو للحالات العادية، وأقل لمهن النقص Engpassberufe — تحقق من الرقم الحالي في المصدر الرسمي).</li>'+
        '<li><b>تصريح العمل المهني</b> (<span class="de">§ 18a/18b AufenthG</span>) — لأصحاب التأهيل المهني (Ausbildung) المعادَل رسميًا.</li>'+
        '<li><b>بطاقة الفرص Chancenkarte</b> (<span class="de">§ 20a AufenthG</span>، منذ يونيو 2024) — نظام نقاط يتيح المجيء للبحث عن عمل حتى 12 شهرًا بدون عرض عمل مسبق، مع إمكانية عمل جزئي.</li>'+
        '<li><b>تأشيرة البحث عن عمل التقليدية</b> (<span class="de">§ 20 AufenthG</span>).</li>'+
        '<li><b>تأشيرة التدريب المهني</b> (<span class="de">§ 16a AufenthG</span>) وتأشيرة الدراسة (<span class="de">§ 16b AufenthG</span>).</li>'+
      '</ul>'),
    statusCard('الاعتراف بشهادتك قبل السفر',
      '<p class="small" style="line-height:1.9">لا تنتظر وصولك — ابدأ من بلدك. بوابة <span class="de">Anerkennung in Deutschland</span> (BIBB) تخبرك بالجهة المختصة بمهنتك بالضبط، وقاعدة <span class="de">anabin</span> (ZAB) تصنّف جامعتك وشهادتك. للمهن الطبية (طبيب، ممرض) تُراجَع الولاية الألمانية المعنية تحديدًا لأن الإجراء يختلف بينها.</p>'+
      '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="go(\'abroad\')">افتح خطوات التقديم الكاملة</button></div>'),
    statusCard('التأشيرة تُطلب من بلدك فقط',
      '<p class="small" style="line-height:1.9">التقديم على أي تأشيرة ألمانية يتم حصرًا عبر السفارة أو القنصلية الألمانية في بلد إقامتك (بوابة <span class="de">Auswärtiges Amt</span>)، ولا يمكن تقديمها من داخل ألمانيا كسائح. المواعيد تُحجز عبر النظام الرسمي للسفارة نفسها — احذر من أي موقع أو شخص يطلب رسومًا مقابل حجز موعد.</p>'),
    statusCard('فحص أهليتك وأدوات رسمية',
      '<p class="small" style="line-height:1.9"><span class="de">Make it in Germany</span> هي البوابة الرسمية للحكومة الألمانية الموجهة تحديدًا لأصحاب الكفاءات من خارج الاتحاد، وفيها فحص أهلية سريع (Quick-check) يقترح المسار الأقرب لحالتك. للمهن الفنية والتقنية توجد أيضًا <span class="de">ZAV</span> (المركز المركزي للتوظيف الدولي التابع لوكالة العمل).</p>')
  ];
  const bodies = [
    { n:'Make it in Germany', ar:'البوابة الرسمية لأصحاب الكفاءات', d:'فحص أهلية، شرح كل تصريح، وخطوات عملية باللغة الإنجليزية والألمانية.', u:'https://www.make-it-in-germany.com' },
    { n:'Auswärtiges Amt', ar:'وزارة الخارجية الألمانية — التأشيرات', d:'شروط التأشيرة الرسمية حسب بلدك، وحجز موعد السفارة.', u:'https://www.auswaertiges-amt.de/de/visa-services' },
    { n:'BAMF', ar:'المكتب الاتحادي للهجرة واللاجئين', d:'معلومات رسمية عن الإقامة والاندماج بعد الوصول.', u:'https://www.bamf.de' },
    { n:'Anerkennung in Deutschland', ar:'بوابة الاعتراف بالشهادات (BIBB)', d:'ابدأ معادلة شهادتك من بلدك قبل السفر.', u:'https://www.anerkennung-in-deutschland.de' }
  ];
  return statusBody('res_outside','قادم/ة من خارج الاتحاد الأوروبي<span class="muted" style="font-size:.6em"> · Außerhalb der EU</span>',
    'دليل شامل لمن يعيش خارج الاتحاد الأوروبي: البطاقة الزرقاء، بطاقة الفرص، أنواع التأشيرات، والاعتراف بشهادتك قبل السفر — مبني على مصادر ألمانية رسمية.',
    'أين تعيش', cards, bodies, 'Make it in Germany · Auswärtiges Amt · BAMF · Anerkennung in Deutschland (BIBB)');
};
