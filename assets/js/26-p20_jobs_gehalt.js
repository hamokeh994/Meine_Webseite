/* ===== p20_jobs_gehalt.js ===== */
/* ================= منصات البحث عن عمل + مقارنة الرواتب ================= */

/* لا يوجد أي رابط هنا لم يُتحقق منه. أي منصة لم نتأكد من رابط قسمها الداخلي
   نضع لها رابط الصفحة الرئيسية ونقول ذلك صراحةً بدل اختراع مسار. */
const PLATFORMS = [
  { id:'ba', name:'Bundesagentur für Arbeit — Jobsuche', ar:'وكالة العمل الاتحادية',
    url:'https://www.arbeitsagentur.de/jobsuche/', kind:'رسمي · مجاني',
    what:'أكبر قاعدة وظائف وأماكن تدريب في ألمانيا، تديرها الدولة. تشمل الوظائف وأماكن Ausbildung والدراسة المزدوجة والوظائف الجزئية والميني-جوب.',
    jobs:true, network:false, firms:'محدود — معلومات أساسية عن صاحب العمل', pay:'نعم عبر Entgeltatlas المرتبط بها',
    when:'ابدأ منها دائمًا. هي المصدر الأشمل والأكثر موثوقية، وفيها إعلانات لا تُنشر في أي مكان آخر، خصوصًا في الشركات الصغيرة والمناطق خارج المدن الكبرى.',
    tip:'استخدم فلتر «Ausbildung» للتدريب المهني، وفعّل تنبيهات البحث (Suchauftrag) لتصلك الإعلانات الجديدة بالبريد.' },

  { id:'stepstone', name:'StepStone', ar:'ستيب ستون',
    url:'https://www.stepstone.de/', kind:'تجاري',
    what:'من أكبر منصات الوظائف في ألمانيا، تركّز على الوظائف المؤهلة والمكتبية والتقنية. لديها أيضًا أداة لمقارنة الرواتب.',
    jobs:true, network:false, firms:'نعم — صفحات شركات', pay:'نعم — Gehaltsplaner',
    when:'عندما تبحث عن وظيفة بعد التدريب أو الدراسة، خصوصًا في المهن التجارية والتقنية و IT.',
    tip:'أداة الرواتب لديهم على stepstone.de/gehaltsplaner — استخدمها كمصدر ثانٍ إلى جانب Entgeltatlas الرسمي.' },

  { id:'indeed', name:'Indeed Deutschland', ar:'إنديد',
    url:'https://de.indeed.com/', kind:'تجاري · مُجمِّع',
    what:'محرك بحث يجمع إعلانات من آلاف المواقع ومن صفحات الشركات مباشرة. عدد الإعلانات ضخم لكن الجودة متفاوتة.',
    jobs:true, network:false, firms:'نعم — تقييمات وصفحات شركات', pay:'نعم — قسم رواتب مبني على بيانات المستخدمين والإعلانات',
    when:'للبحث الواسع والسريع، وللعثور على إعلانات لم تصل إلى وكالة العمل.',
    tip:'رابط البحث المباشر يدعم المعاملات q (المهنة) و l (المكان) — يمكنك حفظ رابط بحثك المفضّل.' },

  { id:'linkedin', name:'LinkedIn', ar:'لينكدإن',
    url:'https://www.linkedin.com/jobs/', kind:'شبكة مهنية دولية',
    what:'شبكة مهنية عالمية. الملف الشخصي فيها هو سيرتك الذاتية العامة، وكثير من الشركات ومسؤولي التوظيف يبحثون فيها مباشرة عن المرشحين.',
    jobs:true, network:true, firms:'نعم — صفحات شركات وموظفوها', pay:'محدود في ألمانيا',
    when:'للوظائف المؤهلة والدولية و IT والهندسة والشركات الكبرى. وأيضًا لبناء شبكة علاقات قبل أن تحتاجها.',
    tip:'اكتب ملفك بالألمانية والإنجليزية، وفعّل «Open to work». تواصل مع موظفين في الشركة التي تريدها قبل التقديم — رسالة قصيرة ومهذبة تفتح أبوابًا.' },

  { id:'xing', name:'XING', ar:'شينغ',
    url:'https://www.xing.com/jobs', kind:'شبكة مهنية ألمانية',
    what:'الشبكة المهنية الأقدم في المنطقة الناطقة بالألمانية. أصغر من LinkedIn لكن حضورها قوي لدى الشركات الألمانية المتوسطة (Mittelstand).',
    jobs:true, network:true, firms:'نعم', pay:'محدود',
    when:'للوظائف داخل ألمانيا والنمسا وسويسرا، خصوصًا في الشركات المتوسطة والمهن التجارية والإدارية.',
    tip:'إن كنت تستهدف الشركات الألمانية المتوسطة لا الشركات الدولية، فوجودك على XING بالألمانية قد يكون أهم من LinkedIn.' },

  { id:'kununu', name:'kununu', ar:'كونونو',
    url:'https://www.kununu.com/de', kind:'تقييم أصحاب العمل',
    what:'منصة يقيّم فيها الموظفون والموظفون السابقون أصحاب عملهم: جو العمل، الإدارة، التوازن، وأيضًا معلومات رواتب يدخلها المستخدمون بأنفسهم.',
    jobs:false, network:false, firms:'نعم — هذا تخصصها الأساسي', pay:'نعم — لكنها بيانات يدخلها المستخدمون',
    when:'قبل أن تقبل عرضًا، وقبل المقابلة. اقرأ التقييمات لتعرف ماذا يقول الناس عن الشركة من الداخل ولتحضّر أسئلتك.',
    tip:'اقرأ عدة تقييمات لا واحدًا. الأشخاص الغاضبون والراضون جدًا يكتبون أكثر من غيرهم، فالصورة الحقيقية غالبًا في الوسط.',
    warn:'أرقام الرواتب في kununu تأتي من إدخالات المستخدمين — ليست راتبًا رسميًا ولا مضمونًا. قد تختلف كثيرًا حسب المدينة والخبرة والشركة، وقد يكون عدد الإدخالات قليلًا جدًا لمهنة معينة.' },

  { id:'ihk', name:'IHK-Lehrstellenbörse', ar:'بورصة التدريب — غرف الصناعة والتجارة',
    url:'https://www.ihk.de/themen/ausbildung/ihk-lehrstellenboerse-5417308', kind:'رسمي · غرف مهنية',
    what:'بورصة أماكن التدريب لدى غرف الصناعة والتجارة. الشركات المسجّلة هنا معتمدة رسميًا للتدريب.',
    jobs:false, network:false, firms:'نعم — شركات معتمدة للتدريب', pay:'لا',
    when:'عندما تبحث عن مكان Ausbildung في المهن التجارية والصناعية واللوجستية والIT.',
    tip:'اتصل بغرفة IHK في منطقتك مباشرة واطلب قائمة الشركات المعتمدة للتدريب في مهنتك — كثير منها لا ينشر إعلانات.' },

  { id:'hwk', name:'Lehrstellenradar (Handwerk)', ar:'رادار أماكن التدريب — الحِرَف',
    url:'https://www.lehrstellen-radar.de/', kind:'رسمي · غرف الحِرَف',
    what:'بورصة أماكن التدريب والتدريب العملي في القطاع الحِرَفي، تديرها غرف الحِرَف. تعمل كموقع وكتطبيق.',
    jobs:false, network:false, firms:'نعم — ورش وشركات حِرَفية', pay:'لا',
    when:'للمهن الحِرَفية: البناء، الكهرباء، الصحي والتدفئة، السيارات، النجارة، الحلاقة، المخابز وغيرها.',
    tip:'المهن الحِرَفية فيها نقص كوادر شديد وفرص القبول فيها أعلى بكثير من المهن المكتبية.' },

  { id:'ausbildungde', name:'Ausbildung.de', ar:'أوسبيلدونغ',
    url:'https://www.ausbildung.de/suche/', kind:'تجاري · متخصص بالتدريب',
    what:'موقع متخصص بأماكن التدريب والدراسة المزدوجة، وفيه صفحات شرح لكل مهنة.',
    jobs:false, network:false, firms:'نعم — صفحات شركات مدرّبة', pay:'يعرض تقديرات لأجر التدريب',
    when:'للبحث عن Ausbildung ولقراءة وصف مبسّط للمهن قبل أن تقرر.',
    tip:'فلتر المدينة عندهم يعمل داخل الموقع نفسه — انسخ اسم المهنة بالألماني والصقه في خانة بحثهم.' },

  { id:'eures', name:'EURES', ar:'شبكة التوظيف الأوروبية',
    url:'https://eures.europa.eu/index_de', kind:'رسمي · الاتحاد الأوروبي',
    what:'شبكة التوظيف الرسمية للاتحاد الأوروبي: وظائف في كل دول الاتحاد ومعلومات عن شروط العمل والمعيشة.',
    jobs:true, network:false, firms:'محدود', pay:'معلومات عامة عن مستويات الأجور في الدول',
    when:'إن كنت مواطنًا أوروبيًا أو تحمل إقامة تسمح بالتنقل، أو تريد مقارنة ظروف العمل بين الدول.',
    tip:'مفيدة أيضًا لفهم إجراءات الاعتراف بالشهادات داخل الاتحاد.' },

  { id:'mig', name:'Make it in Germany', ar:'بوابة الحكومة للكوادر الأجنبية',
    url:'https://www.make-it-in-germany.com/de/', kind:'رسمي · حكومي',
    what:'البوابة الرسمية للحكومة الاتحادية للكوادر المتخصصة من الخارج: الفيزا، الاعتراف بالشهادات، البحث عن عمل، والحياة في ألمانيا.',
    jobs:true, network:false, firms:'لا', pay:'معلومات عامة',
    when:'إن كنت خارج ألمانيا أو في بداية طريقك: ابدأ من هنا لفهم المسار القانوني قبل البحث عن وظيفة.',
    tip:'الموقع متاح بالألمانية والإنجليزية والفرنسية والإسبانية — لا توجد نسخة عربية.' },

  { id:'anerk', name:'Anerkennung in Deutschland', ar:'بوابة الاعتراف بالشهادات',
    url:'https://www.anerkennung-in-deutschland.de/', kind:'رسمي · حكومي',
    what:'البوابة الرسمية للاعتراف بالمؤهلات المهنية الأجنبية: تخبرك أي جهة مختصة بشهادتك وما الإجراء المطلوب.',
    jobs:false, network:false, firms:'لا', pay:'لا',
    when:'قبل التقديم على أي وظيفة تحتاج مؤهلًا معترفًا به — خصوصًا في المهن المنظّمة (الصحة، القانون، التعليم، بعض المهن التقنية).',
    tip:'ابدأ الإجراء مبكرًا — قد يستغرق أشهرًا. واحمل إشعار الاستلام معك إلى المقابلات.' }
];

