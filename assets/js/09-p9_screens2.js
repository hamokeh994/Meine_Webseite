/* ===== p9_screens2.js ===== */
/* ================= Bewerbung ================= */
function BW(){ if(!S.bw) S.bw={ firma:'', position:'', quelle:'', person:'', start:'', warum:'', p1:'', p2:'', p3:'' }; return S.bw; }
/* إن لم تُكتب المدينة صراحة، نأخذها من آخر جزء في العنوان: «Straße 5, 20095 Hamburg» */
function cityFromAddr(addr){
  if(!addr) return '[المدينة]';
  const last=addr.split(',').pop().trim();
  const m=last.match(/\d{4,5}\s+(.+)$/);
  return (m? m[1] : last) || '[المدينة]';
}
function bwSet(k,v){ BW()[k]=v; save(); const el=document.getElementById('bwOut'); if(el) el.textContent=anschreiben(); }
function anschreiben(){
  const b=BW(), c=B()||{};
  if(b.full && b.full.trim()) return b.full;      /* نص كامل مولَّد من أداة «سيرة ورسالة من إعلان» */
  const P = t => t && t.trim() ? t.trim() : '[أكمل هذا الجزء بنفسك]';
  const anrede = b.person && b.person.trim() ? 'Sehr geehrte/r '+b.person.trim()+',' : 'Sehr geehrte Damen und Herren,';
  const L=[];
  L.push(c.name||'[الاسم]');
  if(c.addr) L.push(c.addr);
  L.push([c.phone, c.email].filter(Boolean).join(' · ')||'[الهاتف · البريد]');
  L.push(''); L.push(P(b.firma)); L.push('');
  const d=new Date(), pad=n=>(n<10?'0':'')+n;
  const ort = (c.city && c.city.trim()) ? c.city.trim() : cityFromAddr(c.addr);
  L.push(ort+', den '+pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear());
  L.push('');
  L.push('Bewerbung als '+P(b.position));
  if(b.quelle) L.push('Ihre Stellenanzeige: '+b.quelle.trim());
  L.push(''); L.push(anrede); L.push('');
  L.push('mit großem Interesse habe ich Ihre Stellenanzeige gelesen und bewerbe mich hiermit als '+P(b.position)+'.');
  L.push('');
  L.push(P(b.warum));
  L.push('');
  L.push('Das bringe ich mit:');
  L.push('- '+P(b.p1));
  L.push('- '+P(b.p2));
  L.push('- '+P(b.p3));
  L.push('');
  L.push('Ab '+(b.start&&b.start.trim()?b.start.trim():'[التاريخ]')+' stehe ich Ihnen zur Verfügung.');
  L.push('Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.');
  L.push(''); L.push('Mit freundlichen Grüßen'); L.push(''); L.push(c.name||'[الاسم]');
  return L.join('\n');
}
SCREENS.bewerbung = function(){
  const b=BW();
  let h = pageHead('Bewerbung — ملف التقديم','رسالة تقديم مخصصة لكل شركة، مبنية على ما تكتبه أنت. لا نضيف أي إنجاز أو مهارة من عندنا.','Anschreiben');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note info">'+ic('info',18)+'<div>الدليل يقول: لا ترسل نفس الطلب لكل شركة. اذكر شيئًا محددًا عن الشركة — منتجها، حجمها، مكانها، أو لماذا تناسبك — وستتقدم على أغلب المتقدمين فورًا.</div></div>';
  h += '<div class="card pad-lg stack"><h3>معلومات الوظيفة</h3><div class="grid c2">'+
    bwInp('الشركة والعنوان','firma',b.firma,'Firmenname, Straße, PLZ Ort')+
    bwInp('المسمى الوظيفي كما في الإعلان','position',b.position,'Fachkraft für Lagerlogistik')+
    bwInp('مصدر الإعلان / رقمه','quelle',b.quelle,'Arbeitsagentur, Ref-Nr. …')+
    bwInp('اسم الشخص المسؤول (إن وُجد)','person',b.person,'Frau Müller')+
    bwInp('متى تستطيع البدء؟','start',b.start,'sofort أو 01.09.2026')+
  '</div>'+
  '<div class="field"><label>لماذا هذه الشركة تحديدًا؟ (بالألمانية، سطران)</label><textarea class="inp" placeholder="Ihre Firma ist … / Besonders interessiert mich …" oninput="bwSet(\'warum\',this.value)">'+esc(b.warum)+'</textarea></div>'+
  '<div class="field"><label>ثلاث نقاط تقدّمها أنت (حقائق فقط)</label>'+
    '<input class="inp" style="margin-bottom:8px" value="'+esc(b.p1)+'" placeholder="مثال: 3 Jahre Erfahrung im Lager" oninput="bwSet(\'p1\',this.value)">'+
    '<input class="inp" style="margin-bottom:8px" value="'+esc(b.p2)+'" placeholder="مثال: Deutsch B1, Englisch B2" oninput="bwSet(\'p2\',this.value)">'+
    '<input class="inp" value="'+esc(b.p3)+'" placeholder="مثال: Gabelstaplerschein" oninput="bwSet(\'p3\',this.value)"></div>'+
  '</div>';
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between; margin-bottom:10px"><h3>مسودة الـAnschreiben</h3></div>'+
    '<div class="row" style="margin-bottom:12px">'+
      '<button class="btn" onclick="downloadLetterDocx()">'+ic('doc',16)+' نزّل كملف Word</button>'+
      '<button class="btn soft" onclick="printLetter()">اطبع / احفظ PDF</button>'+
      '<button class="btn ghost" onclick="copyText(anschreiben(),\'تم نسخ الرسالة\')">انسخ النص</button>'+
      '<button class="btn ghost" onclick="attachSheet(\'letter\')">احفظها مع طلب</button>'+
    '</div>'+
    '<pre id="bwOut" style="white-space:pre-wrap; direction:ltr; text-align:left; font-family:var(--font-lat); font-size:.86rem; line-height:1.75; background:var(--surface-3); border:1px solid var(--border); border-radius:12px; padding:16px; overflow-x:auto">'+esc(anschreiben())+'</pre>'+
    '<p class="tiny" style="margin-top:10px">الجمل الجاهزة هنا هي صيغ رسمية شائعة في المراسلات الألمانية. المحتوى — خبرتك وأسبابك — منك أنت وحدك. راجع النص مع شخص يجيد الألمانية قبل الإرسال.</p></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">قائمة ملف التقديم (Bewerbungsmappe)</h3>'+
    ['Anschreiben — رسالة التقديم مخصصة لهذه الشركة','Lebenslauf — سيرة ذاتية بالألمانية مرتبة زمنيًا','الشهادات المترجمة والمصدّقة','شهادة اللغة الألمانية','شهادات الدورات المرتبطة بالتخصص','سجل عدلي (إذا طلبه المجال)']
      .map((x,i)=>chk('bw'+i,x)).join('')+
    '<p class="tiny" style="margin-top:10px">أرسل كل شيء في ملف PDF واحد إن أمكن، باسم واضح مثل: Bewerbung_Nachname_Position.pdf</p></div>';
  h += '<div class="row"><button class="btn" onclick="go(\'tracker\');appForm(true)">سجّل هذا الطلب في المتابعة</button>'+
       '<button class="btn ghost" onclick="go(\'interview\')">تدرّب على المقابلة</button></div>';
  h += '</div>';
  return h;
};
function bwInp(l,k,v,ph){ return '<div class="field"><label>'+esc(l)+'</label><input class="inp" value="'+esc(v)+'" placeholder="'+esc(ph||'')+'" oninput="bwSet(\''+k+'\',this.value)"></div>'; }
function chk(id,label){
  const on=!!S.checks[id];
  return '<label style="display:flex; gap:10px; align-items:flex-start; padding:9px 0; border-bottom:1px dashed var(--border); cursor:pointer; font-size:.92rem">'+
    '<input type="checkbox" '+(on?'checked':'')+' onchange="S.checks[\''+id+'\']=this.checked;save()" style="width:19px; height:19px; margin-top:2px; accent-color:var(--solid)">'+
    '<span>'+esc(label)+'</span></label>';
}

