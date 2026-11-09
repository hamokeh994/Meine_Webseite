/* ===== p39_home_v2.js =====
   النسخة 2 من الصفحة الرئيسية: ست بطاقات كبيرة تنفتح بالضغط، بطاقة «مسيرتي الشخصية» في الأسفل،
   قائمة جانبية بخمس مجموعات، بحث بأيقونة في الشريط العلوي، وصفحة Praktikum.
   النسخة القديمة محفوظة في dist/karriere-navigator-v1.html (وفي git: v1-before-redesign). */

/* ---------- شخصيات مرسومة (ليست صورًا حقيقية) ---------- */
const HV2_AV = {
  job:'<circle cx="28" cy="22" r="9" fill="#C68642"/><path d="M19 20c0-7 18-7 18 0-4-3-14-3-18 0z" fill="#2B1B12"/><path d="M11 56c0-13 7-18 17-18s17 5 17 18z" fill="#0B2A5B"/><circle cx="42" cy="36" r="6" fill="none" stroke="#F2A900" stroke-width="2.4"/><path d="M46 40l6 6" stroke="#F2A900" stroke-width="2.6" stroke-linecap="round"/>',
  aus:'<circle cx="28" cy="24" r="9" fill="#F1C7A0"/><path d="M19 22c0-9 18-9 18 0 0 5-1 8-1 8-1-5-4-7-8-7s-7 2-8 7c0 0-1-3-1-8z" fill="#7A3E1D"/><path d="M10 56c0-13 8-18 18-18s18 5 18 18z" fill="#B45309"/><path d="M40 30l5 14M37 44l8-2" stroke="#475569" stroke-width="3" stroke-linecap="round"/>',
  stu:'<circle cx="28" cy="24" r="9" fill="#8D5524"/><path d="M19 22c0-8 18-8 18 0-4-3-14-3-18 0z" fill="#111"/><path d="M10 56c0-13 8-18 18-18s18 5 18 18z" fill="#C2335F"/><path d="M12 16l16-7 16 7-16 7z" fill="#12355B"/><path d="M20 20v5c0 2 4 3 8 3s8-1 8-3v-5" fill="none" stroke="#12355B" stroke-width="2"/>',
  cv:'<circle cx="26" cy="23" r="9" fill="#F1C7A0"/><path d="M17 21c0-9 18-9 18 0 0 6-2 9-2 9-1-6-3-8-7-8s-6 2-7 8c0 0-2-3-2-9z" fill="#7A3E1D"/><path d="M8 56c0-13 8-18 18-18s18 5 18 18z" fill="#0F8A5F"/><rect x="36" y="28" width="15" height="21" rx="2" fill="#fff" stroke="#0B2A5B" stroke-width="1.6"/><path d="M39 34h9M39 39h9M39 44h5" stroke="#0B2A5B" stroke-width="1.6" stroke-linecap="round"/>',
  iv:'<circle cx="28" cy="24" r="9" fill="#E0AC84"/><path d="M18 24c-1-11 21-11 20 0-2-5-5-7-10-7s-8 2-10 7z" fill="#B8791E"/><path d="M9 56c0-13 8-18 19-18s19 5 19 18z" fill="#475569"/><path d="M17 26v-3a11 11 0 0 1 22 0v3" fill="none" stroke="#111" stroke-width="2.2"/><rect x="14" y="25" width="5" height="8" rx="2" fill="#111"/><rect x="37" y="25" width="5" height="8" rx="2" fill="#111"/>',
  ask:'<circle cx="28" cy="23" r="9" fill="#D9A066"/><path d="M19 21c1-8 17-8 18 0-3-3-15-3-18 0z" fill="#3B2314"/><path d="M10 56c0-13 8-18 18-18s18 5 18 18z" fill="#1F5FBF"/><text x="38" y="20" font-size="15" font-weight="700" fill="#F2A900" font-family="sans-serif">?</text>'
};
const HV2_CARDS = [
  { k:'job', bg:'accent', t:'أبحث عن شغل', sub:'وظائف فعلية، مواقع التوظيف، Praktikum', items:[
    ['jobs','search','بحث عن وظيفة','وظائف حقيقية من وكالة العمل الألمانية'],
    ['plattformen','globe','مواقع التوظيف','LinkedIn وXING وStepStone: ماذا تجد في كل واحد'],
    ['praktikum','bolt','Praktikum (تدريب قصير)','مصادر لمن يريد تجربة قصيرة قبل القرار'],
    ['volunteer','heart','التطوع','زر مباشر لصفحة التقديم عند كل منظمة، داخل ألمانيا وخارجها ومعسكرات قصيرة']] },
  { k:'aus', bg:'warning', t:'أبحث عن تدريب مهني (Ausbildung)', sub:'راتب من أول يوم + شهادة مهنية', items:[
    ['ausbildung','search','دوّر على Ausbildung','أماكن تدريب حقيقية من الموقع الرسمي'],
    ['berufe','grid','كل المهن','مدة، راتب، شروط، وكل مهنة بصفحتها'],
    ['dualstudium','cap','دراسة مزدوجة','جامعة وشركة معًا بعقد وراتب'],
    ['eq','shield','تأهيل تمهيدي (EQ)','تدريب عملي طويل يوصلك إلى مكان تدريب'],
    ['umschulung','bolt','Umschulung','شهادة مهنية جديدة بتمويل بعد استشارة'],
    ['weiterbildung','award','Weiterbildung','Meister وFachwirt وTechniker بعد الشهادة'],
    ['quereinstieg','compass','Quereinstieg','الانتقال إلى مجال جديد بخبرتك']] },
  { k:'stu', bg:'success', t:'أبحث عن دراسة جامعية (Studium)', sub:'تخصصات، جامعات، منح', items:[
    ['studium','search','ابحث عن جامعة','جامعات وHochschulen حسب الولاية، تخصصات بالعربية، ANABIN وZAB'],
    ['grants','award','المنح الدراسية','منح حقيقية وكيف تجهّز ملفك'],
    ['abroad','globe','طريقك إلى ألمانيا','الأوراق واللغة والتأشيرة واعتراف الشهادة']] },
  { k:'cv', bg:'success', t:'أجهّز ملفّ التقديم', sub:'سيرة، رسالة، متابعة الطلبات', items:[
    ['cv','doc','السيرة الذاتية (CV)','ابنِها أو حسّن سيرتك، Word وPDF'],
    ['bewerbung','mail','رسالة التقديم (Anschreiben)','رسالة جاهزة حسب إعلان الشغل'],
    ['tailor','bolt','سيرة ورسالة من إعلان','الصق الإعلان وتطلع لك نسخة مخصّصة'],
    ['tracker','list','سجلّ تقديماتي','قائمة بكل مكان قدّمت عليه: التاريخ والحالة (بانتظار، مقابلة، رفض، قبول)']] },
  { k:'iv', bg:'pro', t:'أتدرّب على المقابلة', sub:'أسئلة، أجوبة، جمل، راتب', items:[
    ['interview','mic','تمرّن سؤالًا بسؤال','تجاوب وتشوف تقييم'],
    ['ivbank','words','بنك الأسئلة مع الأجوبة','لماذا يسألونها ومثال جواب'],
    ['saetze','words','جمل ألمانية جاهزة','للمقابلة والهاتف والدوائر'],
    ['gehalt','award','قارن الرواتب','الراتب المعتاد لمهنتك']] },
  { k:'ask', bg:'accent', t:'لست متأكدًا ماذا أختار', sub:'نساعدك تعرف المسار الأنسب', items:[
    ['assess','compass','اكتشف شو يناسبك','أسئلة قليلة ثم نقترح عليك المهن الأقرب'],
    ['wege','map','أي طريق أمشي؟','مقارنة التدريب والدراسة وغيرها']] }
];
const HV2_MORE = [
  ['worldmap','globe','خريطة الفروقات','المسافة والساعة والطقس لحد برلين'],
  ['wohnen','home','السكن والـWG','وين تدور وكيف تحمي حالك'],
  ['volunteer','heart','منظمات التطوع','قائمة المنظمات بروابطها الرسمية'],
  ['dashboard','grid','لوحتي','جاهزيتك ونتائج مهنك'],
  ['roadmap','map','خطتي','مراحلك من البداية للشغل'],
  ['achievements','award','إنجازاتي','نقاطك ومستواك']
];

