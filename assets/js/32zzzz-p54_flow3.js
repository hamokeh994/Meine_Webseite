/* ===== p54 · Flow v3 =====
   dots progress (first pages only) · no achievement popups while answering · "البحث عن عمل" page with platforms inside ·
   "جهّز ملف التقديم" page · residence filters with explanations · print buttons at the end of every page */

/* ---------- 1) progress: clickable dots, only on the first pages ---------- */
function flowProgress(step){
  const names = ['وين عايش؟','دراسة ولا شغل؟','خياراتك'];
  const loc = flowLoc(), goal = (S.flow||{}).goal;
  const can = [true, !!loc, !!goal];
  return '<div class="flowprog dots" aria-label="مراحل الأسئلة">'+names.map((n,i)=>{
    const st = i+1<step ? 'done' : (i+1===step ? 'on' : '');
    return '<button class="fp '+st+'" '+(can[i]?'':'disabled ')+'onclick="flowDot('+i+')" aria-label="'+n+'"><i></i><em>'+n+'</em></button>'+(i<names.length-1?'<span class="fpl'+(i+1<step?' done':'')+'"></span>':'');
  }).join('')+'</div>';
}
function flowDot(i){
  if(i===0) flowChangeLoc();
  else if(i===1){ go('home'); }
  else { const g=(S.flow||{}).goal; if(g==='other') go('other'); else if(g) go('flow', g); }
}
/* only the first pages keep the dots (home + the goal page) */
['other','studium'].forEach(id=>{
  const f = SCREENS[id];
  SCREENS[id] = function(){ return f.apply(this, arguments).replace(/<div class="flowprog[^>]*>[\s\S]*?<\/div>/,''); };
  SCREENS[id].after = f.after;
});

/* ---------- 2) no achievement popup while choosing location / goal ---------- */
['achCelebrate','achCelebrateBig'].forEach(n=>{
  const f = window[n]; if(typeof f!=='function') return;
  window[n] = function(){ if(['home','flow','other'].indexOf(CURRENT)>=0) return; return f.apply(this, arguments); };
});

/* ---------- 3) goal pages ---------- */
FLOW_GOALS.work.opts[0] = ['jobs','search','ابحث عن عمل','البحث الرسمي ومنصات الإعلانات'];
['work','aus','study'].forEach(k=>{
  const g = FLOW_GOALS[k];
  g.opts = g.opts.filter(o=>o[0]!=='interview').map(o=> o[0]==='cv' ? ['apply','doc',o[2],'سيرة، رسالة تقديم، من إعلان، وسجلّ تقديماتك'] : o);   // the interview option is hidden for now
});
SCREENS.apply = function(){
  const gk = (S.flow||{}).goal, g = FLOW_GOALS[gk];
  let h = pageHead('جهّز ملف التقديم'+(g?' — '+g.ar:''),'اختر ما تحتاجه الآن.','Bewerbungsunterlagen');
  h += '<div class="wrap" style="padding-bottom:0"><div class="flowtop">'+flowBackBtn("goalBack()")+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px"><div class="taskgrid">'+[
    ['cv','doc','السيرة الذاتية','أنشئ سيرتك، خصّصها لوظيفة، أو حلّلها'],
    ['bewerbung','mail','رسالة التقديم','Anschreiben جاهزة حسب الإعلان'],
    ['tailor','bolt','سيرة ورسالة من إعلان','الصق الإعلان وتطلع لك نسخة مخصّصة'],
    ['tracker','list','سجلّ تقديماتي','كل مكان قدّمت عليه: التاريخ والحالة']
  ].map(flowTile).join('')+'</div></div>';
  return h;
};
function goalBack(){ const g=(S.flow||{}).goal; if(g==='other') go('other'); else if(g) go('flow',g); else go('home'); }
if(typeof PLAIN!=='undefined') PLAIN.apply = ['جهّز ملف التقديم','السيرة، الرسالة، من إعلان، السجل.','سيرة cv رسالة bewerbung'];

/* ---------- 4) "البحث عن عمل": one page = search + platforms (compact, details on click) ---------- */
function jobsPage(arg){
  let h = HUB_ORIG.jobs(arg);
  h = h.replace('البحث عن وظيفة','البحث عن عمل').replace('ماذا تبحث؟','اسم المهنة التي تبحث عنها').replace('أين؟','عنوانك (الرمز البريدي أو المدينة)')
       .replace('نصف القطر','دائرة البحث من عنوانك').replace('نوع الفرصة','نوع العمل').replace('وظيفة (Arbeit)','وظيفة').replace('افتح البحث الحقيقي','ابحث');
  const d = new DOMParser().parseFromString('<div id="r">'+h+'</div>','text/html').getElementById('r');
  [...d.querySelectorAll('button')].forEach(b=>{ if(/انسخ الرابط/.test(b.textContent)) b.remove(); });
  [...d.querySelectorAll('h2')].forEach(x=>{ if(/مصادر رسمية أخرى/.test(x.textContent)) x.parentElement.remove(); });
  const wrap = d.querySelector('.wrap.stack-lg, .wrap.stack');
  if(wrap){
    const p = new DOMParser().parseFromString('<div id="p">'+HUB_ORIG.plattformen()+'</div>','text/html').getElementById('p');
    const pw = p.querySelector('.wrap.stack-lg, .wrap.stack');
    const sec = document.createElement('div'); sec.id = 'pfSec';
    let inner = '<h2 style="margin-bottom:6px">منصات البحث عن عمل</h2><p class="small muted" style="margin-bottom:10px">اضغط على أي منصة لتظهر معلوماتها ورابطها.</p><div class="pfd-list">';
    if(pw){
      const ents = [...pw.querySelectorAll('.entity')];
      ents.forEach(e=>{
        const name = (e.querySelector('h3')||{}).textContent || '';
        const badge = e.querySelector('.obadge'); const tag = e.querySelector('.tag');
        const body = e.cloneNode(true); const hh = body.querySelector('.orgrow'); if(hh) hh.remove();
        inner += '<details class="pfd"><summary>'+(badge?badge.outerHTML:'')+'<b>'+esc(name)+'</b>'+(tag?'<span class="tag ghost">'+tag.textContent+'</span>':'')+'</summary><div class="pfdbody">'+body.innerHTML+'</div></details>';
      });
    }
    inner += '</div>';
    sec.innerHTML = inner;
    wrap.appendChild(sec);
    const pb = document.createElement('div'); pb.innerHTML = printBar('pfPrint()','pfDocx()','اطبع دليل المنصات / احفظ PDF'); wrap.appendChild(pb.firstChild);
  }
  return d.innerHTML;
}
(function(){
  const af = HUB_ORIG.jobs && HUB_ORIG.jobs.after;
  SCREENS.jobs = function(a){ return jobsPage(a); }; SCREENS.jobs.after = af;
  SCREENS.plattformen = function(a){ return jobsPage(a); }; SCREENS.plattformen.after = af;
  if(typeof NAV!=='undefined'){ const n = NAV.find(x=>x.id==='jobs'); if(n) n.ar = 'البحث عن عمل'; }
  const s = SECS.find(x=>x.id==='s_work'); if(s){ const it = s.items.find(i=>i[0]==='jobs'); if(it){ it[2]='البحث عن عمل'; it[3]='المصدر الرسمي ومنصات الإعلانات'; } }
})();

/* ---------- 5) residence page: filters + a short explanation, quick comparison under a button ---------- */
const PERM_CAT_DESC = {
  all:'كل أنواع الإقامة في قانون الإقامة الألماني.',
  edu:'للدراسة الجامعية أو التدريب المهني (Ausbildung) أو البحث عن مقعد دراسي.',
  work:'للعمل المؤهَّل: خريجو التدريب أو الجامعة، البطاقة الزرقاء، بطاقة الفرص.',
  family:'لضمّ الزوج/الزوجة والأبناء والأقارب إلى مقيم في ألمانيا.',
  perm:'إقامة غير محددة المدة (Niederlassungserlaubnis) عند استيفاء شروطها.'
};
(function(){
  const _pp = papersPage;
  papersPage = function(){
    const h = _pp.apply(this, arguments);
    if(PAPT!=='permits') return h;
    const d = new DOMParser().parseFromString('<div id="r">'+h+'</div>','text/html').getElementById('r');
    let quick = '';
    [...d.querySelectorAll('.card')].forEach(c=>{ const t = c.querySelector('h3'); if(t && /مقارنة سريعة بين أنواع الإقامة/.test(t.textContent)){ quick = c.innerHTML; c.remove(); } });
    const chips = [...d.querySelectorAll('.row')].find(r=>r.querySelector('.chip') && /PCAT/.test(r.innerHTML));
    if(chips){
      const box = document.createElement('div');
      box.innerHTML = '<p class="permdesc" id="permDesc">'+esc(PERM_CAT_DESC[PCAT]||'')+'</p>'+
        '<details class="acc permquick"><summary>المقارنة السريعة بين أنواع الإقامة</summary><div class="body">'+quick+'</div></details>';
      while(box.firstChild) chips.after(box.lastChild);
      chips.after(...[...box.childNodes]);
    }
    return d.innerHTML;
  };
})();

/* ---------- 6) print / Word buttons: always at the end of the page ---------- */
(function(){
  let t = null;
  function move(){
    document.querySelectorAll('.colmain .printbar').forEach(el=>{
      const p = el.parentElement; if(!p || el.dataset.end==='1') return;
      if(el !== p.lastElementChild){ p.appendChild(el); }
      el.dataset.end = '1';
    });
  }
  const mo = new MutationObserver(()=>{ if(t) return; t = requestAnimationFrame(()=>{ t=null; move(); }); });
  function start(){ move(); mo.observe(document.body,{ childList:true, subtree:true }); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
