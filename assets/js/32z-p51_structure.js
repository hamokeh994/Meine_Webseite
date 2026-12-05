/* ===== p51 · New site structure =====
   6 main sections (home cards -> section pages), duplicated pages merged into tabbed hubs, sidebar trimmed to what matters.
   Nothing is deleted from the data/content: merged pages stay reachable (as tabs) and every old go('id') link still works. */

/* ---- 0) dead code: the old home (kept in memory only "for comparison", never linked) ---- */
try{ delete SCREENS.home_old; }catch(e){}

/* ---- 1) tabbed hubs: several old pages -> one page with tabs. Old ids stay valid (they render the hub on their tab). ---- */
function hubBody(html){ const i = html.search(/<div class="wrap stack(-lg)?"/); return i>0 ? html.slice(i) : html; }
const HUB_OF = {};            // screen id -> visible nav id of its hub
const HUB_ORIG = {};          // screen id -> the original (un-hubbed) screen function
function makeHub(def){
  const orig = {};
  def.tabs.forEach(t=>{ orig[t[0]] = SCREENS[t[0]]; HUB_ORIG[t[0]] = SCREENS[t[0]]; HUB_OF[t[0]] = def.nav; });
  def.tabs.forEach(t=>{
    const id = t[0], f = function(arg){
      let h = pageHead(def.title, def.sub, def.eyebrow);
      h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist">'+
        def.tabs.map((x,i)=>'<button class="chip'+(x[0]===id?' on':'')+'" role="tab" aria-selected="'+(x[0]===id)+'" onclick="go(\''+x[0]+'\')">'+ic(x[2],13)+' '+esc(x[1])+'</button>').join('')+'</div></div>';
      let body = '';
      try{ body = hubBody(orig[id](arg)); }catch(e){ body = '<div class="wrap"><div class="note warn">'+ic('alert',18)+'<div>تعذّر عرض هذا القسم.</div></div></div>'; }
      return h + body;
    };
    f.after = orig[id] && orig[id].after;
    SCREENS[id] = f;
  });
}
makeHub({ nav:'deutsch', title:'ألماني', eyebrow:'Deutsch', sub:'تعلّم، الألمانية المهنية، المعجم، وجمل جاهزة — في مكان واحد.',
  tabs:[['deutsch','تعلّم الألمانية','lang'],['language','الألمانية المهنية','bolt'],['glossary','المعجم المهني','book'],['saetze','جمل جاهزة','words']] });
makeHub({ nav:'jobs', title:'البحث عن شغل', eyebrow:'Jobsuche', sub:'ابحث في المصدر الرسمي، أو افتح منصات الإعلانات.',
  tabs:[['jobs','بحث عن وظيفة','search'],['plattformen','منصات البحث','globe']] });
makeHub({ nav:'interview', title:'المقابلة', eyebrow:'Vorstellungsgespräch', sub:'تمرّن سؤالًا بسؤال، أو تصفّح بنك الأسئلة مع الأجوبة.',
  tabs:[['interview','تمرّن سؤالًا بسؤال','mic'],['ivbank','بنك الأسئلة','words']] });
makeHub({ nav:'ehrenamt', title:'التطوع', eyebrow:'Ehrenamt & Freiwilligendienst', sub:'دليل التطوع، ومنظمات التطوع مع أزرار التقديم المباشر.',
  tabs:[['ehrenamt','دليل التطوع','heart'],['volunteer','منظمات التطوع','heart']] });
makeHub({ nav:'dashboard', title:'مسيرتي', eyebrow:'Mein Weg', sub:'لوحتك وخطتك وإنجازاتك.',
  tabs:[['dashboard','لوحتي','grid'],['roadmap','خطتي','map'],['achievements','إنجازاتي','award']] });