let HV2_OPEN = 0;
function hv2Toggle(i){
  const el = document.getElementById('hv2c'+i); if(!el) return;
  const was = el.classList.contains('on');
  document.querySelectorAll('.hv2card.on').forEach(x=>x.classList.remove('on'));
  if(!was) el.classList.add('on');
  HV2_OPEN = was ? -1 : i;
}
function hv2More(){ const el = document.getElementById('hv2more'); if(el) el.classList.toggle('on'); }

function hv2Card(c,i){
  return '<div class="hv2card'+(i===HV2_OPEN?' on':'')+'" id="hv2c'+i+'">'+
    '<button class="hv2h" onclick="hv2Toggle('+i+')" aria-expanded="'+(i===HV2_OPEN)+'">'+
      '<span class="hv2av" style="background:var(--bg-'+c.bg+')"><svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">'+HV2_AV[c.k]+'</svg></span>'+
      '<span class="hv2t"><b>'+esc(c.t)+'</b><span>'+esc(c.sub)+'</span></span><span class="chev"></span></button>'+
    '<div class="hv2b">'+c.items.map(it=>
      '<button class="hv2i" onclick="go(\''+it[0]+'\')"><span class="hv2ic">'+ic(it[1],17)+'</span><span><b>'+esc(it[2])+'</b><span>'+esc(it[3])+'</span></span>'+ic('arrow',14)+'</button>').join('')+'</div></div>';
}

