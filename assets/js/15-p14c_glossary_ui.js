/* ===== p14c_glossary_ui.js ===== */
/* ================= شاشة المعجم ================= */
const GLOSSARY = GLOSS.concat(GLOSS2);
const GL_TOTAL = GLOSSARY.reduce((n,c)=>n+c.w.length,0);
let GLCAT='all', GLQ='', GLMODE='list', GLI=0, GLREVEAL=false, GLDIR='de2ar', GLDECK=[];

function glState(){ if(!S.gl) S.gl={ known:{} }; if(!S.gl.pick) S.gl.pick={}; return S.gl; }
function glPickN(){ const p=glState().pick; return Object.keys(p).filter(k=>p[k]).length; }
function glKey(cid,i){ return cid+'#'+i; }
function glMatches(){
  const q = GLQ.trim().toLowerCase();
  const cats = GLCAT==='all' ? GLOSSARY : GLOSSARY.filter(c=>c.id===GLCAT);
  const out=[];
  cats.forEach(c=>{
    c.w.forEach((w,i)=>{
      if(!q || w[0].toLowerCase().includes(q) || w[1].includes(q)) out.push({c, w, i});
    });
  });
  return out;
}
function glSearch(v){
  GLQ=v;
  const box=document.getElementById('glResults');
  if(box) box.innerHTML = glListHtml();
}
function glCat(el,id){
  GLCAT=id;
  const bar=el.parentElement;
  bar.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');
  const box=document.getElementById('glResults');
  if(box) box.innerHTML = glListHtml();
}
function glMode(m){ GLMODE=m; if(m==='cards') glDeck(); rerender(); }

