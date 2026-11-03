/* ===== p35_tailor.js ===== */
/* ================= سيرة ورسالة تقديم مخصّصتان لإعلان وظيفة =================
   المستخدم يلصق الإعلان، والأداة تبني من معلوماته الحقيقية فقط سيرة ورسالة تناسب الإعلان
   (كلمات مفتاحية، ترتيب الخبرات حسب الصلة، جمل مطابقة لمتطلبات الإعلان).
   محرّكان بنفس الشكل:
   1) محلي مجاني: تحليل الإعلان + إعادة ترتيب وصياغة من بيانات المنشئ — على جهازك ولا يغادره شيء.
   2) ذكاء اصطناعي (اختياري، يتطلب حسابًا وتفعيل KN_CONFIG.ai): الدالة ai-tailor على Supabase تكتب نصًا كاملًا.
      لا يُرسَل إليها بريدك ولا هاتفك ولا عنوانك — فقط الإعلان والخبرات والمهارات.
   قاعدة ثابتة: لا اختراع. ما لا تدعمه معلوماتك يظهر كـ «فجوة» ولا يُكتب في السيرة. */

const TL_SKIP = /^(wir bieten|das bieten wir|ihre vorteile|bewerbung|kontakt|über uns|about us)/i;

const AR_CHARS = /[\u0600-\u06FF]/;
function tlState(){ if(!S.tl) S.tl = { ad:'', link:'', extra:'', res:null, consent:false, done:false }; return S.tl; }
function tlListDe(a){ return a.length<2 ? (a[0]||'') : a.slice(0,-1).join(', ')+' und '+a[a.length-1]; }

/* ---------- تحليل الإعلان ---------- */
function tlParseAd(ad){
  const lines = ad.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  let title = '';
  const m = ad.match(/^\s*(.{3,100}?)\s*[\(\[]\s*(?:m\s*\/\s*w\s*\/\s*d|w\s*\/\s*m\s*\/\s*d|m\s*\/\s*f\s*\/\s*d|gn|all genders)\s*[\)\]]/im);
  title = m ? m[1].replace(/^[-–•*\s]+/,'').trim() : (lines[0]||'').slice(0,90);
  const cm = ad.match(/([A-ZÄÖÜ][\wÄÖÜäöüß&.\- ]{2,60}?\s(?:GmbH(?: & Co\. KG)?|AG|KG|SE|UG|e\.V\.|mbH))/);
  const company = cm ? cm[1].trim() : '';
  const pm = ad.match(/(?:Ansprechpartner(?:in)?|Ihr Kontakt|Kontakt)\s*[:\-]?\s*(Frau|Herr)\s+((?:Dr\.\s+)?[A-ZÄÖÜ][\wäöüß\-]+(?:\s+[A-ZÄÖÜ][\wäöüß\-]+)?)/);
  const person = pm ? { anrede:pm[1], name:pm[2] } : null;
  const tasks = [], reqs = [];
  let cur = null;
  lines.forEach(l=>{
    const head = (l.length<70 && /[:：]\s*$/.test(l)) ||
      /^(ihre aufgaben|aufgaben|das erwartet sie|ihr profil|anforderungen|wir erwarten|das bringen sie mit|sie bringen mit|was sie mitbringen|qualifikation(?:en)?|ihr einsatz|wir bieten|das bieten wir|ihre vorteile)/i.test(l);
    if(head){
      const lc = l.toLowerCase();
      cur = /aufgabe|erwartet sie|einsatz/.test(lc) ? tasks : (/profil|anforder|erwarten|mitbring|qualifik/.test(lc) ? reqs : null);
      return;
    }
    if(cur && l.length>6 && l.length<260 && !TL_SKIP.test(l)) cur.push(l.replace(/^[-–•*·▪►\d.)\s]+/,'').trim());
  });
  return { title:title, company:company, person:person, tasks:tasks.slice(0,10), reqs:reqs.slice(0,12), kws:jdKeywords(ad).filter(k=>!/^(ansprechpartner\w*|frau|herr|kontakt|bewerbung)$/.test(k) && !(person && person.name.toLowerCase().split(/\s+/).indexOf(k)>=0)) };
}
function tlFactsText(){
  const t = tlState();
  return (cvText()+'\n'+(t.extra||'')+'\n'+(S.cv.text||'')).toLowerCase();
}

