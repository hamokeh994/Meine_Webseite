/* ===== p8a_read.js ===== */
/* ================= قراءة الملفات داخل المتصفح (بلا أي رفع إلى خادم) ================= */
async function inflateRaw(u8, format){
  if(typeof DecompressionStream === 'undefined') return null;
  try{
    const st = new Blob([u8]).stream().pipeThrough(new DecompressionStream(format||'deflate-raw'));
    return new Uint8Array(await new Response(st).arrayBuffer());
  }catch(e){ return null; }
}
function latin1(u8){ let s=''; const CH=8192; for(let i=0;i<u8.length;i+=CH){ s+=String.fromCharCode.apply(null,u8.subarray(i,i+CH)); } return s; }
/* فكّ الضغط في المتصفح صارم: بعض الملفات تترك بايتات زائدة بعد نهاية البيانات، فنقصّها ونعيد المحاولة */
async function inflateStream(chunk){
  let end=chunk.length;
  while(end>2 && (chunk[end-1]===10 || chunk[end-1]===13 || chunk[end-1]===32 || chunk[end-1]===0)) end--;
  let d = await inflateRaw(chunk.subarray(0,end),'deflate');
  if(!d) d = await inflateRaw(chunk,'deflate');
  if(!d) d = await inflateRaw(chunk.subarray(0,end),'deflate-raw');
  if(!d && chunk.length>2) d = await inflateRaw(chunk.subarray(2,end),'deflate-raw');
  return d;
}

/* ---------- DOCX ---------- */
async function docxText(buf){
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  let eocd = -1;
  for(let i=u8.length-22; i>=0 && i>u8.length-66000; i--){ if(dv.getUint32(i,true)===0x06054b50){ eocd=i; break; } }
  if(eocd<0) return null;
  const count = dv.getUint16(eocd+10,true); let off = dv.getUint32(eocd+16,true);
  for(let n=0;n<count;n++){
    if(dv.getUint32(off,true)!==0x02014b50) return null;
    const method=dv.getUint16(off+10,true), compSize=dv.getUint32(off+20,true);
    const nameLen=dv.getUint16(off+28,true), extraLen=dv.getUint16(off+30,true), cmtLen=dv.getUint16(off+32,true);
    const lho=dv.getUint32(off+42,true);
    const name=latin1(u8.subarray(off+46, off+46+nameLen));
    if(name==='word/document.xml'){
      const lNameLen=dv.getUint16(lho+26,true), lExtra=dv.getUint16(lho+28,true);
      const start=lho+30+lNameLen+lExtra;
      const raw=u8.subarray(start,start+compSize);
      const data = method===0 ? raw : await inflateRaw(raw,'deflate-raw');
      if(!data) return null;
      const xml=new TextDecoder('utf-8').decode(data);
      return xml.replace(/<w:tab[^>]*\/>/g,'  ').replace(/<w:br[^>]*\/>/g,'\n')
                .replace(/<\/w:p>/g,'\n').replace(/<[^>]+>/g,'')
                .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'")
                .replace(/\n{3,}/g,'\n\n').trim();
    }
    off += 46+nameLen+extraLen+cmtLen;
  }
  return null;
}

/* ---------- PDF ----------
   يدعم: النصوص المضغوطة وغير المضغوطة، السلاسل النصية والست عشرية،
   وخرائط ToUnicode للخطوط المضمّنة (وهي سبب «الرموز الغريبة» في كثير من ملفات PDF). */