SCREENS.glossary = function(){
  let h = pageHead('المعجم المهني — عربي / ألماني',
    'أكثر من '+GL_TOTAL+' مصطلح من كل المجالات، مع أداة التعريف لكل اسم. ابحث بالعربي أو بالألماني، أو تدرّب عليها كبطاقات.',
    'Fachwortschatz');
  h += '<div class="wrap stack-lg" style="padding-bottom:var(--s6)">';
  h += '<div class="tabs">'+
    '<button class="'+(GLMODE==='list'?'on':'')+'" onclick="glMode(\'list\')">تصفّح وابحث</button>'+
    '<button class="'+(GLMODE==='cards'?'on':'')+'" onclick="glMode(\'cards\')">تدرّب بالبطاقات</button>'+
  '</div>';
  h += (GLMODE==='list' ? glListUI() : glCardsUI());
  h += '<div class="note info">'+ic('info',18)+'<div>الأسماء مكتوبة مع أداة التعريف (<span class="de">der / die / das</span>) لأن الأداة جزء من الكلمة — من يحفظ الكلمة بلا أداتها يقع في الخطأ عند أول جملة. الأفعال مكتوبة بصيغة المصدر.</div></div>';
  h += '</div>';
  return h;
};
function glListUI(){
  const known=Object.keys(glState().known).length;
  let h = '<div class="card pad-lg stack">'+
    '<div class="field"><label for="glq">ابحث بالعربي أو بالألماني</label>'+
    '<input class="inp" id="glq" value="'+esc(GLQ)+'" placeholder="مثال: عقد · Vertrag · تأمين · Lager" oninput="glSearch(this.value)"></div>'+
    '<div class="row">'+
      '<button class="chip '+(GLCAT==='all'?'on':'')+'" onclick="glCat(this,\'all\')">الكل ('+GL_TOTAL+')</button>'+
      GLOSSARY.map(c=>'<button class="chip '+(GLCAT===c.id?'on':'')+'" onclick="glCat(this,\''+c.id+'\')">'+esc(c.ar)+' ('+c.w.length+')</button>').join('')+
    '</div>'+
  '</div>';
  h += '<div class="card pad">'+
    '<div class="row" style="justify-content:space-between; align-items:flex-start">'+
      '<span class="tiny">حفظت حتى الآن '+num(known)+' مصطلحًا · اخترت للطباعة <b id="glPickCount">'+glPickN()+'</b></span>'+
    '</div>'+
    '<div class="chiprow" style="margin-top:10px">'+
      '<button class="chip sm" onclick="glPickAll(true)">حدّد كل الظاهر</button>'+
      '<button class="chip sm" onclick="glPickAll(false)">ألغِ التحديد</button>'+
    '</div>'+
    '<div class="row" style="margin-top:10px; flex-wrap:wrap">'+
      '<button class="btn sm" onclick="glPrint(true)">'+ic('download',14)+' اطبع المختار (PDF)</button>'+
      '<button class="btn soft sm" onclick="glDocx(true)">المختار كـWord</button>'+
      '<button class="btn ghost sm" onclick="glCsv(true)">المختار كـCSV (Anki)</button>'+
      '<button class="btn ghost sm" onclick="glPrint(false)">اطبع الظاهر</button>'+
      '<button class="btn ghost sm" onclick="glDocx(false)">الظاهر كـWord</button>'+
    '</div>'+
    '<p class="tiny muted" style="margin-top:8px">ضع ✓ على المصطلحات التي تريدها ثم اطبع المختار فقط. إن لم تحدد شيئًا، يُطبع الظاهر حسب الفلتر.</p>'+
  '</div>';
  h += '<div id="glResults">'+glListHtml()+'</div>';
  return h;
}
function glListHtml(){
  const res = glMatches();
  if(!res.length){
    return '<div class="state">'+ic('search',22)+'<b>ما لقينا هالكلمة</b>'+
      '<p>جرّب جزءًا من الكلمة فقط، أو ابحث بالعربي بدل الألماني — بعض المصطلحات مكتوبة بصيغة مختلفة قليلًا.</p></div>';
  }
  /* تجميع النتائج حسب المجال */
  const groups=[];
  res.forEach(r=>{
    let g=groups.find(x=>x.c.id===r.c.id);
    if(!g){ g={c:r.c, items:[]}; groups.push(g); }
    g.items.push(r);
  });
  let h='<p class="tiny" style="margin-bottom:var(--s3)">'+num(res.length)+' مصطلحًا</p>';
  h += groups.map(g=>
    '<div style="margin-bottom:var(--s5)">'+
    '<div class="row" style="justify-content:space-between; margin-bottom:var(--s2)">'+
      '<h2 class="grouptitle" style="margin:0">'+esc(g.c.ar)+'</h2>'+
      '<div class="row"><button class="btn ghost sm" onclick="glPickCat(\''+g.c.id+'\')">حدّد القسم</button>'+
      '<button class="btn ghost sm" onclick="glCopyCat(\''+g.c.id+'\')">انسخ القسم</button></div></div>'+
    '<div class="de tiny" style="margin-bottom:var(--s2)">'+esc(g.c.de)+'</div>'+
    '<div class="glist">'+g.items.map(r=>{
      const k=glKey(r.c.id,r.i), st=glState(), on=!!st.known[k], sel=!!st.pick[k];
      return '<div class="grow'+(on?' known':'')+(sel?' sel':'')+'">'+
        '<button class="gpick'+(sel?' on':'')+'" title="اختر للطباعة" aria-label="اختر للطباعة" onclick="glPick(\''+k+'\',this)">'+(sel?'&#10003;':'')+'</button>'+
        '<span class="de gde">'+esc(r.w[0])+'</span>'+
        '<span class="gar">'+esc(r.w[1])+'</span>'+
        '<button class="gmark" title="علّمها كمحفوظة" aria-label="علّمها كمحفوظة" onclick="glToggle(\''+k+'\',this)">'+ic('check',15,2.4)+'</button>'+
      '</div>';
    }).join('')+'</div></div>').join('');
  return h;
}
function glToggle(k,el){
  const st=glState();
  if(st.known[k]) delete st.known[k]; else st.known[k]=1;
  save();
  el.parentElement.classList.toggle('known');
}
function glPick(k,el){
  const st=glState();
  if(st.pick[k]) delete st.pick[k]; else st.pick[k]=1;
  save();
  if(el){ el.classList.toggle('on', !!st.pick[k]); el.innerHTML = st.pick[k]?'&#10003;':'';
    el.parentElement.classList.toggle('sel', !!st.pick[k]); }
  const c=document.getElementById('glPickCount'); if(c) c.textContent = glPickN();
}
function glPickAll(v){
  const st=glState();
  glMatches().forEach(r=>{ const k=glKey(r.c.id,r.i); if(v) st.pick[k]=1; else delete st.pick[k]; });
  save(); rerender(); toast(v?'حُدِّد كل الظاهر':'أُلغي التحديد');
}
function glPickCat(id){
  const st=glState(), c=GLOSSARY.find(x=>x.id===id); if(!c) return;
  c.w.forEach((w,i)=> st.pick[glKey(id,i)]=1);
  save(); rerender(); toast('حُدِّد القسم');
}
function glCopyCat(id){
  const c=GLOSSARY.find(x=>x.id===id); if(!c) return;
  copyText(c.ar+' — '+c.de+'\n\n'+c.w.map(w=>w[0]+' = '+w[1]).join('\n'), 'تم نسخ '+c.w.length+' مصطلحًا');
}

