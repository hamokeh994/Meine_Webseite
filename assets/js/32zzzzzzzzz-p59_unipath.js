/* ===== p59 · «طريقك إلى ألمانيا» — university path (outside Germany → goal «دراسة جامعية»)
   Own 8 steps for people who want to study (Bachelor / Master), with a switch:
   «أعيش في سوريا» / «أعيش في بلد آخر» — only the parts that differ (documents, where to apply) change.
   Sources (checked 12/2026): Visastelle Beirut II — Merkblatt Studium für Antragsteller mit Wohnsitz in Syrien (Stand Januar 2026);
   Deutsche Botschaft Damaskus (Hinweis ab 01.06.2026); §§ 16b, 17 AufenthG; § 8 BAföG; DAAD; uni-assist; Deutschlandstipendium. ===== */
const UL = {
  daadProg:'https://www2.daad.de/deutschland/studienangebote/studiengang/de/',
  daadIntl:'https://www2.daad.de/deutschland/studienangebote/international-programmes/en/',
  daad:'https://www.daad.de/de/in-deutschland-studieren/',
  zul:'https://www.daad.de/de/in-deutschland-studieren/voraussetzungen/zulassungsdatenbank/',
  kolleg:'https://www.daad.de/de/in-deutschland-studieren/voraussetzungen/studienkollegs/',
  uaCheck:'https://www.uni-assist.de/en/tools/check-university-admission/',
  ua:'https://www.uni-assist.de',
  stipDb:'https://www2.daad.de/deutschland/stipendium/datenbank/de/21148-stipendiendatenbank/',
  dstip:'https://www.deutschlandstipendium.de',
  bafog8:'https://www.gesetze-im-internet.de/baf_g/__8.html',
  p16b:'https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html',
  p17:'https://www.gesetze-im-internet.de/aufenthg_2004/__17.html',
  portalStudy:'https://digital.diplo.de/studium',
  beirutSyr:'https://beirut.diplo.de/lb-de/service/05-visaeinreise/2087836-2087836',
  beirutMb:'https://beirut.diplo.de/resource/blob/2028970/c36fc355ab5fd4e4b9e33825262b732c/merkblatt-08-studium-syr-data.pdf',
  damaskus:'https://damaskus.diplo.de/',
  vfsLeg:'https://visa.vfsglobal.com/lbn/de/deu/apply-for-legalizations'
};
var UNISEL = -1;
function uniPick(i){ UNISEL = (UNISEL===i ? -1 : i); rerender(); }
function uniPathSet(k,v){ S.uniPath = Object.assign({}, S.uniPath||{}, {[k]:v}); save(); rerender(); }
function uniOpt(){ const o = S.uniPath||{}; return { syr: o.syr===true, lvl: o.lvl==='ma' ? 'ma' : 'ba' }; }

const uLi = a => '<ul class="ticks">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const uDe = t => '<span class="de" dir="ltr">'+t+'</span>';
const uNote = (kind,html) => '<div class="note '+kind+'" style="margin-top:12px">'+ic(kind==='warn'?'alert':'info',16)+'<div>'+html+'</div></div>';
const uLinks = a => '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+a.map((x,i)=>abrBtn(x[0],x[1],i===0)).join('')+'</div>';
const uSub = t => '<h3 class="usub">'+t+'</h3>';

