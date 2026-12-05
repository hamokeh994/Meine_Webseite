/* ===== p25_leben.js ===== */
/* ================= السكن · التطوع · تعلّم الألمانية =================
   كل رابط هنا فُتح وتم التحقق منه. لا إيميلات ولا روابط مخترعة:
   حيث لا يوجد بريد رسمي منشور، نكتب ذلك صراحةً ونحيل إلى صفحة الاتصال الرسمية.
*/

const L_WG      = 'https://www.wg-gesucht.de/';
const L_DIAK    = 'https://www.diakonie.de/engagieren';
const L_DIAK_FE = 'https://www.diakonie.de/informieren/infothek/aktuelles/themen/freiwilliges-engagement';
const L_TAFEL   = 'https://www.tafel.de/mitmachen';
const L_TAFEL_E = 'https://www.tafel.de/themen/ehrenamt';
const L_LERN    = 'https://www.lernlaterne.de/';

/* ================= 1. WG & Wohnung ================= */
const WOHN_SRC = [
  'WG-Gesucht.de: ' + L_WG,
  'Bundesagentur für Arbeit — Jobsuche (للانتقال بسبب العمل): https://www.arbeitsagentur.de/jobsuche/'
];

SCREENS.wohnen = function(){
  let h = pageHead('WG & Wohnung — السكن في ألمانيا','البحث عن غرفة في سكن مشترك أو شقة: أين تبحث، ما الوثائق المطلوبة، وكيف تحمي نفسك من الاحتيال.','Wohnungssuche');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="entity"><div class="body">'+
    '<div class="bftop"><span class="tag">منصة بحث</span><span class="tag alt">WG · شقق · بيوت</span></div>'+
    '<h3 style="margin-top:8px">WG-Gesucht</h3>'+
    '<p class="de bfde">WG-Gesucht.de</p>'+
    '<p class="small" style="margin-top:10px; line-height:2">أكبر منصة في ألمانيا للبحث عن غرفة في سكن مشترك وعن الشقق. وفق الموقع نفسه، الفئات المتاحة هي: '+
    '<b class="de">WG-Zimmer</b> (غرفة في سكن مشترك) · <b class="de">1-Zimmer-Wohnung</b> (شقة غرفة واحدة) · <b class="de">Wohnung</b> (شقة) · <b class="de">Haus</b> (بيت). '+
    'ويمكن تصفّح العروض (Angebote) وطلبات البحث (Gesuche). الاستخدام مجاني للباحثين الأفراد.</p>'+
    '<div class="row" style="margin-top:12px">'+extLink(L_WG,'افتح WG-Gesucht', true)+'</div>'+
    srcTag('WG-Gesucht.de', L_WG)+
  '</div></div>';

  h += '<div class="grid c2">'+
    '<div class="card"><h3>ما الفرق بين WG-Zimmer وشقة؟</h3><ul class="ticks" style="margin-top:10px">'+
      ['<b class="de">WG-Zimmer</b> — غرفة داخل شقة تتشاركها مع آخرين. أرخص، وأسرع في القبول، وأسهل للقادم الجديد.',
       '<b class="de">1-Zimmer-Wohnung</b> — شقة صغيرة مستقلة. أغلى، وتحتاج وثائق أكثر.',
       '<b class="de">Wohnung</b> — شقة كاملة بعدة غرف. المنافسة عليها الأشد في المدن الكبيرة.',
       'في المدن الجامعية تكون الغرف المشتركة هي الحل الواقعي الأول للقادمين الجدد.']
       .map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+
    '<div class="card"><h3>المصطلحات التي ستحدد ما تدفعه</h3><table class="dtable" style="margin-top:10px"><tbody>'+
      [['<span class="de">Kaltmiete</span>','الإيجار الأساسي بلا تكاليف'],
       ['<span class="de">Warmmiete</span>','الإيجار + التكاليف الإضافية — <b>هذا الرقم الذي يهمّك</b>'],
       ['<span class="de">Nebenkosten</span>','تكاليف التشغيل: ماء، تدفئة، نظافة، قمامة'],
       ['<span class="de">Kaution</span>','التأمين — قانونيًا لا يتجاوز ثلاثة أشهر من Kaltmiete'],
       ['<span class="de">Provision</span>','عمولة الوسيط'],
       ['<span class="de">Staffelmiete</span>','إيجار يرتفع تلقائيًا بمواعيد محددة في العقد'],
       ['<span class="de">Nachmieter</span>','من يحلّ محل المستأجر الحالي'],
       ['<span class="de">Möbliert</span>','مفروشة']]
       .map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</tbody></table></div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>الوثائق التي تُطلب عادةً</h3>'+
    '<p class="small muted" style="margin-top:6px">تختلف حسب المؤجّر ونوع السكن. جهّزها في ملف PDF واحد قبل أن تبدأ البحث — السرعة تصنع الفرق في المدن الكبيرة.</p>'+
    '<ul class="ticks" style="margin-top:12px">'+
    ['نسخة من الهوية أو الإقامة','إفادة دخل أو عقد عمل أو عقد تدريب (<span class="de">Verdienstbescheinigung</span>)',
     'تقرير <span class="de">SCHUFA</span> — يُطلب كثيرًا للشقق','إفادة عدم وجود متأخرات إيجار من المؤجّر السابق (<span class="de">Mietschuldenfreiheitsbescheinigung</span>)',
     'كفيل عند الحاجة (<span class="de">Bürge</span>) — شائع للطلاب','رسالة تعريف قصيرة عن نفسك — مهمة جدًا في طلبات WG']
     .map(x=>'<li>'+x+'</li>').join('')+'</ul>'+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="STCAT=\'wohn\';go(\'saetze\')">جمل جاهزة للتواصل مع المؤجّر</button></div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>Sicherheit bei der Wohnungssuche — احمِ نفسك</h3>'+
    '<div class="note bad" style="margin-top:12px">'+ic('alert',18)+'<div><b>قاعدة واحدة تحميك من أغلب عمليات الاحتيال: لا تدفع أي مبلغ قبل أن ترى السكن بنفسك وتوقّع عقدًا مكتوبًا.</b></div></div>'+
    '<ul class="xs" style="margin-top:14px">'+
    ['من يطلب منك تحويل التأمين قبل المعاينة — احتيال في الغالب.',
     'من يقول إنه في الخارج ويرسل المفاتيح بالبريد بعد الدفع — احتيال معروف ومتكرر.',
     'من يرفض المعاينة أو مكالمة الفيديو بحجج متغيرة.',
     'إعلان بسعر أقل بكثير من السوق في موقع مرغوب — السبب غالبًا ليس الحظ.',
     'الطلب بالدفع عبر خدمات تحويل الأموال أو بطاقات مسبقة الدفع أو العملات الرقمية.',
     'رفض إعطائك عنوانًا كاملًا أو اسمًا حقيقيًا قبل الدفع.',
     'الضغط عليك بأن هناك عشرة أشخاص ينتظرون وأن عليك الحسم اليوم.',
     'عقد بلا اسم مؤجّر واضح وبلا عنوان — لا توقّعه.']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
    '<div class="note good" style="margin-top:14px">'+ic('check',18)+'<div><b>ما يجب أن تحصل عليه دائمًا:</b> عقد إيجار مكتوب باسمك · إيصال بالتأمين · '+
    '<span class="de">Wohnungsgeberbestätigung</span> (إفادة المؤجّر) — وهي ضرورية لتسجيل سكنك رسميًا (<span class="de">Anmeldung</span>) وبدونها لا تستطيع إنجاز معاملات أخرى.</div></div>'+
  '</div>';

  h += printBar('wohnPrint()','wohnDocx()','اطبع دليل السكن');
  h += srcBlock([[L_WG,'WG-Gesucht.de']]);
  h += '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR)+' هذه الصفحة ليست استشارة قانونية في قانون الإيجار. عند نزاع فعلي راجع مركز استشارة المستأجرين (<span class="de">Mieterverein</span>) أو محاميًا.</div></div>';
  h += '</div>';
  return h;
};
function wohnBody(){
  return '<section><h2>أين تبحث؟</h2><div class="box">'+
    '<p><b>WG-Gesucht.de</b> — أكبر منصة للبحث عن غرفة في سكن مشترك وعن الشقق. الفئات: WG-Zimmer · 1-Zimmer-Wohnung · Wohnung · Haus. الاستخدام مجاني للباحثين الأفراد.</p>'+
    '<div class="meta de">'+esc(L_WG)+'</div></div></section>'+
  '<section><h2>المصطلحات التي تحدد ما تدفعه</h2><table>'+
    [['Kaltmiete','الإيجار الأساسي بلا تكاليف'],['Warmmiete','الإيجار + التكاليف — هذا الرقم الذي يهمّك'],
     ['Nebenkosten','ماء، تدفئة، نظافة، قمامة'],['Kaution','التأمين — قانونيًا لا يتجاوز ثلاثة أشهر من Kaltmiete'],
     ['Provision','عمولة الوسيط'],['Staffelmiete','إيجار يرتفع بمواعيد محددة'],['Nachmieter','من يحلّ محل المستأجر'],['Möbliert','مفروشة']]
     .map(r=>'<tr><td class="de">'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table></section>'+
  '<section><h2>الوثائق المطلوبة عادةً</h2><div class="box"><ul>'+
    ['نسخة من الهوية أو الإقامة','إفادة دخل أو عقد عمل أو عقد تدريب','تقرير SCHUFA','إفادة عدم وجود متأخرات إيجار',
     'كفيل عند الحاجة','رسالة تعريف قصيرة عن نفسك'].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
    '<div class="meta">تختلف حسب المؤجّر ونوع السكن.</div></div></section>'+
  '<section class="pagebreak"><h2>احمِ نفسك من الاحتيال</h2><div class="box">'+
    '<p><b>لا تدفع أي مبلغ قبل أن ترى السكن بنفسك وتوقّع عقدًا مكتوبًا.</b></p><ul>'+
    ['طلب التأمين قبل المعاينة','ادّعاء الوجود في الخارج وإرسال المفاتيح بالبريد بعد الدفع','رفض المعاينة أو مكالمة الفيديو',
     'سعر أقل بكثير من السوق في موقع مرغوب','الدفع عبر خدمات تحويل أموال أو عملات رقمية','رفض إعطاء عنوان أو اسم حقيقي',
     'الضغط بالحسم اليوم','عقد بلا اسم مؤجّر واضح'].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
    '<p>ما يجب أن تحصل عليه: عقد إيجار مكتوب · إيصال بالتأمين · Wohnungsgeberbestätigung لتسجيل السكن (Anmeldung).</p></div></section>';
}
function wohnPrint(){ printDoc({ title:'WG & Wohnung — السكن في ألمانيا', sub:'أين تبحث · المصطلحات · الوثائق · الحماية من الاحتيال', body:wohnBody(), sources:WOHN_SRC }); }
async function wohnDocx(){
  const P=[];
  P.push(wp({ t:'أين تبحث؟', b:true, sz:12.5, rule:true, after:60 }));
  P.push(wp({ t:'WG-Gesucht.de — أكبر منصة للبحث عن غرفة في سكن مشترك وعن الشقق. الفئات: WG-Zimmer · 1-Zimmer-Wohnung · Wohnung · Haus.', sz:10.5, after:25 }));
  P.push(wp({ t:L_WG, sz:9.5, color:'0B2A5B', after:60 }));
  P.push(wp({ t:'المصطلحات', b:true, sz:12.5, rule:true, before:140, after:60 }));
  [['Kaltmiete','الإيجار الأساسي بلا تكاليف'],['Warmmiete','الإيجار + التكاليف'],['Nebenkosten','ماء وتدفئة ونظافة وقمامة'],
   ['Kaution','التأمين — لا يتجاوز ثلاثة أشهر من Kaltmiete'],['Provision','عمولة الوسيط'],['Wohnungsgeberbestätigung','إفادة المؤجّر لتسجيل السكن']]
   .forEach(r=>P.push(wp({ t:r[0]+'  =  '+r[1], sz:10.5, after:20 })));
  P.push(wp({ t:'احمِ نفسك من الاحتيال', b:true, sz:12.5, rule:true, before:140, after:60 }));
  P.push(wp({ t:'لا تدفع أي مبلغ قبل أن ترى السكن بنفسك وتوقّع عقدًا مكتوبًا.', b:true, sz:11, after:40 }));
  ['طلب التأمين قبل المعاينة','إرسال المفاتيح بالبريد بعد الدفع','رفض المعاينة','سعر أقل بكثير من السوق',
   'الدفع عبر تحويل أموال أو عملات رقمية','الضغط بالحسم اليوم','عقد بلا اسم مؤجّر واضح']
   .forEach(x=>P.push(wp({ t:'×  '+x, sz:10.5, ind:true, after:18 })));
  await saveDocx('WG_und_Wohnung.docx','WG & Wohnung — السكن في ألمانيا','Wohnungssuche', P, WOHN_SRC, 'Wohnung');
}

/* ================= 2. Ehrenamt — Diakonie · Tafel ================= */
const EHREN_ORGS = [
  { id:'diakonie', name:'Diakonie Deutschland', ar:'الدياكوني — العمل الاجتماعي الإنجيلي',
    was:'إحدى أكبر جهات العمل الاجتماعي في ألمانيا، تابعة للكنيسة الإنجيلية. تعمل في مجالات الفقر والدمج والهجرة والأسرة والإعاقة ورعاية المسنين، ولها شبكة مؤسسات منتشرة في كل ألمانيا.',
    arten:['<span class="de">Ehrenamt</span> — تطوّع بساعات مرنة إلى جانب دراستك أو عملك',
           '<span class="de">Freiwilligendienste</span> — خدمة تطوعية منظّمة بدوام كامل مثل FSJ و BFD',
           'الدعم الاجتماعي للأشخاص في أوضاع صعبة',
           'برامج دعم القادمين الجدد والمهاجرين'],
    fuer:'من يريد عملًا اجتماعيًا حقيقيًا مع الناس، ومن يريد بناء خبرة ألمانية ومرجع (Zeugnis) قبل التقديم على تدريب مهني في المجال الاجتماعي أو الصحي.',
    wie:'وفق الموقع الرسمي، تجد الفرص المحلية عبر «<span class="de">Hilfe vor Ort</span>» و«<span class="de">Einrichtungssuche</span>» — أي البحث عن مؤسسة قريبة منك، لأن التطوّع يُنظَّم محليًا لا مركزيًا.',
    tipp:'ابحث عن أقرب مؤسسة Diakonie في مدينتك وتواصل معها مباشرة. المؤسسة المحلية هي من تحدد المهام والشروط — وليس المكتب الاتحادي.',
    links:[[L_DIAK,'Diakonie — Engagieren (الصفحة الرسمية للتطوّع)'],[L_DIAK_FE,'Diakonie — Freiwilliges Engagement']],
    kontakt:'العنوان الرسمي المنشور: Diakonie Deutschland, Caroline-Michaelis-Straße 1, 10115 Berlin. <b>لا ننشر بريدًا إلكترونيًا هنا لأننا لم نتحقق من بريد مخصص للتطوّع</b> — استخدم صفحة الاتصال على الموقع الرسمي أو تواصل مع المؤسسة المحلية.' },

  { id:'tafel', name:'Tafel Deutschland', ar:'التافل — إنقاذ الطعام وتوزيعه',
    was:'من أكبر الحركات الاجتماعية في ألمانيا. تنقذ الأطعمة الصالحة من الإتلاف وتوزّعها على المتضررين من الفقر. وفق الموقع الرسمي تعمل بشبكة تضم نحو 77 ألف متطوع، و94% من العاملين فيها متطوعون.',
    arten:['فرز الأطعمة وفحص صلاحيتها','تعبئة وتوزيع الطعام في نقاط التسليم','نقل البضائع بالسيارات (يحتاج رخصة قيادة)',
           'استقبال الزوار وتنظيم الدور','الخدمة التطوعية الاتحادية (Bundesfreiwilligendienst)','برنامج الشباب <span class="de">Tafel Jugend</span>'],
    fuer:'وفق الموقع الرسمي: «<span class="de">Unabhängig von Alter und Lebensgeschichte können sich alle, die konkret vor Ort helfen möchten, bei einer Tafel engagieren</span>» — أي بغضّ النظر عن العمر أو قصة الحياة، يستطيع كل من يريد المساعدة محليًا أن يتطوّع.',
    wie:'الموقع الرسمي يوفّر أداة «<span class="de">Tafel-Suche</span>» للعثور على أقرب Tafel، ثم تتواصل معها مباشرة: «<span class="de">Kontaktieren Sie die Tafel in Ihrer Nähe</span>».',
    tipp:'مدخل ممتاز للقادمين الجدد: العمل عملي وبسيط، والألمانية المطلوبة أساسية، وتحصل على مرجع ألماني حقيقي وشبكة معارف خلال أسابيع.',
    links:[[L_TAFEL,'Tafel — Mitmachen (صفحة المشاركة الرسمية)'],[L_TAFEL_E,'Tafel — Ehrenamt']],
    kontakt:'التواصل يتم مع الـTafel المحلية عبر أداة البحث في الموقع الرسمي. <b>لا ننشر بريدًا إلكترونيًا هنا لأن لكل Tafel محلية بياناتها الخاصة</b> — وأي بريد نكتبه سيكون خاطئًا لأغلب المدن.' }
];
const EHREN_SRC = [
  'Diakonie Deutschland — Engagieren: ' + L_DIAK,
  'Diakonie Deutschland — Freiwilliges Engagement: ' + L_DIAK_FE,
  'Tafel Deutschland — Mitmachen: ' + L_TAFEL,
  'Tafel Deutschland — Ehrenamt: ' + L_TAFEL_E
];

SCREENS.ehrenamt = function(){
  let h = pageHead('Ehrenamt & Freiwilligenarbeit','التطوّع في ألمانيا ليس عملًا بلا مقابل — هو أسرع طريق لبناء خبرة ألمانية وشهادة ومرجع وشبكة معارف، وكثيرون دخلوا منه إلى تدريب مهني أو وظيفة.','Ehrenamt & Freiwilligenarbeit');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('info',18)+'<div><b>لماذا يستحق التطوّع وقتك؟</b> يعطيك ثلاثة أشياء يصعب الحصول عليها كقادم جديد: <b>مرجع ألماني (Zeugnis)</b> يثبت التزامك، و<b>ممارسة لغوية يومية</b> في سياق حقيقي، و<b>شبكة معارف</b> كثيرًا ما تأتي منها الفرصة التالية.</div></div>';

  h += '<div class="stack-lg">'+EHREN_ORGS.map(o=>
    '<div class="entity"><div class="body">'+
      '<div class="bftop"><span class="tag">منظمة وطنية</span><span class="tag alt">تطوّع محلي</span></div>'+
      '<h3 style="margin-top:8px">'+esc(o.ar)+'</h3>'+
      '<p class="de bfde">'+esc(o.name)+'</p>'+
      '<p class="small" style="margin-top:10px; line-height:2">'+esc(o.was)+'</p>'+
      '<div style="margin-top:12px"><b class="small">أنواع فرص التطوّع:</b><ul class="ticks" style="margin-top:6px">'+o.arten.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+
      '<table class="dtable" style="margin-top:12px"><tbody>'+
        '<tr><td>لمن تناسب</td><td>'+o.fuer+'</td></tr>'+
        '<tr><td>كيف تبدأ</td><td>'+o.wie+'</td></tr>'+
        '<tr><td>بيانات التواصل</td><td>'+o.kontakt+'</td></tr>'+
      '</tbody></table>'+
      '<div class="note tip" style="margin-top:12px">'+ic('bolt',16)+'<div>'+esc(o.tipp)+'</div></div>'+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+o.links.map(l=>extLink(l[0],l[1],true)).join('')+'</div>'+
      srcTag(o.name, o.links[0][0])+
    '</div></div>').join('')+'</div>';

  h += '<div class="card pad-lg"><h3>منظمات أخرى داخل المنصة</h3>'+
    '<p class="small muted" style="margin-top:6px">قسم «التطوع» في المنصة يحتوي على '+num(ORGS.length)+' منظمة إضافية موثّقة بروابطها وبيانات تواصلها الرسمية، مع فلاتر حسب نوع التطوّع.</p>'+
    '<div class="row" style="margin-top:12px"><button class="btn" onclick="go(\'volunteer\')">'+ic('heart',16)+'افتح قائمة المنظمات الكاملة</button></div></div>';

  h += '<div class="card pad-lg"><h3>قبل أن تبدأ — أسئلة اسألها للمنظمة</h3><ul class="ticks" style="margin-top:10px">'+
    ['ما المهام بالضبط وكم ساعة أسبوعيًا؟','هل أحصل على شهادة أو مرجع في النهاية (<span class="de">Zeugnis / Bescheinigung</span>)؟',
     'هل هناك تأمين أثناء التطوّع (<span class="de">Versicherungsschutz</span>)؟','هل تُعوَّض مصاريف المواصلات؟',
     'هل يلزم سجل جنائي موسّع (<span class="de">erweitertes Führungszeugnis</span>)؟ — إلزامي عند العمل مع أطفال أو قاصرين',
     'ما مستوى الألمانية المطلوب فعلًا؟','هل هناك تدريب أو مرافقة في البداية؟']
     .map(x=>'<li>'+x+'</li>').join('')+'</ul>'+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="STCAT=\'hoef\';go(\'saetze\')">جمل جاهزة للتواصل</button></div></div>';

  h += printBar('ehPrint()','ehDocx()','اطبع دليل التطوع');
  h += srcBlock(EHREN_ORGS.map(o=>o.links).flat());
  h += '</div>';
  return h;
};
function ehBody(){
  return EHREN_ORGS.map(o=>'<section><h2>'+esc(o.ar)+'</h2><p class="de bfsub">'+esc(o.name)+'</p><div class="box">'+
    '<div>'+esc(o.was)+'</div>'+
    '<div><u>أنواع التطوّع:</u></div><ul>'+o.arten.map(x=>'<li>'+esc(x.replace(/<[^>]+>/g,''))+'</li>').join('')+'</ul>'+
    '<table><tr><td>لمن تناسب</td><td>'+esc(o.fuer.replace(/<[^>]+>/g,''))+'</td></tr>'+
    '<tr><td>كيف تبدأ</td><td>'+esc(o.wie.replace(/<[^>]+>/g,''))+'</td></tr>'+
    '<tr><td>التواصل</td><td>'+esc(o.kontakt.replace(/<[^>]+>/g,''))+'</td></tr></table>'+
    '<div class="meta">'+esc(o.tipp)+'</div>'+
    o.links.map(l=>'<div class="meta de">'+esc(l[1])+': '+esc(l[0])+'</div>').join('')+
  '</div></section>').join('')+
  '<section><h2>أسئلة اسألها للمنظمة قبل أن تبدأ</h2><div class="box"><ul>'+
    ['ما المهام بالضبط وكم ساعة أسبوعيًا؟','هل أحصل على شهادة أو مرجع (Zeugnis / Bescheinigung)؟','هل هناك تأمين أثناء التطوّع؟',
     'هل تُعوَّض مصاريف المواصلات؟','هل يلزم erweitertes Führungszeugnis؟','ما مستوى الألمانية المطلوب فعلًا؟','هل هناك تدريب أو مرافقة في البداية؟']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></section>';
}
function ehPrint(){ printDoc({ title:'Ehrenamt & Freiwilligenarbeit', sub:'Diakonie · Tafel · وكيف تبدأ', body:ehBody(), sources:EHREN_SRC }); }
async function ehDocx(){
  const P=[];
  EHREN_ORGS.forEach(o=>{
    P.push(wp({ t:o.ar+' — '+o.name, b:true, sz:12.5, rule:true, before:150, after:50 }));
    P.push(wp({ t:o.was, sz:10.5, after:35 }));
    P.push(wp({ t:'أنواع التطوّع:', b:true, sz:10, after:18 }));
    o.arten.forEach(x=>P.push(wp({ t:'•  '+x.replace(/<[^>]+>/g,''), sz:10, ind:true, after:16 })));
    P.push(wp({ t:'لمن تناسب: '+o.fuer.replace(/<[^>]+>/g,''), sz:10, after:20 }));
    P.push(wp({ t:'كيف تبدأ: '+o.wie.replace(/<[^>]+>/g,''), sz:10, after:20 }));
    P.push(wp({ t:'التواصل: '+o.kontakt.replace(/<[^>]+>/g,''), sz:10, after:20 }));
    o.links.forEach(l=>P.push(wp({ t:l[1]+': '+l[0], sz:9.5, color:'0B2A5B', after:18 })));
  });
  await saveDocx('Ehrenamt_Diakonie_Tafel.docx','Ehrenamt & Freiwilligenarbeit','Diakonie · Tafel', P, EHREN_SRC, 'Ehrenamt');
}

/* ================= 3. Deutsch lernen — LernLaterne ================= */
const DL_SRC = [
  'LernLaterne: ' + L_LERN,
  'Goethe-Institut: https://www.goethe.de/',
  'telc: https://www.telc.net/',
  'Bundesagentur für Arbeit — Berufsberatung: ' + Q_BA_BERAT
];

SCREENS.deutsch = function(){
  let h = pageHead('Deutsch lernen — تعلّم الألمانية','مصادر لتعلّم الألمانية إلى جانب دورتك، ثم الانتقال من الألمانية العامة إلى لغة مهنتك — وهي ما يسأل عنه صاحب العمل فعلًا.','Deutsch lernen');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  /* بطاقة LernLaterne */
  h += '<div class="entity"><div class="body">'+
    '<div class="bftop"><span class="tag">منصة تعلّم</span><span class="tag alt">A1 – B2</span></div>'+
    '<h3 style="margin-top:8px">LernLaterne — Deutsch lernen mit Geschichten, Dialogen und interaktiven Übungen</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:2">منصة لتعلّم الألمانية عبر القصص والحوارات. وفق موقعها الرسمي هي «<span class="de">eine Plattform für Menschen, die gern Sprachen lernen</span>» — منصة لمن يحب تعلّم اللغات، وتصلح للتعلّم الذاتي وللاستخدام داخل الدرس وللتحضير للامتحانات.</p>'+
    '<table class="dtable" style="margin-top:12px"><tbody>'+
      '<tr><td>نوع المحتوى</td><td><span class="de">Geschichten und Dialoge</span> مع <span class="de">Audios</span> وتمارين تفاعلية عبر الإنترنت — قراءة واستماع ومفردات وقواعد</td></tr>'+
      '<tr><td>المستويات</td><td><span class="de">von A1 bis B2</span> — من A1 إلى B2 حسب المحتوى المتاح</td></tr>'+
      '<tr><td>لمن تناسب</td><td>التعلّم الذاتي (<span class="de">Selbststudium</span>) · الدرس (<span class="de">Unterricht</span>) · التحضير للامتحان (<span class="de">Prüfungsvorbereitung</span>)</td></tr>'+
      '<tr><td>مزايا مذكورة على الموقع</td><td>نصوص تفاعلية للقراءة والاستماع · إمكانية ضبط سرعة الصوت · ترجمة عند تمرير المؤشر · إعدادات تعلّم قابلة للتخصيص · إمكانية تنزيل ملفات PDF</td></tr>'+
      '<tr><td>اللغات</td><td>التركيز حاليًا على الألمانية، ولغات أخرى مخطط لها وفق الموقع</td></tr>'+
    '</tbody></table>'+
    '<div class="note info" style="margin-top:12px">'+ic('info',18)+'<div>الموقع يشير إلى وجود نظام اشتراك (<span class="de">Abo</span>) ومحتوى محمي بكلمة مرور. <b>تحقّق من شروط الاستخدام والتكلفة على الموقع نفسه قبل التسجيل</b> — نحن لا نعرض أسعارًا هنا لأنها قد تتغير.</div></div>'+
    '<div class="row" style="margin-top:12px">'+extLink(L_LERN,'LernLaterne öffnen — افتح LernLaterne', true)+'</div>'+
    srcTag('LernLaterne — الموقع الرسمي', L_LERN)+
    '<p class="tiny muted" style="margin-top:10px">محتوى LernLaterne ملك لأصحابه ولا يُنسخ داخل هذه المنصة ولا داخل ملفات PDF التي تُنشئها منها. ما تقرأه هنا وصف مختصر وإحالة إلى الموقع الرسمي.</p>'+
  '</div></div>';

  h += '<div class="card pad-lg"><h3>خطة عملية للانتقال من اللغة العامة إلى لغة المهنة</h3>'+
    '<ol class="steps" style="margin-top:12px">'+
    [['ثبّت الأساس','أنهِ مستواك الحالي بشكل صحيح قبل القفز. المستوى الناقص يظهر فورًا في المقابلة.'],
     ['اقرأ واسمع يوميًا بمحتوى مفهوم','القصص والحوارات المستوى المناسب أنفع من النصوص الصعبة. عشرون دقيقة يوميًا أفضل من ثلاث ساعات أسبوعيًا.'],
     ['انتقل إلى مصطلحات مهنتك','هذا ما يفرّق بين متقدّم ومتقدّم. المعجم المهني في المنصة فيه '+(typeof GL_TOTAL!=='undefined'? GL_TOTAL : '1000')+' مصطلح موزّعة على المجالات.'],
     ['احفظ الجمل لا الكلمات المفردة','قسم «Nützliche Sätze» يعطيك الجمل كما تُقال فعلًا في كل موقف.'],
     ['تكلّم بصوت عالٍ','سجّل نفسك تجيب عن سؤال مقابلة واسمع التسجيل. مزعج في البداية ومفيد جدًا.'],
     ['اجعل الألمانية جزءًا من يومك','التطوّع أو العمل الجزئي يعطيانك ممارسة يومية لا تعطيها أي دورة.'],
     ['خذ شهادة معتمدة','telc أو Goethe أو ÖSD أو TestDaF — الشهادة هي ما يُقبل رسميًا، لا تقديرك لمستواك.']]
     .map(s=>'<li><b>'+esc(s[0])+'</b> — '+esc(s[1])+'</li>').join('')+'</ol>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      '<button class="btn soft sm" onclick="go(\'glossary\')">المعجم المهني</button>'+
      '<button class="btn soft sm" onclick="go(\'saetze\')">Nützliche Sätze</button>'+
      '<button class="btn soft sm" onclick="go(\'language\')">الألمانية المهنية</button>'+
      '<button class="btn ghost sm" onclick="go(\'ivbank\')">تدرّب على المقابلة</button>'+
    '</div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>ما مستوى اللغة المطلوب فعلًا؟</h3>'+
    '<div class="tablewrap" style="margin-top:12px"><table class="cmp"><thead><tr><th>الهدف</th><th>المستوى المطلوب عمليًا</th></tr></thead><tbody>'+
    [['عمل مساعد بسيط (Helfer)','A2 – B1 في كثير من الأماكن'],
     ['التدريب المهني (Ausbildung)','B1 كحد أدنى عملي؛ والمدرسة المهنية تتطلب أكثر'],
     ['مهن التعامل مع الناس (تمريض، رعاية، بيع، مكتب)','B2 عمليًا — وكثير من جهات العمل تطلبها كتابةً'],
     ['المهن الصحية المنظّمة (تمريض، علاج طبيعي، إسعاف)','B2 غالبًا شرط للاعتراف أو للتوظيف — تحقق من الجهة المختصة في ولايتك'],
     ['علاج النطق (Logopädie)','مستوى قريب من الناطق الأصلي — قيّم هذا بصدق'],
     ['الدراسة الجامعية','C1 غالبًا، أو TestDaF / DSH حسب الجامعة والتخصص']]
     .map(r=>'<tr><td class="k">'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+
    '</tbody></table></div>'+
    '<p class="tiny muted" style="margin-top:10px">هذه أرقام إرشادية عملية وليست شروطًا قانونية موحّدة. الشرط الملزم تحدده الجهة المختصة أو صاحب العمل أو الجامعة، ويختلف حسب الولاية والمؤسسة.</p>'+
  '</div>';

  h += printBar('dlPrint()','dlDocx()','اطبع خطة تعلّم الألمانية');
  h += srcBlock([[L_LERN,'LernLaterne'],['https://www.goethe.de/','Goethe-Institut'],['https://www.telc.net/','telc'],[Q_BA_BERAT,'Berufsberatung — Bundesagentur für Arbeit']]);
  h += '<div class="note info">'+ic('info',18)+'<div>LernLaterne جهة خارجية مستقلة. لا توجد أي علاقة رعاية أو شراكة بينها وبين هذه المنصة، والمعلومات أعلاه ملخّصة من موقعها الرسمي بتاريخ التحقق المذكور.</div></div>';
  h += '</div>';
  return h;
};
function dlBody(){
  return '<section><h2>LernLaterne</h2><div class="box">'+
    '<p><b>LernLaterne — Deutsch lernen mit Geschichten, Dialogen und interaktiven Übungen.</b></p>'+
    '<p>منصة لتعلّم الألمانية عبر القصص والحوارات، تصلح للتعلّم الذاتي وللدرس وللتحضير للامتحانات.</p>'+
    '<table><tr><td>نوع المحتوى</td><td>Geschichten und Dialoge مع Audios وتمارين تفاعلية — قراءة واستماع ومفردات وقواعد</td></tr>'+
    '<tr><td>المستويات</td><td>von A1 bis B2</td></tr>'+
    '<tr><td>مزايا مذكورة رسميًا</td><td>نصوص تفاعلية · ضبط سرعة الصوت · ترجمة عند التمرير · إعدادات قابلة للتخصيص · تنزيل PDF</td></tr></table>'+
    '<div class="meta">الموقع يشير إلى نظام اشتراك ومحتوى محمي — تحقّق من الشروط والتكلفة على الموقع نفسه.</div>'+
    '<div class="meta de">'+esc(L_LERN)+'</div>'+
    '<div class="meta">محتوى LernLaterne ملك لأصحابه ولم يُنسخ في هذا الملف. ما ورد أعلاه وصف مختصر وإحالة إلى المصدر الرسمي.</div>'+
  '</div></section>'+
  '<section><h2>من اللغة العامة إلى لغة المهنة</h2><div class="box"><ul>'+
    ['ثبّت الأساس قبل القفز إلى المستوى التالي','اقرأ واسمع يوميًا بمحتوى مفهوم — عشرون دقيقة يوميًا أفضل من ثلاث ساعات أسبوعيًا',
     'انتقل إلى مصطلحات مهنتك','احفظ الجمل لا الكلمات المفردة','تكلّم بصوت عالٍ وسجّل نفسك',
     'اجعل الألمانية جزءًا من يومك عبر التطوّع أو العمل الجزئي','خذ شهادة معتمدة: telc أو Goethe أو ÖSD أو TestDaF']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></section>'+
  '<section><h2>ما مستوى اللغة المطلوب فعلًا؟</h2><table><tr><th>الهدف</th><th>المستوى المطلوب عمليًا</th></tr>'+
    [['عمل مساعد بسيط','A2 – B1 في كثير من الأماكن'],['التدريب المهني','B1 كحد أدنى عملي'],
     ['مهن التعامل مع الناس','B2 عمليًا'],['المهن الصحية المنظّمة','B2 غالبًا — تحقق من الجهة المختصة في ولايتك'],
     ['علاج النطق','مستوى قريب من الناطق الأصلي'],['الدراسة الجامعية','C1 غالبًا أو TestDaF / DSH حسب الجامعة']]
     .map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table>'+
    '<div class="box"><div class="meta">أرقام إرشادية عملية وليست شروطًا قانونية موحّدة. الشرط الملزم تحدده الجهة المختصة أو صاحب العمل أو الجامعة، ويختلف حسب الولاية والمؤسسة.</div></div></section>';
}
function dlPrint(){ printDoc({ title:'Deutsch lernen — تعلّم الألمانية', sub:'LernLaterne · خطة عملية · مستويات اللغة المطلوبة', body:dlBody(), sources:DL_SRC }); }
async function dlDocx(){
  const P=[];
  P.push(wp({ t:'LernLaterne', b:true, sz:12.5, rule:true, after:60 }));
  P.push(wp({ t:'LernLaterne — Deutsch lernen mit Geschichten, Dialogen und interaktiven Übungen.', b:true, sz:11, after:30 }));
  P.push(wp({ t:'منصة لتعلّم الألمانية عبر القصص والحوارات، للتعلّم الذاتي وللدرس وللتحضير للامتحانات. المستويات من A1 إلى B2. المحتوى: قصص وحوارات مع ملفات صوتية وتمارين تفاعلية.', sz:10.5, after:25 }));
  P.push(wp({ t:'الموقع يشير إلى نظام اشتراك — تحقّق من الشروط والتكلفة على الموقع نفسه.', sz:10, color:'444444', after:25 }));
  P.push(wp({ t:L_LERN, sz:9.5, color:'0B2A5B', after:25 }));
  P.push(wp({ t:'محتوى LernLaterne ملك لأصحابه ولم يُنسخ في هذا الملف.', sz:9.5, color:'444444', after:60 }));
  P.push(wp({ t:'من اللغة العامة إلى لغة المهنة', b:true, sz:12.5, rule:true, before:140, after:60 }));
  ['ثبّت الأساس قبل القفز','اقرأ واسمع يوميًا بمحتوى مفهوم','انتقل إلى مصطلحات مهنتك','احفظ الجمل لا الكلمات المفردة',
   'تكلّم بصوت عالٍ وسجّل نفسك','اجعل الألمانية جزءًا من يومك','خذ شهادة معتمدة: telc · Goethe · ÖSD · TestDaF']
   .forEach(x=>P.push(wp({ t:'•  '+x, sz:10.5, ind:true, after:20 })));
  await saveDocx('Deutsch_lernen.docx','Deutsch lernen — تعلّم الألمانية','LernLaterne وخطة عملية', P, DL_SRC, 'Deutsch lernen');
}
