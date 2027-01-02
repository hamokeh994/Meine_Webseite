/* ===== p48 · "طريقك إلى ألمانيا" box, visa types, papers checklist, Ausbildung-visa conditions, after-graduation, residence & papers hub, handbook ===== */
/* Legal references were read on gesetze-im-internet.de (AufenthG, BeschV, BMG) on 2026-11-10; official links were opened and returned HTTP 200.
   make-it-in-germany.com is protected by a bot check, so its links are shown as official references but could not be machine-verified. */
const ABR_DATE = '10.11.2026';
const L_AUFG = n => 'https://www.gesetze-im-internet.de/aufenthg_2004/__'+n+'.html';
const L_AA = { visa:'https://www.auswaertiges-amt.de/de/service/visa-und-aufenthalt', feg:'https://www.auswaertiges-amt.de/de/service/visa-und-aufenthalt/nationale-visa/feg',
  study:'https://www.auswaertiges-amt.de/de/service/visa-und-aufenthalt/schulbesuch-studium-sprachkurs-in-deutschland-2230586',
  missions:'https://www.auswaertiges-amt.de/de/aamt/auslandsvertretungen-node', portal:'https://digital.diplo.de/visa', national:'https://www.auswaertiges-amt.de/de/service/visa-und-aufenthalt/nationale-visa' };
