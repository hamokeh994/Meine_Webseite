/* ===== p19_ivbank_ui.js ===== */
/* ================= شاشة بنك أسئلة المقابلات ================= */
const IV_SRC = [
  'Bundesagentur für Arbeit — Bewerbung & Vorstellungsgespräch: https://www.arbeitsagentur.de/',
  'Allgemeines Gleichbehandlungsgesetz (AGG) — أساس القاعدة القانونية للأسئلة غير المسموح بها: https://www.gesetze-im-internet.de/agg/',
  'Entgeltatlas — Bundesagentur für Arbeit (لأسئلة الراتب): https://web.arbeitsagentur.de/entgeltatlas/',
  'Lohnspiegel.de — WSI der Hans-Böckler-Stiftung: https://www.lohnspiegel.de/'
];

function ivState(){ if(!S.iv) S.iv = { pick:{}, open:{} }; if(!S.iv.pick) S.iv.pick={}; if(!S.iv.open) S.iv.open={}; return S.iv; }
function ivKey(q){ return q.c + '|' + q.de.slice(0,40); }
function ivCat(id){ const c = IVQ_CATS.find(x=>x.id===id); return c || {ar:'—', de:''}; }

let IVQQ='', IVCAT='all', IVPICKED=false;

function ivMatch(q){
  if(IVCAT!=='all' && q.c!==IVCAT) return false;
  if(IVPICKED && !ivState().pick[ivKey(q)]) return false;
  const s = IVQQ.trim().toLowerCase();
  if(!s) return true;
  return (q.de+' '+q.ar+' '+q.why+' '+q.want+' '+q.good+' '+q.goodAr+' '+q.tips.join(' ')+' '+q.avoid.join(' ')).toLowerCase().indexOf(s)>=0;
}
function ivFiltered(){ return IVQ.filter(ivMatch); }

SCREENS.ivbank = function(){
  const st = ivState(), picked = Object.keys(st.pick).filter(k=>st.pick[k]).length;
  let h = pageHead('بنك أسئلة المقابلات','أكثر من '+IVQ_TOTAL+' سؤالًا حقيقيًا من مقابلات العمل والتدريب في ألمانيا. لكل سؤال: لماذا يُسأل، ما الذي يبحث عنه صاحب العمل، مثال إجابة جيدة بالألمانية والعربية، نصائح، وأخطاء يجب تجنبها.','Vorstellungsgespräch — Fragenkatalog');
  h += '<div class="wrap stack-lg" style="padding-bottom:30px">';

  h += '<div class="statrow">'+
    '<div class="stat"><b>'+num(IVQ_TOTAL)+'</b><span>سؤالًا</span></div>'+
    '<div class="stat"><b>'+num(IVQ_CATS.length)+'</b><span>نوع مقابلة</span></div>'+
    '<div class="stat"><b>'+num(picked)+'</b><span>مختارًا للطباعة</span></div>'+
  '</div>';

  h += '<div class="note info">'+ic('info',18)+'<div><b>كيف تستخدم هذا القسم؟</b> اختر نوع المقابلة، اقرأ الأسئلة، وضع ✓ على ما يخصك. ثم اطبع ملف PDF أو Word فيه أسئلتك المختارة فقط، وراجعه في اليوم السابق للمقابلة.<br><b>مهم:</b> الأمثلة نماذج لغوية للتدريب — استبدل التفاصيل بقصتك أنت. الإجابة المحفوظة حرفيًا تُكتشف فورًا.</div></div>';

  h += '<div class="card pad-lg">'+
    '<div class="field"><label for="ivq">ابحث في الأسئلة</label>'+
    '<input class="inp" id="ivq" value="'+esc(IVQQ)+'" placeholder="مثال: Gehalt أو Stärken أو راتب أو ضعف" oninput="ivSearch(this.value)"></div>'+
    '<div class="chiprow" style="margin-top:14px">'+
      '<button class="chip'+(IVCAT==='all'?' on':'')+'" onclick="ivSetCat(\'all\')">كل الأنواع ('+IVQ_TOTAL+')</button>'+
      IVQ_CATS.map(c=>{ const n = IVQ.filter(q=>q.c===c.id).length;
        return '<button class="chip'+(IVCAT===c.id?' on':'')+'" onclick="ivSetCat(\''+c.id+'\')">'+esc(c.ar)+' ('+n+')</button>'; }).join('')+
    '</div>'+
    '<div class="chiprow" style="margin-top:10px">'+
      '<button class="chip sm'+(IVPICKED?' on':'')+'" onclick="ivOnlyPicked()">'+ic('check',12)+' المختارة فقط</button>'+
      '<button class="chip sm" onclick="ivPickAllVisible()">اختر كل الظاهر</button>'+
      '<button class="chip sm" onclick="ivClearPicks()">امسح الاختيارات</button>'+
    '</div>'+
  '</div>';

  h += '<div class="card pad">'+
    '<div class="row" style="flex-wrap:wrap">'+
      '<button class="btn sm" onclick="ivPrint(\'picked\')">'+ic('download',15)+'اطبع المختارة ('+picked+')</button>'+
      '<button class="btn soft sm" onclick="ivPrint(\'cat\')">اطبع القسم الظاهر</button>'+
      '<button class="btn soft sm" onclick="ivPrint(\'all\')">اطبع كل الأسئلة</button>'+
      '<button class="btn soft sm" onclick="ivDocx(\'picked\')">نزّل المختارة كـWord</button>'+
      '<button class="btn ghost sm" onclick="ivDocx(\'cat\')">القسم كـWord</button>'+
    '</div>'+
    '<p class="tiny muted" style="margin-top:8px">ملف التحضير يحمل اسم '+esc(BRAND.name)+' وحقوق النشر وإخلاء المسؤولية والمصادر وتاريخ الإنشاء.</p>'+
  '</div>';

  h += '<div id="ivResults">'+ivListHtml()+'</div>';
  h += '</div>';
  return h;
};

