/* ===== p6_screens1.js ===== */
/* ================= الخطوة التالية ================= */
function nba(){
  if(!S.onb.done) return { k:'ابدأ من هنا', b:'حدّد أين أنت وما هدفك', d:'سؤالان فقط — بعدهما تُبنى كل شاشة في المنصة على وضعك أنت.', cta:'ابدأ الآن', screen:'onb' };
  if(!S.assessDone) return { k:'خطوتك التالية', b:'أكمل تشخيص المهنة', d:'١٥ سؤالًا قصيرًا تعطيك ترتيبًا للمهن التي تناسبك فعلًا، مع سبب واضح لكل نتيجة.', cta:'ابدأ التشخيص', screen:'assess' };
  if(!S.cv.text) return { k:'خطوتك التالية', b:'ارفع سيرتك الذاتية لنحللها', d:'التحليل يفحص البنية والأقسام والتواريخ وقابلية القراءة الآلية (ATS) — كله داخل متصفحك.', cta:'حلّل الـCV', screen:'cv' };
  const stale = S.apps.filter(a=>a.status==='applied' && (a.followed||a.date) && (Date.now()-new Date(a.followed||a.date).getTime())/86400000 > 7);
  if(stale.length) return { k:'خطوتك التالية', b:'تابع '+stale.length+' طلبًا مضى عليه أكثر من أسبوع', d:'الدليل ينصح بالتواصل مع قسم HR بعد 5–7 أيام بسؤال مهني قصير عن حالة الطلب.', cta:'افتح طلباتي', screen:'tracker' };
  if(S.apps.length===0) return { k:'خطوتك التالية', b:'ابحث وسجّل أول ٥ فرص', d:'ابدأ بحثًا حقيقيًا في وكالة العمل الاتحادية، ثم سجّل ما قدّمت عليه لتتابعه.', cta:'ابدأ البحث', screen:'jobs' };
  if(Object.keys(S.interview).length===0) return { k:'خطوتك التالية', b:'تدرّب على المقابلة بالألمانية', d:'سؤال واحد كل مرة، مع ما الذي تريد الشركة سماعه فعلًا في كل سؤال.', cta:'ابدأ التدريب', screen:'interview' };
  return { k:'خطوتك التالية', b:'راجع خطتك وحدّث طلباتك', d:'الخطة تتحدث تلقائيًا كلما أنجزت خطوة.', cta:'افتح خطتي', screen:'roadmap' };
}
function nbaCard(){
  const n = nba();
  return '<div class="nba noprint"><span style="flex:none;margin-top:2px">'+ic('bolt',20)+'</span><div style="flex:1">'+
    '<div class="k">'+esc(n.k)+'</div><b>'+esc(n.b)+'</b><p>'+esc(n.d)+'</p>'+
    '<button class="btn" onclick="go(\''+n.screen+'\')">'+esc(n.cta)+'</button></div></div>';
}

