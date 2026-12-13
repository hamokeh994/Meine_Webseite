/* ===== p57 · Situation-specific pages =====
   Inside Germany: a short "الإقامة والأوراق" page with three practical topics (one open at a time).
   Outside Germany: "طريقك إلى ألمانيا" becomes an 8-point line; each point shows only its own information.
   Legal sentences checked against gesetze-im-internet.de on 2026-12-13 (§ 4a, § 81 Abs. 4, § 9, § 18c AufenthG). */

/* ---------------- inside Germany ---------------- */
const IN_TOPICS = [
  { k:'work', ic:'shield', t:'هل تسمح إقامتي بهذا العمل؟ وتجديد الإقامة', body:
    '<h4>هل يُسمح لي بالعمل؟</h4>'+
    '<ul class="ticks"><li>القاعدة في القانون: من يملك تصريح إقامة يحق له العمل، <b>إلا إذا</b> كان مكتوبًا على التصريح منع أو قيد (<span class="de">§ 4a AufenthG</span>).</li>'+
    '<li>انظر في بطاقة الإقامة والورقة الملحقة بها (<span class="de">Zusatzblatt</span>): عبارة <span class="de">«Erwerbstätigkeit gestattet»</span> تعني مسموح. وإن كان مكتوبًا قيد (مثل ساعات محددة، أو صاحب عمل محدد، أو <span class="de">«Beschäftigung nur mit Erlaubnis der Ausländerbehörde»</span>) فاسأل دائرة الأجانب قبل أن توقّع العقد.</li>'+
    '<li>إذا كان العمل الجديد لا يطابق القيد، تحتاج إذنًا من دائرة الأجانب أولًا.</li></ul>'+
    '<h4 style="margin-top:14px">تجديد الإقامة أو تغيير غرضها</h4>'+
    '<ul class="ticks"><li>قدّم طلب التجديد <b>قبل</b> انتهاء الإقامة. إذا قدّمته في الوقت، تبقى إقامتك سارية حتى يصدر القرار (<span class="de">§ 81 Abs. 4 AufenthG</span>)، وتحصل عادة على ورقة تثبت ذلك (<span class="de">Fiktionsbescheinigung</span>).</li>'+
    '<li>إذا تغيّر سبب إقامتك (مثلًا انتهت الدراسة أو التدريب وبدأت عملًا) فأنت تحتاج تصريحًا لغرض جديد. اطلبه من دائرة الأجانب.</li>'+
    '<li>احجز الموعد مبكرًا، فالمواعيد في كثير من المدن تأخذ أسابيع.</li></ul>',
    links:[['§ 4a AufenthG — الوصول إلى العمل','https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html'],['§ 81 AufenthG — الطلب والتمديد','https://www.gesetze-im-internet.de/aufenthg_2004/__81.html'],['ابحث عن دائرة الأجانب — BAMF-NAvI','https://bamf-navi.bamf.de/de/']] },
  { k:'perm', ic:'award', t:'الإقامة الدائمة (Niederlassungserlaubnis)', body:
    '<ul class="ticks"><li>الإقامة الدائمة غير محددة المدة. شروطها العامة في <span class="de">§ 9 AufenthG</span>: من بينها مدة إقامة سابقة، ودخل يكفي المعيشة، واشتراكات في التقاعد، والألمانية، ومعرفة أساسية بالنظام في ألمانيا، وسكن كافٍ.</li>'+
    '<li>للعاملين المؤهلين (<span class="de">Fachkräfte</span>) طريق أقصر في <span class="de">§ 18c AufenthG</span>: عادة بعد 3 سنوات بتصريح عمل مؤهل، وتقل إلى سنتين لمن أنهى تدريبًا مهنيًا أو دراسة في ألمانيا (بشروط منها 24 شهرًا من اشتراكات التقاعد والألمانية الكافية). لحاملي البطاقة الزرقاء شروط خاصة أقصر.</li>'+
    '<li>المدد والشروط تختلف حسب نوع إقامتك. اسأل دائرة الأجانب عن حالتك قبل التقديم.</li></ul>',
    links:[['§ 9 AufenthG — الإقامة الدائمة','https://www.gesetze-im-internet.de/aufenthg_2004/__9.html'],['§ 18c AufenthG — الإقامة الدائمة للعاملين المؤهلين','https://www.gesetze-im-internet.de/aufenthg_2004/__18c.html']] },
  { k:'docs', ic:'doc', t:'الأوراق التي يطلبها صاحب العمل', body:
    '<p class="small" style="margin-bottom:8px">عند توقيع عقد عمل أو تدريب، جهّز هذه الأوراق:</p>'+
    '<ul class="ticks">'+
    '<li><b>تصريح الإقامة</b> (نسخة من البطاقة والورقة الملحقة) — ليتأكد صاحب العمل أنك تستطيع العمل.</li>'+
    '<li><b>الرقم الضريبي</b> (<span class="de">Steuer-ID</span>) — يصلك بالبريد بعد تسجيل العنوان.</li>'+
    '<li><b>رقم الضمان الاجتماعي</b> (<span class="de">Sozialversicherungsnummer</span>) — يُصدر عند أول تسجيل لك في التأمينات، وإن لم يكن عندك يساعدك صاحب العمل أو صندوق التأمين الصحي في طلبه.</li>'+
    '<li><b>شهادة التأمين الصحي</b> (<span class="de">Mitgliedsbescheinigung der Krankenkasse</span>).</li>'+
    '<li><b>رقم الحساب البنكي</b> (<span class="de">IBAN</span>) لتحويل الراتب.</li>'+
    '<li>شهاداتك ومعادلتها إن كانت مطلوبة لهذه الوظيفة.</li></ul>',
    links:[['Steuer-ID — المكتب الاتحادي للضرائب','https://www.bzst.de/DE/Privatpersonen/SteuerlicheIdentifikationsnummer/steuerlicheidentifikationsnummer_node.html'],['Deutsche Rentenversicherung (رقم الضمان الاجتماعي)','https://www.deutsche-rentenversicherung.de/'],['صناديق التأمين الصحي — GKV-Spitzenverband','https://www.gkv-spitzenverband.de/']] }
];
var INSEL = -1;
function inPick(i){ INSEL = (INSEL===i ? -1 : i); rerender(); }
SCREENS.inPapers = function(){
  let h = pageHead('الإقامة والأوراق','لمن يعيش في ألمانيا: ثلاثة مواضيع عملية فقط. اضغط على الموضوع لتظهر تفاصيله.','Aufenthalt & Unterlagen');
  h += '<div class="wrap"><div class="flowtop">'+flowBackBtn('goalBack()')+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px"><div class="intopics">'+IN_TOPICS.map((t,i)=>{
    const on = INSEL===i;
    return '<div class="intopic'+(on?' on':'')+'"><button class="inhead" onclick="inPick('+i+')" aria-expanded="'+on+'"><span class="inic">'+ic(t.ic,20)+'</span><b>'+esc(t.t)+'</b><span class="inchev">'+(on?'−':'+')+'</span></button>'+
      (on? '<div class="inbody">'+t.body+'<div class="row" style="margin-top:14px; flex-wrap:wrap">'+t.links.map(l=>abrBtn(l[1],esc(l[0]))).join('')+'</div></div>' : '')+'</div>';
  }).join('')+'</div>';
  h += '<p class="small muted">هذه معلومات عامة وليست استشارة قانونية. القرار في حالتك لدائرة الأجانب. <button class="linkbtn" onclick="go(\'permits\')">كل أنواع الإقامة (مرجع كامل)</button></p>';
  return h + '</div>';
};
if(typeof PLAIN!=='undefined') PLAIN.inPapers = ['الإقامة والأوراق — لمن يعيش في ألمانيا','هل يسمح لي بالعمل، التجديد، الإقامة الدائمة، أوراق صاحب العمل.','اقامة تجديد عمل niederlassungserlaubnis steuer'];
FLOW_IN[0] = ['inPapers','shield','الإقامة والأوراق','هل يُسمح لي بالعمل، التجديد، الإقامة الدائمة، أوراق صاحب العمل'];
FLOW_IN[1] = ['arrival','home','وصلت جديد؟ أول خطوات','سكن، تسجيل العنوان، بنك، تأمين صحي، رقم ضريبي'];