const L_MIG = 'https://www.make-it-in-germany.com/de/', L_ANABIN = 'https://anabin.kmk.org/anabin.html', L_ANERK = 'https://www.anerkennung-in-deutschland.de/html/de/index.php';
function abrBtn(u,t,primary){ return '<a class="btn'+(primary?'':' soft')+' sm" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+t+' '+ic('ext',12)+'</a>'; }

/* ---------------- Visa types ---------------- */
const VISAS = [
 { id:'v16a', ar:'تأشيرة التدريب المهني', de:'Visum zur Berufsausbildung (§ 16a AufenthG)', icon:'cap',
   who:'لمن حصل على عقد تدريب مهني (Ausbildung) أو قبول رسمي من شركة أو مؤسسة تعليمية في ألمانيا.',
   cond:['عقد تدريب أو قبول رسمي','إثبات اللغة (عمومًا B1، وتختلف حسب التدريب والجهة والسفارة)','إثبات تأمين المعيشة (انظر جدول المبالغ في قسم الشروط)','موافقة وكالة العمل الاتحادية (BA) عند لزومها — إجراء داخلي بين الجهات'],
   docs:['جواز سفر ساري','عقد التدريب أو القبول','شهادات مترجمة ومصدّقة','شهادة اللغة','إثبات تمويل المعيشة','تأمين صحي'],
   allows:['التدريب طوال مدة العقد','حضور كورس لغة تحضيري للتدريب (نص المادة يشمله)','عمل جانبي ضمن الحدود القانونية — تحقق من الحد الحالي'],
   law:L_AUFG('16a'), page:L_AA.study },
 { id:'v17a', ar:'تأشيرة البحث عن مكان تدريب مهني', de:'Visum zur Suche eines Ausbildungsplatzes (§ 17 Abs. 1 AufenthG)', icon:'search',
   who:'لمن لا يملك عقد تدريب بعد ويريد القدوم للبحث بنفسه — لحالات محددة فقط.',
   cond:['عمر أقل من 35 سنة','شهادة مدرسية تؤهل للجامعة أو شهادة مدرسة ألمانية بالخارج','معرفة كافية بالألمانية','تأمين المعيشة طوال فترة البحث'],
   docs:['جواز سفر','الشهادة المدرسية مترجمة ومصدّقة','شهادة لغة','إثبات تمويل (مثل الحساب المغلق)','تأمين صحي'],
   allows:['البحث عن مكان تدريب حتى 9 أشهر','عمل بحد أقصى 20 ساعة أسبوعيًا وتجربة عمل لا تتجاوز أسبوعين','لا يُعاد منحها إلا بعد غياب عن ألمانيا بمثل مدة الإقامة السابقة'],
   law:L_AUFG('17'), page:L_AA.study },
 { id:'v18a', ar:'تأشيرة العمل للعمال المهرة (حملة تدريب مهني)', de:'Visum für Fachkräfte mit Berufsausbildung (§ 18a AufenthG)', icon:'bolt',
   who:'لمن لديه مؤهل مهني معترف به أو معادَل ووجد عقد عمل في ألمانيا.',
   cond:['مؤهل مهني معترف به أو معادَل (Anerkennung / Gleichwertigkeit)','عقد عمل أو عرض عمل','موافقة BA عند لزومها'],
   docs:['جواز سفر','شهادات مهنية مترجمة ومصدّقة','نتيجة الاعتراف أو المعادلة','عقد أو عرض العمل','شهادة اللغة إن لزمت','تأمين صحي'],
   allows:['ممارسة عمل مؤهل لدى صاحب العمل بحسب نص المادة (أي عمل مؤهل لا تقتصر على تخصصك الحرفي)','يمكن بعد مدة الانتقال إلى الإقامة الدائمة للفنيين المهرة بشروطها (§ 18c)'],
   law:L_AUFG('18a'), page:L_AA.feg },
 { id:'v18g', ar:'البطاقة الزرقاء الأوروبية', de:'Blaue Karte EU (§ 18g AufenthG)', icon:'award',
   who:'لحملة شهادة جامعية معترف بها أو معادَلة، مع عقد عمل مناسب للمؤهل براتب لا يقل عن الحد المقرر.',
   cond:['شهادة جامعية معترف بها (تحقق عبر ANABIN)','عقد عمل يناسب مؤهلك','راتب لا يقل عن نسبة من الحد الأقصى لاشتراكات التقاعد — الحد يتغير كل سنة، تحقق منه رسميًا (نص المادة: 50٪، وبعض الحالات 45.3٪)'],
   docs:['جواز سفر','الشهادة الجامعية مترجمة ومصدّقة','تقييم الشهادة (ANABIN أو ZAB)','عقد العمل مع بيان الراتب','تأمين صحي'],
   allows:['العمل لدى صاحب العمل بحسب المؤهل','حقوق أوسع في الانتقال والإقامة الدائمة بشروط (§ 18c Abs. 2)'],
   law:L_AUFG('18g'), page:L_AA.feg },
 { id:'v16b', ar:'تأشيرة الدراسة الجامعية', de:'Visum zu Studienzwecken (§ 16b AufenthG)', icon:'cap',
   who:'لمن قُبل في جامعة ألمانية أو في سنة تحضيرية (Studienkolleg).',
   cond:['قبول جامعي (Zulassung) أو قبول في Studienkolleg','لغة مناسبة لبرنامج الدراسة','إثبات تمويل (غالبًا حساب مغلق Sperrkonto)','تأمين صحي'],
   docs:['جواز سفر','خطاب القبول','شهادة الثانوية مترجمة ومصدّقة','شهادة اللغة','إثبات التمويل','تأمين صحي'],
   allows:['الدراسة طوال مدة البرنامج','عمل جانبي محدود (بحدّ أقصى من الأيام سنويًا) — تحقق من الحد الحالي','بعد التخرج يمكن طلب إقامة بحث عن عمل (§ 20) بشروطها'],
   law:L_AUFG('16b'), page:L_AA.study },
 { id:'v20', ar:'البحث عن عمل بعد دراسة أو تدريب في ألمانيا', de:'Arbeitsplatzsuche im Anschluss an Aufenthalte im Bundesgebiet (§ 20 AufenthG)', icon:'compass',
   who:'ليست تأشيرة للقادمين من الخارج مباشرة: تخص من أنهى دراسة أو تدريبًا مهنيًا (أو إجراء اعتراف) داخل ألمانيا. للقادمين من الخارج للبحث عن عمل المسار الحالي هو Chancenkarte (البطاقة التالية).',
   cond:['إتمام دراسة أو تدريب مهني مؤهل أو إجراء اعتراف في ألمانيا','تأمين المعيشة خلال البحث'],
   docs:['شهادة الإتمام','إثبات تمويل المعيشة','تأمين صحي','طلب لدى دائرة الأجانب قبل انتهاء الإقامة الحالية'],
   allows:['البحث عن عمل مناسب للمؤهل مدة تصل إلى 18 شهرًا (حالات الدراسة والتدريب والاعتراف)','حالات مساعدي الرعاية الصحية: حتى 12 شهرًا ويمكن تمديدها مرة واحدة 6 أشهر'],
   law:L_AUFG('20'), page:L_AA.feg },
 { id:'v16d', ar:'إقامة الاعتراف بالمؤهلات المهنية', de:'Aufenthaltserlaubnis zur Anerkennung ausländischer Berufsqualifikationen (§ 16d AufenthG)', icon:'shield',
   who:'لمن قررت الجهة المختصة بالاعتراف أنه يحتاج إلى دورة أو اختبار أو فترة تكميلية لتعادل مؤهله.',
   cond:['قرار من الجهة المختصة بوجود إجراء تعويضي (دورة، اختبار، تأهيل)','لغة ألمانية كافية للإجراء','موافقة BA عندما يكون الإجراء داخل شركة'],
   docs:['جواز سفر','قرار جهة الاعتراف','عقد/قبول في الإجراء','شهادة اللغة','إثبات تمويل','تأمين صحي'],
   allows:['إتمام الإجراء التأهيلي والامتحانات المرتبطة به','العمل الجانبي: يختلف بحسب الحالة — تحقق من دائرة الأجانب'],
   law:L_AUFG('16d'), page:L_AA.feg },
 { id:'v20a', ar:'بطاقة الفرص', de:'Chancenkarte (§ 20a AufenthG)', icon:'globe',
   who:'لمن يريد القدوم للبحث عن عمل أو إجراءات الاعتراف: إما أن يكون «Fachkraft» أو يحصل على نقاط كافية بحسب الجدول الرسمي.',
   cond:['مؤهل معترف به في بلده (مهني ≥ سنتين أو جامعي) أو Fachkraft','لغة: ألمانية بسيطة على الأقل أو إنجليزية B2','نقاط كافية بحسب الجدول (لغة، خبرة، عمر، صلة بألمانيا)','تأمين المعيشة طوال الفترة'],
   docs:['جواز سفر','شهادات مترجمة ومصدّقة وتقييمها','شهادة اللغة','إثبات النقاط','إثبات تمويل المعيشة','تأمين صحي'],
   allows:['البحث عن عمل أو إجراءات اعتراف','عمل جانبي بمعدل 20 ساعة أسبوعيًا على الأكثر + تجربة عمل لا تزيد عن أسبوعين لكل مرة'],
   law:L_AUFG('20a'), page:L_AA.feg }
];
let VISAF = null;
SCREENS.visa = function(){
  let h = pageHead('أنواع التأشيرات الألمانية','اختيار النوع يعتمد على وضعك وشروطك — ليست كل الأنواع مناسبة لكل شخص.','Visa-Arten');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note warn">'+ic('alert',18)+'<div><b>مهم:</b> لا تُعرض هذه الأنواع على أنها مناسبة للجميع. الشروط والمبالغ والمدد تتغير، والقرار النهائي للسفارة ودائرة الأجانب. المنصة لا تقدّم استشارة قانونية أو استشارة هجرة. مرجع النصوص: قانون الإقامة <span class="de">AufenthG</span> على gesetze-im-internet.de.</div></div>';
  h += '<div class="chiprow"><button class="chip'+(!VISAF?' on':'')+'" onclick="VISAF=null;rerender()">الكل ('+VISAS.length+')</button>'+
    VISAS.map(v=>'<button class="chip'+(VISAF===v.id?' on':'')+'" onclick="VISAF=\''+v.id+'\';rerender()">'+esc(v.ar)+'</button>').join('')+'</div>';
  h += '<div class="stack-lg">'+VISAS.filter(v=>!VISAF||v.id===VISAF).map(v=>
    '<article class="entity visacard"><div class="body"><div class="bftop"><span class="tag unik de" dir="ltr">'+ic(v.icon,13)+' '+esc(v.de.match(/§[^)]*/)?v.de.match(/§[^)]*/)[0]:'')+'</span></div>'+
    '<h3 style="margin-top:8px">'+esc(v.ar)+'</h3><p class="de bfde">'+esc(v.de)+'</p>'+
    '<table class="dtable" style="margin-top:12px"><tbody>'+
      '<tr><td>لمن تناسب؟</td><td>'+esc(v.who)+'</td></tr>'+
      '<tr><td>أهم الشروط</td><td><ul class="ticks">'+v.cond.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
      '<tr><td>المستندات الأساسية</td><td><ul class="ticks">'+v.docs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
      '<tr><td>ما الذي تسمح به؟</td><td><ul class="ticks">'+v.allows.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></td></tr>'+
    '</tbody></table>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+abrBtn(v.law,'نص المادة الرسمي',true)+abrBtn(v.page,'شرح رسمي — Auswärtiges Amt')+
      abrBtn(L_AA.missions,'السفارات والقنصليات الألمانية')+abrBtn(L_AA.portal,'طلب التأشيرة — Auslandsportal')+'</div></div></article>').join('')+'</div>';
  h += '<div class="srcline">'+ic('info',12)+'<span>المصادر: Auswärtiges Amt · gesetze-im-internet.de · آخر تحقق: '+ABR_DATE+'</span></div>';
  return h + '</div>';
};