const UNI_STEPS = [
 { t:'اختر التخصص والجامعة', body(o){ return '<p>ابدأ من التخصص الذي يناسبك، ثم ابحث عن الجامعات التي تقدّمه. انتبه لثلاثة أشياء قبل أن تقرر:</p>'+
    uLi(['<b>نوع الجامعة:</b> جامعة ('+uDe('Universität')+') دراستها أكثر نظرية وبحثية، وجامعة علوم تطبيقية ('+uDe('Hochschule / FH')+') دراستها أقرب للتطبيق وسوق العمل.',
         '<b>لغة الدراسة:</b> ألمانية أو إنجليزية. هذا يحدّد شهادة اللغة التي تحتاجها (الخطوة 3).',
         '<b>حكومية أم خاصة:</b> الجامعات الحكومية في الغالب بلا رسوم دراسية. الخاصة غالية، وتأكد أنها معترف بها من الدولة ('+uDe('staatlich anerkannt')+').'])+
    uLinks([[UL.daadProg,'البحث عن تخصص — DAAD'],[UL.daadIntl,'برامج باللغة الإنجليزية — DAAD']])+
    '<div class="row" style="margin-top:8px"><button class="btn ghost sm" onclick="go(\'studium\')">'+ic('search',14)+' ابحث عن دراسة جامعية في الموقع</button></div>'; } },

 { t:'هل شهادتك تكفي للقبول؟', body(o){
    let h = o.lvl==='ba'
      ? '<p>للبكالوريوس تحتاج شهادة تسمح لك بالدراسة في ألمانيا ('+uDe('Hochschulzugangsberechtigung')+'). حسب شهادتك وبلدك يكون الطريق واحدًا من اثنين:</p>'+
        uLi(['<b>قبول مباشر:</b> تتقدّم للجامعة مباشرة.',
             '<b>سنة تحضيرية ('+uDe('Studienkolleg')+'):</b> سنة دراسية تنتهي بامتحان ('+uDe('Feststellungsprüfung')+')، وبعدها تتقدّم للجامعة. للدخول إليها يوجد عادة امتحان قبول، والتخصص الذي تختاره بعدها مرتبط بنوع الكولج.'])+
        (o.syr ? uNote('info','<b>الشهادة الثانوية السورية:</b> القرار يعتمد على الفرع (علمي / أدبي) وعلى المعدل والتخصص الذي تريده. في بعض الحالات يكون القبول مباشرًا وفي حالات أخرى عبر '+uDe('Studienkolleg')+'. تحقّق من وضع شهادتك في قاعدة بيانات القبول لدى DAAD أو في uni-assist قبل التقديم.') : '')
      : '<p>للماستر تحتاج شهادة بكالوريوس معترفًا بها، وغالبًا في تخصص قريب من الماستر الذي تريده. كل برنامج يحدّد شروطه بنفسه (المواد التي درستها، المعدل، أحيانًا خبرة عملية).</p>'+
        uLi(['تحقّق أن جامعتك وشهادتك معترف بهما في ANABIN.','اقرأ شروط كل برنامج على حدة — الشروط تختلف من جامعة لأخرى.','بعض الجامعات تطلب تقييمًا مسبقًا لشهادتك عبر uni-assist ('+uDe('VPD')+').']);
    return h + uLinks(o.lvl==='ba'
      ? [[UL.zul,'قاعدة بيانات القبول — DAAD'],[UL.uaCheck,'افحص شهادتك — uni-assist'],[UL.kolleg,'ما هو Studienkolleg؟']]
      : [[L_ANABIN,'افتح ANABIN'],[UL.ua,'uni-assist']]); } },

 { t:'اللغة', body(o){ return '<p>شهادة اللغة شرط للقبول وللتأشيرة معًا. المستوى المطلوب يحدّده قرار القبول من الجامعة.</p>'+
    '<table class="dtable" style="margin-top:8px"><tbody>'+
      '<tr><td>الدراسة بالألمانية</td><td>غالبًا مستوى C1 عبر امتحان معترف به للجامعات، مثل '+uDe('DSH-2')+' أو '+uDe('TestDaF')+' أو '+uDe('telc C1 Hochschule')+' أو '+uDe('Goethe C1')+'.</td></tr>'+
      (o.lvl==='ba'?'<tr><td>Studienkolleg</td><td>يطلب عادة مستوى أقل للدخول (غالبًا B1 أو B2) — تحقّق من شروط الكولج نفسه.</td></tr>':'')+
      '<tr><td>الدراسة بالإنجليزية</td><td>'+uDe('IELTS')+' أو '+uDe('TOEFL')+' بالدرجة التي يطلبها البرنامج.</td></tr>'+
    '</tbody></table>'+
    '<p class="small muted" style="margin-top:8px">السفارة تقبل شهادات من: Goethe-Institut، telc، ÖSD، TestDaF، ECL، DSH، وللإنجليزية IELTS و TOEFL.</p>'+
    uNote('info','حتى لو كانت دراستك بالإنجليزية: تعلّم الألمانية. ستحتاجها للعمل الطلابي، وللسكن، وللحصول على عمل بعد التخرج.')+
    '<div class="row" style="margin-top:8px"><button class="btn ghost sm" onclick="go(\'language\')">'+ic('lang',14)+' تعلّم اللغة</button></div>'; } },

 { t:'التمويل والتكاليف', body(o){ return '<p>للحصول على التأشيرة يجب أن تثبت أنك تستطيع تغطية معيشتك. الطريقة الأشهر هي الحساب المغلق ('+uDe('Sperrkonto')+').</p>'+
    '<div class="unumbox"><div><b dir="ltr">11.904 €</b><span>للسنة الأولى في الحساب المغلق</span></div><div><b dir="ltr">992 €</b><span>تستطيع سحبها كل شهر</span></div></div>'+
    '<p class="small muted">المبالغ حسب ورقة شروط السفارة الألمانية في بيروت (يناير 2026). المبلغ يتغيّر، فتحقّق منه عند سفارتك قبل التحويل.</p>'+
    uSub('بدائل الحساب المغلق')+
    uLi(['تعهّد مالي رسمي ('+uDe('Verpflichtungserklärung')+') من شخص مقيم في ألمانيا يستطيع إثبات دخله.',
         'منحة من جهة ألمانية عامة لا تقل عن 992 € شهريًا.'])+
    uSub('ماذا ستدفع؟')+
    uLi(['<b>الرسوم الدراسية:</b> معظم الجامعات الحكومية بلا رسوم دراسية. استثناءات: ولاية '+uDe('Baden-Württemberg')+' تأخذ من الطلاب من خارج الاتحاد الأوروبي 1.500 € في الفصل، وبعض الجامعات مثل '+uDe('TUM')+' في ميونخ لها رسوم خاصة.',
         '<b>رسوم الفصل ('+uDe('Semesterbeitrag')+'):</b> يدفعها كل الطلاب كل فصل، وغالبًا تشمل تذكرة المواصلات.',
         '<b>التأمين الصحي:</b> تأمين الطلاب الحكومي حتى عمر 30 سنة، وبعدها تأمين خاص.',
         '<b>السكن:</b> أكبر مصروف شهري. سجّل في سكن الطلاب ('+uDe('Studierendenwerk')+') باكرًا لأن قوائم الانتظار طويلة.']); } },

 { t:'المنح والدعم المالي', body(o){ return '<p>إذا ما معك مصاري كافية، هذه الطرق الحقيقية المتاحة للطلاب الدوليين:</p>'+
    '<div class="ufund">'+
      '<div><b>منح DAAD</b><p>قاعدة بيانات فيها منح حسب بلدك وتخصصك ومستواك. أغلب منح الماستر تحتاج خبرة أو تفوقًا، والتقديم قبل السفر بوقت طويل.</p>'+abrBtn(UL.stipDb,'قاعدة بيانات المنح',true)+'</div>'+
      '<div><b>'+uDe('Deutschlandstipendium')+'</b><p>300 € شهريًا، مفتوحة لكل الجنسيات. تتقدّم لها عن طريق جامعتك بعد التسجيل فيها.</p>'+abrBtn(UL.dstip,'الموقع الرسمي')+'</div>'+
      '<div><b>مؤسسات المنح الألمانية</b><p>مثل المؤسسات السياسية والدينية ('+uDe('Begabtenförderungswerke')+'). بعضها يقبل طلابًا دوليين مسجّلين في جامعة ألمانية.</p></div>'+
      '<div><b>منح مكتب الجامعة الدولي</b><p>منح صغيرة أو مساعدات للطلاب الدوليين المسجّلين، اسأل مكتب الشؤون الدولية ('+uDe('International Office')+') في جامعتك.</p></div>'+
    '</div>'+
    uNote('warn','<b>بافوغ ('+uDe('BAföG')+'):</b> في الغالب <b>لا</b> يحصل عليه من جاء بتأشيرة دراسة. هو مخصّص لأوضاع إقامة معيّنة فقط (مثل الإقامة الدائمة أو بعض إقامات لمّ الشمل). لا تبنِ خطتك المالية عليه.')+
    uSub('العمل أثناء الدراسة')+
    uLi(['تأشيرة الدراسة تسمح لك بالعمل حتى 140 يوم عمل في السنة.','العمل الطلابي داخل الجامعة (مثل مساعد طلابي '+uDe('HiWi')+') لا يُحسب من هذه الأيام.','العمل يساعدك في المصروف، لكنه لا يُغني عن إثبات التمويل للتأشيرة.'])+
    '<div class="row" style="margin-top:10px; flex-wrap:wrap"><button class="btn sm" onclick="go(\'grants\')">'+ic('award',14)+' المنح وتجهيز ملف المنحة</button>'+abrBtn(UL.p16b,'نص المادة § 16b')+abrBtn(UL.bafog8,'§ 8 BAföG')+'</div>'; } },

 { t:'قدّم على الجامعة', body(o){ return '<p>تقدّم على أكثر من جامعة لتزيد فرصك. التقديم يكون بطريقتين حسب الجامعة:</p>'+
    uLi(['عن طريق <b>uni-assist</b> (كثير من الجامعات تستخدمه، وله رسوم لكل طلب).','أو مباشرة عن طريق بوابة الجامعة على الإنترنت.'])+
    uSub('المواعيد')+
    '<p>لكل برنامج موعد خاص. كثير من الجامعات تغلق التقديم للفصل الشتوي في 15 يوليو وللصيفي في 15 يناير، وبعضها أبكر بكثير للطلاب الدوليين. ابدأ قبل سنة تقريبًا.</p>'+
    uSub('ملف التقديم')+
    uLi([(o.lvl==='ba'?ufT('الشهادة الثانوية وكشف العلامات','Schulzeugnis mit Noten','School certificate with grades'):ufT('شهادة البكالوريوس وكشف العلامات','Bachelor-Zeugnis mit Noten','Bachelor certificate with grades'))+ufT('، مع ترجمة محلّفة. صور PDF تكفي في uni-assist، وبعض الجامعات تطلب نسخًا مصدّقة.',', mit beglaubigter Übersetzung. Bei uni-assist reichen PDF-Scans, manche Hochschulen wollen beglaubigte Kopien.',', with a certified translation. uni-assist accepts PDF scans, some universities want certified copies.'),'شهادة اللغة.','سيرة ذاتية بالألمانية أو الإنجليزية.','رسالة تحفيزية ('+uDe('Motivationsschreiben')+') إذا طلبها البرنامج.','صورة جواز السفر.'])+
    (o.syr ? uNote('warn','<b>الأوراق السورية:</b> الوثائق السورية تحتاج تصديقًا (العدلية والخارجية حسب نوع الوثيقة). تصديق السفارة الألمانية للوثائق السورية يتم حاليًا في <b>بيروت</b> عن طريق '+uDe('VFS Global')+'، ويمكن تسليمها يوم موعد التأشيرة بدون موعد إضافي. الوثائق السورية الجديدة تصدر بصلاحية 3 أشهر، فانتبه للتوقيت.') : '')+
    '<div class="row" style="margin-top:10px; flex-wrap:wrap">'+abrBtn(UL.ua,'uni-assist',true)+'<button class="btn soft sm" onclick="go(\'uniFile\')">'+ic('doc',14)+' '+ufT('جهّز ملف الجامعة','Uni-Bewerbung vorbereiten','Prepare your application')+'</button>'+(o.syr?abrBtn(UL.vfsLeg,'تصديق الوثائق — VFS'):'')+'</div>'; } },

 { t:'التأشيرة', body(o){
    let h = '<p>حسب ما حصلت عليه من الجامعة:</p>'+
    '<table class="dtable" style="margin-top:8px"><tbody>'+
      '<tr><td>معك قبول نهائي (أو قبول في Studienkolleg)</td><td>تأشيرة الدراسة '+uDe('§ 16b AufenthG')+'.</td></tr>'+
      '<tr><td>ما زلت تنتظر القبول أو عندك دعوة لامتحان قبول</td><td>تأشيرة التقديم على الدراسة ('+uDe('Studienbewerbung, § 17 AufenthG')+') — حتى 9 أشهر، ويجب أن يتوفر لك 1.091 € شهريًا.</td></tr>'+
    '</tbody></table>'+
    uSub('الأوراق الأساسية')+
    uLi(['جواز سفر ساري وموقّع، فيه صفحتان فارغتان على الأقل.','صورة بيومترية 35×45 مم.','قرار القبول (يظهر فيه لغة الدراسة والمستوى المطلوب).','شهادة اللغة.','إثبات التمويل (حساب مغلق أو تعهّد مالي أو منحة).','الشهادة الثانوية أو الجامعية مع الترجمة.','رسالة تحفيزية وسيرة ذاتية.','تأمين صحي للسفر حتى التسجيل في الجامعة (تغطية 30.000 € على الأقل) — تقدّمه عندما تطلبه السفارة.']);
    if(o.syr){
      h += uSub('للمقيمين في سوريا')+
      uLi(['منذ 1 يونيو 2026 لا تُقدَّم طلبات التأشيرة الطويلة في دمشق. المقيمون في سوريا يقدّمون في <b>بيروت</b> أو <b>عمّان</b> أو <b>أربيل</b>.',
           'للتقديم في بيروت: الطلب عبر بوابة التأشيرات الإلكترونية ('+uDe('Auslandsportal')+'). إذا لم تجد «سوريا» كبلد إقامة اختر «لبنان» ثم «Beirut (syrische Antragstellende)».',
           'بعد فحص اكتمال الملف يصلك موعد في بيروت للبصمة والمقابلة. رسوم التأشيرة 75 € تُدفع نقدًا بالدولار يوم الموعد.',
           'مدة المعالجة حتى 8 أسابيع تقريبًا بعد الموعد، وقد يطول انتظار الموعد عدة أشهر.',
           'دخول لبنان قرار الأمن العام اللبناني وحده، وتوجد رسوم دخول. اطبع تأكيد الموعد وخذه معك.'])+
      uNote('info','إذا كنت تعيش في بلد غير سوريا منذ 6 أشهر على الأقل ومعك إقامة سارية فيه، تقدّم في السفارة الألمانية في ذلك البلد.')+
      uLinks([[UL.beirutSyr,'صفحة السوريين — سفارة بيروت'],[UL.beirutMb,'ورقة شروط تأشيرة الدراسة (PDF)'],[UL.portalStudy,'التقديم الإلكتروني — دراسة']]);
    } else {
      h += uSub('أين تقدّم؟')+
      uLi(['في السفارة أو القنصلية الألمانية المسؤولة عن بلد إقامتك.','كثير من السفارات تستقبل طلبات الدراسة إلكترونيًا عبر '+uDe('Auslandsportal')+'.','احجز باكرًا: انتظار المواعيد قد يطول عدة أشهر في بعض البلدان.'])+
      uLinks([[UL.portalStudy,'التقديم الإلكتروني — دراسة'],[L_AA.study,'شرح رسمي — Auswärtiges Amt'],[L_AA.missions,'السفارات الألمانية']]);
    }
    return h + '<div class="row" style="margin-top:8px; flex-wrap:wrap">'+abrBtn(UL.p16b,'§ 16b')+abrBtn(UL.p17,'§ 17')+'</div>'; } },

 { t:'بعد الوصول', body(o){ return '<p>أول أسابيع في ألمانيا، بهذا الترتيب تقريبًا:</p>'+
    '<ol class="usteps">'+
      '<li><b>سجّل عنوانك</b> ('+uDe('Anmeldung')+') خلال أسبوعين من السكن.</li>'+
      '<li><b>التأمين الصحي للطلاب</b> — تحتاجه للتسجيل في الجامعة.</li>'+
      '<li><b>سجّل في الجامعة</b> ('+uDe('Immatrikulation')+') وادفع رسوم الفصل.</li>'+
      '<li><b>افتح حسابًا بنكيًا</b> وفعّل تحويل المبلغ الشهري من الحساب المغلق.</li>'+
      '<li><b>دائرة الأجانب</b> ('+uDe('Ausländerbehörde')+'): اطلب الإقامة قبل انتهاء التأشيرة.</li>'+
    '</ol>'+
    '<div class="row" style="margin-top:10px"><button class="btn soft sm" onclick="go(\'arrival\')">'+ic('home',14)+' دليل بعد الوصول</button></div>'; } }
];

