/* ===== p12_screens3.js ===== */
/* ================= نسبة الجاهزية ================= */
function readiness(){
  const d=S.a.docs||{}, l=S.a.lang||{};
  const langMap={A1:.15,A2:.3,B1:.6,B2:.85,C1:1,unknown:.2};
  let fLang = langMap[l.de]||.2;
  if(l.cert==='yes') fLang=Math.min(1,fLang+.12); else if(l.cert==='soon') fLang=Math.min(1,fLang+.06);
  const fCerts = d.certs==='yes'?1 : d.certs==='some'?.5 : 0;
  const fRecog = (d.anabin==='yes'||d.anabin==='na')?1 : (S.a.basics.recog==='yes'?.8:0);
  const fCv = S.cv.analysis ? S.cv.analysis.score/100 : (d.cv==='yes'?.6 : d.cv==='old'?.3 : 0);
  const fApps = Math.min(1, S.apps.length/10);
  const fIv = Math.min(1, Object.keys(S.interview).length/5);
  const fProf = d.profile==='yes'?1 : d.profile==='weak'?.5 : 0;
  const parts=[
    { k:'اللغة الألمانية', v:fLang, w:.25, go:'language' },
    { k:'السيرة الذاتية', v:fCv, w:.20, go:'cv' },
    { k:'الشهادات والترجمة', v:fCerts, w:.15, go:'abroad' },
    { k:'الاعتراف بالمؤهل', v:fRecog, w:.10, go:'permits' },
    { k:'الطلبات المقدَّمة', v:fApps, w:.15, go:'tracker' },
    { k:'التحضير للمقابلة', v:fIv, w:.10, go:'interview' },
    { k:'ملفك المهني أونلاين', v:fProf, w:.05, go:'cv' }
  ];
  const total = parts.reduce((n,p)=>n+p.v*p.w,0);
  return { pct: Math.round(total*100), parts };
}
function userName(){ return (S.a.basics && S.a.basics.name || '').trim(); }
function permitMatches(){
  const goal=S.onb.goal, edu=eduIdx(S.a.basics.edu);
  return PERMITS.filter(p=>{
    if(p.goals.includes(goal)) return true;
    if(goal==='job' && edu>=4 && (p.id==='p18b'||p.id==='p18g'||p.id==='p20')) return true;
    return false;
  });
}

/* ================= لوحتي (Dashboard) ================= */
SCREENS.dashboard = function(){
  if(!S.assessDone) return SCREENS.assess();
  const r = readiness(), top = matchAll().slice(0,3), name=userName();
  const pm = permitMatches();
  let h = '<div class="wrap" style="padding:var(--s5) var(--s4) var(--s6)">';
  h += '<div class="greet"><h1>'+(name?('مرحبًا، '+esc(name)):'أهلًا بك')+'</h1>'+
       '<span class="pill teal">'+esc(statusLocLabel())+'</span></div>';
  h += '<p class="lede" style="margin-top:var(--s2); font-size:.98rem">هذه لوحتك: أين أنت الآن، وما المسار الأقرب لك، وما الخطوة التي تستحق وقتك اليوم.</p>';

  h += '<div class="grid c2" style="margin-top:var(--s5)">';
  /* بطاقة الجاهزية */
  h += '<div class="card pad-lg"><div class="scorewrap">'+ringXl(r.pct)+
    '<div><div class="eyebrow">جاهزيتك لسوق العمل الألماني</div>'+
    '<h3 style="margin-top:4px">'+esc(readyLabel(r.pct))+'</h3>'+
    '<p class="small muted" style="margin-top:4px">محسوبة من إجاباتك وما أنجزته داخل المنصة.</p></div></div>'+
    '<div class="stack" style="gap:9px; margin-top:var(--s4)">'+
    r.parts.map(p=>'<button class="factor" style="background:none;border:0;padding:0;cursor:pointer;font-family:var(--font-ar);text-align:right;width:100%" onclick="go(\''+p.go+'\')">'+
      '<span class="muted">'+esc(p.k)+'</span>'+
      '<span class="bar '+(p.v>=.75?'g':p.v>=.4?'':'a')+'"><i style="width:'+Math.round(p.v*100)+'%"></i></span>'+
      '<span class="num">'+Math.round(p.v*100)+'%</span></button>').join('')+
    '</div></div>';
  /* بطاقة الوضع الحالي */
  const b=S.a.basics, l=S.a.lang, d=S.a.docs;
  h += '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">وضعك الحالي</h3>'+
    kv('الألمانية', l.de==='unknown'?'غير محدد':(l.de||'—')+(l.cert==='yes'?' · بشهادة معتمدة':''))+
    kv('الخبرة', ({'0':'بدون خبرة','1_2':'سنة – سنتان','3_5':'3 – 5 سنوات','6p':'أكثر من 5 سنوات'})[b.exp]||'—')+
    kv('السيرة الذاتية', S.cv.analysis? ('محلّلة — '+S.cv.analysis.score+'/100') : ({yes:'جاهزة',old:'تحتاج تحديثًا',no:'لم تبدأ'})[d.cv]||'—')+
    kv('الشهادات', ({yes:'مترجمة ومصدّقة',some:'بعضها',no:'لم تبدأ'})[d.certs]||'—')+
    kv('الطلبات', S.apps.length? (S.apps.length+' طلب — الهدف 35–40') : 'لم تبدأ بعد')+
    kv('الوضع القانوني', ({de_ok:'إقامة سارية',de_wait:'قيد المعالجة',out:'خارج ألمانيا',out_started:'بدأت إجراءات التأشيرة'})[d.permit]||'—')+
    '</div>';
  h += '</div>';

  h += '<div style="margin-top:var(--s5)">'+nbaCard()+'</div>';

  /* المسار الموصى به */
  if(top.length){
    h += '<div style="margin-top:var(--s6)"><div class="row" style="justify-content:space-between; margin-bottom:var(--s3)">'+
      '<h2>المسار الموصى به لك</h2><button class="linkbtn" onclick="go(\'results\')">كل النتائج</button></div>'+
      '<div class="grid c3">'+top.map((x,i)=>resultMini(x,i)).join('')+'</div></div>';
  }
  /* التصاريح المحتملة */
  if(pm.length){
    h += '<div style="margin-top:var(--s6)"><div class="row" style="justify-content:space-between; margin-bottom:var(--s3)">'+
      '<h2>مسارات الإقامة المحتملة لوضعك</h2><button class="linkbtn" onclick="go(\'permits\')">كل الأنواع</button></div>'+
      '<div class="grid c2">'+pm.slice(0,2).map(p=>permitCard(p,true)).join('')+'</div></div>';
  }
  /* اختصارات */
  h += '<div style="margin-top:var(--s6)"><h2 style="margin-bottom:var(--s3)">اختصارات</h2><div class="grid c4">'+
    tile('map','خطتي','الجدول الزمني والقوائم','roadmap')+
    tile('search','ابحث الآن','بحث حقيقي مجهّز بمهنتك','jobs','t')+
    tile('award','المنح','16 منحة + تجهيز الملف والمقابلة','grants','g')+
    tile('doc','سيرتي الذاتية','تحليل وبناء وتنزيل Word','cv','a')+
  '</div></div>';
  h += '<div class="note info" style="margin-top:var(--s6)">'+ic('info',18)+'<div>نسبة الجاهزية أداة تحفيز وتنظيم، وليست تقييمًا رسميًا ولا تنبؤًا بقبولك. الشركات والسفارات لا ترى هذه النسبة ولا تعتمد عليها.</div></div>';
  h += '</div>';
  return h;
};
function readyLabel(p){
  if(p<25) return 'في البداية — الأساسيات أولًا';
  if(p<50) return 'تتقدّم — أكمل ملفك';
  if(p<75) return 'جاهز تقريبًا — ابدأ التقديم بكثافة';
  return 'جاهز — ركّز على المقابلات والمتابعة';
}
function ringXl(score){
  const c=2*Math.PI*46, off=c*(1-score/100);
  return '<span class="ring xl"><svg viewBox="0 0 108 108"><circle cx="54" cy="54" r="46" stroke="var(--surface-2)" stroke-width="9" fill="none"/>'+
   '<circle cx="54" cy="54" r="46" stroke="url(#grx)" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/>'+
   '<defs><linearGradient id="grx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1F5FBF"/><stop offset="1" stop-color="#F2A900"/></linearGradient></defs></svg><b>'+score+'%</b></span>';
}

