/* ===== p53 · Flow v2: progress + back, "شيء آخر", arrival as a step line, study page tabs ===== */

/* ---------- progress line + back button for the guided questions ---------- */
function flowProgress(step){
  const names = ['وضعك','هدفك','خياراتك'];
  return '<div class="flowprog" aria-label="مراحل الأسئلة">'+names.map((n,i)=>{
    const st = i+1<step ? 'done' : (i+1===step ? 'on' : '');
    return '<span class="fp '+st+'"><i>'+(i+1<step?'✓':(i+1))+'</i><em>'+n+'</em></span>'+(i<names.length-1?'<span class="fpl'+(i+1<step?' done':'')+'"></span>':'');
  }).join('')+'</div>';
}
function flowBackBtn(fn){ return '<button class="btn ghost sm flowback" onclick="'+fn+'">→ رجوع</button>'; }

FLOW_GOALS.aus.icon = 'bolt'; FLOW_GOALS.study.ar = 'دراسة جامعية'; FLOW_GOALS.study.sub = 'ابحث عن جامعة وتخصص، وتحقق من شهادتك';
FLOW_GOALS.work.sub = 'ابحث عن وظيفة وجهّز ملفك للتقديم';
FLOW_GOALS.aus.sub  = 'تعلّم مهنة براتب: ابحث عن مكان تدريب وجهّز ملفك';
FLOW_GOALS.other = { ar:'شيء آخر', icon:'compass', sub:'دراسة مزدوجة، تأهيل تمهيدي، Weiterbildung، تغيير المهنة', de:'Weitere Wege', opts:[] };

SCREENS.home = function(){
  const loc = flowLoc();
  let h = '<div class="wrap flowwrap">'+flowProgress(loc?2:1);
  if(!loc){
    h += '<div class="flowq"><h1>وين عايش حاليًا؟</h1><p class="muted">نحدّد لك الخيارات الصحيحة حسب مكانك.</p></div>'+
      '<div class="flowbtns two">'+
        '<button class="flowbig" onclick="flowSetLoc(\'in\')"><span class="fic">'+ic('home',28)+'</span><b>جوّا ألمانيا</b><span class="small muted">أعيش في ألمانيا الآن</span></button>'+
        '<button class="flowbig" onclick="flowSetLoc(\'out\')"><span class="fic">'+ic('globe',28)+'</span><b>برّا ألمانيا</b><span class="small muted">أعيش خارج ألمانيا</span></button>'+
      '</div>';
  } else {
    h += '<div class="flowq"><h1>بشو حابب أساعدك؟</h1><p class="muted">اختر هدفك وبنفتح لك الخيارات المناسبة.</p>'+
      '<p class="flowloc">'+ic(loc==='in'?'home':'globe',15)+' أنت <b>'+(loc==='in'?'جوّا':'برّا')+' ألمانيا</b> · <button class="linkbtn" onclick="flowChangeLoc()">غيّر</button></p></div>'+
      '<div class="flowbtns four">'+['work','aus','study','other'].map(k=>{ const g=FLOW_GOALS[k];
        return '<button class="flowbig" onclick="flowGoal(\''+k+'\')"><span class="fic">'+ic(g.icon,28)+'</span><b>'+esc(g.ar)+'</b><span class="small muted">'+esc(g.sub)+'</span></button>'; }).join('')+'</div>'+
      '<div class="flowfoot">'+flowBackBtn('flowChangeLoc()')+'</div>';
  }
  return h + '</div>';
};
const _flowGoalOld = flowGoal;
flowGoal = function(g){ if(g==='other'){ S.flow = { goal:'other' }; save(); go('other'); } else _flowGoalOld(g); };
const _flowScreenOld = SCREENS.flow;
SCREENS.flow = function(g){
  const h = _flowScreenOld(g);
  const i = h.indexOf('<div class="wrap stack-lg"');
  if(i<0) return h;
  const head = h.slice(0,i), body = h.slice(i);
  return head + '<div class="wrap"><div class="flowtop">'+flowBackBtn("go('home')")+flowProgress(3)+'</div></div>' + body;
};

