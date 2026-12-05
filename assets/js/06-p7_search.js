/* ===== p7_search.js ===== */
/* ================= مركز البحث ================= */
const SEARCH = { term:'', ort:'', umkreis:'25', art:'1', zeit:[], adv:false };
const RADII = [['0','في المدينة فقط'],['5','5 كم'],['10','10 كم'],['25','25 كم'],['50','50 كم'],['100','100 كم']];
const ZEIT = [['vz','Vollzeit — دوام كامل'],['tz','Teilzeit — دوام جزئي'],['mj','Minijob — عمل محدود'],['ho','Homeoffice — عمل عن بُعد']];
const ART = [['1','وظيفة (Arbeit)'],['4','تدريب مهني ودراسة مزدوجة (Ausbildung / Duales Studium)'],['34','تدريب عملي / Werkstudent (Praktikum)']];

function sTerm(v){ SEARCH.term = v; }
function sOrt(v){ SEARCH.ort = v; }
function sSet(k,v){ SEARCH[k]=v; rerender(); }
function sZeit(v){
  const i = SEARCH.zeit.indexOf(v);
  if(i<0) SEARCH.zeit.push(v); else SEARCH.zeit.splice(i,1);
  rerender();
}
function searchNote(){
  return '<div class="note info">'+ic('info',18)+'<div><b>كيف يعمل البحث هنا؟</b> هذه المنصة لا تملك قاعدة وظائف ولا تخزّن أي إعلان. أنت تختار الفلاتر بالعربية، ونحن نبني لك رابط البحث الرسمي ونفتحه في موقع الجهة نفسها. لذلك كل نتيجة تراها هي نتيجة حقيقية من المصدر، بتاريخها وشروطها.</div></div>';
}
function currentUrl(){
  return baUrl({ was:SEARCH.term, wo:SEARCH.ort||userOrt(), umkreis:SEARCH.umkreis, art:SEARCH.art, zeit:SEARCH.zeit });
}
function searchFilters(showArt){
  const ort = SEARCH.ort || userOrt();
  let h = '<div class="card pad-lg stack">';
  h += '<div class="field"><label for="q">ماذا تبحث؟</label>'+
    '<input class="inp" id="q" value="'+esc(SEARCH.term)+'" placeholder="اسم المهنة بالألماني — مثال: Fachkraft für Lagerlogistik" oninput="sTerm(this.value)">'+
    '<span class="help">اكتبه بالألماني لتحصل على نتائج. لا تعرف الاسم؟ اختر من المهن المقترحة تحت.</span></div>';
  h += '<div class="field"><label for="o">أين؟</label>'+
    '<input class="inp" id="o" value="'+esc(ort)+'" placeholder="المدينة أو الرمز البريدي — مثال: Hamburg أو 20095" oninput="sOrt(this.value)"></div>';
  h += '<div class="field"><label>نصف القطر</label><div class="row">'+
    RADII.map(r=>'<button class="chip '+(SEARCH.umkreis===r[0]?'on':'')+'" onclick="sSet(\'umkreis\',\''+r[0]+'\')">'+esc(r[1])+'</button>').join('')+'</div></div>';
  if(showArt){
    h += '<div class="field"><label>نوع الفرصة</label><div class="row">'+
      ART.map(a=>'<button class="chip '+(SEARCH.art===a[0]?'on':'')+'" onclick="sSet(\'art\',\''+a[0]+'\')">'+esc(a[1])+'</button>').join('')+'</div></div>';
  }
  h += '<details class="acc"><summary>فلاتر إضافية (Weitere Filter)</summary><div class="body">'+
    '<div class="field"><label>وقت العمل</label><div class="row">'+
      ZEIT.map(z=>'<button class="chip '+(SEARCH.zeit.includes(z[0])?'on':'')+'" onclick="sZeit(\''+z[0]+'\')">'+esc(z[1])+'</button>').join('')+'</div></div>'+
    '<p class="tiny" style="margin-top:12px">الترتيب (الأحدث / الأقرب / الأكثر صلة) والفلاتر التفصيلية الأخرى موجودة داخل موقع وكالة العمل نفسه بعد فتح البحث — لم نكرّرها هنا حتى لا نعدك بفلتر لا نستطيع تطبيقه.</p>'+
  '</div></details>';
  h += '</div>';
  return h;
}
function suggestChips(filterFn, label){
  const list = CAREERS.filter(filterFn);
  const ranked = S.assessDone ? matchAll().filter(r=>filterFn(r.c)).slice(0,10).map(r=>r.c) : list.slice(0,10);
  return '<div><h3 style="margin-bottom:10px">'+esc(label)+'</h3><div class="row">'+
    ranked.map(c=>'<button class="chip" onclick="SEARCH.term=\''+js(c.search)+'\';rerender()">'+esc(c.ar)+'</button>').join('')+'</div></div>';
}