/* ================= الرئيسية ================= */
SCREENS.home = function(){
  const top = S.assessDone ? matchAll().slice(0,3) : null;
  let h = '';
  h += '<section class="hero"><span class="glow"></span><span class="glow2"></span><div class="wrap hero-in">'+
    '<span class="pill teal">'+ic('compass',13)+' منصة عربية لسوق العمل الألماني</span>'+
    '<h1>ما زلت لا تعرف أي مهنة تناسبك في ألمانيا؟</h1>'+
    '<p class="lede">نبدأ منك أنت — لا من إعلان وظيفة. نعرف ما يناسبك، وما ينقصك، وكيف تصل إلى الوظيفة أو <span class="de">Ausbildung</span> أو <span class="de">Studium</span> خطوة بخطوة.</p>'+
    '<div class="row" style="margin-top:22px">'+
      '<button class="btn lg" onclick="go(\''+(S.assessDone?'dashboard':(S.onb.done?'assess':'onb'))+'\')">'+ic(S.assessDone?'grid':'compass',18)+(S.assessDone?' افتح لوحتي':' ابدأ التشخيص')+'</button>'+
      '<button class="btn ghost lg" onclick="go(\'jobs\')">'+ic('search',17)+' ابحث عن فرصة</button>'+
    '</div>'+
    '<p class="tiny" style="margin-top:14px">لا نعرض أي وظيفة أو شركة من عندنا. كل بحث يفتح المصدر الرسمي مباشرة.</p>'+
    '</div></section>';

  h += '<div class="wrap section stack-lg">';
  h += nbaCard();

  if(top){
    h += '<div><div class="row" style="justify-content:space-between; margin-bottom:12px"><h2>أقرب ثلاث مهن لك</h2><button class="linkbtn" onclick="go(\'results\')">كل النتائج</button></div>'+
      '<div class="grid c3">'+ top.map((r,i)=>resultMini(r,i)).join('') +'</div></div>';
  }

  h += '<div><h2 style="margin-bottom:12px">ماذا تريد أن تفعل الآن؟</h2><div class="grid c2">'+
    tile('compass','اكتشف مهنتك','تشخيص من 8 خطوات يعطيك ترتيب المهن مع سبب كل نتيجة','assess')+
    tile('grid','المهن والتدريب','بطاقة كاملة لكل مهنة: المهام والمدة والشروط والتطور — ابحث وقارن واطبع','berufe','t')+
    tile('words','بنك أسئلة المقابلات','أسئلة حقيقية مع سبب السؤال ومثال إجابة ونصائح وأخطاء — واطبع ما اخترته','ivbank','a')+
    tile('award','مقارنة الرواتب','جهّز بحثك وافتح Entgeltatlas و Lohnspiegel و kununu جنبًا إلى جنب','gehalt','g')+
    tile('globe','منصات البحث عن عمل','ماذا تجد في كل منصة ومتى تكون مفيدة لك — بروابط رسمية','plattformen')+
    tile('heart','التطوع في ألمانيا','20 منظمة رسمية بروابط وإيميلات مباشرة','volunteer','g')+
    tile('shield','الإقامة والتأشيرات','أنواع الإقامة حسب القانون الألماني مع نص كل مادة','permits')+
    tile('award','منح الدراسة','16 منحة حقيقية + كيف تجهّز ملفك وتنجح بالمقابلة','grants','a')+
    tile('book','المعجم المهني','مصطلحات كل المجالات عربي/ألماني مع بطاقات حفظ','glossary')+
    tile('search','البحث عن وظيفة','فلاتر عربية تفتح بحثًا حقيقيًا في وكالة العمل','jobs','t')+
    tile('cap','ابحث عن Ausbildung','أماكن تدريب حقيقية + شرح كل مهنة ومتطلباتها','ausbildung','g')+
    tile('cap','ابحث عن Studium','التخصصات الجامعية عبر المصادر الرسمية','studium','a')+
    tile('doc','حلّل سيرتك الذاتية','فحص بنية الـCV وقابلية قراءته آليًا (ATS)','cv')+
    tile('mail','جهّز Bewerbung','رسالة تقديم مبنية على إعلان الوظيفة نفسه','bewerbung','t')+
  '</div></div>';

  h += '<div><h2 style="margin-bottom:12px">اعرف الفرق قبل أن تختار</h2><div class="grid c3">'+
    pathCard('Ausbildung','التدريب المهني','تعمل في شركة وتدرس في مدرسة مهنية، براتب من اليوم الأول. 2,5–3,5 سنوات.','kb') +
    pathCard('Duales Studium','الدراسة المزدوجة','دراسة جامعية + عمل في شركة بعقد وراتب. تجمع الشهادة الأكاديمية بالخبرة.','kb') +
    pathCard('Studium','الدراسة الجامعية','مسار أكاديمي 3–4 سنوات، بلا راتب وبرسوم فصلية، يفتح وظائف متخصصة.','studium') +
    pathCard('Weiterbildung','التأهيل والتطوير','دورات معتمدة لمن لديه خبرة سابقة، كثير منها ممول من وكالة العمل.','sources') +
    pathCard('Quereinstieg','تغيير المهنة','الانتقال إلى مجال جديد اعتمادًا على خبرتك السابقة + تأهيل قصير.','assess') +
    pathCard('Anerkennung','الاعتراف بالشهادة','التحقق من شهادتك الأجنبية عبر anabin قبل أي خطوة أخرى.','abroad') +
  '</div></div>';

  h += '<div class="note info">'+ic('info',18)+'<div><b>قاعدتنا:</b> لا نخترع وظائف ولا شركات ولا رواتب ولا روابط. المعلومات العامة مصدرها دليل التدريب المهني والمصادر الرسمية، وكل بحث عن فرصة يفتح موقع الجهة الرسمية نفسها. ما لا نستطيع التحقق منه، لا نعرضه.</div></div>';
  h += '</div>';
  return h;
};
function tile(icon,t,s,screen,tone){
  return '<button class="tile" onclick="go(\''+screen+'\')"><span class="ic '+(tone||'')+'">'+ic(icon,19)+'</span><span><b>'+esc(t)+'</b><span class="sub">'+esc(s)+'</span></span></button>';
}
function pathCard(de_,ar,txt,screen){
  return '<div class="card"><div class="de" style="font-weight:600; color:var(--primary-dark)">'+esc(de_)+'</div>'+
  '<div style="font-family:var(--font-display); font-weight:600; font-size:.95rem; margin-top:2px">'+esc(ar)+'</div>'+
  '<p class="small muted" style="margin-top:8px">'+esc(txt)+'</p>'+
  '<button class="linkbtn" style="margin-top:10px" onclick="go(\''+screen+'\')">اعرف أكثر</button></div>';
}

