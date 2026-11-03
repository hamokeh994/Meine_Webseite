/* ===== p26_home.js ===== */
/* ================= الصفحة الرئيسية الجديدة + إعادة تنظيم التنقل =================
   لا يُحذف أي قسم — الصفحة الرئيسية تعرض كل الأقسام كبطاقات كبيرة واضحة،
   والقائمة الجانبية أُعيد ترتيبها في مجموعات منطقية.
*/

const HUBS = [
  { g:'ابدأ من هنا', de:'Start', items:[
    { id:'assess',      ic:'compass', ar:'اكتشف مهنتك',        de:'Berufsorientierung', tone:'',  sub:'تشخيص من ثماني خطوات يرتّب لك المهن التي تناسبك فعلًا، مع سبب واضح لكل نتيجة.', cta:'ابدأ التشخيص' },
    { id:'wege',        ic:'map',     ar:'أي مسار يناسبني؟',   de:'Bildungswege',       tone:'y', sub:'ثمانية مسارات جنبًا إلى جنب، ومساعد يسألك تسعة أسئلة ويقترح مسارك.', cta:'قارن المسارات' },
    { id:'dashboard',   ic:'grid',    ar:'لوحتي',              de:'Mein Dashboard',     tone:'',  sub:'نسبة جاهزيتك وخطوتك التالية وكل ما أنجزته حتى الآن في مكان واحد.', cta:'افتح لوحتي' },
    { id:'roadmap',     ic:'map',     ar:'خطتي',               de:'Mein Fahrplan',      tone:'o', sub:'خطة من ست مراحل بمهام قابلة للتحديد، وتقرير PDF كامل تحمله معك.', cta:'افتح خطتي' }
  ]},
  { g:'المهن والتأهيل', de:'Berufe & Qualifizierung', items:[
    { id:'berufe',      ic:'grid',    ar:'المهن والتدريب',      de:'Ausbildung & Berufe', tone:'', sub:'قاعدة مهن كبيرة مقسّمة إلى مجالات: المهام والمدة والشروط والمهارات وأصحاب العمل والتطور والمصطلحات وأسئلة المقابلة.', cta:'تصفّح المهن' },
    { id:'dualstudium', ic:'cap',     ar:'الدراسة المزدوجة',   de:'Duales Studium',     tone:'y', sub:'دراسة + عمل بعقد وراتب. الأنواع الأربعة، الفرق عن التدريب المهني، وكيف تبدأ خطوة بخطوة.', cta:'افهم Duales Studium' },
    { id:'weiterbildung', ic:'award', ar:'التأهيل والترقّي',    de:'Weiterbildung',      tone:'',  sub:'Fachwirt · Betriebswirt · Meister · Techniker · AdA وغيرها — مع الشروط والتمويل.', cta:'اعرف مساراتك' },
    { id:'umschulung',  ic:'bolt',    ar:'إعادة التأهيل',       de:'Umschulung',         tone:'o', sub:'شهادة مهنية جديدة في مهنة أخرى: الخطوات، ما تحتاجه، وكيف يبدأ التمويل.', cta:'افتح Umschulung' },
    { id:'quereinstieg', ic:'compass', ar:'الدخول الجانبي',     de:'Quereinstieg',       tone:'',  sub:'الدخول إلى مجال جديد بخبرتك أنت — أين ينجح وأين يستحيل قانونًا.', cta:'افتح Quereinstieg' },
    { id:'eq',          ic:'shield',  ar:'التأهيل التمهيدي',    de:'Einstiegsqualifizierung', tone:'y', sub:'تدريب عملي طويل داخل شركة هدفه الوصول إلى مكان تدريب مهني — منظّم بـ § 54a SGB III.', cta:'افتح EQ' },
    { id:'ausbildung',  ic:'cap',     ar:'ابحث عن Ausbildung', de:'Ausbildungsplatz',   tone:'',  sub:'أماكن تدريب حقيقية عبر البحث الرسمي لوكالة العمل، بفلاتر عربية.', cta:'ابحث الآن' },
    { id:'studium',     ic:'cap',     ar:'ابحث عن Studium',    de:'Studiengangsuche',   tone:'o', sub:'التخصصات الجامعية عبر Hochschulkompass وبحث وكالة العمل.', cta:'ابحث عن تخصص' }
  ]},
  { g:'التقديم والمقابلة', de:'Bewerbung & Gespräch', items:[
    { id:'cv',          ic:'doc',     ar:'السيرة الذاتية',      de:'Lebenslauf',         tone:'',  sub:'حلّل سيرتك، اختر قالبًا، ونزّلها Word أو PDF بالتنسيق الألماني.', cta:'جهّز الـCV' },
    { id:'bewerbung',   ic:'mail',    ar:'رسالة التقديم',       de:'Anschreiben',        tone:'y', sub:'رسالة مبنية على إعلان الوظيفة نفسه، بثلاثة قوالب ونسخة لكل شركة.', cta:'اكتب Anschreiben' },
    { id:'ivbank',      ic:'words',   ar:'بنك أسئلة المقابلات', de:'Interviewfragen',    tone:'o', sub:'لكل سؤال: لماذا يُسأل، ما يبحث عنه، مثال إجابة، نصائح، وأخطاء — واطبع ما اخترته.', cta:'افتح البنك' },
    { id:'interview',   ic:'mic',     ar:'تدرّب على المقابلة',  de:'Übung',              tone:'',  sub:'سؤال واحد كل مرة، تكتب إجابتك ثم ترى التقييم.', cta:'ابدأ التدريب' },
    { id:'tracker',     ic:'list',    ar:'طلباتي',              de:'Bewerbungen',        tone:'',  sub:'تابع كل طلب: التاريخ، الحالة، ونسخة الـCV والرسالة المرسلة معه.', cta:'افتح طلباتي' }
  ]},
  { g:'العمل والراتب', de:'Job & Gehalt', items:[
    { id:'jobs',        ic:'search',  ar:'البحث عن وظيفة',      de:'Jobsuche',           tone:'',  sub:'فلاتر عربية تفتح بحثًا حقيقيًا في وكالة العمل الاتحادية.', cta:'ابحث عن وظيفة' },
    { id:'plattformen', ic:'globe',   ar:'منصات البحث',         de:'Jobportale',         tone:'y', sub:'LinkedIn · XING · kununu · StepStone · Indeed وغيرها — ماذا تجد في كل واحدة ومتى تفيدك.', cta:'قارن المنصات' },
    { id:'gehalt',      ic:'award',   ar:'مقارنة الرواتب',      de:'Gehaltsvergleich',   tone:'o', sub:'أدخل بياناتك وافتح Entgeltatlas وLohnspiegel وkununu جنبًا إلى جنب — بلا أرقام مخترعة.', cta:'قارن الراتب' }
  ]},
  { g:'اللغة والمصطلحات', de:'Sprache', items:[
    { id:'deutsch',     ic:'lang',    ar:'تعلّم الألمانية',     de:'Deutsch lernen',     tone:'y', sub:'LernLaterne وخطة عملية للانتقال من الألمانية العامة إلى لغة مهنتك.', cta:'ابدأ التعلّم' },
    { id:'glossary',    ic:'book',    ar:'المعجم المهني',       de:'Berufslexikon',      tone:'',  sub:'مصطلحات كل المجالات عربي/ألماني، مع بحث وبطاقات حفظ وتصدير.', cta:'افتح المعجم' },
    { id:'saetze',      ic:'words',   ar:'جمل ألمانية جاهزة',   de:'Nützliche Sätze',    tone:'o', sub:'جمل تُقال فعلًا في العمل والدوائر والسكن والهاتف — اختر واطبع.', cta:'افتح الجمل' },
    { id:'language',    ic:'lang',    ar:'الألمانية المهنية',   de:'Berufsdeutsch',      tone:'',  sub:'مصطلحات أساسية لكل مجال، مرتبطة بمستواك المسجّل.', cta:'افتح القسم' }
  ]},
  { g:'الحياة في ألمانيا', de:'Leben in Deutschland', items:[
    { id:'wohnen',      ic:'home',    ar:'السكن والـWG',        de:'WG & Wohnung',       tone:'',  sub:'أين تبحث، ما الوثائق المطلوبة، وكيف تحمي نفسك من الاحتيال.', cta:'افتح دليل السكن' },
    { id:'ehrenamt',    ic:'heart',   ar:'التطوع',              de:'Ehrenamt',           tone:'y', sub:'Diakonie · Tafel وغيرها — أسرع طريق لمرجع ألماني وممارسة لغوية وشبكة معارف.', cta:'ابحث عن فرصة' },
    { id:'volunteer',   ic:'heart',   ar:'منظمات التطوع',       de:'Organisationen',     tone:'',  sub:'قائمة المنظمات الكاملة بروابطها وبيانات تواصلها الرسمية.', cta:'افتح القائمة' },
    { id:'permits',     ic:'shield',  ar:'الإقامة والتأشيرات',  de:'Aufenthaltstitel',   tone:'o', sub:'أنواع الإقامة حسب قانون الإقامة الألماني مع نص كل مادة.', cta:'افتح القسم' },
    { id:'grants',      ic:'award',   ar:'المنح الدراسية',      de:'Stipendien',         tone:'y', sub:'منح حقيقية + كيف تجهّز ملفك وتنجح في مقابلة المنحة.', cta:'افتح المنح' },
    { id:'abroad',      ic:'globe',   ar:'طريقك إلى ألمانيا',   de:'Weg nach Deutschland', tone:'', sub:'الأوراق واللغة والتأشيرة والاعتراف بالشهادة — لمن هو خارج ألمانيا.', cta:'افتح الطريق' }
  ]},
  { g:'مراجع ومعلومات', de:'Wissen & Recht', items:[
    { id:'kb',          ic:'book',    ar:'دليل التدريب المهني', de:'Wissensbasis',       tone:'',  sub:'ملخّص منظّم: ما هو Ausbildung، الوثائق، البحث، التأشيرة، السكن، الدعم المالي.', cta:'افتح الدليل' },
    { id:'sources',     ic:'link',    ar:'المصادر الرسمية',     de:'Offizielle Quellen', tone:'y', sub:'كل رابط استُخدم في المنصة، مع تاريخ آخر تحقق منه.', cta:'افتح المصادر' },
    { id:'legal',       ic:'shield',  ar:'حقوق النشر والاستخدام', de:'Recht & Nutzung',  tone:'o', sub:'إشعار حقوق النشر وإخلاء المسؤولية بالألمانية والعربية.', cta:'اقرأ الإشعارات' }
  ]}
];

