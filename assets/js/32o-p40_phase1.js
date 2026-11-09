/* ===== p40 · Phase 1 — profession terms/questions selection, Word tables + page numbers ===== */
/* Fixes: German/Arabic term rows (the old row reused the glossary 4-column grid -> overlapping letters),
   adds select-all / none / terms-only / questions-only, PDF + Word export of the selected items only. */

var BFSEL = {};
function bfSel(id){ return BFSEL[id] || (BFSEL[id] = { v:{}, q:{} }); }
function bfSelN(id, kind){ const s = bfSel(id)[kind]; return Object.keys(s).filter(k=>s[k]).length; }

function bfSelRows(b){
  const s = bfSel(b.id);
  const voc = b.voc.map((v,i)=>
    '<label class="vocrow'+(s.v[i]?' sel':'')+'">'+
      '<input type="checkbox" '+(s.v[i]?'checked ':'')+'onchange="bfSelTog(\''+b.id+'\',\'v\','+i+',this)" aria-label="'+esc(v[0])+'">'+
      '<span class="de">'+esc(v[0])+'</span><span class="ar">'+esc(v[1])+'</span></label>').join('');
  const qs = b.q.map((q,i)=>
    '<label class="vocrow q'+(s.q[i]?' sel':'')+'">'+
      '<input type="checkbox" '+(s.q[i]?'checked ':'')+'onchange="bfSelTog(\''+b.id+'\',\'q\','+i+',this)" aria-label="'+esc(q)+'">'+
      '<span class="no">'+(i+1)+'</span><span class="de">'+esc(q)+'</span></label>').join('');
  return { voc:voc, qs:qs };
}
function bfSelBlock(b){
  const r = bfSelRows(b);
  return '<div class="card pad-lg" id="bfSelBox">'+
    '<h3>مصطلحات وأسئلة المهنة — Fachbegriffe &amp; Fragen</h3>'+
    '<p class="small muted" style="margin-top:6px">هذه الكلمات والأسئلة هي ما ستسمعه في المقابلة وفي أول يوم عمل. ضع علامة ✓ على ما تريده، ثم اطبعه PDF أو نزّله Word. إن لم تحدد شيئًا فلن يُصدَّر شيء.</p>'+
    '<div class="selbar" style="margin-top:14px">'+
      '<button class="chip sm" onclick="bfSelAll(\''+b.id+'\',\'all\',true)">تحديد الكل</button>'+
      '<button class="chip sm" onclick="bfSelAll(\''+b.id+'\',\'all\',false)">إلغاء تحديد الكل</button>'+
      '<button class="chip sm" onclick="bfSelAll(\''+b.id+'\',\'v\',true)">كل المصطلحات</button>'+
      '<button class="chip sm" onclick="bfSelAll(\''+b.id+'\',\'q\',true)">كل الأسئلة</button>'+
      '<span class="cnt" id="bfSelCnt"></span>'+
    '</div>'+
    '<div class="selgrp"><h4>'+ic('book',16)+' المصطلحات — ألماني ⟷ عربي <span class="tag ghost">'+b.voc.length+'</span></h4>'+
      '<div class="stack" style="gap:8px" id="bfSelVoc">'+r.voc+'</div></div>'+
    '<div class="selgrp"><h4>'+ic('mic',16)+' أسئلة المقابلة <span class="tag ghost">'+b.q.length+'</span></h4>'+
      '<div class="stack" id="bfSelQ" style="gap:8px">'+r.qs+'</div></div>'+
    '<div class="row" style="margin-top:16px; flex-wrap:wrap">'+
      '<button class="btn sm" onclick="bfSelPrint(\''+b.id+'\')">'+ic('download',15)+' اطبع المختار (PDF)</button>'+
      '<button class="btn soft sm" onclick="bfSelDocx(\''+b.id+'\')">نزّل المختار كـWord</button>'+
      '<button class="btn ghost sm" onclick="bfSelCopy(\''+b.id+'\')">انسخ المختار</button>'+
      '<button class="btn ghost sm" onclick="go(\'glossary\')">المعجم المهني الكامل</button>'+
      '<button class="btn ghost sm" onclick="go(\'ivbank\')">بنك أسئلة المقابلات</button>'+
    '</div>'+
  '</div>' + (setTimeout(function(){ bfSelCnt(b.id); },0), '');
}
function bfSelCnt(id){
  const el = document.getElementById('bfSelCnt'); if(!el) return;
  el.textContent = 'المحدد: '+bfSelN(id,'v')+' مصطلح · '+bfSelN(id,'q')+' سؤال';
}
function bfSelTog(id, kind, i, el){
  bfSel(id)[kind][i] = !!el.checked;
  const row = el.closest('.vocrow'); if(row) row.classList.toggle('sel', !!el.checked);
  bfSelCnt(id);
}
function bfSelAll(id, kind, on){
  const b = bfById(id), s = bfSel(id);
  if(kind==='all' || kind==='v'){ s.v = {}; if(on) b.voc.forEach((_,i)=>s.v[i]=true); }
  if(kind==='all' || kind==='q'){ s.q = {}; if(on) b.q.forEach((_,i)=>s.q[i]=true); }
  const r = bfSelRows(b);
  document.getElementById('bfSelVoc').innerHTML = r.voc;
  document.getElementById('bfSelQ').innerHTML = r.qs;
  bfSelCnt(id);
}
function bfSelPick(id){
  const b = bfById(id), s = bfSel(id);
  return { b:b, voc:b.voc.filter((_,i)=>s.v[i]), qs:b.q.filter((_,i)=>s.q[i]) };
}
function bfSelHtml(p){
  let h = '<section><h2>'+esc(p.b.ar)+'</h2><p class="de bfsub">'+esc(p.b.de)+'</p>'+
    '<table><tr><th>المجال</th><td>'+esc(bfField(p.b.f).ar)+' / <span class="de">'+esc(bfField(p.b.f).de)+'</span></td></tr></table></section>';
  if(p.voc.length){
    h += '<section><h2>المصطلحات المهنية · Fachbegriffe</h2><table><thead><tr><th class="no">#</th><th class="de">Deutsch</th><th>العربية</th></tr></thead><tbody>'+
      p.voc.map((v,i)=>'<tr><td class="no">'+(i+1)+'</td><td class="de">'+esc(v[0])+'</td><td class="ar">'+esc(v[1])+'</td></tr>').join('')+'</tbody></table></section>';
  }
  if(p.qs.length){
    h += '<section><h2>أسئلة المقابلة · Fragen im Vorstellungsgespräch</h2><table><thead><tr><th class="no">#</th><th class="de">Frage</th></tr></thead><tbody>'+
      p.qs.map((q,i)=>'<tr><td class="no">'+(i+1)+'</td><td class="de">'+esc(q)+'</td></tr>').join('')+'</tbody></table></section>';
  }
  return h;
}
function bfSelCheck(id){
  const p = bfSelPick(id);
  if(!p.voc.length && !p.qs.length){ toast('لم تحدد أي مصطلح أو سؤال — ضع علامة ✓ أولًا أو اضغط «تحديد الكل»'); return null; }
  return p;
}
function bfSelPrint(id){
  const p = bfSelCheck(id); if(!p) return;
  printDoc({ cover:false, title:p.b.ar+' — '+p.b.de, sub:'مصطلحات وأسئلة مختارة · '+p.voc.length+' مصطلح · '+p.qs.length+' سؤال', body:bfSelHtml(p), sources:BF_SRC });
}
async function bfSelDocx(id){
  const p = bfSelCheck(id); if(!p) return;
  const P = [];
  P.push(wp({ t:p.b.ar+' — '+p.b.de, b:true, sz:13, rule:true, before:120, after:80 }));
  P.push(wp({ t:'المجال: '+bfField(p.b.f).ar, sz:9.5, color:'444444', after:120 }));
  if(p.voc.length){
    P.push(wp({ t:'Fachbegriffe · المصطلحات المهنية', b:true, sz:11.5, color:'0B2A5B', before:120, after:80 }));
    P.push(wtbl([[{t:'#',b:1},{t:'Deutsch',b:1},{t:'العربية',b:1,rtl:1}]].concat(
      p.voc.map((v,i)=>[{t:String(i+1)},{t:v[0],b:1},{t:v[1],rtl:1}])), [600,4400,4638], { header:true }));
    P.push(wp({ t:'', sz:6, after:60 }));
  }
  if(p.qs.length){
    P.push(wp({ t:'Fragen im Vorstellungsgespräch · أسئلة المقابلة', b:true, sz:11.5, color:'0B2A5B', before:160, after:80 }));
    P.push(wtbl([[{t:'#',b:1},{t:'Frage',b:1}]].concat(p.qs.map((q,i)=>[{t:String(i+1)},{t:q}])), [600,9038], { header:true }));
  }
  await saveDocx('Fachbegriffe_'+safeName(p.b.de.split('/')[0],'Beruf')+'.docx', p.b.ar+' — '+p.b.de, 'مصطلحات وأسئلة مختارة', P, BF_SRC, p.b.ar+' — '+p.b.de);
}
function bfSelCopy(id){
  const p = bfSelCheck(id); if(!p) return;
  const t = (p.voc.length? p.voc.map(v=>v[0]+' = '+v[1]).join('\n') : '') + (p.voc.length&&p.qs.length?'\n\n':'') + p.qs.join('\n');
  copyText(t,'تم نسخ '+(p.voc.length+p.qs.length)+' عنصرًا');
}