/* ================= Onboarding ================= */
SCREENS.onb = function(){
  const L = S.onb.loc, G = S.onb.goal;
  let h = pageHead('لنبدأ من وضعك أنت','سؤالان فقط. لا نطلب اسمك ولا بريدك — كل شيء يبقى داخل متصفحك.','البداية');
  h += '<div class="wrap narrow stack" style="padding-bottom:30px">';
  h += '<div class="qcard"><h3 style="margin-bottom:12px">أين أنت حاليًا؟</h3><div class="row">'+
    chip('in','أنا في ألمانيا', L==='in', 'loc') + chip('out','أنا خارج ألمانيا', L==='out','loc') + '</div></div>';
  h += '<div class="qcard"><h3 style="margin-bottom:12px">ما هدفك؟</h3><div class="row">'+
    [['unknown','لا أعرف — ساعدني'],['job','وظيفة'],['praktikum','Praktikum (تدريب قصير)'],['ausbildung','Ausbildung'],['studium','Studium'],['dual','Duales Studium'],['change','تغيير مجال']]
      .map(o=>chip(o[0],o[1],G===o[0],'goal')).join('')+'</div>'+
    '<p class="small muted" id="goalHelp" style="margin-top:10px">'+esc(GOAL_HELP[G]||'اختر هدفك وسنشرح لك ما يعنيه.')+'</p></div>';
  h += '<div class="note info" id="outNote" style="'+(L==='out'?'':'display:none')+'">'+ic('info',18)+'<div>لأنك خارج ألمانيا، ستجد قسمًا خاصًا بالطريق من بلدك: الأوراق، اللغة، التأشيرة، والاعتراف بالشهادة. <button class="linkbtn" onclick="go(\'abroad\')">افتحه الآن</button></div></div>';
  h += '<button class="btn lg block" id="onbNext" '+(L&&G?'':'disabled')+' onclick="finishOnb()">تابع إلى التشخيص</button>';
  h += '</div>';
  return h;
};
const GOAL_HELP = {
  unknown:'لا مشكلة — سنقترح عليك مهنًا من ميولك وظروفك، ثم نشرح لكل واحدة طريق الوصول إليها.',
  job:'وظيفة مباشرة (Arbeit): تعمل وتتقاضى راتبًا كاملًا من أول يوم. تناسب من لديه خبرة أو شهادة معترف بها.',
  praktikum:'Praktikum: تدريب عملي قصير (من أسبوعين إلى 6 أشهر) داخل شركة لتجرّب المهنة وتتعلم اللغة وتبني علاقات. قد يكون براتب قليل أو بدون (يختلف حسب نوعه ومدته)، وهو خطوة نحو Ausbildung أو وظيفة.',
  ausbildung:'Ausbildung: تدريب مهني مدفوع (2 إلى 3.5 سنة) تجمع فيه العمل في شركة والدراسة في مدرسة مهنية، وتنتهي بشهادة مهنية معترف بها.',
  studium:'Studium: دراسة جامعية (Bachelor / Master) في جامعة أو Fachhochschule، وتحتاج شهادة ثانوية معترفًا بها ولغة بمستوى عالٍ.',
  dual:'Duales Studium: دراسة جامعية مع عمل في شركة طوال الدراسة براتب شهري — تحصل على شهادة جامعية وخبرة عملية معًا.',
  change:'تغيير مجال: تنتقل من مهنتك الحالية إلى مهنة جديدة عبر دورة أو Weiterbildung أو تغيير المهنة.'
};
function chip(v,label,on,key){ return '<button class="chip '+(on?'on':'')+'" onclick="pickOnb(this,\''+key+'\',\''+v+'\')">'+esc(label)+'</button>'; }
/* التحديد يعدّل الأزرار في مكانها — بلا إعادة رسم وبلا قفزة إلى أعلى الصفحة */
function pickOnb(el,key,val){
  S.onb[key]=val; save();
  el.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');
  const n=document.getElementById('onbNext'); if(n) n.disabled = !(S.onb.loc && S.onb.goal);
  const o=document.getElementById('outNote'); if(o) o.style.display = (S.onb.loc==='out'?'flex':'none');
  const gh=document.getElementById('goalHelp'); if(gh && key==='goal') gh.textContent = GOAL_HELP[val]||'';
}
function finishOnb(){ S.onb.done=true; save(); go('assess'); }

