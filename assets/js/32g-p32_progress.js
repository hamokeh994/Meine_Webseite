/* ===== p32_progress.js ===== */
/* ================= الإنجازات والتقدّم =================
   كل إنجاز يُحسب من حالة التطبيق S نفسها (لا حالة منفصلة لكل خطوة)، فلا يتعارض مع شيء قائم.
   - S.ach  : {id: وقت الفتح} — يُحفظ ويُزامَن مع الحساب كباقي S.
   - S.days : آخر أيام الزيارة (للأيام المتتالية).
   أول تشغيل على جهاز فيه تقدّم سابق يسجّل ما أُنجز بصمت (بلا احتفال)، فلا يُغمر المستخدم بإشعارات قديمة.
   كل إنجاز جديد بعدها يظهر له احتفال صغير. */

const ACH = [
  { id:'status',  ic:'map',     t:'حدّدت وضعك',            d:'اخترت أين تعيش الآن',                 pts:5,  go:'home',
    ok:()=>!!S.status },
  { id:'onb',     ic:'compass', t:'بدأت رحلتك',            d:'حدّدت هدفك',                           pts:5,  go:'onb',
    ok:()=>!!S.onb.done },
  { id:'assess',  ic:'compass', t:'عرفت مهنتك',            d:'أنهيت التشخيص ورأيت المهن الأقرب لك',  pts:15, go:'assess',
    ok:()=>!!S.assessDone },
  { id:'save1',   ic:'check',   t:'أول مهنة محفوظة',       d:'حفظت مهنة تفكّر فيها',                 pts:5,  go:'berufe',
    ok:()=>!!(S.bf && Object.keys(S.bf.saved||{}).some(k=>S.bf.saved[k])) },
  { id:'lang',    ic:'lang',    t:'عرفت مستواك باللغة',    d:'سجّلت مستواك في الألمانية',            pts:5,  go:'language',
    ok:()=>!!(S.a.lang && S.a.lang.de && S.a.lang.de!=='unknown') },
  { id:'anabin',  ic:'shield',  t:'تحقّقت من شهادتك',      d:'علّمت خطوة التحقق من الاعتراف',        pts:10, go:'abroad',
    ok:()=>!!(S.checks && S.checks.anabin) || !!(S.a.docs && S.a.docs.anabin==='yes') },
  { id:'cv',      ic:'doc',     t:'سيرتك جاهزة',           d:'حلّلت سيرتك أو بنيت واحدة جديدة',      pts:15, go:'cv',
    ok:()=>!!S.cv.analysis || !!(S.cv.b && S.cv.b.name) },
  { id:'cv80',    ic:'award',   t:'سيرة قوية',             d:'وصلت نتيجة سيرتك إلى ٨٠ من ١٠٠',       pts:10, go:'cv',
    ok:()=>!!(S.cv.analysis && S.cv.analysis.score>=80) },
  { id:'letter',  ic:'mail',    t:'رسالة تقديم',           d:'بدأت كتابة رسالة لشركة محددة',         pts:10, go:'bewerbung',
    ok:()=>!!(S.bw && S.bw.firma) },
  { id:'app1',    ic:'list',    t:'أول طلب',               d:'سجّلت أول طلب تقديم',                  pts:10, go:'tracker',
    ok:()=>S.apps.length>=1 },
  { id:'app5',    ic:'list',    t:'خمسة طلبات',            d:'سجّلت خمسة طلبات',                     pts:10, go:'tracker',
    ok:()=>S.apps.length>=5 },
  { id:'app10',   ic:'bolt',    t:'عشرة طلبات',            d:'استمرارك هو السر — عشرة طلبات',        pts:15, go:'tracker',
    ok:()=>S.apps.length>=10 },
  { id:'iv1',     ic:'mic',     t:'أول تمرين مقابلة',      d:'أجبت عن سؤال مقابلة',                  pts:5,  go:'interview',
    ok:()=>Object.keys(S.interview||{}).length>=1 },
  { id:'iv5',     ic:'mic',     t:'مستعد للمقابلة',        d:'تدرّبت على خمسة أسئلة',                pts:10, go:'interview',
    ok:()=>Object.keys(S.interview||{}).length>=5 },
  { id:'words',   ic:'book',    t:'عشر مصطلحات',           d:'حفظت عشرة مصطلحات مهنية',              pts:5,  go:'glossary',
    ok:()=>!!(S.gl && Object.keys(S.gl.known||{}).length>=10) },
  { id:'road5',   ic:'check',   t:'خمس مهام من خطتك',      d:'أنجزت خمس مهام في «خطتي»',             pts:10, go:'roadmap',
    ok:()=>{ try{ return rmProgress().done>=5; }catch(e){ return false; } } },
  { id:'streak3', ic:'bolt',    t:'ثلاثة أيام متتالية',    d:'رجعت للموقع ثلاثة أيام ورا بعض',       pts:10, go:'home',
    ok:()=>streakDays()>=3 },
  { id:'reply',   ic:'award',   t:'مقابلة أو عرض',         d:'وصلك رد إيجابي على أحد طلباتك',        pts:20, go:'tracker',
    ok:()=>S.apps.some(a=>['iv1','iv2','offer'].indexOf(a.status)>=0) }
  ,{ id:'tailor', ic:'bolt', t:'سيرة مفصّلة على وظيفة', d:'جهّزت سيرتك ورسالتك لإعلان وظيفة محدد', pts:15, go:'tailor',
    ok:()=>!!(S.tl && S.tl.done) }
  ,{ id:'follow1', ic:'mail', t:'أول متابعة', d:'تابعت طلبًا مضى عليه أسبوع — هذه عادة المحترفين', pts:10, go:'tracker',
    ok:()=>S.apps.some(a=>a.followed) }
];