/* ================= محاكي المقابلة ================= */
const IV_FIELDS = [['general','أسئلة عامة (للجميع)'],['it','IT'],['health','الرعاية الصحية'],['log','اللوجستيات'],['biz','الأعمال والإدارة'],['handwerk','الحرف'],['retail','التجارة'],['hosp','الفندقة']];
let IVF='general', IVI=0;
SCREENS.interview = function(){
  const bank=INTERVIEW[IVF]||INTERVIEW.general;
  if(IVI>=bank.length) IVI=0;
  const q=bank[IVI];
  const key=IVF+'_'+IVI, saved=S.interview[key];
  let h = pageHead('تدرّب على مقابلة العمل','سؤال واحد في كل مرة. اكتب إجابتك كما ستقولها فعلًا، ثم اعرض التقييم.','Vorstellungsgespräch');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="note info">'+ic('info',18)+'<div><b>تريد بنك الأسئلة الكامل؟</b> قسم <button class="linkbtn" onclick="go(\'ivbank\')">بنك أسئلة المقابلات</button> فيه '+IVQ_TOTAL+' سؤالًا مقسّمة حسب نوع المقابلة، ولكل سؤال: لماذا يُسأل، ما يبحث عنه صاحب العمل، مثال إجابة، نصائح، وأخطاء — مع طباعة ما تختاره في ملف PDF.</div></div>';
  h += printBar('ivOldPrint()','ivOldDocx()','اطبع أسئلة هذا المجال / احفظ PDF');
  h += '<div class="row">'+IV_FIELDS.map(f=>'<button class="chip '+(IVF===f[0]?'on':'')+'" onclick="IVF=\''+f[0]+'\';IVI=0;rerender()">'+esc(f[1])+'</button>').join('')+'</div>';
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between"><span class="pill blue">سؤال '+(IVI+1)+' من '+bank.length+'</span>'+
    '<div class="row"><button class="btn ghost sm" onclick="ivGo(-1)">السابق</button><button class="btn ghost sm" onclick="ivGo(1)">التالي</button></div></div>'+
    '<h3 class="de" style="margin-top:14px; font-size:1.12rem; direction:ltr; text-align:left">'+esc(q.de)+'</h3>'+
    '<p style="margin-top:6px; font-weight:600">'+esc(q.ar)+'</p>'+
    '<div class="field" style="margin-top:14px"><label for="ivA">إجابتك</label>'+
    '<textarea class="inp" id="ivA" placeholder="اكتب بالألمانية إن استطعت — وإن لم تستطع بعد، اكتب بالعربية أولًا ثم ترجمها.">'+esc(saved||'')+'</textarea></div>'+
    '<div class="row" style="margin-top:12px"><button class="btn" onclick="ivEval()">قيّم إجابتي</button>'+
    '<button class="btn ghost" onclick="ivShowWant()">ماذا يريدون سماعه؟</button></div>'+
    '<div id="ivRes" style="margin-top:14px"></div></div>';
  h += '<div class="note info">'+ic('info',18)+'<div>التقييم هنا آلي ومبني على معايير واضحة (الطول، التحديد، البنية، لغة الإجابة) — ليس حكمًا بشريًا ولا يمثل رأي شركة. استخدمه لتحسين البنية، ثم تدرّب مع شخص يتحدث الألمانية.</div></div>';
  h += '<div class="card"><h3 style="margin-bottom:10px">بنية إجابة قوية</h3><ul class="ticks">'+
    '<li><b>الموقف:</b> أين ومتى؟ جملة واحدة.</li><li><b>المهمة:</b> ماذا كان مطلوبًا منك؟</li>'+
    '<li><b>ما فعلتَه:</b> خطوات ملموسة — هنا يقع أهم جزء.</li><li><b>النتيجة:</b> ماذا تغيّر؟ رقم أو أثر واضح إن أمكن.</li></ul>'+
    '<p class="tiny" style="margin-top:10px">اجعل الإجابة بين 45 و120 كلمة. الأقصر يبدو غير مهتم، والأطول يفقد المستمع.</p></div>';
  h += '</div>';
  return h;
};
function ivGo(d){ const bank=INTERVIEW[IVF]; IVI=(IVI+d+bank.length)%bank.length; rerender(); }
function ivShowWant(){
  const q=(INTERVIEW[IVF]||INTERVIEW.general)[IVI];
  document.getElementById('ivRes').innerHTML='<div class="note good">'+ic('check',17)+'<div><b>ما يريدون سماعه:</b> '+esc(q.want)+'</div></div>';
}
function ivEval(){
  const el=document.getElementById('ivA'); const a=(el&&el.value||'').trim();
  if(a.length<15){ toast('اكتب إجابتك أولًا'); return; }
  S.interview[IVF+'_'+IVI]=a; save();
  const words=a.split(/\s+/).filter(Boolean).length;
  const deHits=DE_COMMON.reduce((n,w)=> n+(a.toLowerCase().split(new RegExp('\\b'+w+'\\b','g')).length-1),0);
  const isDe = deHits/Math.max(words,1) > .04;
  const hasNum=/\d/.test(a);
  const fillers=(a.match(/\b(halt|irgendwie|eigentlich|also|äh|ähm)\b/gi)||[]).length;
  const sents=a.split(/[.!?]/).filter(s=>s.trim().length>2).length;
  const out=[];
  out.push(['الطول', words>=45&&words<=140, words>=45&&words<=140?'مناسب ('+words+' كلمة)':(words<45?'قصير جدًا ('+words+' كلمة) — أضف مثالًا ملموسًا':'طويل ('+words+' كلمة) — اختصر إلى النقاط المهمة')]);
  out.push(['لغة الإجابة', isDe, isDe?'أجبت بالألمانية — هذا ما سيحدث في المقابلة الحقيقية':'الإجابة ليست بالألمانية. تدرّب على قولها بالألمانية ولو ببساطة']);
  out.push(['التحديد', hasNum, (hasNum?'ذكرت أرقامًا أو تواريخ ملموسة — هذا يعطي إجابتك مصداقية':'لا توجد أرقام ولا تواريخ — أضف «كم» و«متى» ليصدّقك من يسمعك')]);
  out.push(['البنية', sents>=3, sents>=3?'إجابتك مقسّمة إلى جمل واضحة':'اجعلها 3–5 جمل: الموقف، ما فعلت، النتيجة']);
  out.push(['كلمات الحشو', fillers<=2, fillers<=2?'قليلة — جيد':'كثيرة ('+fillers+') — احذف كلمات مثل halt و irgendwie']);
  const passed=out.filter(o=>o[1]).length;
  document.getElementById('ivRes').innerHTML =
    '<div class="card tint flat"><div class="row" style="justify-content:space-between"><b>التقييم</b><span class="pill '+(passed>=4?'green':passed>=3?'amber':'red')+'">'+passed+' من 5</span></div>'+
    '<div class="stack" style="margin-top:12px; gap:9px">'+out.map(o=>'<div style="display:flex; gap:9px; align-items:flex-start; font-size:.9rem"><span style="color:'+(o[1]?'var(--success)':'var(--warning)')+'; flex:none; margin-top:2px">'+ic(o[1]?'check':'alert',15)+'</span><span><b>'+esc(o[0])+':</b> '+esc(o[2])+'</span></div>').join('')+'</div></div>';
}