/* ---------- المحرّك المحلي ---------- */
function tlLocal(){
  const t = tlState(), p = tlParseAd(t.ad), b = B();
  const facts = tlFactsText();
  /* تطابق مرن: «gabelstaplern» تطابق «gabelstapler» و«deutschkenntnisse» تطابق «deutsch» */
  const fw = (facts.match(/[a-zäöüß]{6,}/g)||[]).filter((w,i,a)=>a.indexOf(w)===i);
  const hit = k => facts.indexOf(k.length>=6 ? k.slice(0, Math.max(5, Math.floor(k.length*.7))) : k)>=0 || fw.some(w=>k.indexOf(w)===0);
  const matched = p.kws.filter(hit), missing = p.kws.filter(k=>!hit(k));
  const score = line => p.kws.filter(k=>line.toLowerCase().indexOf(k)>=0).length;
  const experience = b.exp.filter(e=>e.role||e.comp).map(e=>({
    role:e.role||'', company:e.comp||'', city:e.city||'', from:e.from||'', to:e.to||'',
    bullets:(e.b||'').split(/\n/).map(x=>x.trim()).filter(Boolean).sort((x,y)=>score(y)-score(x))
  }));
  const skills = b.skills.split(',').map(s=>s.trim()).filter(Boolean).sort((x,y)=>score(y)-score(x));
  const w = BW();
  const langs = (b.langs||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
  const position = p.title || b.title || w.position || '';
  const company = p.company || w.firma || '';
  const rank = e => e.bullets.reduce((n,x)=>n+score(x),0) + score(e.role);
  const exps = experience.slice().sort((x,y)=>rank(y)-rank(x));
  const top = exps[0];
  const skillsHit = skills.filter(x=>score(x)>0);
  let summary = '';
  if(top && top.role){
    summary = (position||top.role)+' mit Berufserfahrung als '+top.role+(top.company?' bei '+top.company:'')+'.';
    const ks = (skillsHit.length?skillsHit:skills).slice(0,3);
    if(ks.length) summary += ' Kenntnisse: '+tlListDe(ks)+'.';
  }
  const para = [], motiv = (w.warum||'').trim(), t1 = p.tasks[0];
  para.push('mit großem Interesse habe ich Ihre Stellenanzeige für die Position '+(position||'[Position]')+(company?' bei '+company:'')+' gelesen und bewerbe mich hiermit bei Ihnen.'+
    (motiv ? ' '+motiv : (t1 ? ' Besonders interessiert mich die Aufgabe „'+t1.replace(/[.;]$/,'')+'“.' : '')));
  if(top && (top.role||top.bullets.length)){
    const bl = top.bullets.slice(0,3).map(x=>x.replace(/[.;]$/,''));
    let q = 'In meiner Tätigkeit als '+(top.role||'[Position]')+(top.company?' bei '+top.company:'')+(top.from?' ('+top.from+(top.to?' – '+top.to:'')+')':'');
    q += bl.length ? ' gehörten unter anderem folgende Aufgaben zu meinem Alltag: '+tlListDe(bl)+'.' : ' habe ich praktische Erfahrung gesammelt.';
    const second = exps[1];
    if(second && second.role && rank(second)>0) q += ' Zuvor war ich als '+second.role+(second.company?' bei '+second.company:'')+' tätig.';
    para.push(q);
  }
  const ks = (skillsHit.length?skillsHit:skills).slice(0,5);
  let q2 = '';
  if(ks.length) q2 += (skillsHit.length ? 'Passend zu Ihren Anforderungen bringe ich folgende Kenntnisse mit: ' : 'Zu meinen Kenntnissen zählen: ')+tlListDe(ks)+'.';
  if(langs.length) q2 += (q2?' ':'')+'Meine Sprachkenntnisse: '+tlListDe(langs)+'.';
  if(q2) para.push(q2);
  const extraLat = (t.extra||'').split(/\n/).map(x=>x.trim()).filter(x=>x && !AR_CHARS.test(x) && /[A-Za-zäöüÄÖÜ]{3}/.test(x));
  if(extraLat.length) para.push(extraLat.slice(0,2).join(' '));
  para.push('Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.'+((w.start||'').trim()?' Ab '+w.start.trim()+' stehe ich Ihnen zur Verfügung.':''));
  const pr = p.person;
  const letter = { subject:'Bewerbung als '+(position||'[Position]')+(t.link?'\nIhre Stellenanzeige: '+t.link:''),
    salutation: pr ? (pr.anrede==='Frau'?'Sehr geehrte Frau ':'Sehr geehrter Herr ')+pr.name+',' : 'Sehr geehrte Damen und Herren,',
    body:para.join('\n\n'), closing:'Mit freundlichen Grüßen' };
  const notes = [];
  if(AR_CHARS.test(facts)) notes.push('بعض معلوماتك مكتوبة بالعربية. المحرّك المحلي لا يترجم — اكتب الخبرات والمهام والمهارات بالألمانية ليخرج النص سليمًا، أو استخدم الذكاء الاصطناعي إن كان متاحًا.');
  if(!experience.length) notes.push('لم تُدخل أي خبرة، لذلك الرسالة قصيرة. أضف خبراتك (المسمى، الشركة، المدة، المهام) ثم أعد التوليد.');
  else if(!top.bullets.length) notes.push('أضف مهام كل وظيفة (سطر لكل مهمة) — هي ما يجعل الرسالة مقنعة ومرتبطة بالإعلان.');
  if(!p.company) notes.push('لم نتعرّف على اسم الشركة في الإعلان — اكتبه في صفحة رسالة التقديم.');
  if(missing.length) notes.push('كلمات مهمة في الإعلان لا تظهر في معلوماتك: '+missing.slice(0,8).join('، ')+'. أضف منها فقط ما هو صحيح عنك فعلًا.');
  const gaps = p.reqs.filter(r=>{ const ks2 = p.kws.filter(k=>r.toLowerCase().indexOf(k)>=0); return ks2.length>0 && !ks2.some(hit); });
  if(gaps.length) notes.push('متطلبات لا يدعمها شيء في معلوماتك: «'+gaps.slice(0,3).join('» · «')+'». لا تدّعها إلا إن كانت صحيحة.');
  return { engine:'local', positionTitle:position, company:company,
    cv:{ title:position||b.title, summary:summary, experience:experience,
         education:b.edu.filter(e=>e.deg||e.school).map(e=>({ degree:e.deg||'', school:e.school||'', city:e.city||'', from:e.from||'', to:e.to||'' })),
         skills:skills, languages:langs },
    letter:letter, keywords:{ used:matched, missing:missing }, notesAr:notes };
}

/* ---------- محرّك الذكاء الاصطناعي ---------- */
function tlCandidate(){
  const b = B(), t = tlState();      /* بلا اسم ولا عنوان ولا هاتف ولا بريد ولا تاريخ ميلاد */
  return { title:b.title, experience:b.exp.filter(e=>e.role||e.comp).map(e=>({ role:e.role, company:e.comp, city:e.city, from:e.from, to:e.to, tasks:(e.b||'').split(/\n/).map(x=>x.trim()).filter(Boolean) })),
    education:b.edu.filter(e=>e.deg||e.school), skills:b.skills, languages:b.langs, driverLicense:b.lic,
    existingCvText:(S.cv.text||'').slice(0,5000), extraFacts:t.extra||'', motivation:(S.bw&&S.bw.warum)||'' };
}
async function tlAI(){
  const t = tlState();
  if(!KN_AI) return;
  if(!AUTH){ toast('سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي'); go('profile'); return; }
  if(typeof requirePro==='function' && !requirePro('الكتابة بالذكاء الاصطناعي')) return;
  if(!t.consent){ toast('وافق على إرسال النص إلى مزوّد الذكاء الاصطناعي أولًا'); return; }
  if((t.ad||'').trim().length<80){ toast('الصق إعلان الوظيفة كاملًا أولًا'); return; }
  if(!(await authEnsure())){ toast('انتهت جلستك — سجّل الدخول من جديد'); return; }
  tlBusy(true);
  try{
    const r = await fetch(KN_CONFIG.supabaseUrl+'/functions/v1/ai-tailor', {
      method:'POST', headers:{ apikey:KN_CONFIG.supabaseAnonKey, Authorization:'Bearer '+AUTH.access_token, 'Content-Type':'application/json' },
      body:JSON.stringify({ jobAd:t.ad.trim(), candidate:tlCandidate() })
    });
    const d = await r.json().catch(()=>({}));
    if(!r.ok){
      const msg = { login_required:'سجّل الدخول من جديد', pro_required:'هذه الميزة ضمن Pro', daily_limit:'وصلت حدّك اليومي — جرّب غدًا (أو استخدم المسودة المحلية)',
        input_too_large:'النص طويل جدًا — اختصر الإعلان', job_ad_too_short:'الإعلان قصير جدًا', refused:'تعذّر إنشاء النص لهذا الطلب', truncated:'النتيجة طويلة جدًا — اختصر المعلومات' }[d.error];
      if(d.error==='pro_required') proSheet('الكتابة بالذكاء الاصطناعي');
      toast(msg || 'تعذّر الاتصال بخدمة الذكاء الاصطناعي — حاول لاحقًا');
      return;
    }
    const x = d.result;
    t.res = { engine:'ai', positionTitle:x.positionTitle, company:tlParseAd(t.ad).company, cv:x.cv, letter:x.letter, keywords:x.keywords, notesAr:x.notesAr||[] };
    save(); rerender();
  }catch(e){
    console.error('ai-tailor', e);
    if(!navigator.onLine) toast('لا يوجد اتصال بالإنترنت');
    else if(e instanceof TypeError) toast('تعذّر الوصول إلى دالة الذكاء الاصطناعي — غالبًا لم تُنشر ai-tailor على Supabase أو المفتاح غير صحيح. استخدم زر «اكتب لي السيرة والرسالة» ريثما تُفعَّل.');
    else toast('حدث خطأ: '+(e && e.message || e));
  }
  finally{ tlBusy(false); }
}
function tlBusy(b){ ['tlBtnAI','tlBtnLocal'].forEach(id=>{ const x=document.getElementById(id); if(x){ x.disabled=b; x.classList.toggle('loading', b && id==='tlBtnAI'); } }); }

function tlRunLocal(){
  const t = tlState();
  if((t.ad||'').trim().length<60){ toast('الصق نص إعلان الوظيفة كاملًا أولًا'); const el=document.getElementById('tlAd'); if(el) el.focus(); return; }
  const b = B();
  if(!b.exp.some(e=>e.role||e.comp) && !b.skills.trim()) toast('ستكون المسودة قصيرة — أدخل خبراتك ومهاراتك لتحصل على نص كامل');
  t.res = tlLocal(); save(); rerender();
  setTimeout(()=>{ const el = document.getElementById('tlResult'); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); }, 80);
}