/* ---------------- arrival (step 8) ---------------- */
const ARRIVE = [
 ['إيجاد السكن','home','ابدأ بالسكن لأن عقد الإيجار أو تأكيد السكن يلزمك لتسجيل العنوان. فكّر بسكن مشترك (WG) أو سكن المتدربين.', [['دليل السكن والـWG في المنصة','#wohnen']]],
 ['تسجيل عنوان السكن (Anmeldung)','list','خلال أسبوعين من الانتقال إلى السكن (القانون: § 17 BMG). تحتاج جواز السفر وتأكيد المؤجر (Wohnungsgeberbestätigung). تحصل على شهادة تسجيل تلزمك لبقية الخطوات.', [['نص § 17 قانون التسجيل (BMG)','https://www.gesetze-im-internet.de/bmg/__17.html'],['بوابة الإدارة الألمانية — Verwaltungsportal','https://verwaltung.bund.de/portal/'],['الهاتف الموحّد للإدارات 115','https://www.115.de/']]],
 ['فتح حساب بنكي','mailic','تحتاج عادةً جواز السفر وشهادة التسجيل. قد يحق لك «حساب أساسي» (Basiskonto) بحسب القانون.', [['شرح Basiskonto — BaFin','https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/konten-zahlungen/konten/basiskonto/basiskonto_node.html']]],
 ['التأمين الصحي','shield','التأمين الصحي إلزامي في ألمانيا (§ 5 SGB V للمشمولين بالتأمين القانوني). غالبًا يسجّلك صاحب العمل أو جهة التدريب، وإلا اختر صندوقًا.', [['§ 5 SGB V — نص المادة','https://www.gesetze-im-internet.de/sgb_5/__5.html'],['GKV-Spitzenverband (صناديق التأمين القانونية)','https://www.gkv-spitzenverband.de/']]],
 ['الرقم الضريبي (Steuer-ID)','award','يصلك بالبريد بعد تسجيل العنوان، ويطلبه صاحب العمل. إن لم يصل بعد أسابيع راجع الجهة المختصة.', [['Steuer-ID — المكتب الاتحادي للضرائب (BZSt)','https://www.bzst.de/DE/Privatpersonen/SteuerlicheIdentifikationsnummer/steuerlicheidentifikationsnummer_node.html']]],
 ['دائرة الأجانب (Ausländerbehörde)','compass','إن كنت قادمًا بتأشيرة وطنية فعليك غالبًا استبدالها بتصريح إقامة (Aufenthaltstitel) لدى دائرة الأجانب المحلية — احجز موعدًا مبكرًا وخذ المستندات المطلوبة.', [['نص § 81 AufenthG (الطلب والمواعيد)','https://www.gesetze-im-internet.de/aufenthg_2004/__81.html'],['البحث عن الجهة المحلية — BAMF-NAvI','https://bamf-navi.bamf.de/de/'],['أنواع الإقامة في المنصة','#permits']]]
];
SCREENS.arrival = function(){
  let h = pageHead('بعد الوصول إلى ألمانيا — التسجيل','ترتيب عملي لأمورك الأساسية في أول أسابيع، مع المصادر الرسمية.','Ankommen');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note info">'+ic('info',18)+'<div>الترتيب المقترح: سكن ← تسجيل العنوان ← بنك ← تأمين صحي ← رقم ضريبي ← دائرة الأجانب. المواعيد والإجراءات تختلف من مدينة لأخرى؛ المرجع النهائي البلدية ودائرة الأجانب.</div></div>';
  h += '<div class="steps">'+ARRIVE.map((a,i)=>'<div class="step"><span class="dot">'+(i+1)+'</span><div style="min-width:0"><h4>'+ic(a[1],16)+' '+esc(a[0])+'</h4><p class="small" style="margin-top:4px; line-height:1.9">'+esc(a[2])+'</p>'+
    '<div class="row" style="margin-top:8px; flex-wrap:wrap">'+a[3].map(l=>l[1][0]==='#'?'<button class="btn soft sm" onclick="go(\''+l[1].slice(1)+'\')">'+esc(l[0])+'</button>':abrBtn(l[1],esc(l[0]))).join('')+'</div></div></div>').join('')+'</div>';
  h += '<div class="srcline">'+ic('info',12)+'<span>آخر تحقق من الروابط: '+ABR_DATE+'</span></div></div>';
  return h;
};

/* ---------------- papers checklist (shared keys with the old list so progress still works) ---------------- */
const PCL = [
 ['anabin','التحقق من الشهادة في ANABIN',[['افتح ANABIN',L_ANABIN]]],
 ['doc1','شهادة الثانوية العامة / البكالوريا مع ترجمة محلفة',null],
 ['doc2','تصديق الوثائق من السفارة الألمانية، عندما يكون مطلوبًا',[['السفارات الألمانية',L_AA.missions]]],
 ['doc3','جواز سفر ساري المفعول (يُفضَّل ستة أشهر على الأقل بعد السفر، مع مراعاة شروط التأشيرة)',null],
 ['doc4','كشف العلامات (Notenübersicht)',null],
 ['doc5','شهادة لغة معتمدة: Goethe · telc · ÖSD · TestDaF',null],
 ['doc6','سجل عدلي (Führungszeugnis)، حسب المجال ومتطلبات الجهة',null],
 ['doc7','سيرة ذاتية بالألمانية (Lebenslauf)',[['جهّز سيرتك','#cv']]],
 ['doc8','رسالة تحفيزية أو تقديم (Motivationsschreiben / Anschreiben) مخصصة لكل جهة',[['اكتب الرسالة','#bewerbung']]],
 ['doc9','إثبات تمويل تكاليف المعيشة: حساب مغلق (Sperrkonto) · كفالة مالية (Verpflichtungserklärung) · عقد تدريب أو عمل · منحة رسمية عند قبولها',null]
];
function pclDone(){ return PCL.filter(p=>S.checks[p[0]]).length; }
function pclHtml(){
  const n = pclDone(), t = PCL.length, pct = Math.round(n*100/t);
  return '<div class="card pad-lg" id="pclBox"><div class="row" style="justify-content:space-between; flex-wrap:wrap"><h3>قائمة أوراقك — Checklist</h3><span class="small" id="pclCnt"><b class="num">'+n+'</b> من <b class="num">'+t+'</b> مكتملة</span></div>'+
    '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i id="pclBar" style="width:'+pct+'%"></i></div>'+
    '<div class="selbar" style="margin:10px 0"><button class="chip sm" onclick="pclAll(true)">تحديد الكل</button><button class="chip sm" onclick="pclAll(false)">إلغاء تحديد الكل</button></div>'+
    '<div id="pclList">'+PCL.map((p,i)=>pclRow(p,i)).join('')+'</div>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap"><button class="btn sm" onclick="pclPrint()">'+ic('download',15)+' اطبع القائمة / نزّلها PDF</button></div>'+
    '<p class="tiny muted" style="margin-top:8px">الطباعة تفتح نافذة المتصفح — اختر «حفظ كـPDF». المتطلبات تختلف حسب نوع التأشيرة والسفارة.</p></div>';
}
function pclRow(p,i){
  const on = !!S.checks[p[0]];
  return '<label class="pclrow'+(on?' done':'')+'"><input type="checkbox" '+(on?'checked ':'')+'onchange="pclTog(\''+p[0]+'\',this)"><span class="pn">'+(i+1)+'</span><span class="pt">'+esc(p[1])+
    (p[2]?'<span class="row" style="margin-top:6px; gap:6px; flex-wrap:wrap">'+p[2].map(l=>l[1][0]==='#'?'<button type="button" class="linkbtn" onclick="event.preventDefault();go(\''+l[1].slice(1)+'\')">'+esc(l[0])+'</button>':'<a class="linkbtn" href="'+esc(l[1])+'" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">'+esc(l[0])+'</a>').join('')+'</span>':'')+'</span></label>';
}
function pclUpd(){
  const n = pclDone(), t = PCL.length, pct = Math.round(n*100/t);
  const c = document.getElementById('pclCnt'), b = document.getElementById('pclBar');
  if(c) c.innerHTML = '<b class="num">'+n+'</b> من <b class="num">'+t+'</b> مكتملة';
  if(b){ b.style.width = pct+'%'; b.parentElement.setAttribute('aria-valuenow',pct); }
}
function pclTog(id,el){ S.checks[id] = !!el.checked; save(); el.closest('.pclrow').classList.toggle('done', !!el.checked); pclUpd(); }
function pclAll(on){ PCL.forEach(p=>S.checks[p[0]] = on); save(); const l=document.getElementById('pclList'); if(l) l.innerHTML = PCL.map((p,i)=>pclRow(p,i)).join(''); pclUpd(); }
function pclPrint(){
  const n = pclDone();
  printDoc({ cover:false, title:'قائمة أوراقك · Checkliste Unterlagen', sub:'اكتمل '+n+' من '+PCL.length,
    body:'<section><table><thead><tr><th class="no">#</th><th>المستند</th><th class="no">✓</th></tr></thead><tbody>'+
      PCL.map((p,i)=>'<tr><td class="no">'+(i+1)+'</td><td>'+esc(p[1])+'</td><td class="no">'+(S.checks[p[0]]?'☑':'☐')+'</td></tr>').join('')+'</tbody></table></section>',
    sources:['ANABIN (KMK)','Auswärtiges Amt — Visa und Aufenthalt'] });
}

