/* ===== p18_berufe_ui.js ===== */
/* ================= شاشة المهن والتدريب المهني — تفاعلية ================= */
const BERUFE = BERUFE_A.concat(BERUFE_B, BERUFE_C, BERUFE_D, BERUFE_E);
const BF_TOTAL = BERUFE.length;
const BF_SRC = [
  'BIBB — Verzeichnis der anerkannten Ausbildungsberufe 2026 (324 anerkannte Berufe): https://www.bibb.de/dienst/publikationen/de/21008',
  'BERUFENET — Bundesagentur für Arbeit: https://web.arbeitsagentur.de/berufenet/',
  'Entgeltatlas — Bundesagentur für Arbeit: https://web.arbeitsagentur.de/entgeltatlas/',
  'Lohnspiegel.de — WSI der Hans-Böckler-Stiftung: https://www.lohnspiegel.de/',
  'IHK-Lehrstellenbörse: https://www.ihk.de/themen/ausbildung/ihk-lehrstellenboerse-5417308',
  'Lehrstellenradar (Handwerk): https://www.lehrstellen-radar.de/'
];

function bfState(){ if(!S.bf) S.bf = { saved:{}, cmp:[], tab:'list' }; if(!S.bf.saved) S.bf.saved={}; if(!S.bf.cmp) S.bf.cmp=[]; return S.bf; }
function bfById(id){ return BERUFE.find(b=>b.id===id); }
function bfField(id){ const f = BF_FIELDS.find(x=>x.id===id); return f || {ar:'—', de:''}; }
function bfDur(b){
  if(!b.dur) return b.law ? 'حسب القانون / الولاية' : 'مسار تأهيل (بلا مدة ثابتة)';
  const y = b.dur/12;
  return (y===Math.round(y) ? y : y.toFixed(1).replace('.5','.5')) + ' سنة (' + b.dur + ' شهرًا)';
}
function bfDurShort(b){ return b.dur ? (b.dur/12) + ' سنة' : '—'; }

let BFQ='', BFCAT='all', BFDUR='all', BFONLY=false;

/* ---------- روابط رسمية لكل مهنة ---------- */
function bfLinks(b){
  const q = encodeURIComponent(b.de.replace(/\s*\/-?\w+$/,'').replace(/\/-in|\/-frau|\/-r|\/-technologin|\/-therapeutin/g,'').trim());
  return {
    net:  'https://web.arbeitsagentur.de/berufenet/',
    aus:  baUrl({ was:b.de.split('/')[0].trim(), wo:userOrt(), art:'4' }),
    job:  baUrl({ was:b.de.split('/')[0].trim(), wo:userOrt(), art:'1' }),
    lohn: 'https://www.lohnspiegel.de/',
    ent:  'https://web.arbeitsagentur.de/entgeltatlas/',
    q: q
  };
}

/* ---------- الفلترة ---------- */
function bfMatch(b){
  if(BFCAT!=='all' && b.f!==BFCAT) return false;
  if(BFDUR!=='all'){
    if(BFDUR==='24' && b.dur!==24) return false;
    if(BFDUR==='36' && b.dur!==36) return false;
    if(BFDUR==='42' && b.dur!==42) return false;
    if(BFDUR==='other' && [24,36,42].indexOf(b.dur)>=0) return false;
  }
  if(BFONLY && !bfState().saved[b.id]) return false;
  const q = BFQ.trim().toLowerCase();
  if(!q) return true;
  const hay = [b.de, b.ar, b.w, b.v, bfField(b.f).ar, bfField(b.f).de]
    .concat(b.t, b.s, b.e, b.wb, b.c)
    .concat(b.voc.map(v=>v[0]+' '+v[1])).join(' ').toLowerCase();
  return hay.indexOf(q)>=0;
}
function bfFiltered(){ return BERUFE.filter(bfMatch); }