function ivListHtml(){
  const list = ivFiltered(), st = ivState();
  if(!list.length) return '<div class="empty">'+ic('search',28)+'<h3>لا يوجد سؤال مطابق</h3><p class="small muted">جرّب كلمة أقصر أو أزل الفلاتر.</p><button class="btn soft sm" style="margin-top:12px" onclick="ivReset()">أعد الضبط</button></div>';
  let h = '<p class="small muted" style="margin:2px 0 12px">'+num(list.length)+' سؤالًا</p><div class="stack">';
  h += list.map((q,i)=>{
    const k = ivKey(q), on = !!st.pick[k], open = !!st.open[k], isMine = q.c==='deine';
    return '<div class="ivq'+(on?' picked':'')+'" id="ivq-'+i+'">'+
      '<div class="ivhead">'+
        '<button class="ivmark'+(on?' on':'')+'" onclick="ivPick(\''+js(k)+'\',this)" aria-label="اختر">'+(on?'&#10003;':'')+'</button>'+
        '<button class="ivtitle" onclick="ivToggle(\''+js(k)+'\',\''+i+'\')">'+
          '<span class="de">'+esc(q.de)+'</span>'+
          '<span class="sub">'+esc(q.ar)+'</span>'+
          '<span class="tag ghost">'+esc(ivCat(q.c).ar)+'</span>'+
        '</button>'+
        '<span class="ivchev'+(open?' open':'')+'">'+ic('more',16)+'</span>'+
      '</div>'+
      '<div class="ivbody'+(open?' open':'')+'">'+
        (isMine? '' :
          '<div class="ivpart"><b>لماذا يُسأل هذا السؤال؟</b><p>'+esc(q.why)+'</p></div>'+
          '<div class="ivpart"><b>ما الذي يبحث عنه في الإجابة؟</b><p>'+esc(q.want)+'</p></div>')+
        '<div class="ivpart good"><b>'+(isMine?'صيغة السؤال بالألمانية':'مثال إجابة جيدة')+'</b>'+
          '<p class="de">'+esc(q.good)+'</p>'+
          '<p class="tr">'+esc(q.goodAr)+'</p>'+
          '<button class="btn ghost sm" onclick="copyText(\''+js(q.good)+'\',\'تم نسخ النص الألماني\')">انسخ النص الألماني</button></div>'+
        '<div class="ivpart tips"><b>نصائح</b><ul class="ticks">'+q.tips.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>'+
        (q.avoid && q.avoid.length? '<div class="ivpart bad"><b>أخطاء يجب تجنبها</b><ul class="xs">'+q.avoid.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>':'')+
      '</div>'+
    '</div>';
  }).join('');
  h += '</div>';
  return h;
}
function ivRefresh(){ const el=document.getElementById('ivResults'); if(el) el.innerHTML = ivListHtml(); else rerender(); }
function ivSearch(v){ IVQQ=v; ivRefresh(); }
function ivSetCat(c){ IVCAT=c; rerender(); }
function ivOnlyPicked(){ IVPICKED=!IVPICKED; rerender(); }
function ivReset(){ IVQQ=''; IVCAT='all'; IVPICKED=false; rerender(); }
function ivPick(k, el){
  const st=ivState(); st.pick[k]=!st.pick[k]; save();
  if(el){ el.classList.toggle('on', !!st.pick[k]); el.innerHTML = st.pick[k]?'&#10003;':'';
    const c=el.closest('.ivq'); if(c) c.classList.toggle('picked', !!st.pick[k]); }
}
function ivToggle(k, i){
  const st=ivState(); st.open[k]=!st.open[k]; save();
  const card=document.getElementById('ivq-'+i);
  if(card){ const b=card.querySelector('.ivbody'), ch=card.querySelector('.ivchev');
    if(b) b.classList.toggle('open', !!st.open[k]); if(ch) ch.classList.toggle('open', !!st.open[k]); }
}
function ivPickAllVisible(){ const st=ivState(); ivFiltered().forEach(q=>{ st.pick[ivKey(q)]=true; }); save(); rerender(); toast('اختير كل الظاهر'); }
function ivClearPicks(){ ivState().pick={}; save(); rerender(); toast('مُسحت الاختيارات'); }

/* ---------- الطباعة والتصدير ---------- */
function ivSet(mode){
  const st = ivState();
  if(mode==='picked') return IVQ.filter(q=>st.pick[ivKey(q)]);
  if(mode==='cat') return ivFiltered();
  return IVQ;
}
function ivQHtml(q){
  const isMine = q.c==='deine';
  return '<div class="box ivbox"><b class="de">'+esc(q.de)+'</b><div class="meta">'+esc(q.ar)+' · '+esc(ivCat(q.c).ar)+'</div>'+
    (isMine?'' :
      '<div><u>لماذا يُسأل:</u> '+esc(q.why)+'</div>'+
      '<div><u>ما يبحث عنه:</u> '+esc(q.want)+'</div>')+
    '<div style="margin-top:2mm"><u>'+(isMine?'الصيغة بالألمانية':'مثال إجابة جيدة')+':</u></div>'+
    '<div class="de" style="margin:1mm 0">'+esc(q.good)+'</div>'+
    '<div class="meta">'+esc(q.goodAr)+'</div>'+
    '<div style="margin-top:2mm"><u>نصائح:</u></div><ul>'+q.tips.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+
    (q.avoid&&q.avoid.length?'<div><u>تجنّب:</u></div><ul>'+q.avoid.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+
  '</div>';
}
function ivPrint(mode){
  const list = ivSet(mode);
  if(!list.length){ toast(mode==='picked'?'لم تختر أي سؤال بعد — ضع ✓ على الأسئلة أولًا':'لا توجد أسئلة'); return; }
  const cats = {};
  list.forEach(q=>{ (cats[q.c] = cats[q.c]||[]).push(q); });
  let body = '<section><h2>كيف تستخدم هذا الملف</h2><div class="box">'+
    '<ul><li>اقرأ السؤال أولًا وحاول الإجابة بصوت عالٍ قبل قراءة المثال.</li>'+
    '<li>الأمثلة نماذج لغوية — استبدل التفاصيل بقصتك أنت.</li>'+
    '<li>خذ هذا الملف معك مطبوعًا وراجعه قبل المقابلة بيوم.</li>'+
    '<li>لا تحفظ إجابة حرفيًا — احفظ بنيتها.</li></ul></div></section>';
  IVQ_CATS.forEach(c=>{
    if(!cats[c.id]) return;
    body += '<section class="pagebreak"><h2>'+esc(c.ar)+' — '+esc(c.de)+'</h2>'+cats[c.id].map(ivQHtml).join('')+'</section>';
  });
  printDoc({ title:'التحضير لمقابلة العمل', sub:'Vorstellungsgespräch — Fragen, Antworten und Tipps',
    rows:[['عدد الأسئلة',String(list.length)],['النطاق', mode==='picked'?'الأسئلة التي اخترتها': mode==='cat'?(IVCAT==='all'?'كل الأنواع':ivCat(IVCAT).ar):'كل الأسئلة']],
    body:body, sources:IV_SRC });
}
function ivParas(list){
  let P = [];
  const cats = {};
  list.forEach(q=>{ (cats[q.c]=cats[q.c]||[]).push(q); });
  IVQ_CATS.forEach(c=>{
    if(!cats[c.id]) return;
    P.push(wp({ t:c.ar+' — '+c.de, b:true, sz:13, rule:true, before:180, after:80 }));
    cats[c.id].forEach(q=>{
      const isMine = q.c==='deine';
      P.push(wp({ t:q.de, b:true, sz:11.5, before:120, after:30 }));
      P.push(wp({ t:q.ar, sz:10, color:'444444', after:50 }));
      if(!isMine){
        P.push(wp({ t:'لماذا يُسأل: '+q.why, sz:10, after:30 }));
        P.push(wp({ t:'ما يبحث عنه: '+q.want, sz:10, after:40 }));
      }
      P.push(wp({ t:(isMine?'الصيغة بالألمانية:':'مثال إجابة جيدة:'), b:true, sz:10, after:20 }));
      P.push(wp({ t:q.good, sz:10.5, after:20 }));
      P.push(wp({ t:q.goodAr, sz:9.5, color:'444444', after:40 }));
      P.push(wp({ t:'نصائح:', b:true, sz:10, after:20 }));
      q.tips.forEach(t=>P.push(wp({ t:'•  '+t, sz:10, ind:true, after:15 })));
      if(q.avoid && q.avoid.length){
        P.push(wp({ t:'تجنّب:', b:true, sz:10, after:20 }));
        q.avoid.forEach(t=>P.push(wp({ t:'×  '+t, sz:10, ind:true, after:15 })));
      }
    });
  });
  return P;
}
async function ivDocx(mode){
  const list = ivSet(mode);
  if(!list.length){ toast(mode==='picked'?'لم تختر أي سؤال بعد':'لا توجد أسئلة'); return; }
  await saveDocx('Vorstellungsgespraech_Vorbereitung.docx', 'التحضير لمقابلة العمل',
    'Vorstellungsgespräch — '+list.length+' سؤالًا', ivParas(list), IV_SRC, 'Vorstellungsgespräch');
}