const JOB_SRC = PLATFORMS.map(p=>p.name+': '+p.url);

SCREENS.plattformen = function(){
  let h = pageHead('منصات البحث عن عمل','ليست قائمة أسماء — لكل منصة شرح: ماذا تجد فيها، هل فيها وظائف أم شبكة علاقات أم معلومات عن الشركات والرواتب، ومتى تكون مفيدة لك تحديدًا.','Jobportale & Netzwerke');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('info',18)+'<div><b>القاعدة العملية:</b> ابدأ بوكالة العمل (الأشمل)، ثم أضف منصة تجارية واحدة أو اثنتين، وابنِ ملفًا على شبكة مهنية واحدة. الانتشار على عشر منصات بلا متابعة أسوأ من ثلاث منصات مع تنبيهات مفعّلة ومتابعة أسبوعية.</div></div>';

  h += '<div class="row" style="flex-wrap:wrap">'+
    '<button class="btn soft sm" onclick="pfPrint()">'+ic('download',15)+'اطبع الدليل كـPDF</button>'+
    '<button class="btn soft sm" onclick="pfDocx()">نزّل كـWord</button>'+
    '<button class="btn ghost sm" onclick="go(\'jobs\')">افتح البحث بالفلاتر</button>'+
  '</div>';

  h += '<div class="stack-lg">'+PLATFORMS.map(p=>
    '<div class="entity pfcard"><div class="body">'+
      '<div class="bftop"><span class="tag">'+esc(p.kind)+'</span>'+
        (p.jobs?'<span class="tag alt">وظائف</span>':'')+
        (p.network?'<span class="tag alt">شبكة مهنية</span>':'')+
        (p.pay&&p.pay!=='لا'?'<span class="tag ghost">معلومات رواتب</span>':'')+'</div>'+
      '<div class="orgrow" style="margin-top:8px">'+obBadge(p.name)+'<h3>'+esc(p.ar)+'</h3></div>'+
      '<p class="de bfde">'+esc(p.name)+'</p>'+
      '<p class="small" style="margin-top:8px; line-height:1.9">'+esc(p.what)+'</p>'+
      '<table class="dtable" style="margin-top:12px"><tbody>'+
        '<tr><td>وظائف</td><td>'+(p.jobs?'نعم':'لا — ليست بورصة وظائف')+'</td></tr>'+
        '<tr><td>بناء شبكة مهنية</td><td>'+(p.network?'نعم':'لا')+'</td></tr>'+
        '<tr><td>معلومات عن الشركات</td><td>'+esc(p.firms)+'</td></tr>'+
        '<tr><td>معلومات رواتب</td><td>'+esc(p.pay)+'</td></tr>'+
        '<tr><td>متى تكون مفيدة؟</td><td>'+esc(p.when)+'</td></tr>'+
      '</tbody></table>'+
      '<div class="note tip" style="margin-top:12px">'+ic('bolt',16)+'<div>'+esc(p.tip)+'</div></div>'+
      (p.warn? '<div class="note warn" style="margin-top:10px">'+ic('alert',16)+'<div>'+esc(p.warn)+'</div></div>':'')+
      '<div class="row" style="margin-top:12px">'+extLink(p.url,'افتح '+p.ar, true)+'</div>'+
      srcTag(p.name, p.url)+
    '</div></div>').join('')+'</div>';

  h += '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR)+' أسماء المنصات علامات تجارية تعود لأصحابها، وتُذكر هنا للإحالة فقط.</div></div>';
  h += '</div>';
  return h;
};