/* ---------- الشاشة الرئيسية ---------- */
SCREENS.berufe = function(){
  const st = bfState();
  const savedN = Object.keys(st.saved).filter(k=>st.saved[k]).length;
  let h = pageHead('المهن والتدريب المهني','قاعدة مهن مبنية على دليل المهن المعترف بها الصادر عن المعهد الاتحادي للتدريب المهني (BIBB) وعلى أنظمة التدريب الرسمية. ابحث، قارن، احفظ، ثم اطبع ما يهمّك.','Ausbildungsberufe & Berufsbilder');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="statrow">'+
    '<div class="stat"><b>'+num(BF_TOTAL)+'</b><span>مهنة ومسار</span></div>'+
    '<div class="stat"><b>'+num(BF_FIELDS.length)+'</b><span>مجال مهني</span></div>'+
    '<div class="stat"><b>'+num(savedN)+'</b><span>محفوظة عندك</span></div>'+
  '</div>';

  h += '<div class="note info">'+ic('info',18)+'<div><b>ماذا تجد في كل بطاقة؟</b> طبيعة العمل، أهم المهام، مدة التدريب والجهة المختصة، الشروط، المهارات، أين تعمل بعدها، فرص التأهيل والتطور، المهن المشابهة، مصطلحات المهنة بالألمانية، وأسئلة مقابلة خاصة بها — مع روابط رسمية للبحث عن أماكن تدريب ووظائف ورواتب.<br><b>لا نكتب أرقام رواتب من عندنا.</b> الراتب يُفتح مباشرة من Entgeltatlas التابع لوكالة العمل ومن Lohnspiegel.</div></div>';

  /* البحث والفلاتر */
  h += '<div class="card pad-lg">'+
    '<div class="field"><label for="bfq">ابحث في المهن</label>'+
    '<input class="inp" id="bfq" value="'+esc(BFQ)+'" placeholder="اسم المهنة بالعربي أو الألماني، أو مهمة، أو مهارة… مثال: Lager أو تمريض أو CNC" oninput="bfSearch(this.value)"></div>'+
    '<div class="chiprow" style="margin-top:14px">'+
      '<button class="chip'+(BFCAT==='all'?' on':'')+'" onclick="bfCat(\'all\')">كل المجالات ('+BF_TOTAL+')</button>'+
      BF_FIELDS.map(f=>{ const n = BERUFE.filter(b=>b.f===f.id).length;
        return '<button class="chip'+(BFCAT===f.id?' on':'')+'" onclick="bfCat(\''+f.id+'\')">'+esc(f.ar)+' ('+n+')</button>'; }).join('')+
    '</div>'+
    '<div class="chiprow" style="margin-top:10px">'+
      '<span class="tiny muted" style="align-self:center; margin-inline-end:6px">مدة التدريب:</span>'+
      ['all|الكل','24|سنتان','36|ثلاث سنوات','42|ثلاث سنوات ونصف','other|أخرى / مسار تأهيل'].map(x=>{
        const p=x.split('|'); return '<button class="chip sm'+(BFDUR===p[0]?' on':'')+'" onclick="bfDurF(\''+p[0]+'\')">'+esc(p[1])+'</button>'; }).join('')+
      '<button class="chip sm'+(BFONLY?' on':'')+'" onclick="bfOnly()">'+ic('check',12)+' المحفوظة فقط</button>'+
    '</div>'+
  '</div>';

  /* أزرار المقارنة والتصدير */
  h += '<div class="card pad">'+
    '<div class="row" style="flex-wrap:wrap">'+
      '<button class="btn soft sm" onclick="bfPrintList()">'+ic('download',15)+'اطبع القائمة الظاهرة</button>'+
      '<button class="btn soft sm" onclick="bfDocxList()">نزّل القائمة كـWord</button>'+
      (savedN? '<button class="btn soft sm" onclick="bfPrintSaved()">اطبع المحفوظة ('+savedN+')</button>':'')+
      (st.cmp.length? '<button class="btn sm" onclick="go(\'berufeCmp\')">'+ic('grid',15)+'افتح المقارنة ('+st.cmp.length+')</button>':'')+
    '</div>'+
    '<p class="tiny muted" style="margin-top:8px">كل ملف تنزّله يحمل اسم '+esc(BRAND.name)+' وحقوق النشر وإخلاء المسؤولية والمصادر وتاريخ الإنشاء.</p>'+
  '</div>';

  h += '<div id="bfResults">'+bfListHtml()+'</div>';
  h += '</div>';
  return h;
};

