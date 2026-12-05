/* ===== p29_simple_home.js ===== */
/* ================= الصفحة الرئيسية المبسّطة (مسودة) =================
   فكرة واحدة: كل شخص يعرف فورًا وين يضغط.
   - أول مرة: سؤال واحد "وين عايش؟"
   - بعدها: بحث + خطوتك التالية + ٦ أزرار مهام كبيرة
   - كل الأقسام القديمة (٣٣) موجودة تحت "كل الأقسام" وبالبحث — ولا شي انحذف
   النسخة القديمة محفوظة بـ SCREENS.home_old للمقارنة. */

SCREENS.home_old = SCREENS.home;

/* أسماء مبسّطة بلهجة عادية + كلمات بحث (عربي / ألماني / إنجليزي) لكل قسم */
const PLAIN = {
  assess:       ['اكتشف شو يناسبك', 'جاوب على كم سؤال وبنقلك شو المهن الأقرب إلك.', 'مهنة تشخيص اختبار ميول orientierung'],
  wege:         ['أي طريق أمشي فيه؟', 'بنقارنلك الطرق (تدريب، دراسة، وغيرها) وبنساعدك تختار.', 'مسار تدريب دراسة bildungsweg'],
  berufe:       ['شوف المهن', 'لكل مهنة: شو بتعمل، قديش مدتها، وشو لازم تعرف.', 'مهن ausbildung beruf وظيفة تخصص'],
  dualstudium:  ['دراسة وشغل مع بعض', 'بتدرس وبتشتغل بنفس الوقت وبتقبض راتب.', 'duales studium دراسة مزدوجة'],
  quereinstieg: ['بدّل مجالك', 'بدك تشتغل بمجال جديد؟ شوف كيف.', 'quereinstieg تغيير مجال'],
  weiterbildung:['طوّر حالك بعد الشهادة', 'Meister و Fachwirt وغيرها: شو بتحتاج وكيف بتمول.', 'weiterbildung meister ترقية'],
  umschulung:   ['تعلّم مهنة جديدة', 'شهادة مهنية بمجال تاني بتمويل من الدولة.', 'umschulung إعادة تأهيل'],
  eq:           ['تدريب تمهيدي بالشركة', 'تجربة طويلة بالشركة بتوصّلك لمكان تدريب.', 'einstiegsqualifizierung eq'],
  jobs:         ['دوّر على شغل', 'بحث حقيقي على موقع وكالة العمل الألمانية.', 'وظيفة شغل عمل job stelle arbeit'],
  ausbildung:   ['دوّر على تدريب مهني', 'أماكن تدريب حقيقية من الموقع الرسمي.', 'ausbildung تدريب اوسبيلدونغ'],
  studium:      ['دوّر على دراسة جامعية', 'دوّر على التخصصات بالجامعات الألمانية.', 'studium جامعة تخصص دراسة'],
  plattformen:  ['مواقع تانية للشغل', 'LinkedIn و XING وغيرها: شو بتلاقي بكل وحدة.', 'linkedin xing indeed stepstone kununu'],
  grants:       ['منح دراسية', 'منح حقيقية وكيف تجهّز ملفك.', 'منحة stipendium scholarship'],
  cv:           ['اعمل سيرتك الذاتية (CV)', 'بنساعدك تكتبها وتحمّلها Word أو PDF بالشكل الألماني.', 'سيرة cv lebenslauf'],
  bewerbung:    ['اكتب رسالة التقديم', 'رسالة جاهزة على حسب إعلان الشغل.', 'رسالة تقديم anschreiben bewerbung'],
  tracker:      ['تابع طلباتك', 'سجّل كل طلب قدّمت عليه وشو صار فيه.', 'طلبات متابعة tracker'],
  interview:    ['تمرّن على المقابلة', 'سؤال سؤال، تجاوب وبتشوف تقييم.', 'مقابلة interview vorstellungsgespräch'],
  ivbank:       ['أسئلة المقابلات مع أجوبتها', 'أسئلة حقيقية، ليش بيسألوها، ومثال جواب.', 'اسئلة مقابلة fragen'],
  saetze:       ['جمل ألمانية جاهزة', 'جمل بتنقال فعلًا بالشغل والدوائر والهاتف.', 'جمل sätze عبارات'],
  gehalt:       ['قارن الرواتب', 'شوف الراتب العادي لمهنتك من مواقع رسمية.', 'راتب gehalt salary'],
  permits:      ['أنواع الإقامة', 'كل نوع إقامة وشو بيسمحلك فيه، مع نص المادة.', 'اقامة تصريح aufenthalt aufenthaltstitel visa'],
  abroad:       ['طريقك إلى ألمانيا', 'الخطوات العملية، قائمة الأوراق، التأشيرة والمصادر الرسمية.', 'تأشيرة فيزا visa قدوم سفارة طريق ألمانيا'],
  kb:           ['دليل التدريب المهني', 'ملخص مرتب: الأوراق والبحث والسكن والدعم المالي.', 'دليل ausbildung'],
  deutsch:      ['تعلّم ألماني', 'خطة عملية من الألماني العادي لألماني مهنتك.', 'لغة ألماني deutsch lernen'],
  language:     ['ألماني الشغل', 'كلمات أساسية لكل مجال حسب مستواك.', 'berufsdeutsch لغة مهنية'],
  glossary:     ['قاموس المهن', 'مصطلحات كل المجالات عربي/ألماني مع بطاقات حفظ.', 'قاموس مصطلحات glossary'],
  wohnen:       ['سكن', 'وين تدور، شو الأوراق، وكيف تحمي حالك من النصب.', 'سكن بيت شقة wg wohnung miete'],
  ehrenamt:     ['تطوّع', 'أسرع طريق لشبكة معارف وممارسة لغة.', 'تطوع ehrenamt'],
  volunteer:    ['منظمات التطوع', 'قائمة المنظمات بروابطها الرسمية.', 'منظمات تطوع fsj bfd'],
  roadmap:      ['خطتي', 'مراحلك من البداية للشغل، بقائمة مهام.', 'خطة roadmap'],
  dashboard:    ['لوحتي', 'نسبة جاهزيتك وخطوتك الجاية.', 'لوحة جاهزية dashboard'],
  sources:      ['المصادر الرسمية', 'كل رابط استخدمناه مع تاريخ التحقق.', 'مصادر روابط'],
  legal:        ['حقوق النشر', 'الإشعارات القانونية.', 'حقوق legal'],
  impressum:    ['Impressum', 'بيانات صاحب الموقع.', 'impressum بيانات'],
  datenschutz:  ['Datenschutz', 'كيف نتعامل مع بياناتك.', 'خصوصية datenschutz بيانات']
};