/* ---------- شارة «جاهزية التقديم»: السيرة + الرسالة + الأوراق + المقابلة ---------- */
function readyParts(){
  const paperN = [0,1,2,3,4,5].filter(i=>S.checks && S.checks['bw'+i]).length;
  return [
    { k:'cv',     t:'السيرة الذاتية',  d:'حلّلها أو ابنِ واحدة جديدة',            ok:!!S.cv.analysis || !!(S.cv.b && S.cv.b.name), go:'cv' },
    { k:'letter', t:'رسالة التقديم',   d:'اكتب رسالة لشركة محددة',                  ok:!!(S.bw && S.bw.firma && S.bw.position), go:'bewerbung' },
    { k:'papers', t:'الأوراق',         d:'علّم أربعة بنود على الأقل في قائمة ملف التقديم (<span class="num">'+paperN+'/4</span>)', ok:paperN>=4, go:'bewerbung' },
    { k:'iv',     t:'المقابلة',        d:'تدرّب على ثلاثة أسئلة على الأقل',         ok:Object.keys(S.interview||{}).length>=3, go:'interview' }
  ];
}
function applyReady(){ return readyParts().every(x=>x.ok); }
ACH.push({ id:'ready', big:true, ic:'shield', t:'جاهز للتقديم', d:'سيرتك ورسالتك وأوراقك ومقابلتك جاهزة — ابدأ التقديم الآن',
  pts:25, go:'jobs', kind:'ready', ok:()=>applyReady() });

/* ---------- وسام لكل مرحلة من «خطتي» ---------- */
const PHASE_MEDAL = {
  p1:{ t:'وسام التحضير',  title:'التحضير' },
  p2:{ t:'وسام الباحث',   title:'البحث' },
  p3:{ t:'وسام المتقدّم', title:'التقديم' },
  p4:{ t:'وسام المحاور',  title:'المقابلة' },
  p5:{ t:'وسام العقد',    title:'العقد' },
  p6:{ t:'وسام الاستقرار',title:'الاستقرار' }
};
Object.keys(PHASE_MEDAL).forEach(id=>{
  ACH.push({ id:'phase_'+id, big:true, ic:'award', t:PHASE_MEDAL[id].t, d:'أنهيت مرحلة «'+PHASE_MEDAL[id].title+'» بكل مهامها', pts:20, go:'roadmap', kind:'phase',
    ok:()=>{ try{ const ph = roadmapPhases().find(x=>x.id===id); return !!ph && ph.items.length>0 && ph.items.every(rmDone); }catch(e){ return false; } } });
});
function phaseMedal(id, done){
  const m = PHASE_MEDAL[id]; if(!m) return '';
  return '<span class="pmedal'+(done?' on':'')+'" title="'+esc(m.t)+(done?'':' — يُفتح عند إنهاء كل مهام المرحلة')+'">'+ic('award',15,2)+'</span>';
}
const ACH_TOTAL = ACH.reduce((n,a)=>n+a.pts, 0);
const LEVELS = [
  { min:0,  t:'بداية الطريق' },
  { min:15, t:'مستكشف' },
  { min:40, t:'مُجهَّز' },
  { min:65, t:'جاهز للانطلاق' },
  { min:90, t:'محترف' }
];