/* ---- 2) section landing pages ---- */
const SECS = [
  { id:'s_start', ar:'ابدأ من هنا', icon:'compass', de:'Orientierung', go:null,
    sub:'اعرف مهنتك ومسارك، وتابع تقدّمك.',
    items:[['assess','compass','اكتشف مهنتك','اختبار قصير يرتّب لك المهن الأقرب'],['wege','map','أي مسار يناسبني؟','تدريب، دراسة، تأهيل أم تغيير مهنة'],['dashboard','grid','مسيرتي','لوحتك وخطتك وإنجازاتك']] },
  { id:'ausbildung', ar:'تدريب مهني', icon:'cap', de:'Ausbildung', go:'ausbildung',
    sub:'شرح، المهن، البحث عن مكان، الدراسة المزدوجة، التأهيل وكل ما يخص التدريب.', items:null,
    chips:['شرح Ausbildung','جميع المهن','دوّر على مكان','دراسة مزدوجة','Weiterbildung','دليل التدريب المهني'] },
  { id:'s_study', ar:'دراسة جامعية', icon:'cap', de:'Studium', go:null,
    sub:'ابحث عن جامعة، تحقق من شهادتك، وابحث عن منحة.',
    items:[['studium','search','ابحث عن جامعة','حسب الولاية والنوع، تخصصات بالعربية، ANABIN و ZAB'],['grants','award','المنح الدراسية','منح حقيقية وكيف تجهّز ملفك'],['dualstudium','cap','الدراسة المزدوجة','جامعة وشركة معًا بعقد وراتب']] },
  { id:'s_work', ar:'شغل وتقديم', icon:'doc', de:'Bewerbung', go:null,
    sub:'ابحث عن شغل، جهّز ملفك، قدّم، وتدرّب على المقابلة.',
    items:[['jobs','search','البحث عن شغل','المصدر الرسمي ومنصات الإعلانات'],['cv','doc','السيرة الذاتية','أنشئ، خصّص أو حلّل سيرتك'],['tailor','bolt','سيرة ورسالة من إعلان','الصق الإعلان وتطلع لك نسخة مخصّصة'],['bewerbung','mail','رسالة التقديم','Anschreiben جاهزة'],['tracker','list','سجلّ تقديماتي','تاريخ وحالة كل طلب'],['interview','mic','المقابلة','تمرّن وبنك الأسئلة'],['gehalt','award','مقارنة الرواتب','مصادر حقيقية و kununu']] },
  { id:'deutsch', ar:'ألماني', icon:'lang', de:'Deutsch', go:'deutsch',
    sub:'تعلّم، الألمانية المهنية، المعجم وجمل جاهزة.', items:null, chips:['تعلّم','ألمانية مهنية','معجم','جمل جاهزة'] },
  { id:'s_life', ar:'إقامة ووصول', icon:'globe', de:'Ankommen', go:null,
    sub:'من القرار إلى الوصول: خطوات، تأشيرات، إقامة، سكن وتطوع.',
    items:[['abroad','globe','طريقك إلى ألمانيا','8 خطوات + قائمة أوراقك'],['permits','shield','الإقامة والتأشيرة والأوراق','دليلك حسب وضعك، أنواع الإقامة'],['visa','globe','أنواع التأشيرات','8 أنواع بشروطها وروابطها'],['arrival','list','بعد الوصول — التسجيل','Anmeldung، بنك، تأمين، Steuer-ID'],['wohnen','home','السكن والـWG','غرفة وشقة'],['ehrenamt','heart','التطوع','دليل ومنظمات'],['worldmap','map','خريطة الفروقات','الفرق بين بلدك وألمانيا']] }
];
SECS.forEach(s=>{
  if(!s.items) return;                      // sections whose page is a hub of its own
  SCREENS[s.id] = function(){
    let h = pageHead(s.ar, s.sub, s.de);
    h += '<div class="wrap stack-lg" style="padding-bottom:30px"><div class="taskgrid">'+
      s.items.map(i=>'<button class="tasktile" onclick="go(\''+i[0]+'\')"><span class="tic">'+ic(i[1],26)+'</span><b>'+esc(i[2])+'</b><span class="small muted">'+esc(i[3])+'</span></button>').join('')+'</div></div>';
    return h;
  };
});
if(typeof PLAIN!=='undefined'){ SECS.forEach(s=>{ if(s.items) PLAIN[s.id]=[s.ar,s.sub,s.ar+' '+s.de]; }); }