/* ---------- تصدير ---------- */
function glScope(){
  return GLCAT==='all' ? GLOSSARY : GLOSSARY.filter(c=>c.id===GLCAT);
}
/* نطاق التصدير: إن كان هناك اختيار بـ ✓ نُصدّره وحده، وإلا نُصدّر الظاهر حسب الفلتر */
function glExport(onlyPicked){
  const st = glState(), out = [];
  GLOSSARY.forEach(c=>{
    const items = c.w.map((w,i)=>({w:w,i:i})).filter(x=>{
      const k = glKey(c.id,x.i);
      if(onlyPicked) return !!st.pick[k];
      if(GLCAT!=='all' && c.id!==GLCAT) return false;
      const q = GLQ.trim().toLowerCase();
      if(!q) return true;
      return x.w[0].toLowerCase().includes(q) || x.w[1].includes(q);
    });
    if(items.length) out.push({ id:c.id, ar:c.ar, de:c.de, w:items.map(x=>x.w) });
  });
  return out;
}
function glResolve(onlyPicked){
  let cats = glExport(!!onlyPicked);
  if(onlyPicked && !cats.length){ toast('لم تحدد أي مصطلح — سنستخدم الظاهر'); cats = glExport(false); }
  return cats;
}
const GL_SRC = ['المعجم المهني — محتوى أصلي من Hekmat-logistics (مصطلحات مهنية عربي/ألماني).'];
async function glDocx(onlyPicked){
  const cats = glResolve(onlyPicked), n = cats.reduce((x,c)=>x+c.w.length,0), P=[];
  cats.forEach(c=>{
    P.push(wp({ t:c.ar+' — '+c.de, b:true, sz:13, before:180, after:60, rule:true }));
    c.w.forEach(w=>P.push(wp({ t:w[0]+'   =   '+w[1], sz:11, after:20 })));
  });
  await saveDocx('Fachwortschatz_AR_DE.docx','المعجم المهني — عربي / ألماني',
    (onlyPicked?'المصطلحات التي اخترتها — ':'')+n+' مصطلح', P, GL_SRC, glText(cats));
}
function glText(cats){
  return (cats||glScope()).map(c=>c.ar+' — '+c.de+'\n'+c.w.map(w=>w[0]+' = '+w[1]).join('\n')).join('\n\n');
}
async function glCsv(onlyPicked){
  const rows=[['Deutsch','Arabisch','Bereich']];
  glResolve(onlyPicked).forEach(c=>c.w.forEach(w=>rows.push([w[0],w[1],c.ar])));
  const csv='﻿'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');
  await saveFile('Fachwortschatz_AR_DE.csv', new Blob([csv],{type:'text/csv;charset=utf-8'}), csv);
}
function glPrint(onlyPicked){
  const cats = glResolve(onlyPicked), n = cats.reduce((x,c)=>x+c.w.length,0);
  const body = cats.map(c=>'<section><h2>'+esc(c.ar)+' — '+esc(c.de)+'</h2>'+
    '<table><tr><th style="width:45%">Deutsch</th><th>العربية</th></tr>'+
    c.w.map(w=>'<tr><td class="de">'+esc(w[0])+'</td><td>'+esc(w[1])+'</td></tr>').join('')+'</table></section>').join('');
  printDoc({ title:'المعجم المهني — عربي / ألماني', sub:'Berufslexikon Arabisch – Deutsch',
    rows:[['عدد المصطلحات', String(n)],['النطاق', onlyPicked?'المصطلحات التي اخترتها':(GLCAT==='all'?'كل المجالات':'مجال واحد')]],
    body:body, sources:GL_SRC });
}