function achSafe(a){ try{ return !!a.ok(); }catch(e){ return false; } }
function dayKey(d){ return (d||new Date()).toLocaleDateString('en-CA'); }
function streakDays(){
  const days = S.days || [];
  let n = 0, d = new Date();
  while(days.indexOf(dayKey(d))>=0){ n++; d.setDate(d.getDate()-1); }
  return n;
}
function progressInfo(){
  const un = ACH.filter(a=>S.ach && S.ach[a.id]);
  const pts = un.reduce((n,a)=>n+a.pts,0);
  const pct = Math.round(pts/ACH_TOTAL*100);
  let lv = LEVELS[0]; LEVELS.forEach(l=>{ if(pct>=l.min) lv = l; });
  const lvIdx = LEVELS.indexOf(lv), nextLv = LEVELS[lvIdx+1] || null;
  const next = ACH.find(a=>!(S.ach && S.ach[a.id]));
  return { pts:pts, pct:pct, level:lv, lvIdx:lvIdx, nextLevel:nextLv, count:un.length, total:ACH.length, next:next, streak:streakDays() };
}

/* ---------- الفحص والاحتفال ---------- */
let _achBusy = false;
function achCheck(){
  if(_achBusy) return;
  _achBusy = true;
  try{
    if(!S.ach){                                         /* أول تشغيل: سجّل الموجود بصمت */
      S.ach = {};
      ACH.forEach(a=>{ if(achSafe(a)) S.ach[a.id] = 1; });
      _achSave();
      return;
    }
    const fresh = ACH.filter(a=>!S.ach[a.id] && achSafe(a));
    if(!fresh.length) return;
    const before = progressInfo().level;
    fresh.forEach(a=>{ S.ach[a.id] = Date.now(); });
    _achSave();
    const big = fresh.find(a=>a.big);
    if(big) achCelebrateBig(big, fresh.length-1);
    else achCelebrate(fresh, before !== progressInfo().level ? progressInfo().level : null);
    if(typeof renderSidebar==='function') renderSidebar();
  } finally { _achBusy = false; }
}

function achCelebrate(list, newLevel){
  const old = document.getElementById('achPop'); if(old) old.remove();
  const a = list[0], extra = list.length-1;
  const pts = list.reduce((n,x)=>n+x.pts,0);
  const el = document.createElement('div');
  el.id = 'achPop'; el.className = 'achpop'; el.setAttribute('role','status');
  const conf = Array.from({length:16},(_,i)=>'<i style="--x:'+(Math.round((i/16)*200-100))+'px; --d:'+(i%5*70)+'ms; --c:'+['var(--primary-mid)','var(--orange)','var(--success)','var(--yellow-dark)'][i%4]+'"></i>').join('');
  el.innerHTML = '<span class="confetti" aria-hidden="true">'+conf+'</span>'+
    '<span class="achic">'+ic(a.ic,26,2)+'</span>'+
    '<div class="achtx"><span class="achk">'+(newLevel?'مستوى جديد: '+esc(newLevel.t):'إنجاز جديد')+'</span>'+
    '<b>'+esc(a.t)+'</b>'+
    '<span class="achd">'+esc(a.d)+(extra>0?' · و'+extra+' إنجاز آخر':'')+' · <span class="num">+'+pts+'</span> نقطة</span></div>'+
    '<button class="achgo" onclick="document.getElementById(\'achPop\').remove();go(\'achievements\')">إنجازاتي</button>'+
    '<button class="achx" aria-label="إغلاق" onclick="this.parentNode.remove()">×</button>';
  document.body.appendChild(el);
  clearTimeout(achCelebrate._t);
  achCelebrate._t = setTimeout(()=>{ const e=document.getElementById('achPop'); if(e){ e.classList.add('out'); setTimeout(()=>e.remove(),400); } }, 6000);
}

