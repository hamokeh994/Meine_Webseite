/* ===== p22_wege.js ===== */
/* ================= مسارات التأهيل: Duales Studium · Umschulung · Quereinstieg · EQ · Weiterbildung =================
   كل معلومة هنا مأخوذة من مصدر رسمي وموثّقة برابطه.
   حيث تختلف الشروط حسب الولاية أو المؤسسة أو المهنة، هذا مكتوب صراحةً في النص.
*/

const Q_BA_DUAL   = 'https://www.arbeitsagentur.de/bildung/studium/duales-studium';
const Q_BA_EQ     = 'https://www.arbeitsagentur.de/bildung/ausbildung/einstiegsqualifizierung';
const Q_BA_WECHS  = 'https://www.arbeitsagentur.de/karriere-und-weiterbildung/beruf-wechseln';
const Q_BA_WEITER = 'https://www.arbeitsagentur.de/karriere-und-weiterbildung/beruflich-weiterbilden';
const Q_BA_FOERD  = 'https://www.arbeitsagentur.de/karriere-und-weiterbildung/foerderung-berufliche-weiterbildung';
const Q_BA_GUT    = 'https://www.arbeitsagentur.de/karriere-und-weiterbildung/bildungsgutschein';
const Q_BA_KURS   = 'https://www.arbeitsagentur.de/kursnet';
const Q_BA_BERAT  = 'https://www.arbeitsagentur.de/karriere-und-weiterbildung/berufsberatung-im-erwerbsleben';
const Q_HSK       = 'https://www.hochschulkompass.de/studium/studiengangsuche.html';
const Q_BA_STUD   = 'https://web.arbeitsagentur.de/studiensuche/';
const Q_AFBG      = 'https://www.aufstiegs-bafoeg.de/';
const Q_IHK       = 'https://www.ihk.de/';
const Q_HWK       = 'https://www.handwerkskammer.de/';
const Q_ANERK     = 'https://www.anerkennung-in-deutschland.de/';
const Q_EQ_LAW    = 'https://dejure.org/gesetze/SGB_III/54a.html';

const WEGE_SRC = [
  'Bundesagentur für Arbeit — Duales Studium: ' + Q_BA_DUAL,
  'Bundesagentur für Arbeit — Einstiegsqualifizierung (EQ): ' + Q_BA_EQ,
  '§ 54a SGB III — Einstiegsqualifizierung: ' + Q_EQ_LAW,
  'Bundesagentur für Arbeit — Beruf wechseln (Umschulung): ' + Q_BA_WECHS,
  'Bundesagentur für Arbeit — Beruflich weiterbilden: ' + Q_BA_WEITER,
  'Bundesagentur für Arbeit — Förderung der beruflichen Weiterbildung: ' + Q_BA_FOERD,
  'Bundesagentur für Arbeit — Bildungsgutschein: ' + Q_BA_GUT,
  'Bundesagentur für Arbeit — KURSNET: ' + Q_BA_KURS,
  'Hochschulkompass (HRK): ' + Q_HSK,
  'Aufstiegs-BAföG (BMBFSFJ): ' + Q_AFBG
];

const VARIES = 'الشروط تختلف حسب الجامعة والتخصص وشريك الممارسة — <span class="de">Die Voraussetzungen können je nach Hochschule, Studiengang und Praxispartner unterschiedlich sein.</span>';

/* ================= 1. Duales Studium ================= */
const DUAL_TYPES = [
  { id:'ausint', de:'Ausbildungsintegrierendes duales Studium', ar:'دراسة مزدوجة مدمجة مع تدريب مهني',
    kurz:'دراسة جامعية + تدريب مهني كامل في شركة، في وقت واحد.',
    what:'تدرس تخصصًا جامعيًا وتنفّذ بالتوازي تدريبًا مهنيًا معترفًا به داخل شركة. وفق وكالة العمل الاتحادية: «studierst du ein bestimmtes Fach und machst parallel eine Berufsausbildung in einem Unternehmen».',
    abschluss:'شهادتان: شهادة جامعية (غالبًا Bachelor) + شهادة تدريب مهني معترف بها (anerkannter Ausbildungsabschluss).',
    orte:['المؤسسة التعليمية: Hochschule أو Fachhochschule أو Duale Hochschule أو Berufsakademie أو Universität — حسب البرنامج','الشركة (Ausbildungsbetrieb)','المدرسة المهنية (Berufsschule) — لأنها جزء من التدريب المهني في هذا النموذج'],
    dauer:'تختلف حسب البرنامج. غالبًا أطول من الدراسة العادية لأن التدريب المهني مدمج فيها. تحقق من المدة في وصف البرنامج نفسه.',
    fuer:['من يريد شهادة أكاديمية وشهادة مهنية معًا','من يريد أمانًا مضاعفًا: لو لم يكمل الدراسة تبقى معه شهادة مهنية','من يريد دخلًا أثناء الدراسة'],
    vor:['شهادتان في نهاية المسار','دخل من الشركة أثناء الدراسة','خبرة عملية حقيقية لا تدريب صيفي','فرصة توظيف عالية بعد التخرج'],
    nach:['ضغط كبير: جامعة + شركة + مدرسة مهنية','إجازات قليلة جدًا مقارنة بالدراسة العادية','ارتباط طويل بالشركة عبر عقد','لا يناسب من يحتاج وقتًا للتأقلم اللغوي'] },

  { id:'praxint', de:'Praxisintegrierendes duales Studium', ar:'دراسة مزدوجة مدمجة مع ممارسة عملية',
    kurz:'دراسة جامعية + مراحل عمل منظّمة في شركة — لكن بلا شهادة تدريب مهني.',
    what:'يجمع الدراسة الأكاديمية بمراحل عملية داخل الشركة تكون مرتبطة موضوعيًا بمحتوى الدراسة. الفرق الجوهري عن النموذج السابق: لا تحصل هنا على شهادة تدريب مهني منفصلة.',
    abschluss:'شهادة جامعية + خبرة عملية موثّقة. <b>لا يعني بالضرورة الحصول على Ausbildungsabschluss إضافي.</b>',
    orte:['المؤسسة التعليمية حسب البرنامج','الشركة (Praxispartner) — عبر عقد ممارسة (Praxisvertrag)'],
    dauer:'غالبًا مثل مدة البكالوريوس العادي، موزعة بين فترات دراسة وفترات ممارسة. تحقق من البرنامج.',
    fuer:['من هدفه الأساسي الشهادة الأكاديمية لكن يريد خبرة عملية','من يريد دخلًا أثناء الدراسة بلا عبء المدرسة المهنية'],
    vor:['أخف من النموذج المدمج مع التدريب','دخل أثناء الدراسة','شبكة علاقات داخل الشركة'],
    nach:['شهادة واحدة فقط','الارتباط بالشركة يبقى قائمًا عبر العقد','التنقل بين الجامعة والشركة يتطلب تنظيمًا'] },

  { id:'berufint', de:'Berufsintegrierendes Studium', ar:'دراسة مدمجة مع العمل القائم',
    kurz:'لمن يعمل أصلًا — العمل نفسه يُدمج في المسار الأكاديمي.',
    what:'وفق وكالة العمل: «beziehen die ausgeübte Berufstätigkeit in die akademische Ausbildung mit ein» — أي أن عملك الحالي يصبح جزءًا من التأهيل الأكاديمي، غالبًا بالتنسيق مع صاحب العمل بهدف الترقّي داخله.',
    abschluss:'شهادة جامعية. صاحب العمل غالبًا شريك في المسار.',
    orte:['المؤسسة التعليمية','مكان عملك الحالي'],
    dauer:'تختلف كثيرًا. غالبًا أطول لأن العمل يستمر بالتوازي.',
    fuer:['من لديه عمل ثابت ويريد شهادة جامعية بلا تركه','من يريد ترقية داخل شركته'],
    vor:['لا تترك عملك ولا دخلك','الشركة غالبًا تدعمك ماديًا أو بالوقت','ما تتعلمه تطبّقه فورًا'],
    nach:['يتطلب موافقة صاحب العمل','عبء زمني كبير','ارتباط تعاقدي غالبًا بعد التخرج'] },

  { id:'berufbeg', de:'Berufsbegleitendes Studium', ar:'دراسة بالتوازي مع العمل',
    kurz:'ليس Duales Studium بالمعنى الدقيق — أنت تدرس مساءً أو في العطل وعملك منفصل عن دراستك.',
    what:'تدرس إلى جانب عملك، لكن العمل ليس جزءًا منظّمًا من البرنامج ولا يوجد بالضرورة عقد بين الشركة والجامعة. وكالة العمل تذكره كخيار منفصل لمن يريد الدراسة أثناء العمل.',
    abschluss:'شهادة جامعية. لا شهادة مهنية إضافية ولا عقد ممارسة إلزامي.',
    orte:['المؤسسة التعليمية (كثير منها مسائي أو عن بُعد)','عملك — لكنه مستقل عن البرنامج'],
    dauer:'غالبًا أطول من الدراسة بدوام كامل.',
    fuer:['من يعمل ويريد شهادة بلا التزام تعاقدي مع شركة','من يريد مرونة في مكان العمل'],
    vor:['حرية كاملة في اختيار عملك','لا ارتباط تعاقدي مع شركة'],
    nach:['غالبًا برسوم دراسية تدفعها بنفسك','لا دخل مضمون من البرنامج','لا خبرة عملية منظّمة ضمن الدراسة'] }
];