const UNI_WATCH = [
  'لا تدفع لوسيط يَعِد «بقبول مضمون» أو «تأشيرة مضمونة». القبول من الجامعة والتأشيرة من السفارة فقط.',
  'تأكد أن الجامعة الخاصة معترف بها من الدولة قبل أن تدفع أي رسوم.',
  'الترجمة يجب أن تكون من مترجم محلّف. الترجمة العادية بدون ختم المترجم المحلّف لا تُقبل.',
  'لا تفوّت المواعيد: موعد الجامعة، وموعد السفارة، وصلاحية الوثائق.',
  'اختر مزوّد الحساب المغلق بعناية واقرأ الرسوم. السفارة لا توصي بمزوّد معيّن.',
  'لا تُدخل معلومات غير صحيحة في الطلب — هذا قد يمنعك من التأشيرة لاحقًا.'
];

SCREENS.abroadUni = function(){
  const o = uniOpt();
  let h = pageHead('طريقك للدراسة في ألمانيا','8 خطوات بالترتيب للدراسة الجامعية. اضغط على أي خطوة لتظهر معلوماتها.','Weg zum Studium in Deutschland');
  h += '<div class="wrap"><div class="flowtop">'+flowBackBtn('goalBack()')+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  const seg = (k,v,lbl,on) => '<button class="useg'+(on?' on':'')+'" aria-pressed="'+on+'" onclick="uniPathSet(\''+k+'\','+JSON.stringify(v).replace(/"/g,'&quot;')+')">'+lbl+'</button>';
  h += '<div class="uopts">'+
    '<div><span class="small muted">وين عايش؟</span><div class="usegs">'+seg('syr',true,'في سوريا',o.syr)+seg('syr',false,'في بلد آخر',!o.syr)+'</div></div>'+
    '<div><span class="small muted">شو بدك تدرس؟</span><div class="usegs">'+seg('lvl','ba','بكالوريوس',o.lvl==='ba')+seg('lvl','ma','ماستر',o.lvl==='ma')+'</div></div>'+
  '</div>';
  h += '<div class="arrline abrline" role="tablist">'+UNI_STEPS.map((s,i)=>'<button class="arrnode'+(UNISEL===i?' on':'')+(i<UNISEL?' pass':'')+'" role="tab" aria-selected="'+(UNISEL===i)+'" onclick="uniPick('+i+')"><span class="arrdot">'+(i+1)+'</span><span class="arrlbl">'+esc(s.t)+'</span></button>').join('')+'</div>';
  if(UNISEL<0){
    h += '<div class="note info">'+ic('info',18)+'<div>ابدأ بالخطوة 1 وتابع بالترتيب. اختر فوق إذا كنت في سوريا أو في بلد آخر، وبكالوريوس أو ماستر — المعلومات تتغيّر حسب اختيارك.</div></div>';
  } else {
    const s = UNI_STEPS[UNISEL];
    h += '<div class="card pad-lg arrdetail unidetail"><h2 style="margin-bottom:8px">'+(UNISEL+1)+'. '+esc(s.t)+'</h2>'+s.body(o)+
      '<div class="row" style="justify-content:space-between; margin-top:18px">'+(UNISEL>0?'<button class="btn ghost sm" onclick="uniPick('+(UNISEL-1)+')">→ السابقة</button>':'<span></span>')+(UNISEL<UNI_STEPS.length-1?'<button class="btn soft sm" onclick="uniPick('+(UNISEL+1)+')">التالية ←</button>':'')+'</div></div>';
  }
  h += '<details class="acc"><summary>انتبه: أخطاء شائعة</summary><div class="body">'+uLi(UNI_WATCH)+'</div></details>';
  h += '<details class="acc"><summary>بعد التخرج: العمل والإقامة</summary><div class="body">'+abrAfter()+'</div></details>';
  h += '<p class="small muted">المعلومات من مصادر رسمية (السفارة الألمانية، القانون، DAAD) وتتغيّر — تحقّق دائمًا من المصدر الرسمي. هذه المنصة لا تقدّم استشارة قانونية ولا استشارة هجرة.</p>';
  return h + '</div>';
};

/* outside + goal «دراسة جامعية»: «طريقك إلى ألمانيا» opens the university path */
(function(){
  const _flow = SCREENS.flow;
  SCREENS.flow = function(g){
    let h = _flow.apply(this, arguments);
    const goal = g || (S.flow||{}).goal;
    if(goal==='study' && flowLoc()==='out'){
      h = h.replace("flowOpen('abroad')","flowOpen('abroadUni')").replace('8 خطوات من القرار إلى الوصول','8 خطوات للدراسة الجامعية: القبول، المال، المنح، التأشيرة')
           .replace("flowOpen('@papers')","flowOpen('@uniVisa')");
    }
    return h;
  };
  const _fo = flowOpen;
  flowOpen = function(id){ if(id==='@uniVisa'){ UNISEL = 6; go('abroadUni'); return; } return _fo(id); };
})();