function achCelebrateBig(a, extra){
  const old = document.getElementById('achBig'); if(old) old.remove();
  const ready = a.kind==='ready';
  const conf = Array.from({length:44},(_,i)=>'<i style="--x:'+(Math.round(Math.random()*520-260))+'px; --y:'+(Math.round(-(120+Math.random()*260)))+'px; --d:'+(Math.round(Math.random()*400))+'ms; --r:'+(Math.round(Math.random()*720))+'deg; --c:'+['var(--primary-mid)','var(--orange)','var(--success)','var(--yellow-dark)','var(--error)'][i%5]+'"></i>').join('');
  const el = document.createElement('div');
  el.id = 'achBig'; el.className = 'achbig'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label',a.t);
  el.innerHTML = '<div class="achbig-card"><span class="confetti big" aria-hidden="true">'+conf+'</span>'+
    '<span class="achbig-medal">'+ic(a.ic,54,1.8)+'</span>'+
    '<span class="achk">'+(ready?'لحظة «أنا جاهز»':'أنهيت مرحلة كاملة')+'</span>'+
    '<h2>'+(ready?'أنت جاهز للتقديم!':'مبروك — '+esc(a.t))+'</h2>'+
    '<p>'+esc(a.d)+'.</p>'+
    '<p class="small muted"><span class="num">+'+a.pts+'</span> نقطة'+(extra>0?' · وفتحت '+extra+' إنجازًا آخر':'')+'</p>'+
    '<div class="row" style="justify-content:center; margin-top:14px">'+
      '<button class="btn lg" onclick="document.getElementById(\'achBig\').remove();go(\''+(ready?'jobs':'roadmap')+'\')">'+(ready?'ابدأ التقديم':'تابع خطتي')+'</button>'+
      '<button class="btn ghost lg" onclick="document.getElementById(\'achBig\').remove()">أغلق</button></div></div>';
  el.addEventListener('click', e=>{ if(e.target===el) el.remove(); });
  document.body.appendChild(el);
  const b = el.querySelector('.btn'); if(b) b.focus();
}

/* ---------- بطاقة جاهزية التقديم ---------- */
function readyCard(){
  const parts = readyParts(), n = parts.filter(x=>x.ok).length, all = n===parts.length;
  return '<div class="card pad-lg readycard'+(all?' ok':'')+'"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
    '<div><div class="eyebrow">'+(all?'أنت جاهز':'جاهزية التقديم')+'</div><h3 style="margin-top:2px">'+(all?'ملفك جاهز — ابدأ التقديم':'أربع خطوات وتصير جاهزًا للتقديم')+'</h3></div>'+
    '<span class="pill '+(all?'green':'blue')+'"><span class="num">'+n+'/4</span></span></div>'+
    '<div class="readygrid">'+parts.map(x=>
      '<button class="readyit'+(x.ok?' ok':'')+'" onclick="go(\''+x.go+'\')"><span class="rdot">'+(x.ok?ic('check',14,3):'')+'</span>'+
      '<span><b>'+esc(x.t)+'</b><span class="rsub">'+(x.ok?'تمّ':x.d)+'</span></span></button>').join('')+'</div>'+
    (all?'<div class="row" style="margin-top:12px"><button class="btn" onclick="go(\'jobs\')">ابحث عن وظيفة أو تدريب</button></div>':'')+'</div>';
}

/* ---------- أيام الزيارة ---------- */
function touchDay(){
  const k = dayKey();
  S.days = S.days || [];
  if(S.days.indexOf(k)<0){ S.days.push(k); if(S.days.length>90) S.days.shift(); _achSave(); }
}

