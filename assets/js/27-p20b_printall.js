/* ===== p20b_printall.js ===== */
/* ================= طباعة وتصدير لكل قسم عملي في المنصة =================
   كل زر هنا يبني مستندًا حقيقيًا من بيانات القسم — لا زر شكلي.
   كل مستند يحمل هوية Hekmat-logistics وحقوق النشر وإخلاء المسؤولية والمصادر وتاريخ الإنشاء.
*/

function printBar(fn, docxFn, label){
  return '<div class="card pad printbar noprint"><div class="row" style="flex-wrap:wrap">'+
    '<button class="btn soft sm" onclick="'+fn+'">'+ic('download',15)+(label||'اطبع هذا القسم / احفظ PDF')+'</button>'+
    (docxFn? '<button class="btn ghost sm" onclick="'+docxFn+'">نزّل كملف Word</button>':'')+
    '</div><p class="tiny muted" style="margin-top:8px">الملف يحمل اسم '+esc(BRAND.name)+' وحقوق النشر وإخلاء المسؤولية والمصادر وتاريخ الإنشاء.</p></div>';
}

/* ---------- التطوع ---------- */
const VOL_SRCS = [VOL_SRC].concat(ORGS.map(o=>o.n+': '+o.u));
function volBody(){
  return ORGS.map(o=>'<section><h2>'+esc(o.n)+'</h2>'+
    '<div class="box">'+(o.tag?'<div class="meta">'+esc(o.tag)+'</div>':'')+
    (o.d?'<div>'+esc(o.d)+'</div>':'')+
    (o.f?'<div class="meta">لمن؟ '+esc(o.f)+'</div>':'')+
    (o.k&&o.k.length?'<ul>'+o.k.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
    '<div class="meta de">'+esc(o.u||'')+(o.e?'  ·  '+esc(o.e):'')+'</div></div></section>').join('');
}
function volPrint(){ printDoc({ title:'التطوع في ألمانيا', sub:'منظمات رسمية بروابط وبيانات تواصل مباشرة',
  rows:[['عدد المنظمات', String(ORGS.length)]], body:volBody(), sources:VOL_SRCS }); }
async function volDocx(){
  const P=[];
  ORGS.forEach(o=>{
    P.push(wp({ t:o.n, b:true, sz:12.5, rule:true, before:150, after:50 }));
    if(o.tag) P.push(wp({ t:o.tag, sz:9.5, color:'444444', after:30 }));
    if(o.d) P.push(wp({ t:o.d, sz:10.5, after:30 }));
    if(o.f) P.push(wp({ t:'لمن؟ '+o.f, sz:10, color:'444444', after:30 }));
    (o.k||[]).forEach(x=>P.push(wp({ t:'•  '+x, sz:10, ind:true, after:18 })));
    if(o.u) P.push(wp({ t:o.u, sz:9.5, color:'2F5D62', after:15 }));
    if(o.e) P.push(wp({ t:o.e, sz:9.5, color:'2F5D62', after:30 }));
  });
  await saveDocx('Ehrenamt_Organisationen.docx','التطوع في ألمانيا','Ehrenamt — Organisationen', P, VOL_SRCS, 'Ehrenamt');
}

/* ---------- الإقامة والتأشيرات ---------- */
const PERM_SRCS = [PERMIT_SRC,'Aufenthaltsgesetz (AufenthG) — gesetze-im-internet.de: https://www.gesetze-im-internet.de/aufenthg_2004/']
  .concat(PERMITS.slice(0,4).map(p=>p.art+': '+(p.u||'')));
function permBody(){
  return PERMITS.map(p=>'<section><h2>'+esc(p.t)+'</h2><p class="de bfsub">'+esc(p.art)+'</p>'+
    '<div class="box"><div>'+esc(p.d||'')+'</div>'+
    (p.need&&p.need.length?'<div><u>أهم المتطلبات:</u></div><ul>'+p.need.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
    (p.next?'<div><u>الخطوة التالية:</u> '+esc(p.next)+'</div>':'')+
    (p.u?'<div class="meta de">'+esc(p.u)+'</div>':'')+
    '</div></section>').join('')+
  '<section><h2>تنبيه مهم</h2><div class="box"><p>هذا الملف ملخّص توضيحي لأنواع الإقامة ولا يُعدّ استشارة قانونية ولا قرارًا. القرار في حالتك يعود إلى مكتب الأجانب (Ausländerbehörde) أو القنصلية المختصة، والنصوص القانونية قد تتغير. راجع النص الرسمي والجهة المختصة قبل أي خطوة.</p></div></section>';
}
function permPrint(){ printDoc({ title:'الإقامة والتأشيرات في ألمانيا', sub:'أنواع الإقامة ومتطلباتها — ملخّص توضيحي',
  rows:[['عدد الأنواع', String(PERMITS.length)]], body:permBody(), sources:PERM_SRCS }); }
async function permDocx(){
  const P=[];
  PERMITS.forEach(p=>{
    P.push(wp({ t:p.t, b:true, sz:12.5, rule:true, before:150, after:30 }));
    P.push(wp({ t:p.art, sz:10, color:'2F5D62', after:40 }));
    if(p.d) P.push(wp({ t:p.d, sz:10.5, after:40 }));
    if(p.need&&p.need.length){ P.push(wp({ t:'أهم المتطلبات:', b:true, sz:10, after:20 }));
      p.need.forEach(x=>P.push(wp({ t:'•  '+x, sz:10, ind:true, after:18 }))); }
    if(p.next) P.push(wp({ t:'الخطوة التالية: '+p.next, sz:10, after:25 }));
    if(p.u) P.push(wp({ t:p.u, sz:9.5, color:'2F5D62', after:30 }));
  });
  P.push(wp({ t:'تنبيه: هذا الملف ملخّص توضيحي وليس استشارة قانونية. القرار يعود إلى مكتب الأجانب أو القنصلية المختصة.', sz:10, color:'444444', before:120 }));
  await saveDocx('Aufenthaltstitel_Uebersicht.docx','الإقامة والتأشيرات في ألمانيا','Aufenthaltstitel — Übersicht', P, PERM_SRCS, 'Aufenthaltstitel');
}

/* ---------- الألمانية المهنية ---------- */
const LANG_SRCS = ['Goethe-Institut: https://www.goethe.de/','telc: https://www.telc.net/','المعجم المهني داخل هذه المنصة (1009 مصطلحًا)'];
function langBody(){
  return Object.keys(VOCAB).map(k=>{
    const v = VOCAB[k];
    return '<section><h2>'+esc(v.ar||k)+'</h2><table>'+
      v.w.map(w=>'<tr><td class="de">'+esc(w[0])+'</td><td>'+esc(w[1])+'</td></tr>').join('')+
      '</table></section>';
  }).join('');
}
function langPrint(){
  const n = Object.keys(VOCAB).reduce((a,k)=>a+VOCAB[k].w.length,0);
  printDoc({ title:'الألمانية المهنية — مصطلحات أساسية', sub:'Berufsdeutsch — Grundwortschatz',
    rows:[['عدد المصطلحات', String(n)],['المزيد','المعجم المهني الكامل داخل المنصة']], body:langBody(), sources:LANG_SRCS });
}
async function langDocx(){
  const P=[];
  Object.keys(VOCAB).forEach(k=>{
    const v=VOCAB[k];
    P.push(wp({ t:v.ar||k, b:true, sz:12.5, rule:true, before:150, after:60 }));
    v.w.forEach(w=>P.push(wp({ t:w[0]+'   =   '+w[1], sz:10.5, after:20 })));
  });
  await saveDocx('Berufsdeutsch_Grundwortschatz.docx','الألمانية المهنية','Berufsdeutsch — Grundwortschatz', P, LANG_SRCS, 'Berufsdeutsch');
}

/* ---------- دليل Ausbildung (قاعدة المعرفة) ---------- */
const KB_SRCS = [KB_SRC];
/* نص كل قسم كامل للـWord: كل سطر وكل صف جدول («العمود: القيمة»)، بما فيها السطور التي فيها كلمات عريضة */
function kbText(html){
  const d = document.createElement('div');
  d.innerHTML = String(html||'');
  d.querySelectorAll('script,style,button,svg').forEach(e=>e.remove());
  const B = 'p,li,h3,h4,div,table,ul,ol', out = [], tx = e => (e.textContent||'').replace(/\s+/g,' ').trim();
  (function walk(el){
    for(const c of el.children){
      if(c.tagName==='TABLE'){
        const th = [...c.rows[0].cells].map(tx), head = c.rows[0].cells[0].tagName==='TH';
        [...c.rows].slice(head?1:0).forEach(r=> out.push([...r.cells].map((x,i)=> i&&head ? th[i]+': '+tx(x) : tx(x)).join(' — ')));
      }
      else if(c.classList.contains('card') && c.querySelector(':scope > b.num')) out.push([...c.children].map(tx).join(' — '));
      else if(c.querySelector(B)) walk(c);
      else if(tx(c)) out.push(tx(c));
    }
  })(d);
  return out;
}
/* الطباعة تستعمل نفس محتوى الشاشة (فيبقى كاملًا ومترجمًا) بلا أزرار */
function kbBody(){
  return KB.map(k=>{
    const d = document.createElement('div'); d.innerHTML = k.body;
    d.querySelectorAll('button').forEach(e=>e.remove());
    return '<section><h2>'+esc(k.t)+'</h2><div class="box kbprint">'+d.innerHTML+'</div></section>';
  }).join('');
}
function kbPrint(){ printDoc({ title:'دليل التدريب المهني في ألمانيا', sub:'ملخّص عملي من دليل التدريب المهني',
  rows:[['عدد الأقسام', String(KB.length)]], body:kbBody(), sources:KB_SRCS }); }
async function kbDocx(){
  const P=[];
  KB.forEach(k=>{
    P.push(wp({ t:k.t, b:true, sz:12.5, rule:true, before:150, after:60 }));
    kbText(k.body).forEach(x=>P.push(wp({ t:'•  '+x, sz:10.5, ind:true, after:20 })));
  });
  await saveDocx('Ausbildung_Leitfaden.docx','دليل التدريب المهني في ألمانيا','Ausbildung — Leitfaden', P, KB_SRCS, 'Ausbildung');
}

/* ---------- المصادر الرسمية ---------- */
function srcBody(){
  return '<section><h2>المصادر الرسمية المستخدمة في المنصة</h2><table>'+
    '<tr><th>الجهة</th><th>ما تجده فيها</th><th>الرابط</th></tr>'+
    SOURCES.map(s=>'<tr><td>'+esc(s.ar||s.name)+'</td><td>'+esc(s.note||'')+'</td><td class="de">'+esc(s.url)+'</td></tr>').join('')+
    '</table><p class="meta">آخر تحقق من الروابط: '+esc(CHECKED)+'</p></section>';
}
function srcPrint(){ printDoc({ title:'المصادر الرسمية', sub:'Offizielle Quellen', rows:[['عدد المصادر', String(SOURCES.length)],['آخر تحقق', CHECKED]],
  body:srcBody(), sources:SOURCES.map(s=>s.name+': '+s.url) }); }
async function srcDocx(){
  const P=[];
  SOURCES.forEach(s=>{
    P.push(wp({ t:(s.ar||s.name), b:true, sz:11.5, before:100, after:25 }));
    if(s.name && s.ar) P.push(wp({ t:s.name, sz:9.5, color:'444444', after:20 }));
    if(s.note) P.push(wp({ t:s.note, sz:10, after:20 }));
    P.push(wp({ t:s.url, sz:9.5, color:'2F5D62', after:30 }));
  });
  await saveDocx('Offizielle_Quellen.docx','المصادر الرسمية','Offizielle Quellen', P, SOURCES.map(s=>s.name+': '+s.url), 'Quellen');
}

/* ---------- المقابلة حسب المجال (القسم القديم) ---------- */
function ivOldBody(){
  return Object.keys(INTERVIEW).map(k=>'<section><h2>'+esc(k)+'</h2>'+
    INTERVIEW[k].map(q=>'<div class="box"><b class="de">'+esc(q.de)+'</b><div class="meta">'+esc(q.ar)+'</div><div>'+esc(q.want)+'</div></div>').join('')+
    '</section>').join('');
}
function ivOldPrint(){
  const n = Object.keys(INTERVIEW).reduce((a,k)=>a+INTERVIEW[k].length,0);
  printDoc({ title:'أسئلة المقابلة حسب المجال', sub:'Vorstellungsgespräch — Fragen nach Berufsfeld',
    rows:[['عدد الأسئلة', String(n)],['بنك الأسئلة الكامل', IVQ_TOTAL+' سؤالًا داخل المنصة']], body:ivOldBody(), sources:IV_SRC });
}
async function ivOldDocx(){
  const P=[];
  Object.keys(INTERVIEW).forEach(k=>{
    P.push(wp({ t:k, b:true, sz:12.5, rule:true, before:150, after:60 }));
    INTERVIEW[k].forEach(q=>{
      P.push(wp({ t:q.de, b:true, sz:11, before:70, after:25 }));
      P.push(wp({ t:q.ar, sz:10, color:'444444', after:25 }));
      P.push(wp({ t:q.want, sz:10, after:30 }));
    });
  });
  await saveDocx('Interviewfragen_nach_Berufsfeld.docx','أسئلة المقابلة حسب المجال','Fragen nach Berufsfeld', P, IV_SRC, 'Interviewfragen');
}

/* ---------- المهن (الوظائف الأصلية في المنصة) ---------- */
function careerPrint(id){
  const c = byId(id); if(!c){ toast('المهنة غير موجودة'); return; }
  printDoc({ title:c.ar+' — '+c.de, sub:'بطاقة مهنة', rows:[['المدة', c.dur||'—'],['اللغة المطلوبة عمليًا', c.lang||'—']],
    body:'<section><h2>'+esc(c.ar)+'</h2><p class="de bfsub">'+esc(c.de)+'</p><div class="box"><div>'+esc(c.desc||'')+'</div>'+
      (c.pay?'<div class="meta">راتب التدريب حسب دليل التدريب المهني: '+esc(c.pay)+'</div>':'')+'</div></section>',
    sources:[KB_SRC].concat(BF_SRC.slice(0,2)) });
}

/* ---------- المنح ---------- */
const GR_LABELS = { level:'المستوى', origin:'آخر شهادة معك من', stage:'المرحلة', money:'الدعم', fit:'لمن تناسب', needs:'الشروط والوثائق' };
/* حوّل رموز المستوى/الشهادة/المرحلة إلى كلمات مفهومة */
function grVal(k,v){
  const q = (typeof GQ!=='undefined') ? GQ.find(x=>x.id===k) : null;
  const D = (typeof LANG!=='undefined' && LANG!=='ar') ? window['I18N_'+LANG.toUpperCase()] : null;
  const nm = c => { const o = q && q.o.find(x=>x[0]===c); const t = o ? o[1] : c; return (D && D[t]) || t; };
  return Array.isArray(v) ? v.map(nm).join(' · ') : (q ? nm(v) : v);
}
function grantsBody(){
  return GRANTS.map(g=>'<section><h2>'+esc(g.ar||'')+'</h2>'+(g.de?'<p class="de bfsub">'+esc(g.de)+'</p>':'')+
    '<div class="box">'+Object.keys(GR_LABELS).filter(k=>g[k])
      .map(k=>'<div><u>'+esc(GR_LABELS[k])+':</u> '+esc(grVal(k,g[k]))+'</div>').join('')+
    (g.link?'<div class="meta de">'+esc(g.link)+'</div>':'')+'</div></section>').join('');
}
function grantsPrintAll(){
  printDoc({ title:'منح الدراسة في ألمانيا', sub:'Stipendien — Übersicht', rows:[['عدد المنح', String(GRANTS.length)]],
    body:grantsBody(), sources:GRANTS.map(g=>(g.ar||'')+': '+(g.link||'')).filter(x=>x.indexOf('http')>0) });
}
async function grantsDocxAll(){
  const P=[];
  GRANTS.forEach(g=>{
    P.push(wp({ t:g.ar||'', b:true, sz:12.5, rule:true, before:150, after:30 }));
    if(g.de) P.push(wp({ t:g.de, sz:10, color:'2F5D62', after:40 }));
    Object.keys(GR_LABELS).filter(k=>g[k]).forEach(k=>
      P.push(wp({ t:GR_LABELS[k]+': '+grVal(k,g[k]), sz:10.5, after:25 })));
    if(g.link) P.push(wp({ t:g.link, sz:9.5, color:'2F5D62', after:30 }));
  });
  await saveDocx('Stipendien_Uebersicht.docx','منح الدراسة في ألمانيا','Stipendien — Übersicht', P,
    GRANTS.map(g=>(g.ar||'')+': '+(g.link||'')).filter(x=>x.indexOf('http')>0), 'Stipendien');
}
