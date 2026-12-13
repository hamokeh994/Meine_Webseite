/* ===== p55 · CV Builder: 7 additional templates, optional photo, A4 preview, thumbnails =====
   The five original templates and the data model are untouched. The photo is kept in its own
   localStorage key (never inside the profile data, never synced). */

const CV_NEW = [
  ['atspro','ATS Professional','عمود واحد أبيض وأسود بلا رسومات — للتقديم الإلكتروني.', false],
  ['modpro','Modern Professional','كحلي أنيق، خط زمني للخبرات ومهارات كبطاقات — مكاتب ولوجستيك وإدارة.', true],
  ['tabular','Tabellarisch (ألماني)','السيرة الألمانية الجدولية التقليدية مع مكان للصورة وتوقيع.', true],
  ['exec','Executive','رأس داكن وخط فاخر، يبرز المسؤوليات والكفاءات — للقيادة والخبرة الطويلة.', true],
  ['sidebar','Modern Sidebar','عمودان: شريط جانبي ملوّن للتواصل والمهارات واللغات.', true],
  ['elegant','Minimal Elegant','مساحات بيضاء واسعة وخطوط رفيعة — فخامة بلا زخرفة.', false],
  ['euro','Europa-Stil','تنسيق أوروبي منظّم (مستوحى، وليس وثيقة Europass الرسمية).', true]
];
CV_NEW.forEach(t=>{ if(!CV_TPLS.some(x=>x[0]===t[0])) CV_TPLS.push([t[0],t[1],t[2]]); });
const CV_IS_NEW = id => CV_NEW.some(t=>t[0]===id);
const CV_HAS_PHOTO = id => CV_NEW.some(t=>t[0]===id && t[3]);