/* ---------------- Ausbildung visa conditions + after graduation (shared by the abroad screen and the handbook) ---------------- */
function abrVisaCond(){
  return '<div class="card pad-lg" id="visaCond"><h2 style="margin-bottom:8px">تأشيرة التدريب المهني <span class="de">(Ausbildungsvisum)</span> – الشروط</h2>'+
  '<p style="line-height:2">هناك ثلاثة شروط أساسية يجب استيفاؤها للحصول على تأشيرة التدريب المهني في ألمانيا:</p>'+
  '<div class="grid c3" style="margin-top:12px">'+
    '<div class="card"><span class="tag unik">1</span><h4 style="margin:6px 0">مكان تدريب مؤكد</h4><p class="small" style="line-height:1.9">يجب الحصول على قبول رسمي أو عقد تدريب مهني من شركة أو مؤسسة تعليمية في ألمانيا.</p></div>'+
    '<div class="card"><span class="tag unik">2</span><h4 style="margin:6px 0">إثبات اللغة</h4><p class="small" style="line-height:1.9">المستوى المطلوب عمومًا هو <span class="de">B1</span> وفق الإطار الأوروبي المرجعي للغات (<span class="de">GER</span>).</p>'+
      '<p class="small" style="margin-top:6px"><b>قد توجد استثناءات، مثلًا:</b></p><ul class="ticks"><li>إذا فحصت المؤسسة التعليمية مستوى اللغة وأصدرت قبولًا مباشرًا.</li><li>إذا كان هناك كورس لغة تحضيري مشروط قبل بدء التدريب الفعلي.</li></ul>'+
      '<p class="tiny muted" style="margin-top:6px">المتطلبات النهائية تختلف حسب نوع التدريب والجهة والسفارة المختصة.</p></div>'+
    '<div class="card"><span class="tag unik">3</span><h4 style="margin:6px 0">تأمين تكاليف المعيشة</h4><p class="small" style="line-height:1.9">تختلف المبالغ المطلوبة حسب نوع التدريب (انظر الجدول).</p></div>'+
  '</div>'+
  '<div class="tablewrap" style="margin-top:14px"><table class="vtable"><thead><tr><th>نوع التدريب</th><th>المبلغ الشهري المطلوب (2026)</th><th>طرق الإثبات</th></tr></thead><tbody>'+
    '<tr><td>التدريب المدرسي <span class="de">(Schulisch)</span></td><td><b>959 €</b> صافي كحد أدنى</td><td>حساب بنكي مغلق (<span class="de">Sperrkonto</span>)، كفالة مالية (<span class="de">Verpflichtungserklärung</span>)، أو منحة رسمية</td></tr>'+
    '<tr><td>التدريب العملي <span class="de">(Betrieblich)</span></td><td><b>1.048 €</b> إجمالي أو <b>822 €</b> صافي</td><td>عقد التدريب نفسه، وإذا كان الراتب أقل يمكن تغطية الفرق بحساب مغلق أو كفالة مالية</td></tr>'+
  '</tbody></table></div>'+
  '<div class="note warn" style="margin-top:12px">'+ic('alert',18)+'<div><b>تنبيه مهم:</b> هذه أرقام وشروط وردت في دليل التدريب المهني لعام 2026، وقد تتغير. يجب التحقق دائمًا من الأرقام والشروط الحالية لدى السفارة الألمانية المختصة وموقع <span class="de">Make it in Germany</span> قبل الاعتماد عليها. هذه المنصة لا تقدّم استشارة قانونية أو استشارة هجرة.</div></div>'+
  '<div class="note info" style="margin-top:12px">'+ic('info',18)+'<div><b>ملاحظة حول موافقة وكالة العمل الاتحادية:</b> تحصل السفارة الألمانية في بعض الحالات على موافقة داخلية من وكالة العمل الاتحادية (<span class="de">Bundesagentur für Arbeit – BA</span>)، للتحقق من مطابقة شروط العمل والتدريب للمتطلبات القانونية. هذا إجراء داخلي بين الجهات المختصة، ولا يتطلب عادةً تدخلًا مباشرًا من المتقدم.</div></div>'+
  '<div class="card" style="margin-top:12px"><h3 style="margin-bottom:8px">أثناء التدريب</h3><ul class="ticks"><li>يجب أن تغطي الإقامة القانونية فترة التدريب وفق شروط تصريح الإقامة.</li><li>قد يُسمح بممارسة عمل جانبي مستقل عن التدريب ضمن الحدود القانونية المقررة.</li><li>يمكن حضور كورس لغة تحضيري قبل بدء التدريب الفعلي، إذا كانت شروط التأشيرة تسمح بذلك.</li></ul></div>'+
  '<div class="srcline" style="margin-top:12px">'+ic('info',12)+'<span>المصدر: دليل التدريب المهني في ألمانيا (Ausbildung Handbuch) — تاريخ الملف: 22.06.2026</span></div></div>';
}
function abrAfter(){
  const ph = (n,t,body,law)=>'<div class="card phasecard"><span class="phno">'+n+'</span><div><h3 style="margin-bottom:6px">'+t+'</h3>'+body+'<p class="small" style="margin-top:8px"><b>الأساس القانوني:</b> '+law+'</p></div></div>';
  return '<div class="card pad-lg"><h2 style="margin-bottom:10px">بعد التخرج: العمل والإقامة</h2><div class="stack">'+
    ph(1,'المرحلة الأولى: البحث عن عمل','<p class="small" style="line-height:1.95">عند إتمام التدريب المهني بنجاح، قد يحق للخريج البقاء في ألمانيا لمدة تصل إلى <b>18 شهرًا</b> للبحث عن وظيفة تتناسب مع مؤهلاته، وفق الشروط القانونية المنطبقة (ومنها تأمين المعيشة). يجب تقديم طلب تصريح الإقامة المناسب لدى دائرة الأجانب <b>قبل انتهاء</b> تصريح إقامة التدريب.</p>','<span class="de">§ 20 Abs. 1 Nr. 3 AufenthG</span> — '+abrBtn(L_AUFG('20'),'نص المادة'))+
    ph(2,'المرحلة الثانية: خريجو مساعدي الرعاية والتمريض','<p class="small" style="line-height:1.95">قد تتوفر لخريجي بعض برامج مساعدي الرعاية والتمريض إمكانية الحصول على إقامة للبحث عن عمل لمدة <b>12 شهرًا</b>، مع إمكانية التمديد مرة واحدة حتى 6 أشهر وفق الشروط القانونية. عند العثور على عمل كمساعد رعاية تُمنح إقامة العمل المناسبة.</p>'+
      '<div class="note info" style="margin-top:8px">'+ic('info',16)+'<div>بعد مراجعة نص القانون: مدة الـ12 شهرًا والتمديد 6 أشهر منصوص عليها في <span class="de">§ 20 Abs. 1 Nr. 5, Abs. 2</span>، أما <span class="de">§ 19c Abs. 1 AufenthG</span> مع <span class="de">§ 22a BeschV</span> فتتعلق بإقامة العمل كمساعد رعاية (<span class="de">Pflegehilfskraft</span>). الدليل ينسب الاثنين معًا لهاتين المادتين.</div></div>','<span class="de">§ 19c Abs. 1 AufenthG</span> بالارتباط مع <span class="de">§ 22a BeschV</span> (وكذلك § 20 Abs. 1 Nr. 5) — '+abrBtn(L_AUFG('19c'),'§ 19c')+abrBtn('https://www.gesetze-im-internet.de/beschv_2013/__22a.html','§ 22a BeschV'))+
    ph(3,'المرحلة الثالثة: الإقامة الدائمة (Niederlassungserlaubnis)','<p class="small" style="line-height:1.95">قد يتمكن بعض خريجي التدريب المهني من الحصول على الإقامة الدائمة بعد <b>24 شهرًا</b> من العمل الفعلي في ألمانيا، إذا استوفوا الشروط القانونية المطلوبة (منها اشتراكات التقاعد، والألمانية الكافية، وتأمين المعيشة، وعمل مؤهل).</p>','<span class="de">§ 18c Abs. 1 S. 2 AufenthG</span> — '+abrBtn(L_AUFG('18c'),'نص المادة'))+
  '</div><div class="note warn" style="margin-top:12px">'+ic('alert',18)+'<div><b>ليست حقوقًا مطلقة:</b> هذه المدد لا تنطبق على كل شخص تلقائيًا. الاستحقاق يعتمد على نوع المؤهل والعمل والإقامة واستيفاء الشروط القانونية.</div></div>'+
  '<div class="note bad" style="margin-top:10px">'+ic('alert',18)+'<div><b>تنبيه قانوني:</b> مواد القانون أعلاه منقولة من دليل التدريب المهني وراجعنا نصوصها على gesetze-im-internet.de بتاريخ '+ABR_DATE+'. قد تتغير القوانين، لذلك يجب مراجعة دائرة الأجانب المحلية أو المصادر الحكومية الرسمية قبل اتخاذ أي قرار.</div></div></div>';
}
/* keep the handbook items in sync (same content in the handbook) */
(function(){
  const strip = f => { const d=document.createElement('div'); d.innerHTML=f(); return d.innerHTML; };
  KB.find(k=>k.id==='visa').body = strip(abrVisaCond).replace('id="visaCond"','');
  KB.find(k=>k.id==='after').body = strip(abrAfter);
})();