function hexToCode(h){ return parseInt(h,16); }
function cmapFromText(t){
  const map = new Map();
  const uni = h => { let s=''; for(let i=0;i<h.length;i+=4){ const v=parseInt(h.substr(i,4),16); if(!isNaN(v)) s+=String.fromCharCode(v); } return s; };
  let m;
  const bfchar=/beginbfchar([\s\S]*?)endbfchar/g;
  while((m=bfchar.exec(t))){
    const pairs=/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g; let p;
    while((p=pairs.exec(m[1]))) map.set(hexToCode(p[1]), uni(p[2]));
  }
  const bfrange=/beginbfrange([\s\S]*?)endbfrange/g;
  while((m=bfrange.exec(t))){
    const body=m[1];
    const simple=/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g; let r;
    while((r=simple.exec(body))){
      const a=hexToCode(r[1]), b=hexToCode(r[2]); let base=parseInt(r[3].substr(0,4),16);
      for(let c=a;c<=b && c-a<3000;c++) map.set(c, String.fromCharCode(base + (c-a)));
    }
    const arr=/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*\[([\s\S]*?)\]/g;
    while((r=arr.exec(body))){
      const a=hexToCode(r[1]); const items=r[3].match(/<([0-9A-Fa-f]+)>/g)||[];
      items.forEach((it,i)=> map.set(a+i, uni(it.replace(/[<>]/g,''))));
    }
  }
  return map;
}
function unescPdf(t){
  return t.replace(/\\\r?\n/g,'')
          .replace(/\\([nrtbf])/g,(a,b)=>({n:'\n',r:'',t:' ',b:'',f:''}[b]))
          .replace(/\\([0-7]{1,3})/g,(a,o)=>String.fromCharCode(parseInt(o,8)))
          .replace(/\\(.)/g,'$1');
}
/* WinAnsi للأحرف الألمانية الشائعة عندما لا توجد خريطة ToUnicode */
const WINANSI = {0xE4:'ä',0xF6:'ö',0xFC:'ü',0xC4:'Ä',0xD6:'Ö',0xDC:'Ü',0xDF:'ß',0x92:'’',0x93:'“',0x94:'”',0x96:'–',0x97:'—',0xA7:'§',0x80:'€',0xB0:'°'};
function decodeStr(raw, font){
  if(font && font.map && font.map.size){
    let out='';
    if(font.two){
      for(let i=0;i+1<raw.length;i+=2){
        const c=(raw.charCodeAt(i)<<8)|raw.charCodeAt(i+1);
        out += font.map.has(c)? font.map.get(c) : '';
      }
    } else {
      for(let i=0;i<raw.length;i++){
        const c=raw.charCodeAt(i);
        out += font.map.has(c)? font.map.get(c) : (WINANSI[c]||String.fromCharCode(c));
      }
    }
    return out;
  }
  let out='';
  for(let i=0;i<raw.length;i++){ const c=raw.charCodeAt(i); out += WINANSI[c]||String.fromCharCode(c); }
  return out;
}
function pdfContentText(s, fonts, resMap){
  let out='', font=null;
  const re=/\/([A-Za-z0-9#+._-]+)\s+[\d.]+\s+Tf|\[((?:[^\][\\]|\\.)*)\]\s*TJ|\(((?:[^()\\]|\\.)*)\)\s*Tj|<([0-9A-Fa-f\s]*)>\s*Tj|'|"|T\*|\bTd\b|\bTD\b|\bET\b/g;
  let m;
  const hexRaw = h => { h=h.replace(/\s+/g,''); let r=''; for(let i=0;i+1<h.length;i+=2) r+=String.fromCharCode(parseInt(h.substr(i,2),16)); return r; };
  while((m=re.exec(s))){
    if(m[1]!==undefined){ const ref=resMap[m[1]]; font = (ref!==undefined && fonts[ref]) ? fonts[ref] : null; }
    else if(m[2]!==undefined){
      const inner=m[2]; const it=/\(((?:[^()\\]|\\.)*)\)|<([0-9A-Fa-f\s]*)>/g; let x;
      while((x=it.exec(inner))) out += decodeStr(x[1]!==undefined? unescPdf(x[1]) : hexRaw(x[2]), font);
      out += ' ';
    }
    else if(m[3]!==undefined){ out += decodeStr(unescPdf(m[3]), font)+' '; }
    else if(m[4]!==undefined){ out += decodeStr(hexRaw(m[4]), font)+' '; }
    else out += '\n';
  }
  return out;
}
async function pdfText(buf){
  const u8=new Uint8Array(buf), s=latin1(u8);
  /* 1) فهرسة الكائنات */
  const objs={};                      // رقم الكائن -> {dict, data(Uint8Array)|null}
  const objRe=/(\d+)\s+0\s+obj\b/g; let m;
  const starts=[];
  while((m=objRe.exec(s))) starts.push({ num:+m[1], at:m.index, hdrEnd:objRe.lastIndex });
  for(let i=0;i<starts.length;i++){
    const st=starts[i], next = i+1<starts.length ? starts[i+1].at : s.length;
    const seg = s.slice(st.hdrEnd, next);
    const sIdx = seg.indexOf('stream');
    const eObj = seg.indexOf('endobj');
    let dict = seg, data=null;
    if(sIdx>=0 && (eObj<0 || sIdx<eObj)){
      dict = seg.slice(0,sIdx);
      let dStart = st.hdrEnd + sIdx + 6;
      if(s[dStart]==='\r') dStart++;
      if(s[dStart]==='\n') dStart++;
      const eIdx = s.indexOf('endstream', dStart);
      if(eIdx>0) data = u8.subarray(dStart, eIdx);
    } else if(eObj>=0) dict = seg.slice(0,eObj);
    objs[st.num] = { dict, data };
  }
  const decoded={};
  async function bytesOf(num){
    if(decoded[num]!==undefined) return decoded[num];
    const o=objs[num]; if(!o || !o.data){ decoded[num]=null; return null; }
    let out = o.data;
    if(/FlateDecode/.test(o.dict)){ out = await inflateStream(o.data); }
    decoded[num] = out ? latin1(out) : null;
    return decoded[num];
  }
  /* 2) الخطوط وخرائط ToUnicode */
  const fonts={}, resMap={};
  for(const num in objs){
    const d=objs[num].dict;
    if(/\/Type\s*\/Font/.test(d)){
      const tu=/\/ToUnicode\s+(\d+)\s+0\s+R/.exec(d);
      const two=/\/Type0/.test(d) || /Identity-H/.test(d);
      let map=new Map();
      if(tu){ const cm=await bytesOf(+tu[1]); if(cm) map=cmapFromText(cm); }
      fonts[num]={ map, two };
    }
    const fr=/\/Font\s*<<([\s\S]*?)>>/.exec(d);
    if(fr){ const pr=/\/([A-Za-z0-9#+._-]+)\s+(\d+)\s+0\s+R/g; let p; while((p=pr.exec(fr[1]))) resMap[p[1]]=+p[2]; }
  }
  /* 3) استخراج النص من كل مجرى محتوى */
  let out='';
  for(const num in objs){
    if(!objs[num].data) continue;
    const t = await bytesOf(+num);
    if(!t || !/\)\s*Tj|\]\s*TJ|>\s*Tj/.test(t)) continue;
    out += pdfContentText(t, fonts, resMap)+'\n';
  }
  out = out.replace(/\u0000/g,'').replace(/[ \t]{2,}/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  const nonSpace = out.replace(/\s/g,'');
  const letters = (nonSpace.match(/[A-Za-zÄÖÜäöüß؀-ۿ]/g)||[]).length;
  const quality = nonSpace.length ? letters/nonSpace.length : 0;
  if(nonSpace.length < 60) return { text:null, why:'empty', partial:out };
  if(quality < .45) return { text:null, why:'encoding', partial:out };
  return { text:out, why:null };
}

async function readCvFile(file){
  const name=(file.name||'').toLowerCase();
  try{
    if(/\.(txt|md|csv|rtf)$/.test(name)){ const t=(await file.text()).trim(); return { text:t, how:'ملف نصي' }; }
    const buf=await file.arrayBuffer();
    if(/\.docx$/.test(name)){
      const t=await docxText(buf);
      return { text:t, how:'Word (DOCX)', hint: t?null:'الملف بصيغة DOCX لكن تعذّر استخراج النص منه. افتحه في Word ثم انسخ النص والصقه.' };
    }
    if(/\.pdf$/.test(name)){
      const r=await pdfText(buf);
      if(r.text) return { text:r.text, how:'PDF' };
      return { text:null, how:'PDF', why:r.why, partial:r.partial,
        hint: r.why==='empty'
          ? 'هذا الـPDF لا يحتوي على نص قابل للتحديد — على الأغلب هو صورة ممسوحة ضوئيًا أو مُصدَّر كصورة من برنامج تصميم مثل Canva.'
          : 'استطعنا فتح الملف لكن الخطوط المضمّنة فيه لا تكشف الحروف الحقيقية، فيخرج النص كرموز غير مفهومة. هذا شائع في ملفات مُصدَّرة من برامج تصميم أو من Mac Pages.' };
    }
    if(/\.doc$/.test(name)) return { text:null, how:'DOC القديم', hint:'صيغة .doc القديمة لا تُقرأ داخل المتصفح. احفظ الملف كـ .docx أو الصق النص.' };
    if(/\.(png|jpe?g|webp|heic)$/.test(name)) return { text:null, how:'صورة', hint:'هذه صورة وليست ملف نص. الشركات أيضًا لا تستطيع قراءتها آليًا — صدّر سيرتك كـPDF نصي أو DOCX.' };
    return { text:null, how:'صيغة غير مدعومة', hint:'الصيغ المدعومة: PDF و DOCX و TXT.' };
  }catch(e){ return { text:null, how:'خطأ', hint:'تعذّرت قراءة الملف. جرّب لصق النص مباشرة.' }; }
}