/* ٦ مهام رئيسية + كل مهمة شو بتحتوي */
const TASKS = [
  { id:'know',   ic:'compass', t:'ما بعرف شو بدي أشتغل', sub:'جاوب على كم سؤال وبنقلك شو بيناسبك.',
    items:['assess','wege','berufe','dualstudium','quereinstieg'] },
  { id:'search', ic:'search',  t:'بدي دوّر على شغل أو تدريب', sub:'بحث حقيقي على مواقع رسمية.',
    items:['jobs','ausbildung','studium','plattformen','eq','umschulung','weiterbildung','grants'] },
  { id:'docs',   ic:'doc',     t:'بدي جهّز أوراق التقديم', sub:'سيرة ذاتية ورسالة تقديم.',
    items:['cv','bewerbung','tracker'] },
  { id:'iv',     ic:'mic',     t:'عندي مقابلة', sub:'تمرّن وجهّز حالك.',
    items:['interview','ivbank','saetze','gehalt'] },
  { id:'papers', ic:'shield',  t:'الإقامة والتأشيرة والأوراق', sub:'شو بتحتاج حسب وضعك.',
    items:['permits'] },
  { id:'german', ic:'lang',    t:'بدي أتعلّم ألماني', sub:'تعلّم وتمرّن وجمل جاهزة.',
    items:['deutsch','language','glossary','saetze'] }
];
const LIFE_ITEMS = ['wohnen','ehrenamt','volunteer'];

function plainTitle(id){ return PLAIN[id] ? PLAIN[id][0] : id; }

/* ---------- بحث بكل الموقع ---------- */
function siteSearchRender(q){
  const box = document.getElementById('searchRes'); if(!box) return;
  q = (q||'').trim().toLowerCase();
  if(!q){ box.innerHTML=''; return; }
  const hits = Object.keys(PLAIN).filter(id=>{
    const p = PLAIN[id];
    return (p[0]+' '+p[1]+' '+p[2]+' '+id).toLowerCase().includes(q);
  }).slice(0,8);
  box.innerHTML = hits.length
    ? hits.map(id=>'<button class="taskrow" onclick="go(\''+id+'\')"><span><b>'+esc(PLAIN[id][0])+'</b><span class="sub">'+esc(PLAIN[id][1])+'</span></span>'+ic('arrow',16)+'</button>').join('')
    : '<p class="small muted">ما لقينا شي بهالكلمة. جرّب كلمة تانية، أو افتح «كل الأقسام» تحت.</p>';
}
function searchBox(){
  return '<div><label class="searchbox">'+ic('search',22)+
    '<input id="siteSearch" type="search" autocomplete="off" placeholder="دوّر على أي شي... (فيزا، CV، مقابلة، سكن)" oninput="siteSearchRender(this.value)" aria-label="بحث بكل الموقع"></label>'+
    '<div class="searchres" id="searchRes"></div></div>';
}

/* ---------- أزرار المهام ---------- */
function taskTile(t,i){
  return '<button class="tasktile popin" style="animation-delay:'+(i*60)+'ms" onclick="go(\'task\',\''+t.id+'\')">'+
    '<span class="tic">'+ic(t.ic,28)+'</span>'+
    '<b>'+esc(t.t)+'</b>'+
    '<span class="tsub">'+esc(t.sub)+'</span>'+
  '</button>';
}