/* money section of the handbook: the aid during training is for people who live in Germany.
   Outside Germany (answer from the home page) the section shows a short explanation instead of the list. Print and Word use the same text. */
(function(){
  const k = KB.find(x=>x.id==='money'); if(!k) return;
  const inBody = k.body;
  Object.defineProperty(k, 'body', { configurable:true, get:function(){
    if(typeof flowLoc!=='function' || flowLoc()!=='out') return inBody;
    const T = (ar,de,en) => typeof ufT==='function' ? ufT(ar,de,en) : ar;
    return '<div class="note info"><div>'+T(
      '<b>المساعدات المالية أثناء التدريب مخصصة لمن يعيش في ألمانيا.</b> وأنت هلق خارج ألمانيا، فما فيك تقدّم عليها من برّا. لهيك ما عرضنا لك قائمتها هون.',
      '<b>Die finanziellen Hilfen während der Ausbildung gibt es für Menschen, die in Deutschland leben.</b> Du bist gerade außerhalb von Deutschland und kannst sie von dort nicht beantragen. Deshalb zeigen wir dir die Liste hier nicht.',
      '<b>Financial aid during training is for people who live in Germany.</b> You are outside Germany right now, so you cannot apply for it from there. That is why we do not show the list here.')+'</div></div>'+
      '<p class="small" style="margin-top:12px; line-height:1.95">'+T(
      'لإثبات تأمين معيشتك لتأشيرة التدريب راجع قسم «الأوراق المطلوبة» (جدول المبالغ المطلوبة).',
      'Für den Nachweis deiner Lebenshaltungskosten beim Ausbildungsvisum schau in den Abschnitt «Nötige Papiere» (Tabelle mit den Beträgen).',
      'To prove how you will pay for living costs for the training visa, see the section «Required papers» (table of amounts).')+'</p>'+
      '<div class="row" style="margin-top:10px"><button class="btn soft sm" onclick="flowSetLoc(\'in\')">'+T('أنا أعيش في ألمانيا','Ich lebe in Deutschland','I live in Germany')+'</button></div>';
  }});
})();

/* ---------------- sources ---------------- */
function abrSources(){
  const src = (n,ar,d,u,extra)=>'<article class="entity"><div class="body"><div class="orgrow">'+(typeof obBadge==='function'?obBadge(n):'')+'<h3>'+esc(n)+'</h3></div><div class="small muted">'+esc(ar)+'</div>'+
    '<p class="small" style="margin-top:8px; line-height:1.9">'+d+'</p>'+(extra||'')+
    '<div class="srcline">'+ic('link',12)+'<span>آخر تحقق: '+ABR_DATE+'</span></div></div><div class="foot"><a class="btn sm" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">افتح المصدر '+ic('ext',13)+'</a></div></article>';
  return '<div><h2 style="margin-bottom:10px">المصادر الرسمية</h2><div class="grid c2">'+
    src('Make it in Germany','البوابة الرسمية للقادمين من الخارج','البوابة الحكومية الألمانية للمهنيين الأجانب، وتوفر معلومات حول التأشيرات والاعتراف بالشهادات والعمل في ألمانيا.',L_MIG,
      '<div class="note warn" style="margin-top:8px">'+ic('alert',16)+'<div>توضح المنصة أن اللغة العربية غير متاحة ضمن اللغات التي تم التحقق منها في 23.08.2026، ويجب مراجعة اللغات المتاحة حاليًا قبل الاعتماد على هذه المعلومة. (الموقع محمي بفحص آلي فلم نستطع إعادة فحص الرابط آليًا.)</div></div>')+
    src('ANABIN (KMK)','ANABIN – قاعدة بيانات الاعتراف بالشهادات الأجنبية','قاعدة بيانات تساعد على التحقق من وضع الجامعات والشهادات الأجنبية في ألمانيا، وتعتبر خطوة مهمة للأشخاص القادمين من الخارج.',L_ANABIN)+
  '</div></div>';
}