/* ---------------- outside Germany: the 8 steps as a line ---------------- */
var ABRSEL = -1;
function abrPick(i){ ABRSEL = (ABRSEL===i ? -1 : i); rerender(); }
const ABR_EXTRA = {
  1: ()=>'<div class="row" style="margin-top:12px">'+abrBtn(L_ANABIN,'افتح ANABIN',true)+'</div>',
  3: ()=>'<div style="margin-top:14px">'+pclHtml()+'</div>',
  6: ()=>'<details class="acc" style="margin-top:14px"><summary>شروط تأشيرة التدريب المهني والمبالغ المطلوبة</summary><div class="body">'+abrVisaCond()+'</div></details>'
};
SCREENS.abroad = function(){
  let h = pageHead('طريقك إلى ألمانيا','8 خطوات بالترتيب. اضغط على أي خطوة لتظهر معلوماتها وما تحتاجه فيها.','Weg nach Deutschland');
  h += '<div class="wrap"><div class="flowtop">'+flowBackBtn('goalBack()')+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="arrline abrline" role="tablist">'+ABR_STEPS.map((s,i)=>'<button class="arrnode'+(ABRSEL===i?' on':'')+(i<ABRSEL?' pass':'')+'" role="tab" aria-selected="'+(ABRSEL===i)+'" onclick="abrPick('+i+')"><span class="arrdot">'+(i+1)+'</span><span class="arrlbl">'+esc(s[0])+'</span></button>').join('')+'</div>';
  if(ABRSEL<0){
    h += '<div class="note info">'+ic('info',18)+'<div>ابدأ بالخطوة 1 ثم تابع بالترتيب. في الخطوة 4 تجد قائمة أوراقك، وفي الخطوة 7 أنواع التأشيرات وشروطها.</div></div>';
  } else {
    const s = ABR_STEPS[ABRSEL];
    h += '<div class="card pad-lg arrdetail"><h2 style="margin-bottom:8px">'+(ABRSEL+1)+'. '+esc(s[0])+'</h2><p style="line-height:2">'+esc(s[1])+'</p>'+(s[3]||'')+
      (ABR_EXTRA[ABRSEL]? ABR_EXTRA[ABRSEL]() : '')+
      (s[2]? '<div class="row" style="margin-top:12px"><button class="btn sm" onclick="go(\''+s[2]+'\')">افتح</button></div>' : '')+
      '<div class="row" style="justify-content:space-between; margin-top:16px">'+(ABRSEL>0?'<button class="btn ghost sm" onclick="abrPick('+(ABRSEL-1)+')">→ السابقة</button>':'<span></span>')+(ABRSEL<ABR_STEPS.length-1?'<button class="btn soft sm" onclick="abrPick('+(ABRSEL+1)+')">التالية ←</button>':'')+'</div></div>';
  }
  h += '<details class="acc"><summary>بعد التخرج: العمل والإقامة</summary><div class="body">'+abrAfter()+'</div></details>';
  h += '<details class="acc"><summary>المصادر الرسمية</summary><div class="body">'+abrSources()+'</div></details>';
  h += '<p class="small muted">هذه المنصة لا تقدّم استشارة قانونية ولا استشارة هجرة. القرار للسفارة ودائرة الأجانب.</p>';
  return h + '</div>';
};
/* "جهّز أوراق الفيزا" opens the line on step 4 (the checklist) */
const _flowOpen57 = flowOpen;
flowOpen = function(id){ if(id==='@papers'){ ABRSEL = 3; go('abroad'); return; } return _flowOpen57(id); };