/* ---------- مسيرتي الشخصية ---------- */
function journeySteps(){
  const done = id => { try{ return !!itemDone(id); }catch(e){ return false; } };
  return [
    { ok:!!S.status,            y:'حدّدت وضعي',                 n:'حدّد وين عايش',              go:'home' },
    { ok:!!S.assessDone,        y:'أنهيت «اكتشف مهنتك»',        n:'اكتشف مهنتك',                go:'assess' },
    { ok:done('berufe'),        y:'حفظت مهنة',                  n:'احفظ مهنة تعجبك',            go:'berufe' },
    { ok:done('cv'),            y:'بدأت سيرتي الذاتية',          n:'ابدأ سيرتك الذاتية',         go:'cv' },
    { ok:done('bewerbung'),     y:'كتبت رسالة تقديم',            n:'اكتب رسالة التقديم',         go:'bewerbung' },
    { ok:done('interview'),     y:'تمرّنت على المقابلة',         n:'تمرّن على المقابلة',         go:'interview' },
    { ok:done('tracker'),       y:'سجّلت أول تقديم',             n:'سجّل أول تقديم في «سجلّ تقديماتي»', go:'tracker' },
    { ok:done('language'),      y:'حدّدت مستوى لغتي',            n:'حدّد مستوى لغتك الألمانية',  go:'language' }
  ];
}
function journeyCard(){
  const st = journeySteps(), dn = st.filter(s=>s.ok).length, pct = Math.round(dn/st.length*100);
  const next = st.find(s=>!s.ok);
  let top = '';
  if(S.assessDone){
    let list = []; try{ list = matchAll().slice(0,2); }catch(e){}
    top = '<div class="jsec">أقرب مهنة لك</div>'+list.map((r,i)=>
      '<button class="jmatch" onclick="go(\'career\',\''+r.c.id+'\')">'+ic('check',15)+'<span>'+esc(r.c.ar)+'</span><em>توافق '+num(Math.round(r.score))+'%</em></button>').join('');
  } else {
    top = '<div class="jsec">أقرب مهنة لك</div><div class="jempty">لم تكتشف مهنتك بعد. ثلاث دقائق وتظهر لك أقرب المهن.</div>'+
      '<button class="btn soft block" style="margin-top:8px" onclick="go(\'assess\')">'+ic('compass',16)+' اكتشف مهنتك</button>';
  }
  const y = st.filter(s=>s.ok), n = st.filter(s=>!s.ok);
  return '<section class="jcard" aria-label="مسيرتي الشخصية">'+
    '<div class="jhead"><span class="jic">'+ic('map',20)+'</span><span><b>مسيرتي الشخصية</b><span class="small muted">'+num(dn)+' من '+num(st.length)+' خطوات</span></span>'+
      (typeof miniRing==='function'?'<span style="margin-inline-start:auto">'+miniRing(pct,52)+'</span>':'')+'</div>'+
    top+
    (y.length?'<div class="jsec">ما أنجزته</div>'+y.map(s=>'<div class="jrow ok">'+ic('check',16,2.4)+'<span>'+esc(s.y)+'</span></div>').join(''):'')+
    (n.length?'<div class="jsec">ما تبقّى</div>'+n.map(s=>'<button class="jrow todo" onclick="go(\''+s.go+'\')"><i class="jdot"></i><span>'+esc(s.n)+'</span></button>').join(''):
      '<div class="jrow ok" style="margin-top:8px">'+ic('check',16,2.4)+'<b>أنهيت كل الخطوات — ما شاء الله</b></div>')+
    (next?'<button class="jnext" onclick="go(\''+next.go+'\')">'+ic('arrow',15)+'<span>خطوتك التالية: <b>'+esc(next.n)+'</b></span></button>':'')+
  '</section>';
}