/* ---------------- "طريقك إلى ألمانيا" ---------------- */
const ABR_STEPS = [
 ['اختر التخصص المناسب','ابدأ من ميولك ومن سوق العمل، لا من أول إعلان تجده.',null],
 ['تحقّق من شهادتك في ANABIN','قبل الترجمة والتصديق، تحقّق من وضع شهادتك وجامعتك لتعرف إن كانت معترفًا بها في ألمانيا.',null],
 ['ابدأ اللغة فورًا','B1 هو المستوى العام المطلوب في كثير من حالات التدريب المهني، لكن المتطلبات تختلف حسب نوع التأشيرة والتدريب. اللغة من أطول خطوات التحضير، لذلك ابدأ بها مبكرًا.','language'],
 ['جهّز الأوراق','جهّز شهاداتك مترجمة ومصدّقة، وجواز سفر ساري المفعول، وشهادة اللغة. ويمكن إضافة إثبات الخبرة العملية أو التطوع عند الحاجة.',null,'<div class="note warn" style="margin-top:8px">'+ic('alert',16)+'<div><b>ملاحظة خاصة بالوثائق السورية:</b> قد تتطلب الوثائق السورية إجراءات تصديق إضافية، مثل تصديق العدلية والخارجية، بحسب نوع الوثيقة والمتطلبات الرسمية الحالية.</div></div>'],
 ['ابحث عن مكان تدريب أو عمل','استخدم المصادر الرسمية، وابحث عن الشركات والمؤسسات المناسبة، ولا تتردد في مراسلتها مباشرة.','plattformen'],
 ['قدّم بملف كامل','جهّز سيرة ذاتية ألمانية (Lebenslauf) ورسالة تقديم (Anschreiben) مخصصة لكل شركة أو مؤسسة تتقدم إليها.','cv'],
 ['بعد القبول – التأشيرة','بعد حصولك على قبول أو عقد تدريب، ابدأ بإجراءات التأشيرة المناسبة من خلال السفارة الألمانية المختصة في بلد إقامتك، مع مراجعة المستندات والشروط والمواعيد الرسمية.','visa'],
 ['بعد الوصول – التسجيل','بعد وصولك إلى ألمانيا، ابدأ بترتيب أمورك الأساسية:','arrival','<ul class="ticks" style="margin-top:6px"><li>إيجاد السكن.</li><li>تسجيل عنوان السكن (<span class="de">Anmeldung</span>).</li><li>فتح حساب بنكي.</li><li>الحصول على التأمين الصحي.</li><li>ترتيب الرقم الضريبي (<span class="de">Steuer-ID</span>).</li><li>مراجعة دائرة الأجانب عند الحاجة إلى إصدار تصريح الإقامة.</li></ul>']
];
SCREENS.abroad = function(){
  let h = pageHead('طريقك إلى ألمانيا','إن كنت خارج ألمانيا، هذا هو الترتيب العملي للخطوات. المعلومات القانونية والمالية من دليل التدريب المهني — وهي تتغير، فتحقّق دائمًا من المصدر الرسمي.','Weg nach Deutschland');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:14px">الترتيب العملي</h3><div class="steps abrsteps">'+ABR_STEPS.map((s,i)=>
    '<div class="step"><span class="dot">'+(i+1)+'</span><div style="min-width:0"><h4>'+esc(s[0])+'</h4><p class="small muted" style="margin-top:3px; line-height:1.9">'+esc(s[1])+'</p>'+(s[3]||'')+
    (s[2]?'<button class="btn soft sm" style="margin-top:8px" onclick="go(\''+s[2]+'\')">افتح</button>':'')+'</div></div>').join('')+'</div></div>';
  h += pclHtml();
  h += abrVisaCond();
  h += abrAfter();
  h += '<div class="note bad">'+ic('alert',18)+'<div><b>حدود هذه المنصة:</b> نحن لا نقدّم استشارة قانونية ولا استشارة هجرة، ولا نستطيع تقييم حالتك الشخصية. لكل ما يخص التأشيرة والإقامة والاعتراف بالمؤهلات، استخدم المصادر الرسمية أدناه.</div></div>';
  h += abrSources();
  return h + '</div>';
};