/* ================= معالج التشخيص (Wizard) ================= */
let STEP = 0;
SCREENS.assess = function(){
  if(!S.onb.done) return SCREENS.onb();
  if(S.assessDone && STEP===0) return resultsIntro();
  if(STEP>=ASSESS.length) return wizardReview();
  const g = ASSESS[STEP];
  let h = '<div class="wrap narrow" style="padding:var(--s5) var(--s4) var(--s6)">';
  h += '<nav class="breadcrumb" aria-label="مسارك"><button onclick="go(\'home\')">الرئيسية</button><span class="sep">/</span>'+
       '<button onclick="STEP=0;go(\'assess\',null,{noPush:true})">اكتشف مهنتك</button><span class="sep">/</span>'+
       '<span>'+esc(g.title)+'</span></nav>';
  h += '<div class="stepper" role="progressbar" aria-valuemin="1" aria-valuemax="'+WIZARD_TOTAL+'" aria-valuenow="'+(STEP+1)+'" aria-label="تقدّمك في التشخيص" style="margin-top:var(--s4)">'+
    Array.from({length:WIZARD_TOTAL},(_,i)=>'<i class="'+(i<STEP?'done':i===STEP?'now':'')+'"></i>').join('')+'</div>';
  h += '<div class="row" style="justify-content:space-between; margin-bottom:var(--s3)">'+
    '<span class="eyebrow">الخطوة '+num(STEP+1)+' من '+num(WIZARD_TOTAL)+'</span>'+
    '<span class="tiny">'+esc(stepHintText())+'</span></div>';
  h += '<h1>'+esc(g.title)+'</h1>';
  h += '<p class="lede" style="margin-top:var(--s2); font-size:.98rem">'+esc(g.sub)+'</p>';
  h += '<div class="note info" style="margin:var(--s4) 0">'+ic('info',17)+'<div><b>لماذا نسأل هذا؟</b> '+esc(g.why)+'</div></div>';
  h += '<div class="stack">';
  g.qs.forEach(q=>{
    const cur = S.a[g.id][q.id];
    h += '<div class="qcard"><div class="q">'+esc(q.q)+(q.opt?' <span class="tiny">(اختياري)</span>':'')+'</div>';
    if(q.k==='choice'){
      h += '<div class="row">'+q.o.map(o=>'<button class="chip '+(cur===o[0]?'on':'')+'" aria-pressed="'+(cur===o[0])+'" onclick="pickA(this,\''+g.id+'\',\''+q.id+'\',\''+o[0]+'\')">'+esc(o[1])+'</button>').join('')+'</div>';
    } else if(q.k==='scale'){
      h += '<div class="scale">'+SCALE_LABELS.map((l,i)=>'<button class="'+(cur===i?'on':'')+'" aria-pressed="'+(cur===i)+'" onclick="pickA(this,\''+g.id+'\',\''+q.id+'\','+i+')">'+esc(l)+'</button>').join('')+'</div>';
    } else {
      h += '<input class="inp" value="'+esc(cur||'')+'" placeholder="'+esc(q.ph||'')+'" oninput="setA(\''+g.id+'\',\''+q.id+'\',this.value)">';
    }
    h += '</div>';
  });
  h += '</div>';
  h += '<div class="sticky-actions"><div class="row" style="flex-wrap:nowrap; gap:10px">'+
    (STEP>0?'<button class="btn ghost" onclick="stepGo(-1)">'+ic('arrow',15)+' السابق</button>':'')+
    '<button class="btn block" onclick="stepGo(1)">'+(STEP===ASSESS.length-1?'راجع وأنهِ':'التالي')+'</button></div>'+
    '<p class="tiny" id="stepHint" style="margin-top:8px; text-align:center">'+esc(stepHintText())+' · إجاباتك تُحفظ تلقائيًا، يمكنك الإغلاق والعودة لاحقًا</p></div>';
  h += '</div>';
  return h;
};
function stepMissing(){
  if(STEP>=ASSESS.length) return [];
  const g = ASSESS[STEP];
  return g.qs.filter(q=>!q.opt && (S.a[g.id][q.id]===undefined || S.a[g.id][q.id]===''));
}
function stepHintText(){
  const m = stepMissing().length;
  return m ? ('باقي '+m+' سؤال في هذه الخطوة') : 'أجبت على كل أسئلة هذه الخطوة';
}
/* اختيار الإجابة يعدّل الزر في مكانه فقط — تبقى في نفس موضعك على الصفحة */
function pickA(el,grp,q,v){
  S.a[grp][q]=v; save();
  el.parentElement.querySelectorAll('button').forEach(b=>{ b.classList.remove('on'); b.setAttribute('aria-pressed','false'); });
  el.classList.add('on'); el.setAttribute('aria-pressed','true');
  const hint=document.getElementById('stepHint');
  if(hint) hint.textContent = stepHintText()+' · إجاباتك تُحفظ تلقائيًا، يمكنك الإغلاق والعودة لاحقًا';
}
function setA(grp,q,v){ S.a[grp][q]=v; save(); }
function stepGo(d){
  if(d>0){
    const missing = stepMissing();
    if(missing.length){ toast('باقي '+missing.length+' سؤال في هذه الخطوة'); return; }
  }
  STEP += d;
  if(STEP<0) STEP=0;
  if(STEP>ASSESS.length) STEP=ASSESS.length;
  go('assess',null,{noPush:true});
}
/* الخطوة الأخيرة: مراجعة ثم عرض الخطة */
function wizardReview(){
  const a=S.a, L=[];
  const opt=(gid,qid)=>{
    for(const g of ASSESS){ if(g.id!==gid) continue; const q=g.qs.find(x=>x.id===qid); if(!q||!q.o) continue;
      const o=q.o.find(x=>x[0]===a[gid][qid]); if(o) return o[1]; }
    return a[gid][qid]||'—';
  };
  L.push(['الاسم', a.basics.name||'—']);
  L.push(['المدينة', [a.basics.city,a.basics.plz].filter(Boolean).join(' · ')||'—']);
  L.push(['التعليم', opt('basics','edu')]);
  L.push(['الاعتراف بالشهادة', opt('basics','recog')]);
  L.push(['الخبرة', opt('basics','exp')]);
  L.push(['الألمانية', a.lang.de==='unknown'?'غير محدد':(a.lang.de||'—')]);
  L.push(['الأولوية', opt('cond','speed')]);
  L.push(['السيرة الذاتية', opt('docs','cv')]);
  L.push(['الوضع القانوني', opt('docs','permit')]);
  let h='<div class="wrap narrow" style="padding:var(--s5) var(--s4) var(--s6)">';
  h += '<div class="stepper">'+Array.from({length:WIZARD_TOTAL},(_,i)=>'<i class="'+(i<WIZARD_TOTAL-1?'done':'now')+'"></i>').join('')+'</div>';
  h += '<span class="eyebrow">الخطوة '+num(WIZARD_TOTAL)+' من '+num(WIZARD_TOTAL)+'</span>';
  h += '<h1 style="margin-top:6px">خطتك جاهزة</h1>';
  h += '<p class="lede" style="margin-top:var(--s2); font-size:.98rem">راجع ما أدخلته سريعًا. أي شيء غير دقيق هنا سيجعل الخطة أقل دقة — يمكنك الرجوع وتعديله الآن.</p>';
  h += '<div class="card pad-lg" style="margin-top:var(--s4)">'+L.map(x=>kv(x[0],x[1])).join('')+'</div>';
  h += '<div class="row" style="margin-top:var(--s4); flex-wrap:nowrap">'+
    '<button class="btn ghost" onclick="stepGo(-1)">'+ic('arrow',15)+' رجوع للتعديل</button>'+
    '<button class="btn block lg" onclick="finishWizard()">اعرض خطتي</button></div>';
  h += '</div>';
  return h;
}
function finishWizard(){ STEP=0; S.assessDone=true; save(); go('dashboard'); }
function resultsIntro(){
  return pageHead('تشخيصك جاهز','أنجزت التشخيص سابقًا. يمكنك فتح لوحتك أو إعادة الإجابة إذا تغيّر وضعك.')+
  '<div class="wrap narrow stack" style="padding-bottom:var(--s6)">'+
  '<button class="btn lg block" onclick="go(\'dashboard\')">افتح لوحتي</button>'+
  '<button class="btn ghost block" onclick="go(\'results\')">اعرض ترتيب المهن</button>'+
  '<button class="btn ghost block" onclick="STEP=0;S.assessDone=false;save();go(\'assess\',null,{noPush:true})">أعد التشخيص من البداية</button></div>';
}