/* ---------- الصفحة الرئيسية ---------- */
SCREENS.home = function(){
  if(!S.status && !STATUS_SKIPPED){
    return statusBoxes()+
      '<div class="wrap" style="text-align:center; padding-bottom:30px"><button class="linkbtn" onclick="STATUS_SKIPPED=true;rerender()">تخطّى — وريني كل شي</button></div>';
  }
  let h = S.status ? statusBar() : '<div class="wrap"><div class="statusbar popin"><span class="sb-txt"><b>ما حدّدت وين عايش</b></span><span class="sb-actions"><button class="btn soft sm" onclick="STATUS_SKIPPED=false;rerender()">حدّد هلق</button></span></div></div>';
  h += '<div class="wrap stack-lg" style="padding-top:8px; padding-bottom:30px">';
  h += '<div class="homehero"><h1>أهلين! شو بدك نعمل اليوم؟</h1><p>اضغط على هدفك وبتشوف كل الخيارات تحته.</p></div>';
  h += '<div class="hv2list">'+HV2_CARDS.map(hv2Card).join('')+'</div>';
  h += '<div class="hv2small"><button onclick="go(\'task\',\'german\')">'+ic('lang',20)+'<b>ألماني</b></button>'+
       '<button onclick="go(\'task\',\'papers\')">'+ic('shield',20)+'<b>إقامة وأوراق</b></button></div>';
  h += journeyCard();
  h += '<div class="hv2morewrap" id="hv2more"><button class="hv2morebtn" onclick="hv2More()"><span class="chev"></span> المزيد</button>'+
    '<div class="hv2morebody">'+HV2_MORE.map(it=>'<button class="hv2i" onclick="go(\''+it[0]+'\')"><span class="hv2ic">'+ic(it[1],17)+'</span><span><b>'+esc(it[2])+'</b><span>'+esc(it[3])+'</span></span>'+ic('arrow',14)+'</button>').join('')+
    '<button class="hv2i" onclick="moreSheet()"><span class="hv2ic">'+ic('grid',17)+'</span><span><b>كل الأقسام</b><span>القائمة الكاملة بمجموعاتها</span></span>'+ic('arrow',14)+'</button></div></div>';
  h += '<div class="note info">'+ic('info',18)+'<div><b>قاعدتنا:</b> ما منخترع وظائف ولا شركات ولا رواتب. كل معلومة من جهة رسمية، وكل بحث يفتح المصدر مباشرة.</div></div>';
  h += '</div>';
  return h;
};