/* ---------- وظائف ---------- */
SCREENS.jobs = function(){
  let h = pageHead('البحث عن وظيفة','اختر بالعربية، وافتح النتائج الحقيقية في وكالة العمل الاتحادية — أكبر قاعدة وظائف رسمية في ألمانيا.','Jobsuche');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += searchNote();
  h += searchFilters(true);
  h += '<div class="card pad-lg"><div class="srcline" style="margin-bottom:8px">'+ic('link',12)+'<span>Bundesagentur für Arbeit — arbeitsagentur.de</span><span class="dot-s"></span><span>آخر تحقق: '+num(CHECKED)+'</span></div>'+
    '<b style="font-family:var(--font-display)">البحث الذي سيُفتح</b>'+
    '<p class="small muted" style="margin-top:6px">المهنة: <b>'+esc(SEARCH.term||'(كل المهن)')+'</b> · المكان: <b>'+esc(SEARCH.ort||userOrt()||'(كل ألمانيا)')+'</b> · نصف القطر: <b>'+esc((RADII.find(r=>r[0]===SEARCH.umkreis)||['','—'])[1])+'</b> · النوع: <b>'+esc((ART.find(a=>a[0]===SEARCH.art)||['','—'])[1])+'</b>'+(SEARCH.zeit.length?' · وقت العمل: <b>'+esc(SEARCH.zeit.map(z=>(ZEIT.find(x=>x[0]===z)||[])[1]).join('، '))+'</b>':'')+'</p>'+
    '<div class="row" style="margin-top:14px">'+extLink(currentUrl(),'افتح البحث الحقيقي')+
    '<button class="btn ghost sm" onclick="copyText(\''+js(currentUrl())+'\',\'تم نسخ رابط البحث\')">انسخ الرابط</button></div></div>';
  if(S.assessDone) h += suggestChips(c=>true, 'مقترحة لك حسب تشخيصك');   /* the generic «مهن شائعة» block was removed on request */
  h += '<div><h2 style="margin-bottom:12px">مصادر رسمية أخرى</h2><div class="stack">'+
    srcCard('mig')+srcCard('eures')+srcCard('now')+'</div></div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>احذر من أي جهة تطلب مالًا مقابل «تأمين عقد عمل» أو «Ausbildung مضمون». البحث في وكالة العمل و<span class="de">Ausbildung.de</span> وغرف IHK مجاني بالكامل.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- Ausbildung ---------- */
SCREENS.ausbildung = function(){
  SEARCH.art = '4';
  let h = pageHead('ابحث عن Ausbildung','التدريب المهني: تعمل في شركة وتدرس في مدرسة مهنية، براتب من اليوم الأول.','Ausbildungsplatz');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += searchNote();
  h += searchFilters(false);
  h += '<div class="card pad-lg"><div class="srcline" style="margin-bottom:8px">'+ic('link',12)+'<span>Bundesagentur für Arbeit — فلتر Ausbildung / Duales Studium</span><span class="dot-s"></span><span>آخر تحقق: '+num(CHECKED)+'</span></div>'+
    '<p class="small muted">المهنة: <b>'+esc(SEARCH.term||'(كل المهن)')+'</b> · المكان: <b>'+esc(SEARCH.ort||userOrt()||'(كل ألمانيا)')+'</b> · نصف القطر: <b>'+esc((RADII.find(r=>r[0]===SEARCH.umkreis)||['','—'])[1])+'</b></p>'+
    '<div class="row" style="margin-top:14px">'+extLink(baUrl({was:SEARCH.term, wo:SEARCH.ort||userOrt(), umkreis:SEARCH.umkreis, art:'4'}),'افتح أماكن التدريب الحقيقية')+'</div></div>';
  h += suggestChips(c=>c.p.includes('ausbildung'), S.assessDone?'مهن تدريب مقترحة لك':'مهن تدريب شائعة');
  h += '<div class="card pad-lg"><h3>Ausbildung.de</h3><p class="small muted" style="margin-top:6px">موقع متخصص فيه مئات الآلاف من الإعلانات وصفحة شرح لكل مهنة. فلتر المدينة عندهم يعمل داخل الموقع نفسه، لذلك ننسخ لك اسم المهنة بالألماني ثم تلصقه في خانة البحث.</p>'+
    '<div class="row" style="margin-top:12px">'+extLink('https://www.ausbildung.de/suche/','افتح Ausbildung.de', true)+
    (SEARCH.term?'<button class="btn soft sm" onclick="copyText(\''+js(SEARCH.term)+'\',\'تم نسخ اسم المهنة — الصقه في خانة البحث\')">انسخ اسم المهنة</button>':'')+'</div>'+
    srcTag('Ausbildung.de','https://www.ausbildung.de/suche/')+'</div>';
  h += '<div class="grid c2">'+
    '<div class="card"><h3 style="margin-bottom:8px">التوقيت</h3><ul class="ticks"><li>معظم أماكن التدريب تبدأ في <span class="de">Februar</span> و<span class="de">August</span>.</li><li>التقديم المثالي بين <span class="de">November</span> و<span class="de">Mai</span>.</li><li>الشركات الكبيرة تفتح التقديم أبكر.</li><li>أماكن متأخرة يبدأ التقديم لها من <span class="de">Juni</span> إلى <span class="de">Dezember</span>.</li></ul><p class="tiny" style="margin-top:8px">المصدر: الدليل المرفق</p></div>'+
    '<div class="card"><h3 style="margin-bottom:8px">طرق لا يستخدمها أغلب المتقدمين</h3><ul class="ticks"><li>راسل الشركات مباشرة (<span class="de">Initiativbewerbung</span>) دون انتظار إعلان.</li><li>اطلب من غرفة IHK أو HWK قائمة الشركات المعتمدة للتدريب في منطقتك.</li><li>فعّل التنبيهات البريدية في كل موقع تبحث فيه.</li></ul><div class="row" style="margin-top:10px">'+extLink('https://www.ihk.de/','افتح IHK',true)+'</div></div>'+
  '</div>';
  h += '<div class="note info">'+ic('info',18)+'<div>قبل التقديم: راجع <button class="linkbtn" onclick="go(\'kb\')">قائمة الوثائق الأساسية</button> و<button class="linkbtn" onclick="go(\'cv\')">حلّل سيرتك الذاتية</button>. الشركات ترفض كثيرًا بسبب ملف ناقص، لا بسبب المتقدم نفسه.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- Studium ---------- */
SCREENS.studium = function(){
  let h = pageHead('ابحث عن Studium','التخصصات الجامعية في ألمانيا — عبر المصادر الرسمية فقط، لأن البرامج وشروط القبول تتغير كل فصل.','Studiengangsuche');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note info">'+ic('info',18)+'<div><b>لماذا لا يوجد بحث بفلاتر هنا؟</b> بحث Hochschulkompass وبحث وكالة العمل للدراسة لا يدعمان الروابط الجاهزة بفلاتر مسبقة. بدل أن نتظاهر بأن الفلتر يعمل، ننسخ لك كلمة البحث ونفتح لك الصفحة الرسمية مباشرة. أي قائمة تخصصات نكتبها نحن ستصبح قديمة — والقائمة الرسمية لا تصبح.</div></div>';
  h += '<div class="card pad-lg stack">'+
    '<div class="field"><label for="st">التخصص الذي تريده</label><input class="inp" id="st" value="'+esc(SEARCH.term)+'" placeholder="مثال: Informatik أو Maschinenbau أو Betriebswirtschaftslehre" oninput="sTerm(this.value)"></div>'+
    '<div class="row">'+
      (SEARCH.term?'<button class="btn soft" onclick="copyText(\''+js(SEARCH.term)+'\',\'تم نسخ التخصص — الصقه في خانة البحث\')">انسخ التخصص</button>':'')+
      extLink('https://www.hochschulkompass.de/studium/studiengangsuche.html','افتح Hochschulkompass')+
      extLink('https://web.arbeitsagentur.de/studiensuche/','بحث وكالة العمل عن الدراسة', true)+
    '</div>'+
    srcTag('Hochschulkompass — مؤتمر رؤساء الجامعات الألمانية','https://www.hochschulkompass.de/')+
  '</div>';
  h += suggestChips(c=>c.p.includes('studium')||c.p.includes('dual'), 'تخصصات مرتبطة بالمهن في المنصة');
  h += '<div class="grid c2">'+
    '<div class="card"><h3 style="margin-bottom:8px">قبل أي شيء: هل شهادتك معترف بها؟</h3><p class="small muted">تحقق من شهادتك الثانوية أو الجامعية وجامعتك في قاعدة anabin التابعة لمؤتمر وزراء التعليم. هذه الخطوة تسبق التقديم على أي جامعة.</p><div class="row" style="margin-top:10px">'+extLink('https://anabin.kmk.org/anabin.html','افتح anabin',true)+'</div></div>'+
    '<div class="card"><h3 style="margin-bottom:8px">Duales Studium</h3><p class="small muted">دراسة جامعية + عقد عمل براتب في شركة. تُنشر أماكنه غالبًا كإعلانات شركات — ابحث عنها في وكالة العمل ضمن فلتر Ausbildung / Duales Studium.</p><div class="row" style="margin-top:10px"><button class="btn soft sm" onclick="SEARCH.art=\'4\';go(\'ausbildung\')">افتح بحث Duales Studium</button></div></div>'+
  '</div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>شروط القبول (<span class="de">Numerus Clausus</span>، مستوى اللغة، الفصل التحضيري <span class="de">Studienkolleg</span>) تختلف بين جامعة وأخرى وتتغير سنويًا. اعتمد على صفحة الجامعة الرسمية وحدها، وليس على أي ملخص — بما فيه هذا.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- بطاقة مصدر ---------- */
function srcCard(id){
  const s = SOURCES.find(x=>x.id===id); if(!s) return '';
  return '<div class="src"><span style="flex:none; margin-top:3px; color:var(--secondary)">'+ic('link',17)+'</span>'+
    '<div style="flex:1"><b>'+esc(s.name)+'</b><div class="small muted">'+esc(s.ar)+'</div>'+
    '<p class="small" style="margin-top:6px">'+esc(s.note)+'</p>'+
    '<div class="srcline">آخر تحقق: '+num(CHECKED)+'</div>'+
    '<div class="row" style="margin-top:10px">'+extLink(s.url,'افتح المصدر',true)+'</div></div></div>';
}
