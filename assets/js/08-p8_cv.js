/* ===== p8_cv.js ===== */
/* ================= تحليل الـCV ================= */
function analyzeCV(text){
  const t=text||'', low=t.toLowerCase();
  const lines=t.split(/\r?\n/).map(l=>l.trim());
  const words=t.split(/\s+/).filter(Boolean);
  const good=[], warn=[], bad=[];
  let score=100;

  const sections={};
  CV_SECTIONS.forEach(s=>{ sections[s.id]= s.keys.some(k=>low.includes(k)); });
  if(sections.exp) good.push('قسم الخبرة المهنية (Berufserfahrung) موجود وواضح'); else { bad.push('لا يوجد عنوان واضح للخبرة المهنية — أضف عنوانًا صريحًا: Berufserfahrung'); score-=12; }
  if(sections.edu) good.push('قسم التعليم (Ausbildung / Schulbildung) موجود'); else { bad.push('لا يوجد عنوان واضح للتعليم — أضف: Ausbildung أو Schulbildung'); score-=12; }
  if(sections.skills) good.push('قسم المهارات (Kenntnisse) موجود — مهم جدًا لأنظمة ATS'); else { bad.push('لا يوجد قسم مهارات — أضف: Kenntnisse أو EDV-Kenntnisse'); score-=12; }
  if(sections.lang) good.push('قسم اللغات (Sprachen) موجود'); else { warn.push('أضف قسم Sprachkenntnisse مع المستوى بصيغة الإطار الأوروبي (A1–C2)'); score-=6; }
  if(sections.contact) good.push('بيانات التواصل معنونة بشكل واضح'); else warn.push('يفضّل عنوان واضح للبيانات الشخصية: Persönliche Daten');

  const email=(t.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/)||[])[0];
  const phone=(t.match(/(\+?\d[\d\s\-/()]{7,}\d)/)||[])[0];
  if(email) good.push('البريد الإلكتروني موجود وقابل للقراءة آليًا'); else { bad.push('لا يوجد بريد إلكتروني قابل للقراءة — بدونه قد لا يصلك رد أصلًا'); score-=14; }
  if(phone) good.push('رقم الهاتف موجود'); else { warn.push('أضف رقم هاتف بصيغة دولية: ‎+49…'); score-=8; }

  /* التواريخ: نفحص الصيغ المستخدمة، لا وجودها فقط */
  const DT_FORMS = [
    ['MM/JJJJ', /\b(0?[1-9]|1[0-2])\/(19|20)\d{2}\b/g],
    ['MM.JJJJ', /\b(0?[1-9]|1[0-2])\.(19|20)\d{2}\b/g],
    ['TT.MM.JJJJ', /\b\d{1,2}\.\d{1,2}\.(19|20)\d{2}\b/g],
    ['MM-JJJJ', /\b(0?[1-9]|1[0-2])-(19|20)\d{2}\b/g],
    ['اسم الشهر + السنة (مثل Januar 2020)', /\b(jan|feb|mär|mar|apr|mai|jun|jul|aug|sep|okt|nov|dez)[a-zäöü]*\.?\s+(19|20)\d{2}\b/gi]
  ];
  const tDates = t.replace(/(geburtsdatum|geboren(?: am)?|born|date of birth)[^\n]*/gi,'');
  const usedForms = DT_FORMS.map(f=>({n:f[0], c:(tDates.match(f[1])||[]).length})).filter(x=>x.c>0);
  const rangeCnt = (t.match(/((0?[1-9]|1[0-2])[./]|\b)(19|20)\d{2}\s*[–\-—]\s*(((0?[1-9]|1[0-2])[./])?(19|20)\d{2}|heute|jetzt|aktuell|present)/gi)||[]).length;
  const dateCnt = usedForms.reduce((n,x)=>n+x.c,0) + (rangeCnt && !usedForms.length ? rangeCnt : 0);
  const mixedDates = usedForms.length>1;
  if(dateCnt<3){ warn.push('التواريخ غير واضحة أو قليلة — استخدم صيغة موحّدة مثل 09/2021 – 08/2024 لكل محطة'); score-=10; }
  else if(mixedDates){ warn.push('التواريخ مكتوبة بأكثر من صيغة ('+usedForms.map(x=>x.n).join(' و ')+') — وحّدها كلها على MM/JJJJ. اختلاف الصيغ يربك الأنظمة ويبدو إهمالًا للقارئ'); score-=10; }
  else good.push('التواريخ بصيغة موحّدة ('+usedForms[0].n+')');

  const years=(t.match(/(19|20)\d{2}/g)||[]).map(Number);
  if(years.length>=4){
    let inc=0,dec=0;
    for(let i=1;i<years.length;i++){ if(years[i]>years[i-1]) inc++; else if(years[i]<years[i-1]) dec++; }
    if(inc>0 && dec>0 && Math.min(inc,dec)/Math.max(inc,dec) > .55){ warn.push('ترتيب التواريخ يبدو غير منتظم — اختر ترتيبًا واحدًا (الأحدث أولًا هو الأشيع في ألمانيا) والتزم به'); score-=6; }
    else good.push('التسلسل الزمني يبدو منتظمًا');
  }
  /* فجوات زمنية بين المحطات (أكثر من 6 أشهر) — يسألون عنها في المقابلة */
  const spans=[]; const rg=/(?:(0?[1-9]|1[0-2])[./])?((?:19|20)\d{2})\s*[–\-—]\s*(?:(?:(0?[1-9]|1[0-2])[./])?((?:19|20)\d{2})|heute|jetzt|aktuell|present)/gi; let gm;
  const nowD=new Date();
  while((gm=rg.exec(t))){ const a=+gm[2]*12+((+gm[1]||1)-1); const b=gm[4]? (+gm[4]*12+((+gm[3]||12)-1)) : nowD.getFullYear()*12+nowD.getMonth(); spans.push([a,b]); }
  if(spans.length>=2){
    spans.sort((x,y)=>x[0]-y[0]); let gap=0;
    for(let i=1;i<spans.length;i++){ const g=spans[i][0]-spans[i-1][1]; if(g>6) gap=Math.max(gap,g); }
    if(gap>6){ warn.push('توجد فجوة زمنية نحو '+gap+' شهرًا بين محطتين — اكتب سببها بسطر قصير (دورة لغة، رعاية عائلية، هجرة…) بدل تركها فارغة'); score-=6; }
  }
  const sumWords = (t.match(/\b(profil|kurzprofil|über mich|zusammenfassung|summary)\b/i)||[]).length;
  if(!sumWords) warn.push('لا يوجد ملخص قصير (Profil) في الأعلى — جملتان تقولان من أنت وما تبحث عنه تجعل القارئ يكمل');
  const bulletLines = lines.filter(l=>/^[-•*·–—▪]/.test(l));
  const withNum = bulletLines.filter(l=>/\d/.test(l)).length;
  if(bulletLines.length>=3 && withNum===0){ warn.push('لا توجد أرقام ولا نتائج في مهامك (مثل: «50 طلبية يوميًا»، «فريق من 6 أشخاص») — الأرقام تقنع أكثر من الأوصاف'); score-=5; }
  if(/(^|\s)(ich)\s/i.test(t) && lines.some(l=>/^(ich)\s/i.test(l))){ warn.push('تبدأ بعض الأسطر بـ«Ich» — في السيرة الألمانية تُكتب المهام بلا ضمير (مثال: «Kommissionierung von Waren»)'); score-=4; }
  if(/verantwortlich für|zuständig für|tätigkeiten:|aufgaben:/i.test(t) && bulletLines.length<3){ warn.push('عبارات مثل «Verantwortlich für» دون تفاصيل ضعيفة — اكتب ما فعلته بالتحديد'); score-=3; }

  const deHits = DE_COMMON.reduce((n,w)=> n + (low.split(new RegExp('\\b'+w+'\\b','g')).length-1), 0);
  const deRatio = words.length? deHits/words.length : 0;
  if(deRatio>=.03) good.push('السيرة مكتوبة بالألمانية — وهذا ما تتوقعه الشركات الألمانية');
  else { warn.push('لا يبدو أن السيرة مكتوبة بالألمانية. للتقديم في ألمانيا اكتب Lebenslauf بالألمانية (إلا إذا طلب الإعلان الإنجليزية صراحة)'); score-=10; }

  const bullets=lines.filter(l=>/^[-•*·–—]/.test(l)).length;
  if(bullets>=3) good.push('تستخدم نقاطًا قصيرة — أسهل للقراءة البشرية والآلية');
  else { warn.push('استخدم نقاطًا قصيرة تحت كل وظيفة بدل الفقرات الطويلة'); score-=8; }

  const longLines=lines.filter(l=>l.length>260).length;
  if(longLines){ warn.push('يوجد '+longLines+' فقرة طويلة جدًا — قسّمها إلى نقاط لا تتجاوز سطرين'); score-=6; }

  const tableish=lines.filter(l=>(l.match(/\t/g)||[]).length>=2 || (l.match(/\|/g)||[]).length>=2).length;
  if(tableish>=3){ warn.push('يبدو أن هناك جداول أو أعمدة متعددة — كثير من أنظمة ATS تقرأها بترتيب خاطئ'); score-=6; }

  if(words.length<120){ bad.push('السيرة قصيرة جدًا ('+words.length+' كلمة) — لا تكفي لعرض خبرتك. اكتب تحت كل محطة 2–4 مهام ملموسة'); score-=26; }
  else if(words.length<200){ bad.push('السيرة قصيرة ('+words.length+' كلمة) — أضف تفاصيل المهام والأدوات التي استخدمتها'); score-=15; }
  else if(words.length<320){ warn.push('السيرة مختصرة ('+words.length+' كلمة) — يمكن تقويتها بتفاصيل المهام والنتائج'); score-=6; }
  else if(words.length>1000){ warn.push('السيرة طويلة ('+words.length+' كلمة) — الشائع في ألمانيا صفحة إلى صفحتين'); score-=6; }
  else good.push('طول السيرة مناسب ('+words.length+' كلمة)');
  const detail = lines.filter(l=>/^[-•*·–—]/.test(l)).length;
  if(detail && detail<4 && words.length<400){ warn.push('عدد نقاط المهام قليل — اكتب تحت كل وظيفة ما فعلته فعلًا، لا المسمى فقط'); score-=5; }

  if(/foto|photo|bild/i.test(low)) warn.push('انتبه: الصورة ليست إلزامية. إذا استخدمتها، لا تضع أي معلومة مهمة داخل الصورة لأن الأنظمة لا تقرؤها');

  score=Math.max(25, Math.min(100, Math.round(score)));
  const top = bad.concat(warn.filter(w=>!/Persönliche Daten|الصورة ليست إلزامية/.test(w))).slice(0,3);
  return { score, good, warn, bad, top, mixedDates, sections, words:words.length, email:!!email, phone:!!phone };
}