/* ================= متابعة الطلبات ================= */
const STATUSES=[['saved','محفوظة'],['prep','قيد التحضير'],['applied','تم التقديم'],['iv1','مقابلة'],['iv2','مقابلة ثانية'],['offer','عرض'],['reject','رفض'],['follow','تحتاج متابعة']];
function stPill(s){ const m={saved:'',prep:'blue',applied:'teal',iv1:'amber',iv2:'amber',offer:'green',reject:'red',follow:'amber'}; return '<span class="pill '+(m[s]||'')+'">'+esc((STATUSES.find(x=>x[0]===s)||['','—'])[1])+'</span>'; }
SCREENS.tracker = function(){
  const apps=S.apps;
  let h = pageHead('طلبات التقديم','الدليل ينصح بـ 35–40 طلبًا للحصول على مقابلات كافية. تابعها هنا حتى لا يضيع أي طلب.','Bewerbungen');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  const st={}; STATUSES.forEach(s=>st[s[0]]=apps.filter(a=>a.status===s[0]).length);
  h += '<div class="grid c4">'+
    statBox(apps.length,'طلب مسجّل')+statBox(st.applied||0,'تم التقديم')+
    statBox((st.iv1||0)+(st.iv2||0),'مقابلة')+statBox(st.offer||0,'عرض')+'</div>';
  h += '<button class="btn block" onclick="appForm()">'+ic('plus',16)+' أضف طلبًا جديدًا</button>';
  if(!apps.length){
    h += '<div class="card empty">لا توجد طلبات بعد. ابدأ بالبحث، ثم سجّل كل شركة قدّمت لها حتى تعرف متى تتابع.<br><button class="linkbtn" style="margin-top:10px" onclick="go(\'jobs\')">افتح البحث</button></div>';
  } else {
    h += '<div class="stack">'+apps.map((a,i)=>{
      const days = a.date? Math.floor((Date.now()-new Date(a.date).getTime())/86400000) : null;
      const sinceF = a.followed ? Math.floor((Date.now()-new Date(a.followed).getTime())/86400000) : null;
      const late = a.status==='applied' && days!==null && (sinceF===null ? days>7 : sinceF>7);
      return '<div class="card"><div class="row" style="justify-content:space-between; align-items:flex-start">'+
        '<div style="flex:1; min-width:0"><b style="font-family:var(--font-display)">'+esc(a.pos||'—')+'</b>'+
        '<div class="small muted">'+esc(a.comp||'')+(a.city?' · '+esc(a.city):'')+'</div>'+
        '<div class="row" style="margin-top:8px">'+stPill(a.status)+(a.date?'<span class="pill">'+num(a.date)+'</span>':'')+(a.src?'<span class="pill">'+esc(a.src)+'</span>':'')+'</div>'+
        (late?'<div class="note warn" style="margin-top:10px">'+ic('alert',16)+'<div><b>مضى '+num(sinceF===null?days:sinceF)+' يومًا '+(sinceF===null?'على طلبك':'على آخر متابعة')+' — تابعه.</b> سؤال قصير وهادئ لقسم HR عن حالة الطلب يصنع فرقًا.'+
          '<div class="row" style="margin-top:8px"><button class="btn sm" onclick="markFollowed('+i+')">'+ic('check',14)+' تابعتُ الطلب</button>'+
          '<button class="btn ghost sm" onclick="followDraft('+i+')">'+ic('mail',14)+' مسودة رسالة متابعة</button></div></div></div>':
          (a.followed?'<p class="tiny" style="margin-top:8px; color:var(--success)">'+ic('check',12)+' تابعت هذا الطلب بتاريخ <span class="num">'+esc(a.followed)+'</span></p>':''))+
        (a.note?'<p class="small muted" style="margin-top:8px">'+esc(a.note)+'</p>':'')+
        '</div></div>'+
        '<div class="row" style="margin-top:12px">'+
          '<select class="inp" style="max-width:190px" onchange="S.apps['+i+'].status=this.value;save();rerender()">'+
          STATUSES.map(s=>'<option value="'+s[0]+'" '+(a.status===s[0]?'selected':'')+'>'+esc(s[1])+'</option>').join('')+'</select>'+
          (a.link?extLink(a.link,'الإعلان',true):'')+
          (a.cvSnap?'<button class="btn soft sm" onclick="snapSheet('+i+',\'cv\')">'+ic('doc',14)+' الـCV المُرسل</button>':'')+
          (a.letterSnap?'<button class="btn soft sm" onclick="snapSheet('+i+',\'letter\')">'+ic('mail',14)+' الرسالة المُرسلة</button>':'')+
          '<button class="btn ghost sm" onclick="delApp('+i+')">حذف</button>'+
        '</div></div>';
    }).join('')+'</div>';
    h += '<button class="btn ghost block" onclick="copyText(appsCsv(),\'تم نسخ جدول الطلبات — الصقه في Excel\')">انسخ الطلبات كجدول</button>';
  }
  h += '</div>';
  return h;
};
function statBox(n,l){ return '<div class="card" style="text-align:center"><div class="num" style="font-size:1.5rem; font-weight:600; color:var(--primary-dark)">'+n+'</div><div class="tiny">'+esc(l)+'</div></div>'; }
function appForm(fromLetter){
  const b = fromLetter ? BW() : null;
  const pos = b ? (b.position||'') : '';
  const comp = b ? (b.firma||'').split(',')[0] : '';
  const src = b ? (b.quelle||'') : '';
  openSheet('<h3 style="margin-bottom:14px">طلب جديد</h3><div class="stack">'+
    '<div class="field"><label>الوظيفة / المهنة</label><input class="inp" id="ap_pos" value="'+esc(pos)+'" placeholder="Fachkraft für Lagerlogistik"></div>'+
    '<div class="field"><label>الشركة</label><input class="inp" id="ap_comp" value="'+esc(comp)+'" placeholder="اسم الشركة"></div>'+
    '<div class="field"><label>المدينة</label><input class="inp" id="ap_city" placeholder="Hamburg"></div>'+
    '<div class="field"><label>المصدر</label><input class="inp" id="ap_src" value="'+esc(src)+'" placeholder="Arbeitsagentur / Ausbildung.de / موقع الشركة"></div>'+
    '<div class="field"><label>رابط الإعلان (اختياري)</label><input class="inp" id="ap_link" placeholder="https://…"></div>'+
    '<div class="field"><label>تاريخ التقديم</label><input class="inp" id="ap_date" type="date" value="'+new Date().toISOString().slice(0,10)+'"></div>'+
    '<div class="field"><label>الحالة</label><select class="inp" id="ap_status">'+STATUSES.map(s=>'<option value="'+s[0]+'">'+esc(s[1])+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>ملاحظات</label><textarea class="inp" id="ap_note" style="min-height:70px" placeholder="اسم الشخص المسؤول، ما قيل لك، موعد المقابلة…"></textarea></div>'+
    '<div class="card tint flat"><div style="font-weight:600; font-size:.9rem; margin-bottom:6px">احفظ مع الطلب نسخة مما أرسلته</div>'+
      '<label style="display:flex; gap:9px; align-items:center; font-size:.9rem; padding:5px 0"><input type="checkbox" id="ap_cv" checked style="width:18px;height:18px;accent-color:var(--solid)"> نسخة الـCV الحالية</label>'+
      '<label style="display:flex; gap:9px; align-items:center; font-size:.9rem; padding:5px 0"><input type="checkbox" id="ap_letter" checked style="width:18px;height:18px;accent-color:var(--solid)"> نص رسالة التقديم الحالية</label>'+
      '<p class="tiny" style="margin-top:4px">بعد أسابيع لن تتذكر أي نسخة أرسلت لأي شركة — هذه النسخة تحفظ ذلك لك.</p></div>'+
    '<button class="btn block" onclick="addApp()">احفظ الطلب</button>'+
    '<button class="btn ghost block" onclick="closeSheet()">إلغاء</button></div>');
}
function addApp(){
  const v=id=>(document.getElementById(id)||{}).value||'';
  const ck=id=>!!(document.getElementById(id)||{}).checked;
  if(!v('ap_pos') && !v('ap_comp')){ toast('اكتب الوظيفة أو الشركة على الأقل'); return; }
  const cvT = ck('ap_cv') ? cvText() : '';
  const ltT = ck('ap_letter') ? anschreiben() : '';
  S.apps.unshift({ pos:v('ap_pos'), comp:v('ap_comp'), city:v('ap_city'), src:v('ap_src'), link:v('ap_link'), date:v('ap_date'), status:v('ap_status')||'applied', note:v('ap_note'),
    cvSnap: (cvT && cvT.replace(/\s/g,'').length>40) ? cvT : '', letterSnap: ltT || '' });
  save(); closeSheet(); rerender(); toast('تم حفظ الطلب');
}
function delApp(i){ S.apps.splice(i,1); save(); rerender(); }
function appsCsv(){
  const rows=[['Position','Firma','Ort','Quelle','Datum','Status','Notiz']];
  S.apps.forEach(a=>rows.push([a.pos,a.comp,a.city,a.src,a.date,(STATUSES.find(s=>s[0]===a.status)||['',''])[1],a.note]));
  return rows.map(r=>r.map(x=>'"'+String(x||'').replace(/"/g,'""')+'"').join(',')).join('\n');
}

/* ================= خطتي ================= */
SCREENS.roadmap = function(){
  const hasLang = S.a.lang.de && S.a.lang.de!=='unknown';
  const langOk = hasLang && langIdx(S.a.lang.de)>=2;
  const top = S.assessDone ? matchAll()[0] : null;
  const steps=[
    { t:'حدّد وضعك وهدفك', d:'أين أنت الآن وما الذي تريد الوصول إليه.', done:S.onb.done, go:'onb' },
    { t:'اكتشف المسار المناسب', d: top?('أقرب مهنة لك حاليًا: '+top.c.ar+' ('+top.score+'%)'):'أكمل التشخيص لتحصل على ترتيب المهن مع سبب كل نتيجة.', done:S.assessDone, go:'assess' },
    { t:'طوّر لغتك الألمانية', d: hasLang?('مستواك المسجّل: '+S.a.lang.de+(langOk?' — مستوى يفتح لك أبوابًا فعلية':' — أغلب مهن التدريب تطلب B1 كحد أدنى')):'سجّل مستواك في التشخيص لنبني الخطة عليه.', done:langOk, go:'language' },
    { t:'تحقّق من الاعتراف بشهادتك', d:'إذا كانت شهادتك من خارج ألمانيا، ابدأ من anabin قبل أي تقديم.', done:!!S.checks.anabin, go:'abroad' },
    { t:'جهّز سيرتك الذاتية', d: S.cv.analysis?('نتيجة سيرتك الحالية: '+S.cv.analysis.score+' من 100'):'ارفع سيرتك أو ابنِ واحدة جديدة متوافقة مع أنظمة الفرز.', done:!!S.cv.analysis, go:'cv' },
    { t:'اكتب Anschreiben مخصصًا', d:'رسالة لكل شركة على حدة — لا نسخة واحدة للجميع.', done:!!(S.bw && S.bw.firma), go:'bewerbung' },
    { t:'ابحث وقدّم', d: S.apps.length?('سجّلت '+S.apps.length+' طلبًا حتى الآن — الهدف 35–40'):'ابدأ البحث الحقيقي في المصادر الرسمية.', done:S.apps.length>=5, go:'jobs' },
    { t:'تدرّب على المقابلة', d: Object.keys(S.interview).length?('تدرّبت على '+Object.keys(S.interview).length+' سؤال'):'ابدأ بالأسئلة العامة ثم أسئلة مجالك.', done:Object.keys(S.interview).length>=3, go:'interview' },
    { t:'تابع طلباتك حتى النتيجة', d:'المتابعة بعد 5–7 أيام تصنع فرقًا حقيقيًا.', done:S.apps.some(a=>['iv1','iv2','offer'].includes(a.status)), go:'tracker' }
  ];
  const doneN=steps.filter(s=>s.done).length;
  let h = pageHead('خطتي','خطة واحدة تتحدث تلقائيًا كلما أنجزت خطوة. لا تحتاج أن تتذكر ماذا بعد.','Mein Weg');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><div class="row" style="justify-content:space-between; margin-bottom:10px"><b>تقدّمك</b><span class="num" style="font-weight:600">'+doneN+' / '+steps.length+'</span></div>'+
    '<div class="prog"><i style="width:'+Math.round(doneN/steps.length*100)+'%"></i></div></div>';
  h += nbaCard();
  h += '<div class="card pad-lg"><div class="steps">'+steps.map((s,i)=>{
    const cls=s.done?'done':(steps.findIndex(x=>!x.done)===i?'now':'');
    return '<div class="step '+cls+'"><span class="dot">'+(s.done?ic('check',16,2.4):(i+1))+'</span>'+
      '<div><h4>'+esc(s.t)+'</h4><p class="small muted" style="margin-top:3px">'+esc(s.d)+'</p>'+
      '<button class="linkbtn" style="margin-top:6px" onclick="go(\''+s.go+'\')">'+(s.done?'راجع':'افتح')+'</button></div></div>';
  }).join('')+'</div></div>';
  h += '</div>';
  return h;
};

/* ================= الألمانية المهنية ================= */
let VTAB='bewerbung';
SCREENS.language = function(){
  const lvl=S.a.lang.de;
  let h = pageHead('الألمانية المهنية — Deutsch für den Beruf','مستوى B1 العام لا يكفي داخل المهنة. هنا مصطلحات كل مجال والجُمل التي ستحتاجها فعلًا.','Sprache');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += printBar('langPrint()','langDocx()','اطبع قوائم المصطلحات / احفظ PDF');
  h += '<div class="card pad-lg"><h3>مستواك المسجّل</h3>'+
    '<div class="row" style="margin-top:12px">'+LANGS.concat(['unknown']).map(l=>'<button class="chip '+(lvl===l?'on':'')+'" onclick="S.a.lang.de=\''+l+'\';save();rerender()">'+esc(l==='unknown'?'لا أعرف':l)+'</button>').join('')+'</div>'+
    (lvl?'<div class="note '+(langIdx(lvl)>=2?'good':'warn')+'" style="margin-top:14px">'+ic(langIdx(lvl)>=2?'check':'alert',17)+'<div>'+
      (langIdx(lvl)>=3?'مستواك يفتح لك أغلب مهن التدريب والوظائف الإدارية والصحية.':
       langIdx(lvl)>=2?'B1 هو الحد الأدنى المطلوب عمومًا لتأشيرة التدريب المهني ولأغلب أماكن التدريب. للمهن التي تتعامل مع الناس (تمريض، عيادات، مكاتب) ستحتاج B2 عمليًا.':
       'أغلب أماكن التدريب تطلب B1. ابدأ من الآن — كل مستوى تصعده يفتح مجموعة مهن جديدة كاملة، وابحث في نفس الوقت عن مهن متطلب اللغة فيها أخف مثل الدهان أو البستنة أو المطبخ أو المستودعات.')+
      '</div></div>':'')+
    '</div>';
  h += '<div class="note info">'+ic('info',18)+'<div><b>تريد أكثر؟</b> المعجم المهني الكامل فيه أكثر من '+GL_TOTAL+' مصطلح من كل المجالات، مع بحث بالعربي والألماني وبطاقات للحفظ. <button class="linkbtn" onclick="go(\'glossary\')">افتح المعجم</button></div></div>';
  h += '<div><h2 style="margin-bottom:12px">مصطلحات حسب المجال</h2>'+
    '<div class="row" style="margin-bottom:14px">'+Object.keys(VOCAB).map(k=>'<button class="chip '+(VTAB===k?'on':'')+'" onclick="VTAB=\''+k+'\';rerender()">'+esc(VOCAB[k].ar)+'</button>').join('')+'</div>'+
    '<div class="tablewrap"><table><tr><th style="width:50%">Deutsch</th><th>العربية</th></tr>'+
    VOCAB[VTAB].w.map(w=>'<tr><td class="de">'+esc(w[0])+'</td><td>'+esc(w[1])+'</td></tr>').join('')+'</table></div>'+
    '<button class="btn soft sm" style="margin-top:12px" onclick="copyVocab()">انسخ القائمة</button></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">جُمل تحتاجها في أول أسبوع عمل</h3>'+
    '<div class="tablewrap"><table>'+
    [['Können Sie das bitte wiederholen?','ممكن تعيد من فضلك؟'],
     ['Ich habe das noch nicht verstanden.','لم أفهم هذا بعد.'],
     ['Können Sie bitte langsamer sprechen?','ممكن تتكلم أبطأ؟'],
     ['Wie sagt man das auf Deutsch?','كيف تُقال هذه بالألمانية؟'],
     ['Ich bin mir nicht sicher — ich frage nach.','لست متأكدًا، سأسأل وأتحقق.'],
     ['Ich melde mich, sobald ich fertig bin.','سأخبرك حالما أنتهي.'],
     ['Entschuldigung, ich brauche kurz Hilfe.','عذرًا، أحتاج مساعدة قصيرة.']]
     .map(r=>'<tr><td class="de">'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table></div>'+
    '<p class="tiny" style="margin-top:10px">قول «لم أفهم» ليس ضعفًا — الخطأ الصامت أسوأ بكثير من سؤال واضح. هذه ثقافة العمل الألمانية.</p></div>';
  h += '<div class="note warn">'+ic('alert',18)+'<div>هذه المنصة لا تصدر شهادات لغة ولا تختبر مستواك رسميًا. الشهادات المعتمدة للتأشيرة والتقديم هي Goethe و telc و TestDaF و ÖSD.</div></div>';
  h += '</div>';
  return h;
};

/* ================= طريقك إلى ألمانيا ================= */
SCREENS.abroad = function(){
  let h = pageHead('طريقك إلى ألمانيا','إن كنت خارج ألمانيا، هذا هو الترتيب العملي للخطوات. المعلومات القانونية والمالية من دليل التدريب المهني — وهي تتغير، فتحقّق دائمًا من المصدر الرسمي.','Weg nach Deutschland');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:14px">الترتيب العملي</h3><div class="steps">'+
    [['اختر التخصص المناسب','ابدأ من ميولك ومن سوق العمل، لا من أول إعلان تجده.','assess'],
     ['تحقّق من شهادتك في anabin','قبل الترجمة والتصديق — لتعرف إن كانت معترفًا بها.','sources'],
     ['ابدأ اللغة فورًا','B1 هو الشرط العام للتأشيرة. اللغة أطول خطوة، فابدأها أولًا.','language'],
     ['جهّز الأوراق','شهادات مترجمة ومصدّقة، جواز، سجل عدلي، شهادة لغة.','kb'],
     ['ابحث عن مكان تدريب أو عمل','المصادر الرسمية + مراسلة الشركات مباشرة.','ausbildung'],
     ['قدّم بملف كامل','Lebenslauf و Anschreiben مخصصان لكل شركة.','cv'],
     ['بعد القبول: التأشيرة','عبر السفارة الألمانية في بلدك، بالمستندات والمواعيد الرسمية.','kb'],
     ['بعد الوصول: التسجيل','سكن، Anmeldung، حساب بنكي، تأمين صحي، رقم ضريبي.','kb']]
     .map((s,i)=>'<div class="step"><span class="dot">'+(i+1)+'</span><div><h4>'+esc(s[0])+'</h4><p class="small muted" style="margin-top:3px">'+esc(s[1])+'</p><button class="linkbtn" style="margin-top:5px" onclick="go(\''+s[2]+'\')">افتح</button></div></div>').join('')+
    '</div></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">قائمة أوراقك</h3>'+
    ['التحقق من الشهادة في anabin','شهادة الثانوية/البكالوريا + ترجمة محلفة','تصديق الوثائق من السفارة الألمانية','جواز سفر ساري (6 أشهر على الأقل بعد السفر)','كشف علامات','شهادة لغة معتمدة (Goethe / telc / ÖSD / TestDaF)','سجل عدلي (حسب المجال)','Lebenslauf بالألمانية','Motivationsschreiben لكل جهة','إثبات تمويل المعيشة (حساب مغلق أو كفالة أو عقد تدريب)']
      .map((x,i)=>chk(i===0?'anabin':'doc'+i,x)).join('')+'</div>';
  const visa=KB.find(k=>k.id==='visa'), after=KB.find(k=>k.id==='after');
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">'+esc(visa.t)+'</h3>'+visa.body+
    '<div class="srcline" style="margin-top:12px">'+ic('info',12)+'<span>المصدر: '+esc(KB_SRC)+'</span></div></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:10px">'+esc(after.t)+'</h3>'+after.body+'</div>';
  h += '<div class="note bad">'+ic('alert',18)+'<div><b>حدود هذه المنصة:</b> نحن لا نقدّم استشارة قانونية ولا استشارة هجرة، ولا نستطيع تقييم حالتك الشخصية. لكل ما يخص التأشيرة والإقامة والاعتراف بالمؤهلات، المرجع هو السفارة الألمانية في بلدك ودائرة الأجانب المحلية و<span class="de">Make it in Germany</span>.</div></div>';
  h += '<div class="stack">'+srcCard('mig')+srcCard('anabin')+'</div>';
  h += '</div>';
  return h;
};

/* ================= المصادر ================= */
SCREENS.sources = function(){
  let h = pageHead('المصادر الرسمية','كل رابط هنا فُتح وتم التحقق منه بتاريخ '+CHECKED+'. إذا تغيّر أي منها لاحقًا، ابحث عن اسم الجهة مباشرة — الأسماء لا تتغير، الروابط أحيانًا تتغير.','Quellen');
  h += '<div class="wrap stack" style="padding-bottom:30px">'+printBar('srcPrint()','srcDocx()','اطبع قائمة المصادر / احفظ PDF')+SOURCES.filter(s=>!(s.id==='bab' && typeof flowLoc==='function' && flowLoc()==='out')).map(s=>srcCard(s.id)).join('')+
    '<div class="note info">'+ic('info',18)+'<div>معلومات هذه المنصة العامة عن التدريب المهني والتأشيرة والدعم المالي مأخوذة من: '+esc(KB_SRC)+'. عند أي تعارض بين ما تقرأه هنا وبين المصدر الرسمي، المصدر الرسمي الأحدث هو الصحيح.</div></div></div>';
  return h;
};

/* ================= الدليل ================= */
SCREENS.kb = function(){
  let h = pageHead('دليل التدريب المهني','ملخص منظّم للدليل: ما هو الأوسبيلدونغ، إيجابياته وسلبياته، الوثائق، طريقة البحث، التأشيرة، السكن، والدعم المالي.','Wissensbasis');
  h += '<div class="wrap stack" style="padding-bottom:30px">';
  h += printBar('kbPrint()','kbDocx()','اطبع الدليل كاملًا / احفظ PDF');
  h += '<div class="note info">'+ic('info',18)+'<div>المصدر: '+esc(KB_SRC)+'. الأرقام والشروط القانونية فيه تخص وقت إعداده — راجع المصادر الرسمية قبل أي قرار.</div></div>';
  KB.forEach((k,i)=>{ h += '<details class="acc" '+(i===0?'open':'')+'><summary>'+esc(k.t)+'</summary><div class="body">'+k.body+'</div></details>'; });
  h += '</div>';
  return h;
};

/* ================= ملفي ================= */
SCREENS.profile = function(){
  const b=S.a.basics, l=S.a.lang;
  let h = pageHead('ملفي',(typeof ACC_ON!=='undefined'&&ACC_ON)?'كل ما تعرفه المنصة عنك — مخزّن في متصفحك، ونسخة منه في حسابك إن سجّلت الدخول.':'كل ما تعرفه المنصة عنك — مخزّن في متصفحك أنت فقط، وليس على أي خادم.','Mein Profil');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  if(typeof accCard==='function') h += accCard();
  h += '<div class="card pad-lg">'+
    kv('الموقع', S.onb.loc==='in'?'داخل ألمانيا':S.onb.loc==='out'?'خارج ألمانيا':'غير محدد')+
    kv('الهدف', S.onb.goal?({unknown:'لا أعرف بعد',job:'وظيفة',praktikum:'Praktikum',ausbildung:'Ausbildung',studium:'Studium',dual:'Duales Studium',change:'تغيير مجال'})[S.onb.goal]:'غير محدد')+
    kv('المدينة / PLZ', [b.city,b.plz].filter(Boolean).join(' · ')||'غير محدد')+
    kv('التعليم', b.edu?(EDUS.find(e=>e.id===b.edu)||{}).ar:'غير محدد')+
    kv('الخبرة', b.exp?({'0':'بدون خبرة','1_2':'سنة – سنتان','3_5':'3 – 5 سنوات','6p':'أكثر من 5 سنوات'})[b.exp]:'غير محدد')+
    kv('الألمانية', l.de==='unknown'?'غير محدد':(l.de||'غير محدد'))+
    kv('التشخيص', S.assessDone?'مكتمل':'غير مكتمل')+
    kv('السيرة الذاتية', S.cv.analysis?('محلّلة — '+S.cv.analysis.score+'/100'):'غير مرفوعة')+
    kv('الطلبات المسجّلة', String(S.apps.length))+
  '</div>';
  h += '<div class="grid c2">'+
    '<button class="tile" onclick="STEP=0;S.assessDone=false;save();go(\'assess\')"><span class="ic">'+ic('compass',18)+'</span><span><b>أعد التشخيص</b><span class="sub">إذا تغيّر مستواك أو هدفك</span></span></button>'+
    '<button class="tile" onclick="copyText(JSON.stringify(S),\'تم نسخ نسخة احتياطية من بياناتك\')"><span class="ic t">'+ic('doc',18)+'</span><span><b>انسخ نسخة احتياطية</b><span class="sub">نص JSON تحتفظ به عندك</span></span></button>'+
  '</div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:8px">المظهر</h3>'+
    '<p class="small muted">الوضع الافتراضي فاتح — وهو الأنسب للقراءة الطويلة والطباعة. يمكنك تجربة الوضع الداكن إن كنت تستخدم المنصة ليلًا.</p>'+
    '<button class="btn ghost" style="margin-top:var(--s3)" onclick="themeToggle()">'+
      (document.documentElement.getAttribute('data-theme')==='dark' ? ic('sun',16)+' عُد إلى الوضع الفاتح' : ic('moon',16)+' جرّب الوضع الداكن')+'</button></div>';
  h += '<div class="card pad-lg"><h3 style="margin-bottom:8px">الخصوصية</h3>'+
    '<ul class="ticks"><li>كل بياناتك — بما فيها نص سيرتك الذاتية — محفوظة في متصفح هذا الجهاز فقط.</li>'+
    ((typeof ACC_ON!=='undefined'&&ACC_ON)
      ? '<li>بدون حساب: لا يخرج أي شيء من جهازك. معه: تُحفظ نسخة من بياناتك على خادم Supabase (الاتحاد الأوروبي) لمزامنتها بين أجهزتك — ولا نشاركها مع أي جهة.</li><li>بدون حساب، مسح بيانات المتصفح يعني البدء من جديد. مع الحساب تستعيد بياناتك بتسجيل الدخول.</li>'
      : '<li>لا نرسل بياناتك إلى أي خادم ولا نشاركها مع أي جهة.</li><li>مسح بيانات المتصفح أو استخدام جهاز آخر يعني البدء من جديد.</li>')+
    '<li>سيرتك الذاتية بيانات شخصية حساسة — لا ترفعها على مواقع لا تعرفها.</li></ul>'+
    '<button class="btn ghost block" style="margin-top:14px; color:var(--error); border-color:var(--error-border)" onclick="if(confirm(\'سيتم مسح كل بياناتك من هذا المتصفح. متأكد؟\'))resetAll()">امسح كل بياناتي</button></div>';
  h += '</div>';
  return h;
};

function copyVocab(){ copyText(VOCAB[VTAB].w.map(w=>w[0]+' = '+w[1]).join('\n'),'تم نسخ قائمة المصطلحات'); }

/* الإقلاع انتقل إلى p21_boot.js في نهاية الملف */

/* ---------- متابعة الطلبات ---------- */
function markFollowed(i){
  const a = S.apps[i]; if(!a) return;
  a.followed = new Date().toISOString().slice(0,10);
  save(); rerender(); toast('سُجّلت المتابعة — سنذكّرك بعد أسبوع إن لم يصلك رد');
}
function followDraft(i){
  const a = S.apps[i]; if(!a) return;
  const c = (typeof B==='function' ? B() : {}) || {};
  const body = 'Sehr geehrte Damen und Herren,\n\n'+
    'ich habe mich am '+(a.date||'[Datum]')+' bei Ihnen als '+(a.pos||'[Position]')+' beworben und möchte mich freundlich nach dem Stand meiner Bewerbung erkundigen.\n\n'+
    'Mein Interesse an der Stelle besteht weiterhin, und ich stehe Ihnen gerne für Rückfragen oder ein persönliches Gespräch zur Verfügung.\n\n'+
    'Vielen Dank für Ihre Zeit.\n\nMit freundlichen Grüßen\n'+(c.name||'[Name]');
  openSheet('<h3>مسودة رسالة متابعة</h3><p class="small muted" style="margin-top:6px">نص قصير ومهذّب بالألمانية — عدّله قبل الإرسال.</p>'+
    '<pre style="white-space:pre-wrap; direction:ltr; text-align:left; font-family:var(--font-lat); font-size:.82rem; line-height:1.7; background:var(--surface-3); border:1px solid var(--border); border-radius:12px; padding:14px; margin-top:12px; max-height:44vh; overflow:auto">'+esc(body)+'</pre>'+
    '<div class="row" style="margin-top:14px"><button class="btn" onclick="copyText(\''+js(body)+'\',\'تم نسخ الرسالة\')">انسخ النص</button>'+
    '<button class="btn soft" onclick="closeSheet();markFollowed('+i+')">أرسلتها — سجّل المتابعة</button>'+
    '<button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
}