let STATUS_SKIPPED = false;

SCREENS.home = function(){
  /* أول زيارة: سؤال واحد فقط */
  if(!S.status && !STATUS_SKIPPED){
    return statusBoxes()+
      '<div class="wrap" style="text-align:center; padding-bottom:30px"><button class="linkbtn" onclick="STATUS_SKIPPED=true;rerender()">تخطّى — وريني كل شي</button></div>';
  }
  const top = S.assessDone ? matchAll().slice(0,3) : null;
  let h = S.status ? statusBar() : '<div class="wrap"><div class="statusbar popin"><span class="sb-txt"><b>ما حدّدت وين عايش</b></span><span class="sb-actions"><button class="btn soft sm" onclick="STATUS_SKIPPED=false;rerender()">حدّد هلق</button></span></div></div>';

  h += '<div class="wrap stack-lg" style="padding-top:8px; padding-bottom:30px">';
  h += '<div class="homehero"><h1>أهلين! شو بدك نعمل اليوم؟</h1><p>خطوة وراء خطوة: من أول سؤال لحد ما تقدّم على شغلك أو تدريبك بألمانيا.</p></div>';
  h += searchBox();
  h += nbaCard();

  h += '<div><div class="taskgrid">'+TASKS.map(taskTile).join('')+'</div></div>';

  h += '<button class="wm-promo" onclick="go(\'worldmap\')"><span class="wm-promo-ic">'+ic('globe',26)+'</span>'+
    '<span class="wm-promo-t"><b>خريطة الفروقات</b><span>اضغط على بلدك وشوف المسافة والساعة والطقس لحد برلين — وجرّب تحدّي الخريطة.</span></span>'+
    '<span class="wm-promo-go">'+ic('arrow',18)+'</span></button>';

  if(top){
    h += '<div><div class="row" style="justify-content:space-between; margin-bottom:12px"><h2>أقرب ثلاث مهن إلك</h2><button class="linkbtn" onclick="go(\'results\')">كل النتائج</button></div>'+
      '<div class="grid c3">'+ top.map((r,i)=>resultMini(r,i)).join('') +'</div></div>';
  }

  h += typeof lifeTiles==='function' ? lifeTiles() : '';

  /* كل الأقسام القديمة — مرتبة بمجموعات، لا شي ضايع */
  const groups = visibleHubs();
  const total = groups.reduce((n,g)=>n+g.items.length,0);
  h += '<details class="acc allsec"><summary>شوف كل الأقسام ('+num(total)+')</summary><div class="body stack">'+
    groups.map(g=>'<div><div class="hubgrouptitle"><h3>'+esc(g.g)+'</h3><span class="bar"></span></div>'+
      '<div class="stack" style="gap:8px">'+g.items.map(it=>'<button class="taskrow" onclick="go(\''+it.id+'\')"><span><b>'+esc(plainTitle(it.id)!==it.id?plainTitle(it.id):it.ar)+'</b><span class="sub">'+esc((PLAIN[it.id]||[])[1]||it.sub)+'</span></span>'+ic('arrow',16)+'</button>').join('')+'</div></div>').join('')+
    '</div></details>';

  h += '<div class="note info">'+ic('info',18)+'<div><b>قاعدتنا:</b> ما منخترع وظائف ولا شركات ولا رواتب. كل معلومة من جهة رسمية، وكل بحث بيفتحلك موقع الجهة نفسها.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- صفحة مهمة: قائمة واضحة بخطوات/أقسام ---------- */
SCREENS.task = function(id){
  const t = TASKS.find(x=>x.id===id) || TASKS[0];
  let items = t.items.slice();
  let h = pageHead(esc(t.t), esc(t.sub), 'خطوة واحدة بكل مرة');
  h += '<div class="wrap stack" style="padding-bottom:30px">';
  if(t.id==='papers'){
    const st = S.status ? STATUS_LABEL[S.status] : null;
    h += st
      ? '<button class="taskrow strong" onclick="go(\''+st.id+'\')"><span><b>دليلك حسب وضعك: '+esc(st.ar)+'</b><span class="sub">خطوات مرتبة من الأول للآخر، مع الجهات الرسمية.</span></span>'+ic('arrow',16)+'</button>'
      : '<div class="note warn">'+ic('alert',18)+'<div>الأوراق بتختلف حسب وين عايش. <button class="linkbtn" onclick="STATUS_SKIPPED=false;S.status=null;save();go(\'home\')">حدّد وضعك أول</button></div></div>';
    items = items.filter(x=>!(STATUS_HIDE[S.status]||[]).includes(x));
  }
  h += items.map(x=>'<button class="taskrow" onclick="go(\''+x+'\')"><span><b>'+esc(plainTitle(x))+'</b><span class="sub">'+esc((PLAIN[x]||[])[1]||'')+'</span></span>'+ic('arrow',16)+'</button>').join('');
  h += '<button class="btn ghost block" style="margin-top:10px" onclick="go(\'home\')">رجوع للرئيسية</button></div>';
  return h;
};