function bfListHtml(){
  const list = bfFiltered(), st = bfState();
  if(!list.length) return '<div class="empty">'+ic('search',28)+'<h3>لا توجد نتيجة</h3><p class="small muted">جرّب كلمة أقصر، أو بالألمانية، أو أزل الفلاتر.</p><button class="btn soft sm" style="margin-top:12px" onclick="bfReset()">أعد ضبط الفلاتر</button></div>';
  let h = '<p class="small muted" style="margin:2px 0 12px">'+num(list.length)+' مهنة</p><div class="grid c2">';
  h += list.map(b=>{
    const on = !!st.saved[b.id], inC = st.cmp.indexOf(b.id)>=0;
    return '<div class="entity bfcard'+(on?' saved':'')+'">'+
      '<div class="body">'+
        '<div class="bftop"><span class="tag">'+esc(bfField(b.f).ar)+'</span>'+
          '<span class="tag alt">'+esc(bfDurShort(b))+'</span>'+
          (b.z?'<span class="tag ghost">'+esc(b.z)+'</span>':'')+'</div>'+
        '<h3 style="margin-top:8px">'+esc(b.ar)+'</h3>'+
        '<p class="de bfde">'+esc(b.de)+'</p>'+
        '<p class="small muted bfw">'+esc(b.w.length>170? b.w.slice(0,170)+'…' : b.w)+'</p>'+
        '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+
          '<button class="btn sm" onclick="go(\'beruf\',\''+b.id+'\')">افتح البطاقة</button>'+
          '<button class="btn ghost sm'+(on?' on':'')+'" onclick="bfSave(\''+b.id+'\',this)" title="احفظ">'+ic('check',14)+(on?' محفوظة':' احفظ')+'</button>'+
          '<button class="btn ghost sm'+(inC?' on':'')+'" onclick="bfCmp(\''+b.id+'\')" title="أضف للمقارنة">'+ic('grid',14)+(inC?' في المقارنة':' قارن')+'</button>'+
        '</div>'+
      '</div>'+
    '</div>';
  }).join('');
  h += '</div>';
  return h;
}

function bfRefresh(){ const el=document.getElementById('bfResults'); if(el) el.innerHTML = bfListHtml(); else rerender(); }
function bfSearch(v){ BFQ = v; bfRefresh(); }
function bfCat(id){ BFCAT = id; rerender(); }
function bfDurF(v){ BFDUR = v; rerender(); }
function bfOnly(){ BFONLY = !BFONLY; rerender(); }
function bfReset(){ BFQ=''; BFCAT='all'; BFDUR='all'; BFONLY=false; rerender(); }
function bfSave(id, el){
  const st = bfState(); st.saved[id] = !st.saved[id]; save();
  if(el){ el.classList.toggle('on', !!st.saved[id]); el.innerHTML = ic('check',14) + (st.saved[id]?' محفوظة':' احفظ');
    const c = el.closest('.bfcard'); if(c) c.classList.toggle('saved', !!st.saved[id]); }
  toast(st.saved[id]?'حُفظت المهنة':'أُزيلت من المحفوظات');
}
function bfCmp(id){
  const st = bfState(), i = st.cmp.indexOf(id);
  if(i>=0) st.cmp.splice(i,1);
  else { if(st.cmp.length>=4){ toast('الحد الأقصى للمقارنة أربع مهن — أزل واحدة أولًا'); return; } st.cmp.push(id); }
  save(); rerender(); toast(i>=0?'أُزيلت من المقارنة':'أُضيفت إلى المقارنة ('+st.cmp.length+')');
}