/* ---------- تطبيق النتيجة على السيرة والرسالة ---------- */
function composeLetter(L, company, position){
  const c = B(), d = new Date(), pad=n=>(n<10?'0':'')+n;
  const ort = (c.city && c.city.trim()) ? c.city.trim() : cityFromAddr(c.addr);
  return [c.name||'[الاسم]'].concat(c.addr?[c.addr]:[], [[c.phone,c.email].filter(Boolean).join(' · ')||'[الهاتف · البريد]', '', company||'[Firma]', '',
    ort+', den '+pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear(), '',
    L.subject||('Bewerbung als '+(position||'')), '', L.salutation||'Sehr geehrte Damen und Herren,', '', L.body.trim(), '',
    L.closing||'Mit freundlichen Grüßen', '', c.name||'[الاسم]']).filter((x,i,a)=>!(x==='' && a[i-1]==='' )).join('\n');
}
function tlApply(){
  const t = tlState(), r = t.res; if(!r) return;
  const b = B();
  t.backup = JSON.stringify(b);
  if(r.cv.title) b.title = r.cv.title;
  if(r.cv.summary) b.summary = r.cv.summary;
  if(r.cv.experience.length) b.exp = r.cv.experience.map(e=>({ role:e.role, comp:e.company, city:e.city, from:e.from, to:e.to, b:(e.bullets||[]).join('\n') }));
  if(r.cv.education.length) b.edu = r.cv.education.map(e=>({ deg:e.degree, school:e.school, city:e.city, from:e.from, to:e.to }));
  if(r.cv.skills.length) b.skills = r.cv.skills.join(', ');
  if(r.cv.languages.length) b.langs = r.cv.languages.join('\n');
  const w = BW();
  w.position = r.positionTitle || w.position;
  w.firma = w.firma || r.company || '';
  if(t.link) w.quelle = w.quelle || t.link;
  w.full = composeLetter(r.letter, w.firma, w.position);
  t.done = true; save(); rerender();
  toast('اعتُمدت سيرتك ورسالتك — راجعهما ثم نزّلهما');
  setTimeout(()=>{ const el = document.getElementById('tlDone'); if(el) el.scrollIntoView({behavior:'smooth', block:'center'}); }, 80);
}
function tlUndo(){
  const t = tlState(); if(!t.backup) return;
  S.cv.b = JSON.parse(t.backup); t.backup = ''; BW().full = ''; save(); rerender(); toast('أُعيدت سيرتك كما كانت');
}
function tlCopyLetter(){
  const r = tlState().res; if(!r) return;
  copyText(composeLetter(r.letter, BW().firma || r.company, r.positionTitle), 'تم نسخ الرسالة');
}
function tlOpenLink(){
  const u = (tlState().link||'').trim();
  if(!/^https?:\/\//i.test(u)){ toast('اكتب رابطًا صحيحًا يبدأ بـ https://'); return; }
  window.open(u, '_blank', 'noopener,noreferrer');
}
function tlSetLink(v){ const t = tlState(); t.link = v.trim(); if(t.link) BW().quelle = t.link; save(); }

/* ---------- الواجهة ---------- */
function tlChips(list, cls){ return list.length ? list.map(k=>'<span class="pill '+cls+'">'+esc(k)+'</span>').join('') : '<span class="small muted">—</span>'; }
function tlCvPreview(cv){
  let h = '<div class="cvpaper tpl-ats" style="max-height:440px; overflow:auto">';
  if(cv.title) h += '<div class="meta"><b>'+esc(cv.title)+'</b></div>';
  if(cv.summary) h += '<h3>Profil</h3><p>'+esc(cv.summary)+'</p>';
  if(cv.experience.length){ h += '<h3>Berufserfahrung</h3>'+cv.experience.map(e=>
    '<div class="entry"><div class="top"><span>'+esc(e.role)+'</span><span>'+esc((e.from||'')+' – '+(e.to||''))+'</span></div><div class="sub">'+esc([e.company,e.city].filter(Boolean).join(', '))+'</div>'+
    (e.bullets.length?'<ul>'+e.bullets.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'</div>').join(''); }
  if(cv.education.length){ h += '<h3>Ausbildung</h3>'+cv.education.map(e=>'<div class="entry"><div class="top"><span>'+esc(e.degree)+'</span><span>'+esc((e.from||'')+' – '+(e.to||''))+'</span></div><div class="sub">'+esc([e.school,e.city].filter(Boolean).join(', '))+'</div></div>').join(''); }
  if(cv.skills.length) h += '<h3>Kenntnisse</h3><ul>'+cv.skills.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  if(cv.languages.length) h += '<h3>Sprachen</h3><ul>'+cv.languages.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  if(!cv.experience.length && !cv.skills.length) h += '<p class="muted">لا توجد بيانات كافية — أدخل خبراتك ومهاراتك أعلاه.</p>';
  return h+'</div>';
}
function tlResult(){
  const t = tlState(), r = t.res; if(!r) return '';
  const ai = r.engine==='ai';
  let h = '<div class="card pad-lg stack" id="tlResult"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
    '<h3>'+(ai?'مسودة الذكاء الاصطناعي':'مسودتك الجاهزة')+'</h3><span class="pill '+(ai?'blue':'green')+'">'+(ai?'✦ AI':'على جهازك')+'</span></div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div><b>راجعها كلمة بكلمة.</b> أنت المسؤول عن صحة كل معلومة قبل إرسالها لأي شركة. لا تضف مهارة أو خبرة غير صحيحة لتطابق الإعلان — ستنكشف في المقابلة.</div></div>';
  if(r.notesAr.length) h += '<div class="note info">'+ic('info',18)+'<div><b>ملاحظات لتحسين النتيجة:</b><ul class="ticks" style="margin-top:6px">'+r.notesAr.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></div></div>';
  h += '<div><b class="small">كلمات الإعلان الموجودة في معلوماتك</b><div class="row" style="margin-top:6px">'+tlChips(r.keywords.used.slice(0,20),'green')+'</div></div>';
  h += '<div><b class="small">كلمات مهمة غير مدعومة بمعلوماتك (أضفها فقط إن كانت صحيحة)</b><div class="row" style="margin-top:6px">'+tlChips(r.keywords.missing.slice(0,14),'amber')+'</div></div>';
  h += '<div><b class="small">رسالة التقديم (Anschreiben)</b><pre class="tlletter">'+esc(composeLetter(r.letter, BW().firma || r.company, r.positionTitle))+'</pre></div>';
  h += '<div><b class="small">السيرة الذاتية (Lebenslauf)</b><div style="margin-top:6px">'+tlCvPreview(r.cv)+'</div></div>';
  h += '<div class="row" style="flex-wrap:wrap"><button class="btn lg" onclick="tlApply()">'+ic('check',16)+' اعتمدها وجهّز التنزيل</button>'+
    '<button class="btn ghost" onclick="tlCopyLetter()">انسخ الرسالة</button>'+
    (t.backup?'<button class="btn ghost" onclick="tlUndo()">تراجع عن آخر اعتماد</button>':'')+'</div>';
  if(t.done) h += '<div class="note good" id="tlDone">'+ic('check',18)+'<div><b>اعتُمدت.</b> نزّل ملفاتك الآن:'+
    '<div class="row" style="margin-top:8px; flex-wrap:wrap"><button class="btn" onclick="downloadCvDocx()">السيرة Word</button>'+
    '<button class="btn" onclick="downloadLetterDocx()">الرسالة Word</button>'+
    '<button class="btn soft" onclick="printCv()">السيرة PDF</button><button class="btn soft" onclick="printLetter()">الرسالة PDF</button>'+
    '<button class="btn ghost" onclick="CVTAB=\'build\';go(\'cv\')">عدّل السيرة / اختر قالبًا</button><button class="btn ghost" onclick="go(\'tracker\');appForm(true)">سجّل الطلب</button></div></div></div>';
  return h+'</div>';
}

/* حقول المعلومات داخل الصفحة نفسها — مرتبطة بمنشئ السيرة (لا نسخ مكرّر) */
function tlInfoForm(){
  const b = B();
  let h = '<div class="grid c2">'+
    inp('الاسم الكامل','name',b.name,'Vor- und Nachname')+
    inp('المدينة (لسطر التاريخ)','city',b.city||'','Hamburg')+
    inp('العنوان','addr',b.addr,'Straße Nr., PLZ Ort')+
    inp('الهاتف','phone',b.phone,'+49 …')+
    inp('البريد الإلكتروني','email',b.email,'name@mail.de')+
    inp('موعد البدء (اختياري)','start',BW().start||'','sofort / 01.09.2026').replace("bSet('start'","bwSet('start'")+
  '</div>';
  h += '<h4 style="margin-top:6px">الخبرات المهنية</h4>';
  b.exp.forEach((e,i)=>{
    h += '<div class="card tint flat"><div class="grid c2">'+
      inpA('المسمى الوظيفي','exp',i,'role',e.role,'z. B. Lagerist')+
      inpA('الشركة','exp',i,'comp',e.comp,'Firma')+
      inpA('المدينة','exp',i,'city',e.city,'Ort')+
      inpA('من','exp',i,'from',e.from,'MM/JJJJ')+inpA('إلى','exp',i,'to',e.to,'MM/JJJJ / heute')+'</div>'+
      '<div class="field" style="margin-top:10px"><label>المهام التي نفّذتها (سطر لكل مهمة — بالألمانية)</label>'+
      '<textarea class="inp" style="min-height:90px" placeholder="Kommissionierung und Verpackung von Waren&#10;Bedienung von Gabelstaplern" oninput="bArr(\'exp\','+i+',\'b\',this.value)">'+esc(e.b)+'</textarea></div>'+
      (b.exp.length>1?'<button class="linkbtn" style="margin-top:8px" onclick="bDel(\'exp\','+i+')">احذف هذه الوظيفة</button>':'')+'</div>';
  });
  h += '<button class="btn soft sm" onclick="bAdd(\'exp\')">+ أضف وظيفة أخرى</button>';
  h += '<details class="acc" style="margin-top:6px"><summary>التعليم والشهادات</summary><div class="body">';
  b.edu.forEach((e,i)=>{
    h += '<div class="card tint flat" style="margin-bottom:8px"><div class="grid c2">'+
      inpA('الشهادة / التخصص','edu',i,'deg',e.deg,'Abschluss')+inpA('المدرسة / الجامعة','edu',i,'school',e.school,'Schule / Hochschule')+
      inpA('المدينة والبلد','edu',i,'city',e.city,'Ort, Land')+inpA('من','edu',i,'from',e.from,'MM/JJJJ')+inpA('إلى','edu',i,'to',e.to,'MM/JJJJ')+'</div></div>';
  });
  h += '<button class="btn soft sm" onclick="bAdd(\'edu\')">+ أضف تعليمًا</button></div></details>';
  h += '<div class="grid c2" style="margin-top:6px">'+
    '<div class="field"><label>المهارات (افصل بفاصلة)</label><textarea class="inp" style="min-height:80px" placeholder="MS Office, SAP, Staplerschein" oninput="bSet(\'skills\',this.value)">'+esc(b.skills)+'</textarea></div>'+
    '<div class="field"><label>اللغات (سطر لكل لغة)</label><textarea class="inp" style="min-height:80px" placeholder="Arabisch – Muttersprache&#10;Deutsch – B1" oninput="bSet(\'langs\',this.value)">'+esc(b.langs)+'</textarea></div></div>';
  h += '<div class="field"><label for="tlExtra">لماذا هذه الوظيفة؟ وأي معلومة صحيحة أخرى (اختياري)</label><textarea class="inp" id="tlExtra" style="min-height:90px" placeholder="Ich möchte in einem Unternehmen mit Ausbildungsmöglichkeiten arbeiten. Ich habe den Führerschein Klasse B." oninput="tlState().extra=this.value;save()">'+esc(tlState().extra)+'</textarea></div>';
  return h;
}

SCREENS.tailor = function(){
  const t = tlState();
  let h = pageHead('سيرة ورسالة جاهزتان لأي إعلان وظيفة','الصق إعلان الوظيفة واكتب معلوماتك، فتحصل على سيرة ورسالة تقديم كاملتين بالألمانية تناسبان هذه الوظيفة. كل شيء في صفحة واحدة.','Bewerbung auf Maß');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg stack"><h3>١ · إعلان الوظيفة</h3>'+
    '<div class="field"><label for="tlLink">رابط الإعلان (اختياري)</label><div class="row" style="flex-wrap:nowrap"><input class="inp" id="tlLink" dir="ltr" value="'+esc(t.link)+'" placeholder="https://…" oninput="tlSetLink(this.value)">'+
    '<button class="btn soft" onclick="tlOpenLink()">افتحه</button></div>'+
    '<span class="help">لا يستطيع الموقع قراءة صفحة الإعلان من الرابط تلقائيًا (المواقع تمنع ذلك). افتح الرابط، انسخ نص الإعلان كاملًا والصقه في الخانة التالية. يُحفظ الرابط ويُذكر في رسالتك.</span></div>'+
    '<div class="field"><label for="tlAd">نص الإعلان (Stellenanzeige) — الصقه هنا</label>'+
    '<textarea class="inp" id="tlAd" style="min-height:200px" placeholder="انسخ نص الإعلان كاملًا: العنوان، المهام، المتطلبات…" oninput="tlState().ad=this.value;save()">'+esc(t.ad)+'</textarea></div></div>';
  h += '<div class="card pad-lg stack"><h3>٢ · معلوماتك</h3>'+
    '<p class="small muted">اكتب بالألمانية ما أمكن — المحرّك المحلي يبني النص من كلماتك ولا يترجم. وكل ما تكتبه يُحفظ في «منشئ السيرة» أيضًا.</p>'+tlInfoForm()+'</div>';
  h += '<div class="card pad-lg stack"><h3>٣ · اكتب سيرتي ورسالتي</h3>'+
    '<div class="row" style="flex-wrap:wrap"><button class="btn lg" id="tlBtnLocal" onclick="tlRunLocal()">'+ic('bolt',16)+' اكتب لي السيرة والرسالة</button>'+
    (KN_AI?'<button class="btn lg" id="tlBtnAI" style="background:var(--green)" onclick="tlAI()">✦ بالذكاء الاصطناعي</button>':'')+'</div>'+
    '<p class="tiny">يعمل على جهازك مجانًا ولا يرسل شيئًا. يحلّل الإعلان ثم يكتب الرسالة والسيرة من معلوماتك الحقيقية فقط، ويخبرك بما ينقصك.</p>';
  if(KN_AI){
    h += '<label class="opt"><input type="checkbox" '+(t.consent?'checked':'')+' onchange="tlState().consent=this.checked;save()">'+
      '<span class="small">أوافق على إرسال نص الإعلان وخبراتي ومهاراتي (بدون اسمي وبريدي وهاتفي وعنواني) إلى مزوّد الذكاء الاصطناعي. <button class="linkbtn" type="button" onclick="go(\'datenschutz\')">التفاصيل</button></span></label>'+
      (AUTH?'':'<div class="note info">'+ic('info',18)+'<div>الذكاء الاصطناعي يتطلب تسجيل الدخول. <button class="linkbtn" onclick="go(\'profile\')">سجّل الدخول</button></div></div>');
  }
  h += '</div>';
  h += tlResult();
  h += '</div>';
  return h;
};

/* ---------- الربط: التنقّل والمهام والبحث ---------- */
(function(){
  const i = NAV.findIndex(n=>n.id==='cv');
  NAV.splice(i<0?NAV.length:i+1, 0, { id:'tailor', ar:'سيرة ورسالة من إعلان', icon:'bolt', grp:'التقديم والمقابلة' });
  if(typeof PLAIN!=='undefined') PLAIN.tailor = ['سيرة ورسالة جاهزة من الإعلان', 'الصق إعلان الوظيفة وبنجهّز سيرة ورسالة مناسبة له من معلوماتك.', 'سيرة رسالة تقديم إعلان وظيفة كلمات مفتاحية ذكاء اصطناعي ai cv anschreiben tailor'];
  if(typeof TASKS!=='undefined'){ const d = TASKS.find(t=>t.id==='docs'); if(d && d.items.indexOf('tailor')<0) d.items.unshift('tailor'); }
})();

/* رسالة مولَّدة: نبّه في صفحة Bewerbung وامنح زر العودة للقالب */
(function(){
  const _b = SCREENS.bewerbung;
  SCREENS.bewerbung = function(a){
    let h = _b(a);
    if(S.bw && S.bw.full){
      const m = h.match(/<div class="wrap stack-lg"[^>]*>/);
      if(m) h = h.replace(m[0], m[0]+'<div class="note good">'+ic('check',18)+'<div><b>هذه الرسالة جاهزة من أداة «سيرة ورسالة من إعلان».</b> الحقول أدناه لا تغيّرها حاليًا. <button class="linkbtn" onclick="BW().full=\'\';save();rerender()">ارجع إلى القالب العادي</button> · <button class="linkbtn" onclick="go(\'tailor\')">افتح الأداة</button></div></div>');
    }
    return h;
  };
})();