/* ================= النتائج ================= */
function ring(score){
  const c = 2*Math.PI*28, off = c*(1-score/100);
  return '<span class="ring"><svg viewBox="0 0 66 66"><circle cx="33" cy="33" r="28" stroke="var(--surface-2)" stroke-width="6" fill="none"/>'+
   '<circle cx="33" cy="33" r="28" stroke="url(#gr)" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/>'+
   '<defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5d62"/><stop offset="1" stop-color="#2f5d62"/></linearGradient></defs></svg><b>'+score+'</b></span>';
}
function ringL(score){ return '<span style="display:flex; flex-direction:column; align-items:center; gap:2px">'+ring(score)+'<span class="tiny" style="line-height:1.2">توافق معك</span></span>'; }
const PATH_HELP = {
  ausbildung:'<b>Ausbildung</b> = تدريب مهني مدفوع (2–3.5 سنة): عمل في شركة + مدرسة مهنية',
  dual:'<b>Duales Studium</b> = دراسة جامعية + عمل في شركة براتب',
  studium:'<b>Studium</b> = دراسة جامعية',
  quer:'<b>تغيير المهنة</b> = وظيفة مباشرة دون Ausbildung (عادةً كمساعد أو بخبرتك السابقة)',
  weiter:'<b>Weiterbildung</b> = دورة تأهيل لمن لديه مهنة سابقة'
};
function resultMini(r,i){
  return '<button class="tile" onclick="go(\'career\',\''+r.c.id+'\')"><span class="rank g'+(i+1)+'">'+(i+1)+'</span>'+
    '<span style="flex:1"><b>'+esc(r.c.ar)+'</b><span class="sub de" style="display:block; margin:2px 0 6px">'+esc(r.c.de)+'</span>'+
    '<span class="row" style="gap:8px"><span class="bar" style="max-width:110px"><i style="width:'+r.score+'%"></i></span><span class="num" style="font-weight:600; font-size:.85rem">'+r.score+'%</span><span class="tiny">توافق</span></span></span></button>';
}
SCREENS.results = function(){
  if(!S.assessDone) return SCREENS.assess();
  const all = matchAll(), top = all.slice(0,8);
  let h = pageHead('المهن الأقرب لك','الترتيب محسوب من إجاباتك أنت: ميولك، لغتك، تعليمك، هدفك، وظروفك. اضغط أي نتيجة لترى التفاصيل والخطوة التالية.','نتيجة التشخيص');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  if(S.onb.goal==='praktikum') h += '<div class="note good">'+ic('check',18)+'<div><b>هدفك: Praktikum.</b> التدريب العملي القصير يمكن عادةً في أغلب هذه المهن، لذلك رتّبناها حسب ميولك ولغتك. تحت كل مهنة نوعها الأساسي (Ausbildung / Studium / وظيفة) لأن الـPraktikum غالبًا خطوة نحوه — واضغط «ابحث عن Praktikum» لتفتح الإعلانات الجاهزة.</div></div>';
  h += nextStepsCard(top[0] && top[0].c.ar);
  h += '<div class="stack">'+top.map((r,i)=>resultCard(r,i)).join('')+'</div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>هذه نتيجة توجيه (<span class="de">Orientierung</span>) وليست قرارًا نهائيًا ولا تقييمًا رسميًا. المهن الحقيقية تختلف بين الشركات والولايات — استخدم النتيجة كنقطة انطلاق للبحث والسؤال.</div></div>';
  h += '<div><h2 style="margin-bottom:12px">تصفّح كل المجالات</h2><div class="grid c3">'+
    FIELDS.map(f=>'<button class="tile" onclick="go(\'field\',\''+f.id+'\')"><span class="ic t">'+ic('compass',18)+'</span><span><b>'+esc(f.ar)+'</b><span class="sub de">'+esc(f.de)+'</span></span></button>').join('')+
  '</div></div>';
  h += '<button class="btn ghost block" onclick="STEP=0;S.assessDone=false;save();go(\'assess\')">أعد التشخيص</button>';
  h += '</div>';
  return h;
};
function resultCard(r,i){
  const c = r.c;
  const F = [['الميول والشخصية',r.f.trait],['اللغة',r.f.lang],['التعليم',r.f.edu],['ملاءمة المسار',r.f.path],['سرعة الدخول',r.f.speed],['الظروف',r.f.cond]];
  return '<div class="card pad-lg"><div class="row" style="flex-wrap:nowrap; align-items:flex-start; gap:14px">'+
    '<span class="rank g'+(i+1)+'">'+(i+1)+'</span>'+
    '<div style="flex:1; min-width:0"><h3>'+esc(c.ar)+'</h3><div class="de small muted">'+esc(c.de)+'</div>'+
      '<div class="row" style="margin-top:8px">'+
        '<span class="pill blue">'+esc(fieldName(c.f))+'</span>'+
        c.p.map(p=>'<span class="pill">'+esc(pathLabel(p))+'</span>').join('')+
        (c.pay?'<span class="pill green">راتب التدريب: '+esc(c.pay)+'</span>':'')+
      '</div></div>'+
    ringL(r.score)+
  '</div>'+
  '<p class="small" style="margin-top:12px">'+esc(c.desc)+'</p>'+
  '<div class="note info" style="margin-top:10px">'+ic('info',17)+'<div><b>ما نوع هذه الفرصة؟</b><ul class="ticks" style="margin-top:6px">'+c.p.map(p=>'<li>'+(PATH_HELP[p]||esc(pathLabel(p)))+'</li>').join('')+'</ul>'+
    '<span class="tiny">الرقم ('+r.score+'%) = مدى توافق هذه المهنة مع إجاباتك (ميولك، لغتك، تعليمك، هدفك) — وليس نسبة قبولك في وظيفة.</span></div></div>'+
  (r.why.length? '<div class="note good" style="margin-top:12px">'+ic('check',17)+'<div><b>لماذا تناسبك؟</b> إجاباتك تشير إلى '+esc(r.why.join('، '))+' — وهذه من أهم متطلبات هذه المهنة.</div></div>' : '')+
  (r.gaps.length? '<div class="note warn" style="margin-top:10px">'+ic('alert',17)+'<div><b>ما الذي ينقصك؟</b><ul class="ticks warn" style="margin-top:6px">'+r.gaps.map(g=>'<li>'+esc(g.txt)+'</li>').join('')+'</ul></div></div>' : '')+
  '<details class="acc" style="margin-top:12px"><summary>كيف حُسبت هذه النتيجة؟</summary><div class="body"><div class="stack" style="gap:9px">'+
    F.map(f=>'<div class="factor"><span class="muted">'+esc(f[0])+'</span><span class="bar '+(f[1]>=.75?'t':f[1]>=.5?'':'a')+'"><i style="width:'+Math.round(f[1]*100)+'%"></i></span><span class="num">'+Math.round(f[1]*100)+'%</span></div>').join('')+
    '</div><p class="tiny" style="margin-top:10px">الأوزان: الميول 38% · المسار 20% · اللغة 17% · التعليم 11% · سرعة الدخول 8% · الظروف 6%. النتيجة النهائية تمرّ بمنحنى يوسّع الفروق بين المهن حتى لا تتشابه كل النتائج.</p></div></details>'+
  '<div class="row" style="margin-top:14px"><button class="btn" onclick="go(\'career\',\''+c.id+'\')">التفاصيل والخطوة التالية</button>'+
  '<button class="btn soft" onclick="searchFor(\''+c.id+'\')">'+ic('search',16)+' ابحث عن فرص تناسبك</button>'+
  (S.onb.goal==='praktikum'?'<button class="btn soft" onclick="searchPrak(\''+c.id+'\')">'+ic('search',16)+' ابحث عن Praktikum</button>':'')+'</div>'+
  '</div>';
}
function pathLabel(p){ return {ausbildung:'Ausbildung', dual:'Duales Studium', studium:'Studium', quer:'تغيير المهنة', weiter:'Weiterbildung'}[p]||p; }