/* ================= شاشة الـCV ================= */
let CVTAB='analyze';
SCREENS.cv = function(){
  let h = pageHead('السيرة الذاتية — Lebenslauf','ارفع سيرتك لنحللها، أو ابنِ واحدة جديدة متوافقة مع أنظمة الفرز الآلي، أو خصّصها لإعلان وظيفة محدد.','CV & ATS');
  h += '<div class="wrap"><div class="tabs" style="margin-bottom:18px">'+
    tab('analyze','تحليل سيرتي')+tab('build','أنشئ سيرة جديدة')+tab('match','خصّصها لوظيفة')+'</div></div>';
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note info">'+ic('info',18)+'<div><b>خصوصيتك:</b> الملف يُقرأ داخل متصفحك فقط ولا يُرفع إلى أي خادم، ويبقى في هذا الجهاز حتى تمسحه بنفسك من صفحة «ملفي».</div></div>';
  if(CVTAB==='analyze') h += cvAnalyzeUI();
  if(CVTAB==='build')   h += cvBuildUI();
  if(CVTAB==='match')   h += cvMatchUI();
  h += '</div>';
  return h;
};
/* السحب والإفلات: نمنع سلوك المتصفح على مستوى النافذة كلها (وإلا فتح الملف في تبويب جديد)،
   ونقبل الإفلات في أي مكان داخل شاشة السيرة الذاتية — لا في المربع المنقّط وحده. */
let DND_READY=false;
function initDnd(){
  if(DND_READY) return; DND_READY=true;
  const zone = () => document.getElementById('drop');
  const stop = ev => { ev.preventDefault(); ev.stopPropagation(); };
  window.addEventListener('dragover', ev=>{
    stop(ev);
    try{ ev.dataTransfer.dropEffect='copy'; }catch(e){}
    if(CURRENT==='cv' && CVTAB==='analyze'){ const z=zone(); if(z) z.classList.add('over'); }
  });
  window.addEventListener('dragleave', ev=>{
    if(ev.relatedTarget) return;
    const z=zone(); if(z) z.classList.remove('over');
  });
  window.addEventListener('drop', ev=>{
    stop(ev);
    const z=zone(); if(z) z.classList.remove('over');
    const dt=ev.dataTransfer; if(!dt) return;
    let f = dt.files && dt.files[0];
    if(!f && dt.items){ for(let i=0;i<dt.items.length;i++){ if(dt.items[i].kind==='file'){ f=dt.items[i].getAsFile(); break; } } }
    if(!f) return;
    if(CURRENT!=='cv'){ go('cv'); CVTAB='analyze'; }
    handleCvFile(f);
  });
}
SCREENS.cv.after = function(){
  initDnd();
  if(CVTAB==='build') renderCvPreview();
};
function tab(id,label){ return '<button class="'+(CVTAB===id?'on':'')+'" onclick="CVTAB=\''+id+'\';rerender()">'+esc(label)+'</button>'; }