/* ---------- Praktikum ---------- */
PLAIN.praktikum = ['Praktikum (تدريب قصير)','مصادر لمن يريد تجربة مهنة قبل القرار.','praktikum تدريب عملي internship'];
SCREENS.praktikum = function(){
  let h = pageHead('Praktikum — تدريب عملي قصير','تجربة من أسبوعين إلى بضعة أشهر داخل شركة، تفيدك لتعرف المهنة وتكوّن علاقات وتقوّي طلب التدريب لاحقًا.','Praktikum');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="stack">'+
    '<button class="taskrow strong" onclick="SEARCH.term=\'\';SEARCH.art=\'34\';go(\'jobs\')"><span><b>ابحث في وكالة العمل الألمانية</b><span class="sub">فتح البحث على نوع «تدريب عملي» مباشرة، اكتب المهنة أو المدينة</span></span>'+ic('arrow',16)+'</button>'+
    '<a class="taskrow" href="https://www.lehrstellen-radar.de/" target="_blank" rel="noopener"><span><b>Lehrstellenradar (الحِرَف)</b><span class="sub">يذكر الموقع أنه يضم أماكن Praktikum في مهن الحِرَف إلى جانب أماكن التدريب</span></span>'+ic('link',16)+'</a>'+
    '</div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">كيف تجد Praktikum بسرعة</h3><ul class="ticks">'+
    '<li>اتصل بالشركة أو ارسل Initiativbewerbung: رسالة قصيرة مع سيرتك تسأل فيها عن Praktikum.</li>'+
    '<li>حدّد المدة بوضوح، مثل أسبوعين أو شهر، واذكر لماذا تريد هذه المهنة.</li>'+
    '<li>اسأل في الشركة هل التدريب مدفوع وهل يعطونك شهادة تدريب (Praktikumsbescheinigung) في النهاية.</li>'+
    '<li>إن كنت تتلقى دعمًا من Jobcenter أو وكالة العمل، اسأل مستشارك قبل البدء.</li>'+
  '</ul></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">جملة جاهزة</h3><p class="de" style="font-size:1.02rem">Gerne würde ich ein Praktikum in Ihrem Betrieb absolvieren.</p><p class="small muted">يسعدني أن أنجز تدريبًا عمليًا في شركتكم.</p></div>';
  h += '<div class="row"><button class="btn soft" onclick="go(\'cv\')">'+ic('doc',16)+' جهّز سيرتك</button><button class="btn ghost" onclick="go(\'bewerbung\')">'+ic('mail',16)+' اكتب رسالة</button></div>';
  h += '</div>';
  return h;
};

/* ---------- القائمة الجانبية: خمس مجموعات + مراجع ---------- */
const NAV_G = {
    'ابدأ':['res_de','res_eu','res_outside','home','dashboard','assess','wege','roadmap'],
    'مهن وتدريب':['berufe','ausbildung','studium','dualstudium','eq','praktikum','umschulung','weiterbildung','quereinstieg','grants'],
    'شغل وتقديم':['jobs','plattformen','cv','tailor','bewerbung','tracker','interview','ivbank','gehalt'],
    'ألماني':['deutsch','language','glossary','saetze'],
    'حياتي بألمانيا':['wohnen','ehrenamt','volunteer','permits','abroad','worldmap']
};
function navRegroup(){
  const G = NAV_G;
  if(!NAV.some(n=>n.id==='praktikum')){
    const i = NAV.findIndex(n=>n.id==='eq');
    NAV.splice(i<0?NAV.length:i+1,0,{ id:'praktikum', ar:'Praktikum', icon:'bolt', grp:'مهن وتدريب' });
  }
  const g = {}; Object.keys(G).forEach(k=>G[k].forEach(id=>g[id]=k));
  NAV.forEach(n=>{ n.grp = g[n.id] || 'مراجع'; });
  const rank = {}; Object.keys(G).forEach(k=>G[k].forEach((id,i)=>rank[id]=i));
  const gi = Object.keys(G);
  NAV.sort((a,b)=>{
    const ga = gi.indexOf(a.grp), gb = gi.indexOf(b.grp);
    const A = ga<0?99:ga, B = gb<0?99:gb;
    return A!==B ? A-B : ((rank[a.id]!=null?rank[a.id]:99)-(rank[b.id]!=null?rank[b.id]:99));
  });
  Object.assign(NAV_GROUP_IC, { 'ابدأ':'compass','مهن وتدريب':'cap','شغل وتقديم':'doc','ألماني':'lang','حياتي بألمانيا':'home','مراجع':'book' });
  if(typeof NAVOPEN!=='undefined'){ ['ابدأ','مهن وتدريب','شغل وتقديم','ألماني','حياتي بألمانيا','مراجع'].forEach(k=>{ if(!(k in NAVOPEN)) NAVOPEN[k] = (k==='ابدأ'); }); }
}
navRegroup();
(function(){ const _ng = navGroups; navGroups = function(){ if(NAV.some(n=>!(n.grp in NAV_G) && n.grp!=='مراجع')) navRegroup(); return _ng(); }; })();