/* ---------- بطاقة المهنة ---------- */
SCREENS.beruf = function(id){
  const b = bfById(id);
  if(!b) return pageHead('المهنة غير موجودة','عد إلى قائمة المهن.')+'<div class="wrap"><button class="btn" onclick="go(\'berufe\')">كل المهن</button></div>';
  const st = bfState(), on = !!st.saved[b.id], inC = st.cmp.indexOf(b.id)>=0, L = bfLinks(b);
  let h = pageHead(esc(b.ar), esc(b.w), esc(b.de));
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="row" style="flex-wrap:wrap">'+
    '<button class="btn'+(on?'':' soft')+' sm" onclick="bfSave(\''+b.id+'\',this)">'+ic('check',15)+(on?' محفوظة':' احفظ هذه المهنة')+'</button>'+
    '<button class="btn'+(inC?'':' soft')+' sm" onclick="bfCmp(\''+b.id+'\')">'+ic('grid',15)+(inC?' في المقارنة':' أضف للمقارنة')+'</button>'+
    '<button class="btn soft sm" onclick="bfPrintOne(\''+b.id+'\')">'+ic('download',15)+'اطبع كـPDF</button>'+
    '<button class="btn soft sm" onclick="bfDocxOne(\''+b.id+'\')">نزّل كـWord</button>'+
  '</div>';

  /* الحقائق الأساسية */
  h += '<div class="card pad-lg"><h3 style="margin-bottom:12px">الحقائق الأساسية</h3>'+
    '<table class="dtable"><tbody>'+
      '<tr><td>المجال</td><td>'+esc(bfField(b.f).ar)+' — '+de(bfField(b.f).de)+'</td></tr>'+
      '<tr><td>الاسم الرسمي</td><td>'+de(b.de)+'</td></tr>'+
      '<tr><td>مدة التدريب</td><td>'+esc(bfDur(b))+'</td></tr>'+
      '<tr><td>الجهة المختصة</td><td>'+esc(b.z||'—')+'</td></tr>'+
      (b.law?'<tr><td>الأساس القانوني</td><td>'+esc(b.law)+'</td></tr>':'')+
    '</tbody></table>'+
    (b.law?'':'<p class="tiny muted" style="margin-top:10px">المدة والجهة المختصة وفق نظام التدريب الرسمي (Ausbildungsordnung) ودليل BIBB 2026. تحقق دائمًا من غرفة IHK أو HWK في منطقتك قبل التقديم.</p>')+
  '</div>';

  h += '<div class="grid c2">';
  h += bfBox('ما طبيعة العمل؟','info', '<p class="small" style="line-height:1.95">'+esc(b.w)+'</p>');
  h += bfBox('أهم المهام — Aufgaben','list', '<ul class="ticks">'+b.t.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  h += bfBox('الشروط — Voraussetzungen','shield', '<p class="small" style="line-height:1.95">'+esc(b.v)+'</p>');
  h += bfBox('المهارات المطلوبة','bolt', '<ul class="ticks">'+b.s.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  h += bfBox('أين تعمل بعدها؟ — Arbeitgeber','map', '<ul class="ticks">'+b.e.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  h += bfBox('فرص التأهيل — Weiterbildung','cap', '<ul class="ticks">'+b.wb.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  h += bfBox('التطور الوظيفي','compass', '<ul class="ticks">'+b.c.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  h += '</div>';

  /* الراتب — بلا أرقام مخترعة */
  h += '<div class="card pad-lg"><h3>الراتب — Gehalt</h3>'+
    '<div class="note warn" style="margin-top:10px">'+ic('alert',18)+'<div>لا نكتب رقم راتب هنا. الرواتب تختلف حسب المدينة والشركة والاتفاقية الجماعية والخبرة، وأي رقم نكتبه اليوم سيصبح قديمًا. افتح المصادر الرسمية مباشرة:</div></div>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+
      extLink(L.ent,'Entgeltatlas — وكالة العمل')+
      extLink(L.lohn,'Lohnspiegel — معهد WSI', true)+
      '<button class="btn soft sm" onclick="copyText(\''+js(b.de.split('/')[0].trim())+'\',\'تم نسخ اسم المهنة — الصقه في خانة البحث\')">انسخ اسم المهنة</button>'+
      '<button class="btn soft sm" onclick="go(\'gehalt\',\''+b.id+'\')">افتح مقارنة الرواتب</button>'+
    '</div>'+
    srcTag('Bundesagentur für Arbeit — Entgeltatlas','https://web.arbeitsagentur.de/entgeltatlas/')+
  '</div>';

  /* البحث عن مكان تدريب أو وظيفة */
  h += '<div class="card pad-lg"><h3>ابحث عن مكان تدريب أو وظيفة في هذه المهنة</h3>'+
    '<p class="small muted" style="margin-top:6px">الروابط تفتح البحث الرسمي مع اسم المهنة'+(userOrt()?' ومدينتك ('+esc(userOrt())+')':'')+' جاهزًا.</p>'+
    '<div class="row" style="margin-top:12px; flex-wrap:wrap">'+
      extLink(L.aus,'أماكن Ausbildung — وكالة العمل')+
      extLink(L.job,'وظائف — وكالة العمل', true)+
      extLink('https://web.arbeitsagentur.de/berufenet/','BERUFENET — وصف المهنة الرسمي', true)+
      extLink('https://www.ihk.de/themen/ausbildung/ihk-lehrstellenboerse-5417308','بورصة تدريب IHK', true)+
      extLink('https://www.lehrstellen-radar.de/','Lehrstellenradar — الحِرَف', true)+
    '</div>'+
    '<p class="tiny muted" style="margin-top:10px">في BERUFENET اكتب اسم المهنة في خانة البحث — بحثهم لا يدعم رابطًا جاهزًا بفلتر، ولا نتظاهر بأنه يدعمه.</p>'+
  '</div>';

  /* المصطلحات */
  h += '<div class="card pad-lg"><h3>مصطلحات المهنة — Fachbegriffe</h3>'+
    '<p class="small muted" style="margin-top:6px">هذه الكلمات هي ما ستسمعه في المقابلة وفي أول يوم عمل. احفظها قبل التقديم.</p>'+
    '<div class="glist" style="margin-top:12px">'+
      b.voc.map(v=>'<div class="grow"><span class="de">'+esc(v[0])+'</span><span>'+esc(v[1])+'</span></div>').join('')+
    '</div>'+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="bfCopyVoc(\''+b.id+'\')">انسخ كل المصطلحات</button>'+
    '<button class="btn ghost sm" onclick="go(\'glossary\')">المعجم المهني الكامل</button></div>'+
  '</div>';

  /* أسئلة المقابلة */
  h += '<div class="card pad-lg"><h3>أسئلة مقابلة خاصة بهذه المهنة</h3>'+
    '<div class="stack" style="margin-top:12px">'+
      b.q.map(q=>'<div class="qrow"><span class="de">'+esc(q)+'</span></div>').join('')+
    '</div>'+
    '<div class="row" style="margin-top:12px"><button class="btn soft sm" onclick="go(\'ivbank\')">بنك أسئلة المقابلات الكامل</button>'+
    '<button class="btn ghost sm" onclick="bfCopyQ(\''+b.id+'\')">انسخ الأسئلة</button></div>'+
  '</div>';

  /* مهن مشابهة */
  if(b.sim && b.sim.length){
    h += '<div class="card pad-lg"><h3>مهن مشابهة</h3><div class="chiprow" style="margin-top:12px">'+
      b.sim.map(s=>{ const o=bfById(s); return o? '<button class="chip" onclick="go(\'beruf\',\''+o.id+'\')">'+esc(o.ar)+' — '+esc(o.de.split('/')[0])+'</button>' : ''; }).join('')+
    '</div></div>';
  }

  h += '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR)+'</div></div>';
  h += '</div>';
  return h;
};

function bfBox(title, icon, inner){
  return '<div class="card"><h3 style="margin-bottom:10px">'+ic(icon,16)+' '+esc(title)+'</h3>'+inner+'</div>';
}
function bfCopyVoc(id){ const b=bfById(id); copyText(b.voc.map(v=>v[0]+' = '+v[1]).join('\n'),'تم نسخ '+b.voc.length+' مصطلحًا'); }
function bfCopyQ(id){ const b=bfById(id); copyText(b.q.join('\n'),'تم نسخ الأسئلة'); }

/* ---------- المقارنة ---------- */
SCREENS.berufeCmp = function(){
  const st = bfState(), list = st.cmp.map(bfById).filter(Boolean);
  let h = pageHead('مقارنة المهن','ضع مهنتين إلى أربع جنبًا إلى جنب وقارن المدة والشروط والمهارات وفرص التطور.','Berufe vergleichen');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';
  if(!list.length){
    h += '<div class="empty">'+ic('grid',28)+'<h3>لم تختر مهنًا للمقارنة بعد</h3><p class="small muted">افتح قائمة المهن واضغط «قارن» على المهن التي تفكر فيها.</p>'+
      '<button class="btn" style="margin-top:14px" onclick="go(\'berufe\')">افتح قائمة المهن</button></div></div>';
    return h;
  }
  h += '<div class="row" style="flex-wrap:wrap">'+
    '<button class="btn soft sm" onclick="bfPrintCmp()">'+ic('download',15)+'اطبع المقارنة</button>'+
    '<button class="btn soft sm" onclick="bfDocxCmp()">نزّل كـWord</button>'+
    '<button class="btn ghost sm" onclick="bfCmpClear()">امسح المقارنة</button>'+
    '<button class="btn ghost sm" onclick="go(\'berufe\')">أضف مهنة أخرى</button>'+
  '</div>';
  const rows = [
    ['المجال', b=>bfField(b.f).ar],
    ['الاسم الألماني', b=>b.de],
    ['مدة التدريب', b=>bfDur(b)],
    ['الجهة المختصة', b=>b.z||'—'],
    ['طبيعة العمل', b=>b.w],
    ['أهم المهام', b=>b.t.slice(0,4).join(' · ')],
    ['الشروط', b=>b.v],
    ['المهارات', b=>b.s.join(' · ')],
    ['أين تعمل', b=>b.e.slice(0,4).join(' · ')],
    ['التأهيل الإضافي', b=>b.wb.slice(0,4).join(' · ')],
    ['التطور الوظيفي', b=>b.c.slice(0,3).join(' · ')]
  ];
  h += '<div class="tablewrap"><table class="cmp"><thead><tr><th>البند</th>'+
    list.map(b=>'<th><b>'+esc(b.ar)+'</b><br><span class="de tiny">'+esc(b.de)+'</span><br><button class="linkbtn tiny" onclick="bfCmp(\''+b.id+'\')">أزل</button></th>').join('')+
    '</tr></thead><tbody>'+
    rows.map(r=>'<tr><td class="k">'+esc(r[0])+'</td>'+list.map(b=>'<td>'+esc(r[1](b))+'</td>').join('')+'</tr>').join('')+
    '</tbody></table></div>';
  h += '<div class="row" style="flex-wrap:wrap; margin-top:6px">'+list.map(b=>'<button class="btn soft sm" onclick="go(\'beruf\',\''+b.id+'\')">افتح '+esc(b.ar)+'</button>').join('')+'</div>';
  h += '<div class="note info">'+ic('info',18)+'<div>'+esc(DISC_SHORT_AR)+'</div></div>';
  h += '</div>';
  return h;
};
function bfCmpClear(){ bfState().cmp = []; save(); rerender(); toast('مُسحت المقارنة'); }

/* ---------- الطباعة والتصدير ---------- */
function bfDocHtml(b, full){
  let h = '<section><h2>'+esc(b.ar)+'</h2><p class="de bfsub">'+esc(b.de)+'</p>'+
    '<table><tr><th>البند</th><th>المعلومة</th></tr>'+
    '<tr><td>المجال</td><td>'+esc(bfField(b.f).ar)+' / '+esc(bfField(b.f).de)+'</td></tr>'+
    '<tr><td>مدة التدريب</td><td>'+esc(bfDur(b))+'</td></tr>'+
    '<tr><td>الجهة المختصة</td><td>'+esc(b.z||'—')+'</td></tr>'+
    (b.law?'<tr><td>الأساس القانوني</td><td>'+esc(b.law)+'</td></tr>':'')+
    '</table>'+
    '<div class="box"><b>طبيعة العمل</b><div>'+esc(b.w)+'</div></div>';
  if(full){
    h += '<div class="box"><b>أهم المهام</b><ul>'+b.t.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>الشروط</b><div>'+esc(b.v)+'</div></div>'+
      '<div class="box"><b>المهارات المطلوبة</b><ul>'+b.s.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>أين تعمل بعدها</b><ul>'+b.e.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>فرص التأهيل</b><ul>'+b.wb.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>التطور الوظيفي</b><ul>'+b.c.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>مصطلحات المهنة</b><table>'+b.voc.map(v=>'<tr><td class="de">'+esc(v[0])+'</td><td>'+esc(v[1])+'</td></tr>').join('')+'</table></div>'+
      '<div class="box"><b>أسئلة مقابلة خاصة بهذه المهنة</b><ul>'+b.q.map(x=>'<li class="de">'+esc(x)+'</li>').join('')+'</ul></div>'+
      '<div class="box"><b>الراتب</b><div>لا يعرض هذا الملف أرقام رواتب. راجع Entgeltatlas التابع لوكالة العمل الاتحادية و Lohnspiegel التابع لمعهد WSI (الروابط في صفحة المصادر).</div></div>';
  }
  h += '</section>';
  return h;
}
function bfPrintOne(id){
  const b = bfById(id);
  printDoc({ title:b.ar+' — '+b.de, sub:'بطاقة مهنة كاملة', rows:[['المجال',bfField(b.f).ar],['المدة',bfDur(b)],['الجهة',b.z||'—']], body:bfDocHtml(b,true), sources:BF_SRC });
}
function bfPrintList(){
  const list = bfFiltered();
  if(!list.length){ toast('لا توجد نتائج للطباعة'); return; }
  const body = '<section><h2>القائمة</h2><table><tr><th>المهنة</th><th>Berufsbezeichnung</th><th>المجال</th><th>المدة</th><th>الجهة</th></tr>'+
    list.map(b=>'<tr><td>'+esc(b.ar)+'</td><td class="de">'+esc(b.de)+'</td><td>'+esc(bfField(b.f).ar)+'</td><td>'+esc(bfDurShort(b))+'</td><td>'+esc(b.z||'—')+'</td></tr>').join('')+
    '</table></section>' + list.map(b=>bfDocHtml(b,false)).join('');
  printDoc({ title:'المهن والتدريب المهني', sub:(BFCAT==='all'?'كل المجالات':bfField(BFCAT).ar)+(BFQ?' · بحث: '+BFQ:''), rows:[['عدد المهن',String(list.length)]], body:body, sources:BF_SRC });
}
function bfPrintSaved(){
  const st = bfState(), list = BERUFE.filter(b=>st.saved[b.id]);
  if(!list.length){ toast('لم تحفظ أي مهنة بعد'); return; }
  printDoc({ title:'المهن التي حفظتها', sub:'ملف شخصي للمراجعة والتحضير', rows:[['عدد المهن',String(list.length)]],
    body:list.map(b=>bfDocHtml(b,true)).join(''), sources:BF_SRC });
}
function bfPrintCmp(){
  const st = bfState(), list = st.cmp.map(bfById).filter(Boolean);
  if(!list.length){ toast('لا توجد مهن في المقارنة'); return; }
  const rows = [['المجال',b=>bfField(b.f).ar],['المدة',b=>bfDur(b)],['الجهة',b=>b.z||'—'],['طبيعة العمل',b=>b.w],
    ['الشروط',b=>b.v],['المهارات',b=>b.s.join(' · ')],['أين تعمل',b=>b.e.join(' · ')],['التأهيل',b=>b.wb.join(' · ')],['التطور',b=>b.c.join(' · ')]];
  const body = '<section><h2>جدول المقارنة</h2><table><tr><th>البند</th>'+list.map(b=>'<th>'+esc(b.ar)+'</th>').join('')+'</tr>'+
    rows.map(r=>'<tr><td>'+esc(r[0])+'</td>'+list.map(b=>'<td>'+esc(r[1](b))+'</td>').join('')+'</tr>').join('')+'</table></section>';
  printDoc({ title:'مقارنة المهن', sub:list.map(b=>b.ar).join(' · '), body:body, sources:BF_SRC });
}
function bfParas(b, full){
  const P = [];
  P.push(wp({ t:b.ar+' — '+b.de, b:true, sz:13, rule:true, before:160, after:70 }));
  P.push(wp({ t:'المجال: '+bfField(b.f).ar+'  ·  المدة: '+bfDur(b)+'  ·  الجهة: '+(b.z||'—'), sz:9.5, color:'444444', after:70 }));
  if(b.law) P.push(wp({ t:'الأساس القانوني: '+b.law, sz:9.5, color:'444444', after:70 }));
  P.push(wp({ t:'طبيعة العمل', b:true, sz:11, before:80, after:40 }));
  P.push(wp({ t:b.w, sz:10.5, after:60 }));
  if(!full) return P;
  const sec = (t, arr) => { P.push(wp({ t:t, b:true, sz:11, before:80, after:40 })); arr.forEach(x=>P.push(wp({ t:'•  '+x, sz:10.5, ind:true, after:20 }))); };
  sec('أهم المهام', b.t);
  P.push(wp({ t:'الشروط', b:true, sz:11, before:80, after:40 })); P.push(wp({ t:b.v, sz:10.5, after:60 }));
  sec('المهارات المطلوبة', b.s);
  sec('أين تعمل بعدها', b.e);
  sec('فرص التأهيل', b.wb);
  sec('التطور الوظيفي', b.c);
  sec('مصطلحات المهنة', b.voc.map(v=>v[0]+'  =  '+v[1]));
  sec('أسئلة مقابلة خاصة بهذه المهنة', b.q);
  return P;
}
async function bfDocxOne(id){
  const b = bfById(id);
  await saveDocx('Beruf_'+safeName(b.de.split('/')[0],'Beruf')+'.docx', b.ar+' — '+b.de, 'بطاقة مهنة كاملة', bfParas(b,true), BF_SRC, b.ar+' — '+b.de);
}
async function bfDocxList(){
  const list = bfFiltered();
  if(!list.length){ toast('لا توجد نتائج'); return; }
  let P = [];
  list.forEach(b=>{ P = P.concat(bfParas(b,false)); });
  await saveDocx('Berufe_Liste.docx', 'المهن والتدريب المهني', (BFCAT==='all'?'كل المجالات':bfField(BFCAT).ar)+' — '+list.length+' مهنة', P, BF_SRC, 'Berufe');
}
async function bfDocxCmp(){
  const st = bfState(), list = st.cmp.map(bfById).filter(Boolean);
  if(!list.length){ toast('لا توجد مهن في المقارنة'); return; }
  let P = [];
  list.forEach(b=>{ P = P.concat(bfParas(b,true)); });
  await saveDocx('Berufe_Vergleich.docx', 'مقارنة المهن', list.map(b=>b.ar).join(' · '), P, BF_SRC, 'Vergleich');
}