function cvAnalyzeUI(){
  let h='';
  h += '<div class="card pad-lg"><div class="drop" id="drop">'+
    '<div style="color:var(--secondary)">'+ic('doc',26,1.7)+'</div>'+
    '<b class="dragonly" style="display:block; font-family:var(--font-display); margin-top:8px">اسحب ملف الـCV إلى هنا</b>'+
    '<p class="small muted" style="margin-top:6px">PDF · DOCX · TXT</p>'+
    '<label class="btn" style="margin-top:12px; display:inline-flex">اختر ملفًا من جهازك'+
    '<input type="file" accept=".pdf,.docx,.txt,.md" style="display:none" onchange="if(this.files[0])handleCvFile(this.files[0])"></label>'+
    '</div>'+
    '<div style="margin-top:16px"><div class="field"><label for="cvpaste">أو الصق نص سيرتك الذاتية هنا</label>'+
    '<textarea class="inp" id="cvpaste" placeholder="افتح ملف الـCV، حدّد الكل، انسخ، والصق هنا…">'+esc(S.cv.text||'')+'</textarea></div>'+
    '<button class="btn block" style="margin-top:12px" onclick="analyzePasted()">حلّل النص</button></div></div>';

  const a=S.cv.analysis;
  if(a){
    h += '<div class="card pad-lg"><div class="scorewrap">'+ring(a.score)+
      '<div><h3>نتيجة الـCV</h3><p class="small muted">'+esc(S.cv.fileName||'نص ملصوق')+' · '+num(a.words)+' كلمة</p></div></div>';
    if(a.top && a.top.length) h += '<div class="note warn" style="margin-top:14px">'+ic('alert',17)+'<div><b>ابدأ بهذه '+(a.top.length===1?'النقطة':'النقاط')+' أولًا:</b><ol style="margin:6px 0 0; padding-inline-start:20px">'+a.top.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div></div>';
    if(a.good.length) h += '<div style="margin-top:16px"><div class="pill green">نقاط قوية</div><ul class="ticks" style="margin-top:10px">'+a.good.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
    if(a.warn.length) h += '<div style="margin-top:16px"><div class="pill amber">تحسينات</div><ul class="ticks warn" style="margin-top:10px">'+a.warn.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
    if(a.bad.length)  h += '<div style="margin-top:16px"><div class="pill red">مشاكل مهمة</div><ul class="ticks bad" style="margin-top:10px">'+a.bad.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>';
    h += '<div class="card tint flat" style="margin-top:18px"><b>أصلح السيرة دفعة واحدة</b><p class="small muted" style="margin:4px 0 10px">نقرأ سيرتك ونعيد كتابتها بقالب ألماني نظيف (Arial، عناوين قياسية، تواريخ موحّدة MM/JJJJ) — فتحصل على Word و PDF جاهزين. لا نضيف أي معلومة من عندنا.</p>'+
      '<button class="btn lg block" onclick="cvImport()">'+ic('check',16)+' حسّن سيرتي وأنشئ نسخة احترافية</button></div>'+
      '<div class="row" style="margin-top:14px"><button class="btn ghost" onclick="go(\'tailor\')">خصّصها لإعلان وظيفة (سيرة + رسالة)</button>'+
      '<button class="btn ghost" onclick="CVTAB=\'build\';rerender()">ابنِ سيرة من الصفر</button></div></div>';
    h += '<div class="note warn">'+ic('alert',18)+'<div><b>ما لا يستطيع هذا التحليل رؤيته:</b> التنسيق البصري (أعمدة، صور، أيقونات، خطوط غير قياسية) والأخطاء الإملائية الدقيقة. التحليل يفحص النص المستخرج وبنيته فقط. ولا يوجد ما يُسمى «متوافق 100% مع كل ATS» — الأنظمة تختلف؛ الهدف هو <span class="de">gute ATS-Lesbarkeit</span>: قابلية قراءة عالية.</div></div>';
  }
  h += '<div class="card"><h3 style="margin-bottom:10px">قواعد الـCV القابل للقراءة آليًا</h3><div class="grid c2">'+
    '<ul class="ticks"><li>عناوين أقسام قياسية بالألمانية</li><li>ترتيب زمني واضح وموحّد</li><li>تنسيق بسيط وخط قياسي</li><li>نص حقيقي قابل للتحديد (وليس صورة)</li><li>كلمات مفتاحية من إعلان الوظيفة</li></ul>'+
    '<ul class="ticks bad"><li>معلومات مهمة داخل صورة أو شعار</li><li>جداول وأعمدة متعددة</li><li>أيقونات تحل محل النص (مثل ☎ بدل «الهاتف»)</li><li>رسومات زخرفية وأشرطة مهارات ملوّنة</li><li>تواريخ بصيغ مختلفة في نفس الملف</li></ul>'+
  '</div></div>';
  return h;
}
async function handleCvFile(file){
  toast('جارٍ قراءة الملف…');
  const r = await readCvFile(file);
  if(!r.text){
    const scanned = r.why==='empty';
    openSheet('<h3>وصل الملف، لكن لا نستطيع قراءة نصه</h3>'+
      '<p class="small muted" style="margin-top:8px">'+esc(file.name)+'</p>'+
      '<p class="small" style="margin-top:10px">'+esc(r.hint||'لم نتمكن من استخراج نص حقيقي من هذا الملف.')+'</p>'+
      '<div class="note '+(scanned?'bad':'warn')+'" style="margin-top:12px">'+ic('alert',17)+'<div>'+
        (scanned
          ? '<b>هذه مشكلة حقيقية في ملفك، لا في المنصة:</b> إذا لم يكن النص قابلًا للتحديد، فأنظمة فرز السير الذاتية في الشركات لن تقرأه أيضًا، وقد يصل طلبك فارغًا. الحل: صدّر سيرتك من Word مباشرة كـPDF (لا كصورة) أو أرسلها بصيغة DOCX.'
          : 'النص موجود داخل الملف لكن ترميز الخطوط فيه يمنع استخراج الحروف. كثير من أنظمة الشركات تواجه المشكلة نفسها — الأفضل إعادة تصدير الملف من Word أو Google Docs.')+
      '</div></div>'+
      '<p class="small" style="margin-top:12px">الحل الأسرع الآن: افتح الملف، حدّد الكل، انسخ، والصق النص في الحقل — وسنحلله فورًا.</p>'+
      '<div class="row" style="margin-top:14px"><button class="btn" onclick="closeSheet();cvFocusPaste()">الصق النص هنا</button>'+
      '<button class="btn ghost" onclick="closeSheet();CVTAB=\'build\';rerender()">ابنِ سيرة جديدة بدلًا منها</button></div>');
    if(r.partial && r.partial.length>40){
      setTimeout(()=>{ const t=document.getElementById('cvpaste'); if(t && !t.value) t.value=r.partial; },50);
    }
    return;
  }
  S.cv.text=r.text; S.cv.fileName=file.name; S.cv.analysis=analyzeCV(r.text); save();
  toast('تم التحليل — قرأنا '+r.how);
  rerender();
}
function cvFocusPaste(){
  const t=document.getElementById('cvpaste');
  if(t){ t.scrollIntoView({block:'center'}); t.focus(); }
}
function analyzePasted(){
  const v=(document.getElementById('cvpaste')||{}).value||'';
  if(v.trim().length<80){ toast('النص قصير جدًا — الصق سيرتك كاملة'); return; }
  S.cv.text=v.trim(); S.cv.fileName=''; S.cv.analysis=analyzeCV(S.cv.text); save(); rerender();
}