/* ---------- عناصر واجهة ---------- */
function miniRing(pct, size){
  const r = 20, c = 2*Math.PI*r, off = c*(1-pct/100);
  return '<span class="mring" style="width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="'+r+'" class="mr-bg"/>'+
    '<circle cx="24" cy="24" r="'+r+'" class="mr-fg" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg><b class="num">'+pct+'</b></span>';
}
/* بطاقة التقدّم الكبيرة — الصفحة الرئيسية */
function progressCard(){
  const p = progressInfo();
  const recent = ACH.filter(a=>S.ach && S.ach[a.id] && S.ach[a.id]!==1).sort((x,y)=>S.ach[y.id]-S.ach[x.id]).slice(0,5);
  return '<div class="progcard popin">'+
    miniRing(p.pct,76)+
    '<div class="pc-main"><div class="pc-top"><b>'+esc(p.level.t)+'</b>'+
      (p.streak>=2?'<span class="pill amber">'+ic('bolt',12)+' <span class="num">'+p.streak+'</span> أيام متتالية</span>':'')+'</div>'+
      '<div class="prog" style="margin:8px 0"><i style="width:'+p.pct+'%"></i></div>'+
      '<div class="small muted"><span class="num">'+p.count+'</span> من <span class="num">'+p.total+'</span> إنجازًا'+
        (p.nextLevel?' · باقي <span class="num">'+(p.nextLevel.min-p.pct)+'</span>٪ للمستوى «'+esc(p.nextLevel.t)+'»':' · وصلت لأعلى مستوى')+'</div>'+
      (p.next?'<button class="pc-next" onclick="go(\''+p.next.go+'\')">'+ic('arrow',14)+'<span>التالي: <b>'+esc(p.next.t)+'</b> — '+esc(p.next.d)+'</span></button>':
        '<div class="small" style="margin-top:8px; color:var(--success)"><b>أنهيت كل الإنجازات — ما شاء الله</b></div>')+
    '</div>'+
    (recent.length?'<div class="pc-recent" aria-label="آخر إنجازاتك">'+recent.map(a=>'<span class="pc-badge" title="'+esc(a.t)+'">'+ic(a.ic,16,2)+'</span>').join('')+'</div>':'')+
    '<button class="linkbtn pc-all" onclick="go(\'achievements\')">كل الإنجازات</button>'+
  '</div>';
}

/* ---------- شاشة الإنجازات ---------- */
SCREENS.achievements = function(){
  const p = progressInfo();
  let h = pageHead('إنجازاتي','كل خطوة تنجزها في المنصة تُحسب هنا تلقائيًا. افتح الإنجازات المقفلة بالضغط عليها.','Meine Erfolge');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><div class="scorewrap">'+miniRing(p.pct,92)+
    '<div style="flex:1; min-width:0"><div class="eyebrow">مستواك</div><h2 style="margin:2px 0 6px; color:var(--text-primary)">'+esc(p.level.t)+'</h2>'+
    '<div class="prog"><i style="width:'+p.pct+'%"></i></div>'+
    '<p class="small muted" style="margin-top:8px"><span class="num">'+p.pts+'</span> من <span class="num">'+ACH_TOTAL+'</span> نقطة · <span class="num">'+p.count+'</span> من <span class="num">'+p.total+'</span> إنجازًا'+
    (p.streak? ' · <b class="num">'+p.streak+'</b> أيام متتالية':'')+'</p></div></div></div>';
  h += readyCard();
  h += '<h2 style="margin-top:6px">أوسمة المراحل</h2><div class="medalrow">'+Object.keys(PHASE_MEDAL).map(id=>{
    const on = !!(S.ach && S.ach['phase_'+id]);
    return '<button class="medalit'+(on?' on':'')+'" onclick="go(\'roadmap\')"><span class="medalic">'+ic('award',24,2)+'</span><b>'+esc(PHASE_MEDAL[id].t)+'</b><span class="tiny">'+(on?'مكتسب':'مرحلة «'+esc(PHASE_MEDAL[id].title)+'»')+'</span></button>';
  }).join('')+'</div>';
  h += '<h2 style="margin-top:6px">كل الإنجازات</h2>';
  h += '<div class="grid c3">'+ACH.map(a=>{
    const on = !!(S.ach && S.ach[a.id]);
    return '<button class="achcard'+(on?' on':'')+'" onclick="go(\''+a.go+'\')"'+(on?'':' title="اضغط لتبدأ هذه الخطوة"')+'>'+
      '<span class="achbadge">'+ic(on?a.ic:'shield',22,2)+'</span>'+
      '<b>'+esc(a.t)+'</b><span class="achsub">'+esc(a.d)+'</span>'+
      '<span class="achpts">'+(on?'<span class="pill green">✓ تم</span>':'<span class="pill outline">+<span class="num">'+a.pts+'</span> نقطة</span>')+'</span></button>';
  }).join('')+'</div>';
  h += '</div>';
  return h;
};

/* ---------- الربط بـ save() ---------- */
const _achPrevSave = save;
function _achSave(){ _achPrevSave(); }
save = function(){ _achPrevSave(); achCheck(); };

touchDay();
achCheck();