/* ---------- وضع البطاقات ---------- */
function glDeck(){
  GLDECK = glMatches().slice();
  for(let i=GLDECK.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=GLDECK[i]; GLDECK[i]=GLDECK[j]; GLDECK[j]=t; }
  GLI=0; GLREVEAL=false;
}
function glCardsUI(){
  if(!GLDECK.length) glDeck();
  const total=GLDECK.length;
  if(!total) return '<div class="state">'+ic('search',22)+'<b>لا توجد مصطلحات في هذا الاختيار</b><p>ارجع إلى «تصفّح وابحث» واختر مجالًا آخر.</p></div>';
  if(GLI>=total) GLI=0;
  const cur=GLDECK[GLI];
  const k=glKey(cur.c.id,cur.i), known=!!glState().known[k];
  const front = GLDIR==='de2ar' ? cur.w[0] : cur.w[1];
  const back  = GLDIR==='de2ar' ? cur.w[1] : cur.w[0];
  const frontCls = GLDIR==='de2ar' ? 'de' : '';
  const backCls  = GLDIR==='de2ar' ? '' : 'de';
  let h = '<div class="card pad-lg stack">'+
    '<div class="row" style="justify-content:space-between">'+
      '<div class="row">'+
        '<button class="chip '+(GLDIR==='de2ar'?'on':'')+'" onclick="GLDIR=\'de2ar\';GLREVEAL=false;rerender()">ألماني ← عربي</button>'+
        '<button class="chip '+(GLDIR==='ar2de'?'on':'')+'" onclick="GLDIR=\'ar2de\';GLREVEAL=false;rerender()">عربي ← ألماني</button>'+
      '</div>'+
      '<button class="btn ghost sm" onclick="glDeck();rerender()">اخلط من جديد</button>'+
    '</div>'+
    '<div class="row">'+
      '<button class="chip '+(GLCAT==='all'?'on':'')+'" onclick="GLCAT=\'all\';glDeck();rerender()">الكل</button>'+
      GLOSSARY.map(c=>'<button class="chip '+(GLCAT===c.id?'on':'')+'" onclick="GLCAT=\''+c.id+'\';glDeck();rerender()">'+esc(c.ar)+'</button>').join('')+
    '</div>'+
  '</div>';
  h += '<div class="prog"><i style="width:'+Math.round((GLI+1)/total*100)+'%"></i></div>';
  h += '<div class="row" style="justify-content:space-between"><span class="tiny">البطاقة '+num((GLI+1)+' / '+total)+'</span>'+
       '<span class="tiny">'+esc(cur.c.ar)+'</span></div>';
  h += '<button class="flashcard" onclick="GLREVEAL=!GLREVEAL;rerender()">'+
      '<span class="fc-front '+frontCls+'">'+esc(front)+'</span>'+
      (GLREVEAL ? '<span class="fc-back '+backCls+'">'+esc(back)+'</span>'
                : '<span class="tiny" style="margin-top:var(--s3)">اضغط لترى الترجمة</span>')+
    '</button>';
  h += '<div class="row" style="flex-wrap:nowrap">'+
    '<button class="btn ghost block" onclick="glNext(false)">راجعها لاحقًا</button>'+
    '<button class="btn block" onclick="glNext(true)">'+(known?'محفوظة ✓ — التالي':'أعرفها — التالي')+'</button>'+
  '</div>';
  h += '<p class="tiny" style="text-align:center">ما تعلّمه كمحفوظ يبقى مخزّنًا في متصفحك، وتراه معلَّمًا في قائمة التصفّح.</p>';
  return h;
}
function glNext(markKnown){
  const cur=GLDECK[GLI];
  if(cur && markKnown){ glState().known[glKey(cur.c.id,cur.i)]=1; save(); }
  GLI = (GLI+1) % GLDECK.length;
  GLREVEAL=false;
  rerender();
}