function pfDocBody(){
  return PLATFORMS.map(p=>'<section><h2>'+esc(p.ar)+' — '+esc(p.name)+'</h2>'+
    '<div class="box"><div>'+esc(p.what)+'</div>'+
    '<table><tr><td>النوع</td><td>'+esc(p.kind)+'</td></tr>'+
    '<tr><td>وظائف</td><td>'+(p.jobs?'نعم':'لا')+'</td></tr>'+
    '<tr><td>شبكة مهنية</td><td>'+(p.network?'نعم':'لا')+'</td></tr>'+
    '<tr><td>معلومات عن الشركات</td><td>'+esc(p.firms)+'</td></tr>'+
    '<tr><td>معلومات رواتب</td><td>'+esc(p.pay)+'</td></tr>'+
    '<tr><td>متى تكون مفيدة</td><td>'+esc(p.when)+'</td></tr>'+
    '<tr><td>الرابط</td><td class="de">'+esc(p.url)+'</td></tr></table>'+
    '<div class="meta">نصيحة: '+esc(p.tip)+'</div>'+
    (p.warn?'<div class="meta">تنبيه: '+esc(p.warn)+'</div>':'')+
    '</div></section>').join('');
}
function pfPrint(){ printDoc({ title:'منصات البحث عن عمل في ألمانيا', sub:'Jobportale, Netzwerke und offizielle Stellen', rows:[['عدد المنصات',String(PLATFORMS.length)]], body:pfDocBody(), sources:JOB_SRC }); }
async function pfDocx(){
  let P=[];
  PLATFORMS.forEach(p=>{
    P.push(wp({ t:p.ar+' — '+p.name, b:true, sz:12.5, rule:true, before:160, after:60 }));
    P.push(wp({ t:p.what, sz:10.5, after:50 }));
    P.push(wp({ t:'النوع: '+p.kind, sz:10, color:'444444', after:20 }));
    P.push(wp({ t:'وظائف: '+(p.jobs?'نعم':'لا')+'  ·  شبكة مهنية: '+(p.network?'نعم':'لا'), sz:10, color:'444444', after:20 }));
    P.push(wp({ t:'معلومات عن الشركات: '+p.firms, sz:10, color:'444444', after:20 }));
    P.push(wp({ t:'معلومات رواتب: '+p.pay, sz:10, color:'444444', after:20 }));
    P.push(wp({ t:'متى تكون مفيدة: '+p.when, sz:10, after:20 }));
    P.push(wp({ t:'نصيحة: '+p.tip, sz:10, after:20 }));
    if(p.warn) P.push(wp({ t:'تنبيه: '+p.warn, sz:10, after:20 }));
    P.push(wp({ t:p.url, sz:9.5, color:'0B2A5B', after:40 }));
  });
  await saveDocx('Jobportale_Deutschland.docx','منصات البحث عن عمل في ألمانيا','Jobportale & Netzwerke',P,JOB_SRC,'Jobportale');
}

