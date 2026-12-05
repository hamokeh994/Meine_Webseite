/* ===== p41 · Phase 2 — "ابحث عن تدريب مهني" hub: explanation first, then the 8 existing sections in the requested order ===== */
var AUSTAB = 'explain';
const AUS_ORIG_SEARCH = SCREENS.ausbildung;           // the original search screen (kept intact)
const AUS_TABS = [
  ['explain','شرح Ausbildung','book','Was ist Ausbildung?'],
  ['berufe','جميع المهن','grid','Alle Berufe'],
  ['search','دوّر على Ausbildung','search','Ausbildungsplatz suchen'],
  ['eq','التأهيل التمهيدي','shield','Einstiegsqualifizierung'],
  ['weiter','Weiterbildung','award','Weiterbildung'],
  ['dual','الدراسة المزدوجة','cap','Duales Studium'],
  ['um','Umschulung','bolt','Umschulung'],
  ['quer','تغيير المهنة','compass','Quereinstieg'],
  ['kb','دليل التدريب المهني','book','Ausbildung Handbuch']
];
function ausTab(k){ AUSTAB = k; rerender(); try{ document.querySelector('.colmain').scrollTo({top:0}); window.scrollTo(0,0); }catch(e){} }
function ausBody(html){
  const i = html.indexOf('<div class="wrap stack-lg');
  return i>0 ? html.slice(i) : html;
}
const AUS_FIND = [
  ['Ausbildungssuche (Arbeitsagentur)','https://www.arbeitsagentur.de/ausbildungsplatzsuche','بحث رسمي، وفي كمان تطبيق AzubiWelt.'],
  ['IHK Lehrstellenbörse','https://www.ihk-lehrstellenboerse.de','لمهن التجارة والصناعة، ومنها اللوجستيك.'],
  ['Lehrstellenradar','https://www.lehrstellen-radar.de','للمهن الحرفية (Handwerk).'],
  ['ausbildung.de','https://www.ausbildung.de','منصة فيها إعلانات من الشركات.'],
  ['Azubiyo','https://www.azubiyo.de','منصة فيها إعلانات من الشركات.'],
  ['AUBI-plus','https://www.aubi-plus.de','منصة فيها إعلانات من الشركات.']
];
function ausFindBox(){
  return '<div class="card pad-lg" id="ausFind"><h2 style="margin-bottom:6px">'+ic('search',20)+' البحث عن Ausbildung</h2>'+
    '<p class="small muted" style="margin-bottom:12px">مصادر لإيجاد أماكن التدريب. كل زر يفتح الموقع في تبويب جديد.</p><div class="stack">'+
    AUS_FIND.map(x=>'<a class="taskrow" href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer"><span><b>'+esc(x[0])+'</b><span class="sub">'+esc(x[2])+'</span></span>'+ic('ext',16)+'</a>').join('')+'</div></div>';
}
function ausExplain(){
  const row = (a,b)=>'<tr><td>'+a+'</td><td>'+b+'</td></tr>';
  let h = '<div class="stack-lg">';
  h += '<div class="card pad-lg"><h2 style="margin-bottom:8px">'+ic('book',20)+' ما هو نظام <span class="de">Ausbildung</span>؟</h2>'+
    '<p style="line-height:2">الـ<span class="de">Ausbildung</span> هو نظام التدريب المهني الألماني. هو <b>نظام مزدوج</b>: تعمل في شركة حقيقية وتتعلم المهنة عمليًا، وفي الوقت نفسه تذهب إلى <b>مدرسة مهنية</b> (<span class="de">Berufsschule</span>) لتدرس الجانب النظري. تأخذ <b>راتبًا شهريًا من أول يوم</b>، وتنتهي بشهادة مهنية معترف بها رسميًا.</p></div>';
  h += '<div class="grid c2">'+
    '<div class="card"><h3 style="margin-bottom:10px">'+ic('bolt',16)+' كيف يعمل التدريب؟</h3><ul class="ticks">'+
      '<li>توقّع <b>عقد تدريب</b> (<span class="de">Ausbildungsvertrag</span>) مع شركة.</li>'+
      '<li>تعمل وتتعلم في الشركة، وتذهب للمدرسة المهنية في أيام محددة.</li>'+
      '<li>في النهاية تقدّم <b>امتحانًا نهائيًا</b> أمام غرفة الصناعة والتجارة (<span class="de">IHK</span>) أو غرفة الحرف (<span class="de">HWK</span>).</li>'+
      '<li>الدراسة في المدرسة المهنية مجانية، ولا توجد رسوم دراسية.</li></ul></div>'+
    '<div class="card"><h3 style="margin-bottom:10px">'+ic('list',16)+' النظري مقابل العملي</h3>'+
      '<table class="dtable"><tbody>'+
      row('<b>العملي</b> — في الشركة','عادةً 3–4 أيام في الأسبوع: تتعلم المهنة بالممارسة مع مدرّب.')+
      row('<b>النظري</b> — <span class="de">Berufsschule</span>','عادةً 1–2 يوم في الأسبوع (أو فترات متصلة حسب المهنة): المواد المهنية والمواد العامة.')+
      row('<b>الفحص</b>','امتحان نظري وعملي أمام <span class="de">IHK</span> أو <span class="de">HWK</span>.')+
      '</tbody></table>'+
      '<p class="tiny muted" style="margin-top:8px">توزيع الأيام يختلف من مهنة ومدرسة لأخرى.</p></div>'+
  '</div>';
  h += '<div class="grid c3">'+
    '<div class="card"><h3>'+ic('bolt',16)+' المدة</h3><p class="small" style="margin-top:6px">من <b>سنتين</b> إلى <b>ثلاث سنوات ونصف</b> حسب المهنة (غالبًا 3 سنوات). يمكن تقصيرها أحيانًا بشهادة أو خبرة سابقة.</p></div>'+
    '<div class="card"><h3>'+ic('award',16)+' الراتب</h3><p class="small" style="margin-top:6px">نعم، من أول يوم. القانون يضع <b>حدًا أدنى للراتب</b> (<span class="de">Mindestausbildungsvergütung</span>) يرتفع كل سنة تدريب، وقد يكون أعلى بحسب المهنة والاتفاقية الجماعية. الأرقام تتغير سنويًا — راجع Entgeltatlas.</p></div>'+
    '<div class="card"><h3>'+ic('shield',16)+' التأمينات</h3><p class="small" style="margin-top:6px">يشملك التأمين الصحي والتقاعد والبطالة والحوادث، وتُسدَّد الاشتراكات بالتعاون بين الشركة والمتدرّب.</p></div>'+
  '</div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">'+ic('check',16)+' الشروط الأساسية للالتحاق</h3><ul class="ticks">'+
    '<li><b>الشهادة المدرسية:</b> لا يشترط القانون شهادة محددة، لكن الشركات تطلب عادةً <span class="de">Hauptschulabschluss</span> أو <span class="de">Mittlere Reife</span> أو ما يعادلهما (حسب المهنة، وبعضها يفضّل <span class="de">Abitur</span>).</li>'+
    '<li><b>اللغة الألمانية:</b> غالبًا <b>B1</b> كحد أدنى (وبعض المهن مثل التمريض أو المكتب تتطلب أكثر).</li>'+
    '<li><b>عقد تدريب</b> مع شركة تقبلك. التقديم يكون بسيرة ذاتية ورسالة تقديم (<span class="de">Bewerbung</span>).</li>'+
    '<li><b>للقادمين من خارج الاتحاد الأوروبي:</b> تأشيرة تدريب مهني، وإثبات تمويل المعيشة.</li></ul>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn soft sm" onclick="go(\'kb\')">قائمة الوثائق المطلوبة</button><button class="btn soft sm" onclick="go(\'abroad\')">طريقك إلى ألمانيا</button></div></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">'+ic('award',16)+' ماذا تحصل بعد إتمام التدريب؟</h3><ul class="ticks">'+
    '<li>شهادة مهنية معترف بها رسميًا في ألمانيا (<span class="de">Gesellenbrief</span> في الحرف، أو شهادة <span class="de">IHK</span> في المهن التجارية والتقنية)، ومعترف بها في كثير من دول أوروبا.</li>'+
    '<li>فرصة جيدة لأن تُوظَّف في الشركة نفسها (<span class="de">Übernahme</span>) — يعتمد على الشركة والمهنة.</li>'+
    '<li>إمكانية متابعة التطور: <span class="de">Meister</span> و<span class="de">Fachwirt</span> و<span class="de">Betriebswirt</span> (قسم Weiterbildung)، أو الدراسة الجامعية في بعض الحالات وفق الشروط.</li>'+
    '<li>للقادمين بتأشيرة تدريب: بعد النجاح يحق لك عادةً البقاء مدة محددة (حتى 18 شهرًا) للبحث عن عمل يناسب مؤهلك؛ التفاصيل لدى دائرة الأجانب (<span class="de">Ausländerbehörde</span>).</li></ul></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">'+ic('alert',16)+' ما الجوانب الصعبة؟</h3>'+
    '<p class="small" style="line-height:1.95">الراتب في السنة الأولى متواضع، والأوراق والترجمات كثيرة، وقد لا تتوفر المهنة في مدينتك فتضطر للانتقال، واللغة في بيئة العمل تحتاج وقتًا. معظم ذلك يمكن تجاوزه بتحسين اللغة، واختيار مهنة مطلوبة، وشركة تدريب موثوقة، ومعرفة حقوقك قبل التوقيع.</p></div>';
  h += '<div class="card pad-lg" style="border-inline-start:4px solid var(--green)"><h3>الخطوة التالية</h3><p class="small muted" style="margin-top:6px">بعد هذا الشرح: تصفّح المهن المتاحة، ثم ابحث عن مكان تدريب.</p>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn" onclick="ausTab(\'berufe\')">'+ic('grid',15)+' تصفّح جميع المهن</button><button class="btn soft" onclick="ausTab(\'search\')">'+ic('search',15)+' ابحث عن مكان تدريب</button></div></div>';
  h += '<div class="note info">'+ic('info',18)+'<div>المحتوى مبني على «دليل التدريب المهني في ألمانيا» ومصادر رسمية (BIBB، وكالة العمل). الأرقام والشروط تتغير — تحقق من المصدر الرسمي قبل أي قرار.</div></div>';
  return h + '</div>';
}
SCREENS.ausbildung = function(){
  let h = pageHead('ابحث عن تدريب مهني','ابدأ بالشرح، ثم تصفّح المهن، ثم ابحث عن مكانك — الأقسام مرتبة خطوة بخطوة.','Ausbildung');
  h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist" aria-label="أقسام التدريب المهني">'+
    AUS_TABS.map((t,i)=>'<button class="chip'+(AUSTAB===t[0]?' on':'')+'" role="tab" aria-selected="'+(AUSTAB===t[0])+'" onclick="ausTab(\''+t[0]+'\')"><b class="num">'+(i+1)+'</b> '+ic(t[2],13)+' '+esc(t[1])+'</button>').join('')+
  '</div></div>';
  const cur = AUS_TABS.find(t=>t[0]===AUSTAB) || AUS_TABS[0];
  h += '<div class="wrap" style="padding-bottom:30px"><div class="stack-lg">'+
    '<div><h2 style="margin:6px 0 2px">'+esc(cur[1])+'</h2><div class="de tiny muted">'+esc(cur[3])+'</div></div>';
  let body = '';
  try{
    if(AUSTAB==='explain') body = ausExplain();
    else if(AUSTAB==='berufe') body = ausBody(SCREENS.berufe());
    else if(AUSTAB==='search'){ body = ausBody(AUS_ORIG_SEARCH()); body = body.replace(/<\/div>\s*$/, ausFindBox()+'</div>'); }
    else if(AUSTAB==='eq') body = ausBody(SCREENS.eq());
    else if(AUSTAB==='weiter') body = ausBody(SCREENS.weiterbildung());
    else if(AUSTAB==='dual') body = ausBody(SCREENS.dualstudium());
    else if(AUSTAB==='um') body = ausBody(SCREENS.umschulung());
    else if(AUSTAB==='quer') body = ausBody(SCREENS.quereinstieg());
    else if(AUSTAB==='kb') body = ausBody(SCREENS.kb());
  }catch(e){ body = '<div class="note warn">'+ic('alert',18)+'<div>تعذّر عرض هذا القسم. أعد المحاولة أو افتحه من القائمة الجانبية.</div></div>'; }
  h += body.replace(/^<div class="wrap stack-lg"[^>]*>/,'<div class="stack-lg">');
  /* prev / next */
  const i = AUS_TABS.findIndex(t=>t[0]===AUSTAB);
  h += '<div class="row" style="justify-content:space-between; margin-top:10px">'+
    (i>0? '<button class="btn ghost sm" onclick="ausTab(\''+AUS_TABS[i-1][0]+'\')">→ '+esc(AUS_TABS[i-1][1])+'</button>':'<span></span>')+
    (i<AUS_TABS.length-1? '<button class="btn soft sm" onclick="ausTab(\''+AUS_TABS[i+1][0]+'\')">التالي: '+esc(AUS_TABS[i+1][1])+' ←</button>':'')+
  '</div></div></div>';
  return h;
};