const DUAL_STEPS = [
  { t:'حدّد المجال', d:'ما القطاع الذي تريد العمل فيه فعلًا؟ استخدم قسم «المهن والتدريب» في المنصة أو BERUFENET.' },
  { t:'اختر Studiengang', d:'ابحث عن التخصص الجامعي المناسب. البرامج تختلف كثيرًا في المحتوى حتى لو تشابهت الأسماء.' },
  { t:'ابحث عن Studienangebote', d:'استخدم Hochschulkompass وبحث الدراسة لدى وكالة العمل. اقرأ وصف البرنامج بنفسك — لا تعتمد على ملخص.' },
  { t:'ابحث عن Unternehmen / Praxispartner', d:'في كثير من البرامج تبدأ من الشركة لا من الجامعة. الشركة تنشر مكان الدراسة المزدوجة كإعلان.' },
  { t:'تحقق من شروط القبول', d:'شرطان منفصلان: شرط الجامعة (Hochschulzugangsberechtigung) وشرط الشركة. يجب أن تحقّق الاثنين.' },
  { t:'جهّز Bewerbung', d:'Lebenslauf + Anschreiben + Zeugnisse. المواعيد النهائية غالبًا مبكرة جدًا — أحيانًا قبل سنة من بدء الدراسة.' },
  { t:'قدّم للشركة إن كان هذا هو المسار', d:'في أغلب البرامج تُقدّم للشركة أولًا، وبعد قبولها تُسجّل في المؤسسة التعليمية.' },
  { t:'Vertrag / Zusage', d:'وفق وكالة العمل: يجب أن يكون معك عقد تدريب أو ممارسة موقّع مع شركة <b>قبل</b> التسجيل في المؤسسة التعليمية.' },
  { t:'إجراءات المؤسسة التعليمية', d:'التسجيل، الرسوم الفصلية إن وُجدت، والوثائق. اسأل عن Studiengebühren صراحةً.' },
  { t:'ابدأ Studium + Praxis', d:'يبدأ المسار بمرحلة دراسة أو بمرحلة عملية حسب النموذج.' }
];

const DUAL_CHECK = [
  ['hs','Welche Hochschule?','أي مؤسسة تعليمية؟ وما نوعها (Hochschule / FH / Duale Hochschule / Berufsakademie / Universität)؟'],
  ['sg','Welcher Studiengang?','أي تخصص بالضبط؟ واقرأ خطة الدراسة (Modulplan) لا الاسم فقط.'],
  ['un','Welches Unternehmen?','أي شركة؟ وما حجمها وأين مقرّها؟'],
  ['ph','Welche Praxisphasen?','كيف تُوزَّع فترات الدراسة والعمل؟ بالأسابيع أم بالفصول؟'],
  ['ve','Welche Vergütung?','كم الأجر الشهري ومن يدفعه؟ وهل يستمر في فترات الدراسة؟'],
  ['ge','Gibt es Studiengebühren?','هل توجد رسوم دراسية؟ ومن يدفعها — أنت أم الشركة؟'],
  ['zu','Welche Zugangsvoraussetzungen?','شرط الجامعة وشرط الشركة — اكتبهما منفصلين.'],
  ['fr','Welche Bewerbungsfrist?','متى آخر موعد للتقديم؟ عند الشركة وعند المؤسسة التعليمية.'],
  ['ab','Welcher Abschluss?','ما الشهادة بالضبط؟ وهل معها شهادة مهنية أم لا؟'],
  ['ue','Gibt es Übernahmechancen?','هل تُوظِّف الشركة خرّيجيها؟ اسأل عن النسبة.'],
  ['na','Was passiert nach dem Abschluss?','هل هناك التزام بالبقاء (Bindungsklausel)؟ ولكم سنة؟']
];

function dsState(){ if(!S.ds) S.ds = { chk:{}, type:'ausint' }; if(!S.ds.chk) S.ds.chk={}; return S.ds; }