/* ---------------- residence permits: legal accuracy fixes + extra columns ---------------- */
(function(){
  const p19 = PERMITS.find(p=>p.id==='p19');
  if(p19){   // § 19 AufenthG is the ICT-Karte; self-employment is § 21 (verified on gesetze-im-internet.de, 2026-11-10)
    p19.art='§ 19'; p19.t='ICT-Karte — موظفون منقولون داخل الشركة (ICT-Karte)';
    p19.d='لموظفين ينتقلون ضمن المجموعة الشركاتية نفسها إلى فرع في ألمانيا (مديرون، متخصصون، متدربون في الشركة). المادة نفسها عنوانها «ICT-Karte für unternehmensintern transferierte Arbeitnehmer».';
    p19.u='https://www.gesetze-im-internet.de/aufenthg_2004/__19.html';
    p19.need=['عقد مع الشركة المرسِلة داخل المجموعة','مؤهل أو خبرة بحسب الفئة','شروط الراتب والمدة بحسب النص القانوني'];
    p19.next='راجع شروط الفئة في نص المادة ومع شركتك قبل التقديم.';
  }
  if(!PERMITS.find(p=>p.id==='p21')){
    const i = PERMITS.findIndex(p=>p.id==='p19');
    PERMITS.splice(i+1,0,{ id:'p21', art:'§ 21', cat:'work', t:'العمل الحر وأصحاب المشاريع (Selbständige Tätigkeit)',
      d:'لمن يريد العمل لحسابه أو تأسيس مشروع في ألمانيا، بشروط تتعلق بالجدوى الاقتصادية والحاجة الاقتصادية والتمويل.',
      u:'https://www.gesetze-im-internet.de/aufenthg_2004/__21.html', need:['خطة عمل وجدوى اقتصادية','تمويل المشروع','تحقق الجهات المختصة من الحاجة والأثر الاقتصادي'],
      next:'استشر غرفة IHK/HWK في المنطقة المستهدفة قبل التقديم.', goals:[] });
  }
  const p19c = PERMITS.find(p=>p.id==='p19c');
  if(p19c){ p19c.t='حالات عمل أخرى (Sonstige Beschäftigungszwecke)'; p19c.d='لمن يُسمح له بالعمل بحسب لائحة التشغيل (BeschV) أو اتفاقية بين الدول بغض النظر عن كونه Fachkraft، وحالات الاستثناء ذات المصلحة العامة، والموظفين المدنيين. أحد تطبيقاتها: مساعدو الرعاية بحسب § 22a BeschV.'; p19c.need=['تحديد لائحة التشغيل أو الاتفاقية المنطبقة','موافقة BA عند لزومها']; }
})();
const PERMX = {
 p16a:['Aufenthaltserlaubnis zur Berufsausbildung','التدريب أولًا؛ عمل جانبي ضمن الحدود القانونية','بعد النجاح: إقامة بحث عن عمل § 20 أو إقامة عمل § 18a'],
 p16b:['Aufenthaltserlaubnis zum Studium','عمل جانبي محدود أثناء الدراسة','بعد التخرج: § 20 ثم § 18b أو § 18g'],
 p17:['Aufenthaltserlaubnis zur Suche eines Ausbildungs- oder Studienplatzes','حتى 20 ساعة أسبوعيًا + تجربة عمل قصيرة','عند إيجاد مكان: إقامة التدريب § 16a أو الدراسة § 16b'],
 p18a:['Aufenthaltserlaubnis für Fachkräfte mit Berufsausbildung','نعم — عمل مؤهل','إقامة دائمة § 18c بشروطها'],
 p18b:['Aufenthaltserlaubnis für Fachkräfte mit akademischer Ausbildung','نعم — عمل مؤهل','إقامة دائمة § 18c أو Blaue Karte'],
 p18d:['Aufenthaltserlaubnis zum Zweck der Forschung','نعم — نشاط البحث لدى الجهة المضيفة','تحقق من دائرة الأجانب'],
 p18g:['Blaue Karte EU','نعم — عمل يناسب المؤهل','إقامة دائمة § 18c Abs. 2 بمدد أقصر وبشروط'],
 p19c:['Sonstige Beschäftigungszwecke','بحسب الحالة','بحسب الحالة'],
 p19:['ICT-Karte','نعم — لدى الشركة ضمن المجموعة','تحقق من دائرة الأجانب'],
 p21:['Aufenthaltserlaubnis zur selbständigen Tätigkeit','نعم — لمشروعك','إقامة دائمة بشروط (راجع § 21)'],
 p20:['Chancenkarte','حتى 20 ساعة أسبوعيًا + تجارب عمل قصيرة','إقامة عمل § 18a / 18b / 18g عند إيجاد عمل مناسب'],
 p29:['Familiennachzug zu Ausländern','تحقق: يعتمد على الإقامة الأساسية','—'],
 p30:['Ehegattennachzug','عادةً تسمح بالعمل — تحقق من البطاقة','—'],
 p32:['Kindernachzug','عادةً تسمح بالعمل — تحقق من البطاقة','—'],
 p36:['Nachzug der Eltern und sonstiger Familienangehöriger','تحقق من البطاقة','—'],
 pcare:['—','تحقق','—'],
 p9:['Niederlassungserlaubnis','نعم — دون قيود جغرافية على العمل','هي الإقامة الدائمة'] };
const PERM_ORIG = SCREENS.permits;
function permQuickTable(){
  return '<div class="card pad-lg"><h3 style="margin-bottom:6px">مقارنة سريعة بين أنواع الإقامة</h3><p class="small muted" style="margin-bottom:10px">اسم النوع، الاسم الألماني، رقم المادة، هل تسمح بالعمل، وهل يمكن الانتقال منها إلى إقامة أخرى.</p>'+
   '<div class="tablewrap"><table class="vtable"><thead><tr><th>النوع</th><th>المادة</th><th>هل تسمح بالعمل؟</th><th>الانتقال إلى إقامة أخرى</th><th>رابط رسمي</th></tr></thead><tbody>'+
   PERMITS.map(p=>{ const x = PERMX[p.id]||['—','—','—'];
     return '<tr><td><b>'+esc(p.t)+'</b><div class="de tiny">'+esc(x[0])+'</div></td><td class="de">'+esc(p.art)+'</td><td>'+esc(x[1])+'</td><td>'+esc(x[2])+'</td><td>'+(p.u?'<a class="linkbtn" href="'+esc(p.u)+'" target="_blank" rel="noopener noreferrer">نص المادة</a>':'—')+'</td></tr>'; }).join('')+
   '</tbody></table></div></div>';
}

/* ---------------- residence & visa & papers hub ---------------- */
var PAPT = 'guide';
function papTab(k){ PAPT = k; go('task','papers'); try{ window.scrollTo(0,0); }catch(e){} }
function papChoose(v){ S.status = v; save(); rerender(); }
function papersPage(){
  const tabs = [['guide','دليلك حسب وضعك','compass'],['permits','أنواع الإقامة','shield'],['docs','التأشيرات والأوراق','doc']];
  let h = pageHead('الإقامة والتأشيرة والأوراق','دليلك حسب وضعك، أنواع الإقامة، والتأشيرات وقائمة أوراقك — في مكان واحد.','Aufenthalt · Visum · Unterlagen');
  h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist">'+tabs.map((t,i)=>'<button class="chip'+(PAPT===t[0]?' on':'')+'" role="tab" aria-selected="'+(PAPT===t[0])+'" onclick="papTab(\''+t[0]+'\')"><b class="num">'+(i+1)+'</b> '+ic(t[2],13)+' '+esc(t[1])+'</button>').join('')+'</div></div>';
  h += '<div class="wrap" style="padding-bottom:30px"><div class="stack-lg">';
  if(PAPT==='guide'){
    const cur = S.status && STATUS_LABEL[S.status];
    h += '<div><h2 style="margin-bottom:4px">دليلك حسب وضعك'+(cur?': <span style="color:var(--green)">'+esc(cur.ar)+'</span>':'')+'</h2><p class="small muted">اختر مكان إقامتك الحالي ليظهر لك الدليل بخطوات مرتبة من البداية إلى النهاية وبالجهات الرسمية.</p></div>'+
      '<div class="chiprow">'+STATUS_ITEMS.map(s=>'<button class="chip'+(S.status===s.val?' on':'')+'" onclick="papChoose(\''+s.val+'\')">'+ic(s.ic,14)+' '+esc(s.ar)+'</button>').join('')+'</div>';
    if(cur){ try{ h += ausBody(SCREENS[cur.id]()).replace(/^<div class="wrap stack-lg"[^>]*>/,'<div class="stack-lg">'); }catch(e){ h += '<div class="note warn"><div>تعذّر عرض الدليل.</div></div>'; } }
    else h += '<div class="note warn">'+ic('alert',18)+'<div>لم تحدّد وضعك بعد — اختر أحد الخيارات أعلاه.</div></div>';
  } else if(PAPT==='permits'){
    h += permQuickTable();
    try{ h += ausBody(PERM_ORIG()).replace(/^<div class="wrap stack-lg"[^>]*>/,'<div class="stack-lg">'); }catch(e){}
  } else {
    const row = (go_,t,s,i)=>'<button class="taskrow" onclick="'+go_+'"><span><b>'+ic(i,16)+' '+esc(t)+'</b><span class="sub">'+esc(s)+'</span></span>'+ic('arrow',16)+'</button>';
    h += '<div class="stack">'+
      row("go('visa')",'أنواع التأشيرات الألمانية','8 أنواع بشروطها ومستنداتها وروابطها الرسمية — حسب وضعك','globe')+
      row("go('abroad')",'طريقك إلى ألمانيا + قائمة أوراقك','الخطوات الثماني، وقائمة تحقق بالمستندات مع شريط التقدم','map')+
      row("go('arrival')",'بعد الوصول — التسجيل','سكن، Anmeldung، بنك، تأمين صحي، Steuer-ID، دائرة الأجانب','home')+
      '</div>'+abrVisaCond();
  }
  return h + '</div></div>';
}
(function(){
  const _t = SCREENS.task;
  SCREENS.task = function(id){ if(id==='papers') return papersPage(); return _t.apply(this, arguments); };
  SCREENS.permits = function(){ PAPT='permits'; return papersPage(); };
  const t = TASKS.find(x=>x.id==='papers'); if(t) t.items = ['permits'];   // legacy list (the page above replaces it); 'abroad' (خطوات القدوم) and 'kb' were removed
  if(typeof PLAIN!=='undefined'){ PLAIN.abroad = ['طريقك إلى ألمانيا','الخطوات العملية، قائمة الأوراق، التأشيرة والمصادر الرسمية.','تأشيرة فيزا visa قدوم سفارة طريق ألمانيا']; PLAIN.permits = ['الإقامة والتأشيرة والأوراق','دليلك حسب وضعك، أنواع الإقامة، والتأشيرات.','اقامة تصريح aufenthalt aufenthaltstitel visa تأشيرة أوراق']; }
  if(typeof PLAIN!=='undefined'){ PLAIN.visa = ['أنواع التأشيرات','تأشيرات ألمانيا المختلفة وشروطها وروابطها.','visa تأشيرة فيزا']; PLAIN.arrival = ['بعد الوصول — التسجيل','Anmeldung، بنك، تأمين صحي، رقم ضريبي.','anmeldung بنك تأمين steuer']; }
  /* sidebar */
  if(typeof NAV!=='undefined'){
    const n = NAV.find(x=>x.id==='permits'); if(n) n.ar='الإقامة والتأشيرة والأوراق';
    [['visa','أنواع التأشيرات','globe'],['arrival','بعد الوصول — التسجيل','home']].forEach(a=>{ if(!NAV.find(x=>x.id===a[0])) NAV.push({ id:a[0], ar:a[1], icon:a[2], grp:'الحياة في ألمانيا' }); });
  }
  if(typeof NAV_G!=='undefined'){
    const g = NAV_G['مهن وتدريب']; if(g && g.indexOf('kb')<0){ const i=g.indexOf('ausbildung'); g.splice(i<0?0:i+1,0,'kb'); }
    const l = NAV_G['حياتي بألمانيا']; if(l){ ['visa','arrival'].forEach(k=>{ if(l.indexOf(k)<0) l.push(k); }); }
  }
})();