/* ---------- «شيء آخر»: squares to move between + two tabs ---------- */
const OTH = [
  { k:'dual',  ar:'الدراسة المزدوجة', de:'Duales Studium', icon:'cap',   sub:'جامعة وشركة معًا بعقد وراتب', screens:['dualstudium'], cmp:null },
  { k:'eq',    ar:'التأهيل التمهيدي + Praktikum', de:'EQ · Praktikum', icon:'shield', sub:'تدريب عملي يوصلك إلى مكان تدريب', screens:['eq','praktikum'], cmp:['eq','prak'] },
  { k:'weiter',ar:'Weiterbildung', de:'Fachwirt · Betriebswirt · Meister', icon:'award', sub:'التأهيل والترقّي بعد الشهادة المهنية', screens:['weiterbildung'], cmp:['weiter'] },
  { k:'um',    ar:'Umschulung + تغيير المهنة', de:'Umschulung · Quereinstieg', icon:'bolt', sub:'مهنة جديدة بشهادة أو بدونها', screens:['umschulung','quereinstieg'], cmp:['um','quer'] }
];
var OTHSEL = 'dual', OTHTAB = 'info';
function othPick(k){ OTHSEL = k; OTHTAB = 'info'; rerender(); }
function othTab(t){ OTHTAB = t; rerender(); }
const OTH_SEARCH_TITLE = /Wie starte ich|Offizielle Quellen|المصادر الرسمية|التمويل — من يدفع|ابحث في وكالة|مدارس ومعاهد|تنبيه: الأسعار|البحث عن دراسة مزدوجة|كيف تجد Praktikum|جهّز سيرتك/;
function othSplit(screenId){
  const html = SCREENS[screenId]();
  const d = new DOMParser().parseFromString('<div id="r">'+html+'</div>','text/html').getElementById('r');
  const wrap = d.querySelector('.wrap.stack-lg, .wrap.stack');
  const info = [], search = [];
  if(!wrap) return { info:[html], search:[] };
  [...wrap.children].forEach(c=>{
    const t = (c.querySelector('h1,h2,h3')||{}).textContent || c.textContent.slice(0,60);
    const isSearch = c.id==='dualSearch' || c.id==='wbiList' || OTH_SEARCH_TITLE.test(t) || (c.classList.contains('stack') && c.querySelector('a[target]') && !c.classList.contains('card'));
    (isSearch ? search : info).push(c.outerHTML);
  });
  return { info:info, search:search };
}
function othCompare(keys){
  if(!keys) return '';
  const base = WEGE_TABLE.find(w=>w.id==='ausbildung');
  const rows = [['الهدف','ziel'],['لمن يناسب','fuer'],['مكان التعلّم','ort'],['الجانب العملي','praxis'],['الشهادة','abschluss'],['المدة','dauer'],['الشروط','vor'],['عقد تدريب أو عمل','unt']];
  return keys.map(k=>{ const w = WEGE_TABLE.find(x=>x.id===k); if(!w||!base) return '';
    return '<div class="card pad-lg"><h3 style="margin-bottom:10px">مقارنة: '+esc(w.ar)+' مقابل Ausbildung</h3><div class="tablewrap"><table class="vtable"><thead><tr><th>البند</th><th>Ausbildung</th><th>'+esc(w.ar)+'</th></tr></thead><tbody>'+
      rows.map(r=>'<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(base[r[1]]||'—')+'</td><td>'+esc(w[r[1]]||'—')+'</td></tr>').join('')+'</tbody></table></div></div>'; }).join('');
}
SCREENS.other = function(){
  const cur = OTH.find(o=>o.k===OTHSEL) || OTH[0];
  let h = pageHead('شيء آخر','اختر واحدًا من الخيارات، ثم انتقل بين «معلومات ومقارنة» و«ابحث وابدأ».','Weitere Wege');
  h += '<div class="wrap" style="padding-bottom:0">'+flowProgress(3)+'<div class="flowtop">'+flowBackBtn("go('home')")+'</div>'+
    '<div class="othsq">'+OTH.map(o=>'<button class="othbox'+(o.k===cur.k?' on':'')+'" onclick="othPick(\''+o.k+'\')" aria-pressed="'+(o.k===cur.k)+'"><span class="othic">'+ic(o.icon,22)+'</span><b>'+esc(o.ar)+'</b><span class="de tiny">'+esc(o.de)+'</span><span class="small muted">'+esc(o.sub)+'</span></button>').join('')+'</div>'+
    '<div class="chiprow ausnav" role="tablist" style="margin-top:14px"><button class="chip'+(OTHTAB==='info'?' on':'')+'" role="tab" onclick="othTab(\'info\')">'+ic('book',13)+' معلومات ومقارنة مع Ausbildung</button>'+
    '<button class="chip'+(OTHTAB==='search'?' on':'')+'" role="tab" onclick="othTab(\'search\')">'+ic('search',13)+' ابحث وابدأ</button></div></div>';
  let body = '<div class="wrap stack-lg" style="padding-bottom:30px">';
  try{
    const parts = cur.screens.map(id=>({ id:id, p:othSplit(id) }));
    if(OTHTAB==='info'){
      parts.forEach((x,i)=>{ if(parts.length>1) body += '<h2 style="margin-top:'+(i?'10':'0')+'px">'+esc(({eq:'Einstiegsqualifizierung (EQ)',praktikum:'Praktikum',umschulung:'Umschulung',quereinstieg:'Quereinstieg'})[x.id]||'')+'</h2>'; body += x.p.info.join(''); });
      body += othCompare(cur.cmp);
    } else {
      parts.forEach((x,i)=>{ if(parts.length>1) body += '<h2 style="margin-top:'+(i?'10':'0')+'px">'+esc(({eq:'Einstiegsqualifizierung (EQ)',praktikum:'Praktikum',umschulung:'Umschulung',quereinstieg:'Quereinstieg'})[x.id]||'')+'</h2>'; body += x.p.search.join('') || '<div class="note info"><div>لا توجد مصادر بحث مستقلة لهذا الجزء.</div></div>'; });
    }
  }catch(e){ body += '<div class="note warn"><div>تعذّر عرض هذا القسم.</div></div>'; }
  return h + body + '</div>';
};

/* the Ausbildung hub keeps only its own tabs now (the others live under «شيء آخر») */
(function(){
  const drop = ['eq','weiter','dual','um','quer'];
  for(let i=AUS_TABS.length-1;i>=0;i--) if(drop.indexOf(AUS_TABS[i][0])>=0) AUS_TABS.splice(i,1);
})();

/* ---------- «بعد الوصول»: a 6-point line, click a step to see only its information ---------- */
var ARRSEL = -1;
function arrPick(i){ ARRSEL = (ARRSEL===i ? -1 : i); rerender(); }
SCREENS.arrival = function(){
  let h = pageHead('بعد الوصول إلى ألمانيا — التسجيل والسكن','اضغط على أي خطوة لتعرف المعلومات الزائدة عنها.','Ankommen');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="arrline" role="tablist">'+ARRIVE.map((a,i)=>'<button class="arrnode'+(ARRSEL===i?' on':'')+(i<ARRSEL?' pass':'')+'" role="tab" aria-selected="'+(ARRSEL===i)+'" onclick="arrPick('+i+')">'+
    '<span class="arrdot">'+(i+1)+'</span><span class="arrlbl">'+esc(a[0])+'</span></button>').join('')+'</div>';
  if(ARRSEL<0){
    h += '<div class="note info">'+ic('info',18)+'<div>الترتيب المقترح: سكن ← تسجيل العنوان ← بنك ← تأمين صحي ← رقم ضريبي ← دائرة الأجانب. اختر خطوة من الخط أعلاه لتظهر معلوماتها ومصادرها الرسمية.</div></div>';
  } else {
    const a = ARRIVE[ARRSEL];
    h += '<div class="card pad-lg arrdetail"><h2 style="margin-bottom:8px">'+ic(a[1],20)+' '+(ARRSEL+1)+'. '+esc(a[0])+'</h2><p style="line-height:2">'+esc(a[2])+'</p>'+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+a[3].map(l=>l[1][0]==='#'?'<button class="btn soft sm" onclick="go(\''+l[1].slice(1)+'\')">'+esc(l[0])+'</button>':abrBtn(l[1],esc(l[0]))).join('')+'</div>'+
      '<div class="row" style="justify-content:space-between; margin-top:14px">'+(ARRSEL>0?'<button class="btn ghost sm" onclick="arrPick('+(ARRSEL-1)+')">→ السابقة</button>':'<span></span>')+(ARRSEL<ARRIVE.length-1?'<button class="btn soft sm" onclick="arrPick('+(ARRSEL+1)+')">التالية ←</button>':'')+'</div></div>';
  }
  h += '<div class="srcline">'+ic('info',12)+'<span>آخر تحقق من الروابط: '+ABR_DATE+'</span></div></div>';
  return h;
};

/* ---------- study page: 3 tabs (search · specializations in Arabic · certificate recognition) ---------- */
const FACH_GROUPS = [
  ['هندسة وتقنية',['Informatik','Maschinenbau','Elektrotechnik','Mechatronik','Bauingenieurwesen','Architektur','Wirtschaftsingenieurwesen','Wirtschaftsinformatik','Data Science','Energietechnik','Fahrzeugtechnik']],
  ['اقتصاد وإدارة',['Betriebswirtschaftslehre','Volkswirtschaftslehre','Logistik','Tourismusmanagement']],
  ['طب وصحة',['Humanmedizin','Zahnmedizin','Pharmazie','Pflegewissenschaft','Psychologie']],
  ['علوم طبيعية وبيئة',['Physik','Chemie','Biologie','Mathematik','Biotechnologie','Umweltwissenschaften','Agrarwissenschaften','Lebensmitteltechnologie']],
  ['قانون واجتماع ولغات وفنون',['Rechtswissenschaft','Lehramt','Soziale Arbeit','Politikwissenschaft','Medien-','Deutsch als','Islamwissenschaft','Geschichte','Design']]
];
function fachGroupOf(f){ const g = FACH_GROUPS.find(x=>x[1].some(p=>f[1].indexOf(p)===0)); return g ? g[0] : 'أخرى'; }
function fachPick(v){ UNIF.fsel = v; const d=document.getElementById('fachDetail'); if(d) d.innerHTML = fachDetail(); const s=document.getElementById('fachSel'); if(s) s.value = v; }
function fachDetail(){
  if(UNIF.fsel===undefined || UNIF.fsel==='') return '<div class="note info">'+ic('info',18)+'<div>اختر اختصاصًا من القائمة المنسدلة أو من القائمة تحتها لتظهر ترجمته وشرحه.</div></div>';
  const f = UNI_FACH[+UNIF.fsel];
  return '<div class="card pad-lg"><h2>'+esc(f[0])+'</h2><p class="de bfde">'+esc(f[1])+'</p><p style="line-height:2; margin-top:8px">'+esc(f[2])+'</p>'+
    '<p class="small muted" style="margin-top:6px"><b>طبيعة الدراسة:</b> '+esc(f[3])+'</p>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn sm" onclick="UNIF.fach=\''+UNIF.fsel+'\'; uniTab(\'search\')">ابحث عن جامعات</button><button class="btn ghost sm" onclick="copyText(\''+js(f[1])+'\',\'تم نسخ الاسم الألماني\')">انسخ الاسم الألماني</button></div></div>';
}
function fachListHtml(){
  const q = (UNIF.fq||'').trim().toLowerCase();
  const rows = UNI_FACH.map((f,i)=>[f,i]).filter(x=>!q || (x[0][0]+' '+x[0][1]).toLowerCase().indexOf(q)>=0);
  if(!rows.length) return '<div class="small muted" style="padding:12px">لا يوجد اختصاص بهذا الاسم.</div>';
  return rows.map(x=>'<button class="fachrow'+(String(UNIF.fsel)===String(x[1])?' on':'')+'" onclick="fachPick(\''+x[1]+'\')"><span class="ar">'+esc(x[0][0])+'</span><span class="de">'+esc(x[0][1])+'</span></button>').join('');
}
function uniFachTab2(){
  const groups = {}; UNI_FACH.forEach((f,i)=>{ (groups[fachGroupOf(f)] = groups[fachGroupOf(f)] || []).push([f,i]); });
  return '<div class="note info">'+ic('info',18)+'<div><b>شرح الاختصاصات بالعربية:</b> هنا ترجمة للفروع الموجودة مع شرح بسيط عن كل واحد. اختر الاختصاص من القائمة المنسدلة، أو ابحث في القائمة تحتها. الاسم الألماني المكتوب هو الاسم الرسمي المستعمل لدى الجامعات.</div></div>'+
    '<div class="field"><label for="fachSel">اختر الاختصاص</label><select class="inp" id="fachSel" onchange="fachPick(this.value)"><option value="">— اختر —</option>'+
      Object.keys(groups).map(g=>'<optgroup label="'+esc(g)+'">'+groups[g].map(x=>'<option value="'+x[1]+'"'+(String(UNIF.fsel)===String(x[1])?' selected':'')+'>'+esc(x[0][0])+' — '+esc(x[0][1])+'</option>').join('')+'</optgroup>').join('')+'</select></div>'+
    '<div id="fachDetail">'+fachDetail()+'</div>'+
    '<div class="field"><label for="fachQ">أو ابحث في كل الاختصاصات ('+UNI_FACH.length+')</label><input class="inp" id="fachQ" value="'+esc(UNIF.fq||'')+'" placeholder="مثال: طب أو Informatik" oninput="UNIF.fq=this.value; document.getElementById(\'fachList\').innerHTML=fachListHtml()"></div>'+
    '<div class="fachlist" id="fachList">'+fachListHtml()+'</div>';
}
function uniCertTab(){
  return '<div class="note info">'+ic('info',18)+'<div>قبل أي طلب: تحقق من اعتراف جامعتك وشهادتك (ANABIN)، وإن احتجت وثيقة رسمية بمستوى شهادتك اطلب تقييمها من ZAB. وإن كانت مهنتك منظّمة فاقرأ الفرق بين المهن المنظّمة وغير المنظّمة تحت.</div></div>'+
    uniAnabinZab()+'<h2 style="margin-top:6px">مهن منظّمة وغير منظّمة</h2>'+uniRegTab();
}
SCREENS.studium = function(){
  if(['search','fach','cert'].indexOf(UNIT)<0) UNIT = 'search';
  let h = pageHead('ابحث عن جامعة','Universität finden — ابحث حسب الولاية والمدينة والنوع، وتحقق من شهادتك.','Universität finden');
  const tabs = [['search','محرك البحث','search'],['fach','شرح الاختصاصات بالعربية','book'],['cert','معادلة الشهادة','shield']];
  h += '<div class="wrap" style="padding-bottom:0">'+flowProgress(3)+'<div class="flowtop">'+flowBackBtn("go('home')")+'</div></div>';
  h += '<div class="wrap" style="padding-bottom:6px"><div class="chiprow ausnav" role="tablist">'+tabs.map(t=>'<button class="chip'+(UNIT===t[0]?' on':'')+'" role="tab" aria-selected="'+(UNIT===t[0])+'" onclick="uniTab(\''+t[0]+'\')">'+ic(t[2],13)+' '+esc(t[1])+'</button>').join('')+'</div></div>';
  h += '<div class="wrap" style="padding-bottom:30px"><div class="stack-lg">'+(UNIT==='search'?uniSearchTab():UNIT==='fach'?uniFachTab2():uniCertTab())+'</div></div>';
  return h;
};
