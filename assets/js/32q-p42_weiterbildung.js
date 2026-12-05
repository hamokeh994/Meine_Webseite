/* ===== p42 · Phase 3 — Weiterbildung: Fachwirt / Betriebswirt / Meister (practical), institutions with verified links, inquiry e-mail ===== */
/* Every URL below was opened and checked (HTTP 200) on 2026-11-09. Prices/dates are examples read from the official pages that day and change often. */
const WBQ = [
  { id:'fachwirt', de:'Geprüfte/r Fachwirt/in (IHK)', ar:'فاخفيرت — أخصائي إداري/تجاري معتمد', icon:'award', lvl:'DQR 6 (يوازي مستوى البكالوريوس)',
    was:'مؤهل ترقٍّ مهني من غرفة الصناعة والتجارة (IHK) في المجال التجاري والإداري. أشهر فروعه: <span class="de">Wirtschaftsfachwirt</span> و<span class="de">Handelsfachwirt</span> و<span class="de">Industriefachwirt</span>. يؤهلك لوظائف قيادة الفرق والأقسام والتخطيط.',
    vor:'عادةً: تدريب مهني تجاري (أو إداري) مكتمل + نحو سنة خبرة عملية في المجال؛ ومن دون تدريب مكتمل تُطلب سنوات خبرة أطول. النص الدقيق في لائحة الامتحان لدى الـIHK — تحقق من «Zulassung» (يوجد رابط فحص القبول عند IHK Akademie München أدناه).',
    ort:'أكاديميات الـIHK ومدارس خاصة (حضوري مسائي أو سبت)، وكذلك كورسات عن بُعد (<span class="de">Fernlehrgang</span>). الامتحان النهائي دائمًا أمام الـIHK.',
    form:'حضوري، أونلاين/عن بُعد، أو مختلط (<span class="de">hybrid</span>).',
    dauer:'مثال من ILS: 18 شهرًا بنحو 8 ساعات أسبوعيًا (عن بُعد). التفرغ الكامل أقصر عادةً.',
    kost:'متفاوتة: مثال من IHK Akademie München: <span class="de">Industriefachwirt</span> ≈ 4.500 € (رسوم الدورة، دون رسوم الامتحان). تحقق من السعر الحالي عند المزوّد.' },
  { id:'betriebswirt', de:'Geprüfte/r Betriebswirt/in (IHK)', ar:'خبير إدارة أعمال معتمد (مستوى عالٍ)', icon:'cap', lvl:'DQR 7 (يوازي مستوى الماجستير)',
    was:'أعلى مستوى في سلّم الترقّي التجاري لدى الـIHK (<span class="de">Master Professional in Business Management</span>). يؤهلك لإدارة عليا ومشاريع واستراتيجية.',
    vor:'من الصفحة الرسمية لـIHK Akademie München: يُقبل من لديه مؤهل مثل <span class="de">Fachwirt</span> أو <span class="de">Fachkaufmann</span> أو <span class="de">Meister</span> (وبشروط خبرة). التفاصيل في لائحة الامتحان.',
    ort:'أكاديميات الـIHK (مثل IHK Akademie München) ومزوّدون خاصون. الامتحان أمام الـIHK.',
    form:'حضوري أو مختلط (<span class="de">hybrid</span>) — بحسب المزوّد.',
    dauer:'مثال IHK Akademie München: بالتوازي مع العمل نحو 18–24 شهرًا، وبدوام كامل نحو 6–8 أشهر.',
    kost:'مثال IHK Akademie München (يوم الفحص 09.11.2026): نحو 5.750 € لدورة التحضير للامتحان. قد يُموَّل جزئيًا بـ<span class="de">Aufstiegs-BAföG</span>.' },
  { id:'meister', de:'Handwerksmeister/in (Meisterprüfung)', ar:'مايستر — شهادة المعلّم في الحِرَف', icon:'bolt', lvl:'DQR 6 (يوازي مستوى البكالوريوس)',
    was:'أعلى مؤهل مهني في الحِرَف (كهرباء، نجارة، حلاقة، مخابز، سيارات…). في كثير من الحِرَف يُسمح لحامله بفتح شركة وتدريب المتدربين. يتكون من 4 أجزاء: الجزء العملي والنظري المهني، ثم الجزء III (الاقتصاد والإدارة)، ثم IV (التربية المهنية <span class="de">AdA</span>).',
    vor:'من HWK Köln: الشرط عادةً <span class="de">Gesellenbrief</span> في الحرفة نفسها (استثناءات في قانون الحرف <span class="de">HwO</span>)، ويجب أن تتقن الألمانية قراءةً وكلامًا وفهمًا.',
    ort:'مدارس الماستر التابعة لغرف الحرف (<span class="de">Handwerkskammer</span>) في كل ولاية، ومراكز تدريب خاصة. (الصناعة: <span class="de">Industriemeister</span> عند الـIHK).',
    form:'غالبًا حضوري (لأن الجزء العملي يحتاج ورشة)، بدوام جزئي مسائي/سبت أو بدوام كامل. بعض الجزءين III و IV يتوفر أونلاين أو مختلط.',
    dauer:'تختلف حسب الحرفة والنموذج: الجزء III مثلًا 240 ساعة (HWK München Bildung)، والتفرغ الكامل أسرع. اسأل المدرسة.',
    kost:'مثال HWK München Bildung (مدرج على الصفحة يوم 09.11.2026): الجزء III ≈ 2.211 € شامل الامتحان. توجد مِنح: <span class="de">Meister-BAföG</span> ومكافآت نجاح (مثل Meisterbonus في بافاريا 3.000 €، وحتى 6.000 € في برلين — حسب الشروط).' }
];
/* institutions: q = qualifications it offers; contact = official e-mail only where published on its own site */
const WBI = [
  { id:'ihkam', name:'IHK Akademie München und Oberbayern', city:'München (بافاريا)', q:['fachwirt','betriebswirt','meister'], mode:'حضوري / مختلط', type:'أكاديمية غرفة الصناعة والتجارة',
    site:'https://www.ihk-akademie-muenchen.de/',
    prog:[['Wirtschaftsfachwirt','https://www.ihk-akademie-muenchen.de/fachwirte/wirtschaftsfachwirt/'],['Fachwirte (كل الفروع)','https://www.ihk-akademie-muenchen.de/fachwirte/'],['Betriebswirt','https://www.ihk-akademie-muenchen.de/betriebswirte/betriebswirt/'],['Industriemeister (كل الفروع)','https://www.ihk-akademie-muenchen.de/industriemeister/']],
    reg:['التسجيل: من خانة «Termine» داخل صفحة البرنامج','https://www.ihk-akademie-muenchen.de/fachwirte/wirtschaftsfachwirt/#termine'],
    adm:['فحص القبول — Zulassungs-Check (Wirtschaftsfachwirt)','https://fobi.gfi.ihk.de/extern/zulassung/ca09b312-2afc-44fa-155f-be71e62fa49c'],
    mail:'info@ihk-akademie-muenchen.de', contactPage:'https://www.ihk-akademie-muenchen.de/akademie/kontakt/' },
  { id:'ils', name:'ILS — Institut für Lernsysteme', city:'عن بُعد (كل ألمانيا)', q:['fachwirt'], mode:'أونلاين / عن بُعد', type:'مدرسة تعليم عن بُعد (Fernschule)',
    site:'https://www.ils.de/',
    prog:[['Wirtschaftsfachwirt (IHK) — 18 شهرًا','https://www.ils.de/fernkurse/wirtschaftsfachwirt-ihk/'],['Handelsfachwirt (IHK)','https://www.ils.de/fernkurse/handelsfachwirt-ihk/']],
    reg:['التسجيل الإلكتروني (Wirtschaftsfachwirt)','https://www.ils.de/fernstudium/onlineanmeldung/?sSeminar=158'],
    adm:['شروط القبول — في أسفل صفحة البرنامج («Zulassungsvoraussetzungen»)','https://www.ils.de/fernkurse/wirtschaftsfachwirt-ihk/'],
    mail:'kursinfo@ils.de', contactPage:'https://www.ils.de/ueber-uns/kontakt/' },
  { id:'ihkb', name:'IHK Berlin — Weiterbildung', city:'برلين', q:['fachwirt','betriebswirt'], mode:'حسب مزوّد الدورة', type:'غرفة الصناعة والتجارة (امتحانات ومعلومات)',
    site:'https://www.ihk.de/berlin/',
    prog:[['نظرة عامة على التأهيل والامتحانات','https://www.ihk.de/berlin/pruefungen-lehrgaenge/ihk-die-weiterbildung/uebersichtsseite-weiterbildung?shortUrl=%2Fweiterbildung']],
    reg:null, adm:null, mail:null, contactPage:'https://www.ihk.de/berlin/pruefungen-lehrgaenge/ihk-die-weiterbildung/uebersichtsseite-weiterbildung?shortUrl=%2Fweiterbildung' },
  { id:'hwkmb', name:'HWK München — Bildungszentren (Meisterkurse)', city:'München وبافاريا', q:['meister'], mode:'حضوري (وقت جزئي / سبت / كامل)', type:'غرفة الحرف — مدرسة ماستر',
    site:'https://www.hwk-muenchen-bildung.de/',
    prog:[['كل دورات الماستر وتواريخها وأسعارها','https://www.hwk-muenchen-bildung.de/meisterkurse']],
    reg:['التسجيل لامتحانات التأهيل','https://www.hwk-muenchen-bildung.de/artikel/pruefungsanmeldung-fuer-fortbildungspruefungen-3741,0,194.html'],
    adm:null, mail:null, contactPage:'https://www.hwk-muenchen-bildung.de/artikel/beratung-fuer-sie-3741,0,97.html' },
  { id:'hwkd', name:'Handwerkskammer Düsseldorf — Meisterschulen', city:'Düsseldorf (NRW)', q:['meister'], mode:'حضوري (وقت جزئي / أسبوع كامل)', type:'غرفة الحرف — مدرسة ماستر',
    site:'https://www.hwk-duesseldorf.de/',
    prog:[['الماستر شولن (الأجزاء الأربعة)','https://www.hwk-duesseldorf.de/artikel/meisterschulen-31,1653,113.html'],['الكورسات والندوات','https://www.hwk-duesseldorf.de/artikel/kurse-seminare-31,1654,5352.html']],
    reg:['امتحانات الماستر والتسجيل','https://www.hwk-duesseldorf.de/artikel/meisterpruefungen-im-handwerk-31,0,643.html'],
    adm:['شروط الامتحان (Voraussetzungen) — على صفحة الماستر شولن','https://www.hwk-duesseldorf.de/artikel/meisterschulen-31,1653,113.html'],
    mail:'info@hwk-duesseldorf.de', contactPage:'https://www.hwk-duesseldorf.de/artikel/kontaktformular-31,1456,3770.html' },
  { id:'hwkk', name:'Handwerkskammer zu Köln — Meistercampus', city:'Köln (NRW)', q:['meister'], mode:'حضوري', type:'غرفة الحرف — مدرسة ماستر',
    site:'https://www.hwk-koeln.de/',
    prog:[['الماستر شولن — الشروط والأجزاء والأسئلة الشائعة','https://www.hwk-koeln.de/artikel/meisterschulen-die-champions-league-des-handwerks-32,898,1490.html']],
    reg:['الاستشارة والتسجيل — على الصفحة نفسها (قسم «Beratung & Anmeldung»)','https://www.hwk-koeln.de/artikel/meisterschulen-die-champions-league-des-handwerks-32,898,1490.html#beratunganmeldung'],
    adm:['الشروط (Gesellenbrief، الألمانية) — على الصفحة نفسها','https://www.hwk-koeln.de/artikel/meisterschulen-die-champions-league-des-handwerks-32,898,1490.html'],
    mail:'meistercampus@hwk-koeln.de', contactPage:'https://www.hwk-koeln.de/artikel/kontakt-32,934,2661.html' },
  { id:'hwkbe', name:'Handwerkskammer Berlin — Meister', city:'برلين', q:['meister'], mode:'حضوري', type:'غرفة الحرف',
    site:'https://www.hwk-berlin.de/',
    prog:[['طريقك إلى لقب الماستر','https://www.hwk-berlin.de/artikel/ihr-weg-zum-meistertitel-91,114,1264.html']],
    reg:['التسجيل لأجزاء امتحان الماستر','https://www.hwk-berlin.de/artikel/anmeldung-zu-den-einzelnen-teilen-der-meisterpruefung-91,0,1286.html'],
    adm:null, mail:'info@hwk-berlin.de', contactPage:'https://www.hwk-berlin.de/artikel/kontaktformular-ihre-anfrage-an-die-handwerkskammer-91,164,597.html' }
];
var WBIF = 'all', WBIM = null;
function wbiList(){ return WBIF==='all' ? WBI : WBI.filter(i=>i.q.indexOf(WBIF)>=0); }
function wbiSet(f){ WBIF = f; rerender(); }
function wbLink(u,t,primary){ return '<a class="btn'+(primary?'':' soft')+' sm" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+' '+ic('ext',12)+'</a>'; }
function wbqCards(){
  return '<div><h2 style="margin-bottom:6px">الثلاثة الأهم عمليًا: Fachwirt · Betriebswirt · Meister</h2>'+
    '<p class="small muted" style="margin-bottom:12px">لكل مؤهل: ما هو، الشروط، أين تدرسه، حضوري أم أونلاين، المدة، التكلفة.</p><div class="stack-lg">'+
    WBQ.map(q=>
      '<div class="entity"><div class="body"><div class="bftop"><span class="tag">'+esc(q.lvl)+'</span></div>'+
      '<h3 style="margin-top:8px">'+ic(q.icon,18)+' '+esc(q.ar)+'</h3><p class="de bfde">'+esc(q.de)+'</p>'+
      '<p class="small" style="margin-top:10px; line-height:2">'+q.was+'</p>'+
      '<table class="dtable" style="margin-top:12px"><tbody>'+
        '<tr><td>الشروط</td><td>'+q.vor+'</td></tr>'+
        '<tr><td>أين تدرسه؟</td><td>'+q.ort+'</td></tr>'+
        '<tr><td>حضوري أم أونلاين؟</td><td>'+q.form+'</td></tr>'+
        '<tr><td>المدة</td><td>'+q.dauer+'</td></tr>'+
        '<tr><td>التكاليف</td><td>'+q.kost+'</td></tr>'+
      '</tbody></table>'+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn sm" onclick="wbiSet(\''+q.id+'\'); document.getElementById(\'wbiList\').scrollIntoView({behavior:\'smooth\'})">المؤسسات التي تقدّمه ('+WBI.filter(i=>i.q.indexOf(q.id)>=0).length+')</button>'+
        extLink('https://www.aufstiegs-bafoeg.de/','Aufstiegs-BAföG — التمويل',true)+'</div>'+
      '</div></div>').join('')+'</div></div>';
}
function wbiCards(){
  const L = wbiList();
  let h = '<div id="wbiList"><h2 style="margin-bottom:6px">مدارس ومعاهد تقدّم هذه المؤهلات</h2>'+
    '<p class="small muted" style="margin-bottom:10px">اختر المؤهل لتصفية القائمة. كل رابط هنا فُتح وتم التحقق منه بتاريخ 09.11.2026؛ ومع ذلك تتغير المواعيد والأسعار — تأكد من الموقع.</p>'+
    '<div class="chiprow" style="margin-bottom:14px">'+
      [['all','الكل ('+WBI.length+')']].concat(WBQ.map(q=>[q.id,q.de.split(' (')[0].replace('Geprüfte/r ','')+' ('+WBI.filter(i=>i.q.indexOf(q.id)>=0).length+')'])).map(x=>
        '<button class="chip'+(WBIF===x[0]?' on':'')+'" onclick="wbiSet(\''+x[0]+'\')">'+esc(x[1])+'</button>').join('')+'</div>'+
    '<div class="stack-lg">';
  L.forEach(i=>{
    h += '<div class="entity"><div class="body">'+
      '<div class="bftop"><span class="tag">'+esc(i.city)+'</span><span class="tag alt">'+esc(i.mode)+'</span>'+
        i.q.map(k=>'<span class="tag ghost">'+esc(WBQ.find(q=>q.id===k).de.split(' (')[0].replace('Geprüfte/r ','').replace('Handwerksmeister/in','Meister'))+'</span>').join('')+'</div>'+
      '<h3 style="margin-top:8px">'+esc(i.name)+'</h3><p class="small muted">'+esc(i.type)+'</p>'+
      '<div class="row" style="margin-top:10px; flex-wrap:wrap">'+wbLink(i.site,'الموقع الرسمي',true)+
        i.prog.map(p=>wbLink(p[1],p[0])).join('')+'</div>'+
      '<div class="row" style="margin-top:8px; flex-wrap:wrap">'+
        (i.reg? wbLink(i.reg[1],'رابط التسجيل / Anmeldung — '+i.reg[0]) : '<span class="tiny muted">رابط تسجيل مباشر: غير متاح — التسجيل يتم عبر صفحة البرنامج أو بالتواصل.</span>')+
        (i.adm? wbLink(i.adm[1],'شروط القبول / Voraussetzungen — '+i.adm[0]) : '')+'</div>'+
      '<div class="row" style="margin-top:12px; flex-wrap:wrap"><button class="btn" onclick="wbmOpen(\''+i.id+'\')">'+ic('mailic',15)+' اكتب إيميل للاستفسار عن الدراسة</button></div>'+
      '</div></div>';
  });
  if(!L.length) h += '<div class="empty"><h3>لا توجد مؤسسات لهذا الاختيار بعد</h3></div>';
  return h + '</div></div>';
}
/* ---- inquiry e-mail ---- */
function wbmName(){
  let n = (typeof userName==='function' ? userName() : '') || '';
  if(!n){ try{ n = (B().name||'').trim(); }catch(e){} }
  return n;
}
function wbmBody(i, qid, name){
  const q = WBQ.find(x=>x.id===qid) || WBQ[0];
  const n = (name||'').trim() || '[Ihr Name]';
  const lv = (S.a && S.a.lang && S.a.lang.de && S.a.lang.de!=='unknown') ? S.a.lang.de : '';
  const prog = { fachwirt:'Geprüfte/r Fachwirt/in (IHK)', betriebswirt:'Geprüfte/r Betriebswirt/in (IHK)', meister:'Meistervorbereitung / Meisterprüfung' }[q.id];
  return 'Sehr geehrte Damen und Herren,\n\n'+
    'mein Name ist '+n+'. Ich interessiere mich für die Weiterbildung „'+prog+'“ bei '+i.name+' und bitte Sie um einige Informationen:\n\n'+
    '1. Welche Zulassungsvoraussetzungen gelten (Ausbildung, Berufserfahrung, Sprachniveau)?\n'+
    '2. Wann beginnen die nächsten Kurse bzw. Lehrgänge?\n'+
    '3. Wie hoch sind die Kosten (Lehrgangsgebühr, Prüfungsgebühr, Lernmaterial) und welche Fördermöglichkeiten gibt es (z. B. Aufstiegs-BAföG)?\n'+
    '4. Wie lange dauert die Weiterbildung?\n'+
    '5. Ist eine Teilnahme in Teilzeit, berufsbegleitend oder online möglich?\n'+
    '6. Wie läuft die Anmeldung ab und welche Unterlagen benötigen Sie von mir?\n\n'+
    (lv?'Mein Deutschniveau ist '+lv+'. ':'')+'Über eine Antwort freue ich mich sehr.\n\n'+
    'Vielen Dank für Ihre Mühe.\nMit freundlichen Grüßen\n'+n;
}
function wbmOpen(id){
  const i = WBI.find(x=>x.id===id); if(!i) return; WBIM = i;
  const name = wbmName();
  openSheet('<h3>اكتب إيميل للاستفسار عن الدراسة</h3>'+
    '<p class="small muted" style="margin:6px 0 10px">المؤسسة: <b>'+esc(i.name)+'</b>. الرسالة بالألمانية وجاهزة، ويمكنك تعديلها قبل الإرسال.</p>'+
    '<div class="field"><label>المؤهل الذي تستفسر عنه</label><select class="inp" id="wbmQ" onchange="wbmUpd(true)">'+
      i.q.map(k=>'<option value="'+k+'">'+esc(WBQ.find(q=>q.id===k).ar)+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>اسمك الكامل'+(name?'':' (لم نجد اسمك في حسابك — اكتبه هنا)')+'</label><input class="inp" id="wbmName" value="'+esc(name)+'" placeholder="Vor- und Nachname" oninput="wbmUpd(true)"></div>'+
    (i.mail? '<p class="small" style="margin-top:8px">إلى: <b dir="ltr">'+esc(i.mail)+'</b> <span class="tiny muted">(بريد منشور على موقع المؤسسة)</span></p>'
            : '<div class="note warn" style="margin-top:8px">'+ic('alert',16)+'<div>لم نجد بريدًا إلكترونيًا منشورًا لهذه المؤسسة، ولا نخمّن بريدًا. استخدم صفحة التواصل الرسمية وانسخ الرسالة إليها.</div></div>')+
    '<div class="field" style="margin-top:10px"><label>نص الرسالة (قابل للتعديل)</label><textarea class="inp" id="wbmBody" rows="13" dir="ltr" style="text-align:left; font-family:var(--font-lat); font-size:.82rem; line-height:1.7"></textarea></div>'+
    '<div class="row" style="margin-top:14px; flex-wrap:wrap">'+
      (i.mail? '<a class="btn" id="wbmSend" href="#" onclick="wbmSend(event)">'+ic('mailic',15)+' افتح الرسالة في برنامج البريد</a>'
             : '<a class="btn" href="'+esc(i.contactPage)+'" target="_blank" rel="noopener noreferrer">افتح صفحة التواصل الرسمية '+ic('ext',13)+'</a>')+
      '<button class="btn soft" onclick="copyText(document.getElementById(\'wbmBody\').value,\'تم نسخ الرسالة\')">انسخ الرسالة</button>'+
      '<button class="btn ghost" onclick="closeSheet()">إغلاق</button></div>');
  wbmUpd(true);
}
function wbmUpd(reset){
  const i = WBIM, q = document.getElementById('wbmQ').value, n = document.getElementById('wbmName').value;
  const ta = document.getElementById('wbmBody');
  /* regenerate the text only when the user changes name/qualification; manual edits are kept otherwise */
  ta.value = wbmBody(i, q, n);
}
function wbmSend(e){
  e.preventDefault();
  const i = WBIM, q = document.getElementById('wbmQ').value, body = document.getElementById('wbmBody').value;
  const prog = { fachwirt:'Fachwirt', betriebswirt:'Betriebswirt', meister:'Meistervorbereitung' }[q];
  location.href = 'mailto:'+i.mail+'?subject='+encodeURIComponent('Anfrage zur Weiterbildung '+prog)+'&body='+encodeURIComponent(body);
}
/* ---- integrate into the existing Weiterbildung screen ---- */
(function(){
  const orig = SCREENS.weiterbildung;
  SCREENS.weiterbildung = function(){
    let h = orig.apply(this, arguments);
    const marker = '<div class="wrap stack-lg" style="padding-bottom:30px">';
    const k = h.indexOf(marker);
    if(k<0) return h;
    const add = wbqCards() + wbiCards() +
      '<div class="note warn">'+ic('alert',18)+'<div><b>تنبيه:</b> الأسعار والمواعيد المذكورة أمثلة قرأناها من المواقع الرسمية بتاريخ 09.11.2026 وتتغير. لا نعدك بقبول أو تمويل — القرار للجهة المنظِّمة ووكالة العمل. لا نعرض هنا مؤسسات لم نتحقق من روابطها.</div></div>' +
      '<h2 style="margin-top:6px">كل مسارات التأهيل الأخرى</h2>';
    return h.slice(0,k+marker.length) + add + h.slice(k+marker.length);
  };
})();
/* printing / Word of the Weiterbildung guide now also includes the practical block */
(function(){
  const strip = s => String(s).replace(/<[^>]+>/g,'');
  const _body = wbBody;
  wbBody = function(){
    let h = '<section><h2>Fachwirt · Betriebswirt · Meister</h2>'+WBQ.map(q=>
      '<div class="box"><b>'+esc(q.ar)+'</b><div class="de">'+esc(q.de)+'</div><div>'+esc(strip(q.was))+'</div><table>'+
      '<tr><td>الشروط</td><td>'+esc(strip(q.vor))+'</td></tr><tr><td>أين</td><td>'+esc(strip(q.ort))+'</td></tr>'+
      '<tr><td>الشكل</td><td>'+esc(strip(q.form))+'</td></tr><tr><td>المدة</td><td>'+esc(strip(q.dauer))+'</td></tr>'+
      '<tr><td>التكاليف</td><td>'+esc(strip(q.kost))+'</td></tr></table></div>').join('')+'</section>';
    h += '<section><h2>مؤسسات تعليمية — Bildungsanbieter</h2><table><thead><tr><th>المؤسسة</th><th>المدينة</th><th>النوع</th><th>الموقع</th></tr></thead><tbody>'+
      WBI.map(i=>'<tr><td>'+esc(i.name)+'</td><td>'+esc(i.city)+'</td><td>'+esc(i.mode)+'</td><td class="de">'+esc(i.site)+(i.mail?'<br>'+esc(i.mail):'')+'</td></tr>').join('')+'</tbody></table>'+
      '<p class="meta">روابط تم التحقق منها بتاريخ 09.11.2026 — الأسعار والمواعيد تتغير.</p></section>';
    return h + _body();
  };
})();