/* ---------- Word: real tables ---------- */
function wcell(c, w, hdr){
  const sz = 20, rtl = !!c.rtl;
  const pPr = '<w:pPr>'+(rtl?'<w:bidi/>':'')+'<w:spacing w:before="40" w:after="40" w:line="264" w:lineRule="auto"/>'+(rtl?'':'<w:jc w:val="left"/>')+'</w:pPr>';
  const rPr = '<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>'+(c.b?'<w:b/><w:bCs/>':'')+(hdr?'<w:color w:val="FFFFFF"/>':'')+
    '<w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/>'+(rtl?'<w:rtl/>':'')+'</w:rPr>';
  return '<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/>'+(hdr?'<w:shd w:val="clear" w:color="auto" w:fill="0B2A5B"/>':'')+'</w:tcPr>'+
    '<w:p>'+pPr+'<w:r>'+rPr+'<w:t xml:space="preserve">'+xesc(c.t)+'</w:t></w:r></w:p></w:tc>';
}
function wtbl(rows, widths, opt){
  opt = opt || {};
  const bd = ['top','left','bottom','right','insideH','insideV'].map(s=>'<w:'+s+' w:val="single" w:sz="4" w:space="0" w:color="B8C2D0"/>').join('');
  let x = '<w:tbl><w:tblPr><w:tblW w:w="'+widths.reduce((a,b)=>a+b,0)+'" w:type="dxa"/><w:tblBorders>'+bd+'</w:tblBorders><w:tblLayout w:type="fixed"/>'+
    '<w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+
    widths.map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>';
  rows.forEach((r,ri)=>{
    const hdr = opt.header && ri===0;
    x += '<w:tr><w:trPr><w:cantSplit/>'+(hdr?'<w:tblHeader/>':'')+'</w:trPr>'+r.map((c,ci)=>wcell(c, widths[ci], hdr)).join('')+'</w:tr>';
  });
  return x + '</w:tbl>';
}