/* ---------- بحث بأيقونة بجانب «حسابي» ---------- */
function openSearch(){
  openSheet('<h3 style="margin-bottom:10px">ابحث في الموقع</h3>'+
    '<div id="hv2search"><label class="searchbox">'+ic('search',20)+
    '<input id="siteSearch" type="search" autocomplete="off" placeholder="فيزا، CV، مقابلة، سكن…" oninput="siteSearchRender(this.value)" aria-label="بحث بكل الموقع"></label>'+
    '<div class="searchres" id="searchRes"></div></div>'+
    '<button class="btn ghost block" style="margin-top:14px" onclick="closeSheet()">إغلاق</button>');
  setTimeout(()=>{ const i = document.getElementById('siteSearch'); if(i) i.focus(); },60);
}
(function(){
  const _go = go;
  go = function(id,arg,opts){ if(document.getElementById('hv2search')) closeSheet(); return _go(id,arg,opts); };
})();

/* ---------- نافذة الإنجاز: مرة واحدة فقط في الجلسة، والباقي في «إنجازاتي» ---------- */
(function(){
  let shown = false;
  ['achCelebrate','achCelebrateBig'].forEach(n=>{
    const f = window[n]; if(typeof f!=='function') return;
    window[n] = function(){ if(shown) return; shown = true; return f.apply(this,arguments); };
  });
})();

/* ---------- صفحة المهن: أول 6 مهن + «اعرض الباقي»، وطيّ التصدير، ورابط Praktikum ---------- */
let BF_ALL = false;
function bfShowAll(){ BF_ALL = true; bfRefresh(); }
(function(){
  const LIM = 6;
  const _list = bfListHtml;
  bfListHtml = function(){
    const free = !BFQ && BFCAT==='all' && BFDUR==='all' && !BFONLY;
    if(!free || BF_ALL) return _list();
    const _f = bfFiltered, st = bfState();
    bfFiltered = function(){
      const all = _f();
      return all.filter(b=>st.saved[b.id]).concat(all.filter(b=>!st.saved[b.id])).slice(0,LIM);
    };
    let h; try{ h = _list(); } finally { bfFiltered = _f; }
    const total = _f().length;
    h = h.replace(/^<p class="small muted"[^>]*>.*?<\/p>/, '<p class="small muted" style="margin:2px 0 12px">أول '+num(LIM)+' من '+num(total)+' مهنة — ابحث أو اختر مجالًا لتضييق الاختيار</p>');
    return h + '<button class="btn soft block" style="margin-top:14px" onclick="bfShowAll()">اعرض الباقي ('+num(total-LIM)+' مهنة)</button>';
  };
  const _scr = SCREENS.berufe;
  SCREENS.berufe = function(){
    BF_ALL = false;
    let h = _scr.apply(this, arguments);
    h = h.replace('<div class="card pad"><div class="row" style="flex-wrap:wrap"><button class="btn soft sm" onclick="bfPrintList()"',
      '<details class="acc"><summary>طباعة وتصدير وقائمة المقارنة</summary><div class="body"><div class="row" style="flex-wrap:wrap"><button class="btn soft sm" onclick="bfPrintList()"');
    h = h.replace('</p></div><div id="bfResults">', '</p></div></details><div id="bfResults">');
    h = h.replace('<div class="statrow">', '<button class="taskrow strong" onclick="go(\'praktikum\')"><span><b>تبحث فقط عن Praktikum؟</b><span class="sub">مصادر وخطوات لتجربة مهنة بتدريب عملي قصير</span></span>'+ic('arrow',16)+'</button><div class="statrow">');
    return h;
  };
})();