/* ================= مقارنة الرواتب ================= */
const GEHALT_SRC = [
  'Entgeltatlas — Bundesagentur für Arbeit (Bruttoentgelt sozialversicherungspflichtig Vollzeitbeschäftigter): https://web.arbeitsagentur.de/entgeltatlas/',
  'Entgelt-Statistik der Bundesagentur für Arbeit: https://statistik.arbeitsagentur.de/DE/Navigation/Statistiken/Themen-im-Fokus/Entgelt/Entgelt-Nav.html',
  'Lohnspiegel.de — WSI der Hans-Böckler-Stiftung (Lohn- und Gehaltscheck für über 500 Berufe): https://www.lohnspiegel.de/',
  'StepStone Gehaltsplaner: https://www.stepstone.de/gehaltsplaner/',
  'kununu (Gehaltsangaben von Nutzer:innen): https://www.kununu.com/de'
];

function ghState(){ if(!S.gh) S.gh = { beruf:'', title:'', branche:'', ort:'', exp:'', edu:'', zeit:'voll' }; return S.gh; }
const GH_EXP = [['','—'],['0','بلا خبرة / بعد التدريب مباشرة'],['1-3','1–3 سنوات'],['4-9','4–9 سنوات'],['10+','10 سنوات فأكثر']];
const GH_EDU = [['','—'],['ohne','بلا تأهيل رسمي (Helfer)'],['aus','تدريب مهني مكتمل (Ausbildung)'],['fw','تأهيل إضافي (Meister / Fachwirt / Techniker)'],['stud','شهادة جامعية']];