/* ================= مجال ================= */
SCREENS.field = function(fid){
  const f = FIELDS.find(x=>x.id===fid) || FIELDS[0];
  const list = CAREERS.filter(c=>c.f===f.id);
  const scored = S.assessDone ? matchAll() : null;
  let h = pageHead(esc(f.ar), 'المهن المعترف بها في هذا المجال، مع متطلباتها العملية.', f.de);
  h += '<div class="wrap stack" style="padding-bottom:30px">';
  h += list.map(c=>{
    const r = scored ? scored.find(x=>x.c.id===c.id) : null;
    return '<button class="tile" onclick="go(\'career\',\''+c.id+'\')"><span class="ic">'+ic('compass',18)+'</span>'+
    '<span style="flex:1"><b>'+esc(c.ar)+'</b><span class="sub de">'+esc(c.de)+'</span>'+
    '<span class="row" style="margin-top:7px"><span class="pill">'+esc(c.lang)+' لغة</span><span class="pill">'+esc(c.dur)+'</span>'+(r?'<span class="pill blue">'+r.score+'% لك</span>':'')+'</span></span></button>';
  }).join('');
  h += '<button class="btn ghost block" onclick="go(\'results\')">رجوع إلى النتائج</button></div>';
  return h;
};

/* ================= تفاصيل مهنة ================= */
SCREENS.career = function(id){
  const c = byId(id) || CAREERS[0];
  const r = S.assessDone ? matchAll().find(x=>x.c.id===c.id) : null;
  let h = pageHead(esc(c.ar), esc(c.desc), fieldName(c.f));
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
    '<div><div class="de" style="font-size:1.02rem; font-weight:600; color:var(--primary-dark)">'+esc(c.de)+'</div>'+
    '<div class="row" style="margin-top:10px">'+c.p.map(p=>'<span class="pill blue">'+esc(pathLabel(p))+'</span>').join('')+'</div></div>'+
    (r?ringL(r.score):'')+'</div>'+
    '<div style="margin-top:14px">'+
      kv('المدة', c.dur)+
      kv('الحد الأدنى العملي للغة', c.lang)+
      kv('المدخل التعليمي الشائع', (EDUS.find(e=>e.id===c.edu)||{}).ar)+
      (c.pay? kv('راتب التدريب الشهري (متوسط)', c.pay+' — بحسب دليل التدريب المهني') : kv('راتب التدريب','غير مذكور في مصدرنا — راجع الإعلان أو وكالة العمل'))+
      kv('شفتات أو عمل ليلي', c.shift?'شائع في هذه المهنة':'غير شائع')+
    '</div></div>';

  h += nextStepsCard(c.ar);

  h += '<div class="grid c2">'+
    '<div class="card"><h3 style="margin-bottom:10px">ماذا ستتعلم؟</h3><ul class="ticks">'+c.learn.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
    '<div class="card"><h3 style="margin-bottom:10px">ما الذي تحتاجه؟</h3><ul class="ticks warn">'+c.req.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
  '</div>';

  if(r && r.gaps.length){
    h += '<div class="note warn">'+ic('alert',18)+'<div><b>الفجوة بينك وبين هذه المهنة الآن:</b><ul class="ticks warn" style="margin-top:6px">'+r.gaps.map(g=>'<li>'+esc(g.txt)+'</li>').join('')+'</ul>'+
      (r.gaps.some(g=>g.k==='lang')?'<button class="linkbtn" style="margin-top:8px" onclick="go(\'language\')">ابدأ بلغة المهنة</button>':'')+'</div></div>';
  }

  h += '<div class="card pad-lg"><h3 style="margin-bottom:6px">ابحث عن فرص حقيقية</h3>'+
    '<p class="small muted">جهّزنا البحث مسبقًا حسب مهنتك '+(userOrt()?'ومدينتك ('+esc(userOrt())+')':'')+'. الرابط يفتح موقع الجهة الرسمية نفسها.</p>'+
    '<div class="row" style="margin-top:14px">'+
      (c.p.includes('ausbildung')?extLink(baUrl({was:c.search, wo:userOrt(), umkreis:'25', art:'4'}),'ابحث عن Ausbildung في وكالة العمل'):'')+
      extLink(baUrl({was:c.search, wo:userOrt(), umkreis:'25', art:'1'}),'ابحث عن وظائف في وكالة العمل')+
      (c.study?extLink('https://www.hochschulkompass.de/studium/studiengangsuche.html','ابحث عن دراسة في Hochschulkompass'):'')+
    '</div>'+
    srcTag('Bundesagentur für Arbeit','https://www.arbeitsagentur.de/jobsuche/','الفلتر: المهنة + المدينة + 25 كم')+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="copyText(\''+js(c.search)+'\',\'تم نسخ اسم المهنة بالألماني\')">انسخ اسم المهنة بالألماني</button>'+
    '<button class="btn soft sm" onclick="go(\'jobs\')">افتح البحث المتقدم</button></div></div>';

  h += '<div class="row"><button class="btn ghost" onclick="go(\'results\')">'+ic('arrow',16)+' كل النتائج</button>'+
       '<button class="btn ghost" onclick="go(\'field\',\''+c.f+'\')">مهن أخرى في نفس المجال</button></div>';
  h += '</div>';
  return h;
};
function kv(k,v){ return '<div class="kv"><span>'+esc(k)+'</span><span>'+esc(v)+'</span></div>'; }
function extLink(url,label,soft){
  return '<a class="btn '+(soft?'soft':'')+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' '+ic('ext',15)+'</a>';
}
function searchPrak(id){
  const c = byId(id);
  SEARCH.term = c.search; SEARCH.art = '34';
  go('jobs');
}
function searchFor(id){
  const c = byId(id);
  SEARCH.term = c.search;
  SEARCH.art = c.p.includes('ausbildung') ? '4' : '1';
  go(c.p.includes('ausbildung') && !c.p.includes('quer') ? 'ausbildung' : 'jobs');
}
