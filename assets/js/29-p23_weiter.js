/* ===== p23_weiter.js ===== */
/* ================= Weiterbildung موسّع + مقارنة المسارات + مساعد الاختيار ================= */

const WB_GROUPS = [
  { id:'kfm', ar:'المسارات التجارية والإدارية', de:'Kaufmännische Aufstiegsfortbildung' },
  { id:'tech', ar:'المسارات التقنية والحِرَفية', de:'Technische & handwerkliche Aufstiegsfortbildung' },
  { id:'it',  ar:'مسارات تقنية المعلومات', de:'IT-Weiterbildung' },
  { id:'peda', ar:'التدريب والتعليم داخل الشركة', de:'Ausbildung & Pädagogik im Betrieb' },
  { id:'fach', ar:'تخصصات مهنية إضافية', de:'Fachspezifische Weiterbildung' }
];

const WEITERBILDUNGEN = [
  { id:'fachwirt', g:'kfm', de:'Fachwirt / Fachwirtin (IHK)', ar:'فاخفيرت — أخصائي إداري معتمد',
    was:'شهادة ترقٍّ مهني (Aufstiegsfortbildung) لدى غرفة الصناعة والتجارة، تبني على تدريب مهني تجاري وتؤهلك لمهام قيادية ومتخصصة. لها فروع كثيرة: Industriefachwirt، Handelsfachwirt، Wirtschaftsfachwirt، Fachwirt für Büro- und Projektorganisation، Fachwirt für Logistiksysteme، Immobilienfachwirt، Versicherungsfachwirt وغيرها.',
    fuer:'من أنهى تدريبًا مهنيًا تجاريًا ولديه خبرة عملية، ويريد الانتقال من التنفيذ إلى التخطيط والقيادة.',
    vor:'الشروط تحددها لائحة الامتحان لدى الغرفة، وتشمل عادةً تدريبًا مهنيًا مكتملًا وخبرة عملية بمدة محددة. تحقق من غرفة IHK في منطقتك.',
    abschluss:'شهادة Fachwirt من IHK — تُصنَّف في الإطار الألماني للمؤهلات (DQR) على مستوى يوازي البكالوريوس في كثير من التخصصات.',
    dauer:'تختلف حسب النموذج (مسائي، بدوام كامل، عن بُعد) ولدى كل مزوّد. اسأل المزوّد مباشرة.',
    karriere:['رئيس فريق أو قسم','مسؤول مشروع','الطريق إلى Betriebswirt','دخول الجامعة حتى بلا Abitur في كثير من الولايات'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG. تحقق من موقع Aufstiegs-BAföG الرسمي.',
    link:Q_IHK, linkLabel:'IHK — غرف الصناعة والتجارة' },

  { id:'fachkaufmann', g:'kfm', de:'Fachkaufmann / Fachkauffrau (IHK)', ar:'أخصائي تجاري معتمد',
    was:'تأهيل متخصص في وظيفة تجارية بعينها بدل الإدارة العامة: Personalfachkaufmann (موارد بشرية)، Fachkaufmann für Einkauf und Logistik، Bilanzbuchhalter وغيرها.',
    fuer:'من يريد التعمّق في تخصص واحد (رواتب، مشتريات، محاسبة) لا القيادة العامة.',
    vor:'الشروط تحددها لائحة الامتحان لدى الغرفة — عادةً تدريب مهني وخبرة. راجع IHK.',
    abschluss:'شهادة Fachkaufmann من IHK.',
    dauer:'تختلف حسب المزوّد والنموذج.',
    karriere:['متخصص أول في مجاله','مسؤول قسم متخصص','الانتقال إلى Fachwirt أو Betriebswirt'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'betriebswirt', g:'kfm', de:'Geprüfter Betriebswirt (IHK)', ar:'خبير إدارة أعمال معتمد',
    was:'أعلى درجة في سلّم الترقّي التجاري لدى IHK، تأتي عادةً بعد Fachwirt أو Fachkaufmann وتؤهل لمهام إدارية عليا.',
    fuer:'من أنهى Fachwirt أو ما يعادله ويريد الوصول إلى الإدارة العليا.',
    vor:'يُشترط عادةً مؤهل ترقٍّ سابق (مثل Fachwirt أو Meister) وخبرة. راجع لائحة الامتحان لدى IHK.',
    abschluss:'شهادة Geprüfter Betriebswirt — تُصنَّف في DQR على مستوى يوازي الماجستير في كثير من التخصصات.',
    dauer:'تختلف حسب المزوّد.',
    karriere:['إدارة قسم أو فرع','إدارة عليا','استشارات','الطريق إلى دراسات عليا في بعض الجامعات'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'tbw', g:'tech', de:'Technischer Betriebswirt (IHK)', ar:'خبير إدارة أعمال تقني',
    was:'يجمع الخلفية التقنية بالإدارة الاقتصادية. مخصص لمن جاء من مسار تقني (Meister أو Techniker) ويريد الانتقال إلى الإدارة.',
    fuer:'حاملو Industriemeister أو Techniker الذين يريدون مسؤولية اقتصادية إلى جانب التقنية.',
    vor:'يُشترط عادةً مؤهل ترقٍّ تقني سابق. راجع IHK.',
    abschluss:'شهادة Technischer Betriebswirt (IHK).',
    dauer:'تختلف حسب المزوّد.',
    karriere:['مدير إنتاج','مدير مصنع','إدارة مشاريع تقنية'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'industriemeister', g:'tech', de:'Industriemeister (IHK)', ar:'المعلّم الصناعي',
    was:'شهادة قيادة في الصناعة: تخطيط الإنتاج، قيادة الفريق، الجودة، السلامة، وتدريب المتدربين. فروع كثيرة: Metall، Elektrotechnik، Chemie، Mechatronik، Logistik، Kunststoff وغيرها.',
    fuer:'من أنهى تدريبًا مهنيًا صناعيًا ولديه خبرة عملية ويريد قيادة فريق.',
    vor:'يُشترط عادةً تدريب مهني مكتمل + خبرة عملية بمدة تحددها لائحة الامتحان + شهادة AdA. راجع IHK.',
    abschluss:'شهادة Industriemeister — مستوى DQR 6 (يوازي البكالوريوس).',
    dauer:'تختلف حسب النموذج والمزوّد.',
    karriere:['رئيس قسم إنتاج','مدير مصنع','مسؤول جودة','دخول الجامعة بلا Abitur في كثير من الولايات'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'hwmeister', g:'tech', de:'Handwerksmeister', ar:'معلّم حِرَفي',
    was:'أعلى مؤهل في القطاع الحِرَفي. يمنح الحق في فتح ورشة أو شركة حِرَفية وتدريب المتدربين. الامتحان أمام غرفة الحِرَف (HWK) ويتكوّن من أربعة أجزاء: عملي، نظري تخصصي، اقتصادي وقانوني، وتربوي (AdA).',
    fuer:'الحِرَفيون الذين يريدون فتح مشروع خاص أو قيادة ورشة أو تدريب متدربين.',
    vor:'الشروط تحددها HWK وتختلف حسب المهنة — بعض المهن يُشترط فيها Meister للعمل المستقل (zulassungspflichtige Handwerke) وبعضها لا.',
    abschluss:'Meisterbrief — مستوى DQR 6.',
    dauer:'تختلف حسب المهنة والنموذج (بدوام كامل أو مسائي).',
    karriere:['فتح ورشة أو شركة خاصة','رئيس ورشة','تدريب المتدربين','دخول الجامعة بلا Abitur في كثير من الولايات'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG. بعض الولايات تقدّم منحة إضافية عند النجاح — تحقق من ولايتك.',
    link:Q_HWK, linkLabel:'Handwerkskammer' },

  { id:'techniker', g:'tech', de:'Staatlich geprüfter Techniker', ar:'تقني معتمد من الدولة',
    was:'تأهيل في مدرسة تقنية (Fachschule) يقع بين الحِرَفي والمهندس: تخطيط، تصميم، تطوير، وإدارة تقنية. فروع كثيرة: Maschinenbau، Elektrotechnik، Bautechnik، Informatik، Chemietechnik وغيرها.',
    fuer:'من أنهى تدريبًا مهنيًا تقنيًا ويريد العمل في التخطيط والتصميم بدل التنفيذ فقط.',
    vor:'الشروط تحددها المدرسة والولاية — عادةً تدريب مهني مكتمل + خبرة عملية. <b>تختلف بين الولايات اختلافًا واضحًا.</b>',
    abschluss:'شهادة دولة (staatlich geprüft) — مستوى DQR 6.',
    dauer:'تختلف حسب الولاية والنموذج: بدوام كامل أو بالتوازي مع العمل.',
    karriere:['مخطط أو مصمم تقني','رئيس مشروع','الطريق إلى Technischer Betriebswirt','دخول الجامعة بلا Abitur في كثير من الولايات'],
    geld:'قد يكون مؤهلًا لـAufstiegs-BAföG.',
    link:Q_AFBG, linkLabel:'Aufstiegs-BAföG' },

  { id:'ada', g:'peda', de:'Ausbildereignung (AEVO / AdA-Schein)', ar:'أهلية تدريب المتدربين',
    was:'شهادة تثبت أهليتك التربوية والقانونية لتدريب المتدربين داخل الشركة، وفق لائحة أهلية المدربين (Ausbilder-Eignungsverordnung). امتحان أمام IHK أو HWK يتكوّن من جزء كتابي وجزء عملي.',
    fuer:'كل من يريد أن يصبح مسؤول تدريب (Ausbilder) في شركته — وهي شرط ضمن امتحانات Meister أيضًا.',
    vor:'مفتوحة عمليًا لمن لديه مؤهل مهني وخبرة. راجع الغرفة المختصة.',
    abschluss:'شهادة AEVO من IHK أو HWK.',
    dauer:'قصيرة نسبيًا مقارنة ببقية المسارات — تختلف حسب المزوّد.',
    karriere:['مسؤول تدريب في الشركة','خطوة إلزامية داخل مسار Meister','قيمة إضافية قوية في السيرة الذاتية'],
    geld:'أحيانًا تتحمّلها الشركة. اسأل صاحب عملك.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'itfachwirt', g:'it', de:'IT-Fachwirt / IT-Weiterbildung (IHK)', ar:'مسارات تأهيل تقنية المعلومات',
    was:'مسارات ترقٍّ في قطاع IT لدى الغرف، إلى جانب شهادات المصنّعين المعروفة دوليًا. الاثنان مختلفان: شهادة الغرفة مؤهل ترقٍّ رسمي، وشهادة المصنّع إثبات مهارة تقنية.',
    fuer:'من أنهى Fachinformatiker أو مسارًا مشابهًا ويريد التقدّم إلى إدارة أنظمة أو مشاريع.',
    vor:'الشروط تحددها لائحة الامتحان لدى IHK.',
    abschluss:'شهادة الغرفة، أو شهادات المصنّعين (تُصدرها الشركات نفسها ولها لوائحها).',
    dauer:'تختلف كثيرًا.',
    karriere:['مسؤول أنظمة','مدير مشاريع IT','أمن معلومات','هندسة سحابية'],
    geld:'مسارات الغرف قد تكون مؤهلة لـAufstiegs-BAföG. شهادات المصنّعين غالبًا لا.',
    link:Q_IHK, linkLabel:'IHK' },

  { id:'pflegewb', g:'fach', de:'Fachweiterbildung in der Pflege', ar:'تخصصات التمريض',
    was:'تخصصات بعد التأهيل التمريضي: العناية المركزة والتخدير، غرفة العمليات، الأورام، غسيل الكلى، الرعاية التلطيفية، طب الشيخوخة النفسي، والإرشاد العملي (Praxisanleiter).',
    fuer:'الممرضون المؤهلون بعد فترة خبرة.',
    vor:'الشروط تحددها لوائح الولايات والمستشفيات — <b>تختلف بين الولايات</b>. راجع الجهة المختصة في ولايتك.',
    abschluss:'شهادة تخصص معترف بها في القطاع الصحي.',
    dauer:'تختلف حسب التخصص والولاية.',
    karriere:['ممرض متخصص بأجر أعلى','مسؤول وردية','قيادة خدمة تمريض (PDL)','دراسة Pflegewissenschaft'],
    geld:'غالبًا تدعمها جهة العمل. اسأل قسم شؤون الموظفين.',
    link:Q_BA_KURS, linkLabel:'KURSNET — بحث الدورات' },

  { id:'gefahrgut', g:'fach', de:'Fachqualifikationen im Verkehr & Logistik', ar:'مؤهلات متخصصة في النقل واللوجستيك',
    was:'شهادات قصيرة عالية القيمة في سوق العمل: ADR للمواد الخطرة، Gefahrgutbeauftragter، Staplerschein، Ladungssicherung، Kranschein، وشهادات الجمارك والتصدير.',
    fuer:'العاملون في المستودعات والنقل والشحن — وهي غالبًا أسرع طريق لرفع الأجر.',
    vor:'تختلف حسب الشهادة. بعضها يتطلب رخصة قيادة أو عمرًا أدنى.',
    abschluss:'شهادات معتمدة من الغرف أو جهات مرخّصة.',
    dauer:'أيام إلى أسابيع في معظمها.',
    karriere:['أجر أعلى فورًا في كثير من الشركات','مسؤول مواد خطرة','رئيس فريق مستودع'],
    geld:'كثير من الشركات تدفعها. اسأل قبل أن تدفع من جيبك.',
    link:Q_BA_KURS, linkLabel:'KURSNET' },

  { id:'sprache', g:'fach', de:'Berufsbezogene Sprachförderung (DeuFöV)', ar:'دورات اللغة المهنية',
    was:'دورات لغة ألمانية موجّهة لسوق العمل، تأتي بعد دورة الاندماج وتصل بالمستوى إلى B2 أو C1 أو تركّز على لغة مهنة بعينها.',
    fuer:'من أنهى Integrationskurs ويحتاج مستوى لغة أعلى للعمل أو التدريب.',
    vor:'الشروط والأهلية تحددها الجهة المختصة (BAMF أو وكالة العمل أو الـJobcenter) حسب حالتك.',
    abschluss:'شهادة مستوى معترف بها.',
    dauer:'تختلف حسب المستوى والوحدة.',
    karriere:['شرط عملي لدخول كثير من مهن التدريب','ضروري للمهن الصحية والتربوية'],
    geld:'كثير من هذه الدورات ممول. اسأل وكالة العمل أو الـJobcenter.',
    link:Q_BA_BERAT, linkLabel:'Berufsberatung — وكالة العمل' }
];

let WBG = 'all';
function wbList(){ return WBG==='all' ? WEITERBILDUNGEN : WEITERBILDUNGEN.filter(w=>w.g===WBG); }

SCREENS.weiterbildung = function(){
  let h = pageHead('Weiterbildung — التأهيل والترقّي المهني','مسارات الترقّي المهني في ألمانيا: Fachwirt وBetriebswirt وMeister وTechniker وAdA وغيرها. لكل مسار: ما هو، لمن، الشروط، الشهادة، فرص التطور، والتمويل.','Aufstiegsfortbildung & Weiterbildung');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('info',18)+'<div><b>لماذا هذا القسم مهم؟</b> في ألمانيا لا ينتهي المسار بالشهادة المهنية. سلّم الترقّي المهني (Aufstiegsfortbildung) يوصل إلى مستويات تعادل البكالوريوس والماجستير في الإطار الألماني للمؤهلات (DQR) — <b>ويفتح باب الجامعة حتى لمن لا يملك Abitur في كثير من الولايات</b>.</div></div>';

  h += '<div class="card pad-lg"><div class="chiprow">'+
    '<button class="chip'+(WBG==='all'?' on':'')+'" onclick="wbCat(\'all\')">كل المسارات ('+WEITERBILDUNGEN.length+')</button>'+
    WB_GROUPS.map(g=>{ const n=WEITERBILDUNGEN.filter(w=>w.g===g.id).length;
      return '<button class="chip'+(WBG===g.id?' on':'')+'" onclick="wbCat(\''+g.id+'\')">'+esc(g.ar)+' ('+n+')</button>'; }).join('')+
  '</div></div>';

  h += '<div class="stack-lg">'+wbList().map(w=>
    '<div class="entity"><div class="body">'+
      '<div class="bftop"><span class="tag">'+esc((WB_GROUPS.find(g=>g.id===w.g)||{}).ar||'')+'</span></div>'+
      '<h3 style="margin-top:8px">'+esc(w.ar)+'</h3>'+
      '<p class="de bfde">'+esc(w.de)+'</p>'+
      '<p class="small" style="margin-top:10px; line-height:2">'+w.was+'</p>'+
      '<table class="dtable" style="margin-top:12px"><tbody>'+
        '<tr><td>لمن يناسب</td><td>'+esc(w.fuer)+'</td></tr>'+
        '<tr><td>الشروط</td><td>'+w.vor+'</td></tr>'+
        '<tr><td>الشهادة</td><td>'+w.abschluss+'</td></tr>'+
        '<tr><td>المدة</td><td>'+esc(w.dauer)+'</td></tr>'+
        '<tr><td>التمويل</td><td>'+esc(w.geld)+'</td></tr>'+
      '</tbody></table>'+
      '<div style="margin-top:12px"><b class="small">فرص التطور:</b><ul class="ticks" style="margin-top:6px">'+w.karriere.map(k=>'<li>'+esc(k)+'</li>').join('')+'</ul></div>'+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+extLink(w.link, w.linkLabel, true)+
        extLink(Q_BA_KURS,'ابحث عن دورة في KURSNET', true)+'</div>'+
      srcTag(w.linkLabel, w.link)+
    '</div></div>').join('')+'</div>';

  h += '<div class="card pad-lg"><h3>التمويل — من يدفع؟</h3>'+
    '<p class="small muted" style="margin-top:8px; line-height:2">لا نستطيع أن نخبرك إن كنت ستحصل على تمويل — القرار فردي ويعتمد على حالتك. لكن هذه هي القنوات الرسمية:</p>'+
    '<div class="grid c2" style="margin-top:14px">'+
    [['Aufstiegs-BAföG (AFBG)','دعم اتحادي لمسارات الترقّي المهني مثل Meister وFachwirt وTechniker. يديره الوزارة الاتحادية، والتقديم عبر البوابة الرسمية.',Q_AFBG,'افتح Aufstiegs-BAföG'],
     ['Bildungsgutschein','قسيمة من وكالة العمل تغطي تكاليف تأهيل محدد. تُمنح حسب الحالة الفردية وبعد استشارة — لا تسجّل قبل الموافقة.',Q_BA_GUT,'اعرف شروط Bildungsgutschein'],
     ['Förderung der beruflichen Weiterbildung','الإطار العام لدعم التأهيل من وكالة العمل، للعاطلين وللموظفين بالتنسيق مع الشركة.',Q_BA_FOERD,'افتح صفحة الدعم'],
     ['دعم صاحب العمل','كثير من الشركات تدفع تكلفة التأهيل مقابل التزامك بالبقاء مدة محددة. اسأل قسم شؤون الموظفين قبل أن تدفع من جيبك.','','']]
     .map(x=>'<div class="card"><h4 class="de" style="color:var(--green)">'+esc(x[0])+'</h4>'+
       '<p class="small muted" style="margin-top:8px; line-height:1.9">'+esc(x[1])+'</p>'+
       (x[2]?'<div class="row" style="margin-top:10px">'+extLink(x[2],x[3],true)+'</div>':'')+'</div>').join('')+
    '</div></div>';

  h += printBar('wbPrint()','wbDocx()','اطبع دليل Weiterbildung');
  h += srcBlock([[Q_BA_WEITER,'Bundesagentur für Arbeit — Beruflich weiterbilden'],[Q_BA_FOERD,'Förderung der beruflichen Weiterbildung'],
    [Q_BA_GUT,'Bildungsgutschein'],[Q_BA_KURS,'KURSNET'],[Q_AFBG,'Aufstiegs-BAföG (BMBFSFJ)'],[Q_IHK,'IHK'],[Q_HWK,'Handwerkskammer']]);
  h += '</div>';
  return h;
};
function wbCat(g){ WBG=g; rerender(); }
function wbBody(){
  return WEITERBILDUNGEN.map(w=>'<section><h2>'+esc(w.ar)+'</h2><p class="de bfsub">'+esc(w.de)+'</p><div class="box">'+
    '<div>'+esc(w.was.replace(/<[^>]+>/g,''))+'</div>'+
    '<table><tr><td>لمن يناسب</td><td>'+esc(w.fuer)+'</td></tr>'+
    '<tr><td>الشروط</td><td>'+esc(w.vor.replace(/<[^>]+>/g,''))+'</td></tr>'+
    '<tr><td>الشهادة</td><td>'+esc(w.abschluss.replace(/<[^>]+>/g,''))+'</td></tr>'+
    '<tr><td>المدة</td><td>'+esc(w.dauer)+'</td></tr>'+
    '<tr><td>التمويل</td><td>'+esc(w.geld)+'</td></tr></table>'+
    '<div><u>فرص التطور:</u></div><ul>'+w.karriere.map(k=>'<li>'+esc(k)+'</li>').join('')+'</ul>'+
    '<div class="meta de">'+esc(w.link)+'</div></div></section>').join('');
}
function wbPrint(){ printDoc({ title:'Weiterbildung — التأهيل والترقّي المهني', sub:'Aufstiegsfortbildung in Deutschland',
  rows:[['عدد المسارات', String(WEITERBILDUNGEN.length)]], body:wbBody(), sources:WEGE_SRC }); }
async function wbDocx(){
  const P=[];
  WEITERBILDUNGEN.forEach(w=>{
    P.push(wp({ t:w.ar+' — '+w.de, b:true, sz:12.5, rule:true, before:150, after:50 }));
    P.push(wp({ t:w.was.replace(/<[^>]+>/g,''), sz:10.5, after:35 }));
    [['لمن يناسب',w.fuer],['الشروط',w.vor.replace(/<[^>]+>/g,'')],['الشهادة',w.abschluss.replace(/<[^>]+>/g,'')],['المدة',w.dauer],['التمويل',w.geld]]
      .forEach(r=>P.push(wp({ t:r[0]+': '+r[1], sz:10, after:22 })));
    P.push(wp({ t:'فرص التطور:', b:true, sz:10, after:18 }));
    w.karriere.forEach(k=>P.push(wp({ t:'•  '+k, sz:10, ind:true, after:16 })));
    P.push(wp({ t:w.link, sz:9.5, color:'2E6417', after:30 }));
  });
  await saveDocx('Weiterbildung_Aufstieg.docx','Weiterbildung — التأهيل والترقّي المهني','Aufstiegsfortbildung', P, WEGE_SRC, 'Weiterbildung');
}

/* ================= جدول: أي مسار يناسبني؟ ================= */
const WEGE_TABLE = [
  { id:'ausbildung', de:'Ausbildung', ar:'التدريب المهني',
    ziel:'الحصول على شهادة مهنية أولى معترف بها', fuer:'من لا يملك شهادة مهنية ألمانية',
    ort:'شركة + مدرسة مهنية (Berufsschule)', praxis:'عالية جدًا — التعلّم في العمل',
    abschluss:'anerkannter Berufsabschluss', dauer:'سنتان إلى ثلاث سنوات ونصف',
    vor:'لا يشترط القانون شهادة مدرسية محددة في معظم مهن BBiG؛ الشركات تحدد شروطها', hzb:'لا', unt:'نعم — عقد تدريب',
    start:'ابحث عن Ausbildungsplatz لدى الشركات', screen:'berufe', link:'https://www.arbeitsagentur.de/jobsuche/' },
  { id:'dual', de:'Duales Studium', ar:'الدراسة المزدوجة',
    ziel:'شهادة جامعية مع خبرة عملية (وأحيانًا شهادة مهنية أيضًا)', fuer:'من لديه مؤهل دخول جامعي ويريد دخلًا وخبرة',
    ort:'مؤسسة تعليم عالٍ + شركة', praxis:'عالية — فترات عمل منظّمة',
    abschluss:'غالبًا Bachelor؛ في النموذج المدمج شهادة مهنية أيضًا', dauer:'تختلف حسب البرنامج',
    vor:'Hochschulzugangsberechtigung + شروط الشركة', hzb:'نعم', unt:'نعم — عقد تدريب أو ممارسة',
    start:'ابدأ بالبحث عن شركة، ثم سجّل في المؤسسة التعليمية', screen:'dualstudium', link:Q_BA_DUAL },
  { id:'studium', de:'Studium', ar:'الدراسة الجامعية',
    ziel:'شهادة أكاديمية', fuer:'من يريد مسارًا أكاديميًا وبحثيًا',
    ort:'جامعة أو Fachhochschule', praxis:'محدودة — تدريب عملي فصلي غالبًا',
    abschluss:'Bachelor / Master', dauer:'ثلاث إلى أربع سنوات للبكالوريوس عادةً',
    vor:'Hochschulzugangsberechtigung + شروط التخصص', hzb:'نعم', unt:'لا',
    start:'Hochschulkompass ثم التسجيل لدى الجامعة', screen:'studium', link:Q_HSK },
  { id:'weiter', de:'Weiterbildung', ar:'التأهيل والترقّي',
    ziel:'تطوير مؤهلك الحالي والترقّي', fuer:'من لديه شهادة مهنية وخبرة',
    ort:'غرفة مهنية أو مركز تدريب أو مدرسة تقنية', praxis:'تعتمد على المسار',
    abschluss:'Fachwirt · Meister · Techniker · Betriebswirt · شهادات تخصص', dauer:'تختلف حسب المسار والمزوّد',
    vor:'عادةً تدريب مهني مكتمل + خبرة — تحددها لائحة الامتحان', hzb:'لا', unt:'ليس شرطًا',
    start:'استشارة مهنية ثم البحث في KURSNET', screen:'weiterbildung', link:Q_BA_WEITER },
  { id:'um', de:'Umschulung', ar:'إعادة التأهيل',
    ziel:'شهادة مهنية جديدة في مهنة أخرى', fuer:'من يريد تغيير مهنته أو لم يعد يستطيع ممارستها',
    ort:'مركز تدريب معتمد أو شركة', praxis:'عالية',
    abschluss:'anerkannter Berufsabschluss', dauer:'أقصر عادةً من Ausbildung — تحددها الجهة المدرِّبة',
    vor:'تختلف حسب المهنة والعمر والمؤهل والجهة الممولة', hzb:'لا', unt:'حسب النوع',
    start:'استشارة وكالة العمل أو الـJobcenter أولًا', screen:'umschulung', link:Q_BA_WECHS },
  { id:'quer', de:'Quereinstieg', ar:'الدخول الجانبي',
    ziel:'العمل في مجال جديد اعتمادًا على خبرتك', fuer:'من لديه خبرة قابلة للنقل',
    ort:'الشركة مباشرة', praxis:'كاملة — تتعلم في العمل',
    abschluss:'لا شهادة بالضرورة — العقد هو النتيجة', dauer:'لا مدة ثابتة',
    vor:'تحددها الشركة. غير ممكن في المهن المنظّمة قانونًا', hzb:'لا', unt:'نعم — عقد عمل',
    start:'قدّم مباشرة + أضف تأهيلًا قصيرًا يسدّ الفجوة', screen:'quereinstieg', link:Q_BA_WECHS },
  { id:'eq', de:'Einstiegsqualifizierung (EQ)', ar:'التأهيل التمهيدي',
    ziel:'الوصول إلى مكان تدريب مهني', fuer:'من لم يجد Ausbildungsplatz ولم يُنهِ تدريبًا أو دراسة',
    ort:'الشركة', praxis:'عالية — تدريب عملي طويل',
    abschluss:'Betriebszeugnis + إمكانية Zertifikat من الغرفة', dauer:'4 إلى 12 شهرًا',
    vor:'إنهاء إلزام الدوام المدرسي الكامل — لا حد عمري', hzb:'لا', unt:'نعم',
    start:'عبر Berufsberatung لدى وكالة العمل', screen:'eq', link:Q_BA_EQ },
  { id:'prak', de:'Praktikum', ar:'التدريب العملي',
    ziel:'تجربة المهنة وبناء مرجع ألماني', fuer:'كل من يريد التأكد قبل الالتزام',
    ort:'الشركة', praxis:'كاملة',
    abschluss:'Praktikumszeugnis', dauer:'أسابيع إلى أشهر',
    vor:'تحددها الشركة — أبسط المسارات دخولًا', hzb:'لا', unt:'نعم',
    start:'اطلبه مباشرة من الشركة برسالة قصيرة', screen:'bewerbung', link:'https://www.arbeitsagentur.de/jobsuche/' }
];

SCREENS.wege = function(){
  let h = pageHead('Welcher Weg passt zu mir?','ثمانية مسارات للدخول إلى سوق العمل الألماني، جنبًا إلى جنب. اقرأ الجدول، ثم استخدم المساعد أسفل الصفحة إن لم تكن متأكدًا.','Bildungswege im Vergleich');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="note info">'+ic('info',18)+'<div><b>أهم ما يجب ألا تخلط بينه:</b><br>'+
    '<span class="de">Duales Studium ≠ Ausbildung</span> · <span class="de">Umschulung ≠ Weiterbildung</span> · '+
    '<span class="de">Quereinstieg ≠ Umschulung</span> · <span class="de">Quereinstieg ≠ Einstiegsqualifizierung</span> · '+
    '<span class="de">Einstiegsqualifizierung ≠ Ausbildung</span></div></div>';

  const rows = [['الهدف','ziel'],['لمن يناسب','fuer'],['أين تتعلّم','ort'],['الجانب العملي','praxis'],
    ['الشهادة','abschluss'],['المدة التقريبية','dauer'],['المتطلبات','vor'],
    ['يلزم مؤهل دخول جامعي؟','hzb'],['يلزم عقد مع شركة؟','unt'],['أين تبدأ','start']];
  h += '<div class="tablewrap"><table class="cmp"><thead><tr><th>البند</th>'+
    WEGE_TABLE.map(w=>'<th><b>'+esc(w.ar)+'</b><br><span class="de tiny">'+esc(w.de)+'</span></th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>'<tr><td class="k">'+esc(r[0])+'</td>'+WEGE_TABLE.map(w=>'<td>'+esc(w[r[1]])+'</td>').join('')+'</tr>').join('')+
    '<tr><td class="k">افتح القسم</td>'+WEGE_TABLE.map(w=>'<td><button class="btn ghost sm" onclick="go(\''+w.screen+'\')">افتح</button></td>').join('')+'</tr>'+
    '<tr><td class="k">المصدر الرسمي</td>'+WEGE_TABLE.map(w=>'<td><a href="'+w.link+'" target="_blank" rel="noopener" class="de tiny">فتح</a></td>').join('')+'</tr>'+
    '</tbody></table></div>';

  h += wegeAssistant();
  h += printBar('wgPrint()','wgDocx()','اطبع جدول المقارنة');
  h += srcBlock([[Q_BA_DUAL,'Duales Studium — BA'],[Q_BA_EQ,'Einstiegsqualifizierung — BA'],[Q_BA_WECHS,'Beruf wechseln — BA'],
    [Q_BA_WEITER,'Beruflich weiterbilden — BA'],[Q_HSK,'Hochschulkompass']]);
  h += '</div>';
  return h;
};

/* ---------- مساعد اختيار المسار ---------- */
const WQ = [
  { k:'abschluss', q:'Hast du bereits einen Berufsabschluss?', ar:'هل لديك شهادة مهنية بالفعل؟', o:[['ja','نعم'],['nein','لا']] },
  { k:'abi',       q:'Hast du Abitur oder Fachhochschulreife?', ar:'هل لديك Abitur أو Fachhochschulreife (أو ما يعادلها معترفًا به)؟', o:[['ja','نعم'],['nein','لا'],['unklar','لا أعرف / لم تُعترَف بعد']] },
  { k:'stud',      q:'Möchtest du studieren?', ar:'هل تريد الدراسة الجامعية؟', o:[['ja','نعم'],['nein','لا'],['viell','ربما لاحقًا']] },
  { k:'schnell',   q:'Möchtest du schnell in einen Beruf einsteigen?', ar:'هل تريد الدخول بسرعة إلى العمل؟', o:[['ja','نعم — أحتاج دخلًا قريبًا'],['nein','لا — أستطيع الاستثمار في التأهيل']] },
  { k:'wechsel',   q:'Möchtest du deinen Beruf wechseln?', ar:'هل تريد تغيير مهنتك؟', o:[['ja','نعم'],['nein','لا']] },
  { k:'erfahr',    q:'Hast du bereits Berufserfahrung?', ar:'هل لديك خبرة مهنية؟', o:[['ja','نعم — سنتان فأكثر'],['wenig','قليلة'],['nein','لا']] },
  { k:'arbeiten',  q:'Möchtest du weiterhin arbeiten?', ar:'هل تريد الاستمرار في العمل أثناء التأهيل؟', o:[['ja','نعم'],['nein','لا']] },
  { k:'akad',      q:'Möchtest du einen akademischen Abschluss?', ar:'هل تريد شهادة أكاديمية؟', o:[['ja','نعم'],['nein','لا']] },
  { k:'beruflich', q:'Möchtest du einen anerkannten Berufsabschluss erwerben?', ar:'هل تريد الحصول على شهادة مهنية معترف بها؟', o:[['ja','نعم'],['nein','لا']] }
];
function wqState(){ if(!S.wq) S.wq={}; return S.wq; }

function wegeAssistant(){
  const a = wqState(), answered = WQ.filter(q=>a[q.k]).length;
  let h = '<div class="card pad-lg" id="wqCard"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
    '<h3>Welcher Bildungsweg passt zu mir?</h3><span class="pill blue">'+num(answered+' / '+WQ.length)+'</span></div>'+
    '<p class="small muted" style="margin-top:6px">أجب عمّا تعرفه — لا يلزم الإجابة عن الكل. النتيجة <b>مساعدة عامة للتوجيه وليست استشارة مهنية ملزمة</b>.</p>'+
    '<div class="stack" style="margin-top:16px">'+WQ.map(q=>
      '<div class="qcard" style="padding:14px 16px"><div class="de small" style="font-weight:700">'+esc(q.q)+'</div>'+
      '<div class="small" style="margin-top:2px; color:var(--text-secondary)">'+esc(q.ar)+'</div>'+
      '<div class="chiprow" style="margin-top:10px">'+q.o.map(o=>
        '<button class="chip sm'+(a[q.k]===o[0]?' on':'')+'" onclick="wqSet(\''+q.k+'\',\''+o[0]+'\')">'+esc(o[1])+'</button>').join('')+
      '</div></div>').join('')+'</div>'+
    '<div class="row" style="margin-top:14px"><button class="btn ghost sm" onclick="wqReset()">أعد البدء</button></div>';
  if(answered>=3) h += '<div style="margin-top:18px">'+wqResult()+'</div>';
  else h += '<div class="note info" style="margin-top:16px">'+ic('info',18)+'<div>أجب عن ثلاثة أسئلة على الأقل لتظهر المسارات المقترحة.</div></div>';
  h += '</div>';
  return h;
}
function wqSet(k,v){ const a=wqState(); a[k] = (a[k]===v? '' : v); save(); rerender(); }
function wqReset(){ S.wq={}; save(); rerender(); toast('أُعيد ضبط المساعد'); }

function wqScore(){
  const a = wqState(), s = {};
  WEGE_TABLE.forEach(w=> s[w.id] = 0);
  const add = (id,n,why) => { s[id] = (s[id]||0)+n; (s[id+'_why'] = s[id+'_why']||[]).push(why); };

  if(a.abschluss==='nein'){ add('ausbildung',3,'ليس لديك شهادة مهنية بعد — التدريب المهني هو المسار الأساسي للحصول عليها'); add('eq',2,'التأهيل التمهيدي يمهّد للتدريب المهني'); add('prak',1,'التدريب العملي يساعدك على اختيار المهنة'); }
  if(a.abschluss==='ja'){ add('weiter',3,'لديك شهادة مهنية — سلّم الترقّي مفتوح أمامك'); add('quer',1,'خبرتك تفتح باب الدخول الجانبي'); }
  if(a.abi==='ja'){ add('dual',3,'لديك مؤهل دخول جامعي — الدراسة المزدوجة متاحة'); add('studium',2,'الدراسة الجامعية متاحة'); }
  if(a.abi==='nein'){ add('ausbildung',2,'التدريب المهني لا يشترط مؤهل دخول جامعي'); add('weiter',1,'مسارات الترقّي المهني تفتح الجامعة لاحقًا بلا Abitur في كثير من الولايات'); }
  if(a.abi==='unklar'){ add('ausbildung',1,'ابدأ بالمسار المهني ريثما يتضح وضع شهادتك'); }
  if(a.stud==='ja'){ add('dual',3,'تريد الدراسة — والدراسة المزدوجة تعطيك دخلًا معها'); add('studium',3,'الدراسة الجامعية هي المسار المباشر'); }
  if(a.stud==='nein'){ add('ausbildung',2,'لا تريد الدراسة — التدريب المهني مسار عملي كامل'); add('weiter',1,'الترقّي المهني بديل عملي عن الجامعة'); }
  if(a.schnell==='ja'){ add('ausbildung',2,'التدريب المهني براتب من اليوم الأول'); add('quer',3,'الدخول الجانبي أسرع طريق إلى دخل كامل'); add('eq',1,'التأهيل التمهيدي مدخل سريع إلى شركة'); add('prak',1,'التدريب العملي يبدأ فورًا'); }
  if(a.schnell==='nein'){ add('studium',2,'لديك وقت للاستثمار في مسار أكاديمي'); add('dual',1,'الدراسة المزدوجة استثمار متوسط المدى'); }
  if(a.wechsel==='ja'){ add('um',3,'تريد تغيير مهنتك — إعادة التأهيل تعطيك شهادة جديدة'); add('quer',2,'الدخول الجانبي بديل أسرع بلا شهادة جديدة'); }
  if(a.wechsel==='nein'){ add('weiter',2,'البقاء في مجالك يعني التطوّر داخله'); }
  if(a.erfahr==='ja'){ add('weiter',2,'خبرتك شرط أساسي لمسارات الترقّي'); add('quer',2,'الخبرة هي رأس مال الدخول الجانبي'); add('um',1,'الخبرة تُحتسب أحيانًا في إعادة التأهيل'); }
  if(a.erfahr==='nein'){ add('ausbildung',2,'بلا خبرة، التدريب المهني هو المدخل المنظّم'); add('eq',2,'التأهيل التمهيدي يبني لك خبرة ألمانية أولى'); add('prak',2,'التدريب العملي أسرع طريق لبناء مرجع'); }
  if(a.arbeiten==='ja'){ add('weiter',2,'كثير من مسارات الترقّي بالتوازي مع العمل'); add('quer',1,'الدخول الجانبي لا يوقف دخلك'); }
  if(a.arbeiten==='nein'){ add('um',1,'إعادة التأهيل غالبًا بدوام كامل'); add('studium',1,'الدراسة بدوام كامل ممكنة'); }
  if(a.akad==='ja'){ add('studium',3,'هدفك شهادة أكاديمية'); add('dual',3,'الدراسة المزدوجة تعطيك شهادة أكاديمية مع دخل'); }
  if(a.akad==='nein'){ add('ausbildung',2,'هدفك عملي لا أكاديمي'); add('weiter',2,'الترقّي المهني يصل إلى مستويات توازي الشهادات الأكاديمية في DQR'); }
  if(a.beruflich==='ja'){ add('ausbildung',3,'تريد شهادة مهنية معترف بها'); add('um',3,'إعادة التأهيل تعطي شهادة مهنية جديدة'); add('dual',1,'النموذج المدمج يعطي شهادة مهنية أيضًا'); }
  return s;
}
function wqResult(){
  const s = wqScore();
  const ranked = WEGE_TABLE.map(w=>({ w:w, n:s[w.id]||0, why:(s[w.id+'_why']||[]).slice(0,3) }))
    .filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,4);
  if(!ranked.length) return '<div class="note info">'+ic('info',18)+'<div>أجب عن أسئلة أكثر لتظهر النتيجة.</div></div>';
  const max = ranked[0].n;
  return '<h4 style="margin-bottom:10px">مسارات محتملة لك</h4>'+
    '<div class="stack">'+ranked.map((x,i)=>
      '<div class="entity"><div class="body">'+
        '<div class="row" style="justify-content:space-between; align-items:flex-start">'+
          '<div><span class="rank g'+Math.min(i+1,3)+'" style="display:inline-flex;width:26px;height:26px;border-radius:8px;align-items:center;justify-content:center;font-weight:700">'+(i+1)+'</span> '+
          '<b style="margin-inline-start:8px">'+esc(x.w.ar)+'</b> <span class="de tiny">'+esc(x.w.de)+'</span></div>'+
          '<span class="pill blue">'+num(Math.round(x.n/max*100)+'%')+'</span></div>'+
        '<ul class="ticks" style="margin-top:10px">'+x.why.map(y=>'<li>'+esc(y)+'</li>').join('')+'</ul>'+
        '<div class="row" style="margin-top:10px"><button class="btn sm" onclick="go(\''+x.w.screen+'\')">افتح القسم</button>'+
        extLink(x.w.link,'المصدر الرسمي', true)+'</div>'+
      '</div></div>').join('')+'</div>'+
    '<div class="note warn" style="margin-top:14px">'+ic('alert',18)+'<div><b>هذه مساعدة عامة للتوجيه — وليست استشارة مهنية ملزمة.</b> النتيجة مبنية على إجاباتك أنت فقط. للقرار النهائي احجز استشارة مجانية لدى وكالة العمل.</div></div>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+extLink(Q_BA_BERAT,'احجز استشارة مهنية مجانية', true)+
    '<button class="btn soft sm" onclick="wqPrint()">'+ic('download',15)+'اطبع النتيجة</button></div>';
}
function wgBody(){
  const rows = [['الهدف','ziel'],['لمن يناسب','fuer'],['أين تتعلّم','ort'],['الجانب العملي','praxis'],
    ['الشهادة','abschluss'],['المدة','dauer'],['المتطلبات','vor'],['مؤهل دخول جامعي؟','hzb'],['عقد مع شركة؟','unt'],['أين تبدأ','start'],['المصدر','link']];
  return '<section><h2>مقارنة المسارات</h2><table><tr><th>البند</th>'+
    WEGE_TABLE.map(w=>'<th>'+esc(w.ar)+'</th>').join('')+'</tr>'+
    rows.map(r=>'<tr><td>'+esc(r[0])+'</td>'+WEGE_TABLE.map(w=>'<td'+(r[1]==='link'?' class="de"':'')+'>'+esc(w[r[1]])+'</td>').join('')+'</tr>').join('')+
    '</table></section>'+
  '<section><h2>لا تخلط بينها</h2><div class="box"><ul>'+
    ['Duales Studium ≠ Ausbildung','Umschulung ≠ Weiterbildung','Quereinstieg ≠ Umschulung',
     'Quereinstieg ≠ Einstiegsqualifizierung','Einstiegsqualifizierung ≠ Ausbildung']
     .map(x=>'<li class="de">'+esc(x)+'</li>').join('')+'</ul></div></section>';
}
function wgPrint(){ printDoc({ title:'Welcher Weg passt zu mir?', sub:'مقارنة ثمانية مسارات للدخول إلى سوق العمل الألماني', body:wgBody(), sources:WEGE_SRC }); }
async function wgDocx(){
  const P=[];
  WEGE_TABLE.forEach(w=>{
    P.push(wp({ t:w.ar+' — '+w.de, b:true, sz:12, rule:true, before:130, after:40 }));
    [['الهدف',w.ziel],['لمن يناسب',w.fuer],['أين تتعلّم',w.ort],['الجانب العملي',w.praxis],['الشهادة',w.abschluss],
     ['المدة',w.dauer],['المتطلبات',w.vor],['مؤهل دخول جامعي؟',w.hzb],['عقد مع شركة؟',w.unt],['أين تبدأ',w.start]]
     .forEach(r=>P.push(wp({ t:r[0]+': '+r[1], sz:10, after:20 })));
    P.push(wp({ t:w.link, sz:9.5, color:'2E6417', after:25 }));
  });
  await saveDocx('Bildungswege_Vergleich.docx','Welcher Weg passt zu mir?','مقارنة المسارات', P, WEGE_SRC, 'Bildungswege');
}
function wqPrint(){
  const s = wqScore(), a = wqState();
  const ranked = WEGE_TABLE.map(w=>({w:w,n:s[w.id]||0,why:(s[w.id+'_why']||[])})).filter(x=>x.n>0).sort((x,y)=>y.n-x.n).slice(0,4);
  const body = '<section><h2>إجاباتك</h2><table>'+WQ.filter(q=>a[q.k]).map(q=>{
      const o=q.o.find(x=>x[0]===a[q.k]);
      return '<tr><td class="de">'+esc(q.q)+'</td><td>'+esc(o?o[1]:'—')+'</td></tr>'; }).join('')+'</table></section>'+
    '<section><h2>مسارات محتملة لك</h2>'+ranked.map((x,i)=>'<div class="box"><b>'+(i+1)+'. '+esc(x.w.ar)+' — '+esc(x.w.de)+'</b>'+
      '<ul>'+x.why.map(y=>'<li>'+esc(y)+'</li>').join('')+'</ul>'+
      '<div class="meta">أين تبدأ: '+esc(x.w.start)+'</div><div class="meta de">'+esc(x.w.link)+'</div></div>').join('')+'</section>'+
    '<section><h2>تنبيه</h2><div class="box"><p>هذه النتيجة مساعدة عامة للتوجيه وليست استشارة مهنية ملزمة. للقرار النهائي احجز استشارة مجانية لدى وكالة العمل الاتحادية.</p></div></section>';
  printDoc({ title:'أي مسار يناسبني؟', sub:'نتيجة مساعد اختيار المسار', body:body, sources:WEGE_SRC });
}