/* ---------- Word: footer with page numbers (replaces docxBlob; same signature) ---------- */
function docxBlob(paras){
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<w:document '+NS+'><w:body>'+paras.join('')+
    '<w:sectPr><w:footerReference w:type="default" r:id="rId1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>'+
    '</w:body></w:document>';
  const run = (t)=>'<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:color w:val="666666"/><w:sz w:val="16"/></w:rPr>'+t+'</w:r>';
  const ftr='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr '+NS+'><w:p><w:pPr><w:jc w:val="center"/></w:pPr>'+
    run('<w:t xml:space="preserve">Karriere Navigator · Seite </w:t>')+run('<w:fldChar w:fldCharType="begin"/>')+run('<w:instrText xml:space="preserve"> PAGE </w:instrText>')+
    run('<w:fldChar w:fldCharType="separate"/>')+run('<w:t>1</w:t>')+run('<w:fldChar w:fldCharType="end"/>')+
    run('<w:t xml:space="preserve"> / </w:t>')+run('<w:fldChar w:fldCharType="begin"/>')+run('<w:instrText xml:space="preserve"> NUMPAGES </w:instrText>')+
    run('<w:fldChar w:fldCharType="separate"/>')+run('<w:t>1</w:t>')+run('<w:fldChar w:fldCharType="end"/>')+'</w:p></w:ftr>';
  const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'+
    '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>';
  const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  const drels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>';
  const bytes=zipStore([
    {name:'[Content_Types].xml', bytes:utf8(ct)},
    {name:'_rels/.rels', bytes:utf8(rels)},
    {name:'word/document.xml', bytes:utf8(doc)},
    {name:'word/footer1.xml', bytes:utf8(ftr)},
    {name:'word/_rels/document.xml.rels', bytes:utf8(drels)}
  ]);
  return new Blob([bytes], {type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