/* ================= التطوع ================= */
let VOLF='all';
SCREENS.volunteer = function(){
  const list = VOLF==='all' ? ORGS : ORGS.filter(o=>o.t===VOLF);
  const rec = orgRecommend();
  let h = pageHead('التطوع في ألمانيا','سنة التطوع ليست عملًا بلا مقابل — هي طريق معترف به للدخول إلى النظام الألماني: مصروف جيب وتأمين، وأحيانًا سكن وطعام، وشهادة تفتح لك <span class="de">Ausbildung</span> والدراسة لاحقًا.','Freiwilligendienst');
  h += '<div class="wrap stack-lg" style="padding-bottom:var(--s6)">';
  h += printBar('volPrint()','volDocx()','اطبع دليل المنظمات / احفظ PDF');
  h += '<div class="grid c3">'+VOL_TYPES.map(t=>
    '<div class="card"><div class="de" style="font-weight:600; color:var(--primary-dark)">'+esc(t.de)+'</div>'+
    '<div style="font-family:var(--font-display); font-weight:600; font-size:.95rem; margin-top:2px">'+esc(t.ar)+'</div>'+
    '<p class="small muted" style="margin-top:8px">'+esc(t.note)+'</p></div>').join('')+'</div>';
  h += '<div><div class="row" style="justify-content:space-between; margin-bottom:var(--s3)"><h2>المنظمات</h2>'+
    '<span class="tiny">'+num(list.length)+' من '+num(ORGS.length)+'</span></div>'+
    '<div class="row" style="margin-bottom:var(--s4)">'+
    [['all','الكل']].concat(VOL_TYPES.map(t=>[t.id,t.ar])).map(f=>
      '<button class="chip '+(VOLF===f[0]?'on':'')+'" onclick="VOLF=\''+f[0]+'\';rerender()">'+esc(f[1])+'</button>').join('')+
    '</div>';
  if(!list.length){
    h += '<div class="state">'+ic('search',22)+'<b>لا توجد منظمات في هذا التصنيف</b>'+
      '<p>جرّب تصنيفًا آخر، أو اعرض الكل — كل المنظمات العشرين متاحة دائمًا.</p>'+
      '<button class="btn ghost sm" style="margin-top:var(--s3)" onclick="VOLF=\'all\';rerender()">اعرض الكل</button></div>';
  } else {
    h += '<div class="grid c2">'+list.map(o=>orgCard(o, rec.includes(o.id))).join('')+'</div>';
  }
  h += '</div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">قبل أن ترسل أول إيميل</h3><ul class="ticks">'+
    VOL_TIPS.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+
    '<div class="srcline" style="margin-top:var(--s3)">'+ic('info',12)+'<span>المصدر: '+esc(VOL_SRC)+'</span></div></div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>الشروط والمواعيد وطرق التقديم تتغير من سنة لأخرى. تأكّد دائمًا من صفحة <span class="de">Kontakt</span> على الموقع الرسمي قبل إرسال طلبك، ولا تدفع رسومًا لأي وسيط.</div></div>';
  h += '</div>';
  return h;
};
function orgRecommend(){
  const t=S.a.traits||{}, d=S.a.docs||{}, out=[];
  const want=[];
  if((t.care||0)>=2) want.push('health','social','kids');
  if((t.out||0)>=2) want.push('env');
  if((t.ppl||0)>=2) want.push('social','youth');
  if(S.onb.loc==='in' || d.permit==='de_ok') want.push('newcomer');
  if(langIdx(S.a.lang.de)<=1) want.push('lang','newcomer');
  ORGS.forEach(o=>{ if(o.k.some(k=>want.includes(k))) out.push(o.id); });
  return out.slice(0,8);
}
function orgCard(o, rec){
  const type = VOL_TYPES.find(t=>t.id===o.t)||{};
  return '<article class="entity"><div class="body">'+
    '<div class="row" style="justify-content:space-between; align-items:flex-start; gap:var(--s2)">'+
      '<div class="orgrow">'+obBadge(o.n)+'<h3>'+esc(o.n)+'</h3></div>'+
      (rec?'<span class="pill teal">قد تناسبك</span>':'')+
    '</div>'+
    '<div class="row" style="margin-top:6px"><span class="pill outline de">'+esc(o.tag)+'</span><span class="pill">'+esc(type.ar||'')+'</span></div>'+
    '<p class="small" style="margin-top:var(--s3)">'+esc(o.d)+'</p>'+
    '<div class="why"><b>مناسبة لـ:</b> '+esc(o.f)+'</div>'+
  '</div><div class="foot">'+
    (VOL_APPLY[o.id]?'<a class="btn lg block" style="width:100%" href="'+esc(VOL_APPLY[o.id])+'" target="_blank" rel="noopener noreferrer">'+esc(VOL_APPLY_LABEL[o.t]||'تطوّع الآن')+' '+ic('ext',14)+'</a>':
      '<p class="tiny muted" style="width:100%; margin:0">لم نتأكد من صفحة تقديم مباشرة لهذه المنظمة — تصفّح موقعها الرسمي.</p>')+
    '<a class="btn '+(VOL_APPLY[o.id]?'ghost ':'')+'sm" href="'+esc(o.u)+'" target="_blank" rel="noopener noreferrer">الموقع الرسمي '+ic('ext',13)+'</a>'+
    '<button class="btn soft sm" onclick="mailDraft(\''+o.id+'\')">'+ic('mailic',13)+' ابعت إيميل جاهز</button>'+
    '<button class="btn ghost sm" onclick="copyText(\''+js(o.e)+'\',\'تم نسخ البريد\')">انسخ البريد</button>'+
  '</div></article>';
}
function mailBody(o, n){
  n = (n||'').trim() || '[Ihr Name]';
  const lvl=(S.a.lang.de&&S.a.lang.de!=='unknown')?S.a.lang.de:'A2';
  return 'Sehr geehrte Damen und Herren,\n\n'+
    'mein Name ist '+n+' und ich interessiere mich sehr für einen Freiwilligendienst bei '+o.n+'.\n'+
    'Mein Deutschniveau ist '+lvl+'. Ich suche '+(o.t==='camp'?'ein kurzes Workcamp':(o.t==='inland'?'ein FSJ/BFD in Deutschland':'einen internationalen Freiwilligendienst (weltwärts/IJFD)'))+'.\n\n'+
    'Könnten Sie mir bitte mitteilen:\n'+
    '- Welche Voraussetzungen gelten (Alter, Sprache, Termine)?\n'+
    '- Wann ist die nächste Bewerbungsfrist?\n'+
    '- Gibt es eine finanzielle Unterstützung oder Unterkunft?\n\n'+
    'Gerne sende ich Ihnen meinen Lebenslauf zu.\n\n'+
    'Vielen Dank für Ihre Zeit.\nMit freundlichen Grüßen\n'+n;
}
/* بريد فُحص ظهوره على الموقع الرسمي للمنظمة (نوفمبر 2026). الباقي لم نستطع تأكيده، فنُنبّه المستخدم. */
const ORG_MAIL_OK = ['volunta_info','amigos','ice','sci','via','icja','icja_bew','adra'];
let MDO = null;
function mailDraft(id){
  const o=ORGS.find(x=>x.id===id); if(!o) return; MDO = o;
  const n=userName();
  openSheet('<h3>إيميل إلى '+esc(o.n)+'</h3>'+
    '<p class="small muted" style="margin:6px 0 10px">الرسالة جاهزة بالألمانية. <b>غيّر اسمك فقط</b> ثم أرسلها.</p>'+
    '<div class="field"><label>اسمك الكامل</label><input class="inp" id="mdName" value="'+esc(n)+'" placeholder="Vor- und Nachname" oninput="mailUpd()"></div>'+
    '<p class="small" style="margin-top:8px">إلى: <b dir="ltr">'+esc(o.e)+'</b></p>'+
    (ORG_MAIL_OK.indexOf(o.id)<0?'<div class="note warn">'+ic('alert',18)+'<div>لم نستطع تأكيد هذا البريد من موقع المنظمة الرسمي. إن رجعت رسالتك بخطأ، راسلهم من <a href="'+esc(o.u)+'" target="_blank" rel="noopener noreferrer">موقعهم الرسمي</a>.</div></div>':'')+
    '<pre id="mdPre" style="white-space:pre-wrap; direction:ltr; text-align:left; font-family:var(--font-lat); font-size:.82rem; line-height:1.7; background:var(--surface-3); border:1px solid var(--border); border-radius:12px; padding:14px; margin-top:10px">'+esc(mailBody(o,n))+'</pre>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
    '<a class="btn" id="mdSend" href="mailto:'+esc(o.e)+'?subject='+encodeURIComponent('Anfrage Freiwilligendienst')+'&body='+encodeURIComponent(mailBody(o,n))+'">'+ic('mailic',15)+' افتح بريدي وأرسل</a>'+
    '<button class="btn soft" onclick="copyText(mailBody(MDO,document.getElementById(\'mdName\').value),\'تم نسخ الرسالة\')">انسخ الرسالة</button>'+
    '<button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
}
function mailUpd(){
  const n = document.getElementById('mdName').value;
  document.getElementById('mdPre').textContent = mailBody(MDO,n);
  document.getElementById('mdSend').href = 'mailto:'+MDO.e+'?subject='+encodeURIComponent('Anfrage Freiwilligendienst')+'&body='+encodeURIComponent(mailBody(MDO,n));
}

/* ================= الإقامة والتأشيرات ================= */
let PCAT='all';
SCREENS.permits = function(){
  const matches = permitMatches().map(p=>p.id);
  const list = PCAT==='all' ? PERMITS : PERMITS.filter(p=>p.cat===PCAT);
  let h = pageHead('تصاريح الإقامة في ألمانيا','مرجع سريع لأنواع الإقامة حسب قانون الإقامة (<span class="de">AufenthG</span>). كل رقم مادة هنا هو نفسه المطبوع على بطاقة الإقامة، ويفتح النص الرسمي الكامل.','Aufenthaltstitel');
  h += '<div class="wrap stack-lg" style="padding-bottom:var(--s6)">';
  h += printBar('permPrint()','permDocx()','اطبع دليل الإقامات / احفظ PDF');
  h += '<div class="note bad">'+ic('alert',18)+'<div><b>هذه ليست استشارة قانونية.</b> المنصة تشرح الأنواع فقط ولا تقيّم حالتك ولا تعدك بنتيجة. المرجع النهائي هو دائرة الأجانب (<span class="de">Ausländerbehörde</span>) أو السفارة الألمانية في بلدك.</div></div>';
  h += '<div class="row">'+[['all','الكل']].concat(PERMIT_CATS.map(c=>[c.id,c.ar])).map(c=>
    '<button class="chip '+(PCAT===c[0]?'on':'')+'" onclick="PCAT=\''+c[0]+'\';rerender()">'+esc(c[1])+'</button>').join('')+'</div>';
  if(S.assessDone && matches.length){
    h += '<div class="note good">'+ic('check',18)+'<div><b>حسب هدفك ومؤهلك</b>، هذه الأنواع قد تكون الأقرب لحالتك: '+
      matches.map(id=>{const p=PERMITS.find(x=>x.id===id); return esc(p.art);}).join(' · ')+
      ' — تحقّق من شروط كل نوع في المصدر الرسمي.</div></div>';
  }
  h += '<div class="grid c2">'+list.map(p=>permitCard(p, matches.includes(p.id))).join('')+'</div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:var(--s3)">الاعتراف بالشهادات المهنية</h3>'+
    '<div class="grid c2">'+
    '<div><div class="pill amber">مهن منظَّمة — تحتاج معادلة قبل العمل</div><p class="small" style="margin-top:var(--s2)">'+esc(RECOGNITION.regulated)+'</p></div>'+
    '<div><div class="pill green">مهن غير منظَّمة — يمكن العمل بها مباشرة</div><p class="small" style="margin-top:var(--s2)">'+esc(RECOGNITION.free)+'</p></div>'+
    '</div></div>';
  h += '<div><h2 style="margin-bottom:var(--s3)">الجهات الرسمية</h2><div class="grid c2">'+
    OFFICIAL_BODIES.map(b=>'<article class="entity"><div class="body"><div class="orgrow">'+obBadge(b.n)+'<h3>'+esc(b.n)+'</h3></div>'+
      '<div class="small muted">'+esc(b.ar)+'</div><p class="small" style="margin-top:var(--s2)">'+esc(b.d)+'</p>'+
      (b.tel?'<div class="srcline">'+ic('info',12)+'<span class="num">'+esc(b.tel)+'</span></div>':'')+
      '</div><div class="foot">'+
      '<a class="btn sm" href="'+esc(b.u)+'" target="_blank" rel="noopener noreferrer">افتح '+ic('ext',13)+'</a>'+
      (b.mail?'<a class="btn ghost sm" href="mailto:'+esc(b.mail)+'">'+ic('mailic',13)+' بريد</a>':'')+
      '</div></article>').join('')+'</div></div>';
  h += '<div class="srcline">'+ic('info',12)+'<span>المصدر: '+esc(PERMIT_SRC)+'</span><span class="dot-s"></span><span>آخر تحقق: '+num(CHECKED)+'</span></div>';
  h += '</div>';
  return h;
};
function permitCard(p, match){
  return '<article class="entity"><div class="body">'+
    '<div class="row" style="justify-content:space-between; align-items:flex-start; gap:var(--s2)">'+
      '<span class="artnum">'+esc(p.art)+'</span>'+
      (match?'<span class="pill teal">قد يناسب وضعك</span>':'<span class="pill outline">يحتاج تحققًا</span>')+
    '</div>'+
    '<h3 style="margin-top:var(--s2)">'+esc(p.t)+'</h3>'+
    '<p class="small" style="margin-top:var(--s2)">'+esc(p.d)+'</p>'+
    '<div style="margin-top:var(--s3)"><div class="pill">أهم المتطلبات</div><ul class="ticks" style="margin-top:var(--s2)">'+
      p.need.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></div>'+
    '<div class="why"><b>خطوتك التالية:</b> '+esc(p.next)+'</div>'+
  '</div><div class="foot">'+
    '<a class="btn sm" href="'+esc(p.u)+'" target="_blank" rel="noopener noreferrer">نص المادة الرسمي '+ic('ext',13)+'</a>'+
    '<a class="btn ghost sm" href="https://www.make-it-in-germany.com/" target="_blank" rel="noopener noreferrer">Make it in Germany '+ic('ext',13)+'</a>'+
  '</div></article>';
}

/* ================= خطتي — الجدول الزمني ================= */
/* الوضع الفعلي لبناء الخطة: 'de' (بألمانيا) · 'eu' (اتحاد أوروبي) · 'outside' (خارج الاتحاد)
   يعتمد أولًا على اختيار "أين تعيش؟"، وإن لم يُختر بعد يرجع للسؤال القديم عند التسجيل. */
function rmMode(){
  if(S.status) return S.status;
  return (S.onb.loc==='out' || (S.a.docs&&(S.a.docs.permit==='out'||S.a.docs.permit==='out_started'))) ? 'outside' : 'de';
}
function roadmapPhases(){
  const mode = rmMode();
  const searchD = mode==='outside'
    ? 'بمعظم الحالات لازم تتقبّل بعمل أو مكان تدريب قبل ما تنتقل فعليًا — أو تستخدم بطاقة الفرص (Chancenkarte) لتجي وتبحث من داخل ألمانيا حتى 12 شهرًا. اختر مسارك من دليلك الكامل.'
    : mode==='eu'
    ? 'عندك حرية تنقل كاملة: فيك تنتقل أولًا وتبحث وأنت بألمانيا، أو تقدّم من بلدك وتنتقل بعد القبول — الاثنان صحيحان وما فيه إجبار على ترتيب معيّن.'
    : 'أنت أصلًا بألمانيا، فلا داعي للانتقال — ركّز على البحث والتقديم مباشرة.';
  const P=[
    { id:'p1', t:'التحضير', d:'ملفك وأوراقك ولغتك — كل ما يجب أن يكون جاهزًا قبل أول طلب.', items:[
      { id:'rm1_cv', t:'سيرة ذاتية بالألمانية جاهزة (Lebenslauf)', auto:()=>!!S.cv.analysis, go:'cv' },
      { id:'rm1_certs', t:'ترجمة الشهادات وتصديقها', auto:()=>S.a.docs.certs==='yes' },
      { id:'rm1_anabin', t:'التحقق من الشهادة في anabin', auto:()=>S.a.docs.anabin==='yes'||S.a.docs.anabin==='na', go:'permits' },
      { id:'rm1_lang', t:'شهادة لغة معتمدة (Goethe / telc / ÖSD)', auto:()=>S.a.lang.cert==='yes', go:'language' },
      { id:'rm1_prof', t:'ملف مهني على LinkedIn أو XING', auto:()=>S.a.docs.profile==='yes' }
    ]},
    { id:'p2', t:'البحث', d:searchD, items:[
      { id:'rm2_career', t:'تحديد المهنة المستهدفة', auto:()=>S.assessDone, go:'results' },
      { id:'rm2_route', t: mode==='outside' ? 'اخترت مسارك: تقديم من بلدك أولًا، أو بطاقة الفرص للبحث من الداخل؟' : mode==='eu' ? 'حددت: تنتقل أولًا ولا تقدّم من بلدك وتنتظر القبول؟' : 'راجعت تصريح إقامتك يسمح بهذا العمل أو التدريب؟', go: mode==='outside'?'res_outside':mode==='eu'?'res_eu':'permits' },
      { id:'rm2_ba', t:'بحث محفوظ في وكالة العمل الاتحادية', go:'jobs' },
      { id:'rm2_portal', t:'حساب وتنبيهات في Ausbildung.de أو بوابة مناسبة', go:'ausbildung' },
      { id:'rm2_init', t:'مراسلة 5 شركات مباشرة (Initiativbewerbung)' },
      { id:'rm2_ihk', t:'طلب قائمة الشركات المعتمدة من IHK أو HWK' }
    ].concat(mode==='de'?[{ id:'rm2_vol', t:'التفكير في التطوع كمدخل (FSJ / BFD)', go:'volunteer' }]:[])},
    { id:'p3', t:'التقديم', d:'الكمية والجودة معًا: الدليل ينصح بـ 35–40 طلبًا.', items:[
      { id:'rm3_letter', t:'رسالة تقديم مخصصة لكل شركة', auto:()=>!!(S.bw&&S.bw.firma), go:'bewerbung' },
      { id:'rm3_pdf', t:'ملف تقديم كامل في PDF واحد باسم واضح' },
      { id:'rm3_10', t:'10 طلبات مُرسلة', auto:()=>S.apps.length>=10, go:'tracker' },
      { id:'rm3_25', t:'25 طلبًا مُرسلًا', auto:()=>S.apps.length>=25, go:'tracker' },
      { id:'rm3_40', t:'40 طلبًا مُرسلًا', auto:()=>S.apps.length>=40, go:'tracker' },
      { id:'rm3_follow', t:'متابعة كل طلب بعد 5–7 أيام', go:'tracker' }
    ]},
    { id:'p4', t:'المقابلة', d:'الاستعداد يصنع الفرق أكثر من اللغة نفسها.', items:[
      { id:'rm4_gen', t:'التدرب على الأسئلة العامة', auto:()=>Object.keys(S.interview).length>=3, go:'interview' },
      { id:'rm4_field', t:'التدرب على أسئلة مجالك', go:'interview' },
      { id:'rm4_q', t:'تجهيز أسئلتك أنت للشركة' },
      { id:'rm4_de', t:'تجربة المقابلة بصوت عالٍ بالألمانية مع شخص آخر — أغلب مقابلات هذه المرحلة تكون أونلاين' }
    ]},
    { id:'p5', t: mode==='outside'?'العقد والتأشيرة':mode==='eu'?'العقد والانتقال':'العقد وتحديث إقامتك',
      d: mode==='outside' ? 'بعد القبول تبدأ مرحلة الأوراق الرسمية — التأشيرة تُطلب من بلدك فقط.'
       : mode==='eu' ? 'ما تحتاج تأشيرة ولا تصريح إقامة (Aufenthaltstitel) — حقك بالإقامة تلقائي كمواطن اتحاد أوروبي، بس فيك تبلش الترتيب فورًا.'
       : 'راجع فقط إن كان قبولك يغيّر غرض إقامتك الحالية.',
      items: mode==='outside' ? [
        { id:'rm5_contract', t:'قراءة العقد بعناية قبل التوقيع (المدة، الراتب، فترة التجربة)' },
        { id:'rm5_type', t:'تحديد نوع الإقامة/التأشيرة المناسب لحالتك', go:'permits' },
        { id:'rm5_docs', t:'تجهيز ملف التأشيرة كاملًا', go:'abroad' },
        { id:'rm5_money', t:'إثبات تمويل المعيشة (حساب مغلق أو كفالة أو عقد)' },
        { id:'rm5_termin', t:'حجز موعد السفارة الألمانية في بلدك ومتابعته', go:'res_outside' }
      ] : mode==='eu' ? [
        { id:'rm5_contract', t:'قراءة العقد بعناية قبل التوقيع' },
        { id:'rm5_free', t:'تأكيد وضعك: لا تأشيرة ولا Aufenthaltstitel مطلوبان — فقط تسجيل عنوان لاحقًا', go:'res_eu' },
        { id:'rm5_wohn_find', t:'إيجاد سكن وطلب Wohnungsgeberbestätigung من صاحب البيت (تحتاجها للتسجيل)' },
        { id:'rm5_travel', t:'حجز السفر والسكن المؤقت لأول أسبوعين' }
      ] : [
        { id:'rm5_contract', t:'قراءة العقد بعناية قبل التوقيع' },
        { id:'rm5_type', t:'مراجعة نوع إقامتك وهل يسمح بهذا العمل تحديدًا', go:'permits' },
        { id:'rm5_amt', t:'حجز موعد في دائرة الأجانب لتحديث غرض الإقامة إن لزم' }
      ]},
    { id:'p6', t: mode==='de'?'الاستقرار والتطور':'الوصول والتسجيل',
      d: mode==='outside' ? 'أول أسابيعك في ألمانيا — بترتيب صحيح.'
       : mode==='eu' ? 'أول خطوة رسمية عند الوصول هي تسجيل عنوانك (Anmeldung) — إلزامية خلال أسبوعين.'
       : 'بعد بدء العمل: ثبّت وضعك وطوّر مسارك.',
      items: mode==='outside' ? [
        { id:'rm6_wohn', t:'تأمين سكن (WG أو سكن متدربين)', go:'kb' },
        { id:'rm6_anmeldung', t:'تسجيل السكن (Anmeldung) في مكتب المواطنين خلال أسبوعين' },
        { id:'rm6_bank', t:'فتح حساب بنكي' },
        { id:'rm6_kv', t:'التأمين الصحي' },
        { id:'rm6_steuer', t:'استلام الرقم الضريبي (Steuer-ID)' },
        { id:'rm6_start', t:'بدء العمل أو التدريب' }
      ] : mode==='eu' ? [
        { id:'rm6_anmeldung', t:'حجز موعد بمكتب المواطنين (Bürgeramt/Einwohnermeldeamt) لمنطقة سكنك وتسجيل عنوانك' },
        { id:'rm6_bescheinigung', t:'طلب شهادة التسجيل (Anmeldebescheinigung) إن طُلبت منك رسميًا', go:'res_eu' },
        { id:'rm6_bank', t:'فتح حساب بنكي' },
        { id:'rm6_kv', t:'التأمين الصحي (إلزامي بألمانيا)' },
        { id:'rm6_steuer', t:'استلام الرقم الضريبي (Steuer-ID) — يصلك تلقائيًا بعد التسجيل' },
        { id:'rm6_start', t:'بدء العمل أو التدريب' }
      ] : [
        { id:'rm6_probe', t:'اجتياز فترة التجربة (Probezeit)' },
        { id:'rm6_lang', t:'مواصلة اللغة إلى المستوى التالي', go:'language' },
        { id:'rm6_weiter', t:'خطة تطوير: Weiterbildung أو Meister أو دراسة', go:'sources' }
      ]}
  ];
  return P;
}
function rmDone(it){ return (it.auto && it.auto()) || !!S.checks[it.id]; }
function rmProgress(){
  const ph=roadmapPhases(); let d=0,t=0;
  ph.forEach(p=>p.items.forEach(i=>{ t++; if(rmDone(i)) d++; }));
  return { done:d, total:t, pct: t? Math.round(d/t*100):0, phases:ph };
}
SCREENS.roadmap = function(){
  const R = rmProgress();
  let h = pageHead('خطتي','ست مراحل من «لا أعرف ماذا أفعل» إلى بدء العمل. كل مرحلة تُفتح لترى مهامها، وما تنجزه في المنصة يُعلَّم تلقائيًا.','Mein Weg');
  h += '<div class="wrap stack-lg" style="padding-bottom:var(--s6)">';
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between; margin-bottom:var(--s2)">'+
    '<b>تقدّمك الإجمالي</b><span class="num" style="font-weight:600">'+R.done+' / '+R.total+' · '+R.pct+'%</span></div>'+
    '<div class="prog"><i style="width:'+R.pct+'%"></i></div>'+
    '<div class="row" style="margin-top:var(--s4)">'+
      '<button class="btn" onclick="printRoadmap()">'+ic('download',16)+' نزّل الخطة PDF</button>'+
      '<button class="btn soft" onclick="downloadRoadmapDocx()">نزّلها كملف Word</button>'+
    '</div></div>';
  h += nbaCard();
  h += '<div class="tl">'+R.phases.map((p,idx)=>{
    const done=p.items.filter(rmDone).length, all=p.items.length;
    const state = done===all ? 'done' : (R.phases.findIndex(x=>x.items.filter(rmDone).length<x.items.length)===idx ? 'now':'');
    return '<details class="tl-item '+state+'" '+(state==='now'?'open':'')+'>'+
      '<summary><span class="idx">'+(done===all?ic('check',16,2.4):num(String(idx+1).padStart(2,'0')))+'</span>'+
      '<span><b style="font-family:var(--font-display); display:block">'+esc(p.t)+'</b>'+
      '<span class="tiny">'+esc(p.d)+'</span>'+
        '<span class="prog" style="margin-top:6px; height:5px"><i style="width:'+Math.round(done/all*100)+'%"></i></span></span>'+
      '<span class="row" style="gap:8px; flex-wrap:nowrap">'+(typeof phaseMedal==='function'?phaseMedal(p.id, done===all):'')+'<span class="pill '+(done===all?'green':done?'blue':'')+'">'+num(done+'/'+all)+'</span><span class="chev"></span></span></summary>'+
      '<div class="tl-body">'+p.items.map(it=>{
        const d=rmDone(it), autoDone=it.auto&&it.auto();
        return '<label class="check '+(d?'done':'')+'">'+
          '<input type="checkbox" '+(d?'checked':'')+' '+(autoDone?'disabled':'')+' onchange="S.checks[\''+it.id+'\']=this.checked;save();rerender()">'+
          '<span style="flex:1">'+esc(it.t)+(autoDone?' <span class="pill green">أنجزتها في المنصة</span>':'')+'</span>'+
          (it.go?'<button class="linkbtn" onclick="event.preventDefault();go(\''+it.go+'\')">افتح</button>':'')+
        '</label>';
      }).join('')+'</div></details>';
  }).join('')+'</div>';
  h += '</div>';
  return h;
};

/* ================= تقرير الخطة (PDF / Word) ================= */
function roadmapHtml(){
  const R=rmProgress(), r=readiness(), name=userName()||'—';
  const top=S.assessDone? matchAll().slice(0,3):[];
  const pm=permitMatches();
  const d=new Date(), pad=n=>(n<10?'0':'')+n;
  const today=pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear();
  const ort=userOrt();
  const E=esc;
  let h='<div class="pdf" dir="rtl">';
  /* الغلاف */
  h+='<section class="cover"><div class="meta">Karriere Navigator Deutschland</div>'+
     '<h1>خطتي للوصول إلى العمل في ألمانيا</h1>'+
     '<p style="font-size:12pt">تقرير شخصي مبني على إجاباتك داخل المنصة.</p>'+
     '<table style="margin-top:8mm; width:auto"><tr><td>الاسم</td><td>'+E(name)+'</td></tr>'+
     '<tr><td>التاريخ</td><td>'+E(today)+'</td></tr>'+
     '<tr><td>الموقع</td><td>'+E(statusLocLabel())+(ort?' · '+E(ort):'')+'</td></tr>'+
     '<tr><td>نسبة الجاهزية</td><td>'+r.pct+'%</td></tr>'+
     '<tr><td>تقدّم الخطة</td><td>'+R.done+' من '+R.total+' مهمة</td></tr></table>'+
     '<p class="meta" style="margin-top:10mm">هذا التقرير للاستخدام الشخصي. المعلومات القانونية والمالية فيه منقولة من الأدلة والمصادر الرسمية وقد تتغير — راجع المصدر الرسمي قبل أي قرار.</p></section>';
  /* الملخص */
  h+='<section><h2>1 · ملخص وضعك</h2><table>'+
     '<tr><th>البند</th><th>الحالة</th></tr>'+
     r.parts.map(p=>'<tr><td>'+E(p.k)+'</td><td>'+Math.round(p.v*100)+'%</td></tr>').join('')+
     '</table></section>';
  /* المسار */
  if(top.length){
    h+='<section><h2>2 · المسار الموصى به</h2>'+
      top.map((x,i)=>'<div class="box"><b>'+(i+1)+'. '+E(x.c.ar)+' — '+E(x.c.de)+' ('+x.score+'%)</b>'+
      '<div>'+E(x.c.desc)+'</div>'+
      '<div class="meta">المدة: '+E(x.c.dur)+' · اللغة المطلوبة عمليًا: '+E(x.c.lang)+(x.c.pay?' · راتب التدريب: '+E(x.c.pay):'')+'</div>'+
      (x.gaps.length?'<div class="meta">ما ينقصك: '+E(x.gaps.map(g=>g.txt).join(' · '))+'</div>':'')+
      '</div>').join('')+'</section>';
  }
  /* أولوياتك */
  const n=nba();
  h+='<section><h2>3 · أولوياتك الآن</h2><div class="box"><b>'+E(n.b)+'</b><div>'+E(n.d)+'</div></div>'+
     '<ul>'+R.phases[0].items.filter(i=>!rmDone(i)).slice(0,4).map(i=>'<li>'+E(i.t)+'</li>').join('')+'</ul></section>';
  /* الجدول الزمني والقوائم */
  h+='<section class="pagebreak"><h2>4 · الجدول الزمني والقوائم</h2>'+
     R.phases.map((p,idx)=>'<div class="box"><h3>'+num(String(idx+1).padStart(2,'0'))+' — '+E(p.t)+'</h3>'+
       '<div class="meta">'+E(p.d)+'</div>'+
       p.items.map(i=>'<div class="chk'+(rmDone(i)?' done':'')+'"><span class="b">'+(rmDone(i)?'&#10003;':'')+'</span><span>'+E(i.t)+'</span></div>').join('')+
     '</div>').join('')+'</section>';
  /* اللغة */
  const lv=S.a.lang.de;
  h+='<section class="pagebreak"><h2>5 · خطة اللغة</h2><div class="box">'+
     '<div>مستواك المسجّل: <b>'+E(lv==='unknown'?'غير محدد':(lv||'—'))+'</b>'+(S.a.lang.cert==='yes'?' · لديك شهادة معتمدة':'')+'</div>'+
     '<ul><li>الحد الأدنى العملي لأغلب مهن التدريب: B1، وللمهن التي تتعامل مع الناس: B2.</li>'+
     '<li>الشهادات المعتمدة: Goethe · telc · ÖSD · TestDaF.</li>'+
     '<li>تعلّم مصطلحات تخصصك، لا اللغة العامة فقط — هذا ما يسأل عنه صاحب العمل.</li></ul></div></section>';
  /* البحث عن عمل */
  const terms=top.slice(0,3).map(x=>x.c.search);
  h+='<section><h2>6 · خطة البحث عن عمل</h2><div class="box">'+
     (terms.length?'<div>كلمات البحث بالألماني: <b>'+E(terms.join(' · '))+'</b></div>':'')+
     (ort?'<div>المكان: <b>'+E(ort)+'</b> · نصف قطر مقترح: 25 كم</div>':'')+
     '<ul><li>Bundesagentur für Arbeit: arbeitsagentur.de/jobsuche</li>'+
     '<li>Ausbildung.de: ausbildung.de/suche</li>'+
     '<li>IHK: ihk.de · Handwerkskammer: HWK منطقتك</li>'+
     '<li>الهدف: 35–40 طلبًا، ومتابعة كل طلب بعد 5–7 أيام.</li></ul></div></section>';
  /* المقابلة */
  h+='<section><h2>7 · التحضير للمقابلة</h2><div class="box"><ul>'+
     INTERVIEW.general.slice(0,6).map(q=>'<li>'+E(q.de)+' — '+E(q.ar)+'</li>').join('')+
     '</ul><div class="meta">بنية الإجابة: الموقف · المهمة · ما فعلتَه · النتيجة. الطول المناسب: 45–120 كلمة.</div></div></section>';
  /* الإقامة */
  h+='<section class="pagebreak"><h2>8 · خطة الإقامة والتأشيرة</h2>'+
     (pm.length? pm.map(p=>'<div class="box"><b>'+E(p.art)+' — '+E(p.t)+'</b><div>'+E(p.d)+'</div>'+
       '<div class="meta">أهم المتطلبات: '+E(p.need.join(' · '))+'</div>'+
       '<div class="meta">الخطوة التالية: '+E(p.next)+'</div>'+
       '<div class="meta">'+E(p.u)+'</div></div>').join('')
      : '<div class="box">لم نحدد نوع إقامة مقترحًا لأن هدفك غير محدد بعد. راجع قسم «الإقامة والتأشيرات» في المنصة.</div>')+
     '<div class="box"><b>تنبيه:</b> هذه ليست استشارة قانونية. المرجع النهائي هو دائرة الأجانب أو السفارة الألمانية.</div></section>';
  /* السكن والوصول */
  h+='<section><h2>9 · السكن والوصول</h2><div class="box"><ul>'+
     '<li>السكن: WG-Gesucht للسكن المشترك · سكن المتدربين (Azubiwerk) حيث يتوفر.</li>'+
     '<li>الترتيب بعد الوصول: سكن ← تسجيل السكن (Anmeldung) ← حساب بنكي ← تأمين صحي ← الرقم الضريبي ← الإقامة.</li>'+
     '<li>قارن عقود الإنترنت والكهرباء قبل التوقيع.</li></ul></div></section>';
  /* روابط */
  h+='<section><h2>10 · روابط ومصادر رسمية</h2><table><tr><th>الجهة</th><th>الرابط</th></tr>'+
     SOURCES.slice(0,9).map(s=>'<tr><td>'+E(s.name)+'</td><td class="num">'+E(s.url)+'</td></tr>').join('')+
     '</table><div class="meta" style="margin-top:3mm">آخر تحقق من الروابط: '+E(CHECKED)+'</div></section>';
  h+='<section><div class="meta">المصادر المستخدمة: '+E(KB_SRC)+' · '+E(VOL_SRC)+' · '+E(PERMIT_SRC)+'</div>'+
     '<div class="meta">أُنشئ هذا التقرير في '+E(today)+' — Karriere Navigator Deutschland</div></section>';
  h+='</div>';
  return h;
}
function printRoadmap(){ printBlock(roadmapHtml()); }
async function downloadRoadmapDocx(){
  const R=rmProgress(), r=readiness(), name=userName()||'—';
  const top=S.assessDone? matchAll().slice(0,3):[];
  const d=new Date(), pad=n=>(n<10?'0':'')+n, today=pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear();
  const P=[];
  P.push(wp({t:'خطتي للوصول إلى العمل في ألمانيا', b:true, sz:20, after:60}));
  P.push(wp({t:'Karriere Navigator Deutschland · '+today, sz:10, color:'555555', after:160}));
  P.push(wp({t:'الاسم: '+name+'  |  الجاهزية: '+r.pct+'%  |  تقدّم الخطة: '+R.done+'/'+R.total, sz:11, after:160}));
  P.push(wp({t:'1 · ملخص وضعك', b:true, sz:14, before:160, after:80}));
  r.parts.forEach(p=>P.push(wp({t:'• '+p.k+': '+Math.round(p.v*100)+'%', sz:11, ind:true, after:30})));
  if(top.length){
    P.push(wp({t:'2 · المسار الموصى به', b:true, sz:14, before:200, after:80}));
    top.forEach((x,i)=>{
      P.push(wp({t:(i+1)+'. '+x.c.ar+' — '+x.c.de+' ('+x.score+'%)', b:true, sz:11.5, after:20}));
      P.push(wp({t:x.c.desc, sz:10.5, after:20}));
      P.push(wp({t:'المدة: '+x.c.dur+' · اللغة: '+x.c.lang+(x.c.pay?' · راتب التدريب: '+x.c.pay:''), sz:10, color:'555555', after:60}));
    });
  }
  P.push(wp({t:'3 · الجدول الزمني والقوائم', b:true, sz:14, before:200, after:80}));
  R.phases.forEach((p,idx)=>{
    P.push(wp({t:String(idx+1).padStart(2,'0')+' — '+p.t, b:true, sz:12, before:120, after:20}));
    P.push(wp({t:p.d, sz:10, color:'555555', after:40}));
    p.items.forEach(i=>P.push(wp({t:(rmDone(i)?'[×] ':'[ ] ')+i.t, sz:10.5, ind:true, after:20})));
  });
  P.push(wp({t:'4 · روابط رسمية', b:true, sz:14, before:200, after:80}));
  SOURCES.slice(0,9).forEach(s=>P.push(wp({t:'• '+s.name+' — '+s.url, sz:10, ind:true, after:20})));
  P.push(wp({t:'المصادر: '+KB_SRC+' · '+VOL_SRC+' · '+PERMIT_SRC, sz:9, color:'555555', before:160}));
  P.push(wp({t:'هذا التقرير ليس استشارة قانونية. راجع المصادر الرسمية قبل أي قرار.', sz:9, color:'555555'}));
  await saveFile('Mein_Plan_'+safeName(name,'Karriere')+'.docx', docxBlob(P), roadmapText());
}
function roadmapText(){
  const R=rmProgress(), r=readiness();
  let t='خطتي — Karriere Navigator\n\nالجاهزية: '+r.pct+'%\n\n';
  R.phases.forEach((p,i)=>{ t+= (i+1)+'. '+p.t+'\n'; p.items.forEach(x=>{ t+= (rmDone(x)?'[x] ':'[ ] ')+x.t+'\n'; }); t+='\n'; });
  return t;
}

/* ================= الوضع الداكن ================= */
function themeInit(){
  try{ const t=localStorage.getItem('kn_theme'); if(t==='dark') document.documentElement.setAttribute('data-theme','dark'); }catch(e){}
}
function themeToggle(){
  const on = document.documentElement.getAttribute('data-theme')==='dark';
  if(on){ document.documentElement.removeAttribute('data-theme'); try{localStorage.setItem('kn_theme','light');}catch(e){} }
  else { document.documentElement.setAttribute('data-theme','dark'); try{localStorage.setItem('kn_theme','dark');}catch(e){} }
  rerender();
}
themeInit();
