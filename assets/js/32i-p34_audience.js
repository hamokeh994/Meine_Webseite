/* ===== p34_audience.js ===== */
/* ================= السكن · المنح · التطوع — مربعات أوضح وجمل «لمن هذا؟» =================
   - في الصفحة الرئيسية: ثلاثة مربعات كبيرة بدل أزرار صغيرة، وكل واحد يقول لمن يناسب.
   - داخل كل قسم: بطاقة «اختر وضعك» بأمثلة جاهزة (دخل محدود، تمويل من مؤسسات مستقلة، قادم جديد…).
   الأمثلة توجيه عام — الشروط الفعلية تحددها الجهة المسؤولة وتختلف حسب المدينة والحالة. */

const LIFE_TILES = [
  { id:'wohnen',   ic:'home',  t:'السكن والـWG',
    sub:'غرفة بسكن مشترك أو شقة، والأوراق المطلوبة، وكيف تحمي نفسك من النصب. فيه خيارات للي دخله محدود.' },
  { id:'grants',   ic:'award', t:'المنح الدراسية',
    sub:'للي بدو يمول دراسته من مؤسسات ومنح مستقلة — وللي دخله محدود. مع مواعيد التقديم وتجهيز الملف.' },
  { id:'ehrenamt', ic:'heart', t:'التطوع',
    sub:'خبرة ألمانية وشبكة معارف ومرجع (Zeugnis). برامج السنة التطوعية فيها مصروف جيب وتأمين.' }
];
function lifeTiles(){
  return '<div><div class="hubgrouptitle"><h2>الحياة في ألمانيا</h2><span class="bar"></span></div>'+
    '<div class="taskgrid">'+LIFE_TILES.map((t,i)=>
      '<button class="tasktile popin" style="animation-delay:'+(i*60)+'ms" onclick="go(\''+t.id+'\')">'+
        '<span class="tic">'+ic(t.ic,28)+'</span><b>'+esc(t.t)+'</b><span class="tsub">'+esc(t.sub)+'</span></button>').join('')+
    '</div></div>';
}

/* [وسم الوضع, جملة «لمن؟», شرح قصير, أزرار: [نص, onclick] ] */
const AUDIENCE = {
  wohnen:[
    ['دخلي محدود','للي دخله محدود',
     'ابدأ بغرفة في سكن مشترك (WG) — أرخص وأسرع قبولًا. وإن كان دخلك منخفضًا اسأل البلدية عن «Wohngeld» (إعانة السكن) وعن «Wohnberechtigungsschein» (شهادة تتيح شققًا مدعومة). الشروط تختلف حسب المدينة وحجم الأسرة.',
     [['جمل جاهزة للتواصل',"STCAT='wohn';go('saetze')"]]],
    ['وصلت جديد','للقادم الجديد',
     'لا تدفع قبل أن ترى السكن وتوقّع عقدًا. وتأكّد أن المؤجّر يعطيك «Wohnungsgeberbestätigung» — بدونها ما تقدر تسجّل سكنك (Anmeldung) ولا تفتح حسابًا بنكيًا.',
     [['خطوات الوصول',"go('abroad')"]]],
    ['عندي عائلة','للعائلات',
     'ابدأ البحث مبكرًا واجمع كل أوراقك في ملف واحد (هوية، إثبات دخل، SCHUFA). المنافسة على الشقق الكبيرة شديدة، وأي وثيقة ناقصة تضيّع الفرصة.',
     [['الأوراق المطلوبة',"document.querySelector('.card .ticks')&&document.querySelector('.card .ticks').scrollIntoView({behavior:'smooth',block:'center'})"]]]
  ],
  grants:[
    ['دخلي محدود','للي ما معه يمول دراسته',
     'من أسهل المنح: «Deutschlandstipendium» — ٣٠٠ € شهريًا، مفتوحة لكل الجنسيات وما بتسأل عن دخلك ولا دخل أهلك. التقديم عبر جامعتك.',
     [['طابق المنح لوضعي',"gStage(1)"]]],
    ['تمويل من مؤسسات مستقلة','للي بدو يمول دراسته من جهات خارجية',
     'مؤسسات مثل هاينريش بول، كونراد أديناور، فريدريش إيبرت، أفيسينا وغيرها تموّل الطلاب حسب معاييرها (تفوّق، نشاط مجتمعي، خلفية). لكل واحدة شروط وموعد مختلف — اقرأها قبل أن تقدّم.',
     [['شوف المنح المناسبة',"gStage(1)"]]],
    ['لسا أحضّر ملفي','للي بدو يجهّز ملفه ومقابلته',
     'أغلب الرفض بسبب ملف ناقص أو رسالة دافع عامة، لا بسبب ضعف المتقدّم. جهّز الأوراق ورسالة الدافع والتقرير من أستاذ قبل الموعد بشهرين.',
     [['جهّز ملفي',"gStage(2)"]]]
  ],
  vol:[
    ['وضعي المادي صعب','للي وضعه المادي صعب',
     'برامج السنة التطوعية الداخلية (FSJ / BFD) فيها غالبًا مصروف جيب وتأمين، وأحيانًا سكن وطعام. اسأل المنظمة صراحةً عن الدعم المالي قبل ما تقرر.',
     [['برامج داخل ألمانيا',"VOLF='inland';go('volunteer')"]]],
    ['بدي خبرة ألمانية','للي بدو مرجع ألماني قبل التدريب',
     'التطوع في Diakonie أو Tafel يعطيك ممارسة لغوية يومية وشبكة معارف ومرجعًا (Zeugnis) يساعدك عند التقديم على Ausbildung.',
     [['افتح Diakonie و Tafel',"go('ehrenamt')"]]],
    ['بدي تجربة قصيرة','للي بدو يجرّب قبل ما يلتزم',
     'معسكرات التطوع القصيرة (Workcamps) من أسبوعين لبضعة أشهر — مناسبة كتجربة أولى قبل الالتزام بسنة كاملة.',
     [['معسكرات قصيرة',"VOLF='camp';go('volunteer')"]]]
  ]
};
function audienceCard(key){
  const rows = AUDIENCE[key]; if(!rows) return '';
  return '<div class="card pad-lg audcard"><div class="row" style="justify-content:space-between; align-items:baseline"><h3>مين أنت؟ اختر وضعك</h3><span class="tiny">أمثلة للتوجيه — الشروط الفعلية تحددها الجهة المسؤولة</span></div>'+
    '<div class="audgrid">'+rows.map(r=>
      '<div class="audit"><span class="pill blue">'+esc(r[0])+'</span><b>'+esc(r[1])+'</b><p>'+esc(r[2])+'</p>'+
      '<div class="row">'+r[3].map(b=>'<button class="btn soft sm" onclick="'+b[1]+'">'+esc(b[0])+'</button>').join('')+'</div></div>').join('')+
    '</div></div>';
}
/* أدرج البطاقة في أول المحتوى داخل كل شاشة */
function withAudience(id, key){
  const f = SCREENS[id]; if(!f) return;
  const after = f.after;
  SCREENS[id] = function(a){
    const h = f(a);
    const m = h.match(/<div class="wrap stack-lg"[^>]*>/);
    return m ? h.replace(m[0], m[0]+audienceCard(key)) : h;
  };
  if(after) SCREENS[id].after = after;
}
withAudience('wohnen','wohnen');
withAudience('grants','grants');
withAudience('ehrenamt','vol');
withAudience('volunteer','vol');