/* ---- 3) new home: six section cards (each opens its own section page) ---- */
function homeSecCard(s){
  const target = s.go || s.id;
  const chips = s.chips || (s.items||[]).slice(0,4).map(i=>i[2]);
  return '<button class="hsec" onclick="go(\''+target+'\')"><span class="hsic">'+ic(s.icon,28)+'</span>'+
    '<span class="hsbody"><b>'+esc(s.ar)+'</b><span class="de tiny">'+esc(s.de)+'</span><span class="small muted">'+esc(s.sub)+'</span>'+
    '<span class="hschips">'+chips.slice(0,5).map(c=>'<span>'+esc(c)+'</span>').join('')+'</span></span><span class="hsgo">'+ic('arrow',18)+'</span></button>';
}
SCREENS.home = function(){
  if(!S.status && !STATUS_SKIPPED){
    return statusBoxes()+
      '<div class="wrap" style="text-align:center; padding-bottom:30px"><button class="linkbtn" onclick="STATUS_SKIPPED=true;rerender()">تخطّى — وريني كل شي</button></div>';
  }
  let h = S.status ? statusBar() : '<div class="wrap"><div class="statusbar popin"><span class="sb-txt"><b>ما حدّدت وين عايش</b></span><span class="sb-actions"><button class="btn soft sm" onclick="STATUS_SKIPPED=false;rerender()">حدّد هلق</button></span></div></div>';
  h += '<div class="wrap stack-lg" style="padding-top:8px; padding-bottom:30px">';
  h += '<div class="homehero"><h1>أهلين! شو بدك نعمل اليوم؟</h1><p>اختر قسمًا — كل قسم له صفحته وخياراته.</p></div>';
  h += '<div class="hseclist">'+SECS.map(homeSecCard).join('')+'</div>';
  h += journeyCard();
  h += '<div class="row" style="justify-content:center; gap:14px; flex-wrap:wrap"><button class="linkbtn" onclick="go(\'sources\')">المصادر الرسمية</button><button class="linkbtn" onclick="go(\'legal\')">حقوق النشر والاستخدام</button></div>';
  h += '<div class="note info">'+ic('info',18)+'<div><b>قاعدتنا:</b> ما منخترع وظائف ولا شركات ولا رواتب. كل معلومة من جهة رسمية، وكل بحث يفتح المصدر مباشرة.</div></div>';
  return h + '</div>';
};

/* ---- 4) sidebar: fewer, clearer groups ---- */
(function(){
  Object.keys(NAV_G).forEach(k=>delete NAV_G[k]);
  Object.assign(NAV_G, {
    'ابدأ من هنا':['home','assess','wege','dashboard','roadmap','achievements'],
    'تدريب مهني':['ausbildung','berufe','kb','weiterbildung','dualstudium','eq','praktikum','umschulung','quereinstieg'],
    'دراسة جامعية':['s_study','studium','grants'],
    'شغل وتقديم':['s_work','jobs','plattformen','cv','tailor','bewerbung','tracker','interview','ivbank','gehalt'],
    'ألماني':['deutsch','language','glossary','saetze'],
    'إقامة ووصول':['s_life','abroad','permits','res_de','res_eu','res_outside','visa','arrival','wohnen','ehrenamt','volunteer','worldmap']
  });
  /* hidden from the sidebar (still reachable: they are tabs / cards inside the pages above) */
  window.NAV_HIDE = new Set(['achievements','roadmap','berufe','kb','weiterbildung','dualstudium','eq','praktikum','umschulung','quereinstieg','plattformen','tailor','ivbank','language','glossary','saetze','res_de','res_eu','res_outside','volunteer','visa','arrival']);
  [['s_study','دراسة جامعية — نظرة عامة','cap'],['s_work','شغل وتقديم — نظرة عامة','doc'],['s_life','إقامة ووصول — نظرة عامة','globe']].forEach(a=>{ if(!NAV.find(n=>n.id===a[0])) NAV.push({ id:a[0], ar:a[1], icon:a[2], grp:'' }); });
  const rename = { dashboard:['مسيرتي','map'], jobs:['البحث عن شغل','search'], interview:['المقابلة','mic'], deutsch:['ألماني','lang'], ehrenamt:['التطوع','heart'], ausbildung:['كل التدريب المهني','cap'], permits:['الإقامة والتأشيرة والأوراق','shield'], abroad:['طريقك إلى ألمانيا','globe'] };
  NAV.forEach(n=>{ if(rename[n.id]){ n.ar = rename[n.id][0]; n.icon = rename[n.id][1]; } });
  Object.assign(NAV_GROUP_IC, { 'ابدأ من هنا':'compass','تدريب مهني':'cap','دراسة جامعية':'cap','شغل وتقديم':'doc','ألماني':'lang','إقامة ووصول':'globe','مراجع':'book' });
  /* the previous wrapper re-groups whenever an item has an unknown group */
  navRegroup();
  const _ng = navGroups;
  navGroups = function(){ return _ng().map(g=>({ name:g.name, items:g.items.filter(n=>!NAV_HIDE.has(n.id)) })).filter(g=>g.items.length); };
  /* highlight the hub's visible item while one of its tabs is open */
  const _nl = navListHtml;
  navListHtml = function(){ const c = CURRENT; if(HUB_OF[c]) CURRENT = HUB_OF[c]; try{ return _nl(); } finally{ CURRENT = c; } };
  ['ابدأ من هنا','تدريب مهني','دراسة جامعية','شغل وتقديم','ألماني','إقامة ووصول'].forEach(k=>{ if(typeof NAVOPEN!=='undefined' && !(k in NAVOPEN)) NAVOPEN[k] = false; });
})();