/* ================= مطابقة إعلان الوظيفة ================= */
function jdKeywords(jd){
  const freq={}, caps={};
  const toks = jd.match(/[A-Za-zÄÖÜäöüßA-Za-z][A-Za-zÄÖÜäöüß0-9\-+.#]{2,}/g)||[];
  toks.forEach(w=>{
    const l=w.toLowerCase().replace(/[.,;:]$/,'');
    if(JD_STOP.has(l) || l.length<3) return;
    freq[l]=(freq[l]||0)+1;
    if(/^[A-ZÄÖÜ]/.test(w)) caps[l]=1;
  });
  return Object.keys(freq).map(k=>({k, n:freq[k]+(caps[k]?1.2:0)}))
    .sort((a,b)=>b.n-a.n).slice(0,24).map(x=>x.k);
}
function cvMatchUI(){
  const jd=S.jd||'';
  let h='<div class="card pad-lg"><div class="field"><label for="jd">الصق إعلان الوظيفة كاملًا (Stellenanzeige)</label>'+
    '<textarea class="inp" id="jd" style="min-height:180px" placeholder="انسخ نص الإعلان من موقع الشركة أو وكالة العمل والصقه هنا…">'+esc(jd)+'</textarea></div>'+
    '<button class="btn block" style="margin-top:12px" onclick="runMatch()">قارن مع سيرتي</button>'+
    (!S.cv.text?'<p class="tiny" style="margin-top:10px">لم ترفع سيرتك بعد — <button class="linkbtn" onclick="CVTAB=\'analyze\';rerender()">ارفعها أولًا</button> لتظهر المقارنة.</p>':'')+
    '</div>';
  if(jd && S.cv.text){
    const kws=jdKeywords(jd), low=S.cv.text.toLowerCase();
    const hit=kws.filter(k=>low.includes(k)), miss=kws.filter(k=>!low.includes(k));
    const pct=kws.length?Math.round(hit.length/kws.length*100):0;
    h += '<div class="card pad-lg"><div class="scorewrap">'+ring(pct)+'<div><h3>تطابق الكلمات المفتاحية</h3>'+
      '<p class="small muted">'+num(hit.length)+' من '+num(kws.length)+' كلمة أساسية من الإعلان موجودة في سيرتك.</p></div></div>'+
      '<div style="margin-top:16px"><div class="pill green">موجودة عندك</div><div class="row" style="margin-top:9px">'+
      (hit.length?hit.map(k=>'<span class="pill green">'+esc(k)+'</span>').join(''):'<span class="small muted">لا شيء بعد</span>')+'</div></div>'+
      '<div style="margin-top:16px"><div class="pill amber">ناقصة في سيرتك</div><div class="row" style="margin-top:9px">'+
      (miss.length?miss.map(k=>'<span class="pill amber">'+esc(k)+'</span>').join(''):'<span class="small muted">لا شيء — ممتاز</span>')+'</div>'+
      '<div class="note bad" style="margin-top:14px">'+ic('alert',17)+'<div><b>قاعدة لا تُكسر:</b> أضف الكلمة الناقصة إلى سيرتك فقط إذا كانت صحيحة عنك فعلًا. كتابة مهارة أو خبرة لا تملكها ستنكشف في المقابلة أو في أول أسبوع عمل، وقد تكلّفك العقد. الكلمات التي لا تنطبق عليك اتركها — أو اجعلها هدفًا للأشهر القادمة.</div></div>'+
      '<button class="btn soft sm" style="margin-top:12px" onclick="copyText(\''+js(miss.join(', '))+'\',\'تم نسخ الكلمات الناقصة\')">انسخ الكلمات الناقصة</button></div>'+
      '<div class="row" style="margin-top:16px"><button class="btn" onclick="go(\'bewerbung\')">اكتب Anschreiben لهذا الإعلان</button></div></div>';
    h += '<div class="note info">'+ic('info',18)+'<div>الكلمات تُستخرج من نص الإعلان نفسه بحساب التكرار وأسماء الأدوات والمهارات. هي دليل، وليست قاعدة مطلقة — المهم أن تظهر مهاراتك الحقيقية بلغة الإعلان نفسها.</div></div>';
  }
  return h;
}
function runMatch(){ S.jd=(document.getElementById('jd')||{}).value||''; save(); rerender(); }

/* ================= توحيد التواريخ: كل التواريخ في السيرة بصيغة واحدة MM/JJJJ (والحالية heute) ================= */
const CV_MONTHS = {
  jan:1,januar:1,january:1,'يناير':1,'كانون الثاني':1,'كانون ثاني':1,
  feb:2,februar:2,february:2,'فبراير':2,'شباط':2,
  mar:3,'mär':3,maerz:3,'märz':3,march:3,'مارس':3,'آذار':3,'اذار':3,
  apr:4,april:4,'أبريل':4,'ابريل':4,'نيسان':4,
  mai:5,may:5,'مايو':5,'أيار':5,'ايار':5,
  jun:6,juni:6,june:6,'يونيو':6,'حزيران':6,
  jul:7,juli:7,july:7,'يوليو':7,'تموز':7,
  aug:8,august:8,'أغسطس':8,'اغسطس':8,'آب':8,'اب':8,
  sep:9,sept:9,september:9,'سبتمبر':9,'أيلول':9,'ايلول':9,
  okt:10,oct:10,oktober:10,october:10,'أكتوبر':10,'اكتوبر':10,'تشرين الأول':10,'تشرين الاول':10,
  nov:11,november:11,'نوفمبر':11,'تشرين الثاني':11,'تشرين ثاني':11,
  dez:12,dec:12,dezember:12,december:12,'ديسمبر':12,'كانون الأول':12,'كانون الاول':12
};
const CV_NOW = /^(heute|jetzt|aktuell|derzeit|laufend|gegenwart|present|now|current|bis heute|bis jetzt|bis dato|الآن|الان|حتى الآن|حتى الان|حاليا|حاليًا|إلى الآن|الى الان|لليوم|الحين)$/i;
function cvDt(s){
  let v = String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[–—]/g,'-').trim();
  if(!v) return '';
  if(CV_NOW.test(v)) return 'heute';
  const mm = n => (n<10?'0':'')+n, ok = n => n>=1 && n<=12;
  let m;
  if((m=v.match(/^(\d{1,2})\s*[./\-\s]\s*((?:19|20)\d{2})$/)) && ok(+m[1])) return mm(+m[1])+'/'+m[2];
  if((m=v.match(/^((?:19|20)\d{2})\s*[./\-]\s*(\d{1,2})$/)) && ok(+m[2])) return mm(+m[2])+'/'+m[1];
  if((m=v.match(/^(\d{1,2})\s*[./\-]\s*(\d{1,2})\s*[./\-]\s*((?:19|20)\d{2})$/)) && ok(+m[2])) return mm(+m[2])+'/'+m[3];
  if((m=v.match(/^((?:19|20)\d{2})\s*[./\-]\s*(\d{1,2})\s*[./\-]\s*(\d{1,2})$/)) && ok(+m[2])) return mm(+m[2])+'/'+m[1];
  if((m=v.match(/^(?:\d{1,2}\.?\s+)?([^\d,]+?)\.?\s*,?\s*((?:19|20)\d{2})$/))){
    const k = m[1].trim().toLowerCase().replace(/\.$/,'').replace(/^ال/,'');
    const n = CV_MONTHS[k] || CV_MONTHS[m[1].trim().toLowerCase().replace(/\.$/,'')];
    if(n) return mm(n)+'/'+m[2];
  }
  if(/^(19|20)\d{2}$/.test(v)) return v;
  return String(s).trim();
}
/* تاريخ الميلاد: TT.MM.JJJJ */
function cvBirth(s){
  let v = String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim(), m;
  if(!v) return '';
  const p = n => (n<10?'0':'')+n;
  if((m=v.match(/^(\d{1,2})\s*[./\-]\s*(\d{1,2})\s*[./\-]\s*((?:19|20)\d{2})$/)) && +m[2]<=12 && +m[1]<=31) return p(+m[1])+'.'+p(+m[2])+'.'+m[3];
  if((m=v.match(/^((?:19|20)\d{2})\s*[./\-]\s*(\d{1,2})\s*[./\-]\s*(\d{1,2})$/)) && +m[2]<=12 && +m[3]<=31) return p(+m[3])+'.'+p(+m[2])+'.'+m[1];
  if((m=v.match(/^(\d{1,2})\.?\s+([^\d,]+?)\.?\s*,?\s*((?:19|20)\d{2})$/))){
    const n = CV_MONTHS[m[2].trim().toLowerCase().replace(/\.$/,'')];
    if(n && +m[1]<=31) return p(+m[1])+'.'+p(n)+'.'+m[3];
  }
  return v;
}
function cvRange(from,to){
  const a = cvDt(from), b = cvDt(to);
  return a && b ? a+' – '+b : (a||b||'');
}
/* حقل تاريخ: عند مغادرته يُكتب بالصيغة الموحّدة فورًا */
function inpD(label,arr,i,k,v,ph){
  return '<div class="field"><label>'+esc(label)+'</label><input class="inp" value="'+esc(cvDt(v))+'" placeholder="'+esc(ph||'')+'" oninput="bArr(\''+arr+'\','+i+',\''+k+'\',this.value)" onchange="var d=cvDt(this.value);this.value=d;bArr(\''+arr+'\','+i+',\''+k+'\',d)"></div>';
}

/* ================= من نص السيرة المرفوعة إلى بيانات المنشئ (قراءة تقريبية — المستخدم يراجع) ================= */
function cvParse(text){
  const raw = String(text||'').split(/\r?\n/).map(l=>l.replace(/\s+$/,'').replace(/^\s+/,''));
  const SEC = [
    ['pers', /^(persönliche daten|personal data|personalien|persönliches|kontakt(?:daten)?|personal details|البيانات الشخصية)$/i],
    ['profile', /^(profil|kurzprofil|über mich|zusammenfassung|summary|about me|berufsprofil|ملخص)$/i],
    ['exp', /^(berufserfahrung|berufliche erfahrung|beruflicher werdegang|arbeitserfahrung|praktische erfahrung|werdegang|work experience|professional experience|experience|الخبرة المهنية|الخبرة)$/i],
    ['edu', /^(ausbildung|bildung|schulbildung|bildungsweg|schulische ausbildung|studium|akademische ausbildung|education|weiterbildung|fortbildungen?|zertifikate|التعليم)$/i],
    ['skills', /^(kenntnisse|edv-?kenntnisse|it-?kenntnisse|fachkenntnisse|weitere kenntnisse|fähigkeiten|kompetenzen|skills|المهارات)$/i],
    ['lang', /^(sprachen|sprachkenntnisse|languages|اللغات)$/i],
    ['other', /^(weitere angaben|sonstiges|interessen|hobbys?|hobbies|referenzen|zusätzliche angaben|persönliche interessen)$/i]
  ];
  const DT = '(?:(?:0?[1-9]|1[0-2])\\s*[./]\\s*(?:19|20)\\d{2}|(?:19|20)\\d{2}|[A-Za-zÄÖÜäöüß]{3,10}\\.?\\s+(?:19|20)\\d{2}|heute|jetzt|aktuell|present|derzeit|laufend|gegenwart)';
  const RANGE = new RegExp('^(?:seit\\s+)?('+DT+')\\s*(?:[-–—]|bis|to)\\s*('+DT+')\\s*[:,\\-–—|]?\\s*(.*)$','i');
  const SINGLE = new RegExp('^(?:seit\\s+)?('+DT+')\\s*[:,\\-–—|]?\\s*(.*)$','i');
  const headOf = l => { const k = l.replace(/[:：]\s*$/,'').replace(/^[#*\-\s]+|[*\s]+$/g,'').trim(); if(k.length>40||/\d/.test(k)) return null; const h = SEC.find(x=>x[1].test(k)); return h?h[0]:null; };
  const out = emptyB(); out.exp=[]; out.edu=[];
  const email=(text.match(/[\w.+-]+@[\w-]+\.[\w.]{2,}/)||[])[0]; if(email) out.email=email;
  const phone=(text.match(/(\+?\d[\d\s\-/()]{7,}\d)/)||[])[0]; if(phone && !/^(19|20)\d{2}/.test(phone.trim())) out.phone=phone.trim();
  const bd=(text.match(/(?:geburtsdatum|geboren(?: am)?|born)[:\s]*([0-9]{1,2}[./-][0-9]{1,2}[./-](?:19|20)\d{2})/i)||[])[1]; if(bd) out.birth=cvBirth(bd);
  const addrL = raw.find(l=>/\b\d{5}\s+[A-ZÄÖÜ][\wäöüß\-]+/.test(l) && !/@/.test(l) && l.length<90);
  if(addrL) out.addr = addrL.replace(/^(adresse|anschrift|wohnort)[:\s]*/i,'').trim();
  /* الاسم والمسمى: أول سطرين نظيفين قبل أي عنوان قسم */
  const pre=[]; for(const l of raw){ if(!l) continue; if(headOf(l)) break; if(/^lebenslauf$|^curriculum vitae$|^cv$/i.test(l)) continue; pre.push(l); if(pre.length>=6) break; }
  const nameL = pre.find(l=>/^[A-Za-zÄÖÜäöüßéèçñ.'\- ]{4,45}$/.test(l) && l.trim().split(/\s+/).length>=2 && l.trim().split(/\s+/).length<=4);
  if(nameL) out.name = nameL.trim();
  const titleL = pre.find(l=>l!==nameL && !/[@\d]/.test(l) && l.length<=60 && /[A-Za-zÄÖÜäöüß]{4}/.test(l));
  if(titleL) out.title = titleL.trim();

  let cur = null, ent = null; const sections = {};
  const flush = () => { ent = null; };
  raw.forEach(l=>{
    if(!l) { return; }
    const h = headOf(l);
    if(h){ cur = h; sections[h] = sections[h]||[]; flush(); return; }
    if(!cur) return;
    sections[cur].push(l);
  });
  const isBullet = l => /^[-•*·–—▪►✓]\s*/.test(l);
  const clean = l => l.replace(/^[-•*·–—▪►✓]\s*/,'').trim();
  const splitCity = s => { const p = s.split(/\s*,\s*/); return { a:p[0]||'', b:p.slice(1).join(', ') }; };
  const build = (lines, kind) => {
    const list = []; let e = null;
    lines.forEach(l=>{
      const m = l.match(RANGE) || (kind==='edu' ? l.match(SINGLE) : null);
      if(m && !isBullet(l)){
        e = { from:m[1], to:m.length===4?m[2]:'', rest:(m.length===4?m[3]:m[2])||'', nb:[], bl:[] }; list.push(e);
        if(e.rest) e.nb.push(e.rest);
        return;
      }
      if(!e){ e = { from:'', to:'', rest:'', nb:[], bl:[] }; list.push(e); }
      if(isBullet(l) || e.nb.length>=2) e.bl.push(clean(l)); else e.nb.push(clean(l));
    });
    return list.filter(x=>x.nb.length||x.bl.length);
  };
  build(sections.exp||[],'exp').forEach(e=>{
    let role = e.nb[0]||'', comp = '', city = '';
    if(e.nb.length>=2){ const c = splitCity(e.nb[1]); comp = c.a; city = c.b; }
    else { const pr = role.split(/\s*,\s*|\s+(?:bei|@)\s+|\s+[–-]\s+/); if(pr.length>=2){ role = pr[0]; comp = pr[1]; city = pr.slice(2).join(', '); } }
    out.exp.push({ role, comp, city, from:cvDt(e.from), to:cvDt(e.to), b:e.bl.join('\n') });
  });
  build(sections.edu||[],'edu').forEach(e=>{
    const deg = e.nb[0]||''; let school='', city='';
    if(e.nb.length>=2){ const c = splitCity(e.nb[1]); school = c.a; city = c.b; }
    out.edu.push({ deg, school, city, from:cvDt(e.from), to:cvDt(e.to) });
  });
  if(!out.exp.length) out.exp = emptyB().exp;
  if(!out.edu.length) out.edu = emptyB().edu;
  out.skills = (sections.skills||[]).map(clean).join(',').split(/[,;•·|]/).map(x=>x.trim()).filter(x=>x && x.length<60).join(', ');
  out.langs = (sections.lang||[]).map(clean).filter(x=>x && !/führerschein/i.test(x)).join('\n');
  out.summary = (sections.profile||[]).join(' ').slice(0,400);
  const lic = ((sections.other||[]).concat(raw)).find(l=>/führerschein/i.test(l)); if(lic) out.lic = clean(lic).replace(/^(weitere angaben|sonstiges)[:\s]*/i,'');
  return out;
}
function cvImportRun(){
  const t = S.cv.text; if(!t){ toast('ارفع سيرتك أو الصق نصها أولًا'); return; }
  closeSheet();
  S.cv.bBackup = S.cv.b ? JSON.stringify(S.cv.b) : '';
  S.cv.b = cvParse(t); S.cv.importNote = true; save();
  CVTAB='build'; rerender(); window.scrollTo(0,0);
  toast('أنشأنا نسخة جديدة من سيرتك — راجع كل حقل');
}
function cvImportUndo(){
  if(!S.cv.bBackup) return;
  S.cv.b = JSON.parse(S.cv.bBackup); S.cv.bBackup=''; S.cv.importNote=false; save(); rerender(); toast('أعدنا بياناتك السابقة');
}
function cvImport(){
  const b = S.cv.b; const has = b && (b.name || (b.exp||[]).some(e=>e.role||e.comp));
  if(has){
    openSheet('<h3>استبدال بيانات المنشئ؟</h3><p class="small muted" style="margin-top:8px">عندك بيانات مكتوبة في «أنشئ سيرة جديدة». إن تابعنا ستُستبدل بما قرأناه من سيرتك المرفوعة (ويمكنك التراجع بعدها).</p>'+
      '<div class="row" style="margin-top:14px"><button class="btn" onclick="cvImportRun()">نعم، استبدلها</button><button class="btn ghost" onclick="closeSheet()">لا، ابقِ بياناتي</button></div>');
  } else cvImportRun();
}

/* ================= منشئ الـCV ================= */
function emptyB(){ return { name:'', title:'', summary:'', addr:'', phone:'', email:'', birth:'', nat:'',
  exp:[{role:'',comp:'',city:'',from:'',to:'',b:''}], edu:[{deg:'',school:'',city:'',from:'',to:''}],
  skills:'', langs:'', lic:'', city:'' }; }
function B(){ if(!S.cv.b) S.cv.b=emptyB(); return S.cv.b; }
function bSet(k,v){ B()[k]=v; save(); renderCvPreview(); }
function bArr(arr,i,k,v){ B()[arr][i][k]=v; save(); renderCvPreview(); }
function bAdd(arr){ B()[arr].push(arr==='exp'?{role:'',comp:'',city:'',from:'',to:'',b:''}:{deg:'',school:'',city:'',from:'',to:''}); save(); rerender(); }
function bDel(arr,i){ B()[arr].splice(i,1); save(); rerender(); }

function cvBuildUI(){
  const b=B();
  let h = S.cv.importNote ? '<div class="note good">'+ic('check',18)+'<div><b>هذه نسختك الجديدة من سيرتك المرفوعة.</b> قرأناها آليًا وقد نخطئ في تقسيم بعض الأسطر — راجع كل حقل وصحّحه. التواريخ وُحّدت على MM/JJJJ. أسفل الصفحة: اختر القالب ثم نزّل Word أو PDF، أو <button class="linkbtn" onclick="go(\'tailor\')">خصّصها لإعلان وظيفة</button>.'+(S.cv.bBackup?' <button class="linkbtn" onclick="cvImportUndo()">تراجع عن الاستبدال</button>':'')+'</div></div>' : '';
  h += '<div class="note info">'+ic('info',18)+'<div>لن نكتب عنك أي خبرة أو مهارة أو شهادة. اكتب أنت الحقائق، ونحن نرتبها في شكل <span class="de">Lebenslauf</span> ألماني نظيف وقابل للقراءة الآلية.</div></div>';
  h += '<div class="card pad-lg stack"><h3>البيانات الشخصية</h3><div class="grid c2">'+
    inp('الاسم الكامل','name',b.name,'Vor- und Nachname')+
    inp('المسمى المهني المستهدف','title',b.title,'مثال: Fachkraft für Lagerlogistik')+
    inp('ملخص قصير عن نفسك — Profil (اختياري، جملتان)','summary',b.summary||'','من حقائقك فقط')+
    inp('العنوان','addr',b.addr,'Straße Nr., PLZ Ort')+
    inp('المدينة (تظهر في سطر التاريخ بالرسالة)','city',b.city,'Hamburg')+
    inp('الهاتف','phone',b.phone,'+49 …')+
    inp('البريد الإلكتروني','email',b.email,'name@mail.de')+
    '<div class="field"><label>تاريخ الميلاد (اختياري)</label><input class="inp" value="'+esc(cvBirth(b.birth))+'" placeholder="TT.MM.JJJJ" oninput="bSet(\'birth\',this.value)" onchange="var d=cvBirth(this.value);this.value=d;bSet(\'birth\',d)"></div>'+
  '</div></div>';

  h += '<div class="card pad-lg stack"><div class="row" style="justify-content:space-between"><h3>الخبرة المهنية — Berufserfahrung</h3><button class="btn soft sm" onclick="bAdd(\'exp\')">'+ic('plus',14)+' أضف</button></div>';
  b.exp.forEach((e,i)=>{
    h += '<div class="card tint flat"><div class="grid c2">'+
      inpA('المسمى الوظيفي','exp',i,'role',e.role,'Position')+
      inpA('الشركة','exp',i,'comp',e.comp,'Firma')+
      inpA('المدينة','exp',i,'city',e.city,'Ort')+
      '<div class="row" style="gap:8px">'+inpD('من','exp',i,'from',e.from,'MM/JJJJ')+inpD('إلى','exp',i,'to',e.to,'MM/JJJJ أو heute')+'</div>'+
      '</div><div class="field" style="margin-top:10px"><label>المهام (سطر لكل مهمة)</label>'+
      '<textarea class="inp" style="min-height:90px" placeholder="مثال: Kommissionierung und Verpackung von Waren" oninput="bArr(\'exp\','+i+',\'b\',this.value)">'+esc(e.b)+'</textarea></div>'+
      (b.exp.length>1?'<button class="linkbtn" style="margin-top:8px" onclick="bDel(\'exp\','+i+')">احذف هذه المحطة</button>':'')+'</div>';
  });
  h += '</div>';

  h += '<div class="card pad-lg stack"><div class="row" style="justify-content:space-between"><h3>التعليم — Ausbildung</h3><button class="btn soft sm" onclick="bAdd(\'edu\')">'+ic('plus',14)+' أضف</button></div>';
  b.edu.forEach((e,i)=>{
    h += '<div class="card tint flat"><div class="grid c2">'+
      inpA('الشهادة / التخصص','edu',i,'deg',e.deg,'Abschluss')+
      inpA('المدرسة / الجامعة','edu',i,'school',e.school,'Schule / Hochschule')+
      inpA('المدينة والبلد','edu',i,'city',e.city,'Ort, Land')+
      '<div class="row" style="gap:8px">'+inpD('من','edu',i,'from',e.from,'MM/JJJJ')+inpD('إلى','edu',i,'to',e.to,'MM/JJJJ')+'</div>'+
      '</div>'+(b.edu.length>1?'<button class="linkbtn" style="margin-top:8px" onclick="bDel(\'edu\','+i+')">احذف</button>':'')+'</div>';
  });
  h += '</div>';

  h += '<div class="card pad-lg stack"><h3>المهارات واللغات</h3>'+
    '<div class="field"><label>Kenntnisse — المهارات (افصل بفاصلة)</label><textarea class="inp" style="min-height:80px" placeholder="MS Office, SAP, Gabelstaplerschein…" oninput="bSet(\'skills\',this.value)">'+esc(b.skills)+'</textarea></div>'+
    '<div class="field"><label>Sprachen — اللغات (سطر لكل لغة)</label><textarea class="inp" style="min-height:80px" placeholder="Arabisch – Muttersprache&#10;Deutsch – B1&#10;Englisch – B2" oninput="bSet(\'langs\',this.value)">'+esc(b.langs)+'</textarea></div>'+
    '<div class="field"><label>رخصة القيادة (اختياري)</label><input class="inp" value="'+esc(b.lic)+'" placeholder="Führerschein Klasse B" oninput="bSet(\'lic\',this.value)"></div>'+
  '</div>';

  h += '<div class="card pad-lg"><h3 style="margin-bottom:4px">القالب</h3>'+
    '<p class="small muted">القوالب الخمسة كلها قابلة للقراءة الآلية: عمود واحد، بلا جداول ولا صور، وعناوين ألمانية قياسية.</p>'+
    '<div class="row" style="margin-top:12px">'+
      CV_TPLS.map(t=>'<button class="chip '+(cvTpl()===t[0]?'on':'')+'" onclick="setTpl(\''+t[0]+'\')">'+esc(t[1])+'</button>').join('')+
    '</div>'+
    '<p class="tiny" style="margin-top:10px">'+esc((CV_TPLS.find(t=>t[0]===cvTpl())||[])[2]||'')+'</p></div>';

  h += '<div><div class="row" style="justify-content:space-between; margin-bottom:10px"><h3>المعاينة</h3></div>'+
    '<div id="cvPreview"></div>'+
    '<div class="row" style="margin-top:14px">'+
      '<button class="btn" onclick="downloadCvDocx()">'+ic('doc',16)+' نزّل كملف Word</button>'+
      '<button class="btn soft" onclick="printCv()">اطبع / احفظ PDF</button>'+
      '<button class="btn ghost" onclick="copyCv()">انسخ النص</button>'+
      '<button class="btn ghost" onclick="attachSheet(\'cv\')">احفظها مع طلب</button>'+
    '</div>'+
    '<p class="tiny" style="margin-top:10px">ملف Word يفتح ويُعدّل في Word أو Google Docs. و«اطبع / احفظ PDF» يفتح نافذة الطباعة — اختر «حفظ كـ PDF»، ويبقى النص قابلًا للتحديد وهذا ما تحتاجه أنظمة الفرز.</p></div>';
  return h;
}
const CV_TPLS=[
  ['ats','ATS Simple','الأبسط والأأمن: بلا خطوط فاصلة ولا ألوان — يمرّ عبر أكثر الأنظمة تشددًا.'],
  ['pro','Professional','اسم أكبر وخطوط فاصلة تحت العناوين — يبقى نظيفًا للقراءة الآلية ويبدو أوضح للعين البشرية.'],
  ['klassisch','Klassisch','القالب الألماني التقليدي: التواريخ في عمود يسار والتفاصيل يمين، والاسم في الوسط — يفضّله كثير من الشركات الألمانية.'],
  ['modern','Modern','لون كحلي للاسم والعناوين فقط، عمود واحد بلا صور — أنيق ويبقى قابلًا للقراءة الآلية.'],
  ['min','Minimal','مضغوط لصفحة واحدة مع عناوين واضحة وخطوط فاصلة — مناسب عندما تكون خبرتك قصيرة.']
];
function cvTpl(){ return (S.cv && S.cv.tpl) || 'ats'; }
function setTpl(t){ S.cv.tpl=t; save(); rerender(); }
function inp(label,k,v,ph){ return '<div class="field"><label>'+esc(label)+'</label><input class="inp" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'" oninput="bSet(\''+k+'\',this.value)"></div>'; }
function inpA(label,arr,i,k,v,ph){ return '<div class="field"><label>'+esc(label)+'</label><input class="inp" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'" oninput="bArr(\''+arr+'\','+i+',\''+k+'\',this.value)"></div>'; }

function cvText(){
  const b=B(); const L=[];
  L.push('LEBENSLAUF'); L.push('');
  if(b.name) L.push(b.name);
  if(b.title) L.push(b.title);
  L.push('');
  L.push('PERSÖNLICHE DATEN');
  if(b.addr) L.push('Adresse: '+b.addr);
  if(b.phone) L.push('Telefon: '+b.phone);
  if(b.email) L.push('E-Mail: '+b.email);
  if(b.birth) L.push('Geburtsdatum: '+cvBirth(b.birth));
  if(b.summary){ L.push(''); L.push('PROFIL'); L.push(b.summary); }
  const ex=b.exp.filter(e=>e.role||e.comp);
  if(ex.length){ L.push(''); L.push('BERUFSERFAHRUNG');
    ex.forEach(e=>{ L.push(cvRange(e.from,e.to)+'  '+(e.role||'')+(e.comp?', '+e.comp:'')+(e.city?', '+e.city:''));
      (e.b||'').split(/\n/).filter(Boolean).forEach(x=>L.push('- '+x.trim())); });
  }
  const ed=b.edu.filter(e=>e.deg||e.school);
  if(ed.length){ L.push(''); L.push('AUSBILDUNG');
    ed.forEach(e=>L.push(cvRange(e.from,e.to)+'  '+(e.deg||'')+(e.school?', '+e.school:'')+(e.city?', '+e.city:'')));
  }
  if(b.skills){ L.push(''); L.push('KENNTNISSE'); b.skills.split(',').map(s=>s.trim()).filter(Boolean).forEach(s=>L.push('- '+s)); }
  if(b.langs){ L.push(''); L.push('SPRACHEN'); b.langs.split(/\n/).filter(Boolean).forEach(s=>L.push('- '+s.trim())); }
  if(b.lic){ L.push(''); L.push('WEITERE ANGABEN'); L.push('- '+b.lic); }
  return L.join('\n');
}
function copyCv(){ copyText(cvText(),'تم نسخ نص السيرة'); }
function cvClassicHtml(b, tpl){     /* the original five templates (markup unchanged) */
  let h='<div class="cvpaper '+tpl+'">';
  h += '<h2>'+esc(b.name||'Vor- und Nachname')+'</h2>';
  if(b.title) h += '<div class="meta">'+esc(b.title)+'</div>';
  h += '<div class="meta" style="margin-top:6px">'+[b.addr,b.phone,b.email,cvBirth(b.birth)].filter(Boolean).map(esc).join(' · ')+'</div>';
  if(tpl==='pro') h += '<div class="headrule"></div>';
  if(b.summary) h += '<h3>Profil</h3><p>'+esc(b.summary)+'</p>';
  const ex=b.exp.filter(e=>e.role||e.comp);
  if(ex.length){ h+='<h3>Berufserfahrung</h3>'; ex.forEach(e=>{
    h+='<div class="entry"><div class="top"><span>'+esc(e.role||'')+'</span><span>'+esc(cvRange(e.from,e.to))+'</span></div>'+
    '<div class="sub">'+esc([e.comp,e.city].filter(Boolean).join(', '))+'</div>'+
    (e.b?'<ul>'+e.b.split(/\n/).filter(Boolean).map(x=>'<li>'+esc(x.trim())+'</li>').join('')+'</ul>':'')+'</div>'; }); }
  const ed=b.edu.filter(e=>e.deg||e.school);
  if(ed.length){ h+='<h3>Ausbildung</h3>'; ed.forEach(e=>{
    h+='<div class="entry"><div class="top"><span>'+esc(e.deg||'')+'</span><span>'+esc(cvRange(e.from,e.to))+'</span></div>'+
    '<div class="sub">'+esc([e.school,e.city].filter(Boolean).join(', '))+'</div></div>'; }); }
  if(b.skills){ h+='<h3>Kenntnisse</h3><ul>'+b.skills.split(',').map(s=>s.trim()).filter(Boolean).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'; }
  if(b.langs){ h+='<h3>Sprachen</h3><ul>'+b.langs.split(/\n/).filter(Boolean).map(s=>'<li>'+esc(s.trim())+'</li>').join('')+'</ul>'; }
  if(b.lic){ h+='<h3>Weitere Angaben</h3><ul><li>'+esc(b.lic)+'</li></ul>'; }
  h += '</div>';
  return h;
}
function renderCvPreview(){
  const el=document.getElementById('cvPreview'); if(!el) return;
  el.innerHTML = cvClassicHtml(B(), cvTpl());
}