/* ---------- photo ---------- */
const CVP_KEY = 'kn_cv_photo';
function cvPhotoGet(){ try{ return JSON.parse(localStorage.getItem(CVP_KEY)) || null; }catch(e){ return null; } }
function cvPhotoSet(v){
  try{ if(v) localStorage.setItem(CVP_KEY, JSON.stringify(v)); else localStorage.removeItem(CVP_KEY); return true; }
  catch(e){ toast('تعذّر حفظ الصورة (المساحة ممتلئة) — جرّب صورة أصغر'); return false; }
}
function cvPhotoPick(input){
  const f = input.files && input.files[0]; input.value = '';
  if(!f) return;
  if(!/^image\/(jpeg|png)$/.test(f.type)){ toast('الصيغ المسموحة: JPG أو PNG'); return; }
  if(f.size > 15*1024*1024){ toast('الصورة كبيرة جدًا (الحد 15 ميغابايت)'); return; }
  const rd = new FileReader();
  rd.onerror = ()=>toast('تعذّر قراءة الملف');
  rd.onload = ()=>{
    const img = new Image();
    img.onerror = ()=>toast('الملف ليس صورة صالحة');
    img.onload = ()=>{
      const max = 1200, k = Math.min(1, max/Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(img,0,0,c.width,c.height);
      if(cvPhotoSet({ src:c.toDataURL('image/jpeg', .92), y:(cvPhotoGet()||{}).y || 25 })){ rerender(); toast('أُضيفت الصورة'); }
    };
    img.src = rd.result;
  };
  rd.readAsDataURL(f);
}
function cvPhotoRemove(){ cvPhotoSet(null); rerender(); toast('أُزيلت الصورة'); }
function cvPhotoPos(v){ const p = cvPhotoGet(); if(!p) return; p.y = +v; cvPhotoSet(p);
  document.querySelectorAll('.cvph-live img, .cv-photo-thumb').forEach(i=>i.style.objectPosition='50% '+p.y+'%'); renderCvPreview(); }
function cvPhotoCard(){
  const p = cvPhotoGet(), support = CV_HAS_PHOTO(cvTpl());
  return '<div class="card pad-lg stack" id="cvPhotoCard"><h3>صورة شخصية <span class="small muted">(اختياري)</span></h3>'+
    '<p class="small muted">لا يُشترط وضع صورة. تظهر فقط في القوالب المعلَّمة بـ«📷». تبقى على جهازك فقط.</p>'+
    '<div class="row" style="align-items:center; gap:16px; flex-wrap:wrap">'+
      (p ? '<img class="cv-photo-thumb" src="'+p.src+'" style="object-position:50% '+p.y+'%" alt="الصورة المرفوعة">' : '<span class="cv-photo-empty">'+ic('user',28)+'</span>')+
      '<label class="btn soft sm" for="cvPhotoInput">'+ic('plus',14)+' '+(p?'استبدل الصورة':'ارفع صورة (JPG / PNG)')+'</label>'+
      '<input type="file" id="cvPhotoInput" accept="image/jpeg,image/png" class="sr-only" onchange="cvPhotoPick(this)">'+
      (p? '<button class="btn ghost sm" onclick="cvPhotoRemove()">احذف الصورة</button>' : '')+
    '</div>'+
    (p? '<div class="field"><label for="cvPhotoY">موضع الصورة عموديًا (لإظهار الوجه بالمنتصف)</label><input type="range" id="cvPhotoY" min="0" max="100" value="'+p.y+'" oninput="cvPhotoPos(this.value)"></div>' : '')+
    (p && !support ? '<div class="note info">'+ic('info',16)+'<div>القالب المختار حاليًا لا يعرض الصورة. اختر قالبًا معلَّمًا بـ«📷».</div></div>' : '')+
  '</div>';
}

/* ---------- normalized data (nothing is invented) ---------- */
function cvData(b){
  const lines = s => String(s||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
  return {
    name:b.name||'', title:b.title||'', summary:b.summary||'', addr:b.addr||'', phone:b.phone||'', email:b.email||'', birth:cvBirth(b.birth), nat:b.nat||'', city:b.city||'', lic:b.lic||'',
    exp:(b.exp||[]).filter(e=>e.role||e.comp).map(e=>({ role:e.role||'', comp:e.comp||'', city:e.city||'', range:cvRange(e.from,e.to), bullets:lines(e.b) })),
    edu:(b.edu||[]).filter(e=>e.deg||e.school).map(e=>({ deg:e.deg||'', school:e.school||'', city:e.city||'', range:cvRange(e.from,e.to) })),
    skills:String(b.skills||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean), langs:lines(b.langs),
    it:String(b.it||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean),
    wb:(b.wb||[]).filter(w=>w.t||w.org).map(w=>({ t:w.t||'', org:w.org||'', range:cvRange(w.from,w.to) }))
  };
}
const E = s => esc(s);
const join = (a, sep) => a.filter(Boolean).map(E).join(sep);
const ul = a => a.length ? '<ul>'+a.map(x=>'<li>'+E(x)+'</li>').join('')+'</ul>' : '';
const sec = (title, inner, cls) => inner ? '<section class="'+(cls||'')+'"><h3>'+title+'</h3>'+inner+'</section>' : '';
const photoImg = (d, cls) => d.photo ? '<div class="'+cls+' cvph-live"><img src="'+d.photo.src+'" style="object-position:50% '+d.photo.y+'%" alt="Bewerbungsfoto"></div>' : '';
const contacts = d => [d.addr, d.phone, d.email];
const persData = d => [['Anschrift',d.addr],['Telefon',d.phone],['E-Mail',d.email],['Geburtsdatum',d.birth],['Staatsangehörigkeit',d.nat]].filter(r=>r[1]);

/* ---------- the 7 layouts ---------- */
const CV_LAYOUTS = {
  atspro(d){
    const item = (head, meta, bl) => '<div class="it"><div class="ith">'+head+'</div>'+(meta?'<div class="itm">'+meta+'</div>':'')+ul(bl||[])+'</div>';
    return '<header><h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+
      '<div class="ct">'+join(contacts(d).concat([d.birth?'Geburtsdatum: '+d.birth:'', d.nat?'Staatsangehörigkeit: '+d.nat:'']),' | ')+'</div></header>'+
      sec('Profil', d.summary?'<p>'+E(d.summary)+'</p>':'')+
      sec('Kenntnisse und Fähigkeiten', d.skills.length?'<p>'+join(d.skills,' • ')+'</p>':'')+
      sec('Berufserfahrung', d.exp.map(e=>item(E(e.role), join([e.range,e.comp,e.city],' | '), e.bullets)).join(''))+
      sec('Ausbildung und Studium', d.edu.map(e=>item(E(e.deg), join([e.range,e.school,e.city],' | '))).join(''))+
      sec('Weiterbildung und Zertifikate', d.wb.map(w=>item(E(w.t), join([w.range,w.org],' | '))).join(''))+
      sec('IT-Kenntnisse', d.it.length?'<p>'+join(d.it,' • ')+'</p>':'')+
      sec('Sprachkenntnisse', d.langs.length?ul(d.langs):'')+
      sec('Führerschein', d.lic?'<p>'+E(d.lic)+'</p>':'');
  },
  modpro(d){
    return '<header>'+photoImg(d,'mp-photo')+'<div class="mp-id"><h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+
        '<div class="ct">'+contacts(d).concat([d.birth?'* '+d.birth:'', d.nat]).filter(Boolean).map(x=>'<span>'+E(x)+'</span>').join('')+'</div></div></header>'+
      sec('Profil', d.summary?'<p>'+E(d.summary)+'</p>':'')+
      sec('Berufserfahrung', d.exp.length?'<div class="tl">'+d.exp.map(e=>'<div class="it"><div class="ith"><b>'+E(e.role)+'</b><span>'+E(e.range)+'</span></div><div class="itm">'+join([e.comp,e.city],' · ')+'</div>'+ul(e.bullets)+'</div>').join('')+'</div>':'')+
      sec('Ausbildung und Studium', d.edu.map(e=>'<div class="it"><div class="ith"><b>'+E(e.deg)+'</b><span>'+E(e.range)+'</span></div><div class="itm">'+join([e.school,e.city],' · ')+'</div></div>').join(''))+
      sec('Weiterbildung und Zertifikate', d.wb.map(w=>'<div class="it"><div class="ith"><b>'+E(w.t)+'</b><span>'+E(w.range)+'</span></div><div class="itm">'+E(w.org)+'</div></div>').join(''))+
      sec('Kenntnisse', d.skills.length?'<div class="pills">'+d.skills.map(x=>'<span>'+E(x)+'</span>').join('')+'</div>':'')+
      sec('IT-Kenntnisse', d.it.length?'<div class="pills">'+d.it.map(x=>'<span>'+E(x)+'</span>').join('')+'</div>':'')+
      sec('Sprachen', d.langs.length?'<div class="two">'+d.langs.map(x=>'<div>'+E(x)+'</div>').join('')+'</div>':'')+
      sec('Führerschein', d.lic?'<p>'+E(d.lic)+'</p>':'');
  },
  tabular(d){
    const row = (l, r) => '<div class="tr"><div class="tl">'+l+'</div><div class="tc">'+r+'</div></div>';
    const today = deDatum();
    return '<header><div><h1>Lebenslauf</h1><div class="role">'+E(d.name)+'</div>'+(d.title?'<div class="sub">'+E(d.title)+'</div>':'')+'</div>'+photoImg(d,'tb-photo')+'</header>'+
      sec('Persönliche Daten', persData(d).map(r=>row(E(r[0]), E(r[1]))).join(''))+
      sec('Profil', d.summary?row('', E(d.summary)):'')+
      sec('Berufserfahrung', d.exp.map(e=>row(E(e.range), '<b>'+E(e.role)+'</b><div>'+join([e.comp,e.city],', ')+'</div>'+ul(e.bullets))).join(''))+
      sec('Ausbildung und Studium', d.edu.map(e=>row(E(e.range), '<b>'+E(e.deg)+'</b><div>'+join([e.school,e.city],', ')+'</div>')).join(''))+
      sec('Weiterbildung und Zertifikate', d.wb.map(w=>row(E(w.range), '<b>'+E(w.t)+'</b>'+(w.org?'<div>'+E(w.org)+'</div>':''))).join(''))+
      sec('Kenntnisse und Fähigkeiten', d.skills.length?row('', join(d.skills,', ')):'')+
      sec('IT-Kenntnisse', d.it.length?row('', join(d.it,', ')):'')+
      sec('Sprachkenntnisse', d.langs.length?d.langs.map(x=>row('', E(x))).join(''):'')+
      sec('Führerschein', d.lic?row('', E(d.lic)):'')+
      '<footer><div>'+(d.city?E(d.city)+', ':'')+E(today)+'</div><div class="sign">Unterschrift</div></footer>';
  },
  exec(d){
    return '<header><div class="ex-id"><h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+
        '<div class="ct">'+contacts(d).concat([d.birth, d.nat]).filter(Boolean).map(x=>'<span>'+E(x)+'</span>').join('')+'</div></div>'+photoImg(d,'ex-photo')+'</header>'+
      sec('Profil', d.summary?'<p class="lead">'+E(d.summary)+'</p>':'')+
      sec('Kernkompetenzen', d.skills.length?'<div class="comp">'+d.skills.map(x=>'<div>'+E(x)+'</div>').join('')+'</div>':'')+
      sec('Berufliche Laufbahn', d.exp.map(e=>'<div class="it"><div class="ith"><h4>'+E(e.role)+'</h4><span>'+E(e.range)+'</span></div><div class="itm">'+join([e.comp,e.city],' — ')+'</div>'+ul(e.bullets)+'</div>').join(''))+
      sec('Ausbildung und Studium', d.edu.map(e=>'<div class="it"><div class="ith"><h4>'+E(e.deg)+'</h4><span>'+E(e.range)+'</span></div><div class="itm">'+join([e.school,e.city],' — ')+'</div></div>').join(''))+
      sec('Weiterbildung und Zertifikate', d.wb.map(w=>'<div class="it"><div class="ith"><h4>'+E(w.t)+'</h4><span>'+E(w.range)+'</span></div>'+(w.org?'<div class="itm">'+E(w.org)+'</div>':'')+'</div>').join(''))+
      sec('IT-Kenntnisse', d.it.length?'<div class="comp">'+d.it.map(x=>'<div>'+E(x)+'</div>').join('')+'</div>':'')+
      sec('Sprachen und weitere Angaben', (d.langs.length||d.lic)?'<p>'+join(d.langs.concat([d.lic]),'  ·  ')+'</p>':'');
  },
  sidebar(d){
    const side = photoImg(d,'sb-photo')+
      sec('Kontakt', persData(d).map(r=>'<div class="sb-kv"><small>'+E(r[0])+'</small><div>'+E(r[1])+'</div></div>').join(''))+
      sec('Kenntnisse', d.skills.length?ul(d.skills):'')+
      sec('IT-Kenntnisse', d.it.length?ul(d.it):'')+
      sec('Sprachen', d.langs.length?ul(d.langs):'')+
      sec('Führerschein', d.lic?'<p>'+E(d.lic)+'</p>':'');
    const main = '<h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+
      sec('Profil', d.summary?'<p>'+E(d.summary)+'</p>':'')+
      sec('Berufserfahrung', d.exp.map(e=>'<div class="it"><div class="range">'+E(e.range)+'</div><b>'+E(e.role)+'</b><div class="itm">'+join([e.comp,e.city],', ')+'</div>'+ul(e.bullets)+'</div>').join(''))+
      sec('Ausbildung und Studium', d.edu.map(e=>'<div class="it"><div class="range">'+E(e.range)+'</div><b>'+E(e.deg)+'</b><div class="itm">'+join([e.school,e.city],', ')+'</div></div>').join(''))+
      sec('Weiterbildung und Zertifikate', d.wb.map(w=>'<div class="it"><div class="range">'+E(w.range)+'</div><b>'+E(w.t)+'</b><div class="itm">'+E(w.org)+'</div></div>').join(''));
    /* table with repeating head/foot spacers gives every printed page a margin */
    return '<div class="sb-bg"></div><table class="sb-wrap"><colgroup><col class="c-side"><col></colgroup><thead><tr><td colspan="2"></td></tr></thead><tbody><tr><td class="sb-side">'+side+'</td><td class="sb-main">'+main+'</td></tr></tbody><tfoot><tr><td colspan="2"></td></tr></tfoot></table>';
  },
  elegant(d){
    const block = (label, inner) => inner ? '<section class="el"><h3>'+label+'</h3><div>'+inner+'</div></section>' : '';
    return '<header><h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+'<div class="ct">'+join(contacts(d).concat([d.birth, d.nat]),'   ·   ')+'</div></header>'+
      block('Profil', d.summary?'<p>'+E(d.summary)+'</p>':'')+
      block('Erfahrung', d.exp.map(e=>'<div class="it"><div class="ith"><span>'+E(e.role)+'</span><em>'+E(e.range)+'</em></div><div class="itm">'+join([e.comp,e.city],', ')+'</div>'+ul(e.bullets)+'</div>').join(''))+
      block('Bildung', d.edu.map(e=>'<div class="it"><div class="ith"><span>'+E(e.deg)+'</span><em>'+E(e.range)+'</em></div><div class="itm">'+join([e.school,e.city],', ')+'</div></div>').join(''))+
      block('Weiterbildung', d.wb.map(w=>'<div class="it"><div class="ith"><span>'+E(w.t)+'</span><em>'+E(w.range)+'</em></div><div class="itm">'+E(w.org)+'</div></div>').join(''))+
      block('Kenntnisse', d.skills.length?'<p>'+join(d.skills,'  ·  ')+'</p>':'')+
      block('IT', d.it.length?'<p>'+join(d.it,'  ·  ')+'</p>':'')+
      block('Sprachen', d.langs.length?'<p>'+join(d.langs,'  ·  ')+'</p>':'')+
      block('Weiteres', d.lic?'<p>'+E(d.lic)+'</p>':'');
  },
  euro(d){
    const row = (label, inner) => inner ? '<div class="eu"><div class="eul">'+label+'</div><div class="euc">'+inner+'</div></div>' : '';
    return '<header><div class="eu"><div class="eul">LEBENSLAUF</div><div class="euc"><h1>'+E(d.name)+'</h1>'+(d.title?'<div class="role">'+E(d.title)+'</div>':'')+'</div></div>'+photoImg(d,'eu-photo')+'</header>'+
      row('PERSÖNLICHE ANGABEN', persData(d).map(r=>'<div><span class="k">'+E(r[0])+':</span> '+E(r[1])+'</div>').join(''))+
      row('PROFIL', d.summary?'<p>'+E(d.summary)+'</p>':'')+
      row('BERUFSERFAHRUNG', d.exp.map(e=>'<div class="it"><div class="range">'+E(e.range)+'</div><b>'+E(e.role)+'</b><div>'+join([e.comp,e.city],', ')+'</div>'+ul(e.bullets)+'</div>').join(''))+
      row('AUSBILDUNG UND STUDIUM', d.edu.map(e=>'<div class="it"><div class="range">'+E(e.range)+'</div><b>'+E(e.deg)+'</b><div>'+join([e.school,e.city],', ')+'</div></div>').join(''))+
      row('WEITERBILDUNG UND ZERTIFIKATE', d.wb.map(w=>'<div class="it"><div class="range">'+E(w.range)+'</div><b>'+E(w.t)+'</b><div>'+E(w.org)+'</div></div>').join(''))+
      row('SPRACHKENNTNISSE', d.langs.length?ul(d.langs):'')+
      row('KENNTNISSE', d.skills.length?ul(d.skills):'')+
      row('IT-KENNTNISSE', d.it.length?ul(d.it):'')+
      row('FÜHRERSCHEIN', d.lic?'<p>'+E(d.lic)+'</p>':'');
  }
};
function cvSheetHtml(tpl, d){ return '<div class="cvsheet cv-'+tpl+'">'+CV_LAYOUTS[tpl](d)+'</div>'; }
function cvLive(){
  const b = B(), d = cvData(b);
  d.photo = CV_HAS_PHOTO(cvTpl()) ? cvPhotoGet() : null;
  if(!d.name) d.name = 'Vor- und Nachname';
  return d;
}
/* preview: original templates as before; new templates as a scaled A4 sheet */
function cvFit(){
  const el = document.getElementById('cvPreview'); if(!el) return;
  const fit = el.querySelector('.cvfit'), sheet = el.querySelector('.cvsheet'); if(!fit||!sheet) return;
  const k = Math.min(1, el.clientWidth / 794);
  sheet.style.transform = 'scale('+k+')';
  fit.style.height = Math.ceil(sheet.offsetHeight*k)+'px';
  fit.style.width = Math.ceil(794*k)+'px';
  const note = el.querySelector('.cvpages'); if(note){ const n = Math.max(1, Math.ceil((sheet.offsetHeight-4)/1123)); note.textContent = n>1 ? 'تقريبًا '+n+' صفحات A4' : 'صفحة A4 واحدة'; }
}
const _renderClassic = renderCvPreview;
renderCvPreview = function(){
  const el = document.getElementById('cvPreview'); if(!el) return;
  const t = cvTpl();
  if(!CV_IS_NEW(t)){ _renderClassic(); return; }
  el.innerHTML = '<div class="cvpages tiny muted"></div><div class="cvfit">'+cvSheetHtml(t, cvLive())+'</div>';
  cvFit(); el.querySelectorAll('img').forEach(i=>{ if(!i.complete) i.onload = cvFit; });
};
window.addEventListener('resize', cvFit);
/* print / PDF */
const _printClassic = printCv;
printCv = function(){
  const t = cvTpl();
  if(!CV_IS_NEW(t)){ _printClassic(); return; }
  printBlock(cvSheetHtml(t, cvLive()), {plain:true});
  const a = document.getElementById('printArea'); if(a) a.classList.add('cvdoc', 'cvdoc-'+t);
  const clear = ()=>{ if(a) a.classList.remove('cvdoc','cvdoc-'+t); window.removeEventListener('afterprint', clear); };
  window.addEventListener('afterprint', clear);
};

/* ---------- thumbnails (rendered from a fictional sample, only used to show the design) ---------- */
const CV_SAMPLE = { name:'Lina Beispiel', title:'Fachkraft für Lagerlogistik', summary:'Zuverlässige Fachkraft mit Erfahrung in Wareneingang und Kommissionierung.',
  addr:'Musterstr. 1, 20095 Hamburg', phone:'+49 000 000000', email:'lina@beispiel.de', birth:'01.01.1995', nat:'', city:'Hamburg', lic:'Führerschein Klasse B',
  exp:[{role:'Lagermitarbeiterin',comp:'Beispiel GmbH',city:'Hamburg',from:'03/2021',to:'heute',b:'Kommissionierung von Waren\nBedienung von Gabelstaplern\nPrüfung des Wareneingangs'},{role:'Aushilfe',comp:'Muster AG',city:'Bremen',from:'01/2019',to:'02/2021',b:'Verpackung von Waren'}],
  edu:[{deg:'Ausbildung Lagerlogistik',school:'Berufsschule Beispiel',city:'Hamburg',from:'2016',to:'2019'}], skills:'Staplerschein, Teamarbeit, Zuverlässigkeit', it:'SAP EWM, MS Excel, Scanner-Systeme', wb:[{t:'Staplerschein (Flurförderzeuge)',org:'Beispiel Akademie',from:'2020',to:''}], langs:'Deutsch – B2\nArabisch – Muttersprache' };
const CV_AVATAR = 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="240"><rect width="200" height="240" fill="#cfd8e6"/><circle cx="100" cy="92" r="44" fill="#8a99b3"/><path d="M24 240c0-58 34-92 76-92s76 34 76 92z" fill="#8a99b3"/></svg>');
function cvThumb(t){
  if(!CV_IS_NEW(t)) return cvClassicHtml(CV_SAMPLE, t);
  const d = cvData(CV_SAMPLE); d.photo = CV_HAS_PHOTO(t) ? { src:CV_AVATAR, y:30 } : null;
  return cvSheetHtml(t, d);
}
function cvGallery(){
  const card = t => { const on = cvTpl()===t[0];
    return '<button type="button" class="cvth'+(on?' on':'')+'" onclick="setTpl(\''+t[0]+'\')" aria-pressed="'+on+'" aria-label="'+esc(t[1])+'">'+
      '<span class="cvth-view"><span class="cvth-page'+(CV_IS_NEW(t[0])?'':' classic')+'">'+cvThumb(t[0])+'</span></span>'+
      '<b>'+esc(t[1])+(CV_HAS_PHOTO(t[0])?' <span title="يدعم الصورة">📷</span>':'')+'</b></button>'; };
  const desc = (CV_TPLS.find(t=>t[0]===cvTpl())||[])[2]||'';
  return '<div class="card pad-lg" id="cvTplCard"><h3 style="margin-bottom:4px">القالب</h3>'+
    '<p class="small muted">اختر الشكل الذي يناسبك. التبديل لا يغيّر معلوماتك. 📷 = يدعم الصورة (اختيارية). قوالب بلا 📷 مناسبة لأنظمة الفرز الآلي (ATS).</p>'+
    '<div class="cvth-group">القوالب الجديدة</div><div class="cvth-grid">'+CV_TPLS.filter(t=>CV_IS_NEW(t[0])).map(card).join('')+'</div>'+
    '<div class="cvth-group">القوالب الأصلية</div><div class="cvth-grid">'+CV_TPLS.filter(t=>!CV_IS_NEW(t[0])).map(card).join('')+'</div>'+
    '<p class="small" style="margin-top:12px"><b>'+esc((CV_TPLS.find(t=>t[0]===cvTpl())||[])[1]||'')+':</b> '+esc(desc)+'</p></div>';
}
/* ---------- integrate into the existing builder ---------- */
const _cvBuildUI = cvBuildUI;
cvBuildUI = function(){
  let h = _cvBuildUI.apply(this, arguments);
  const a = h.indexOf('<div class="card pad-lg"><h3 style="margin-bottom:4px">القالب</h3>');
  const b = h.indexOf('<div><div class="row" style="justify-content:space-between; margin-bottom:10px"><h3>المعاينة</h3></div>');
  if(a>0 && b>a) h = h.slice(0,a) + cvGallery() + h.slice(b);
  const p = h.indexOf('<div class="card pad-lg stack"><div class="row" style="justify-content:space-between"><h3>الخبرة المهنية');
  if(p>0) h = h.slice(0,p) + cvPhotoCard() + h.slice(p);
  return h;
};

/* ---------- Word export: accent / tabular behaviour for the new templates ---------- */
const _cvParas = cvParas;
cvParas = function(){
  const t = cvTpl();
  if(!CV_IS_NEW(t)) return _cvParas();
  const map = { tabular:'klassisch', modpro:'modern', exec:'modern', sidebar:'modern', euro:'klassisch', elegant:'ats', atspro:'ats' };
  const keep = S.cv.tpl; S.cv.tpl = map[t];
  try{ return _cvParas(); } finally{ S.cv.tpl = keep; }
};
