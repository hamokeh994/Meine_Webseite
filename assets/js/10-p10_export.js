/* ===== p10_export.js ===== */
/* ================= تصدير الملفات: Word (.docx) و PDF عبر الطباعة ================= */
let CRCT=null;
function crc32(u8){
  if(!CRCT){ CRCT=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c = c&1 ? 0xEDB88320 ^ (c>>>1) : c>>>1; CRCT[n]=c>>>0; } }
  let c=0xFFFFFFFF;
  for(let i=0;i<u8.length;i++) c = CRCT[(c ^ u8[i]) & 0xFF] ^ (c>>>8);
  return (c ^ 0xFFFFFFFF)>>>0;
}
function utf8(s){ return new TextEncoder().encode(s); }
/* حزمة ZIP بلا ضغط — كافية تمامًا لملف Word ويقرأها Word و Google Docs و LibreOffice */
function zipStore(files){
  const parts=[], central=[]; let offset=0;
  files.forEach(f=>{
    const name=utf8(f.name), crc=crc32(f.bytes), size=f.bytes.length;
    const lh=new Uint8Array(30+name.length), dv=new DataView(lh.buffer);
    dv.setUint32(0,0x04034b50,true); dv.setUint16(4,20,true); dv.setUint16(6,0x0800,true);
    dv.setUint16(8,0,true); dv.setUint16(10,0,true); dv.setUint16(12,0x21,true);
    dv.setUint32(14,crc,true); dv.setUint32(18,size,true); dv.setUint32(22,size,true);
    dv.setUint16(26,name.length,true); dv.setUint16(28,0,true);
    lh.set(name,30);
    parts.push(lh, f.bytes);
    const ch=new Uint8Array(46+name.length), cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true);
    cv.setUint16(8,0x0800,true); cv.setUint16(10,0,true); cv.setUint16(12,0,true); cv.setUint16(14,0x21,true);
    cv.setUint32(16,crc,true); cv.setUint32(20,size,true); cv.setUint32(24,size,true);
    cv.setUint16(28,name.length,true); cv.setUint16(30,0,true); cv.setUint16(32,0,true);
    cv.setUint16(34,0,true); cv.setUint16(36,0,true); cv.setUint32(38,0,true);
    cv.setUint32(42,offset,true); ch.set(name,46);
    central.push(ch);
    offset += lh.length + size;
  });
  const cdSize=central.reduce((n,c)=>n+c.length,0);
  const eocd=new Uint8Array(22), ev=new DataView(eocd.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(8,files.length,true); ev.setUint16(10,files.length,true);
  ev.setUint32(12,cdSize,true); ev.setUint32(16,offset,true);
  const total=offset+cdSize+22, out=new Uint8Array(total); let p=0;
  parts.forEach(b=>{ out.set(b,p); p+=b.length; });
  central.forEach(b=>{ out.set(b,p); p+=b.length; });
  out.set(eocd,p);
  return out;
}
function xesc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* فقرة Word: {t نص, b عريض, sz حجم بالنقاط, up أحرف كبيرة, rule خط سفلي, after مسافة بعدها, ind تعليق نقطي} */
function wp(o){
  const sz=Math.round((o.sz||11)*2);
  const pPr='<w:pPr>'+
    (o.rule?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="B0B8C0"/></w:pBdr>':'')+
    '<w:spacing w:before="'+(o.before||0)+'" w:after="'+(o.after==null?60:o.after)+'" w:line="264" w:lineRule="auto"/>'+
    (o.tab?'<w:tabs><w:tab w:val="left" w:pos="'+o.tab+'"/></w:tabs><w:ind w:left="'+o.tab+'" w:hanging="'+o.tab+'"/>':(o.ind?'<w:ind w:left="284" w:hanging="142"/>':''))+
    (o.center?'<w:jc w:val="center"/>':'<w:jc w:val="left"/>')+'</w:pPr>';
  const rPr='<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/>'+
    (o.b?'<w:b/>':'')+(o.color?'<w:color w:val="'+o.color+'"/>':'')+(o.caps?'<w:caps/>':'')+'</w:rPr>';
  const txt = String(o.t||'').split('\t').map(xesc).join('</w:t><w:tab/><w:t xml:space="preserve">');
  return '<w:p>'+pPr+'<w:r>'+rPr+'<w:t xml:space="preserve">'+txt+'</w:t></w:r></w:p>';
}
function docxBlob(paras){
  const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+
    paras.join('')+
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>'+
    '</w:body></w:document>';
  const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
  const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  const bytes=zipStore([
    {name:'[Content_Types].xml', bytes:utf8(ct)},
    {name:'_rels/.rels', bytes:utf8(rels)},
    {name:'word/document.xml', bytes:utf8(doc)}
  ]);
  return new Blob([bytes], {type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}

/* حفظ الملف: داخل claude.ai عبر قدرة التنزيل، وفي الملف المحلي عبر تنزيل المتصفح العادي */
async function saveFile(filename, data, fallbackText){
  try{
    if(window.claude && typeof window.claude.use==='function'){
      const dl = await window.claude.use('downloads');
      if(dl){
        try{ await dl.save({ filename, data }); toast('تم حفظ الملف: '+filename); return true; }
        catch(err){
          const c = err && err.code;
          if(c==='declined'){ toast('أُلغي الحفظ'); return false; }
          if(c==='rate_limited'){ toast('انتظر لحظة ثم أعد المحاولة'); return false; }
          if((c==='extension_not_enabled' || c==='rejected_extension') && fallbackText!=null){
            try{
              await dl.save({ filename: filename.replace(/\.[^.]+$/,'')+'.txt', data: fallbackText });
              toast('صيغة Word غير مفعّلة هنا — حُفظ الملف كنص، افتحه في Word واحفظه كـ.docx');
              return true;
            }catch(e2){ if(e2 && e2.code==='declined'){ toast('أُلغي الحفظ'); return false; } }
          }
          if(c==='too_large'){ toast('الملف كبير جدًا'); return false; }
        }
      }
    }
  }catch(e){}
  try{
    const blob = data instanceof Blob ? data : new Blob([data], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href=url; a.download=filename; a.style.display='none';
    document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 1500);
    toast('جارٍ التنزيل: '+filename);
    return true;
  }catch(e){}
  toast('تعذّر التنزيل في هذا العرض — استخدم «انسخ النص»');
  return false;
}
function safeName(s, fallback){
  const t=(s||'').trim().replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,'_');
  return t? t : (fallback||'Datei');
}

/* طباعة قسم واحد فقط (ومنها «حفظ كـPDF»)
   كل مستند معلوماتي يحصل تلقائيًا على العلامة المائية و Footer حقوق النشر.
   opts.plain=true يوقف ذلك — تُستخدم فقط للسيرة الذاتية ورسالة التقديم،
   لأنهما مستندان شخصيان يُرسلان لصاحب العمل. */
function printBlock(html, opts){
  opts = opts || {};
  let a=document.getElementById('printArea');
  if(!a){ a=document.createElement('div'); a.id='printArea'; document.body.appendChild(a); }
  if(!opts.plain && typeof wmLayer==='function' && html.indexOf('class="wm"')<0){
    html = '<div class="brandwrap">'+wmLayer()+docFooter()+html+'</div>';
  }
  a.innerHTML=html;
  a.classList.toggle('plaindoc', !!opts.plain);
  document.body.classList.add('printing');
  const done=()=>{ document.body.classList.remove('printing'); a.innerHTML=''; window.removeEventListener('afterprint',done); };
  window.addEventListener('afterprint',done);
  try{ window.print(); }
  catch(e){ done(); toast('نافذة الطباعة غير متاحة هنا — نزّل ملف Word بدلًا منها'); return; }
  setTimeout(done, 60000);
}

/* ---------- بناء مستند الـCV ---------- */
function cvParas(){
  const b=B(), tpl=cvTpl(), P=[];
  const kl = tpl==='klassisch', acc = tpl==='modern' ? '12355B' : '';
  const big = tpl==='pro' ? 22 : tpl==='modern' ? 22 : tpl==='min' ? 17 : 18;
  P.push(wp({ t:b.name||'', b:true, sz:big, after:40, center:kl, color:acc }));
  if(b.title) P.push(wp({ t:b.title, sz:12, color:'444444', after:60, center:kl }));
  const contact=[b.addr,b.phone,b.email,cvBirth(b.birth)].filter(Boolean).join('  ·  ');
  if(contact) P.push(wp({ t:contact, sz:10, color:'444444', after:tpl==='min'?100:180, rule:true, center:kl }));
  const sec = t => P.push(wp({ t, b:true, sz:tpl==='min'?11:12, caps:true, before:tpl==='min'?140:180, after:60, rule:true, color:acc }));
  /* Klassisch: التاريخ ثم Tab ثم التفاصيل (عمود تاريخ يسار) — نص متسلسل يقرؤه الـATS */
  const head = (dates, label) => kl
    ? wp({ t:dates+'\t'+label, b:true, sz:11, after:0, tab:2000 })
    : wp({ t:(dates?dates+'   ':'')+label, b:true, sz:11, after:0, color:acc });
  const sub = line => kl ? wp({ t:'\t'+line, sz:10.5, color:'444444', after:30, tab:2000 }) : wp({ t:line, sz:10.5, color:'444444', after:30 });
  const bul = x => kl ? wp({ t:'\t•  '+x, sz:10.5, after:20, tab:2000 }) : wp({ t:'•  '+x, sz:10.5, ind:true, after:20 });
  if(b.summary){ sec('Profil'); P.push(wp({ t:b.summary, sz:10.5, after:40 })); }
  const ex=b.exp.filter(e=>e.role||e.comp);
  if(ex.length){ sec('Berufserfahrung');
    ex.forEach(e=>{
      P.push(head(cvRange(e.from,e.to), e.role||''));
      const line=[e.comp,e.city].filter(Boolean).join(', ');
      if(line) P.push(sub(line));
      (e.b||'').split(/\n/).map(x=>x.trim()).filter(Boolean).forEach(x=> P.push(bul(x)));
    });
  }
  const ed=b.edu.filter(e=>e.deg||e.school);
  if(ed.length){ sec('Ausbildung');
    ed.forEach(e=>{
      P.push(head(cvRange(e.from,e.to), e.deg||''));
      const line=[e.school,e.city].filter(Boolean).join(', ');
      if(line) P.push(sub(line));
    });
  }
  if(b.skills){ sec('Kenntnisse'); b.skills.split(',').map(s=>s.trim()).filter(Boolean).forEach(s=>P.push(wp({ t:'•  '+s, sz:10.5, ind:true, after:20 }))); }
  if(b.langs){ sec('Sprachen'); b.langs.split(/\n/).map(s=>s.trim()).filter(Boolean).forEach(s=>P.push(wp({ t:'•  '+s, sz:10.5, ind:true, after:20 }))); }
  if(b.lic){ sec('Weitere Angaben'); P.push(wp({ t:'•  '+b.lic, sz:10.5, ind:true })); }
  return P;
}
async function downloadCvDocx(){
  const b=B();
  if(!b.name && !b.exp.some(e=>e.role||e.comp)){ toast('املأ بياناتك أولًا'); return; }
  await saveFile('Lebenslauf_'+safeName(b.name,'CV')+'.docx', docxBlob(cvParas()), cvText());
}
function printCv(){
  const el=document.getElementById('cvPreview');
  /* بلا علامة مائية: هذا مستندك الشخصي الذي يذهب إلى صاحب العمل */
  printBlock(el? el.innerHTML : '<pre>'+esc(cvText())+'</pre>', {plain:true});
}

/* ---------- بناء مستند رسالة التقديم ---------- */
function letterParas(){
  const lines=anschreiben().split(/\n/);
  return lines.map(l=>{
    if(!l.trim()) return wp({ t:'', sz:11, after:80 });
    const isSubject=/^Bewerbung als /.test(l);
    return wp({ t:l, sz:11, b:isSubject, after:isSubject?120:40 });
  });
}
async function downloadLetterDocx(){
  const b=BW();
  if(!b.position && !b.firma){ toast('املأ بيانات الوظيفة أولًا'); return; }
  await saveFile('Anschreiben_'+safeName(b.firma||b.position,'Bewerbung')+'.docx', docxBlob(letterParas()), anschreiben());
}
function printLetter(){
  printBlock('<div class="cvpaper" style="white-space:pre-wrap">'+esc(anschreiben())+'</div>', {plain:true});
}

/* ---------- نسخ محفوظة مع كل طلب ---------- */
function snapSheet(i, kind){
  const a=S.apps[i]; if(!a) return;
  const txt = kind==='cv' ? a.cvSnap : a.letterSnap;
  if(!txt){ toast('لا توجد نسخة محفوظة'); return; }
  const title = kind==='cv' ? 'نسخة الـCV المرسلة' : 'نص الرسالة المرسلة';
  openSheet('<h3>'+esc(title)+'</h3><p class="small muted" style="margin-top:4px">'+esc([a.pos,a.comp].filter(Boolean).join(' · '))+'</p>'+
    '<pre style="white-space:pre-wrap; direction:ltr; text-align:left; font-family:var(--font-lat); font-size:.82rem; line-height:1.7; background:var(--surface-3); border:1px solid var(--border); border-radius:12px; padding:14px; margin-top:12px; max-height:46vh; overflow:auto">'+esc(txt)+'</pre>'+
    '<div class="row" style="margin-top:14px"><button class="btn" onclick="dlSnap('+i+',\''+kind+'\')">نزّل كملف Word</button>'+
    '<button class="btn soft" onclick="copySnap('+i+',\''+kind+'\')">انسخ النص</button>'+
    '<button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
}
function copySnap(i,kind){ const a=S.apps[i]; copyText(kind==='cv'?a.cvSnap:a.letterSnap,'تم النسخ'); }
async function dlSnap(i,kind){
  const a=S.apps[i], txt=kind==='cv'?a.cvSnap:a.letterSnap;
  const paras=txt.split(/\n/).map(l=> wp({ t:l, sz:11, b:/^[A-ZÄÖÜ\s]{4,}$/.test(l.trim()), after:l.trim()?40:80 }));
  const base=(kind==='cv'?'Lebenslauf_':'Anschreiben_')+safeName(a.comp||a.pos,'Bewerbung');
  await saveFile(base+'.docx', docxBlob(paras), txt);
}
function attachSheet(kind){
  const txt = kind==='cv' ? cvText() : anschreiben();
  if(!S.apps.length){
    openSheet('<h3>لا توجد طلبات بعد</h3><p class="small muted" style="margin-top:8px">أضف الطلب أولًا من صفحة «طلباتي»، وستُحفظ معه نسخة '+(kind==='cv'?'الـCV':'الرسالة')+' تلقائيًا.</p>'+
      '<button class="btn block" style="margin-top:14px" onclick="closeSheet();go(\'tracker\');appForm()">أضف طلبًا الآن</button>'+
      '<button class="btn ghost block" style="margin-top:8px" onclick="closeSheet()">إغلاق</button>');
    return;
  }
  openSheet('<h3>احفظ '+(kind==='cv'?'نسخة الـCV':'نص الرسالة')+' مع طلب</h3>'+
    '<p class="small muted" style="margin-top:6px">اختر الطلب الذي أرسلت له هذه النسخة، لتعرف لاحقًا بماذا تقدّمت لكل شركة بالضبط.</p>'+
    '<div class="stack" style="margin-top:14px">'+S.apps.map((a,i)=>
      '<button class="tile" onclick="attachTo('+i+',\''+kind+'\')"><span class="ic">'+ic('list',17)+'</span><span><b>'+esc(a.pos||'—')+'</b><span class="sub">'+esc(a.comp||'')+'</span></span></button>').join('')+
    '</div><button class="btn ghost block" style="margin-top:12px" onclick="closeSheet()">إلغاء</button>');
}
function attachTo(i,kind){
  if(kind==='cv') S.apps[i].cvSnap=cvText(); else S.apps[i].letterSnap=anschreiben();
  save(); closeSheet(); toast('حُفظت النسخة مع الطلب');
}