SCREENS.gehalt = function(arg){
  const g = ghState();
  if(arg){ const b = bfById(arg); if(b && !g.beruf){ g.beruf = b.de.split('/')[0].trim(); save(); } }
  let h = pageHead('مقارنة الرواتب','أدخل بياناتك، ثم افتح المصادر الحقيقية بضغطة واحدة. هذه الأداة <b>لا تعرض أرقامًا من عندها</b> — هي تجهّز بحثك وتفتح لك المصادر الرسمية والمجتمعية جنبًا إلى جنب لتقارن بنفسك.','Gehaltsvergleich');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note warn">'+ic('alert',18)+'<div><b>لماذا لا نكتب رقمًا هنا؟</b> لأن أي رقم نكتبه اليوم سيصبح قديمًا خلال أشهر، ولأن الراتب يختلف بشكل كبير حسب الولاية والمدينة والشركة وحجمها ووجود اتفاقية جماعية (Tarifvertrag) والخبرة والدوام. كتابة «المتوسط» بلا مصدر محدَّث سيضلّلك في التفاوض. لذلك نفتح لك المصادر مباشرة.</div></div>';

  h += '<div class="card pad-lg stack">'+
    '<h3>بياناتك</h3>'+
    '<div class="grid c2">'+
      ghField('beruf','المهنة (بالألماني — كما تُكتب في الإعلانات)','مثال: Fachkraft für Lagerlogistik')+
      ghField('title','المسمى الوظيفي إن اختلف','مثال: Schichtleiter Lager')+
      ghField('branche','القطاع / الصناعة','مثال: Logistik, Metallindustrie, Pflege')+
      ghField('ort','المدينة أو المنطقة','مثال: Köln')+
    '</div>'+
    '<div class="grid c2">'+
      '<div class="field"><label for="ghexp">الخبرة المهنية</label><select class="inp" id="ghexp" onchange="ghSet(\'exp\',this.value)">'+
        GH_EXP.map(o=>'<option value="'+o[0]+'"'+(g.exp===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select></div>'+
      '<div class="field"><label for="ghedu">المؤهل</label><select class="inp" id="ghedu" onchange="ghSet(\'edu\',this.value)">'+
        GH_EDU.map(o=>'<option value="'+o[0]+'"'+(g.edu===o[0]?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select></div>'+
    '</div>'+
    '<div class="field"><label>الدوام</label><div class="chiprow">'+
      [['voll','دوام كامل — Vollzeit'],['teil','دوام جزئي — Teilzeit'],['mini','ميني-جوب — Minijob']].map(o=>
        '<button class="chip'+(g.zeit===o[0]?' on':'')+'" onclick="ghSet(\'zeit\',\''+o[0]+'\')">'+esc(o[1])+'</button>').join('')+
    '</div></div>'+
  '</div>';

  const q = (g.beruf || g.title || '').trim();
  h += '<div class="card pad-lg"><h3>افتح المصادر</h3>'+
    (q? '<p class="small muted" style="margin-top:6px">البحث جاهز على: <b class="de">'+esc(q)+'</b>'+(g.ort?' · <b class="de">'+esc(g.ort)+'</b>':'')+'</p>'
      : '<div class="note info" style="margin-top:10px">'+ic('info',18)+'<div>اكتب اسم المهنة بالألماني أولًا حتى نجهّز لك البحث.</div></div>')+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      extLink('https://web.arbeitsagentur.de/entgeltatlas/','Entgeltatlas — المصدر الرسمي')+
      extLink('https://www.lohnspiegel.de/','Lohnspiegel — معهد WSI', true)+
      extLink('https://www.stepstone.de/gehaltsplaner/','StepStone Gehaltsplaner', true)+
      extLink('https://www.kununu.com/de','kununu — بيانات المستخدمين', true)+
      (q? '<button class="btn soft sm" onclick="copyText(\''+js(q)+'\',\'تم نسخ اسم المهنة — الصقه في خانة البحث\')">انسخ اسم المهنة</button>':'')+
    '</div>'+
  '</div>';

  /* بطاقات المصادر مع شرح ما تعنيه أرقام كل واحد */
  h += '<div class="stack-lg">';
  h += ghSrcCard('Entgeltatlas — Bundesagentur für Arbeit','المصدر الرسمي الأقوى',
    'يعتمد على إحصاء التوظيف الرسمي: الأجر الإجمالي (Bruttoentgelt) للموظفين بدوام كامل الخاضعين للتأمين الاجتماعي. هذه ليست عيّنة تطوعية بل بيانات إدارية شاملة.',
    ['يعرض قيمة وسيطة (Median) وليس متوسطًا حسابيًا — أي أن نصف العاملين يكسبون أقل ونصفهم أكثر.',
     'يمكن التصفية حسب الولاية والعمر والجنس ومستوى المهارة.',
     'لا يشمل العاملين بدوام جزئي ولا الميني-جوب.',
     'انتبه لتاريخ البيانات (Stand) المذكور في الصفحة — قد يتأخر عن السنة الحالية.'],
    'https://web.arbeitsagentur.de/entgeltatlas/','رسمي');
  h += ghSrcCard('Lohnspiegel.de — WSI / Hans-Böckler-Stiftung','مصدر بحثي غير ربحي',
    'قاعدة بيانات أجور يديرها معهد WSI التابع لمؤسسة هانس-بوكلر، وتغطي أكثر من 500 مهنة. البيانات من استبيان يشارك فيه العاملون أنفسهم.',
    ['يتيح تعديل النتيجة حسب الخبرة والولاية وحجم الشركة ووجود اتفاقية جماعية.',
     'مصدر غير ربحي — لا يبيع لك شيئًا مقابل الرقم.',
     'البيانات من إدخالات المشاركين، لذلك عدد الإجابات لكل مهنة يختلف.',
     'مفيد جدًا لمعرفة أثر Tarifvertrag على الراتب.'],
    'https://www.lohnspiegel.de/','بحثي غير ربحي');
  h += ghSrcCard('StepStone Gehaltsplaner','مصدر تجاري',
    'أداة رواتب تابعة لمنصة StepStone، مبنية على بيانات إعلانات الوظائف وإدخالات المستخدمين.',
    ['مفيد للوظائف المكتبية والتقنية و IT.',
     'الأرقام تعكس ما تُعلنه الشركات وما يُدخله المستخدمون — لا إحصاء رسميًا.',
     'قد يطلب منك بيانات مقابل عرض النتيجة الكاملة.'],
    'https://www.stepstone.de/gehaltsplaner/','تجاري');
  h += ghSrcCard('kununu','بيانات من الموظفين أنفسهم',
    'أرقام الرواتب في kununu مبنية على <b>Angaben von Nutzer:innen und Mitarbeiter:innen</b> — أي إدخالات طوعية من موظفين حاليين وسابقين لشركات محددة.',
    ['ميزتها الأساسية: تعطيك رقمًا لشركة بعينها لا لمهنة بشكل عام.',
     '<b>ليست راتبًا رسميًا ولا مضمونًا</b> — هي تقديرات.',
     'قد تختلف الأرقام كثيرًا حسب المدينة والخبرة والشركة.',
     'انظر دائمًا إلى <b>عدد الإدخالات (Anzahl der Angaben)</b> و<b>تاريخها (Stand)</b>: خمسة إدخالات لا تصنع متوسطًا موثوقًا.',
     'اقرأ التقييمات النصية إلى جانب الأرقام — تخبرك بالكثير عن جو العمل.'],
    'https://www.kununu.com/de','بيانات مستخدمين');
  h += '</div>';

  h += '<div class="card pad-lg"><h3>كيف تقارن بشكل صحيح؟</h3><ol class="steps" style="margin-top:12px">'+
    '<li><b>خذ رقمين على الأقل من مصدرين مختلفين</b> — رسمي (Entgeltatlas) ومجتمعي (Lohnspiegel أو kununu). إن تباعدا كثيرًا، فالسبب غالبًا اختلاف المنطقة أو مستوى الخبرة.</li>'+
    '<li><b>اضبط المنطقة.</b> الفروق بين الولايات والمدن الكبيرة والريف حقيقية وكبيرة.</li>'+
    '<li><b>اسأل عن الاتفاقية الجماعية.</b> شركة تتبع Tarifvertrag لها جدول رواتب علني غالبًا — هذا أدق مصدر ممكن.</li>'+
    '<li><b>احسب الحزمة لا الراتب فقط:</b> Urlaubsgeld، Weihnachtsgeld، علاوات الورديات (Zuschläge)، بدل المواصلات، التأهيل المدفوع، وعدد أيام الإجازة.</li>'+
    '<li><b>ميّز الإجمالي عن الصافي.</b> الأرقام المعلنة دائمًا Brutto (إجمالي). الصافي يعتمد على فئتك الضريبية (Steuerklasse) — استخدم حاسبة رسمية لذلك.</li>'+
    '<li><b>في التدريب المهني (Ausbildung)</b> أجر التدريب محدد سلفًا غالبًا ولا يُتفاوض عليه — التفاوض يبدأ بعد التخرج.</li>'+
    '</ol></div>';

  h += '<div class="note warn">'+ic('alert',18)+'<div><b>إن لم تجد بيانات كافية:</b> لا تخترع رقمًا ولا تعتمد على إدخال واحد. اكتب في تحضيرك «<span class="de">Keine ausreichenden aktuellen Daten gefunden</span>» واسأل صاحب العمل مباشرة عن نطاق الراتب لهذه الوظيفة — هذا سؤال مشروع ومعتاد تمامًا في ألمانيا.</div></div>';

  h += '<div class="row" style="flex-wrap:wrap">'+
    '<button class="btn soft sm" onclick="ghPrint()">'+ic('download',15)+'اطبع ورقة تحضير الراتب</button>'+
    '<button class="btn soft sm" onclick="ghDocx()">نزّل كـWord</button>'+
    '<button class="btn ghost sm" onclick="ivSetCat(\'geld\');go(\'ivbank\')">أسئلة المقابلة عن الراتب</button>'+
  '</div>';

  h += '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR)+' هذه الصفحة ليست استشارة مالية، ولا تضمن أي راتب.</div></div>';
  h += '</div>';
  return h;
};

function ghField(k, label, ph){
  const g = ghState();
  return '<div class="field"><label for="gh_'+k+'">'+esc(label)+'</label>'+
    '<input class="inp" id="gh_'+k+'" value="'+esc(g[k]||'')+'" placeholder="'+esc(ph)+'" oninput="ghSet(\''+k+'\',this.value,true)"></div>';
}
function ghSet(k,v,quiet){ const g=ghState(); g[k]=v; save(); if(!quiet) rerender(); }
function ghSrcCard(title, badge, what, notes, url, kind){
  return '<div class="entity ghcard"><div class="body">'+
    '<div class="bftop"><span class="tag">'+esc(kind)+'</span></div>'+
    '<div class="orgrow" style="margin-top:8px">'+obBadge(title)+'<h3>'+esc(title)+'</h3></div>'+
    '<p class="small muted">'+esc(badge)+'</p>'+
    '<p class="small" style="margin-top:8px; line-height:1.9">'+what+'</p>'+
    '<ul class="ticks" style="margin-top:10px">'+notes.map(n=>'<li>'+n+'</li>').join('')+'</ul>'+
    '<div class="row" style="margin-top:12px">'+extLink(url,'افتح المصدر', true)+'</div>'+
    srcTag(title, url)+
  '</div></div>';
}
function ghLabel(arr,v){ const o=arr.find(x=>x[0]===v); return o?o[1]:'—'; }
function ghBody(){
  const g = ghState();
  return '<section><h2>بياناتك</h2><table>'+
    '<tr><td>المهنة</td><td class="de">'+esc(g.beruf||'—')+'</td></tr>'+
    '<tr><td>المسمى الوظيفي</td><td class="de">'+esc(g.title||'—')+'</td></tr>'+
    '<tr><td>القطاع</td><td class="de">'+esc(g.branche||'—')+'</td></tr>'+
    '<tr><td>المكان</td><td class="de">'+esc(g.ort||'—')+'</td></tr>'+
    '<tr><td>الخبرة</td><td>'+esc(ghLabel(GH_EXP,g.exp))+'</td></tr>'+
    '<tr><td>المؤهل</td><td>'+esc(ghLabel(GH_EDU,g.edu))+'</td></tr>'+
    '<tr><td>الدوام</td><td>'+esc(g.zeit==='voll'?'دوام كامل':g.zeit==='teil'?'دوام جزئي':'ميني-جوب')+'</td></tr>'+
    '</table></section>'+
  '<section><h2>املأ الأرقام بنفسك من المصادر</h2><div class="box">'+
    '<p>افتح كل مصدر واكتب ما وجدته. لا تكتب رقمًا لم تقرأه من مصدر.</p>'+
    '<table><tr><th>المصدر</th><th>النطاق / القيمة</th><th>عدد الإدخالات</th><th>تاريخ البيانات</th></tr>'+
    ['Entgeltatlas (Bundesagentur für Arbeit)','Lohnspiegel.de (WSI)','StepStone Gehaltsplaner','kununu (Nutzerangaben)','الاتفاقية الجماعية Tarifvertrag','ما ذكره صاحب العمل']
      .map(s=>'<tr><td class="de">'+esc(s)+'</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>').join('')+
    '</table>'+
    '<p class="meta">إن لم تجد بيانات كافية لمهنتك: اكتب «Keine ausreichenden aktuellen Daten gefunden» ولا تخترع متوسطًا.</p>'+
  '</div></section>'+
  '<section><h2>الحزمة الكاملة — لا الراتب وحده</h2><div class="box"><ul>'+
    ['Grundgehalt (brutto) — الراتب الأساسي الإجمالي','Urlaubsgeld — بدل الإجازة','Weihnachtsgeld — بدل نهاية السنة',
     'Zuschläge für Schicht, Nacht, Wochenende — علاوات الورديات والليل والعطل','Fahrtkostenzuschuss / Jobticket — بدل المواصلات',
     'Betriebliche Altersvorsorge — ادخار التقاعد من الشركة','Weiterbildung — التأهيل المدفوع','Urlaubstage — عدد أيام الإجازة',
     'Überstundenregelung — طريقة تعويض الساعات الإضافية','Gehaltsanpassung nach der Probezeit — مراجعة الراتب بعد فترة التجربة']
    .map(x=>'<li class="de">'+esc(x)+'</li>').join('')+'</ul></div></section>'+
  '<section><h2>ملاحظة عن الأرقام</h2><div class="box">'+
    '<p>الأرقام الرسمية (Entgeltatlas) تعتمد على إحصاء التوظيف للعاملين بدوام كامل الخاضعين للتأمين الاجتماعي، وتُعرض غالبًا كقيمة وسيطة (Median) لا كمتوسط.</p>'+
    '<p>أرقام kununu و StepStone مبنية على إدخالات مستخدمين وإعلانات وظائف — هي تقديرية وليست راتبًا رسميًا ولا مضمونًا، وتختلف حسب المدينة والخبرة والشركة. راجع دائمًا عدد الإدخالات وتاريخها.</p>'+
    '<p>كل الأرقام المعلنة في ألمانيا إجمالية (brutto). الصافي يعتمد على الفئة الضريبية والحالة العائلية.</p>'+
  '</div></section>';
}
function ghPrint(){
  const g=ghState();
  printDoc({ title:'تحضير التفاوض على الراتب', sub:'Gehaltsvergleich — Vorbereitung',
    rows:[['المهنة',g.beruf||'—'],['المكان',g.ort||'—'],['الخبرة',ghLabel(GH_EXP,g.exp)]],
    body:ghBody(), sources:GEHALT_SRC });
}
async function ghDocx(){
  const g=ghState(), P=[];
  P.push(wp({ t:'بياناتك', b:true, sz:12.5, rule:true, after:60 }));
  [['المهنة',g.beruf],['المسمى الوظيفي',g.title],['القطاع',g.branche],['المكان',g.ort],
   ['الخبرة',ghLabel(GH_EXP,g.exp)],['المؤهل',ghLabel(GH_EDU,g.edu)],
   ['الدوام',g.zeit==='voll'?'دوام كامل':g.zeit==='teil'?'دوام جزئي':'ميني-جوب']]
    .forEach(r=>P.push(wp({ t:r[0]+': '+(r[1]||'—'), sz:10.5, after:25 })));
  P.push(wp({ t:'املأ الأرقام بنفسك من المصادر', b:true, sz:12.5, rule:true, before:160, after:60 }));
  P.push(wp({ t:'لا تكتب رقمًا لم تقرأه من مصدر. سجّل: النطاق، عدد الإدخالات، وتاريخ البيانات.', sz:10, color:'444444', after:60 }));
  ['Entgeltatlas (Bundesagentur für Arbeit)','Lohnspiegel.de (WSI)','StepStone Gehaltsplaner','kununu (Nutzerangaben)','Tarifvertrag','ما ذكره صاحب العمل']
    .forEach(s=>{ P.push(wp({ t:s, b:true, sz:10.5, before:60, after:20 }));
      P.push(wp({ t:'النطاق: ______________   عدد الإدخالات: ________   تاريخ البيانات: ________', sz:10, color:'444444', after:30 })); });
  P.push(wp({ t:'إن لم تجد بيانات كافية: «Keine ausreichenden aktuellen Daten gefunden» — ولا تخترع متوسطًا.', sz:10, color:'444444', before:60, after:60 }));
  P.push(wp({ t:'الحزمة الكاملة — لا الراتب وحده', b:true, sz:12.5, rule:true, before:160, after:60 }));
  ['Grundgehalt (brutto)','Urlaubsgeld','Weihnachtsgeld','Zuschläge (Schicht, Nacht, Wochenende)','Fahrtkostenzuschuss / Jobticket',
   'Betriebliche Altersvorsorge','Weiterbildung','Urlaubstage','Überstundenregelung','Gehaltsanpassung nach der Probezeit']
    .forEach(x=>P.push(wp({ t:'☐  '+x, sz:10.5, ind:true, after:20 })));
  P.push(wp({ t:'ملاحظة: أرقام Entgeltatlas رسمية وتُعرض غالبًا كقيمة وسيطة (Median) للعاملين بدوام كامل. أرقام kununu و StepStone مبنية على إدخالات مستخدمين وإعلانات — تقديرية وليست مضمونة. كل الأرقام brutto.', sz:9.5, color:'444444', before:80 }));
  await saveDocx('Gehaltsvergleich_Vorbereitung.docx','تحضير التفاوض على الراتب','Gehaltsvergleich',P,GEHALT_SRC,'Gehaltsvergleich');
}