SCREENS.dualstudium = function(){
  const st = dsState();
  let h = pageHead('Duales Studium — الدراسة المزدوجة','دراسة جامعية وممارسة عملية في وقت واحد. هذا القسم يشرح الفرق الحقيقي عن التدريب المهني، وأنواع الدراسة المزدوجة الأربعة، وكيف تبدأ خطوة بخطوة.','Duales Studium');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note warn">'+ic('alert',18)+'<div><b>تصحيح شائع:</b> الدراسة المزدوجة ليست حكرًا على الـFachhochschule. وفق وكالة العمل الاتحادية، تقدّمها <b>Universitäten و Fachhochschulen و Duale Hochschulen و Berufsakademien</b> — والمؤسسة تختلف حسب البرنامج والولاية.</div></div>';

  h += '<div class="card pad-lg"><h3>Was ist ein Duales Studium?</h3>'+
    '<p class="small" style="margin-top:10px; line-height:2"><b>Duales Studium = Studium + Praxis im Unternehmen.</b><br>'+
    'أنت طالب في مؤسسة تعليم عالٍ ومرتبط في الوقت نفسه بشركة أو جهة عمل بعقد. تتناوب بين فترات دراسة وفترات عمل، وتتقاضى أجرًا من الشركة.</p>'+
    '<p class="small muted" style="margin-top:12px; line-height:2">أهم شرط عملي وفق وكالة العمل: يجب أن يكون معك <b>عقد تدريب أو ممارسة موقّع مع شركة قبل التسجيل</b> في المؤسسة التعليمية. أي أن البحث عن الشركة يسبق الجامعة في أغلب البرامج.</p>'+
    srcTag('Bundesagentur für Arbeit — Duales Studium', Q_BA_DUAL)+
  '</div>';

  /* جدول الفرق */
  h += '<div class="card pad-lg"><h3>الفرق بين Ausbildung و Duales Studium</h3>'+
    '<div class="tablewrap" style="margin-top:14px"><table class="cmp"><thead><tr><th>البند</th><th>Ausbildung</th><th>Duales Studium</th></tr></thead><tbody>'+
    [['بنية المسار','Ausbildung + Betrieb','Studium + Praxis'],
     ['مكان التعلّم النظري','Berufsschule في المسار المزدوج','Hochschule / Duale Hochschule / Berufsakademie — حسب البرنامج'],
     ['الشهادة','Berufsabschluss معترف به','غالبًا Hochschulabschluss مثل Bachelor'],
     ['طبيعة التعلّم','تركيز مهني عملي قوي','دراسة أكاديمية + تطبيق عملي'],
     ['طريقة التقديم','عادة على Ausbildungsplatz لدى الشركة','قد يبدأ من Unternehmen/Praxispartner حسب البرنامج'],
     ['الجمع بين مسارين','بعض المسارات تجمع Ausbildung + Studium','بعض النماذج تجمع Studienabschluss + Ausbildungsabschluss'],
     ['شرط الدخول','لا يشترط القانون شهادة مدرسية محددة في معظم مهن BBiG','يلزم Hochschulzugangsberechtigung حسب الحالة والمؤسسة']]
     .map(r=>'<tr><td class="k">'+esc(r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+
    '</tbody></table></div>'+
    '<p class="tiny muted" style="margin-top:10px">التفاصيل تختلف حسب البرنامج والولاية والمؤسسة. راجع وصف البرنامج نفسه دائمًا.</p>'+
  '</div>';

  /* الأنواع */
  h += '<div><h2 style="margin-bottom:12px">أنواع الدراسة المزدوجة</h2>'+
    '<div class="chiprow" style="margin-bottom:14px">'+DUAL_TYPES.map(t=>
      '<button class="chip'+(st.type===t.id?' on':'')+'" onclick="dsType(\''+t.id+'\')">'+esc(t.ar)+'</button>').join('')+'</div>'+
    dualTypeCard(DUAL_TYPES.find(t=>t.id===st.type)||DUAL_TYPES[0])+
  '</div>';

  /* كيف أبدأ */
  h += '<div class="card pad-lg"><h3>Wie starte ich ein Duales Studium?</h3>'+
    '<ol class="steps" style="margin-top:14px">'+DUAL_STEPS.map(s=>'<li><b>'+esc(s.t)+':</b> '+s.d+'</li>').join('')+'</ol>'+
    '<div class="row" style="margin-top:16px; flex-wrap:wrap">'+
      extLink(Q_BA_DUAL,'وكالة العمل — Duales Studium')+
      extLink(Q_HSK,'Hochschulkompass — بحث التخصصات', true)+
      extLink(Q_BA_STUD,'بحث الدراسة — وكالة العمل', true)+
      '<button class="btn soft sm" onclick="SEARCH.art=\'4\';go(\'ausbildung\')">ابحث عن أماكن الدراسة المزدوجة</button>'+
    '</div>'+
    '<p class="tiny muted" style="margin-top:10px">أماكن الدراسة المزدوجة تُنشر غالبًا كإعلانات شركات ضمن فلتر «Ausbildung / Duales Studium» في وكالة العمل.</p>'+
  '</div>';

  /* الشروط */
  h += '<div class="card pad-lg"><h3>Was brauche ich für ein Duales Studium?</h3>'+
    '<div class="grid c2" style="margin-top:14px">'+
      '<div><h4 style="color:var(--green)">من جهة المؤسسة التعليمية</h4><ul class="ticks" style="margin-top:8px">'+
        ['<span class="de">Hochschulzugangsberechtigung</span> حسب الحالة (Abitur، Fachhochschulreife، أو مسار مهني مؤهِّل)',
         'شروط التخصص نفسه (أحيانًا Numerus Clausus أو امتحان قبول)',
         'إثبات لغة عندما يكون مطلوبًا — للقادمين من الخارج غالبًا يُطلب مستوى محدد',
         'الاعتراف بالشهادة الأجنبية عبر anabin أو الجهة المختصة']
        .map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+
      '<div><h4 style="color:var(--green)">من جهة الشركة</h4><ul class="ticks" style="margin-top:8px">'+
        ['<span class="de">Lebenslauf</span> — سيرة ذاتية بالتنسيق الألماني',
         '<span class="de">Anschreiben</span> — رسالة تقديم موجّهة لهذه الشركة',
         '<span class="de">Zeugnisse</span> — الشهادات مترجمة ترجمة معتمدة',
         '<span class="de">Vorstellungsgespräch</span> — مقابلة عمل',
         '<span class="de">Auswahlverfahren</span> — أحيانًا اختبارات كتابية',
         '<span class="de">Assessment Center</span> — في الشركات الكبيرة']
        .map(x=>'<li>'+x+'</li>').join('')+'</ul></div>'+
    '</div>'+
    '<div class="note warn" style="margin-top:14px">'+ic('alert',18)+'<div>'+VARIES+'</div></div>'+
    '<div class="row" style="margin-top:12px">'+extLink(Q_ANERK,'تحقق من الاعتراف بشهادتك', true)+
      '<button class="btn soft sm" onclick="go(\'cv\')">جهّز سيرتك الذاتية</button>'+
      '<button class="btn soft sm" onclick="go(\'ivbank\')">تحضّر للمقابلة</button></div>'+
  '</div>';

  /* Checklist */
  const done = DUAL_CHECK.filter(c=>st.chk[c[0]]).length;
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
    '<h3>Duales Studium — Checkliste</h3><span class="pill blue">'+num(done+' / '+DUAL_CHECK.length)+'</span></div>'+
    '<p class="small muted" style="margin-top:6px">اسأل هذه الأسئلة قبل التوقيع على أي عقد. ضع ✓ على ما حصلت على إجابته.</p>'+
    '<div class="stack" style="margin-top:14px">'+DUAL_CHECK.map(c=>
      '<label class="opt'+(st.chk[c[0]]?' on':'')+'"><input type="checkbox" '+(st.chk[c[0]]?'checked':'')+' onchange="dsChk(\''+c[0]+'\',this.checked,this)">'+
      '<span><b class="de">'+esc(c[1])+'</b><span class="sub" style="display:block; font-size:.85rem; color:var(--text-secondary); margin-top:3px">'+esc(c[2])+'</span></span></label>').join('')+
    '</div>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      '<button class="btn sm" onclick="dsAll(true)">حدّد الكل</button>'+
      '<button class="btn ghost sm" onclick="dsAll(false)">ألغِ الكل</button>'+
      '<button class="btn soft sm" onclick="dsPrintCheck()">'+ic('download',15)+'اطبع المختار</button>'+
      '<button class="btn soft sm" onclick="dsDocxCheck()">نزّل المختار كـWord</button>'+
    '</div>'+
  '</div>';

  h += printBar('dsPrint()','dsDocx()','اطبع دليل Duales Studium كاملًا');
  h += '<div class="card pad-lg"><h3>Offizielle Quellen</h3><ul class="ticks" style="margin-top:10px">'+
    [[Q_BA_DUAL,'Bundesagentur für Arbeit — Duales Studium'],[Q_HSK,'Hochschulkompass — Studiengangsuche (HRK)'],
     [Q_BA_STUD,'Bundesagentur für Arbeit — Studiensuche'],[Q_ANERK,'Anerkennung in Deutschland']]
     .map(l=>'<li><a href="'+l[0]+'" target="_blank" rel="noopener" class="de">'+esc(l[1])+'</a></li>').join('')+'</ul></div>';

  h += '</div>';
  return h;
};

function dualTypeCard(t){
  return '<div class="card pad-lg" id="dsCard">'+
    '<div class="bftop"><span class="tag">'+esc(t.ar)+'</span></div>'+
    '<h3 style="margin-top:10px" class="de">'+esc(t.de)+'</h3>'+
    '<p class="small" style="margin-top:8px; font-weight:600">'+esc(t.kurz)+'</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:2">'+t.what+'</p>'+
    '<table class="dtable" style="margin-top:14px"><tbody>'+
      '<tr><td>الشهادة</td><td>'+t.abschluss+'</td></tr>'+
      '<tr><td>أين تتعلّم؟</td><td>'+t.orte.map(esc).join('<br>')+'</td></tr>'+
      '<tr><td>المدة</td><td>'+esc(t.dauer)+'</td></tr>'+
      '<tr><td>لمن يناسب؟</td><td>'+t.fuer.map(esc).join('<br>')+'</td></tr>'+
    '</tbody></table>'+
    '<div class="grid c2" style="margin-top:14px">'+
      '<div><h4 style="color:var(--green)">المميزات</h4><ul class="ticks" style="margin-top:8px">'+t.vor.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div><h4 style="color:var(--warning)">التحديات</h4><ul class="xs" style="margin-top:8px">'+t.nach.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
    '</div>'+
    srcTag('Bundesagentur für Arbeit — Duales Studium', Q_BA_DUAL)+
  '</div>';
}
function dsType(id){ dsState().type=id; save(); rerender(); }
function dsChk(k,v,el){ dsState().chk[k]=v; save(); if(el){ const l=el.closest('.opt'); if(l) l.classList.toggle('on',v); } }
function dsAll(v){ const st=dsState(); DUAL_CHECK.forEach(c=>st.chk[c[0]]=v); save(); rerender(); toast(v?'حُدِّد الكل':'أُلغي التحديد'); }

function dsBody(){
  let h = '<section><h2>Was ist ein Duales Studium?</h2><div class="box">'+
    '<p><b>Duales Studium = Studium + Praxis im Unternehmen.</b></p>'+
    '<p>أنت طالب في مؤسسة تعليم عالٍ ومرتبط في الوقت نفسه بشركة بعقد. تتناوب بين فترات دراسة وفترات عمل وتتقاضى أجرًا.</p>'+
    '<p>تقدّمها Universitäten و Fachhochschulen و Duale Hochschulen و Berufsakademien — حسب البرنامج والولاية.</p>'+
    '<p>وفق وكالة العمل الاتحادية: يجب أن يكون معك عقد تدريب أو ممارسة موقّع مع شركة قبل التسجيل في المؤسسة التعليمية.</p></div></section>';
  h += '<section><h2>الفرق بين Ausbildung و Duales Studium</h2><table>'+
    '<tr><th>البند</th><th>Ausbildung</th><th>Duales Studium</th></tr>'+
    [['بنية المسار','Ausbildung + Betrieb','Studium + Praxis'],
     ['التعلّم النظري','Berufsschule','Hochschule / Duale Hochschule / Berufsakademie'],
     ['الشهادة','Berufsabschluss','غالبًا Hochschulabschluss (Bachelor)'],
     ['التقديم','Ausbildungsplatz','غالبًا Unternehmen / Praxispartner'],
     ['الجمع','بعض المسارات تجمع Ausbildung + Studium','بعض النماذج تجمع Studienabschluss + Ausbildungsabschluss']]
     .map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</table></section>';
  DUAL_TYPES.forEach(t=>{
    h += '<section class="pagebreak"><h2>'+esc(t.ar)+'</h2><p class="de bfsub">'+esc(t.de)+'</p><div class="box">'+
      '<div><b>'+esc(t.kurz)+'</b></div>'+
      '<div>'+esc(t.what.replace(/<[^>]+>/g,''))+'</div>'+
      '<table><tr><td>الشهادة</td><td>'+esc(t.abschluss.replace(/<[^>]+>/g,''))+'</td></tr>'+
      '<tr><td>أين تتعلّم</td><td>'+esc(t.orte.join(' · '))+'</td></tr>'+
      '<tr><td>المدة</td><td>'+esc(t.dauer)+'</td></tr>'+
      '<tr><td>لمن يناسب</td><td>'+esc(t.fuer.join(' · '))+'</td></tr></table>'+
      '<div><u>المميزات:</u></div><ul>'+t.vor.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
      '<div><u>التحديات:</u></div><ul>'+t.nach.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
    '</div></section>';
  });
  h += '<section class="pagebreak"><h2>Wie starte ich ein Duales Studium?</h2><div class="box"><ul>'+
    DUAL_STEPS.map((s,i)=>'<li><b>'+(i+1)+'. '+esc(s.t)+':</b> '+esc(s.d.replace(/<[^>]+>/g,''))+'</li>').join('')+'</ul></div></section>';
  h += '<section><h2>Was brauche ich?</h2><div class="box">'+
    '<div><u>من المؤسسة التعليمية:</u></div><ul><li>Hochschulzugangsberechtigung حسب الحالة</li><li>شروط التخصص</li><li>إثبات لغة عند الحاجة</li><li>الاعتراف بالشهادة الأجنبية</li></ul>'+
    '<div><u>من الشركة:</u></div><ul><li>Lebenslauf</li><li>Anschreiben</li><li>Zeugnisse</li><li>Vorstellungsgespräch</li><li>Auswahlverfahren / Assessment Center</li></ul>'+
    '<div class="meta">Die Voraussetzungen können je nach Hochschule, Studiengang und Praxispartner unterschiedlich sein.</div></div></section>';
  return h;
}
function dsCheckBody(onlySelected){
  const st = dsState();
  const list = onlySelected ? DUAL_CHECK.filter(c=>st.chk[c[0]]) : DUAL_CHECK;
  if(!list.length) return null;
  return '<section><h2>Duales Studium — Checkliste</h2><div class="box">'+
    list.map(c=>'<div class="chk'+(st.chk[c[0]]?' done':'')+'"><span class="b">'+(st.chk[c[0]]?'&#10003;':'')+'</span>'+
      '<span><b class="de">'+esc(c[1])+'</b><br>'+esc(c[2])+'<br>&nbsp;<br>__________________________________________</span></div>').join('')+
    '</div></section>';
}
function dsPrint(){ printDoc({ title:'Duales Studium — الدراسة المزدوجة', sub:'التعريف · الفروق · الأنواع · كيف تبدأ · الشروط',
  rows:[['عدد الأنواع', String(DUAL_TYPES.length)]], body:dsBody()+(dsCheckBody(false)||''), sources:WEGE_SRC }); }
function dsPrintCheck(){
  const st=dsState(), n=DUAL_CHECK.filter(c=>st.chk[c[0]]).length;
  const body = dsCheckBody(n>0);
  if(!body){ toast('لم تحدد أي بند — سنطبع القائمة كاملة'); printDoc({ title:'Duales Studium — Checkliste', body:dsCheckBody(false), sources:WEGE_SRC, cover:false }); return; }
  printDoc({ title:'Duales Studium — Checkliste', sub: n>0? 'البنود التي حدّدتها ('+n+')' : 'القائمة كاملة', body:body, sources:WEGE_SRC, cover:false });
}
async function dsDocx(){
  const P=[];
  P.push(wp({ t:'Was ist ein Duales Studium?', b:true, sz:13, rule:true, after:70 }));
  P.push(wp({ t:'Duales Studium = Studium + Praxis im Unternehmen.', b:true, sz:11, after:40 }));
  P.push(wp({ t:'أنت طالب في مؤسسة تعليم عالٍ ومرتبط بشركة بعقد. تقدّمها Universitäten و Fachhochschulen و Duale Hochschulen و Berufsakademien حسب البرنامج والولاية. يجب أن يكون معك عقد موقّع مع شركة قبل التسجيل.', sz:10.5, after:80 }));
  DUAL_TYPES.forEach(t=>{
    P.push(wp({ t:t.ar+' — '+t.de, b:true, sz:12.5, rule:true, before:150, after:50 }));
    P.push(wp({ t:t.kurz, b:true, sz:10.5, after:30 }));
    P.push(wp({ t:t.what.replace(/<[^>]+>/g,''), sz:10.5, after:30 }));
    P.push(wp({ t:'الشهادة: '+t.abschluss.replace(/<[^>]+>/g,''), sz:10, after:25 }));
    P.push(wp({ t:'أين تتعلّم: '+t.orte.join(' · '), sz:10, after:25 }));
    P.push(wp({ t:'المدة: '+t.dauer, sz:10, after:25 }));
    P.push(wp({ t:'المميزات:', b:true, sz:10, after:20 })); t.vor.forEach(x=>P.push(wp({ t:'•  '+x, sz:10, ind:true, after:16 })));
    P.push(wp({ t:'التحديات:', b:true, sz:10, after:20 })); t.nach.forEach(x=>P.push(wp({ t:'×  '+x, sz:10, ind:true, after:16 })));
  });
  P.push(wp({ t:'Wie starte ich ein Duales Studium?', b:true, sz:12.5, rule:true, before:160, after:60 }));
  DUAL_STEPS.forEach((s,i)=>P.push(wp({ t:(i+1)+'. '+s.t+': '+s.d.replace(/<[^>]+>/g,''), sz:10.5, after:25 })));
  await saveDocx('Duales_Studium.docx','Duales Studium — الدراسة المزدوجة','التعريف والأنواع وكيف تبدأ', P, WEGE_SRC, 'Duales Studium');
}
async function dsDocxCheck(){
  const st=dsState(), sel=DUAL_CHECK.filter(c=>st.chk[c[0]]), list = sel.length? sel : DUAL_CHECK;
  const P = list.map(c=> [wp({ t:(st.chk[c[0]]?'☑  ':'☐  ')+c[1], b:true, sz:11, before:70, after:20 }),
                          wp({ t:c[2], sz:10, color:'444444', after:20 }),
                          wp({ t:'____________________________________________', sz:10, color:'888888', after:30 })]).flat();
  await saveDocx('Duales_Studium_Checkliste.docx','Duales Studium — Checkliste', sel.length? 'البنود المختارة ('+sel.length+')':'القائمة كاملة', P, WEGE_SRC, 'Checkliste');
}

/* ================= 2. Umschulung ================= */
const UM_STEPS = [
  ['حدّد المهنة الجديدة','ما المهنة التي تريد الحصول على شهادتها؟ استخدم قسم «المهن والتدريب» و BERUFENET.'],
  ['تحقق أن Umschulung هو المسار الصحيح','إن كنت تريد شهادة مهنية جديدة → Umschulung. إن كنت تريد تطوير مهنتك الحالية → Weiterbildung. إن كنت تريد الدخول بخبرتك بلا شهادة جديدة → Quereinstieg.'],
  ['Beratung bei der Agentur für Arbeit أو Jobcenter','هذه الخطوة أساسية: الاستشارة تسبق التسجيل. من يسجّل في دورة قبل موافقة الجهة الممولة قد يخسر التمويل.'],
  ['تحقق من شروط الدعم والتمويل','الدعم يعتمد على حالتك الفردية. أداة التمويل الشائعة هي Bildungsgutschein — وليست حقًا تلقائيًا لكل شخص.'],
  ['ابحث عن Bildungsträger أو Betrieb','إما في مركز تدريب معتمد (schulische Umschulung) أو داخل شركة (betriebliche Umschulung). ابحث في KURSNET.'],
  ['تحقق من نوع الشهادة','هل تنتهي بشهادة مهنية معترف بها (anerkannter Berufsabschluss) أم بشهادة داخلية فقط؟ اسأل صراحةً.'],
  ['اعرف الجهة المسؤولة عن الامتحان','غالبًا IHK أو HWK أو الجهة المختصة بالمهنة. الامتحان النهائي هو ما يعطي الشهادة قيمتها.'],
  ['قدّم الطلبات','طلب التمويل + التسجيل لدى الجهة المدرِّبة + إشعار الجهة المسؤولة عن الامتحان.'],
  ['ابدأ Umschulung','وثّق كل شيء واحتفظ بنسخ من العقود وقرارات التمويل.']
];

SCREENS.umschulung = function(){
  let h = pageHead('Umschulung — إعادة التأهيل المهني','مسار للحصول على <b>شهادة مهنية جديدة معترف بها</b> بهدف تغيير المسار المهني. ليس دورة تطوير ولا دخولًا جانبيًا — بل تأهيل كامل ينتهي بامتحان وشهادة.','Umschulung');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="card pad-lg"><h3>Was ist eine Umschulung?</h3>'+
    '<p class="small" style="margin-top:10px; line-height:2">إعادة التأهيل المهني هي مسار منظّم للحصول على <b>neuer anerkannter Berufsabschluss</b> — أي شهادة مهنية جديدة معترف بها — لشخص لديه بالفعل تأهيل أو خبرة في مجال آخر، أو لم يعد يستطيع ممارسة مهنته السابقة.</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:2">تكون إما <b class="de">schulische Umschulung</b> لدى جهة تدريب معتمدة (Bildungsträger) أو <b class="de">betriebliche Umschulung</b> داخل شركة. وفي الحالتين ينتهي المسار بامتحان أمام الجهة المختصة (غالبًا IHK أو HWK).</p>'+
    srcTag('Bundesagentur für Arbeit — Beruf wechseln', Q_BA_WECHS)+
  '</div>';

  h += '<div class="card pad-lg"><h3>الفرق بين Umschulung وبقية المسارات</h3>'+
    '<div class="tablewrap" style="margin-top:14px"><table class="cmp"><thead><tr><th>المسار</th><th>الهدف</th><th>النتيجة</th></tr></thead><tbody>'+
    [['Umschulung','شهادة مهنية <b>جديدة</b> في مهنة أخرى','anerkannter Berufsabschluss'],
     ['Ausbildung','تأهيل مهني أولي لمن لا يملك شهادة مهنية','anerkannter Berufsabschluss'],
     ['Weiterbildung','تطوير أو تعميق مؤهلك <b>الحالي</b>','شهادة تأهيل (Fachwirt، Meister، شهادة دورة…)'],
     ['Quereinstieg','الدخول إلى مجال جديد اعتمادًا على خبرتك','لا شهادة بالضرورة — العقد هو النتيجة'],
     ['Berufliche Neuorientierung','مرحلة تفكير وتوجيه قبل القرار','خطة، لا شهادة'],
     ['Externenprüfung','دخول امتحان المهنة بلا تدريب رسمي، اعتمادًا على خبرة طويلة — بشروط تحددها الجهة المختصة','anerkannter Berufsabschluss']]
     .map(r=>'<tr><td class="k de">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+
    '</tbody></table></div></div>';

  h += '<div class="card pad-lg"><h3>Wie starte ich eine Umschulung?</h3>'+
    '<ol class="steps" style="margin-top:14px">'+UM_STEPS.map(s=>'<li><b>'+esc(s[0])+'</b> — '+esc(s[1])+'</li>').join('')+'</ol>'+
    '<div class="note warn" style="margin-top:14px">'+ic('alert',18)+'<div><b>ترتيب الخطوات مهم.</b> الاستشارة والموافقة على التمويل تسبقان التسجيل في الدورة. ولا نستطيع أن نخبرك هنا إن كنت ستحصل على تمويل — هذا قرار فردي تتخذه وكالة العمل أو الـJobcenter بناءً على حالتك.</div></div>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      extLink(Q_BA_WECHS,'وكالة العمل — Beruf wechseln')+
      extLink(Q_BA_FOERD,'شروط تمويل التأهيل', true)+
      extLink(Q_BA_GUT,'Bildungsgutschein', true)+
      extLink(Q_BA_KURS,'KURSNET — بحث الدورات', true)+
      extLink(Q_BA_BERAT,'احجز استشارة مهنية', true)+
    '</div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>Was brauche ich für eine Umschulung?</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:2">لا توجد قائمة شروط واحدة تنطبق على الجميع. الشروط تختلف حسب: <b>المهنة · العمر · المؤهل السابق · الخبرة · الحالة المهنية · الجهة الممولة · نوع Umschulung</b>.</p>'+
    '<p class="small" style="margin-top:10px"><b>هذه قائمة تحضيرية عامة — وليست شروطًا قانونية ملزمة:</b></p>'+
    '<ul class="ticks" style="margin-top:10px">'+
    ['وثيقة هوية أو إقامة سارية مع إذن يسمح بالتأهيل','شهاداتك السابقة مترجمة ترجمة معتمدة',
     'سيرة ذاتية كاملة بلا فجوات غير مشروحة','قرار الاعتراف بشهادتك الأجنبية إن وُجد',
     'إثبات مستوى اللغة الألمانية — كثير من الجهات تطلب B2 عمليًا','تقرير طبي إن كان تغيير المهنة لأسباب صحية',
     'إثبات حالتك المهنية (عاطل، موظف، متلقّي إعانة)','موافقة الجهة الممولة قبل بدء الدورة']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
    '<div class="note info" style="margin-top:14px">'+ic('info',18)+'<div>اطلب من الجهة المدرِّبة كتابةً: اسم الشهادة النهائية، الجهة التي تجري الامتحان، ومدة البرنامج. هذه ثلاث معلومات تحدد قيمة الشهادة في سوق العمل.</div></div>'+
  '</div>';

  h += printBar('umPrint()','umDocx()','اطبع دليل Umschulung');
  h += srcBlock([[Q_BA_WECHS,'Bundesagentur für Arbeit — Beruf wechseln'],[Q_BA_FOERD,'Förderung der beruflichen Weiterbildung'],
    [Q_BA_GUT,'Bildungsgutschein'],[Q_BA_KURS,'KURSNET'],[Q_IHK,'IHK'],[Q_HWK,'Handwerkskammer']]);
  h += '</div>';
  return h;
};
function umBody(){
  return '<section><h2>Was ist eine Umschulung?</h2><div class="box">'+
    '<p>مسار منظّم للحصول على شهادة مهنية جديدة معترف بها (neuer anerkannter Berufsabschluss) لشخص لديه تأهيل أو خبرة في مجال آخر.</p>'+
    '<p>تكون schulische Umschulung لدى جهة تدريب معتمدة، أو betriebliche Umschulung داخل شركة. وتنتهي بامتحان أمام الجهة المختصة (غالبًا IHK أو HWK).</p></div></section>'+
  '<section><h2>الفرق عن بقية المسارات</h2><table><tr><th>المسار</th><th>الهدف</th><th>النتيجة</th></tr>'+
    [['Umschulung','شهادة مهنية جديدة في مهنة أخرى','anerkannter Berufsabschluss'],
     ['Ausbildung','تأهيل مهني أولي','anerkannter Berufsabschluss'],
     ['Weiterbildung','تطوير المؤهل الحالي','شهادة تأهيل'],
     ['Quereinstieg','الدخول بخبرتك إلى مجال جديد','لا شهادة بالضرورة'],
     ['Externenprüfung','امتحان المهنة بلا تدريب رسمي بشروط','anerkannter Berufsabschluss']]
     .map(r=>'<tr><td class="de">'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</table></section>'+
  '<section class="pagebreak"><h2>Wie starte ich eine Umschulung?</h2><div class="box"><ul>'+
    UM_STEPS.map((s,i)=>'<li><b>'+(i+1)+'. '+esc(s[0])+'</b> — '+esc(s[1])+'</li>').join('')+'</ul>'+
    '<div class="meta">الاستشارة والموافقة على التمويل تسبقان التسجيل في الدورة. قرار التمويل فردي وتتخذه وكالة العمل أو الـJobcenter.</div></div></section>'+
  '<section><h2>Was brauche ich?</h2><div class="box">'+
    '<p>الشروط تختلف حسب المهنة والعمر والمؤهل السابق والخبرة والحالة المهنية والجهة الممولة ونوع Umschulung. القائمة التالية تحضيرية عامة وليست شروطًا قانونية ملزمة:</p><ul>'+
    ['وثيقة هوية أو إقامة سارية','الشهادات السابقة مترجمة ترجمة معتمدة','سيرة ذاتية كاملة','قرار الاعتراف بالشهادة الأجنبية إن وُجد',
     'إثبات مستوى اللغة','تقرير طبي عند الحاجة','إثبات الحالة المهنية','موافقة الجهة الممولة قبل البدء']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></section>';
}
function umPrint(){ printDoc({ title:'Umschulung — إعادة التأهيل المهني', sub:'التعريف · الفروق · الخطوات · ما تحتاجه', body:umBody(), sources:WEGE_SRC }); }
async function umDocx(){
  const P=[];
  P.push(wp({ t:'Was ist eine Umschulung?', b:true, sz:13, rule:true, after:60 }));
  P.push(wp({ t:'مسار منظّم للحصول على شهادة مهنية جديدة معترف بها لشخص لديه تأهيل أو خبرة في مجال آخر. تنتهي بامتحان أمام الجهة المختصة (غالبًا IHK أو HWK).', sz:10.5, after:80 }));
  P.push(wp({ t:'Wie starte ich eine Umschulung?', b:true, sz:12.5, rule:true, before:150, after:60 }));
  UM_STEPS.forEach((s,i)=>{ P.push(wp({ t:(i+1)+'. '+s[0], b:true, sz:11, before:60, after:20 })); P.push(wp({ t:s[1], sz:10, after:25 })); });
  await saveDocx('Umschulung.docx','Umschulung — إعادة التأهيل المهني','التعريف والخطوات', P, WEGE_SRC, 'Umschulung');
}

/* ================= 3. Quereinstieg ================= */
SCREENS.quereinstieg = function(){
  let h = pageHead('Quereinstieg — تغيير المهنة إلى مجال جديد','دخول مهنة أو مجال من خلفية مختلفة عن المسار التقليدي، اعتمادًا على خبرتك ومهاراتك القابلة للنقل — لا على شهادة جديدة بالضرورة.','Quereinstieg / Beruflicher Einstieg');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="card pad-lg"><h3>Was bedeutet Quereinstieg?</h3>'+
    '<p class="small" style="margin-top:10px; line-height:2">أن تدخل مجالًا أو مهنة لم تتدرّب عليها رسميًا، اعتمادًا على ما تملكه فعلًا. صاحب العمل يوظّفك لأن خبرتك ومهاراتك تكفي للمهمة، وليس لأنك تحمل شهادة تلك المهنة.</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:2">يعتمد نجاحه حسب المهنة على مزيج من: <b class="de">Berufserfahrung</b> · <b>مهارات قابلة للنقل (transferable skills)</b> · <b class="de">Weiterbildung</b> · <b class="de">Qualifizierung</b> · <b class="de">Einarbeitung</b> داخل الشركة · <b class="de">Praktikum</b>.</p>'+
    '<div class="note warn" style="margin-top:14px">'+ic('alert',18)+'<div><b>حدّ مهم:</b> تغيير المهنة غير ممكن في المهن المنظّمة قانونًا (reglementierte Berufe) — مثل التمريض والطب والصيدلة والمحاماة وكثير من المهن الصحية والتربوية. هذه تتطلب مؤهلًا معترفًا به قانونًا، ولا يغني عنه أي قدر من الخبرة.</div></div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>Quereinstieg ≠ المسارات الأخرى</h3>'+
    '<ul class="ticks" style="margin-top:10px">'+
    ['<b class="de">Quereinstieg ≠ Umschulung</b> — تغيير المهنة لا ينتهي بشهادة مهنية جديدة، وإعادة التأهيل تنتهي بها.',
     '<b class="de">Quereinstieg ≠ Ausbildung</b> — لا عقد تدريب ولا مدرسة مهنية ولا امتحان أمام الغرفة.',
     '<b class="de">Quereinstieg ≠ Weiterbildung</b> — التأهيل يطوّر مؤهلك الحالي، وتغيير المهنة ينقلك إلى مجال آخر.',
     '<b class="de">Quereinstieg ≠ Einstiegsqualifizierung</b> — الأخيرة برنامج رسمي محدد بقانون هدفه الوصول إلى Ausbildung.']
     .map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';

  h += '<div class="card pad-lg"><h3>كيف تنجح فيه عمليًا؟</h3><ol class="steps" style="margin-top:12px">'+
    [['اكتب مهاراتك القابلة للنقل','ليس المسمى الوظيفي بل ما تجيده فعلًا: التعامل مع الزبائن، الدقة، القيادة، اللغات، التنظيم، العمل تحت ضغط.'],
     ['اختر مجالًا يقبل تغيير المهنة','القطاعات التي فيها نقص كوادر تقبل أكثر: اللوجستيك، التجزئة، الضيافة، الرعاية المساعدة، بعض مجالات IT، النظافة وإدارة المرافق، النقل.'],
     ['أضف تأهيلًا قصيرًا يسدّ الفجوة','رخصة رافعة، شهادة سلامة، دورة برمجة، شهادة لغة، رخصة قيادة — شيء ملموس يظهر في السيرة الذاتية.'],
     ['اطلب Praktikum قصيرًا','أسبوعان يثبتان جديتك أكثر من أي رسالة تقديم، ويعطيانك مرجعًا ألمانيًا.'],
     ['أعد كتابة سيرتك الذاتية للمجال الجديد','رتّب الخبرات بحيث يظهر ما يخدم الوظيفة الجديدة أولًا، واشرح التحوّل في رسالة التقديم بجملتين.'],
     ['اشرح التحوّل في المقابلة بثقة','لماذا تغيّر، ماذا فعلت عمليًا لتثبت جديتك، وماذا تنقل معك من مجالك القديم.']]
     .map(s=>'<li><b>'+esc(s[0])+'</b> — '+esc(s[1])+'</li>').join('')+'</ol>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      '<button class="btn soft sm" onclick="ivSetCat(\'quer\');go(\'ivbank\')">أسئلة مقابلة الراغبين بتغيير مهنتهم</button>'+
      '<button class="btn soft sm" onclick="go(\'cv\')">أعد بناء سيرتك الذاتية</button>'+
      extLink(Q_BA_WECHS,'وكالة العمل — Beruf wechseln', true)+
      extLink(Q_ANERK,'هل مهنتك منظّمة؟ تحقق هنا', true)+
    '</div></div>';

  h += printBar('qePrint()','qeDocx()','اطبع دليل Quereinstieg');
  h += srcBlock([[Q_BA_WECHS,'Bundesagentur für Arbeit — Beruf wechseln'],[Q_ANERK,'Anerkennung in Deutschland'],[Q_BA_KURS,'KURSNET']]);
  h += '</div>';
  return h;
};
function qeBody(){
  return '<section><h2>Was bedeutet Quereinstieg?</h2><div class="box">'+
    '<p>دخول مهنة أو مجال من خلفية مختلفة عن المسار التقليدي، اعتمادًا على الخبرة والمهارات القابلة للنقل.</p>'+
    '<p>يعتمد حسب المهنة على: Berufserfahrung · transferable skills · Weiterbildung · Qualifizierung · Einarbeitung · Praktikum.</p>'+
    '<p><b>حدّ مهم:</b> غير ممكن في المهن المنظّمة قانونًا (reglementierte Berufe) مثل التمريض والطب والمحاماة وكثير من المهن الصحية والتربوية.</p></div></section>'+
  '<section><h2>الفروق</h2><div class="box"><ul>'+
    ['Quereinstieg ≠ Umschulung — لا ينتهي بشهادة مهنية جديدة',
     'Quereinstieg ≠ Ausbildung — لا عقد تدريب ولا امتحان غرفة',
     'Quereinstieg ≠ Weiterbildung — التأهيل يطوّر مؤهلك الحالي',
     'Quereinstieg ≠ Einstiegsqualifizierung — الأخيرة برنامج رسمي محدد بقانون']
     .map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></section>';
}
function qePrint(){ printDoc({ title:'Quereinstieg — تغيير المهنة', sub:'التعريف والفروق وكيف تنجح فيه', body:qeBody(), sources:WEGE_SRC }); }
async function qeDocx(){
  const P=[wp({ t:'Was bedeutet Quereinstieg?', b:true, sz:13, rule:true, after:60 }),
           wp({ t:'دخول مهنة أو مجال من خلفية مختلفة، اعتمادًا على الخبرة والمهارات القابلة للنقل. غير ممكن في المهن المنظّمة قانونًا.', sz:10.5, after:60 })];
  await saveDocx('Quereinstieg.docx','Quereinstieg — تغيير المهنة','التعريف والفروق', P, WEGE_SRC, 'Quereinstieg');
}

/* ================= 4. Einstiegsqualifizierung (EQ) ================= */
SCREENS.eq = function(){
  let h = pageHead('Einstiegsqualifizierung (EQ)','تدريب عملي طويل داخل شركة، هدفه المعلن أن تحصل بعده على مكان تدريب مهني. منظّم بالقانون (§ 54a SGB III) ومدعوم من وكالة العمل.','Einstiegsqualifizierung');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="card pad-lg"><h3>ما هي Einstiegsqualifizierung؟</h3>'+
    '<p class="small" style="margin-top:10px; line-height:2">وفق وكالة العمل الاتحادية: «<span class="de">In diesem betrieblichen Langzeitpraktikum lernst du den Ausbildungsberuf und den Betrieb ausführlich kennen</span>» — تدريب عملي طويل داخل شركة تتعرّف فيه على المهنة وعلى الشركة عن قرب.</p>'+
    '<p class="small muted" style="margin-top:10px; line-height:2">الهدف المعلن صراحةً: «<span class="de">du nach dem Abschluss eine Ausbildungsstelle bekommst</span>» — أن تحصل بعده على مكان تدريب مهني. ويمكنك الانتقال إلى Ausbildung فورًا إن وجدت مكانًا أثناءه.</p>'+
    srcTag('Bundesagentur für Arbeit — Einstiegsqualifizierung', Q_BA_EQ)+
  '</div>';

  h += '<div class="card pad-lg"><h3>الحقائق الأساسية</h3><table class="dtable" style="margin-top:12px"><tbody>'+
    [['الأساس القانوني','<span class="de">§ 54a SGB III</span>'],
     ['المدة','من 4 إلى 12 شهرًا، حسب وقت البدء. غالبًا تنتهي مع بداية سنة التدريب الجديدة ليكون الانتقال مباشرًا.'],
     ['لمن؟','من أنهى إلزام الدوام المدرسي الكامل (Vollzeitschulpflicht)، ولم يجد مكان تدريب، ولم يُنهِ تدريبًا مهنيًا أو دراسة جامعية.'],
     ['حد العمر','لا يوجد حد عمري.'],
     ['الشهادة','شهادة من الشركة (Betriebszeugnis)، ويمكنك طلب شهادة من الغرفة المختصة (Zertifikat der zuständigen Kammer).'],
     ['العلاقة بـAusbildung','مرحلة تمهيدية — وليست تدريبًا مهنيًا ولا بديلًا عنه.'],
     ['كيف تبدأ؟','تواصل مع الإرشاد المهني (Berufsberatung) لدى وكالة العمل — هم من يساعدك في إيجاد مكان EQ.']]
     .map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+r[1]+'</td></tr>').join('')+
    '</tbody></table>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      extLink(Q_BA_EQ,'وكالة العمل — EQ')+
      extLink(Q_EQ_LAW,'نص § 54a SGB III', true)+
      extLink(Q_BA_BERAT,'احجز استشارة مهنية', true)+
    '</div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3>EQ ليست…</h3><ul class="xs" style="margin-top:10px">'+
    ['<b class="de">EQ ≠ Ausbildung</b> — لا شهادة مهنية في نهايتها ولا امتحان أمام الغرفة.',
     '<b class="de">EQ ≠ Umschulung</b> — إعادة التأهيل لمن لديه مسار مهني سابق ويريد شهادة جديدة.',
     '<b class="de">EQ ≠ Weiterbildung</b> — التأهيل يطوّر مؤهلًا موجودًا، و EQ تمهّد لأول مؤهل.',
     '<b class="de">EQ ≠ Quereinstieg</b> — تغيير المهنة ليس برنامجًا رسميًا محددًا بقانون.']
     .map(x=>'<li>'+x+'</li>').join('')+'</ul>'+
    '<div class="note info" style="margin-top:14px">'+ic('info',18)+'<div><b>لماذا هي مفيدة للقادمين الجدد تحديدًا؟</b> لأنها تحلّ أكبر مشكلتين في التقديم على Ausbildung: نقص الخبرة الألمانية، وعدم معرفة الشركة بك. بعد أشهر داخل الشركة تصبح شخصًا معروفًا لا اسمًا في ملف.</div></div>'+
  '</div>';

  h += printBar('eqPrint()','eqDocx()','اطبع دليل EQ');
  h += srcBlock([[Q_BA_EQ,'Bundesagentur für Arbeit — Einstiegsqualifizierung'],[Q_EQ_LAW,'§ 54a SGB III'],[Q_BA_BERAT,'Berufsberatung im Erwerbsleben']]);
  h += '</div>';
  return h;
};
function eqBody(){
  return '<section><h2>Einstiegsqualifizierung (EQ)</h2><div class="box">'+
    '<p>تدريب عملي طويل داخل شركة (betriebliches Langzeitpraktikum) تتعرّف فيه على المهنة وعلى الشركة، وهدفه المعلن أن تحصل بعده على مكان تدريب مهني.</p>'+
    '<table><tr><td>الأساس القانوني</td><td class="de">§ 54a SGB III</td></tr>'+
    '<tr><td>المدة</td><td>4 إلى 12 شهرًا حسب وقت البدء</td></tr>'+
    '<tr><td>لمن</td><td>من أنهى إلزام الدوام المدرسي، ولم يجد مكان تدريب، ولم يُنهِ تدريبًا أو دراسة</td></tr>'+
    '<tr><td>حد العمر</td><td>لا يوجد</td></tr>'+
    '<tr><td>الشهادة</td><td>Betriebszeugnis + إمكانية طلب Zertifikat من الغرفة المختصة</td></tr>'+
    '<tr><td>كيف تبدأ</td><td>عبر Berufsberatung لدى وكالة العمل</td></tr></table></div></section>'+
  '<section><h2>EQ ليست…</h2><div class="box"><ul>'+
    ['EQ ≠ Ausbildung','EQ ≠ Umschulung','EQ ≠ Weiterbildung','EQ ≠ Quereinstieg'].map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></section>';
}
function eqPrint(){ printDoc({ title:'Einstiegsqualifizierung (EQ)', sub:'§ 54a SGB III — التعريف والشروط وكيف تبدأ', body:eqBody(), sources:WEGE_SRC }); }
async function eqDocx(){
  const P=[wp({ t:'Einstiegsqualifizierung (EQ)', b:true, sz:13, rule:true, after:60 }),
           wp({ t:'تدريب عملي طويل داخل شركة، منظّم بـ § 54a SGB III، مدته 4 إلى 12 شهرًا، وهدفه الوصول إلى مكان تدريب مهني. تبدأ عبر Berufsberatung لدى وكالة العمل.', sz:10.5, after:60 })];
  await saveDocx('Einstiegsqualifizierung.docx','Einstiegsqualifizierung (EQ)','§ 54a SGB III', P, WEGE_SRC, 'EQ');
}

/* أداة مساعدة: بطاقة مصادر رسمية موحّدة */
function srcBlock(links){
  return '<div class="card pad-lg"><h3>Offizielle Quellen · المصادر الرسمية</h3><ul class="ticks" style="margin-top:10px">'+
    links.map(l=>'<li><a href="'+l[0]+'" target="_blank" rel="noopener" class="de">'+esc(l[1])+'</a></li>').join('')+
    '</ul><p class="tiny muted" style="margin-top:8px">الروابط تفتح موقع الجهة الرسمية مباشرة. المعلومات قد تتغير — راجع المصدر قبل أي قرار.</p></div>';
}