/* ---------------- home: new box + handbook in the Ausbildung card ---------------- */
(function(){
  const stu = HV2_CARDS.find(c=>c.k==='stu'); if(stu) stu.items = stu.items.filter(i=>i[0]!=='abroad');
  const aus = HV2_CARDS.find(c=>c.k==='aus');
  if(aus && !aus.items.some(i=>i[0]==='kb')) aus.items.unshift(['kb','book','دليل التدريب المهني (Ausbildung Handbuch)','الأوراق، البحث عن تدريب، السكن، الدعم المالي']);
  const _h = SCREENS.home;
  SCREENS.home = function(){
    let h = _h.apply(this, arguments);
    return h.replace('<b>إقامة وأوراق</b></button></div>','<b>إقامة وأوراق</b></button><button onclick="go(\'abroad\')">'+ic('globe',20)+'<b>طريقك إلى ألمانيا</b></button></div>');
  };
})();

/* ---------------- handbook (Ausbildung Handbuch): 4 sections ---------------- */
const KB_SECS = [
  ['docs','الأوراق المطلوبة','doc','الوثائق الأساسية، التأشيرة، والإقامة بعد التخرج.',['docs','visa','after']],
  ['find','البحث عن مكان تدريب','search','ما هو الأوسبيلدونغ، مقارنته بالجامعة، وطرق البحث والتقديم.',['was','pro','con','vs','find','strategy']],
  ['home','السكن في ألمانيا','home','أول خطوات الوصول والسكن.',['arrive','housing']],
  ['money','الدعم المالي ومصادر المساعدة','award','إعانات ومنح أثناء التدريب.',['money']]
];
SCREENS.kb = function(){
  let h = pageHead('دليل التدريب المهني (Ausbildung Handbuch)','ملخّص منظّم للدليل في أربعة أقسام: الأوراق، البحث عن تدريب، السكن، الدعم المالي.','Ausbildung Handbuch');
  h += '<div class="wrap stack" style="padding-bottom:30px">';
  h += '<div class="chiprow ausnav kbnav">'+KB_SECS.map((s,i)=>'<a class="chip" href="#kbs_'+s[0]+'" onclick="event.preventDefault();document.getElementById(\'kbs_'+s[0]+'\').scrollIntoView({behavior:\'smooth\'})"><b class="num">'+(i+1)+'</b> '+ic(s[2],13)+' '+esc(s[1])+'</a>').join('')+'</div>';
  h += printBar('kbPrint()','kbDocx()','اطبع الدليل كاملًا / احفظ PDF');
  h += '<div class="note info">'+ic('info',18)+'<div>المصدر: '+esc(KB_SRC)+'. الأرقام والشروط القانونية فيه تخص وقت إعداده — راجع المصادر الرسمية قبل أي قرار.</div></div>';
  KB_SECS.forEach((s,i)=>{
    h += '<section class="kbsec" id="kbs_'+s[0]+'"><div class="kbsechead"><span class="phno">'+(i+1)+'</span><div><h2>'+esc(s[1])+'</h2><p class="small muted">'+esc(s[0]==='money' && typeof flowLoc==='function' && flowLoc()==='out' && typeof ufT==='function' ? ufT('المساعدات المالية أثناء التدريب لمن يعيش في ألمانيا.','Finanzielle Hilfen während der Ausbildung für Menschen, die in Deutschland leben.','Financial aid during training for people who live in Germany.') : s[3])+'</p></div></div>';
    s[4].forEach((id,j)=>{ const k = KB.find(x=>x.id===id); if(k) h += '<details class="acc" '+(j===0?'open':'')+'><summary>'+esc(k.t)+'</summary><div class="body">'+k.body+'</div></details>'; });
    if(s[0]==='home') h += '<div class="row" style="margin-top:8px"><button class="btn soft sm" onclick="go(\'wohnen\')">دليل السكن والـWG</button><button class="btn soft sm" onclick="go(\'arrival\')">بعد الوصول — التسجيل</button></div>';
    if(s[0]==='docs') h += '<div class="row" style="margin-top:8px"><button class="btn soft sm" onclick="go(\'abroad\')">قائمة أوراقك</button><button class="btn soft sm" onclick="go(\'visa\')">أنواع التأشيرات</button></div>';
    h += '</section>';
  });
  return h + '</div>';
};