function hubCard(it,i){
  return '<button class="hubcard '+(it.tone||'')+' popin" style="animation-delay:'+((i||0)*40)+'ms" onclick="go(\''+it.id+'\')">'+
    '<span class="hic">'+ic(it.ic,21)+'</span>'+
    '<span><b>'+esc(it.ar)+'</b><span class="hde">'+esc(it.de)+'</span></span>'+
    '<span class="hsub">'+esc(it.sub)+'</span>'+
    '<span class="hcta">'+esc(it.cta)+' '+ic('arrow',13)+'</span>'+
  '</button>';
}

SCREENS.home = function(){
  const top = S.assessDone ? matchAll().slice(0,3) : null;
  let h = '';

  h += S.status ? statusBar() : statusBoxes();

  h += '<section class="hero"><span class="glow"></span><span class="glow2"></span><div class="wrap hero-in">'+
    '<span class="pill teal">'+ic('compass',13)+' '+esc(BRAND.name)+' · منصة عربية لسوق العمل الألماني</span>'+
    '<h1>كل ما تحتاجه للعمل والتأهيل في ألمانيا — في مكان واحد</h1>'+
    '<p class="lede">المهن والتدريب المهني، الدراسة المزدوجة، إعادة التأهيل، التقديم والمقابلة، البحث عن عمل والرواتب، اللغة المهنية، التطوع والسكن. كل معلومة بمصدرها الرسمي، وكل قسم قابل للطباعة وحفظه PDF.</p>'+
    '<div class="row" style="margin-top:22px">'+
      '<button class="btn lg" onclick="go(\''+(S.assessDone?'dashboard':(S.onb.done?'assess':'onb'))+'\')">'+ic(S.assessDone?'grid':'compass',18)+(S.assessDone?' افتح لوحتي':' ابدأ من هنا')+'</button>'+
      '<button class="btn ghost lg" onclick="go(\'wege\')">'+ic('map',17)+' أي مسار يناسبني؟</button>'+
    '</div>'+
    '<p class="tiny" style="margin-top:14px">لا نعرض وظيفة ولا شركة ولا رقم راتب من عندنا. كل بحث يفتح المصدر الرسمي مباشرة.</p>'+
    '</div></section>';

  h += '<div class="wrap section stack-lg">';
  h += nbaCard();

  if(top){
    h += '<div><div class="row" style="justify-content:space-between; margin-bottom:12px"><h2>أقرب ثلاث مهن لك</h2><button class="linkbtn" onclick="go(\'results\')">كل النتائج</button></div>'+
      '<div class="grid c3">'+ top.map((r,i)=>resultMini(r,i)).join('') +'</div></div>';
  }

  const ohubs = visibleHubs();
  const priGroup = S.status ? STATUS_GROUP_ORDER[S.status][1] : null;
  ohubs.forEach(sec=>{
    h += '<div><div class="hubgrouptitle"><h2>'+esc(sec.g)+'</h2><span class="de tiny" style="color:var(--green)">'+esc(sec.de)+'</span>'+
      (sec.g===priGroup?'<span class="pill teal">الأنسب لوضعك</span>':'')+
      '<span class="bar"></span></div>'+
      '<div class="hub">'+sec.items.map(hubCard).join('')+'</div></div>';
  });

  h += '<div><div class="hubgrouptitle"><h2>اعرف الفرق قبل أن تختار</h2><span class="bar"></span></div><div class="grid c3">'+
    pathCard('Ausbildung','التدريب المهني','تعمل في شركة وتدرس في مدرسة مهنية، براتب من اليوم الأول.','berufe') +
    pathCard('Duales Studium','الدراسة المزدوجة','دراسة جامعية + عمل في شركة بعقد وراتب. تجمع الشهادة بالخبرة.','dualstudium') +
    pathCard('Umschulung','إعادة التأهيل','شهادة مهنية جديدة في مهنة أخرى، بعد استشارة وموافقة تمويل.','umschulung') +
    pathCard('Weiterbildung','التأهيل والترقّي','Meister وFachwirt وTechniker — سلّم الترقّي بعد الشهادة المهنية.','weiterbildung') +
    pathCard('Quereinstieg','الدخول الجانبي','الانتقال إلى مجال جديد بخبرتك السابقة + تأهيل قصير.','quereinstieg') +
    pathCard('Einstiegsqualifizierung','التأهيل التمهيدي','تدريب عملي طويل داخل شركة هدفه الوصول إلى Ausbildung.','eq') +
  '</div></div>';

  h += '<div class="note info">'+ic('info',18)+'<div><b>قاعدتنا:</b> لا نخترع وظائف ولا شركات ولا رواتب ولا روابط ولا بريدًا إلكترونيًا. المعلومات مصدرها الجهات الرسمية وموثّقة برابطها، وكل بحث عن فرصة يفتح موقع الجهة نفسها. وحيث تختلف الشروط حسب الولاية أو المؤسسة أو المهنة، نقول ذلك صراحةً بدل إعطاء إجابة مطلقة.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- إعادة تنظيم القائمة الجانبية بلا فقدان أي قسم ---------- */
NAV.length = 0;
[
  ['res_de','عايش/ة بألمانيا','home','أين تعيش؟'],
  ['res_eu','عايش/ة بالاتحاد الأوروبي','globe','أين تعيش؟'],
  ['res_outside','عايش/ة برا الاتحاد الأوروبي','compass','أين تعيش؟'],

  ['home','الرئيسية','home','ابدأ من هنا'],
  ['dashboard','لوحتي','grid','ابدأ من هنا'],
  ['assess','اكتشف مهنتك','compass','ابدأ من هنا'],
  ['wege','أي مسار يناسبني؟','map','ابدأ من هنا'],
  ['roadmap','خطتي','map','ابدأ من هنا'],

  ['berufe','المهن والتدريب','grid','المهن والتأهيل'],
  ['dualstudium','Duales Studium','cap','المهن والتأهيل'],
  ['weiterbildung','Weiterbildung','award','المهن والتأهيل'],
  ['umschulung','Umschulung','bolt','المهن والتأهيل'],
  ['quereinstieg','Quereinstieg','compass','المهن والتأهيل'],
  ['eq','Einstiegsqualifizierung','shield','المهن والتأهيل'],
  ['ausbildung','ابحث عن Ausbildung','cap','المهن والتأهيل'],
  ['studium','ابحث عن Studium','cap','المهن والتأهيل'],

  ['cv','السيرة الذاتية','doc','التقديم والمقابلة'],
  ['bewerbung','Bewerbung','mail','التقديم والمقابلة'],
  ['ivbank','بنك أسئلة المقابلات','words','التقديم والمقابلة'],
  ['interview','تدرّب على المقابلة','mic','التقديم والمقابلة'],
  ['tracker','طلباتي','list','التقديم والمقابلة'],

  ['jobs','البحث عن وظيفة','search','العمل والراتب'],
  ['plattformen','منصات البحث','globe','العمل والراتب'],
  ['gehalt','مقارنة الرواتب','award','العمل والراتب'],

  ['deutsch','تعلّم الألمانية','lang','اللغة والمصطلحات'],
  ['glossary','المعجم المهني','book','اللغة والمصطلحات'],
  ['saetze','جمل ألمانية جاهزة','words','اللغة والمصطلحات'],
  ['language','الألمانية المهنية','lang','اللغة والمصطلحات'],

  ['wohnen','السكن والـWG','home','الحياة في ألمانيا'],
  ['ehrenamt','التطوع','heart','الحياة في ألمانيا'],
  ['volunteer','منظمات التطوع','heart','الحياة في ألمانيا'],
  ['permits','الإقامة والتأشيرات','shield','الحياة في ألمانيا'],
  ['grants','المنح الدراسية','award','الحياة في ألمانيا'],
  ['abroad','طريقك إلى ألمانيا','globe','الحياة في ألمانيا'],

  ['kb','دليل التدريب المهني','book','مراجع ومعلومات'],
  ['sources','المصادر الرسمية','link','مراجع ومعلومات'],
  ['legal','حقوق النشر والاستخدام','shield','مراجع ومعلومات']
].forEach(r=> NAV.push({ id:r[0], ar:r[1], icon:r[2], grp:r[3] }));
